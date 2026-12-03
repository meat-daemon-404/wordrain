// input.js — mouse and keyboard for WORDRAIN: click a falling tile to catch
// it, type letters to catch from the keyboard, Enter submits the tray word.

import {
  fallingTileRect, trayTileRect, submitButton, clearButton, dropButton,
  startButton, againButton,
} from './render.js';
import { catchTile, catchByLetter, dropLastTray, clearTray, submitTray, startGame } from './world.js';
import { sfx } from './audio.js';

function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function attachInput(canvas, world, hooks) {
  const toGame = (evt) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((evt.clientX - rect.left) / rect.width) * canvas.width,
      y: ((evt.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  canvas.addEventListener('pointerdown', (evt) => {
    sfx.unlock();
    const { x, y } = toGame(evt);
    if (world.phase === 'title') {
      if (inRect(x, y, startButton)) { startGame(world); sfx.scoreWord(false); }
      return;
    }
    if (world.phase === 'over') {
      if (inRect(x, y, againButton)) { startGame(world); sfx.scoreWord(false); }
      return;
    }
    if (inRect(x, y, submitButton)) {
      const res = submitTray(world);
      if (res.ok) { sfx.scoreWord(res.gain >= 60); hooks.onScore(); } else sfx.badWord();
      return;
    }
    if (inRect(x, y, clearButton)) { clearTray(world); sfx.dropLetter(); return; }
    if (inRect(x, y, dropButton)) { if (dropLastTray(world)) sfx.dropLetter(); return; }
    for (let i = world.tray.length - 1; i >= 0; i--) {
      if (inRect(x, y, trayTileRect(i))) { world.tray.splice(i, 1); sfx.dropLetter(); return; }
    }
    // Topmost (lowest on screen) tile first, so clicks feel precise.
    const sorted = [...world.tiles].sort((a, b) => b.y - a.y);
    for (const tile of sorted) {
      if (inRect(x, y, fallingTileRect(tile))) {
        if (catchTile(world, tile)) sfx.catchLetter();
        return;
      }
    }
  });

  window.addEventListener('keydown', (evt) => {
    if (evt.repeat) return;
    const key = evt.key;
    sfx.unlock();
    if (world.phase === 'title') {
      if (key === 'Enter' || key === ' ') { evt.preventDefault(); startGame(world); }
      return;
    }
    if (world.phase === 'over') {
      if (key === 'Enter' || key === ' ') { evt.preventDefault(); startGame(world); }
      return;
    }
    if (key === 'Enter') {
      const res = submitTray(world);
      if (res.ok) { sfx.scoreWord(res.gain >= 60); hooks.onScore(); } else sfx.badWord();
    } else if (key === 'Backspace') {
      evt.preventDefault();
      if (dropLastTray(world)) sfx.dropLetter();
    } else if (key === 'Escape') {
      clearTray(world);
    } else if (/^[a-zA-Z]$/.test(key)) {
      if (catchByLetter(world, key)) sfx.catchLetter();
    }
  });
}
