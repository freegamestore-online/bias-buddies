import { FANS } from "../content/fans";
import { factsOf, factWiki } from "../content/facts";
import { commonsPage, licenseUrl, STARS, starsOf, wikiUrl } from "../content/stars";
import { StarPhoto } from "./StarPhoto";

/** Every fact the player has been told, by star, with sources and photo credits. */
export function Scrapbook({ facts }: { facts: string[] }) {
  const have = new Set(facts);
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
      {!facts.length && <p className="mb-3 rounded-xl bg-panel p-3 text-sm text-muted">Empty for now. Every fact a fan tells you is kept here.</p>}
      {FANS.map((fan) => (
        <section key={fan.id} className="mb-5">
          <h3 className="mb-2 text-sm font-bold text-muted">From {fan.name}</h3>
          <ul className="flex flex-col gap-3">
            {starsOf(fan.id).map((star) => {
              const all = factsOf(star.id);
              const known = all.filter((x) => have.has(x.id));
              return (
                <li key={star.id} className="overflow-hidden rounded-2xl border border-line">
                  <div className="flex items-center gap-3 p-2">
                    {known.length ? (
                      <StarPhoto star={star} className="size-16 shrink-0 rounded-xl" />
                    ) : (
                      <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-panel text-2xl text-muted" aria-hidden="true">?</span>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{star.name}</p>
                      <p className="text-xs text-muted">{known.length} of {all.length} facts</p>
                    </div>
                  </div>
                  {known.length > 0 && (
                    <ul className="flex flex-col gap-2 border-t border-line px-3 py-2 text-sm">
                      {known.map((x) => (
                        <li key={x.id}>
                          {x.text}{" "}
                          <a href={wikiUrl(factWiki(x))} target="_blank" rel="noreferrer" className="text-accent underline">Source</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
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
