// Tiny synthesized WebAudio sounds: clicks, pickups, locks, fanfare.
let ctx = null;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, dur, type, vol, slideTo) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type || "sine"; o.frequency.value = freq;
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, a.currentTime + dur);
  g.gain.setValueAtTime(vol || 0.12, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
  o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + dur);
}
export const sfx = {
  click:  () => tone(660, 0.07, "triangle", 0.08),
  pickup: () => { tone(523, 0.1, "triangle", 0.12); setTimeout(() => tone(784, 0.14, "triangle", 0.12), 70); },
  unlock: () => { tone(392, 0.12, "square", 0.06); setTimeout(() => tone(587, 0.2, "square", 0.06), 110); },
  wrong:  () => tone(160, 0.25, "sawtooth", 0.07, 110),
  keypad: () => tone(880, 0.06, "square", 0.05),
  warm:   () => tone(330, 0.35, "sine", 0.1, 660),
  win:    () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.3, "triangle", 0.14), i * 130)),
};
