// render.js — everything WORDRAIN draws, on one canvas: the title screen
// with its how-to-play panel, the rainy field with falling letter tiles and
// growing piles, the spelling tray, and the game-over report. Geometry
// helpers live here too, so input.js clicks the same rectangles drawn here.

import {
  VIEW_W, VIEW_H, COLUMNS, FIELD_LEFT, FIELD_RIGHT, FIELD_TOP, DANGER_Y,
  FLOOR_Y, TILE, STACK_TILE_H, LETTER_VALUES, MIN_WORD, levelSpec,
} from './config.js';
import { columnX, stackTopY, trayWord } from './world.js';

const INK = '#eaf6ff';
const DIM = '#9fc3e0';

export function fallingTileRect(tile) {
  return { x: columnX(tile.col) - TILE / 2, y: tile.y, w: TILE, h: TILE };
}

export const TRAY_Y = 676;
export const TRAY_TILE = 54;

export function trayTileRect(i) {
  return { x: 196 + i * (TRAY_TILE + 8), y: TRAY_Y, w: TRAY_TILE, h: TRAY_TILE };
}

export const submitButton = { x: 1052, y: TRAY_Y, w: 150, h: TRAY_TILE };
export const clearButton = { x: 884, y: TRAY_Y, w: 72, h: TRAY_TILE };
export const dropButton = { x: 964, y: TRAY_Y, w: 80, h: TRAY_TILE };
export const startButton = { x: VIEW_W / 2 - 130, y: 646, w: 260, h: 58 };
export const againButton = { x: VIEW_W / 2 - 130, y: 596, w: 260, h: 58 };

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function tierColor(letter, gold) {
  if (gold) return ['#ffe066', '#f5a623'];
  const v = LETTER_VALUES[letter];
  if (v >= 8) return ['#ff7ad9', '#c2439e'];
  if (v >= 4) return ['#ffb35c', '#e07b2a'];
  if (v >= 2) return ['#5cd6a2', '#2a9d74'];
  return ['#5cc8ff', '#2a7fd4'];
}

function drawTile(ctx, x, y, size, letter, gold, alpha) {
  const [top, bottom] = tierColor(letter, gold);
  const grad = ctx.createLinearGradient(x, y, x, y + size);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  ctx.save();
  ctx.globalAlpha = alpha;
  if (gold) {
    ctx.shadowColor = 'rgba(255, 210, 63, 0.85)';
    ctx.shadowBlur = 18;
  }
  roundRect(ctx, x, y, size, size, 12);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 ${Math.round(size * 0.52)}px system-ui, "Segoe UI", Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, x + size / 2, y + size / 2 + 1);
  ctx.font = `700 ${Math.round(size * 0.24)}px system-ui, Arial, sans-serif`;
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const val = LETTER_VALUES[letter] * (gold ? 3 : 1);
  ctx.fillText(String(val), x + size - 6, y + size - 9);
  ctx.restore();
}

function drawBackground(ctx, world) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#0b123e');
  grad.addColorStop(0.55, '#0e2c52');
  grad.addColorStop(1, '#0a3b4d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // Deterministic starfield (hash from the index, so every frame agrees).
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 70; i++) {
    const sx = ((i * 173) % 1240) + 20;
    const sy = ((i * 97) % 560) + 12;
    const r = (i % 3) * 0.5 + 0.7;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Rain streaks, drifting with elapsed time.
  ctx.strokeStyle = 'rgba(140, 200, 255, 0.13)';
  ctx.lineWidth = 2;
  const drift = (world.elapsed * 0.12) % 46;
  ctx.beginPath();
  for (let x = -40; x < VIEW_W + 40; x += 46) {
    for (let y = -20; y < VIEW_H; y += 92) {
      ctx.moveTo(x + drift, y);
      ctx.lineTo(x + drift - 7, y + 26);
    }
  }
  ctx.stroke();
}

function drawTitle(ctx, world, best) {
  drawBackground(ctx, world);
  ctx.textAlign = 'center';
  const title = 'WORDRAIN';
  const tileSize = 62;
  const tileGap = 9;
  const totalW = title.length * tileSize + (title.length - 1) * tileGap;
  let cx = VIEW_W / 2 - totalW / 2;
  for (let i = 0; i < title.length; i++) {
    drawTile(ctx, cx, 58, tileSize, title[i], i === 3, 1);
    cx += tileSize + tileGap;
  }
  ctx.fillStyle = INK;
  ctx.font = '600 25px system-ui, "Segoe UI", Arial, sans-serif';
  ctx.fillText('Catch the falling letters. Spell before they stack!', VIEW_W / 2, 196);
  // How-to panel: the rules, the controls and the twist, all on screen.
  roundRect(ctx, 240, 224, 800, 388, 18);
  ctx.fillStyle = 'rgba(6, 18, 44, 0.82)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(120, 200, 255, 0.5)';
  ctx.stroke();
  ctx.fillStyle = '#ffd93b';
  ctx.font = '800 27px system-ui, Arial, sans-serif';
  ctx.fillText('HOW TO PLAY', VIEW_W / 2, 266);
  ctx.textAlign = 'left';
  ctx.fillStyle = INK;
  ctx.font = '600 22.5px system-ui, "Segoe UI", Arial, sans-serif';
  const lines = [
    '1.  Letter tiles rain down in 7 columns.',
    '2.  CLICK a tile — or TYPE its letter — to catch it',
    '     into your spelling tray.',
    '3.  Press ENTER to score any real word of 3+ letters.',
    '     Longer words pay more and grow your combo.',
    '4.  Uncaught letters pile up. If a pile reaches the',
    '     STORM LINE, the game is over!',
    '★  Words of 5+ letters MELT the tallest pile.',
    '★  Golden letters are worth 3x. Rare letters pay most.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 292, 312 + i * 33));
  if (best > 0) {
    ctx.textAlign = 'center';
    ctx.fillStyle = DIM;
    ctx.font = '600 21px system-ui, Arial, sans-serif';
    ctx.fillText(`Best score so far: ${best}`, VIEW_W / 2, 640);
  }
  const pulse = 0.82 + 0.18 * Math.sin(world.elapsed / 280);
  roundRect(ctx, startButton.x, startButton.y, startButton.w, startButton.h, 14);
  ctx.fillStyle = `rgba(46, 184, 113, ${pulse})`;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 27px system-ui, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('▶  PLAY', VIEW_W / 2, startButton.y + 38);
  ctx.fillStyle = DIM;
  ctx.font = '600 19px system-ui, Arial, sans-serif';
  ctx.fillText('Keyboard and mouse both work — no network, no install', VIEW_W / 2, 748);
}

function drawHud(ctx, world) {
  ctx.fillStyle = 'rgba(4, 12, 32, 0.66)';
  ctx.fillRect(0, 0, VIEW_W, 104);
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.font = '700 16px system-ui, Arial, sans-serif';
  ctx.fillText('SCORE', 36, 30);
  ctx.fillText('LEVEL', 300, 30);
  ctx.fillText('WORDS', 520, 30);
  ctx.fillText('NEXT LEVEL', 760, 30);
  ctx.fillStyle = INK;
  ctx.font = '800 40px system-ui, Arial, sans-serif';
  ctx.fillText(String(world.score), 36, 76);
  ctx.fillText(String(world.level), 300, 76);
  ctx.fillText(String(world.wordsBuilt), 520, 76);
  // Goal progress bar.
  const spec = levelSpec(world.level);
  const frac = Math.min(1, world.levelScore / spec.goal);
  roundRect(ctx, 760, 44, 300, 26, 13);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  if (frac > 0) {
    roundRect(ctx, 760, 44, Math.max(26, 300 * frac), 26, 13);
    ctx.fillStyle = '#2ecc71';
    ctx.fill();
  }
  ctx.fillStyle = INK;
  ctx.font = '700 16px system-ui, Arial, sans-serif';
  ctx.fillText(`${world.levelScore} / ${spec.goal}`, 1072, 64);
  if (world.combo > 1 && world.comboLeft > 0) {
    ctx.fillStyle = '#ffd93b';
    ctx.font = '800 26px system-ui, Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`COMBO x${world.combo}`, 1244, 40);
  }
}

function drawField(ctx, world) {
  // Play field frame.
  roundRect(ctx, FIELD_LEFT - 66, FIELD_TOP - 14, FIELD_RIGHT - FIELD_LEFT + 132, FLOOR_Y - FIELD_TOP + 40, 16);
  ctx.fillStyle = 'rgba(8, 22, 52, 0.45)';
  ctx.fill();
  // Column guides.
  ctx.strokeStyle = 'rgba(140, 200, 255, 0.10)';
  ctx.lineWidth = 1;
  const colW = (FIELD_RIGHT - FIELD_LEFT) / COLUMNS;
  for (let c = 1; c < COLUMNS; c++) {
    ctx.beginPath();
    ctx.moveTo(FIELD_LEFT + c * colW, FIELD_TOP);
    ctx.lineTo(FIELD_LEFT + c * colW, FLOOR_Y);
    ctx.stroke();
  }
  // Storm line.
  ctx.strokeStyle = '#ff5b5b';
  ctx.lineWidth = 3;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.moveTo(FIELD_LEFT - 56, DANGER_Y);
  ctx.lineTo(FIELD_RIGHT + 56, DANGER_Y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ff8f8f';
  ctx.font = '800 17px system-ui, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('⚠ STORM LINE', FIELD_LEFT - 56, DANGER_Y - 10);
  // Floor.
  ctx.fillStyle = '#14506b';
  ctx.fillRect(FIELD_LEFT - 66, FLOOR_Y, FIELD_RIGHT - FIELD_LEFT + 132, 10);
  // Landed piles.
  for (let c = 0; c < COLUMNS; c++) {
    const stack = world.stacks[c];
    for (let i = 0; i < stack.length; i++) {
      const y = FLOOR_Y - (i + 1) * STACK_TILE_H + 4;
      drawTile(ctx, columnX(c) - TILE / 2, y, TILE - 6, stack[i], false, 0.62);
    }
  }
  // Falling tiles.
  for (const tile of world.tiles) {
    const r = fallingTileRect(tile);
    const sway = Math.sin(tile.wobble) * 3;
    drawTile(ctx, r.x + sway, r.y, TILE, tile.letter, tile.gold, 1);
  }
}

function drawTray(ctx, world) {
  ctx.fillStyle = 'rgba(4, 12, 32, 0.66)';
  ctx.fillRect(0, 656, VIEW_W, VIEW_H - 656);
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.font = '700 16px system-ui, Arial, sans-serif';
  ctx.fillText('YOUR WORD', 36, TRAY_Y + 32);
  const shakeX = world.shake > 0 ? Math.sin(world.shake * 0.09) * 6 : 0;
  for (let i = 0; i < 10; i++) {
    const r = trayTileRect(i);
    roundRect(ctx, r.x + shakeX, r.y, r.w, r.h, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,200,255,0.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    if (world.tray[i]) drawTile(ctx, r.x + shakeX, r.y, r.w, world.tray[i].letter, world.tray[i].gold, 1);
  }
  const word = trayWord(world);
  ctx.font = '700 19px system-ui, Arial, sans-serif';
  if (word.length >= MIN_WORD) {
    ctx.fillStyle = '#7dff9a';
    ctx.fillText('ENTER ⏎ scores it!', 36, TRAY_Y + 76);
  } else {
    ctx.fillStyle = DIM;
    ctx.fillText(word.length === 0 ? 'Click or type letters…' : `Need ${MIN_WORD}+ letters`, 36, TRAY_Y + 76);
  }
  // Buttons.
  const drawBtn = (rect, label, color) => {
    roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 12);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '800 20px system-ui, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, rect.x + rect.w / 2, rect.y + 35);
    ctx.textAlign = 'left';
  };
  drawBtn(clearButton, 'CLR', '#5d6d7e');
  drawBtn(dropButton, '⌫ DEL', '#5d6d7e');
  drawBtn(submitButton, 'WORD ✓', '#27ae60');
}

function drawMessage(ctx, world) {
  if (!world.message || world.messageT <= 0) return;
  const colors = { info: '#5cc8ff', great: '#2ecc71', warn: '#ffb35c', bad: '#ff5b5b' };
  ctx.font = '800 26px system-ui, Arial, sans-serif';
  const w = ctx.measureText(world.message).width + 44;
  roundRect(ctx, VIEW_W / 2 - w / 2, 116, w, 44, 12);
  ctx.fillStyle = 'rgba(4, 12, 32, 0.85)';
  ctx.fill();
  ctx.fillStyle = colors[world.messageKind] || '#5cc8ff';
  ctx.textAlign = 'center';
  ctx.fillText(world.message, VIEW_W / 2, 146);
  ctx.textAlign = 'left';
}

function drawOver(ctx, world, best) {
  drawBackground(ctx, world);
  drawField(ctx, world);
  ctx.fillStyle = 'rgba(3, 8, 24, 0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  roundRect(ctx, 340, 120, 600, 540, 20);
  ctx.fillStyle = 'rgba(8, 20, 48, 0.95)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 91, 91, 0.7)';
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff8f8f';
  ctx.font = '800 54px system-ui, Arial, sans-serif';
  ctx.fillText('GAME OVER', VIEW_W / 2, 196);
  ctx.fillStyle = INK;
  ctx.font = '600 22px system-ui, Arial, sans-serif';
  ctx.fillText(world.overReason || 'The letters stacked too high!', VIEW_W / 2, 240);
  ctx.textAlign = 'left';
  ctx.font = '700 26px system-ui, Arial, sans-serif';
  const rows = [
    ['Final score', String(world.score)],
    ['Words built', String(world.wordsBuilt)],
    ['Best word', world.bestWord ? `${world.bestWord} (+${world.bestWordScore})` : '—'],
    ['Longest word', world.longestWord ? `${world.longestWord} letters` : '—'],
    ['Level reached', String(world.level)],
    ['All-time best', String(Math.max(best, world.score))],
  ];
  rows.forEach(([k, v], i) => {
    ctx.fillStyle = DIM;
    ctx.fillText(k, 420, 306 + i * 44);
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.fillText(v, 860, 306 + i * 44);
    ctx.textAlign = 'left';
  });
  roundRect(ctx, againButton.x, againButton.y, againButton.w, againButton.h, 14);
  ctx.fillStyle = '#2eb872';
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '800 26px system-ui, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('↻ PLAY AGAIN', VIEW_W / 2, againButton.y + 38);
}

export function drawScene(ctx, world, best) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (world.phase === 'title') {
    drawTitle(ctx, world, best);
    return;
  }
  drawBackground(ctx, world);
  drawField(ctx, world);
  drawHud(ctx, world);
  drawTray(ctx, world);
  drawMessage(ctx, world);
  if (world.flash > 0) {
    ctx.fillStyle = `rgba(46, 204, 113, ${0.10 * (world.flash / 420)})`;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
  if (world.phase === 'over') drawOver(ctx, world, best);
}
