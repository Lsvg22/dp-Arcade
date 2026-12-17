# DP Arcade · Digital Platforms

One level per guest speaker session, each with mini-games to review what you learned.

## Pages
- `index.html`: homepage (level select, leaderboard, badges)
- `level1.html`: Level 1 · LaunchLab (Ship It!, Which File?, Memory Match, Prompt Builder)
- `level2.html`: Level 2 · Nick Goh (Hire the Agent, Red Pen Validator, Higher or Lower)
- `level3.html`: Level 3 · Cindy Leong, LinkedIn (Stat Thermometer, Myth Buster, Get Cited by AI)
- `level4.html`: Level 4 · Vitaliy Nechaev, Cape.io (Ad Factory, Finish the Line, Founder's Bet)
- `level6.html`: Level 6 · Yin Wen, TikTok (Spin the Wheel, Two Truths and a Lie, LIVE Shop Tycoon)
- Level 5 is shown on the homepage as "Coming soon"

## How it works
- Each page keeps its layout inside a `<template id="page">` block.
- `js/engine.js` fills in the template and re-draws it when a game changes.
- `js/home.js` and `js/level1.js` … `js/level4.js` hold each page's game rules and text.

## Run it
Open `index.html` in a browser. No install or build step needed.

## Put it online (GitHub → Vercel)
1. On github.com, click **New repository**, name it, keep it Public, click **Create**.
2. In Claude Code, open this folder and type:
   "Push this project to GitHub. Initialise a git repo, commit everything with a clear message, and push it to <your repo URL>."
3. On vercel.com, sign up with GitHub → **New Project → Import Git Repository** → pick the repo → **Deploy**.
Every push to GitHub will now update the live site automatically.

## Add a new level
Copy `level6.html` and `js/level6.js`, rename them `level5.*`, change the speaker, text and questions,
then add a card for it on `index.html` (and unlock it in `js/home.js`).
