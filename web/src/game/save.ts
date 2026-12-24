import { starById } from "../content/stars";
import { cleanNick, newSave, SLOTS } from "./engine";
import type { Memory, Save } from "./types";

const KEY = "bias-buddies-save";

export function loadSave(): Save {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as { v?: number; mem?: Memory & { group?: string }; found?: Save["found"] } | null;
    if (raw?.v === 3) {
      const save = raw as Save;
      if (Array.isArray(save.deck) && save.found && SLOTS.every((s) => Array.isArray(save.chats?.[s]?.log) && starById.has(save.chats[s].star))) return save;
    }
    // The second version brought up other people in the chats. New chats, but everything found and said stays.
    if (raw?.v === 2 && raw.mem && raw.found) return newSave(Math.random, raw.mem, Object.fromEntries(Object.entries(raw.found).filter(([id]) => starById.has(id))));
    // The first version had made-up fans. Its chats are gone, but the nickname stays.
    if (raw?.v === 1 && typeof raw.mem?.nick === "string") return newSave(Math.random, { nick: cleanNick(raw.mem.nick) });
  } catch {
    // A broken save starts a new one.
  }
  return newSave();
}

export function storeSave(save: Save) {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    // Private mode or a full disk: the chat still works, it just isn't kept.
  }
}
