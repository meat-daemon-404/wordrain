// world.js — WORDRAIN's state and rules, with no drawing in it: letter tiles
// fall in columns, the player catches them into a tray, real words score,
// and uncaught tiles stack up toward the danger line.

import {
  COLUMNS, FIELD_LEFT, FIELD_RIGHT, FIELD_TOP, FLOOR_Y, DANGER_Y, TILE,
  STACK_TILE_H, MIN_WORD, TRAY_MAX, LETTER_VALUES, LETTER_WEIGHTS,
  GOLD_CHANCE, GOLD_MULTIPLIER, COMBO_WINDOW_MS, MELT_LONG, MELT_MID,
  levelSpec,
} from './config.js';
import { pickWeighted } from './random.js';
import { isWord } from './words.js';

export function columnX(col) {
  const width = (FIELD_RIGHT - FIELD_LEFT) / COLUMNS;
  return FIELD_LEFT + col * width + width / 2;
}

export function createWorld(rng) {
  return {
    rng,
    phase: 'title', // title | playing | over
    tiles: [], // falling: {id, letter, col, y, speed, gold, wobble}
    stacks: Array.from({ length: COLUMNS }, () => []), // landed letters per column
    tray: [], // caught tile objects, in the order the player picked them
    nextId: 1,
    spawnIn: 500,
    elapsed: 0,
    score: 0,
    level: 1,
    levelScore: 0,
    wordsBuilt: 0,
    bestWord: '',
    bestWordScore: 0,
    longestWord: 0,
    combo: 0,
    comboLeft: 0,
    message: '',
    messageKind: '',
    messageT: 0,
    shake: 0,
    flash: 0, // brief glow after a scored word
    lastGain: 0,
    lastWord: '',
    overReason: '',
  };
}

export function stackTopY(world, col) {
  return FLOOR_Y - world.stacks[col].length * STACK_TILE_H;
}

function spawnTile(world) {
  const col = Math.floor(world.rng() * COLUMNS);
  const letter = pickWeighted(world.rng, LETTER_WEIGHTS);
  const spec = levelSpec(world.level);
  world.tiles.push({
    id: world.nextId++,
    letter,
    col,
    y: FIELD_TOP - TILE - world.rng() * 30,
    speed: spec.fallSpeed * (0.88 + world.rng() * 0.3),
    gold: world.rng() < GOLD_CHANCE,
    wobble: world.rng() * Math.PI * 2,
  });
}

export function startGame(world) {
  const fresh = createWorld(world.rng);
  Object.assign(world, fresh);
  world.phase = 'playing';
  world.message = 'Catch falling letters and spell a word!';
  world.messageKind = 'info';
  world.messageT = 2600;
  for (let i = 0; i < 5; i++) {
    spawnTile(world);
    world.tiles[world.tiles.length - 1].y += i * 74;
  }
}

export function catchTile(world, tile) {
  if (world.phase !== 'playing') return false;
  if (world.tray.length >= TRAY_MAX) {
    setMessage(world, 'Tray is full — submit or clear it!', 'warn');
    return false;
  }
  const idx = world.tiles.indexOf(tile);
  if (idx < 0) return false;
  world.tiles.splice(idx, 1);
  world.tray.push(tile);
  return true;
}

// Keyboard play: typing a letter catches the lowest falling tile with it.
export function catchByLetter(world, letter) {
  const want = letter.toUpperCase();
  let best = null;
  for (const tile of world.tiles) {
    if (tile.letter === want && (best === null || tile.y > best.y)) best = tile;
  }
  return best ? catchTile(world, best) : false;
}

export function dropLastTray(world) {
  // A dropped tray letter is spent: it splashes out of the game. That small
  // cost is what makes tray order worth thinking about.
  return world.tray.pop() || null;
}

export function clearTray(world) {
  world.tray.length = 0;
}

export function trayWord(world) {
  return world.tray.map((t) => t.letter).join('');
}

function setMessage(world, text, kind) {
  world.message = text;
  world.messageKind = kind;
  world.messageT = 2400;
}

function meltStacks(world, count) {
  for (let n = 0; n < count; n++) {
    let tallest = -1;
    let tallestLen = 0;
    for (let c = 0; c < COLUMNS; c++) {
      if (world.stacks[c].length > tallestLen) {
        tallestLen = world.stacks[c].length;
        tallest = c;
      }
    }
    if (tallest < 0 || tallestLen === 0) return;
    world.stacks[tallest].shift(); // the bottom tile of the pile melts away
  }
}

export function submitTray(world) {
  if (world.phase !== 'playing') return { ok: false, reason: 'not-playing' };
  const word = trayWord(world);
  if (word.length < MIN_WORD) {
    setMessage(world, `Words need at least ${MIN_WORD} letters`, 'warn');
    world.shake = 260;
    return { ok: false, reason: 'short' };
  }
  if (!isWord(word)) {
    setMessage(world, `${word} is not in the dictionary — edit the tray!`, 'bad');
    world.shake = 320;
    return { ok: false, reason: 'unknown' };
  }
  let base = 0;
  for (const tile of world.tray) {
    base += LETTER_VALUES[tile.letter] * (tile.gold ? GOLD_MULTIPLIER : 1);
  }
  const lengthBonus = 1 + (word.length - MIN_WORD) * 0.35;
  const inCombo = world.comboLeft > 0;
  world.combo = inCombo ? world.combo + 1 : 1;
  world.comboLeft = COMBO_WINDOW_MS;
  const comboMult = 1 + (world.combo - 1) * 0.25;
  const gain = Math.round(base * lengthBonus * comboMult);
  world.score += gain;
  world.levelScore += gain;
  world.wordsBuilt += 1;
  world.lastGain = gain;
  world.lastWord = word;
  if (gain > world.bestWordScore) {
    world.bestWordScore = gain;
    world.bestWord = word;
  }
  world.longestWord = Math.max(world.longestWord, word.length);
  const melted = word.length >= MELT_LONG ? 2 : word.length >= MELT_MID ? 1 : 0;
  if (melted > 0) meltStacks(world, melted);
  world.tray.length = 0;
  world.flash = 420;
  const spec = levelSpec(world.level);
  if (world.levelScore >= spec.goal) {
    world.level += 1;
    world.levelScore = 0;
    setMessage(world, `Level ${world.level} — the rain falls faster!`, 'great');
    return { ok: true, gain, levelUp: true };
  }
  setMessage(
    world,
    melted > 0
      ? `${word} +${gain} — melted the tallest pile!`
      : `${word} +${gain}${world.combo > 1 ? ` — combo x${world.combo}` : ''}`,
    'great',
  );
  return { ok: true, gain, levelUp: false };
}

export function updateWorld(world, dtMs) {
  if (world.messageT > 0) world.messageT = Math.max(0, world.messageT - dtMs);
  if (world.shake > 0) world.shake = Math.max(0, world.shake - dtMs);
  if (world.flash > 0) world.flash = Math.max(0, world.flash - dtMs);
  if (world.phase !== 'playing') return;
  world.elapsed += dtMs;
  if (world.comboLeft > 0) {
    world.comboLeft = Math.max(0, world.comboLeft - dtMs);
    if (world.comboLeft === 0) world.combo = 0;
  }
  const spec = levelSpec(world.level);
  world.spawnIn -= dtMs;
  if (world.spawnIn <= 0) {
    spawnTile(world);
    world.spawnIn = spec.spawnEvery * (0.75 + world.rng() * 0.5);
  }
  const dt = dtMs / 1000;
  const stillFalling = [];
  for (const tile of world.tiles) {
    tile.y += tile.speed * dt;
    tile.wobble += dt * 2.2;
    const restY = stackTopY(world, tile.col) - TILE + 12;
    if (tile.y >= restY) {
      world.stacks[tile.col].push(tile.letter);
    } else {
      stillFalling.push(tile);
    }
  }
  world.tiles = stillFalling;
  for (let c = 0; c < COLUMNS; c++) {
    if (stackTopY(world, c) <= DANGER_Y + STACK_TILE_H) {
      world.phase = 'over';
      world.overReason = 'A letter pile reached the storm line!';
      break;
    }
  }
}
