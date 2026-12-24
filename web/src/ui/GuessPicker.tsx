import { useState } from "react";
import { type Scene, starById, starsOf } from "../content/stars";
import { StarPhoto } from "./StarPhoto";

const GROUPS: { scene: Scene; title: string }[] = [
  { scene: "kpop", title: "K-pop" },
  { scene: "world", title: "Rest of the world" },
];

/** A sheet with all the stars it could be. A tap selects, the button guesses, so a slip costs nothing. */
export function GuessPicker({ wrong, onGuess, onGiveUp, onClose }: { wrong: string[]; onGuess: (star: string) => void; onGiveUp: () => void; onClose: () => void }) {
  const [scene, setScene] = useState<Scene>("kpop");
  const [star, setStar] = useState<string | null>(null);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      <div className="flex items-center justify-between">
        <h3 className="pl-1 text-lg font-extrabold">Who is it?</h3>
        <button type="button" onClick={onClose} aria-label="Back to the chat" className="flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <svg viewBox="0 0 24 24" className="size-8 rounded-full bg-panel stroke-current stroke-2 p-1.5" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="flex shrink-0 rounded-full bg-tint p-1">
        {GROUPS.map((g) => (
          <button key={g.scene} type="button" aria-pressed={scene === g.scene} onClick={() => setScene(g.scene)} className={`min-h-10 min-w-0 flex-1 truncate rounded-full px-2 text-sm font-bold outline-none focus-visible:ring-2 focus-visible:ring-accent ${scene === g.scene ? "bg-theirs text-ink shadow-xs" : "text-accent"}`}>
            {g.title}
          </button>
        ))}
      </div>
      <div key={scene} className="grid min-h-0 flex-1 grid-cols-4 content-start gap-x-1 gap-y-2 overflow-y-auto overscroll-contain py-1 wide:grid-cols-6 side:grid-cols-3">
        {starsOf(scene).map((s) => {
          const out = wrong.includes(s.id);
          const on = star === s.id;
          return (
            <button key={s.id} type="button" aria-label={s.name} disabled={out} aria-pressed={on} onClick={() => setStar(s.id)} className="group flex min-w-0 flex-col items-center gap-1 outline-none disabled:opacity-35">
              <span className={`relative rounded-full border-3 p-0.5 group-focus-visible:ring-2 group-focus-visible:ring-accent ${on ? "border-bubble" : "border-transparent"}`}>
                <StarPhoto star={s} mini className="size-15 rounded-full side:size-13" />
                {on && (
                  <svg viewBox="0 0 24 24" className="absolute -right-0.5 -bottom-0.5 size-6 rounded-full bg-bubble fill-none stroke-white stroke-3 p-1 ring-2 ring-paper" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className={`w-full text-center text-[11px] leading-tight font-semibold break-words ${out ? "line-through" : ""} ${on ? "text-accent" : ""}`}>{s.name}</span>
            </button>
          );
        })}
      </div>
      <div className="flex shrink-0 gap-2">
        <button type="button" onClick={onGiveUp} className="min-h-12 rounded-full px-3 text-sm font-semibold text-muted outline-none focus-visible:ring-2 focus-visible:ring-accent">
          I give up
        </button>
        <button type="button" disabled={!star} onClick={() => star && onGuess(star)} className="min-h-12 min-w-0 flex-1 truncate rounded-full bg-bubble px-4 font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:bg-panel disabled:text-muted">
          {star ? `It's ${starById.get(star)!.name}` : "Pick a star"}
        </button>
      </div>
    </div>
  );
}
