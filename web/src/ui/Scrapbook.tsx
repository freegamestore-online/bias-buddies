import { clueWiki, cluesOf } from "../content/facts";
import { commonsPage, licenseUrl, STARS, wikiUrl } from "../content/stars";
import { MAX_SCORE, TOTAL_STARS } from "../game/engine";
import { StarPhoto } from "./StarPhoto";

/** The stars the player has found, with all their clues and sources, and the photo credits. */
export function Scrapbook({ found }: { found: Record<string, number> }) {
  const stars = STARS.filter((s) => s.id in found);
  const hidden = TOTAL_STARS - stars.length;
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
      <p className="mb-3 rounded-xl bg-panel p-3 text-sm text-muted">
        {hidden === 0 ? "You found every star!" : stars.length ? `${hidden} still hidden.` : "Empty for now. Every star you guess right is kept here, with all their clues."}
      </p>
      <ul className="mb-5 flex flex-col gap-3">
        {stars.map((star) => (
          <li key={star.id} className="overflow-hidden rounded-2xl border border-line">
            <div className="flex items-center gap-3 p-2">
              <StarPhoto star={star} className="size-16 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="font-bold">{star.name}</p>
                <p role="img" aria-label={`${found[star.id]} of ${MAX_SCORE} stars`} className="text-sm text-accent">
                  {"★".repeat(found[star.id]!)}
                  <span className="text-muted">{"☆".repeat(MAX_SCORE - found[star.id]!)}</span>
                </p>
              </div>
            </div>
            <p className="border-t border-line px-3 pt-2 text-xs font-bold text-muted">The clues, as the game wrote them</p>
            <ul className="flex flex-col gap-2 px-3 pt-1 pb-2 text-sm">
              {cluesOf(star.id).map((x) => (
                <li key={x.id}>
                  {x.text}{" "}
                  <a href={wikiUrl(clueWiki(x))} target="_blank" rel="noreferrer" className="text-accent underline">Source</a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <section>
        <h3 className="mb-2 text-sm font-bold text-muted">Photo credits</h3>
        <p className="mb-2 text-xs text-muted">All photos come from Wikimedia Commons and are shown smaller and cropped. Stars without an open licensed photo have a drawn card.</p>
        <ul className="flex flex-col gap-1.5 text-xs">
          {STARS.filter((s) => s.photo).map((s) => (
            <li key={s.id}>
              <span className="font-semibold">{s.name}:</span> {s.photo!.author},{" "}
              {licenseUrl(s.photo!.license) ? (
                <a href={licenseUrl(s.photo!.license)} target="_blank" rel="noreferrer" className="text-accent underline">{s.photo!.license}</a>
              ) : (
                s.photo!.license
              )}
              ,{" "}
              <a href={commonsPage(s.photo!.file)} target="_blank" rel="noreferrer" className="text-accent underline">original</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
