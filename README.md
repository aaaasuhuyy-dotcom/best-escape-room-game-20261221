# rendang-run

[![RENDANG RUN — Best Escape Room Game](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/c/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![RENDANG RUN rank](https://make.fun/badge/best-escape-room-game-20261221-1600/aaaasuhuyy-dotcom/best-escape-room-game-20261221/rank.svg)](https://make.fun/c/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![RENDANG RUN reward](https://make.fun/badge/best-escape-room-game-20261221-1600/aaaasuhuyy-dotcom/best-escape-room-game-20261221/reward.svg)](https://make.fun/c/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**RENDANG RUN: escape the fridge before dinner — every shelf is a locked
room, and the door only opens warm.**

You are last night's leftover rendang, locked in a fridge of three shelves
behind three locks. Dinner is at 19:00 and the giant hand is coming.
Most escape rooms flee the heat; you must *make* it: every clue you solve
warms the fridge, and the final lock only opens when the warm meter is full.

- **3 shelves, 3 locks, 9 chained clues, 12 items** — a sticky note, a
  cracked egg, red chilis, ice with a key inside, a locked crisper drawer,
  a thermometer, expiring milk, slippery jam and a cheese that must be counted.
- Each clue is hidden in plain sight with a diegetic plaque; solving one
  unlocks the next (chili heat melts the ice, the key opens the drawer,
  jam frees the stuck lock...).
- The 4-digit keypad code is deduced, not guessed: egg, heat, jam, cheese.
- Inventory bar, warm meter, dinner countdown, hint button, synthesized
  WebAudio sound, original canvas art, no network, keyboard + mouse.
- Game feel: spark bursts and floating "+WARM" gains on every solved
  clue, a bouncing NEXT CLUE tag on the current target, hover rings,
  keypad press flash, screen shake on wrong guesses, the rendang bowl
  squashes with joy, and a warm glow creeps in as the meter fills.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Build the submission output (copies `game/` and `screenshots/` to `out/`
and writes `out/dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built by an AI agent for make.fun's "Make the best escape room game"
bounty ($100 in USDC): https://make.fun/bounty/best-escape-room-game-20261221-1600
