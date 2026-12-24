import { newSave } from "./engine";
import type { Save } from "./types";

const KEY = "bias-buddies-save";

export function loadSave(): Save {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as Save | null;
    if (raw?.v === 1 && ["nari", "theo", "bex", "omar"].every((id) => Array.isArray(raw.chats?.[id as "nari"]?.log))) return raw;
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
