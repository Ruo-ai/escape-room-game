# The Last Dive

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/Ruo-ai/escape-room-game/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/Ruo-ai/escape-room-game/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

Glowing jellyfish drift past the glass of your submersible.
Deep below the surface, three linked locks stand between you and daylight.
The Last Dive is an offline escape room you can play in a browser.

## How to play

Click or tap around the cabin to inspect clues and operate the controls.
Check your inventory after each discovery. Something you picked up earlier may help with the next lock.

1. Find the digits for the tool-drawer keypad.
2. Work out the sequence for the signal relay.
3. Set the ascent-hatch dials to reach the surface.

Listen for sound effects as you work and keep an eye on the timer.
Use a hint if you lose the thread, or restart for a fresh attempt.

### Keep track of clues

Select **Notes** or press **N** to open your notebook.
Try writing down the order of markings before moving to another control.
Press **Escape** or choose **Back to dive** to return to the cabin.
The notebook saves in the current tab when browser storage is available.
If storage is blocked, your notes last until you reload the page.

## Run locally

From the repository root, start the local server with Node.js.

```sh
node serve.ts
```

Open the local address shown in the terminal.
For offline play without a server, open `game/index.html` directly in your browser.

## Repository guide

- `game/` holds the standalone browser game, including the clue notebook.
- `screenshots/` contains four views of the game for the entry.
- `serve.ts` runs the local preview.
- `main.ts` copies the game and available screenshots, then builds `dossier.json`.

To package a copy locally, run `MAKEFUN_OUTPUT_DIR=./build node main.ts`.
Without that environment variable, the packager writes to `/output`.

The Last Dive was entered in the escape-room challenge on [make.fun](https://make.fun).
