# Aurora Curling — House of the Northern Lights

A complete, original curling game that plays offline in a desktop browser from its own
static files. Built for the make.fun bounty "Make the best curling game"
(https://make.fun/bounty/best-curling-game-20261228-2125).

![Aurora Curling](screenshots/2-play.jpg)

## Play

Open `game/index.html` in a desktop browser (Chrome recommended), or serve it:

```sh
node serve.ts        # then open http://localhost:8080
```

No network requests, no libraries, no assets — one HTML file with canvas rendering
and synthesised WebAudio sound.

## How to play

You are **Aurora** (cyan); the AI skip **Ember** (rose) throws against you.

- **Aim** — move the mouse; the dashed line predicts the stone's path including curl.
- **Weight** — hold mouse / SPACE to charge the power bar, release to throw.
  Guard weight stops short of the house, draw weight reaches the button,
  takeout weight blasts stones out.
- **Curl** — `Q`/`E` (or `A`/`D`) choose counter-clockwise / clockwise rotation.
  The stone curls more as it slows, like real ice.
- **Sweep** — while your stone slides, hold mouse / SPACE to sweep in front of it.
  Sweeping cuts friction (the stone travels farther) and straightens the curl.
  Watch the brush trail on the ice.
- **Scoring** — after both teams throw all their stones, the team with the stone
  closest to the button scores one point per stone closer than the opponent's best.
- **Hammer** — the team that loses an end throws last in the next end; a blank end
  keeps the hammer where it is.
- Menu keys: `1/2/3` difficulty (Rookie / Club / Skip), `4/6/8` match length
  (2 / 4 / 6 ends), `M` mute.

Rules enforced: hog-line violation (a stone that stops short of the far hog line
untouched is removed), stones out the back or side are removed.

## Physics

- Ice friction decelerates the stone; sweeping reduces it.
- Rotation produces lateral curl acceleration that grows as speed drops.
- Stone–stone collisions are elastic (equal mass, restitution 0.93) with spin
  transfer, so takeouts, raises and freezes behave believably.
- The AI reads the house: it draws, guards a counting stone, or calls a takeout,
  with aim/weight error scaled by difficulty.

## Entry layout (make.fun)

- `main.ts` — Node 22 entrypoint: copies `game/` and `screenshots/` to the output
  directory and writes `dossier.json` with the vendored library.
  Local check: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
- `vendor/makefun-game.ts` — copied from the bounty kit unchanged.
- `game/index.html` — the whole game, static and offline.
- `screenshots/` — 3 real renders (`?shot=start|play|end&seed=1` scenes).
- `serve.ts` — tiny static server for local play-testing.
- `LICENSE` — MIT.

## License

MIT — see `LICENSE`.

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/cw8440883-dot/curling-game/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/cw8440883-dot/curling-game/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
