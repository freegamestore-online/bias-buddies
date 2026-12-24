# Bias Buddies

A free chat game for [FreeGameStore](https://freegamestore.online). You message four made-up fans, Nari, Theo, Bex and Omar, about real K-pop and pop stars. Your replies choose where each chat goes, and the fans remember what you say.

- No AI: every message is written in advance in `web/src/content`, and `web/src/game/engine.ts` picks what comes next.
- No star speaks in the game. The fans are invented; the facts about stars were checked on Wikipedia in December 2026 and link to their source.
- Photos are copied from Wikimedia Commons when the game is built and keep their own licences. Authors and licences are in `web/src/content/stars.ts` and shown at the end of the scrapbook in the game.
- `web/scripts/make-icons.mjs` draws the app icons at each build.

```
pnpm install
cd web
pnpm dev
pnpm test
pnpm build
```

## Mobile viewport defaults

The app starts at device width with page zoom restricted by the viewport meta tag
and `touch-action: pan-x pan-y` in `web/src/index.css`. The root clips horizontal
page overflow; vertical scrolling and explicit inner scrollers remain available.
Keep layouts responsive at 320px and put wide tables/carousels in their own scroll
containers. Maps and game canvases can handle their own gestures.

These defaults also apply when launched from the home screen. Browser or accessibility
settings can override zoom restrictions. FGS compliance requires the viewport zoom
restriction; provide game-level zoom controls for maps or images instead of removing
it. Keep the app's text-size controls available.
