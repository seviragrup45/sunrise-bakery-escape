# Sunrise Bakery — Escape Room

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/c/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/seviragrup45/sunrise-bakery-escape/rank.svg)](https://make.fun/c/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/seviragrup45/sunrise-bakery-escape/reward.svg)](https://make.fun/c/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

Bounty: https://make.fun/c/best-escape-room-game-20261221-1600

Locked in a bright bakery at 4:17, one room in a single frame, three
chained locks: count the sunrise order board in plain sight (4 croissants,
1 loaf, 7 rolls) to crack the pantry keypad, take the brass crank, set the
oven dial to the recipe card's 180°, and claim the golden sun key that
opens the exit door before the first bake.

Play: `node serve.ts`, then open http://localhost:8080 — click the room,
or use keys 1 board, 2 pantry, 3 oven, 4 door, 5 recipe, H hint (offered
only once you are stuck), R restart. Static files under `game/`, no build
step, no network, no music — just clicks and the little door bell.

Hand-in: `main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` and writes `dossier.json` with the kit's
vendored `buildDossier`. Source is split by job: `state.js` puzzle rules,
`room-art.js` canvas drawing, `hotspots.js` clickable places, `sound.js`
effects, `main.js` input and panels.

Licensed under MIT; see the LICENSE file beside this one.
