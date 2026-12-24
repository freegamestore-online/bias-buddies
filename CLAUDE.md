# Bias Buddies

A free chat game on FreeGameStore: players message four made-up fans about real pop stars.

- Subdomain: `bias-buddies.freegamestore.online`
- Dev: `pnpm install`, then `pnpm dev` in `web`
- Test and build: `pnpm test` and `pnpm build` in `web`
- Deploy: a push to `main` goes live by itself through GitHub Actions

Free, MIT-licensed, no tracking. For platform conventions, read
https://freegamestore.online/skills.md
before writing or changing anything.

## Content rules
- Chat partners are invented fans. A real star never speaks, is never quoted with made-up words and is never the chat partner.
- Facts about stars are public career or fun facts, each checked against its source. No rumours, dating, health or private matters.
- Photos need an open licence, with author and licence in `stars.ts`. A star without one gets a drawn card.
- No AI at play time: every message is written in advance.

## Where things are
- `web/src/content`: stars, facts, questions, the four fans and their stories
- `web/src/game/engine.ts`: picks what comes next and remembers what the player said
- `web/src/game/save.ts`: saves chats on the device
- `web/src/ui`: inbox, conversation, scrapbook
- `web/scripts/get-photos.mjs`: copies the photos from Wikimedia Commons at build time, since the live page can't load them from there
- `web/scripts/make-icons.mjs`: draws the app icons

## Styling
- Tailwind 4 on tokens. `index.css` holds tokens and base rules only, no feature classes.
- No inline `style={{}}` unless the value is computed at runtime; comment it `dynamic`.
- `pnpm build` runs `scripts/check-styling.mjs` and fails on a regression.
