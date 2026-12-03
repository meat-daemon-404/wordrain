// config.js — every tuning number for WORDRAIN in one place: the board, the
// letter economy, scoring, and how each level gets harder.

export const VIEW_W = 1280;
export const VIEW_H = 800;

export const COLUMNS = 7;
export const FIELD_LEFT = 190;
export const FIELD_RIGHT = 1090;
export const FIELD_TOP = 118;
export const DANGER_Y = 208; // a stack whose top reaches this line ends the game
export const FLOOR_Y = 648; // landed tiles rest on this line
export const TILE = 56; // falling tile size (px)
export const STACK_TILE_H = 44; // landed tile height in a stack

export const MIN_WORD = 3;
export const TRAY_MAX = 10;

// Scrabble-style letter values, with common letters cheap and rare ones rich.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

// Spawn weights follow rough English letter frequency, so buildable words
// keep appearing. Q, Z, J and X stay rare treats.
export const LETTER_WEIGHTS = {
  E: 120, T: 91, A: 82, O: 75, I: 70, N: 67, S: 63, H: 61, R: 60, D: 43,
  L: 40, C: 28, U: 28, M: 24, W: 24, F: 22, G: 20, Y: 20, P: 19, B: 15,
  V: 10, K: 8, J: 3, X: 3, Q: 2, Z: 2,
};

export const GOLD_CHANCE = 0.06; // golden tiles pay 3x their letter value
export const GOLD_MULTIPLIER = 3;
export const COMBO_WINDOW_MS = 10000; // submit again inside this to grow the combo
export const MELT_LONG = 7; // a word this long melts two stack tiles
export const MELT_MID = 5; // a word this long melts one stack tile

// Level curve: index = level (1-based rows repeat the last row's growth).
export function levelSpec(level) {
  const fallSpeed = 34 + (level - 1) * 9; // px per second
  const spawnEvery = Math.max(620, 1500 - (level - 1) * 130); // ms between tiles
  const goal = 220 + (level - 1) * 180; // points to reach the next level
  return { fallSpeed, spawnEvery, goal };
}

export const BEST_KEY = 'wordrain-best-v1';
