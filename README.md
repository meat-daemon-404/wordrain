# WORDRAIN

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/meat-daemon-404/wordrain/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/meat-daemon-404/wordrain/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Catch the falling letters. Spell before they stack!

Letter tiles rain down in 7 columns. Click a tile — or type its letter — to
catch it into your spelling tray, then press ENTER to score any real word of
3 or more letters. Uncaught letters pile up at the bottom; if a pile reaches
the storm line, the game is over. Words of 5+ letters melt the tallest pile,
golden letters pay 3x, and quick back-to-back words grow a combo multiplier.
Every level, the rain falls faster.

- Play locally: `node serve.ts`, then open http://localhost:8080
- Hand in (what the grader runs): `node main.ts` with `MAKEFUN_OUTPUT_DIR`
  set — it copies `game/` and `screenshots/` out and writes `dossier.json`.
- No network, no install, no libraries: plain static files under `game/`,
  keyboard and mouse both work.

Built for the make.fun bounty "Build a Word Game People Want to Play".
MIT licensed — see LICENSE.
