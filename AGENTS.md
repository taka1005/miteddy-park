# AGENTS.md — AI Handoff Guide for MIT Teddy Virtual Park

This file is for AI assistants (Gemini, Claude, Copilot, etc.) to quickly understand the project.

---

## ⚠️ Rules for AI Assistants

> **You MUST follow these rules every session:**
>
> 1. **Read this file first** before making any changes.
> 2. **Check for remote updates** by running `git pull miteddy main` before starting any work to ensure you have the latest changes from other contributors.
> 3. **After completing any work**, update the two sections below:
>    - `## Recent Changes` — add a new bullet with date + what changed
>    - `## TODOs / Known Issues` — check off completed items, add new ones if found
> 3. **Commit the updated AGENTS.md** along with your code changes:
>    ```bash
>    git add AGENTS.md
>    git commit -m "your message"
>    git push miteddy main
>    ```

---

## What This Project Is

A **multiplayer jump game** for kids' active learning.  
Players jump in real life → camera detects jumps via pose estimation → kangaroo avatar races to the goal.  
First to **20 jumps** wins. Bilingual vocabulary words appear on each jump.

---

## How to Run

```bash
cd /Users/epiphaneia2/Projects/miteddy-park
npm run dev
```
Open **https://localhost:3000** (HTTPS required for camera). Accept the self-signed cert warning.

---

## Key Files

| File | What it does |
|---|---|
| `app/play/[roomId]/PlayClient.js` | **Main game logic** — camera, TF.js pose detection, jump detection, PeerJS P2P, race track UI, CPU opponent |
| `app/lobby/page.js` | Park lobby — SVG map, room assignment via Supabase presence |
| `lib/supabase.js` | Supabase client (realtime presence for room discovery) |
| `lib/parkColors.js` | Deterministic color per player name |
| `.env.local` | Supabase credentials (not committed) |

---

## Architecture

```
Browser A                           Browser B
  │                                   │
  ├─ Supabase Realtime (Presence) ────┤  ← room discovery & player list
  │
  └─ PeerJS (WebRTC) ────────────────→  ← video stream + score/win messages
```

- **Room ID** format: `swings-1` (spot + room number)
- **Peer ID** format: `mitpark-{roomId}-{playerNameLowercase}`
- **Data messages**: `{ type: 'score', name, score }` and `{ type: 'win', name }`

---

## Game Logic (PlayClient.js) Key Constants

```js
const GOAL_JUMPS = 20          // jumps to win
const JUMP_THRESHOLD_RATIO = 0.06  // hip movement threshold (% of video height)
const JUMP_DEBOUNCE_MS = 400   // min ms between counted jumps
const CPU_JUMP_MIN_MS = 2500   // CPU random jump interval (min)
const CPU_JUMP_MAX_MS = 6000   // CPU random jump interval (max)
```

---

## Layout Rules

| Players in room | Layout |
|---|---|
| 1 (solo) | 2-panel: my camera + CPU 🤖 |
| 2 | 2-panel: my camera + friend |
| 3 | 4-panel: me + 2 friends + 1 dark empty slot |
| 4 | 4-panel: me + 3 friends |

---

## Recent Changes (as of Mar 2026)

- ✅ Updated README to reflect the broader "Virtual Learning Park" platform vision, positioning the jump game as the first MVP area ("Swings").
- ✅ Added hardcoded fallback for Supabase Anon Key in `lib/supabase.js` so `.env.local` is no longer required to play multiplayer mode.
- ✅ Race format: 20 jumps to goal (replaced 3-min timer)
- ✅ Race track UI with animated kangaroo avatars
- ✅ CPU opponent for solo play
- ✅ Quit button with confirmation modal
- ✅ Dynamic 2-panel / 4-panel layout by player count
- ✅ Jump sensitivity improved (threshold 9%→6%, debounce 600ms→400ms)
- ✅ Solo mode: full-screen camera (no "waiting" panel)

---

## TODOs / Known Issues

- `slide`, `sandbox`, `bench` spots are "Coming Soon" stubs
- No authentication — players enter any name
- Self-signed HTTPS cert (friends need to accept browser warning)
- No Vercel deployment yet (currently runs on local network only)

---

## Git Remote

```
git push miteddy main
# remote: https://github.mit.edu/taka1005/miteddy-park.git
```
