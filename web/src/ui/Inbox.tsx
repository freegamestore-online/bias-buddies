import { MAX_SCORE, SLOTS, scoreOf, titleOf } from "../game/engine";
import type { Save, Slot } from "../game/types";
import { Avatar } from "./Avatar";

export function Inbox({ save, open, onOpen }: { save: Save; open: Slot | null; onOpen: (slot: Slot) => void }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <p className="border-b border-line bg-panel px-4 py-2.5 text-xs text-muted">
        A guessing game with clues written in advance. These are not the real stars, and no star has anything to do with it.
      </p>
      <ul>
        {SLOTS.map((slot) => {
          const chat = save.chats[slot];
          const unread = chat.log.length - chat.read;
          const revealed = chat.status !== "open" && !unread;
          // The preview shows the newest line that has arrived, or the waiting one.
          const last = chat.log[unread > 0 ? chat.read : chat.log.length - 1];
          const status = !revealed ? (chat.started ? "Guessing" : "New") : chat.status === "won" ? "★".repeat(scoreOf(chat)) + "☆".repeat(MAX_SCORE - scoreOf(chat)) : "Given up";
          return (
            <li key={slot}>
              <button
                type="button"
                onClick={() => onOpen(slot)}
                aria-current={open === slot ? "true" : undefined}
                className={`flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset ${open === slot ? "wide:bg-panel" : ""}`}
              >
                <Avatar n={chat.n} star={revealed ? chat.star : undefined} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate font-bold">{revealed ? titleOf(chat) : `Mystery idol ${chat.n}`}</span>
                    <span className="shrink-0 text-xs text-muted">{status}</span>
                  </span>
                  <span className={`block truncate text-sm ${unread ? "font-semibold text-ink" : "text-muted"}`}>
                    {last?.from === "me" && "You: "}
                    {last?.text ?? "Photo"}
                  </span>
                </span>
                {unread > 0 && open !== slot && (
                  <span className="flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-bubble px-1.5 text-xs font-bold text-white" aria-label={`${unread} new`}>
                    {unread}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
