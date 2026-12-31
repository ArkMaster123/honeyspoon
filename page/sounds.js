// Every sound is made here, in code: hammers, saws, thuds, bells, and the places Hermes gives a sound.
let ac, out, noiseBuf; const live = new Map();
export const on = () => !!ac && ac.state === "running" && out.gain.value > 0;
export function start() { if (!ac) { ac = new AudioContext(); out = ac.createGain(); const c = ac.createDynamicsCompressor(); out.connect(c).connect(ac.destination); noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } ac.resume(); out.gain.value = .7; }
export function stop() { if (out) out.gain.value = 0; }
const env = (g, t, a, v, d) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
function hiss(to, t, f, q, v, d, type = "bandpass") { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; b.type = type; b.frequency.value = f; b.Q.value = q; env(g, t, .004, v, d); s.connect(b).connect(g).connect(to); s.start(t, Math.random()); s.stop(t + d + .1); return b; }
function ping(to, t, f, v, d, wave = "sine", slide = 1) { const o = ac.createOscillator(), g = ac.createGain(); o.type = wave; o.frequency.setValueAtTime(f, t); if (slide !== 1) o.frequency.exponentialRampToValueAtTime(f * slide, t + d); env(g, t, .004, v, d); o.connect(g).connect(to); o.start(t); o.stop(t + d + .1); }
/** kind: hammer, saw, thud, dig, done. near: 0 to 1, how close the camera is. */
export function crew(kind, near) {
  if (!on() || near < .03) return; const t = ac.currentTime + Math.random() * .03, v = near;
  if (kind === "hammer") { hiss(out, t, 1900 + Math.random() * 500, 2, .3 * v, .05); ping(out, t, 420 + Math.random() * 160, .16 * v, .09, "triangle", .7); }
  if (kind === "saw") for (let i = 0; i < 2; i++) hiss(out, t + i * .2, i ? 1500 : 2300, 3, .1 * v, .17);
  if (kind === "thud") { ping(out, t, 130, .5 * v, .22, "sine", .4); hiss(out, t, 300, 1, .3 * v, .14, "lowpass"); }
  if (kind === "dig") { hiss(out, t, 700, .8, .22 * v, .16); }
  if (kind === "done") [784, 988, 1319].forEach((f, i) => { ping(out, t + i * .09, f, .13 * v, .7); ping(out, t + i * .09, f * 2.76, .03 * v, .3); });
}
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => 440 * 2 ** ((PC[n[0]] + (n[1] === "#" ? 1 : n[1] === "b" ? -1 : 0) + (+n.at(-1) + 1) * 12 - 69) / 12);
function hum(kind, g) { // steady beds of noise
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), l = ac.createOscillator(), lg = ac.createGain(), a = ac.createGain(); s.buffer = noiseBuf; s.loop = true;
  const [type, hzf, q, rate, deep, vol] = { waves: ["lowpass", 520, .3, .12, .5, .35], wind: ["bandpass", 420, 1.2, .09, .45, .3], machine: ["bandpass", 160, 4, 3.4, .5, .7], crowd: ["bandpass", 620, 1.4, .7, .3, .22], crackle: ["lowpass", 260, .5, 1.3, .3, .3], spooky: ["bandpass", 300, 14, .13, .6, .9] }[kind];
  f.type = type; f.frequency.value = hzf; f.Q.value = q; l.frequency.value = rate; lg.gain.value = deep * vol; a.gain.value = vol; l.connect(lg).connect(a.gain); s.connect(f).connect(a).connect(g); s.start(); l.start(); return () => { s.stop(); l.stop(); };
}
function tick(p, now) { // sounds made of little notes, planned half a second ahead
  const { o, g } = p; p.t ??= now + .1;
  while (p.t < now + .6) {
    const t = p.t, r = Math.random;
    if (o.sound === "tune") { const step = 30 / o.beat; o.notes.forEach(v => { const k = p.i % v.length, n = v[k]; if (n === "-" || n === ".") return; let d = 1; while (v[k + d] === ".") d++; ping(g, t, hz(n), o.wave === "square" || o.wave === "sawtooth" ? .08 : .2, step * d * 1.1, o.wave); }); p.i++; p.t += step; }
    else if (o.sound === "birds") { const f = 1900 + r() * 1700; for (let i = 0; i < 2 + r() * 3; i++) ping(g, t + i * .11, f * (1 + r() * .2), .07, .08, "sine", 1.25); p.t += 1 + r() * 4; }
    else if (o.sound === "crickets") { for (let i = 0; i < 4; i++) ping(g, t + i * .05, 4200, .025, .03, "triangle"); p.t += .7 + r() * .5; }
    else if (o.sound === "bubbles") { ping(g, t, 300 + r() * 500, .12, .09, "sine", 2); p.t += .1 + r() * .6; }
    else if (o.sound === "crackle") { hiss(g, t, 1500 + r() * 2500, 2, .16, .03); p.t += .05 + r() * .35; }
    else if (o.sound === "bells") { const f = [523, 587, 659, 784, 880][r() * 5 | 0]; ping(g, t, f, .16, 2); ping(g, t, f * 2.76, .04, .8); p.t += 1.2 + r() * 3; }
    else if (o.sound === "drums") { const k = p.i++ % 8; if ([0, 3, 4, 6].includes(k)) ping(g, t, k % 4 ? 150 : 90, .4, .2, "sine", .5); else hiss(g, t, 5000, 1, .05, .04); p.t += .22; }
    else p.t += 1;
  }
}
/** Called often: opens the sounds near the camera, closes the others. */
export function places(sounds, x, y, zoom) {
  if (!on()) return; const near = [...sounds.values()].map(o => [Math.max(0, 1 - Math.hypot(o.x - x, o.y - y) / (o.reach + 120)) * Math.min(1, zoom + .15), o]).filter(a => a[0] > .02).sort((a, b) => b[0] - a[0]).slice(0, 5);
  for (const [k, p] of live) if (!near.some(a => a[1] === p.o)) { p.g.gain.setTargetAtTime(0, ac.currentTime, .3); p.end?.(); setTimeout(() => p.g.disconnect(), 1500); live.delete(k); }
  for (const [v, o] of near) { let p = live.get(o.id); if (!p) { const g = ac.createGain(); g.gain.value = 0; g.connect(out); live.set(o.id, p = { o, g, i: 0 }); if (["waves", "wind", "machine", "crowd", "crackle", "spooky"].includes(o.sound)) p.end = hum(o.sound, g); } p.g.gain.setTargetAtTime(v * o.loud * .6, ac.currentTime, .4); tick(p, ac.currentTime); }
}
