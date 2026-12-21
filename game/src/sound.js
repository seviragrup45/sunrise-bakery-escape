// Tiny non-musical sound effects with WebAudio: clicks, a buzz, and a shop bell.
// No music, no audio files, nothing loaded from the network.

let ctx = null;
let enabled = true;

export function setSoundEnabled(on) {
  enabled = on;
}
export function soundEnabled() {
  return enabled;
}

function tone(freq, start, dur, type = "sine", gain = 0.12) {
  if (!enabled) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") void ctx.resume();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const t0 = ctx.currentTime + start;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(gain, t0);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch {
    // Sound is decoration; the game must never break because of it.
  }
}

export function clickSound() {
  tone(620, 0, 0.07, "triangle", 0.08);
}
export function keySound() {
  tone(880, 0, 0.06, "square", 0.045);
}
export function buzzSound() {
  tone(150, 0, 0.22, "sawtooth", 0.07);
}
export function unlockSound() {
  tone(520, 0, 0.1, "triangle", 0.11);
  tone(780, 0.09, 0.16, "triangle", 0.11);
}
export function bellSound() {
  // The little bell over the bakery door.
  tone(1568, 0, 0.5, "sine", 0.1);
  tone(2093, 0.02, 0.38, "sine", 0.05);
  tone(1568, 0.28, 0.55, "sine", 0.09);
}
