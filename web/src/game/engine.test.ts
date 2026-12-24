import { describe, expect, it } from "vitest";
import { CLUES, cluesOf, PROFILES } from "../content/facts";
import * as LINES from "../content/lines";
import { QUESTIONS } from "../content/questions";
import { STARS, starById } from "../content/stars";
import { choose, cleanNick, compare, giveUp, guess, hintsOf, MAX_SCORE, markRead, newSave, sayNick, scoreOf, SLOTS, titleOf } from "./engine";
import { loadSave, storeSave } from "./save";
import type { Save, Slot } from "./types";

/** Repeatable random numbers. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Other names that would say who it is as plainly as the star's own. */
const ALIASES: Record<string, string[]> = {
  blackpink: ["Jisoo", "Jennie", "Rosé", "Lisa", "Blinks"], jisoo: ["BLACKPINK"], rose: ["BLACKPINK", "Rosie"], aespa: ["Karina", "Winter", "Giselle", "Ningning"],
  ive: ["Wonyoung", "Yujin"], lesserafim: ["Kazuha", "Sakura"], bts: ["Bangtan", "Jimin", "Jungkook"], straykids: ["Bang Chan", "Felix"], txt: ["TXT", "Tomorrow"],
  taylor: ["Swift", "Swifties"], billie: ["Eilish", "Finneas"], ariana: ["Grande"], gaga: ["Radio Ga Ga"], olivia: ["Rodrigo"], sabrina: ["Carpenter"], beyonce: ["Knowles"],
  coldplay: ["Chris Martin"], bruno: ["Hernandez"], ed: ["Sheeran"], harry: ["Styles"], adele: ["Adkins"], boa: ["Boa"], dua: ["Lipa"],
};
const namesOf = (id: string) => [starById.get(id)!.name, ...(ALIASES[id] ?? [])];
const holds = (text: string, name: string) => new RegExp(`(?<![\\p{L}\\p{N}])${name.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "u").test(text);
const titles = (text: string) => [...text.matchAll(/"([^"]+)"/g)].map((m) => m[1]!);

function step(save: Save, slot: Slot, rng: () => number): Save {
  const { now, star, status, started } = save.chats[slot];
  if (now.input) return sayNick(save, slot, rng() < 0.5 ? "Sam" : "", rng);
  const i = Math.floor(rng() * now.choices!.length);
  if (now.choices![i]!.act.do === "guess" || (started && status === "open" && rng() < 0.1)) {
    return guess(save, slot, rng() < 0.4 ? star : STARS[Math.floor(rng() * STARS.length)]!.id, rng);
  }
  return choose(save, slot, i, rng);
}

describe("clues", () => {
  it("gives every star a profile, at least three clues, unique ids and a credit for the photo", () => {
    expect(new Set(CLUES.map((x) => x.id)).size).toBe(CLUES.length);
    for (const s of STARS) {
      expect(PROFILES[s.id], s.id).toBeDefined();
      expect(cluesOf(s.id).length, s.id).toBeGreaterThanOrEqual(3);
      if (s.photo) expect(s.photo.author && s.photo.license && s.photo.file, s.id).toBeTruthy();
    }
    for (const x of CLUES) expect(starById.has(x.star), x.id).toBe(true);
  });

  it("never says the name, in a clue, an answer or a question", () => {
    for (const s of STARS) {
      const { who, from, debut } = PROFILES[s.id]!;
      const texts = [who, from, debut, ...cluesOf(s.id).flatMap((x) => [x.text, x.ask ?? "", ...(x.replies ?? []).flatMap((r) => [r.say, r.back])])];
      for (const text of texts) for (const name of namesOf(s.id)) expect(holds(text, name), `${s.id}: "${text}" has ${name}`).toBe(false);
    }
  });

  it("only talks about the star and the player, never about anyone else", () => {
    const others = [
      ...STARS.map((s) => s.name), ...Object.values(ALIASES).flat(), "Selena Gomez", "Nile Rodgers", "Jonas Brothers", "Miley Cyrus", "James Taylor", "Elvis", "Queen song",
      "Mark Ronson", "James Bond", "Destiny's Child", "One Direction",
    ].filter((name) => !["BoA", "Boa", "Winter", "Tomorrow"].includes(name));
    const people = /\b(friends?|brothers?|sisters?|m[ou]m|dad|mother|father|famil(y|ies)|parents?|grand\w+|one of us|(two|three) of us|our leader|(other|another) (stars?|idols?|singers?|groups?)|someone else)\b/i;
    const said = [
      ...Object.values(PROFILES).flatMap((x) => [x.who, x.from, x.debut]),
      ...CLUES.flatMap((x) => [x.text, x.ask ?? "", ...(x.replies ?? []).flatMap((r) => [r.say, r.back])]),
      ...QUESTIONS.flatMap((q) => [...q.asks, ...q.options.flatMap((o) => [o.say, o.back, o.recall])]),
      ...Object.values(LINES).filter((x) => typeof x !== "function").flat(),
      ...STARS.flatMap((a) => STARS.filter((b) => b !== a).map((b) => compare(a.id, b.id))),
    ];
    for (const text of said) {
      for (const name of others) expect(holds(text, name), `"${text}" has ${name}`).toBe(false);
      expect(text).not.toMatch(people);
    }
  });

  it("speaks as one person or as a group, never both", () => {
    for (const x of CLUES) {
      if (PROFILES[x.star]!.kind === "group") expect(x.text.replaceAll(/"[^"]*"|I-Land/g, ""), x.id).not.toMatch(/\b(I|my|me|mine)\b/i);
      else expect(x.text, x.id).not.toMatch(/\b(our|ours|us)\b/);
    }
  });

  it("points to one star: no two share a set of clues, and a song title belongs to one star or a shared song", () => {
    const shared = new Set(["APT."]);
    const owner = new Map<string, string>();
    for (const x of CLUES) {
      for (const t of titles(x.text)) {
        if (shared.has(t)) continue;
        expect(owner.get(t) ?? x.star, `${t} is in ${owner.get(t)} and ${x.star}`).toBe(x.star);
        owner.set(t, x.star);
      }
    }
    expect(new Set(CLUES.map((x) => x.text)).size).toBe(CLUES.length);
  });

  it("keeps small talk free of I and we before a clue has told which", () => {
    for (const text of [LINES.HELLO, LINES.HELLO_AGAIN, LINES.NICE_TRY, LINES.ASK_NICK, LINES.GOT_NICK, LINES.NO_NICK, LINES.ASK_STYLE, LINES.PROMPTS, LINES.FIRST_CLUE, LINES.EASY, LINES.WRONG, LINES.NUDGES].flat()) {
      expect(text).not.toMatch(/\b(I|I'm|my|me|we|we're|our|us)\b/);
    }
  });

  it("has different replies to every question", () => {
    for (const list of [...CLUES.map((x) => x.replies ?? []), ...QUESTIONS.map((q) => q.options)]) expect(new Set(list.map((r) => r.say)).size).toBe(list.length);
  });
});

describe("chat", () => {
  it("never gets stuck, never leaves a gap in a text and never names the star before the reveal", () => {
    for (let seed = 1; seed <= 12; seed++) {
      const rng = seeded(seed);
      let save = newSave(rng);
      const solved = new Set<string>();
      for (let i = 0; i < 1500; i++) {
        const slot = SLOTS[Math.floor(rng() * 4)]!;
        save = step(save, slot, rng);
        const chat = save.chats[slot];
        expect(chat.now.input || chat.now.choices!.length >= 1).toBeTruthy();
        expect(new Set(chat.now.choices?.map((c) => c.say)).size).toBe(chat.now.choices?.length ?? 0);
        for (const m of chat.log.slice(-6)) if (m.text) expect(m.text).not.toMatch(/[{}]|undefined|, ,| {2}|^[!,.]| [,.!?]/);
        if (chat.status === "open") {
          expect(titleOf(chat)).toBe(`Mystery idol ${chat.n}`);
          expect(chat.log.some((m) => m.photo)).toBe(false);
          const seen = [...chat.log.filter((m) => m.from !== "me").map((m) => m.text!), ...(chat.now.choices ?? []).map((c) => c.say)];
          for (const text of seen) expect(holds(text, starById.get(chat.star)!.name), `${chat.star}: ${text}`).toBe(false);
        } else if (chat.status === "won") solved.add(chat.star);
        expect(new Set(SLOTS.map((s) => save.chats[s].star)).size).toBe(4);
        expect(new Set(SLOTS.map((s) => save.chats[s].log[0]!.text)).size).toBe(4);
        save = markRead(save, slot, chat.log.length);
      }
      expect(new Set(Object.keys(save.found))).toEqual(solved);
      expect(solved.size).toBeGreaterThan(25);
    }
  }, 30_000);

  const begin = (rng: () => number) => choose(sayNick(choose(newSave(rng), "a", 1, rng), "a", "Sam", rng), "a", 0, rng);

  it("gives the hardest or the easiest clue first, as asked", () => {
    for (const [index, at] of [[0, 0], [2, -1]] as const) {
      const rng = seeded(4);
      const save = choose(sayNick(choose(newSave(rng), "a", 1, rng), "a", "", rng), "a", index, rng);
      expect(save.chats.a.told).toEqual([cluesOf(save.chats.a.star).at(at)!.id]);
    }
  });

  it("shows name and photo after a right guess, and keeps the star", () => {
    const rng = seeded(7);
    let save = begin(rng);
    const { star } = save.chats.a;
    save = guess(save, "a", star, rng);
    expect(titleOf(save.chats.a)).toBe(starById.get(star)!.name);
    expect(save.chats.a.log.some((m) => m.photo === star)).toBe(true);
    expect(save.found).toEqual({ [star]: MAX_SCORE });
    const next = choose(save, "a", 0, rng);
    expect(next.chats.a.star).not.toBe(star);
    expect(next.chats.a.n).toBe(5);
  });

  it("takes a star for a wrong guess, and gives up without keeping the star", () => {
    const rng = seeded(8);
    let save = begin(rng);
    const other = STARS.find((s) => s.id !== save.chats.a.star)!;
    save = guess(save, "a", other.id, rng);
    expect(scoreOf(save.chats.a)).toBe(MAX_SCORE - 1);
    expect(guess(save, "a", other.id, rng)).toBe(save);
    save = giveUp(save, "a", rng);
    expect(save.chats.a.status).toBe("gaveup");
    expect(save.found).toEqual({});
    expect(hintsOf(save.chats.a)).toBe(1);
  });

  it("compares a wrong guess truthfully", () => {
    expect(compare("bts", "taylor")).toMatch(/think K-pop/);
    expect(compare("taylor", "bts")).toMatch(/isn't a K-pop star/);
    expect(compare("bts", "iu")).toMatch(/group/);
    expect(compare("iu", "bts")).toMatch(/one person/);
    expect(compare("aespa", "enhypen")).toMatch(/year is right/);
    expect(compare("adele", "ed")).toMatch(/country is right/);
    expect(compare("adele", "taylor")).toMatch(/country is wrong/);
    expect(compare("bts", "exo")).toBe("Warm! But we debuted later.");
    expect(compare("exo", "bts")).toBe("Warm! But we debuted earlier.");
  });

  it("goes different ways on different replies, and remembers them", () => {
    const runs = [0, 1, 2].map((reply) => {
      const rng = seeded(9);
      return choose(begin(rng), "a", reply, rng).chats.a.log.map((m) => m.text).join("|");
    });
    expect(new Set(runs).size).toBe(3);
    let recalled = false;
    for (let seed = 1; seed < 20 && !recalled; seed++) {
      const rng = seeded(seed);
      let save = newSave(rng);
      for (let i = 0; i < 120; i++) {
        save = step(save, SLOTS[i % 4]!, rng);
        recalled ||= SLOTS.some((s) => save.chats[s].log.some((m) => /You said you|Still true that you|A note about you/.test(m.text ?? "")));
      }
    }
    expect(recalled).toBe(true);
  });

  it("lets a waiting idol write first", () => {
    const rng = seeded(2);
    let save = begin(rng);
    save = markRead(save, "a", 99);
    let nudged = false;
    for (let i = 0; i < 60; i++) {
      save = step(save, "b", rng);
      nudged ||= save.chats.a.log.length > save.chats.a.read;
    }
    expect(nudged).toBe(true);
  });

  it("starts new chats for a save from the version before, and keeps what was found", () => {
    const old = { ...newSave(seeded(3)), v: 2, mem: { nick: "Sam", pet: "cat" }, found: { bts: 4 } };
    localStorage.setItem("bias-buddies-save", JSON.stringify(old));
    const save = loadSave();
    expect(save.v).toBe(3);
    expect(save.mem).toEqual({ nick: "Sam", pet: "cat" });
    expect(save.found).toEqual({ bts: 4 });
    expect(SLOTS.every((s) => save.chats[s].log.length === 1 && save.chats[s].star !== "bts")).toBe(true);
    storeSave(save);
    expect(loadSave()).toEqual(save);
    localStorage.clear();
  });

  it("cleans a nickname", () => {
    expect(cleanNick("  {nick}  <b>Al   ")).toBe("nick bAl");
    expect(cleanNick("x".repeat(40))).toHaveLength(14);
  });
});
