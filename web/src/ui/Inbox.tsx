import { FANS } from "../content/fans";
import { type FanId, starById } from "../content/stars";
import { LEVELS, levelOf } from "../game/engine";
import type { Save } from "../game/types";
import { Avatar } from "./Avatar";

export function Inbox({ save, open, onOpen }: { save: Save; open: FanId | null; onOpen: (id: FanId) => void }) {
  return (
    <ul className="min-h-0 flex-1 overflow-y-auto">
      {FANS.map((fan) => {
        const chat = save.chats[fan.id];
        const unread = chat.log.length - chat.read;
        // The preview shows the newest line that has arrived, or the waiting one.
        const last = chat.log[unread > 0 ? chat.read : chat.log.length - 1];
        const preview = last?.photo ? `Photo of ${starById.get(last.photo)?.name}` : last?.text;
        return (
          <li key={fan.id}>
            <button
              type="button"
              onClick={() => onOpen(fan.id)}
              aria-current={open === fan.id ? "true" : undefined}
              className={`flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset ${open === fan.id ? "wide:bg-panel" : ""}`}
            >
              <Avatar id={fan.id} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-bold">{fan.name}</span>
                  <span className="shrink-0 text-xs text-muted">{LEVELS[levelOf(chat.hearts)]!.name}</span>
                </span>
                <span className={`block truncate text-sm ${unread ? "font-semibold text-ink" : "text-muted"}`}>
                  {last?.from === "me" && "You: "}
                  {preview}
                </span>
                {!chat.met && <span className="block truncate text-xs text-muted">{fan.about}</span>}
              </span>
              {unread > 0 && open !== fan.id && (
                <span className="flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-bubble px-1.5 text-xs font-bold text-white" aria-label={`${unread} new`}>
                  {unread}
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
