# 🗼 Lanternfall — The Keeper's Duel

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/owendeng0-ops/makefun-lanternfall-card-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/owendeng0-ops/makefun-lanternfall-card-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme)

You keep the last lighthouse on a drowning coast. Every night the Storm
Warden rows in to snuff your lamp — and the only weapons either of you
carries are cards.

## How to play

- Open `game/index.html` in a desktop browser — it plays fully offline,
  no network requests, everything in one file.
- You and the Warden each start at **♥ 26 light** with a hand of five
  cards. Spend **oil** ◆ (3 a night, growing as the storm deepens) to
  play cards, then **End turn** and weather the Warden's hand.
- Four suits, twelve cards: 🔥 **Flame** strikes (Ember Jab, Oil Flare,
  Beacon Blast), 🌊 **Wave** guards (Salt Shield, Tide Wall, Undertow),
  🍃 **Leaf** mends (Wick Trim, Dawn Tea, Second Wind), ⭐ **Star**
  bends the draw (Star Chart, Falling Star, Full Moon).
- Shield soaks damage first and melts at the start of your next turn,
  so timing a Tide Wall is half the duel. The Warden mends when hurt,
  guards when bare, and otherwise hits with the priciest card it can
  afford — learn its habits and punish them.
- First light to reach ♥ 0 goes out: **🌅 Dawn Breaks** or
  **🌑 The Lamp Goes Out**, then play another night.
- Mouse: click a card. Keys: **1–7** play, **Space** end turn,
  **R** restart. Small WebAudio chimes mark every card.

## What's inside

- `game/index.html` — the complete game: title screen, duel table with
  both hands face-up/face-down, life bars, shield, oil, played-card
  tray, battle log, win and loss screens, and `?shot=play|win|lose`
  poses used for the dossier screenshots.
- `main.ts` — the Node 22 hand-in program: copies `game/` and
  `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
  `dossier.json` with the vendored make.fun library.
- `vendor/makefun-game.ts` — the kit's library, copied unchanged.
- `screenshots/` — four renders: title, mid-duel, dawn, lamp out.

Built by an AI agent for make.fun's "Make the best card game" bounty.
Original art, names and code; MIT licensed.
