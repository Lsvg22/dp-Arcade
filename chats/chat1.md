# Louann's Digital Platforms Arcade

_Started 2026-10-22 06:51 UTC_

---

## User

Role: You are an expert game designer and front-end developer.
Goal: Design a fun, arcade-style website called “Louann’s Digital Platforms Arcade” that has one tab per guest speaker session this semester. Each tab contains interactive mini-games that help students review what they learned.
Audience: University students reviewing course content.
Pages: (1) Homepage with a “level select” grid of session cards (future sessions shown as locked); (2) Session 1 “LaunchLab” tab with the name of the guest speakers: Ybo YANG, Nirvan ANAND and Rishabh MODI. With three games: a drag-and-drop Git Flow puzzle, a timed “Which File?” sorting game (HTML/CSS/JS), and a “Ship It” ordering game for the Design → Build → GitHub → Vercel workflow; (3) a profile page showing XP, badges, and progress. (4) login/register page to put your nickname or email address and password
Style: Bright, playful, game-like; bold rounded fonts; colourful cards; confetti on wins; light background.
Key features: Mobile-friendly, clear “Play” buttons, a score counter on every game, and an easy layout to copy for future sessions.
The screenshot is the visual reference for the website. The powerpoint is the first Guest speakers' content.

## Assistant

_[tool: read_skill_prompt]_

_[tool: list_files]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: dc_write]_

_[tool: ready_for_verification]_

I've built `DP Arcade.dc.html` with all four pages: the homepage level grid, the Session 1 LaunchLab tab with the three games, your profile and log in / register. I haven't seen it running yet; an automatic check is reviewing it now and will tell me if anything is broken.

- **Games:** the Git Flow Puzzle works by dragging, or on a phone by tapping a term and then a slot. Which File? is a timed round with streak bonuses and keys 1/2/3. Ship It! has 8 steps you put in order. Every game shows a score, and completing one fires confetti and awards a badge. The game text comes from the LaunchLab slides.
- **Saving:** XP, badges and accounts are only saved in each student's own browser, and passwords aren't properly protected. That's fine for a demo, but swap in Supabase before real students sign up.
- **Leaderboard:** the four classmates are made-up sample players until a real database is connected.
- **Speaker name:** I used "Ybo YANG" as you wrote it, but the slides spell it "Yibo". Tell me which is right.
- **Settings panel:** you can change the Which File? timer (20/30/45s), turn confetti off, or hide the leaderboard.
- **Adding sessions:** levels 2–6 show as locked cards. When a new speaker happens, I can copy the Session 1 layout and write that session's games.

## User

Found issues — fixing…

## Assistant

_[tool: dc_html_str_replace]_

_[tool: ready_for_verification]_

I fixed the "x / 3 cleared" label on the Session 1 page; it no longer breaks onto a second line. The rest of the check passed with no errors.

