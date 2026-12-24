import { useState } from "react";
import { type Scene, starById, starsOf } from "../content/stars";
import { StarPhoto } from "./StarPhoto";

const GROUPS: { scene: Scene; title: string }[] = [
  { scene: "kpop", title: "K-pop" },
  { scene: "world", title: "Rest of the world" },
];

/** All the stars it could be. A tap selects, the button guesses, so a slip costs nothing. */
export function GuessPicker({ wrong, onGuess, onGiveUp, onClose }: { wrong: string[]; onGuess: (star: string) => void; onGiveUp: () => void; onClose: () => void }) {
  const [scene, setScene] = useState<Scene>("kpop");
  const [star, setStar] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1.5">
        {GROUPS.map((g) => (
          <button key={g.scene} type="button" aria-pressed={scene === g.scene} onClick={() => setScene(g.scene)} className={`min-h-11 min-w-0 flex-1 truncate rounded-full border-2 px-2 text-sm font-bold outline-none focus-visible:ring-2 focus-visible:ring-accent ${scene === g.scene ? "border-bubble text-ink" : "border-line text-muted"}`}>
            {g.title}
          </button>
        ))}
        <button type="button" onClick={onClose} aria-label="Back to the chat" className="flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <svg viewBox="0 0 24 24" className="size-6 stroke-current stroke-2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div key={scene} className="grid max-h-[38dvh] grid-cols-3 gap-2 overflow-y-auto p-0.5 wide:grid-cols-5 side:max-h-none side:grid-cols-2">
        {starsOf(scene).map((s) => {
          const out = wrong.includes(s.id);
          return (
            <button key={s.id} type="button" aria-label={s.name} disabled={out} aria-pressed={star === s.id} onClick={() => setStar(s.id)} className={`overflow-hidden rounded-xl border-2 bg-panel outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-35 ${star === s.id ? "border-bubble" : "border-line"}`}>
              <StarPhoto star={s} className="aspect-3/2 w-full" />
              <span className={`block px-1 py-1 text-xs leading-tight font-semibold ${out ? "line-through" : ""}`}>{s.name}</span>
            </button>
          );
        })}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={onGiveUp} className="min-h-11 rounded-full px-3 text-sm font-semibold text-muted outline-none focus-visible:ring-2 focus-visible:ring-accent">
          I give up
        </button>
        <button type="button" disabled={!star} onClick={() => star && onGuess(star)} className="min-h-11 min-w-0 flex-1 truncate rounded-full bg-bubble px-4 font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50">
          {star ? `It's ${starById.get(star)!.name}` : "Pick a star"}
        </button>
      </div>
    </div>
  );
}
