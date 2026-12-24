import { FACTS, type Fact, factById, factsForFan, factsOf } from "../content/facts";
import { FANS, type Fan, fanById } from "../content/fans";
import { MOMENTS } from "../content/moments";
import { type Question, QUESTIONS } from "../content/questions";
import { type FanId, starById } from "../content/stars";
import type { Beat, ChatState, Choice, Go, Line, Msg, Save } from "./types";

export type Rng = () => number;

export const LEVELS = [
  { at: 0, name: "New chat" },
  { at: 12, name: "Chat buddies" },
  { at: 30, name: "Good friends" },
  { at: 60, name: "Besties" },
] as const;
export const levelOf = (hearts: number) => LEVELS.reduce((n, l, i) => (hearts >= l.at ? i : n), 0);

/** Scenes before a fan has to go. The player can always carry on. */
const VISIT = 8;
const LOG_MAX = 160;
/** Every so many answers, a fan the player isn't talking to writes first. */
const NUDGE_EVERY = 9;

const pick = <T>(rng: Rng, list: readonly T[]): T => list[Math.min(list.length - 1, Math.floor(rng() * list.length))]!;
function shuffle<T>(rng: Rng, list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export function fill(text: string, save: Save, fan: FanId): string {
  const { nick, group } = save.mem;
  const fav = save.chats[fan].fav;
  return text
    .replace(/(^|\s)\{nick\}/g, (_, gap: string) => gap + (nick ?? "you"))
    .replaceAll("{nick}", nick ? `, ${nick}` : "")
    .replaceAll("{group}", group ?? "our group")
    .replaceAll("{fav}", (fav && starById.get(fav)?.name) || "your favourite");
}

// ---- Scenes ----

function factBeat(save: Save, fan: Fan, rng: Rng, star?: string, opener?: string[]): Beat | null {
  const chat = save.chats[fan.id];
  const fresh = factsForFan(fan.id).filter((x) => !save.facts.includes(x.id));
  const pool = star ? fresh.filter((x) => x.star === star) : fresh;
  if (!pool.length) return null;
  let fact: Fact;
  if (star) fact = pick(rng, pool);
  else {
    // The favourite comes up more often; the star they just talked about less.
    const weighted = pool.flatMap((x) => Array<Fact>(x.star === chat.fav ? 4 : x.star === chat.star ? 1 : 2).fill(x));
    fact = pick(rng, weighted);
  }
  const shown = chat.log.slice(-14).some((m) => m.photo === fact.star);
  const left = factsOf(fact.star).filter((x) => x.id !== fact.id && !save.facts.includes(x.id)).length;
  const name = starById.get(fact.star)!.name;
  const lines: Line[] = [pick(rng, opener ?? fan.fact)];
  if (!shown) lines.push({ photo: fact.star });
  lines.push({ fact: fact.id }, fact.ask);
  return {
    lines,
    choices: fact.replies.map((r) => ({
      say: r.say,
      then: rng() < 0.45 ? { lines: [r.back, pick(rng, fan.steer)], choices: steer(save, fan, name, left > 0, fact.star, rng) } : { lines: [r.back] },
    })),
  };
}

function steer(save: Save, fan: Fan, name: string, more: boolean, star: string, rng: Rng): Choice[] {
  const out: Choice[] = [];
  if (more) out.push({ say: `More about ${name}!`, go: { fact: star } });
  out.push({ say: "Tell me about someone else", go: "fact" });
  const rest: Choice[] = shuffle(rng, [
    { say: "Quiz me!", go: "quiz" },
    ...(fan.answers.some((a) => !save.chats[fan.id].used.includes(`a:${a.q}`)) ? [{ say: "Can I ask YOU something?", go: "answer" as const }] : []),
    ...(QUESTIONS.some((q) => !save.mem[q.key]) ? [{ say: "Ask me something", go: "question" as const }] : []),
    { say: "Surprise me", go: "any" },
  ]);
  return [...out, ...rest.slice(0, 3 - out.length)];
}

function quizBeat(save: Save, fan: Fan, rng: Rng, seenOnly: boolean): Beat | null {
  const pool = factsForFan(fan.id).filter((x) => x.quiz && save.facts.includes(x.id) === seenOnly);
  if (!pool.length || (seenOnly && pool.length < 2)) return null;
  const recent = new Set(save.chats[fan.id].log.slice(-40).flatMap((m) => (m.text ? [m.text] : [])));
  const fact = pick(rng, pool.filter((x) => !recent.has(x.quiz!.q)).length ? pool.filter((x) => !recent.has(x.quiz!.q)) : pool);
  const { q, right, wrong } = fact.quiz!;
  // The fact itself follows a question about something new, so it lands in the scrapbook.
  const tail: Line[] = seenOnly ? [] : [{ fact: fact.id }];
  if (rng() < 0.3) {
    const honest = rng() < 0.5;
    const claim = honest ? right : pick(rng, wrong);
    const win: Beat = { lines: [pick(rng, fan.right), ...(honest ? [] : [`It's ${lowerStart(right)}.`]), ...tail] };
    const lose: Beat = { lines: [pick(rng, fan.wrong), honest ? "I was telling the truth!" : `It's ${lowerStart(right)}.`, ...tail] };
    return {
      lines: ["True or am I kidding?", q, `I say: ${claim}.`],
      choices: [
        { say: "True", then: honest ? win : lose, quiz: honest ? "right" : "wrong" },
        { say: "You're kidding", then: honest ? lose : win, quiz: honest ? "wrong" : "right" },
      ],
    };
  }
  return {
    lines: [pick(rng, seenOnly ? ["Pop quiz! Were you listening?", "Let's see what you remember.", "Memory test."] : ["Quiz! This is a new one.", "Guess this one.", "Let's see if you know this."]), q],
    choices: shuffle(rng, [
      { say: right, quiz: "right" as const, then: { lines: [pick(rng, fan.right), ...tail] } },
      ...wrong.map((w) => ({ say: w, quiz: "wrong" as const, then: { lines: [pick(rng, fan.wrong), `It's ${lowerStart(right)}.`, ...tail] } })),
    ]),
  };
}

/** "A Korean party game" → "a Korean party game"; names stay as they are. */
const lowerStart = (s: string) => s.replace(/^(An?|The|In a|One|Her)\s/, (m) => m.toLowerCase());

function questionBeat(save: Save, fan: Fan, rng: Rng, q?: Question): Beat | null {
  const open = QUESTIONS.filter((x) => !save.mem[x.key]);
  const it = q ?? (open.length ? pick(rng, open) : null);
  if (!it) return null;
  const mine = it.options.find((o) => o.value === fan.taste[it.key]);
  return {
    lines: [pick(rng, it.asks)],
    choices: it.options.map((o) => ({
      say: o.say,
      set: { [it.key]: o.value },
      // A mood is not something to compare or joke about.
      then: { lines: it.key === "mood" || !mine ? [o.back] : [o.back, o.value === mine.value ? pick(rng, fan.same) : `${pick(rng, fan.differ)} My answer: ${lowerAnswer(mine.say)}.`] },
    })),
  };
}

const lowerAnswer = (s: string) => (/^I\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

/** The player asks; the fan answers and asks back. */
function answerBeat(save: Save, fan: Fan, rng: Rng): Beat | null {
  const used = save.chats[fan.id].used;
  const left = fan.answers.filter((a) => !used.includes(`a:${a.q}`));
  if (!left.length) return null;
  return {
    lines: [pick(rng, ["Your turn! Ask me anything.", "Enough about stars for a second. What do you want to know about me?", "Go on, ask me something."])],
    choices: [
      ...shuffle(rng, left).slice(0, 3).map((a): Choice => ({
        say: a.q,
        then: { lines: [a.a, a.ask], choices: a.replies.map(([say, back]) => ({ say, then: { lines: [back] } })) },
      })),
      ...(left.length < 3 ? [{ say: "Let's go back to the music", go: "fact" as const }] : []),
    ],
  };
}

function momentBeat(save: Save, fan: Fan, rng: Rng): { id: string; beat: Beat } | null {
  const chat = save.chats[fan.id];
  const level = levelOf(chat.hearts);
  const everywhere = Object.values(save.chats).flatMap((x) => x.used);
  const list = MOMENTS.filter(
    (m) =>
      (!m.fan || m.fan === fan.id) &&
      (m.level ?? 0) <= level &&
      (m.group === undefined || m.group === !!save.mem.group) &&
      !everywhere.includes(`m:${m.id}`),
  );
  return list.length ? pick(rng, list) : null;
}

/** Things the player said before, here or to another fan, come back. */
function recallBeat(save: Save, fan: Fan, rng: Rng): { id: string; beat: Beat } | null {
  const chat = save.chats[fan.id];
  const options: { id: string; beat: Beat }[] = [];
  const others = FANS.filter((x) => x.id !== fan.id && save.chats[x.id].met);

  for (const other of others) {
    const fav = save.chats[other.id].fav;
    if (!fav) continue;
    const star = starById.get(fav)!;
    options.push({
      id: `r:${other.id}:${fav}`,
      beat: {
        lines: [`${other.name} says you're into ${star.name}. Is that true?`],
        choices: [
          { say: "Yes, completely", then: { lines: [`I like that. ${other.name} won't stop talking about it either.`] } },
          { say: "It's just a phase", then: { lines: ["Ha! That's what everyone says before they buy the lightstick."] } },
          { say: `${other.name} talks a lot`, then: { lines: ["All of us do. Welcome to the group."] } },
        ],
      },
    });
  }
  for (const q of QUESTIONS) {
    const o = q.options.find((x) => x.value === save.mem[q.key]);
    if (!o) continue;
    options.push({
      id: `r:${q.key}:${o.value}`,
      beat: {
        lines: [pick(rng, [`I remembered something: ${o.recall}. Still true?`, `Hold on, ${o.recall}, right?`, `I was telling a friend about you. I said ${o.recall}.`])],
        choices: [
          { say: "Still true", then: { lines: [pick(rng, ["Good, my memory works.", "I knew it.", "Some things don't change. I like that."])] } },
          { say: "I've changed my mind", then: questionBeat(save, fan, rng, q)! },
          { say: "You remembered!", then: { lines: [pick(rng, ["Of course I did.", "I remember the important things. Phone numbers, no. This, yes."])] } },
        ],
      },
    });
  }
  if (chat.fav && chat.log.length > 40) {
    const name = starById.get(chat.fav)!.name;
    options.push({
      id: `r:fav:${chat.fav}`,
      beat: {
        lines: [`Is it still ${name} for you, or did someone else steal your heart?`],
        choices: [
          { say: `Still ${name}`, then: { lines: ["Loyal. That deserves a lightstick wave."] } },
          { say: "Someone stole it...", then: { lines: ["I KNEW it. Who?"], input: "star" } },
        ],
      },
    });
  }
  const fresh = options.filter((x) => !chat.used.includes(x.id));
  return fresh.length ? pick(rng, fresh) : null;
}

function byeBeat(fan: Fan, rng: Rng): Beat {
  return {
    lines: [pick(rng, ["I have to go in a minute.", "Oh, look at the time.", "One minute left on my break."]), "One more thing, or see you later?"],
    choices: [
      { say: "One more thing!", then: { lines: ["Ha, okay! I can stay a bit."] } },
      { say: "See you later!", then: { lines: [pick(rng, fan.bye)], go: "bye" } },
    ],
  };
}

const idleChoices = (rng: Rng): Choice[] => [
  { say: pick(rng, ["Hey, are you there?", "I'm back!", "Got a minute?"]), go: "any" },
  { say: "Tell me a fun fact", go: "fact" },
  { say: "Quiz me!", go: "quiz" },
];

/** Picks the next scene. Never returns an empty one, so a chat has no dead end. */
export function nextScene(save: Save, id: FanId, rng: Rng, go: Go = "any"): { beat: Beat; kind: string; used?: string } {
  const fan = fanById.get(id)!;
  const chat = save.chats[id];

  if (typeof go === "object") {
    const beat = factBeat(save, fan, rng, go.fact, fan.more);
    if (beat) return { beat, kind: "fact" };
  }
  if ((typeof go === "object" || go === "fact") && !factsForFan(id).some((x) => !save.facts.includes(x.id))) {
    const quiz = quizBeat(save, fan, rng, true)!;
    return { beat: { ...quiz, lines: ["You've already got every fact I have! So now I test you.", ...quiz.lines] }, kind: "quiz" };
  }
  type Scene = { beat: Beat; kind: string; used?: string } | null;
  const make: Record<string, () => Scene> = {
    fact: () => wrap("fact", factBeat(save, fan, rng)),
    quiz: () => wrap("quiz", (rng() < 0.75 ? quizBeat(save, fan, rng, true) : null) ?? quizBeat(save, fan, rng, false) ?? quizBeat(save, fan, rng, true)),
    question: () => wrap("question", questionBeat(save, fan, rng)),
    answer: () => wrap("answer", answerBeat(save, fan, rng)),
    moment: () => {
      const m = momentBeat(save, fan, rng);
      return m && { beat: m.beat, kind: "moment", used: `m:${m.id}` };
    },
    recall: () => {
      const r = recallBeat(save, fan, rng);
      return r && { beat: r.beat, kind: "recall", used: r.id };
    },
  };
  if (typeof go === "string" && go !== "any" && go !== "bye") {
    const scene = make[go]!();
    if (scene) return scene;
  } else if (go === "any" && chat.scenes >= VISIT) {
    return { beat: byeBeat(fan, rng), kind: "bye" };
  }
  const weights: Record<string, number> = { fact: 5, quiz: 2, question: 2.5, answer: 1.5, moment: 2, recall: 1.5 };
  const left = Object.keys(weights).filter((k) => k !== chat.last);
  while (left.length) {
    let roll = rng() * left.reduce((n, k) => n + weights[k]!, 0);
    const at = Math.max(0, left.findIndex((k) => (roll -= weights[k]!) < 0));
    const scene = make[left[at]!]!();
    if (scene) return scene;
    left.splice(at, 1);
  }
  return make[chat.last]?.() ?? make.quiz!()!;
}

const wrap = (kind: string, beat: Beat | null) => beat && { beat, kind };

// ---- State ----

function firstChat(fan: Fan, rng: Rng): Pick<ChatState, "now"> & { hello: string } {
  return {
    hello: pick(rng, fan.hello),
    now: {
      lines: [],
      choices: [
        { say: `Hi ${fan.name}!`, go: "any" },
        { say: "Tell me about you", then: { lines: [`${fan.about}. That's me in one line.`] } },
        { say: "Wait, are you real?", then: { lines: ["No, I'm made up, and somebody wrote my messages in advance. But the facts I tell you about the stars are real."] } },
      ],
    },
  };
}

export function newSave(rng: Rng = Math.random): Save {
  let id = 1;
  const chats = {} as Save["chats"];
  for (const fan of FANS) {
    const { hello, now } = firstChat(fan, rng);
    chats[fan.id] = { met: false, log: [{ id: id++, from: "fan", text: hello }], read: 0, now, hearts: 0, scenes: 0, used: [], last: "" };
  }
  return { v: 1, mem: {}, facts: [], quiz: { right: 0, total: 0 }, turns: 0, nextId: id, chats };
}

/** Adds messages and scene state on a copy, so React sees a new object. */
class Turn {
  save: Save;
  chat: ChatState;
  readonly id: FanId;
  readonly rng: Rng;
  constructor(save: Save, id: FanId, rng: Rng) {
    this.id = id;
    this.rng = rng;
    this.chat = { ...save.chats[id], log: [...save.chats[id].log], used: [...save.chats[id].used] };
    this.save = { ...save, mem: { ...save.mem }, facts: [...save.facts], quiz: { ...save.quiz }, chats: { ...save.chats, [id]: this.chat } };
  }
  push(msg: Omit<Msg, "id">) {
    this.chat.log.push({ id: this.save.nextId++, ...msg });
  }
  lines(lines: Line[]) {
    for (const line of lines) {
      if (typeof line === "string") this.push({ from: "fan", text: fill(line, this.save, this.id) });
      else if ("photo" in line) this.push({ from: "fan", photo: line.photo });
      else {
        const fact = factById.get(line.fact)!;
        this.push({ from: "fan", text: fact.text, fact: fact.id });
        if (!this.save.facts.includes(fact.id)) this.save.facts.push(fact.id);
        this.chat.star = fact.star;
      }
    }
  }
  /** Says a beat, and rolls on into the next scene when the beat asks nothing. */
  play(beat: Beat) {
    let at: Beat = beat;
    for (;;) {
      this.lines(at.lines);
      if (at.choices?.length || at.input) {
        this.chat.now = { lines: [], choices: at.choices, input: at.input };
        return;
      }
      if (at.then) {
        at = at.then;
        continue;
      }
      if (at.go === "bye") {
        this.chat.away = true;
        this.chat.scenes = 0;
        this.chat.now = { lines: [], choices: idleChoices(this.rng) };
        return;
      }
      at = this.scene(at.go);
    }
  }
  scene(go?: Go): Beat {
    if (!this.chat.met) return this.intro();
    const next = nextScene(this.save, this.id, this.rng, go);
    // Only quizzes left: old stories and questions may come round again.
    if (next.kind === "quiz" && this.chat.last === "quiz") this.chat.used = [];
    this.chat.scenes = next.kind === "bye" ? VISIT - 3 : this.chat.scenes + 1;
    this.chat.last = next.kind;
    if (next.used) this.chat.used.push(next.used);
    return next.beat;
  }
  intro(): Beat {
    this.chat.met = true;
    const friend = FANS.find((x) => x.id !== this.id && this.save.chats[x.id].met);
    const favourite: Beat = { lines: [`I mostly talk about these. Who's your favourite?`], input: "star" };
    if (this.save.mem.nick) return { lines: [friend ? `${friend.name} told me about you! You're ${this.save.mem.nick}, right?` : "Nice to see you{nick}!"], then: favourite };
    if (this.save.mem.nick === "") return favourite;
    return { lines: [`What should I call you?`], input: "nick", then: favourite };
  }
  hearts(n: number) {
    const before = levelOf(this.chat.hearts);
    this.chat.hearts += n;
    const after = levelOf(this.chat.hearts);
    if (after > before) this.push({ from: "note", text: `You and ${fanById.get(this.id)!.name} are now: ${LEVELS[after]!.name}` });
  }
  done(): Save {
    const cut = Math.max(0, this.chat.log.length - LOG_MAX);
    if (cut) {
      this.chat.log.splice(0, cut);
      this.chat.read = Math.max(0, this.chat.read - cut);
    }
    this.save.turns++;
    return this.save.turns % NUDGE_EVERY === 0 ? nudge(this.save, this.id, this.rng) : this.save;
  }
}

/** The player's own message is seen at once. */
function said(t: Turn, text: string, heart: boolean) {
  t.chat.away = false;
  t.push({ from: "me", text, ...(heart ? { heart: true } : {}) });
  t.chat.read = t.chat.log.length;
}

export function choose(save: Save, id: FanId, index: number, rng: Rng = Math.random): Save {
  const choice = save.chats[id].now.choices?.[index];
  if (!choice) return save;
  const t = new Turn(save, id, rng);
  const wasAway = save.chats[id].away;
  if (choice.set) Object.assign(t.save.mem, choice.set);
  if (choice.quiz) {
    t.save.quiz.total++;
    if (choice.quiz === "right") t.save.quiz.right++;
  }
  if (t.chat.last === "answer" && fanById.get(id)!.answers.some((a) => a.q === choice.say)) t.chat.used.push(`a:${choice.say}`);
  said(t, fill(choice.say, t.save, id), choice.quiz === "right" || rng() < 0.22);
  t.hearts(choice.hearts ?? (choice.quiz === "right" ? 3 : 1));
  if (wasAway) t.lines([pick(rng, fanById.get(id)!.back)]);
  t.play(choice.then ? { ...choice.then, go: choice.then.go ?? choice.go } : { lines: [], go: choice.go });
  return t.done();
}

export const NICK_MAX = 14;
export const cleanNick = (raw: string) => raw.replace(/[{}<>]/g, "").replace(/\s+/g, " ").trim().slice(0, NICK_MAX);

export function sayNick(save: Save, id: FanId, raw: string, rng: Rng = Math.random): Save {
  if (save.chats[id].now.input !== "nick") return save;
  const nick = cleanNick(raw);
  const t = new Turn(save, id, rng);
  t.save.mem.nick = nick;
  said(t, nick || "Let's skip names", !!nick);
  t.hearts(1);
  t.play({
    lines: [nick ? pick(rng, [`${nick}! Good name.`, `Hello ${nick}, nice to meet you.`]) : "No problem. A mystery guest!", "I mostly talk about these. Who's your favourite?"],
    input: "star",
  });
  return t.done();
}

export function sayStar(save: Save, id: FanId, star: string, rng: Rng = Math.random): Save {
  const it = starById.get(star);
  if (save.chats[id].now.input !== "star" || it?.fan !== id) return save;
  const fan = fanById.get(id)!;
  const t = new Turn(save, id, rng);
  t.chat.fav = star;
  said(t, it.name, true);
  t.hearts(2);
  const fact = factBeat(t.save, fan, rng, star, [`${it.name}! ${pick(rng, fan.yes)}`]);
  t.chat.last = "fact";
  t.play(fact ?? { lines: [`${it.name}! ${pick(rng, fan.yes)}`, "I've already told you everything I know about them. Your heart has good taste."] });
  return t.done();
}

/** Another fan starts talking, so the inbox has something new in it. */
function nudge(save: Save, busy: FanId, rng: Rng): Save {
  const quiet = FANS.filter((x) => x.id !== busy && save.chats[x.id].met && save.chats[x.id].read === save.chats[x.id].log.length && save.chats[x.id].away);
  if (!quiet.length) return save;
  const fan = pick(rng, quiet);
  const t = new Turn(save, fan.id, rng);
  t.chat.away = false;
  t.lines([pick(rng, fan.back)]);
  t.play({ lines: [], go: "any" });
  return t.save;
}

export function markRead(save: Save, id: FanId, read: number): Save {
  const chat = save.chats[id];
  if (read === chat.read) return save;
  return { ...save, chats: { ...save.chats, [id]: { ...chat, read: Math.min(read, chat.log.length) } } };
}

export const TOTAL_FACTS = FACTS.length;
