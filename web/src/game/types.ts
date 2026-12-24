import type { MemKey } from "../content/questions";
import type { FanId } from "../content/stars";

/** One line a fan sends. `fact` lines put the fact in the scrapbook. */
export type Line = string | { photo: string } | { fact: string };

/** Where the conversation goes when a choice has no scripted follow-up. */
export type Go = "any" | "fact" | "quiz" | "answer" | "question" | "bye" | { fact: string };

export interface Choice {
  say: string;
  set?: Partial<Memory>;
  hearts?: number;
  quiz?: "right" | "wrong";
  then?: Beat;
  go?: Go;
}

/** Plain data, so a chat can be saved in the middle of a scene. */
export interface Beat {
  lines: Line[];
  choices?: Choice[];
  /** Ask for a typed nickname, or for a star from the fan's list. */
  input?: "nick" | "star";
  then?: Beat;
  go?: Go;
}

export type Memory = Partial<Record<MemKey, string>> & { group?: string };

export interface Msg {
  id: number;
  from: "fan" | "me" | "note";
  text?: string;
  photo?: string;
  fact?: string;
  heart?: boolean;
}

export interface ChatState {
  met: boolean;
  log: Msg[];
  /** How many of `log` the player has seen arrive. */
  read: number;
  now: Beat;
  hearts: number;
  /** Scenes since the last goodbye. */
  scenes: number;
  /** Moments and "ask me" answers already used, so they don't repeat early. */
  used: string[];
  last: string;
  star?: string;
  fav?: string;
  away?: boolean;
}

export interface Save {
  v: 1;
  mem: Memory;
  facts: string[];
  quiz: { right: number; total: number };
  turns: number;
  nextId: number;
  chats: Record<FanId, ChatState>;
}
