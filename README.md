# WORDRAIN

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
