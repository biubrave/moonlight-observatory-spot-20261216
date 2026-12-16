# Moonlight Observatory

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/biubrave/moonlight-observatory-spot-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/biubrave/moonlight-observatory-spot-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An original, completely offline spot-the-difference game. Compare two hand-drawn canvas observatories and discover seven changes in the night sky, tower, telescope and garden.

## Play
Open `game/index.html` in Chrome, or serve `game/` with any static server. Click a difference in either panel. Keyboard play works too: Tab to the scene, move the sight with the arrow keys (hold Shift for fine steps) and press Enter or Space to mark a difference. Finds award 100 points, misses cost 15, and a three-second hint costs 50. Discover all seven to finish; fast play earns a bonus. Restart or play again at any time. No external assets, libraries, accounts, tracking or network requests.

## Hand-in
Node 22.18+ (or Node 24):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/moonlight-output node main.ts
```

`main.ts` is the competition starter with an entry-specific comment. `vendor/makefun-game.ts` and `LICENSE` are copied unchanged from this competition's kit. The kit contains no README; this README documents the actual game. The program copies the static game and screenshots and generates the deterministic dossier using the kit library.

## Screenshots
Four real headless Chrome renders: partial progress cover, initial scene, hint, and completed hunt. They are captured through actual click interactions, not synthetic game states or edited images.

## Files
- `game/index.html`: page layout and interface
- `game/src/main.js`: original canvas scenes, hit-testing, score, clock and game state
- `screenshots/`: original browser captures
- `vendor/makefun-game.ts`: unchanged competition hand-in library

MIT licensed. Built for `best-spot-the-difference-game-20261216-0400` in a fresh session after the December 16 opening.
