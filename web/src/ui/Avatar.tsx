import type { FanId } from "../content/stars";

const LOOK: Record<FanId, { bg: string; skin: string; hair: string; top: string }> = {
  nari: { bg: "#fbcfe8", skin: "#f7d3b5", hair: "#3b2a2a", top: "#be185d" },
  theo: { bg: "#bfdbfe", skin: "#c98f63", hair: "#1f1b2e", top: "#1d4ed8" },
  bex: { bg: "#fde68a", skin: "#fbe0cd", hair: "#c2410c", top: "#374151" },
  omar: { bg: "#bbf7d0", skin: "#a56b43", hair: "#221a16", top: "#047857" },
};

/** Drawn faces for the invented fans. */
export function Avatar({ id, className = "size-12" }: { id: FanId; className?: string }) {
  const { bg, skin, hair, top } = LOOK[id];
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 rounded-full ${className}`} aria-hidden="true">
      <rect width="64" height="64" fill={bg} />
      {id === "nari" && <path d="M14 34c0-16 8-23 18-23s18 7 18 23v18H14z" fill={hair} />}
      {id === "bex" && <path d="M15 32c-2-14 6-22 17-22s19 8 17 22c3 4 2 9-2 11H17c-4-2-5-7-2-11z" fill={hair} />}
      <path d="M12 64c0-11 9-16 20-16s20 5 20 16z" fill={top} />
      <rect x="27" y="40" width="10" height="11" rx="4" fill={skin} />
      <ellipse cx="32" cy="32" rx="12" ry="14" fill={skin} />
      {id === "nari" && <path d="M20 29c0-10 5-14 12-14s12 4 12 14c-6 0-8-3-9-5-3 3-9 5-15 5z" fill={hair} />}
      {id === "theo" && <path d="M19 27c-1-10 5-16 14-16 8 0 14 5 12 16-2-3-4-5-7-6-5 2-13 1-15 0-2 1-3 3-4 6z" fill={hair} />}
      {id === "bex" && <path d="M20 27c0-8 5-12 12-12s12 4 12 12c-7-4-17-4-24 0z" fill={hair} />}
      {id === "omar" && (
        <>
          <path d="M20 26c0-9 5-14 12-14s12 5 12 14l-2-4c-5-3-15-3-20 0z" fill={hair} />
          <path d="M20 33c0 9 5 14 12 14s12-5 12-14c-2 5-6 6-12 6s-10-1-12-6z" fill={hair} />
          <g fill="none" stroke="#111827" strokeWidth="1.5">
            <circle cx="27" cy="31" r="4" />
            <circle cx="37" cy="31" r="4" />
            <path d="M31 31h2" />
          </g>
        </>
      )}
      {id === "theo" && <path d="M19 23h26" stroke="#ef4444" strokeWidth="3.5" />}
      <circle cx="27" cy="31" r="1.6" fill="#1f2937" />
      <circle cx="37" cy="31" r="1.6" fill="#1f2937" />
      <path d={id === "bex" ? "M28.5 39h7" : "M28 38c2 3 6 3 8 0"} fill="none" stroke={id === "omar" ? "#fff" : "#7f1d1d"} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
