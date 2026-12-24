# Bias Buddies

A free guessing game on FreeGameStore: players chat with mystery idols and guess who they are.

- Subdomain: `bias-buddies.freegamestore.online`
- Dev: `pnpm install`, then `pnpm dev` in `web`
- Test and build: `pnpm test` and `pnpm build` in `web`
- Deploy: a push to `main` goes live by itself through GitHub Actions

Free, MIT-licensed, no tracking. For platform conventions, read
https://freegamestore.online/skills.md
before writing or changing anything.

## Content rules
- Each chat is a "Who am I?" quiz. What the mystery idol says about themselves is only ever a checked fact worded as a clue: no invented opinions, feelings, plans, romance or quotes.
- The label that this is a game and not the real star stays in the inbox and in every chat.
- Nothing on the page may give the name away before the reveal: no title, picture, label, alt text or file name.
- Groups say "we", soloists say "I", and small talk in `lines.ts` says neither.
- Facts about stars are public career or fun facts, each checked against its source. No rumours, dating, health or private matters.
- Photos need an open licence, with author and licence in `stars.ts`. A star without one gets a drawn card.
- No AI at play time: every message is written in advance.

## Where things are
- `web/src/content`: stars, clues and profiles (`facts.ts`), small talk (`lines.ts`), questions to the player
- `web/src/game/engine.ts`: picks what comes next and remembers what the player said
- `web/src/game/save.ts`: saves chats on the device
- `web/src/ui`: inbox, conversation, guess picker, scrapbook
- `web/scripts/get-photos.mjs`: copies the photos from Wikimedia Commons at build time, since the live page can't load them from there
- `web/scripts/make-icons.mjs`: draws the app icons

## Styling
- Tailwind 4 on tokens. `index.css` holds tokens and base rules only, no feature classes.
- No inline `style={{}}` unless the value is computed at runtime; comment it `dynamic`.
- `pnpm build` runs `scripts/check-styling.mjs` and fails on a regression.
