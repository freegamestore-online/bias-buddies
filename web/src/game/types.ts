import type { MemKey } from "../content/questions";

export type Slot = "a" | "b" | "c" | "d";
export type ProfileKey = "scene" | "kind" | "from" | "debut";
export type Style = "tricky" | "fair" | "easy" | "surprise";
export type Memory = Partial<Record<MemKey, string>>;

/** What a reply does. Plain data, so a chat can be saved at any point. */
export type Act =
  | { do: "hello"; back?: boolean }
  | { do: "style"; style: Style }
  | { do: "profile"; key: ProfileKey }
  | { do: "clue"; easy?: boolean }
  | { do: "back"; text: string; set?: Memory }
  | { do: "real" }
  | { do: "guess" }
  | { do: "giveup" }
  | { do: "next" };

export interface Choice {
  say: string;
  act: Act;
}
/** What the player can do now. */
export interface Turn {
  choices?: Choice[];
  /** Ask for a typed nickname. */
  input?: "nick";
}

export interface Msg {
  id: number;
  from: "idol" | "me" | "note";
  text?: string;
  /** The star's photo, only ever sent at the reveal. */
  photo?: string;
  /** The number of the clue in this message. */
  clue?: number;
}

export interface Chat {
  /** "Mystery idol 7". */
  n: number;
  star: string;
  status: "open" | "won" | "gaveup";
  log: Msg[];
  /** How many of `log` the player has seen arrive. */
  read: number;
  now: Turn;
  style: Style;
  /** True once the clues have started, so guessing makes sense. */
  started: boolean;
  /** Clue ids and profile questions already used. */
  told: string[];
  asked: string[];
  wrong: string[];
  /** Turns taken in other chats since the last one here. */
  idle: number;
}

export interface Save {
  v: 2;
  mem: Memory;
  /** Stars still to come, last one first. */
  deck: string[];
  /** Stars guessed right, with the best score out of five. */
  found: Record<string, number>;
  nextId: number;
  nextN: number;
  chats: Record<Slot, Chat>;
}
