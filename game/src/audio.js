// audio.js — WebAudio synth blips, no audio files: a soft pop when a letter
// is caught, a rising chime for a scored word, a low buzz for a bad one.

let ctx = null;

function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, startOffset, duration, type, gainPeak) {
  const ac = ensureContext();
  if (!ac) return;
  const t0 = ac.currentTime + startOffset;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export const sfx = {
  unlock() { ensureContext(); },
  catchLetter() { tone(660, 0, 0.09, 'sine', 0.12); },
  dropLetter() { tone(330, 0, 0.08, 'sine', 0.08); },
  scoreWord(long) {
    tone(523, 0, 0.12, 'triangle', 0.16);
    tone(659, 0.07, 0.12, 'triangle', 0.16);
    tone(784, 0.14, 0.16, 'triangle', 0.18);
    if (long) tone(1046, 0.22, 0.22, 'triangle', 0.18);
  },
  badWord() { tone(160, 0, 0.18, 'sawtooth', 0.07); },
  land() { tone(120, 0, 0.06, 'sine', 0.05); },
  levelUp() {
    tone(587, 0, 0.12, 'square', 0.08);
    tone(880, 0.09, 0.2, 'square', 0.08);
  },
  gameOver() {
    tone(392, 0, 0.25, 'triangle', 0.14);
    tone(311, 0.22, 0.25, 'triangle', 0.14);
    tone(233, 0.44, 0.45, 'triangle', 0.14);
  },
};
