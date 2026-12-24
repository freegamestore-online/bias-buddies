import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

const settle = () => {
  for (let i = 0; i < 30; i++) act(() => void vi.advanceTimersByTime(2000));
};

describe("Bias Buddies", () => {
  it("plays from the inbox through a name, a favourite and a first fact, and keeps it", () => {
    const view = render(<App />);
    for (const name of ["Nari", "Theo", "Bex", "Omar"]) expect(screen.getByText(name)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Nari/ }));
    settle();
    expect(screen.getByText(/invented fan and this chat is written in advance/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hi Nari!" }));
    settle();
    fireEvent.change(screen.getByLabelText("Your nickname"), { target: { value: "Sam" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    settle();
    fireEvent.click(screen.getByRole("button", { name: /TWICE/ }));
    settle();
    expect(screen.getByText(/Added to your scrapbook/)).toBeInTheDocument();
    expect(screen.getByText(/Photo: K-POPIT/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back to chats" }));
    fireEvent.click(screen.getByRole("tab", { name: "scrapbook" }));
    expect(screen.getByText("1 of 3 facts")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Source" })).toHaveAttribute("href", "https://en.wikipedia.org/wiki/Twice");
    view.unmount();
    render(<App />);
    fireEvent.click(screen.getByRole("tab", { name: "scrapbook" }));
    expect(screen.getByText("1 of 3 facts")).toBeInTheDocument();
  });

  it("brings the next message on a tap", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Theo/ }));
    expect(screen.queryByRole("button", { name: "Hi Theo!" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Tap to skip ahead" }));
    expect(screen.getByRole("button", { name: "Hi Theo!" })).toBeInTheDocument();
  });

  it("starts with a new save when the old one is broken", () => {
    localStorage.setItem("bias-buddies-save", "{oops");
    render(<App />);
    expect(screen.getByText("Omar")).toBeInTheDocument();
  });
});
