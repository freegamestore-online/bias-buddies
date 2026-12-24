import { describe, expect, it } from "vitest";
import { FACTS, factsForFan } from "../content/facts";
import { FANS } from "../content/fans";
import { MOMENTS } from "../content/moments";
import { STARS, starsOf } from "../content/stars";
import { choose, cleanNick, levelOf, markRead, newSave, sayNick, sayStar } from "./engine";
import type { Beat, Save } from "./types";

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

function step(save: Save, id: (typeof FANS)[number]["id"], rng: () => number): Save {
  const { now } = save.chats[id];
  if (now.input === "nick") return sayNick(save, id, rng() < 0.5 ? "Sam" : "", rng);
  if (now.input === "star") return sayStar(save, id, starsOf(id)[Math.floor(rng() * starsOf(id).length)]!.id, rng);
  return choose(save, id, Math.floor(rng() * now.choices!.length), rng);
}

describe("content", () => {
  it("gives every star facts, and every fact a star and unique id", () => {
    expect(new Set(FACTS.map((x) => x.id)).size).toBe(FACTS.length);
    for (const s of STARS) expect(FACTS.filter((x) => x.star === s.id).length, s.id).toBeGreaterThanOrEqual(2);
    for (const x of FACTS) expect(STARS.some((s) => s.id === x.star), x.id).toBe(true);
  });
  it("gives every photo a credit", () => {
    for (const s of STARS) if (s.photo) expect(s.photo.author && s.photo.license && s.photo.file, s.id).toBeTruthy();
  });
  it("has three different answers in every quiz and different replies everywhere", () => {
    for (const x of FACTS) {
      if (x.quiz) expect(new Set([x.quiz.right, ...x.quiz.wrong]).size, x.id).toBe(3);
      expect(new Set(x.replies.map((r) => r.say)).size, x.id).toBe(x.replies.length);
    }
    const walk = (beat: Beat) => {
      if (!beat.choices) return;
      expect(new Set(beat.choices.map((c) => c.say)).size).toBe(beat.choices.length);
      for (const c of beat.choices) if (c.then) walk(c.then);
    };
    for (const m of MOMENTS) walk(m.beat);
  });
});

describe("chat", () => {
  it("never runs dry, never leaves a gap in a text, and finds every fact", () => {
    for (let seed = 1; seed <= 12; seed++) {
      const rng = seeded(seed);
      let save = newSave(rng);
      for (let i = 0; i < 3200; i++) {
        const fan = FANS[Math.floor(i / 25) % 4]!;
        save = step(save, fan.id, rng);
        const chat = save.chats[fan.id];
        expect(chat.now.input || chat.now.choices!.length >= 2, `${fan.id} ${i}`).toBeTruthy();
        for (const m of chat.log.slice(chat.read)) expect(m.text ?? m.photo).toBeTruthy();
        for (const m of chat.log.slice(-6)) if (m.text) expect(m.text).not.toMatch(/[{}]|undefined|, ,|  /);
        save = markRead(save, fan.id, chat.log.length);
      }
      expect(save.facts.length).toBe(FACTS.length);
      expect(new Set(save.facts).size).toBe(FACTS.length);
    }
  });

  it("doesn't tell the same fact twice", () => {
    const rng = seeded(5);
    let save = newSave(rng);
    const told: string[] = [];
    for (let i = 0; i < 150; i++) {
      const from = save.nextId;
      save = step(save, "theo", rng);
      told.push(...save.chats.theo.log.filter((m) => m.id >= from && m.fact).map((m) => m.fact!));
    }
    // A quiz on something new may repeat it once; plain facts may not.
    expect(new Set(told).size).toBe(told.length);
    expect(told.length).toBeGreaterThan(factsForFan("theo").length / 2);
  });

  it("goes different ways on different replies", () => {
    const runs = [0, 1, 2].map((reply) => {
      const rng = seeded(9);
      let save = sayStar(sayNick(choose(newSave(rng), "nari", 0, rng), "nari", "Sam", rng), "nari", "twice", rng);
      save = choose(save, "nari", reply, rng);
      return save.chats.nari.log.map((m) => m.text).join("|");
    });
    expect(new Set(runs).size).toBe(3);
  });

  it("remembers the name and favourite, and tells the other fans", () => {
    let seen = false;
    for (let seed = 1; seed < 30 && !seen; seed++) {
      const rng = seeded(seed);
      let save = sayStar(sayNick(choose(newSave(rng), "nari", 0, rng), "nari", "Sam", rng), "nari", "twice", rng);
      save = choose(save, "bex", 0, rng);
      expect(save.chats.bex.log.some((m) => m.text === "Nari told me about you! You're Sam, right?")).toBe(true);
      expect(save.chats.bex.now.input).toBe("star");
      for (let i = 0; i < 30; i++) {
        save = step(save, "bex", rng);
        seen ||= save.chats.bex.log.some((m) => m.text === "Nari says you're into TWICE. Is that true?");
      }
    }
    expect(seen).toBe(true);
  });

  it("counts hearts and quiz answers, and announces a new level", () => {
    const rng = seeded(3);
    let save = newSave(rng);
    for (let i = 0; i < 60; i++) save = step(save, "omar", rng);
    expect(levelOf(save.chats.omar.hearts)).toBeGreaterThan(0);
    expect(save.quiz.total).toBeGreaterThan(0);
    expect(save.chats.omar.log.some((m) => m.from === "note")).toBe(true);
  });

  it("lets a quiet fan write first", () => {
    let nudged = false;
    for (let seed = 1; seed < 20 && !nudged; seed++) {
      const rng = seeded(seed);
      let save = newSave(rng);
      for (let i = 0; i < 80; i++) save = step(save, "nari", rng);
      save = { ...save, chats: { ...save.chats, nari: { ...save.chats.nari, away: true, read: save.chats.nari.log.length } } };
      for (let i = 0; i < 9; i++) save = step(save, "theo", rng);
      nudged = save.chats.nari.log.length > save.chats.nari.read;
    }
    expect(nudged).toBe(true);
  });

  it("cleans a nickname", () => {
    expect(cleanNick("  {nick}  <b>Al   ")).toBe("nick bAl");
    expect(cleanNick("x".repeat(40))).toHaveLength(14);
  });
});
