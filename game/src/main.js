// main.js — WORDRAIN's entry point: owns the canvas, the clock and the
// best-score record, and wires world, render and input together. With a
// ?shot= query it instead freezes one deterministic scene (see shots.js).

import { VIEW_W, VIEW_H, BEST_KEY } from './config.js';
import { createWorld, updateWorld } from './world.js';
import { drawScene } from './render.js';
import { attachInput } from './input.js';
import { buildShotWorld, readShotRequest } from './shots.js';
import { mulberry32 } from './random.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) || '0') || 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    if (score > loadBest()) localStorage.setItem(BEST_KEY, String(score));
  } catch {
    /* private mode: the record simply does not persist */
  }
}

const shotRequest = readShotRequest();

if (shotRequest) {
  const world = buildShotWorld(shotRequest.name, shotRequest.seed);
  drawScene(ctx, world, loadBest());
} else {
  const world = createWorld(mulberry32((Date.now() % 2147483647) + 1));
  let wasOver = false;
  attachInput(canvas, world, {
    onScore() {},
  });
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(64, now - last);
    last = now;
    world.elapsed += world.phase === 'title' ? dt : 0;
    updateWorld(world, dt);
    if (world.phase === 'over' && !wasOver) {
      wasOver = true;
      saveBest(world.score);
      sfx.gameOver();
    }
    if (world.phase === 'playing') wasOver = false;
    drawScene(ctx, world, loadBest());
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
