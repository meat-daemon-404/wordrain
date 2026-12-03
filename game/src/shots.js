// shots.js — deterministic screenshot scenes. Opening the game with
// ?shot=start|play|melt|end&seed=N freezes a seeded world in a pose that
// shows the game honestly: the title with its how-to panel, a live round,
// the moment a long word melts a pile, and the game-over report. The maker's
// shots.json lists the same scenes; nothing here runs in normal play.

import { createWorld, startGame } from './world.js';
import { mulberry32 } from './random.js';

function addTile(world, letter, col, y, gold) {
  world.tiles.push({
    id: world.nextId++, letter, col, y, speed: 40, gold: !!gold, wobble: col * 1.3,
  });
}

function fillStacks(world, heights, letters) {
  heights.forEach((h, col) => {
    for (let i = 0; i < h; i++) {
      world.stacks[col].push(letters[(col * 3 + i) % letters.length]);
    }
  });
}

function trayFrom(world, letters) {
  return letters.split('').map((letter, i) => ({
    id: 900 + i, letter, col: i % 7, y: 0, speed: 0, gold: letter === 'Z', wobble: 0,
  }));
}

export function buildShotWorld(name, seed) {
  const rng = mulberry32(seed * 7919 + 13);
  const world = createWorld(rng);
  if (name === 'start') {
    world.phase = 'title';
    world.elapsed = 1200;
    return world;
  }
  startGame(world);
  world.tiles = [];
  world.elapsed = 47000;
  if (name === 'play') {
    world.score = 486;
    world.level = 2;
    world.levelScore = 148;
    world.wordsBuilt = 6;
    world.combo = 2;
    world.comboLeft = 6000;
    fillStacks(world, [3, 5, 2, 6, 4, 3, 5], 'STAERONLID');
    addTile(world, 'R', 0, 210, false);
    addTile(world, 'A', 1, 330, false);
    addTile(world, 'I', 2, 168, false);
    addTile(world, 'N', 3, 420, false);
    addTile(world, 'B', 4, 250, false);
    addTile(world, 'O', 5, 150, true);
    addTile(world, 'W', 6, 360, false);
    addTile(world, 'E', 2, 470, false);
    addTile(world, 'T', 5, 500, false);
    world.tray = trayFrom(world, 'RAIN');
    world.message = 'RAIN is a word — ENTER scores it!';
    world.messageKind = 'info';
    world.messageT = 99999;
    return world;
  }
  if (name === 'melt') {
    world.score = 1240;
    world.level = 3;
    world.levelScore = 210;
    world.wordsBuilt = 14;
    world.bestWord = 'RAINBOW';
    world.bestWordScore = 168;
    world.longestWord = 7;
    world.combo = 3;
    world.comboLeft = 8000;
    world.flash = 300;
    world.lastWord = 'RAINBOW';
    world.lastGain = 168;
    fillStacks(world, [4, 7, 3, 5, 6, 2, 4], 'WORDGAMESPL');
    addTile(world, 'S', 0, 260, false);
    addTile(world, 'T', 1, 150, false);
    addTile(world, 'A', 3, 380, false);
    addTile(world, 'R', 4, 210, true);
    addTile(world, 'M', 6, 320, false);
    world.tray = trayFrom(world, 'STO');
    world.message = 'RAINBOW +168 — melted the tallest pile!';
    world.messageKind = 'great';
    world.messageT = 99999;
    return world;
  }
  // end
  world.phase = 'over';
  world.overReason = 'A letter pile reached the storm line!';
  world.score = 1875;
  world.level = 4;
  world.wordsBuilt = 19;
  world.bestWord = 'RAINBOW';
  world.bestWordScore = 168;
  world.longestWord = 7;
  fillStacks(world, [5, 9, 4, 7, 6, 3, 5], 'WORDRAINPLAYS');
  addTile(world, 'E', 1, 300, false);
  addTile(world, 'D', 5, 220, false);
  return world;
}

export function readShotRequest() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return null;
  const seed = Number(params.get('seed') || '1') || 1;
  return { name: shot, seed };
}
