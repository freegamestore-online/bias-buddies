import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { STARS, starById } from "./content/stars";
import { newSave } from "./game/engine";
import type { Save } from "./game/types";

const KEY = "bias-buddies-save";
beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

const settle = () => {
  for (let i = 0; i < 30; i++) act(() => void vi.advanceTimersByTime(2000));
};
const stored = () => JSON.parse(localStorage.getItem(KEY)!) as Save;
const tap = (name: string | RegExp) => {
  fireEvent.click(screen.getByRole("button", { name }));
  settle();
};

describe("Bias Buddies", () => {
  it("plays from the inbox through clues and a wrong guess to the reveal, and keeps the star", () => {
    const view = render(<App />);
    expect(screen.getByText(/not the real stars/)).toBeInTheDocument();
    tap(/Mystery idol 1/);
    expect(screen.getByText(/This is a guessing game/)).toBeInTheDocument();
    tap("Who is this?");
    fireEvent.change(screen.getByLabelText("Your nickname"), { target: { value: "Sam" } });
    tap("Send");
    expect(screen.queryByRole("button", { name: "Guess who it is" })).toBeNull();
    tap("Fair ones");
    expect(screen.getByText("Clue 1")).toBeInTheDocument();

    const star = starById.get(stored().chats.a.star)!;
    // Nothing on the page tells who it is: no name, picture, label or file name.
    expect(view.container.innerHTML).not.toContain(star.name);
    expect(view.container.innerHTML).not.toContain("/photos/");

    const scene = (s: typeof star) => tap(s.scene === "kpop" ? "K-pop" : "Rest of the world");
    const wrong = STARS.find((s) => s.scene !== star.scene)!;
    tap("Guess who it is");
    scene(wrong);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`${wrong.name}$`) }));
    tap(`It's ${wrong.name}`);
    expect(screen.getByRole("img", { name: "4 of 5 stars" })).toBeInTheDocument();
    tap("Guess who it is");
    scene(star);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`${star.name}$`) }));
    tap(`It's ${star.name}`);
    expect(screen.getByText(`The mystery idol was ${star.name}`)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: star.name })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Back to chats" }));
    fireEvent.click(screen.getByRole("tab", { name: "Scrapbook" }));
    expect(screen.getByText("31 still hidden.")).toBeInTheDocument();
    view.unmount();
    render(<App />);
    fireEvent.click(screen.getByRole("tab", { name: "Scrapbook" }));
    expect(screen.getByText("31 still hidden.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /^Chats/ }));
    tap(new RegExp(`^${star.name}`));
    tap("Next mystery idol");
    expect(screen.getByRole("heading", { name: "Mystery idol 5" })).toBeInTheDocument();
  });

  it("keeps the guess button in place while the idol types, and shows it only once", () => {
    render(<App />);
    tap(/Mystery idol 1/);
    tap("Ready. Give me a clue!");
    tap("Skip this");
    fireEvent.click(screen.getByRole("button", { name: "Fair ones" }));
    act(() => void vi.advanceTimersByTime(100));
    expect(screen.getByRole("button", { name: "Tap to skip ahead" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Guess who it is" })).toHaveLength(1);
    // Ask until the chat has nothing left to say: the reply that also opens the list never doubles the button.
    for (let i = 0; i < 40; i++) {
      settle();
      const replies = within(within(screen.getByRole("region", { name: /^Chat with/ })).getByRole("list")).getAllByRole("button");
      expect(replies.length).toBeGreaterThan(0);
      expect(screen.queryByRole("button", { name: "I'm ready to guess" })).toBeNull();
      const ask = replies.find((x) => !x.textContent!.startsWith("I give up"));
      if (!ask) return;
      fireEvent.click(ask);
    }
    throw new Error("the chat never ran out of questions");
  });

  it("opens a found star's page from the chat list", () => {
    localStorage.setItem(KEY, JSON.stringify({ ...newSave(), found: { bts: 4 } }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Scrapbook: BTS" }));
    expect(screen.getByRole("heading", { name: "BTS" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Source" }).length).toBeGreaterThan(2);
    fireEvent.click(screen.getByRole("button", { name: "All stars" }));
    expect(screen.getByText("31 still hidden.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /^Chats/ }));
    expect(screen.getByRole("heading", { name: "Chats" })).toBeInTheDocument();
  });

  it("brings the next message on a tap", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Mystery idol 2/ }));
    expect(screen.queryByRole("button", { name: "Who is this?" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Tap to skip ahead" }));
    expect(screen.getByRole("button", { name: "Who is this?" })).toBeInTheDocument();
  });

  it("starts with a new save when the old one is broken or from the first version, but keeps the nickname", () => {
    localStorage.setItem(KEY, "{oops");
    render(<App />).unmount();
    localStorage.setItem(KEY, JSON.stringify({ v: 1, mem: { nick: "Sam" }, chats: { nari: { log: [] } } }));
    render(<App />);
    expect(screen.getByText("Mystery idol 4")).toBeInTheDocument();
    expect(stored().mem.nick).toBe("Sam");
  });
});
