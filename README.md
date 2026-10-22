# CODING AGENTS: READ THIS FIRST

This is a **handoff bundle** from Claude Design (claude.ai/design).

A user mocked up designs in HTML/CSS/JS using an AI design tool, then exported this bundle so a coding agent can implement the designs for real.

## What you should do — IMPORTANT

**Read the chat transcripts first.** There are 1 chat transcript(s) in `chats/`. The transcripts show the full back-and-forth between the user and the design assistant — they tell you **what the user actually wants** and **where they landed** after iterating. Don't skip them. The final HTML files are the output, but the chat is where the intent lives.

**Read `project/DP Arcade.dc.html` in full.** The user had this file open when they triggered the handoff, so it's almost certainly the primary design they want built. Read it top to bottom — don't skim. Then **follow its imports**: open every file it pulls in (shared components, CSS, scripts) so you understand how the pieces fit together before you start implementing.

**If anything is ambiguous, ask the user to confirm before you start implementing.** It's much cheaper to clarify scope up front than to build the wrong thing.

## About the design files

The design medium is **HTML/CSS/JS** — these are prototypes, not production code. Your job is to **recreate them pixel-perfectly** in whatever technology makes sense for the target codebase (React, Vue, native, whatever fits). Match the visual output; don't copy the prototype's internal structure unless it happens to fit.

**Don't render these files in a browser or take screenshots unless the user asks you to.** Everything you need — dimensions, colors, layout rules — is spelled out in the source. Read the HTML and CSS directly; a screenshot won't tell you anything they don't.

## Bundle contents

- `README.md` — this file
- `chats/` — conversation transcripts (read these!)
- `project/` — the `Louann's Digital Platforms Arcade` project files (HTML prototypes, assets, components)

---

# The app (Vite + React)

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/ (Vercel: framework preset "Vite")
```

- `src/sessions/launchlab.js`: all Level 01 content (speakers, game text, badges).
- `src/sessions/index.js`: the list of playable and locked levels.
- `src/config.js`: Which File? timer (20/30/45), confetti on/off, leaderboard on/off.
- `src/games/`: three reusable game types: `match` (Git Flow Puzzle), `sort` (Which File?) and `order` (Ship It!).
- Progress and accounts are saved in the browser's localStorage only (demo). Classmates on the leaderboard are sample data.

**Adding a session:** copy `src/sessions/launchlab.js`, give it a new `id`, `num`, game ids and badge ids, and write the new content. Then add it to `sessions` in `src/sessions/index.js` and remove one entry from `lockedLevels`.
