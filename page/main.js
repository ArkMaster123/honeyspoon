// The page: reads the building log, shows every job being built, and lets you look around.
import { W, H, CELL, GW, GH, apply, cellsOf, fresh, isLand, raster, rgb, noise } from "./island.js";
import * as snd from "./sounds.js";
const $ = i => document.getElementById(i), cv = $("sea"), g = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches, ask = new URLSearchParams(location.search);
const pic = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
const [kit, props, people, pets] = await Promise.all([fetch("kit.json").then(r => r.json()), pic("art/props.png"), pic("art/people.png"), pic("art/pets.png")]), sheets = { props, people, pets };
const canvas = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });

// ---- pictures
let s = fresh(), art = new Map();
function look(name) {
  let a = art.get(name); if (a) return a; const own = s.sprites.get(name), k = kit[name];
  if (own) { a = { w: own.w, h: own.h, fps: own.fps, f: own.frames.map(d => { const c = canvas(own.w, own.h); c.getContext("2d").putImageData(new ImageData(raster(own.w, own.h, [...(own.draw || []), ...d]), own.w), 0, 0); return c; }) }; }
  else if (k?.f) a = { w: k.w, h: k.h, fps: 5, f: k.f.map(([x, y, w, h]) => { const c = canvas(k.w, k.h); c.getContext("2d").drawImage(props, x, y, w, h, Math.round((k.w - w) / 2), k.h - h, w, h); return c; }) };
  else if (k) a = { w: 24, h: 24, fps: 6, walk: true, f: Array.from({ length: 12 }, (_, i) => { const c = canvas(24, 24); c.getContext("2d").drawImage(sheets[k.sheet], i * 24, k.row * 24, 24, 24, 0, 0, 24, 24); return c; }) };
  else a = { w: 8, h: 8, fps: 1, f: [canvas(8, 8)] };
  art.set(name, a); return a;
}
const print = c => { if (c.blue) return c.blue; const b = canvas(c.width, c.height), q = b.getContext("2d"); q.drawImage(c, 0, 0); q.globalCompositeOperation = "source-in"; q.fillStyle = "#a9d7e6"; q.fillRect(0, 0, b.width, b.height); return c.blue = b; };

// ---- the land, painted square by square with soft, natural edges
const land = canvas(W, H), lg = land.getContext("2d"); lg.fillStyle = "#173f55"; lg.fillRect(0, 0, W, H);
const smooth = (x, y, z) => { x /= z; y /= z; const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b; return (noise(a, b) * (1 - u) + noise(a + 1, b) * u) * (1 - v) + (noise(a, b + 1) * (1 - u) + noise(a + 1, b + 1) * u) * v; };
let tones = [], toneKey = ""; const tone = () => { const k = JSON.stringify(s.grounds); if (k !== toneKey) { toneKey = k; tones = s.grounds.map(q => ({ b: rgb(q[1]), d: rgb(q[2]), l: rgb(q[3]), p: q[4], wet: q[4] === "waves" })); } };
const at = (x, y) => { const i = Math.floor(x / CELL), j = Math.floor(y / CELL); return i < 0 || j < 0 || i >= GW || j >= GH ? 0 : s.cells[j * GW + i]; };
const bent = (x, y) => at(x + (smooth(x, y, 21) - .5) * 15 + (smooth(x, y + 300, 5) - .5) * 3, y + (smooth(x + 500, y, 21) - .5) * 15 + (smooth(x + 700, y, 5) - .5) * 3);
function speck(t, x, y) {
  const n = noise(x, y), a = x >> 2, b = y >> 2, m = noise(a, b), u = x & 3, v = y & 3;
  switch (t.p) {
    case "dots": return n > .975 ? t.d : n < .02 ? t.l : null;
    case "tufts": return m > .9 && (u === 1 && v > 0 || u === 3 && v > 1) ? t.d : m < .07 && u === 1 && v > 1 ? t.l : null;
    case "flowers": return m > .93 && (u === 1 || v === 1) && u < 3 && v < 3 && u + v !== 0 ? t.l : m < .1 && u === 1 && v > 1 ? t.d : null;
    case "cracks": { const c = smooth(x, y, 17) + smooth(x + 90, y + 40, 7) * .5; return Math.abs(c - .75) < .022 ? t.d : n > .985 ? t.l : null; }
    case "tiles": return x % 16 === 0 || y % 16 === 0 ? t.d : x % 16 === 1 || y % 16 === 1 ? t.l : noise(x >> 4, y >> 4) > .75 && n > .7 ? t.d : null;
    case "bricks": return y % 8 === 0 || (x + (y >> 3 & 1) * 8) % 16 === 0 ? t.d : y % 8 === 1 ? t.l : null;
    case "planks": return y % 7 === 0 || (x + noise(0, y / 7 | 0) * 60 | 0) % 40 === 0 ? t.d : y % 7 === 1 ? t.l : null;
    case "stripes": return (x + y) % 16 < 6 ? t.l : (x + y) % 16 === 6 ? t.d : null;
    case "checks": return (x >> 4) + (y >> 4) & 1 ? t.d : n > .985 ? t.l : null;
    case "craters": { const q = noise(x >> 5, y >> 5); if (q < .6) return n > .985 ? t.l : null; const d = Math.hypot((x & 31) - 15, ((y & 31) - 15) * 1.4), r = 4 + q * 9; return d < r - 1.5 ? t.d : d < r && (y & 31) > 14 ? t.l : null; }
    case "stars": return m > .975 && (u === 1 || v === 1) && u < 3 && v < 3 ? t.l : n > .995 ? t.l : null;
    case "waves": return smooth(x * .45, y * 2.4, 13) > .82 ? t.l : null;
  } return null;
}
function paint(x0, y0, x1, y1) {
  tone(); x0 = Math.max(0, x0 & ~7); y0 = Math.max(0, y0 & ~7); x1 = Math.min(W, x1); y1 = Math.min(H, y1); const w = x1 - x0, h = y1 - y0; if (w <= 0 || h <= 0) return;
  const im = lg.createImageData(w, h), d = im.data, up = 9, ids = new Uint8Array(w * (h + up)), sea = tones[0];
  for (let y = -up; y < h; y++) for (let x = 0; x < w; x++) ids[(y + up) * w + x] = bent(x + x0, y + y0);
  // how near is land? looked up on the coarse grid
  const near = new Map(), shore = (x, y) => { const i = x >> 3, j = y >> 3, k = (j + 9) * 1000 + i + 9; let v = near.get(k); if (v === undefined) { v = 9; for (let b = -6; b <= 6; b++) for (let a = -6; a <= 6; a++) { const c = i + a < 0 || j + b < 0 || i + a >= GW || j + b >= GH ? 0 : s.cells[(j + b) * GW + i + a]; if (c && !tones[c].wet) v = Math.min(v, Math.hypot(a, b)); } near.set(k, v); } return v; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = x + x0, Y = y + y0, c = ids[(y + up) * w + x], t = tones[c] || sea; let q = speck(t, X, Y) || t.b;
    if (c === 0 || t.wet) {
      let cliff = 0; for (let k = 1; k <= up; k++) { const a = ids[(y + up - k) * w + x]; if (a && !tones[a].wet) { cliff = k; q = tones[a].d; break; } }
      if (cliff) { const f = cliff > 6 ? .55 : .74; q = [q[0] * f, q[1] * f, q[2] * f]; if (cliff === up) q = [150, 196, 200]; }
      else if (c === 0) { const n = shore(X + (noise(X >> 1, Y >> 1) - .5) * 9 | 0, Y + (noise(X >> 1, (Y >> 1) + 9) - .5) * 9 | 0) + (smooth(X, Y, 14) - .5) * 1.6; if (n < 2) q = speck(sea, X, Y) ? [116, 178, 184] : [62, 134, 150]; else if (n < 4) q = [42, 104, 124]; else if (n < 5.6) q = [31, 82, 104]; }
    } else { const a = ids[(y + up - 1) * w + x]; if (a !== c && a && !tones[a].wet && noise(X >> 1, Y) > .35) q = t.d; else if (!a) q = t.l; }
    const i = (y * w + x) * 4; d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255;
  }
  lg.putImageData(im, x0, y0);
}
const box = c => { let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0; for (const i of c) { const x = i % GW * CELL, y = (i / GW | 0) * CELL; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + CELL); y1 = Math.max(y1, y + CELL); } return [x0, y0, x1, y1]; };
const repaint = c => { const [a, b, x, y] = box(c); paint(a - 56, b - 56, x + 56, y + 66); };

// ---- what moves
const seed = new Map(), born = new Map(); let mood = new Map();
function where(t, now) { // place of a thing right now, with its walk and its motion
  let k = seed.get(t.id); if (k === undefined) { k = [...t.id].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7) % 1000 / 1000; seed.set(t.id, k); }
  let x = t.x, y = t.y, dir = 0, go = false, lift = t.up || 0, turn = 0, sx = 1, sy = 1, flip = !!t.flip; const T = still ? 0 : now / 1000, p = T + k * 40;
  if (t.route) { const r = t.loop ? [...t.route, t.route[0]] : t.route, l = r.slice(1).map((q, i) => Math.hypot(q[0] - r[i][0], q[1] - r[i][1])), all = l.reduce((a, b) => a + b, 0) || 1; let d = T * t.speed % (t.loop ? all : all * 2), back = false; if (d > all) { d = all * 2 - d; back = true; } let i = 0; while (i < l.length - 1 && d > l[i]) d -= l[i++]; const f = l[i] ? Math.min(1, d / l[i]) : 0, dx = (r[i + 1][0] - r[i][0]) * (back ? -1 : 1), dy = (r[i + 1][1] - r[i][1]) * (back ? -1 : 1); x = r[i][0] + (r[i + 1][0] - r[i][0]) * f; y = r[i][1] + (r[i + 1][1] - r[i][1]) * f; go = true; dir = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0; if (dx < 0) flip = !flip; }
  else if (t.roam) { let m = mood.get(t.id); if (!m) mood.set(t.id, m = { x: t.x, y: t.y, tx: t.x, ty: t.y, wait: now + k * 4000, at: now }); const dt = Math.min(.1, (now - m.at) / 1000), D = Math.hypot(m.tx - m.x, m.ty - m.y); m.at = now; if (D > 1 && !still) { const v = Math.min(D, (t.speed || 30) * .8 * dt); m.x += (m.tx - m.x) / D * v; m.y += (m.ty - m.y) / D * v; go = true; const dx = m.tx - m.x, dy = m.ty - m.y; m.dir = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0; m.wait = now + 1000 + Math.random() * 4000; } else if (now > m.wait) { const a = Math.random() * 7, r = Math.random() * t.roam, X = t.x + Math.cos(a) * r, Y = t.y + Math.sin(a) * r * .7; if (!isLand(s, t.x, t.y) || isLand(s, X, Y)) { m.tx = X; m.ty = Y; } else m.wait = now + 300; } x = m.x; y = m.y; dir = m.dir || 0; if (dir === 1) flip = !flip; }
  switch (t.motion) { case "bob": lift += Math.sin(p * 2) * 2; break; case "hover": lift += Math.sin(p * 1.3) * 6; break; case "bounce": lift += Math.abs(Math.sin(p * 3)) * 9; break; case "sway": turn = Math.sin(p * 1.6) * .05; break; case "spin": turn = p * (t.speed || 30) / 20; break; case "pulse": sx = sy = 1 + Math.sin(p * 2.4) * .05; break; case "drift": x += Math.sin(p * .3) * 40; break; case "shake": x += Math.round(Math.sin(p * 40)); break; }
  return { x, y, dir, go, lift, turn, sx, sy, flip };
}

// ---- little puffs: dust, smoke, sparks... Round, crisp, never a haze.
let puffs = []; const HUE = { dust: ["#e8d8b8", "#d3bd95", "#f3e8cf"], smoke: ["#6d7078", "#8b8e95", "#a9abb0"], steam: ["#cfdde2", "#e3ecee"], sparks: ["#f5c542", "#f08a3c"], embers: ["#f08a3c", "#d1532c"], bubbles: ["#a9dbe3"], hearts: ["#e0607e", "#f08aa0"], confetti: ["#e0607e", "#f5c542", "#5fb3a8", "#8f7bd1"], stars: ["#ffe9a3"], notes: ["#f3e6c8"], leaves: ["#76a75c", "#c98a3c"], snow: ["#eaf0f1"], fireworks: ["#f5c542", "#e0607e", "#74bcc0", "#b69bf0"], splash: ["#bfe3e8", "#74bcc0"] };
const pick = a => a[Math.random() * a.length | 0];
function puff(k, x, y, o = {}) { if (puffs.length > 900 || still) return; const r = Math.random; const [vx, vy, life, size] = { dust: [(r() - .5) * 50, -8 - r() * 20, .7 + r() * .6, 4 + r() * 5], smoke: [6 + r() * 8, -18 - r() * 8, 2.2, 3 + r() * 4], steam: [(r() - .5) * 6, -24, 1.4, 2 + r() * 3], sparks: [(r() - .5) * 60, -40 - r() * 40, .6, 1], embers: [(r() - .5) * 14, -22, 2, 1], bubbles: [(r() - .5) * 8, -16, 1.8, 2 + r() * 2], hearts: [(r() - .5) * 12, -20, 1.8, 3], confetti: [(r() - .5) * 60, -50, 1.8, 2], stars: [(r() - .5) * 26, (r() - .5) * 26, 1, 2], notes: [(r() - .5) * 14, -20, 1.8, 3], leaves: [12 + r() * 10, 12, 2.4, 2], snow: [(r() - .5) * 10, 18, 2.4, 1], fireworks: [0, 0, 1.2, 2], splash: [(r() - .5) * 40, -40, .6, 2] }[k]; puffs.push({ k, x, y, vx, vy, life, size, t: 0, c: pick(HUE[k]), ...o }); }
function emit(k, x, y, dt, scale) { if (k === "glow") return; const rate = { smoke: 5, steam: 6, sparks: 9, embers: 5, bubbles: 4, hearts: 1.5, confetti: 6, stars: 4, notes: 1.4, leaves: 2, snow: 6, fireworks: .5, splash: 8 }[k]; if (Math.random() > rate * dt) return; if (k === "fireworks") { const c = pick(HUE.fireworks), n = 26, X = x + (Math.random() - .5) * 120, Y = y - 60 - Math.random() * 90; for (let i = 0; i < n; i++) { const a = i / n * 6.28, v = 45 + (i % 2) * 22; puff(k, X, Y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, c, g: 22 }); } return; } puff(k, x + (Math.random() - .5) * 8 * scale, y, k === "sparks" || k === "confetti" || k === "splash" ? { g: 90 } : {}); }
const balls = new Map(), ball = (r, c) => { const k = r + c; let b = balls.get(k); if (!b) { b = canvas(r * 2 + 1, r * 2 + 1); const q = b.getContext("2d"); q.fillStyle = c; for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r + r * .6 - j * j)) || 0; q.fillRect(r - Math.min(r, w), j + r, Math.min(r, w) * 2 + 1, 1); } balls.set(k, b); } return b; };
function drawPuffs(dt) {
  puffs = puffs.filter(p => (p.t += dt) < p.life);
  for (const p of puffs) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - dt * .9; if (p.g) p.vy += p.g * dt; else p.vy *= 1 - dt * .5; const f = p.t / p.life; g.fillStyle = p.c; const x = Math.round(p.x), y = Math.round(p.y);
    if (["dust", "smoke", "steam"].includes(p.k)) { const r = Math.max(1, Math.round(p.size * (f < .3 ? .4 + f * 2 : 1.35 - f * .95))); g.drawImage(ball(r, p.c), x - r, y - r); }
    else if (p.k === "bubbles") { g.fillRect(x - 1, y - 2, 3, 1); g.fillRect(x - 1, y + 2, 3, 1); g.fillRect(x - 2, y - 1, 1, 3); g.fillRect(x + 2, y - 1, 1, 3); }
    else if (p.k === "hearts") { g.fillRect(x - 2, y - 1, 2, 2); g.fillRect(x + 1, y - 1, 2, 2); g.fillRect(x - 2, y, 5, 1); g.fillRect(x - 1, y + 1, 3, 1); g.fillRect(x, y + 2, 1, 1); }
    else if (p.k === "stars") { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); }
    else if (p.k === "notes") { g.fillRect(x + 1, y - 5, 1, 6); g.fillRect(x - 1, y, 3, 2); g.fillRect(x + 1, y - 5, 3, 1); }
    else g.fillRect(x, y, p.size, p.size); }
}

// ---- drawing one thing
function thing(t, now, dt, job) {
  const a = look(t.sprite), q = where(t, now), z = t.scale || 1; let f;
  if (a.walk) f = q.dir * 3 + (q.go ? [0, 1, 2, 1][(now / 150 | 0) % 4] : 1); else f = still ? 0 : (now / 1000 * a.fps + (seed.get(t.id) || 0) * 9 | 0) % a.f.length;
  if (a.walk && (t.roam || t.route)) q.flip = false;
  const im = a.f[f], w = a.w * z, h = a.h * z, x = Math.round(q.x), y = Math.round(q.y - q.lift); t.box = [x - w / 2, y - h, w, h];
  if (q.lift > 3 && t.up) { g.fillStyle = "#0b1c2a44"; const r = Math.min(60, w / 3); g.beginPath(); g.ellipse(x, Math.round(q.y), r, r / 3, 0, 0, 7); g.fill(); }
  const put = (img, part = 1) => { g.save(); g.translate(x, y); if (q.turn) { if (t.motion === "spin") { g.translate(0, -h / 2); g.rotate(q.turn); g.translate(0, h / 2); } else g.rotate(q.turn); } if (q.flip) g.scale(-1, 1); g.scale(q.sx, q.sy); const r = Math.max(1, Math.round(a.h * part)); g.drawImage(img, 0, a.h - r, a.w, r, Math.round(-w / 2), -r * z, w, r * z); g.restore(); };
  if (job) return build(job, now, put, im, x, y, w, h, q.lift);
  const b = born.get(t.id); if (b) { const u = (now - b) / 450; if (u > 1) born.delete(t.id); else { q.sy *= 1 + Math.sin(u * 9) * .16 * (1 - u); q.sx *= 1 - Math.sin(u * 9) * .1 * (1 - u); } }
  put(im); if (t.fx?.length && inView(x, y, 200)) for (const k of t.fx) emit(k, x + (t.fxAt?.[0] ?? 0), y + (t.fxAt?.[1] ?? -h), dt, z);
}
const inView = (x, y, m) => Math.abs(x - cam.x) < innerWidth / cam.z / 2 + m && Math.abs(y - cam.y) < innerHeight / cam.z / 2 + m;
const loud = (x, y) => Math.max(0, 1 - Math.hypot(x - cam.x, y - cam.y) / (innerWidth / cam.z / 2 + 300)) * Math.min(1, .35 + cam.z * .5);

// ---- the building show
let jobs = [];
function build(job, now, put, im, x, y, w, h, lift) {
  const u = Math.min(1, (now - job.t0) / job.ms), L = Math.round(x - w / 2), R = L + Math.round(w), base = y;
  if (job.o.flat || job.small) { if (u > .3) put(im, Math.min(1, (u - .3) / .6)); else { g.globalAlpha = .5; put(print(im)); g.globalAlpha = 1; } }
  else {
    const up = Math.max(0, Math.min(1, (u - .16) / .76)), steps = Math.max(4, Math.round(h / 7)), part = Math.floor(up * steps) / steps, top = base - Math.round(h * Math.min(1, up + .12)) - 4;
    g.globalAlpha = .42; put(print(im)); g.globalAlpha = 1;
    if (up > 0 && lift < 4) { g.fillStyle = "#7a5233"; for (let i = 0, n = Math.max(1, Math.round(w / 34)); i <= n; i++) g.fillRect(Math.round(L - 3 + (w + 4) * i / n), top, 2, base - top); }
    if (part > 0) put(im, part);
    if (up > 0) { g.fillStyle = "#b18157"; for (let r = base - 14; r > top; r -= 18) { g.fillRect(L - 5, r, Math.round(w) + 10, 2); g.fillStyle = "#7a5233"; g.fillRect(L - 5, r + 2, Math.round(w) + 10, 1); g.fillStyle = "#b18157"; } g.fillStyle = "#9a6c45"; g.fillRect(L - 4, top, 2, base - top); g.fillRect(R + 2, top, 2, base - top); }
    // two or three builders at the foot, hopping as they hammer
    job.men.forEach((m, i) => { const a = look("person-" + m), hop = Math.abs(Math.sin(now / 110 + i * 1.3)) * 2 | 0, mx = i === 0 ? L - 12 : i === 1 ? R + 12 : x, my = i === 2 ? top + 2 : base + 3; const c = a.f[(i === 0 ? 2 : i === 1 ? 1 : 0) * 3 + (now / 160 | 0) % 3]; g.drawImage(c, mx - 12, my - 24 - hop); if (i < 2) { g.fillStyle = "#6b4a2c"; const k = i ? -1 : 1, d = (now / 130 | 0) % 2; g.fillRect(mx + k * 7, my - 14 - d * 4, 2, 6); g.fillStyle = "#a4a5a6"; g.fillRect(mx + k * 7 - 1, my - 17 - d * 4, 5, 3); } });
  }
  if (now > job.next && u < .97) { job.next = now + 130 + Math.random() * 170; const n = job.small ? 1 : 2 + w / 70; for (let i = 0; i < n; i++) puff("dust", L + Math.random() * w, base + 2 - Math.random() * 4); if (Math.random() < .75) puff("dust", L + Math.random() * w, base - h * u * .9); const v = loud(x, y); snd.crew(Math.random() < .72 ? "hammer" : Math.random() < .6 ? "saw" : "thud", v * .8); }
}
function finish(j) {
  apply(s, j.o); const o = j.o;
  if (o.do === "place") { born.set(o.id, performance.now()); const a = look(o.sprite), z = o.scale || 1, n = Math.min(40, 8 + a.w * z / 6); for (let i = 0; i < n; i++) { const q = i / n * 6.28; puff("dust", o.x + Math.cos(q) * a.w * z * .45, o.y - (o.up || 0) + Math.sin(q) * 5, { vx: Math.cos(q) * 60, vy: Math.sin(q) * 14 - 8 }); } snd.crew("thud", loud(o.x, o.y)); if (a.w * a.h * z * z > 1500) snd.crew("done", loud(o.x, o.y)); }
}
const spot = o => o.x !== undefined ? [o.x, o.y - 30 - (o.up || 0)] : o.do === "ground" ? (b => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2])(box(cellsOf(o))) : s.things.has(o.id) ? [s.things.get(o.id).x, s.things.get(o.id).y] : null;
const size = o => o.do === "ground" ? (b => Math.max(b[2] - b[0], b[3] - b[1]))(box(cellsOf(o))) : o.sprite ? Math.max(look(o.sprite).w, look(o.sprite).h) * (o.scale || 1) : 60;
const crewNames = ["mara", "idris", "noor", "wren", "tomas", "ife", "dev", "zuri"];
function begin(e, quick = 1) {
  const o = e.o, now = performance.now(), ms = e.dur * 1000 / quick; built = e.n; if (o.do === "sprite") art.delete(o.id);
  if (["sprite", "material", "sky", "name", "diary", "sound", "change"].includes(o.do)) { apply(s, o); if (o.do === "name") title(); if (o.do === "diary") { if (!old) say(o.text, 14000); book(e); } if (o.do === "material") { tone(); } if (o.sprite || o.do === "change") mood.delete(o.id); return; }
  if (follow) aim(o);
  if (o.do === "remove") { const t = s.things.get(o.id); if (t) { for (let i = 0; i < 24; i++) puff("dust", t.x + (Math.random() - .5) * 40, t.y - Math.random() * 30); snd.crew("thud", loud(t.x, t.y)); } apply(s, o); return; }
  const j = { o, t0: now, ms, next: now, men: [0, 1, 2].slice(0, size(o) > 90 ? 3 : 2).map(i => crewNames[(e.n * 3 + i) % 8]), small: o.do === "place" && size(o) < 30 };
  if (o.do === "ground") { const c = cellsOf(o), b = box(c), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2; j.cells = o.path ? c.map((v, i) => [v, near(o.path, v)]).sort((a, z) => a[1] - z[1]).map(v => v[0]) : c.sort((a, z) => Math.hypot(a % GW * 8 - cx, (a / GW | 0) * 8 - cy) + noise(a, 1) * 40 - Math.hypot(z % GW * 8 - cx, (z / GW | 0) * 8 - cy) - noise(z, 1) * 40); j.done = 0; j.g = s.grounds.findIndex(q => q[0] === o.ground); if (!c.length) return; }
  if (o.why) say(o.why, Math.max(6000, ms)); jobs.push(j);
}
const near = (p, v) => { const x = v % GW * 8, y = (v / GW | 0) * 8; let best = 1e9, k = 0, run = 0; for (let i = 1; i < p.length; i++) { const L = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); for (let t = 0; t <= 1; t += .1) { const d = Math.hypot(p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t - x, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t - y); if (d < best) { best = d; k = run + L * t; } } run += L; } return k; };
function dig(j, now) { // land rises out of the sea, a handful of squares at a time
  const u = Math.min(1, (now - j.t0) / j.ms), want = Math.floor(u * j.cells.length); if (now < j.next && u < 1 || want === j.done) return u >= 1;
  const part = j.cells.slice(j.done, want); j.done = want; j.next = now + 220; for (const c of part) s.cells[c] = j.g; 
  const tiles = new Map(); for (const c of part) { const k = (c % GW >> 4) + "," + ((c / GW | 0) >> 4); (tiles.get(k) || tiles.set(k, []).get(k)).push(c); } for (const t of tiles.values()) { const [a, b, x, y] = box(t); paint(a - 48, b - 48, x + 48, y + 56); }
  for (let i = 0; i < Math.min(26, 6 + part.length / 5); i++) { const c = pick(part), x = c % GW * 8, y = (c / GW | 0) * 8; puff(j.o.ground === "sea" || j.o.ground === "lagoon" ? "splash" : "dust", x, y, j.o.ground === "sea" ? { g: 90 } : { size: 5 + Math.random() * 6 }); } const [x, y] = spot(j.o); snd.crew(Math.random() < .5 ? "dig" : "thud", loud(x, y)); return u >= 1;
}

// ---- camera
const cam = { x: 1500, y: 1100, z: .5, tx: 1500, ty: 1100, tz: .5 }; let follow = !ask.has("all"), built = 0, hold = 0;
const clampZ = z => Math.max(Math.min(innerWidth / W, innerHeight / H) * .95, Math.min(5, z));
function whole() { let c = []; for (let i = 0; i < s.cells.length; i++) if (s.cells[i]) c.push(i); let b = c.length ? box(c) : [900, 600, 2100, 1600]; for (const t of s.things.values()) b = [Math.min(b[0], t.x - 60), Math.min(b[1], t.y - 130 - (t.up || 0)), Math.max(b[2], t.x + 60), Math.max(b[3], t.y + 20)]; cam.tx = (b[0] + b[2]) / 2; cam.ty = (b[1] + b[3]) / 2; cam.tz = clampZ(Math.min(innerWidth / (b[2] - b[0] + 120), innerHeight / (b[3] - b[1] + 160))); }
function aim(o) { const p = spot(o); if (!p || performance.now() < hold) return; cam.tx = p[0]; cam.ty = p[1]; cam.tz = clampZ(Math.min(o.do === "ground" ? 1.6 : 2.6, Math.min(innerWidth, innerHeight) / (size(o) * 1.3 + 170))); }
const fingers = new Map(); let moved = 0, pinch = 0;
const world = (x, y) => [cam.x + (x - innerWidth / 2) / cam.z, cam.y + (y - innerHeight / 2) / cam.z];
const free = () => { hold = performance.now() + 2e4; if (follow) { follow = false; marks(); } };
cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 1) moved = 0; pinch = 0; };
cv.onpointermove = e => { const p = fingers.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; fingers.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); if (moved < 6) return; free(); if (fingers.size === 1) { cam.x = cam.tx -= dx / cam.z; cam.y = cam.ty -= dy / cam.z; } else { const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) cam.z = cam.tz = clampZ(cam.z * d / pinch); pinch = d; } };
cv.onpointerup = cv.onpointercancel = e => { fingers.delete(e.pointerId); pinch = 0; if (moved < 6 && e.type === "pointerup") tap(...world(e.clientX, e.clientY)); };
cv.addEventListener("wheel", e => { e.preventDefault(); free(); const [x, y] = world(e.clientX, e.clientY); cam.z = cam.tz = clampZ(cam.z * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016))); cam.x = cam.tx = x - (e.clientX - innerWidth / 2) / cam.z; cam.y = cam.ty = y - (e.clientY - innerHeight / 2) / cam.z; }, { passive: false });
// Tap a thing to hear it. Tap the ground and you walk there.
let me = null; const line = new Map();
function tap(x, y) {
  const hit = [...s.things.values()].filter(t => (t.says?.length || t.name) && t.box && x > t.box[0] - 4 && x < t.box[0] + t.box[2] + 4 && y > t.box[1] - 4 && y < t.box[1] + t.box[3] + 4).sort((a, b) => b.y - a.y)[0];
  if (hit) { const i = line.get(hit.id) || 0; line.set(hit.id, i + 1); const l = hit.says?.length ? hit.says[i % hit.says.length] : ""; $("said").textContent = [hit.name, l].filter(Boolean).join(": "); $("said").hidden = false; clearTimeout(tap.t); tap.t = setTimeout(() => $("said").hidden = true, 6000); return; }
  if (isLand(s, x, y)) { me ??= { x, y: y - 1 }; me.tx = x; me.ty = y; }
}
function visitor(now, dt) { if (!me) return; const d = Math.hypot(me.tx - me.x, me.ty - me.y), go = d > 2; if (go) { const v = Math.min(d, 85 * dt); me.x += (me.tx - me.x) / d * v; me.y += (me.ty - me.y) / d * v; const dx = me.tx - me.x, dy = me.ty - me.y; if (d > 4) me.dir = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0; } g.drawImage(look("person-zuri").f[(me.dir || 0) * 3 + (go ? [0, 1, 2, 1][(now / 140 | 0) % 4] : 1)], Math.round(me.x) - 12, Math.round(me.y) - 24); g.fillStyle = "#ecc970"; const b = Math.round(Math.sin(now / 250) * 1.5); g.fillRect(Math.round(me.x) - 2, Math.round(me.y) - 31 + b, 5, 1); g.fillRect(Math.round(me.x) - 1, Math.round(me.y) - 30 + b, 3, 1); g.fillRect(Math.round(me.x), Math.round(me.y) - 29 + b, 1, 1); }

// ---- sky and air
const TINT = { day: null, golden: ["#ffb35c", .12], dusk: ["#4a3a78", .34], night: ["#142050", .55], storm: ["#2b3a48", .42], aurora: ["#12304c", .46] }; let tint = [255, 179, 92, .12], drops = [], blink = 0;
function sky(now, dt, w, h) {
  const t = TINT[s.sky], want = t ? [...rgb(t[0]), t[1]] : [255, 255, 255, 0]; tint = tint.map((v, i) => v + (want[i] - v) * Math.min(1, dt)); g.setTransform(1, 0, 0, 1, 0, 0); 
  if (tint[3] > .01) { g.globalCompositeOperation = "multiply"; const k = tint[3]; g.fillStyle = `rgb(${tint.slice(0, 3).map(v => 255 - (255 - v) * k | 0)})`; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "source-over"; }
  if (s.sky === "aurora") { g.globalAlpha = .13; for (let i = 0; i < 3; i++) { g.fillStyle = ["#5fe0a8", "#5fb3e0", "#a58af0"][i]; g.beginPath(); for (let x = 0; x <= w; x += 24) g.lineTo(x, h * (.05 + i * .06) + Math.sin(x / w * 7 + now / 2600 + i) * h * .04); for (let x = w; x >= 0; x -= 24) g.lineTo(x, h * (.13 + i * .06) + Math.sin(x / w * 6 + now / 2100 + i * 2) * h * .05); g.fill(); } g.globalAlpha = 1; }
  if (s.sky === "storm" && !still && Math.random() < dt * .06) blink = .12; if (blink > 0) { blink -= dt; g.fillStyle = "#c9d8e833"; g.fillRect(0, 0, w, h); }
  const u = w / innerWidth, n = { rain: 160, snow: 110, petals: 45, embers: 50, fireflies: 45, stars: 60 }[s.air] || 0; while (drops.length < n) drops.push({ x: Math.random(), y: Math.random(), k: Math.random() }); drops.length = n;
  for (const d of drops) { const v = { rain: [.06, 1.1], snow: [.02, .09], petals: [.07, .06], embers: [.01, -.07], fireflies: [Math.sin(now / 900 + d.k * 90) * .02, Math.cos(now / 1100 + d.k * 70) * .02], stars: [0, .02] }[s.air]; if (!still) { d.x = (d.x + v[0] * dt * (.6 + d.k) + 1) % 1; d.y = (d.y + v[1] * dt * (.6 + d.k) + 1) % 1; } const x = d.x * w | 0, y = d.y * h | 0, z = Math.max(1, (d.k > .6 ? 3 : 2) * u | 0); if (s.air === "rain") { g.fillStyle = "#a9cfdc88"; g.fillRect(x, y, Math.max(1, u), 12 * u); } else { if (["fireflies", "stars"].includes(s.air) && Math.sin(now / 500 + d.k * 60) < 0) continue; g.fillStyle = { snow: "#eaf0f1", petals: "#f0b6c6", embers: "#f08a3c", fireflies: "#f5e07a", stars: "#ffe9a3" }[s.air]; g.fillRect(x, y, z, z); } }
}
/** Lamps and fires shine through the dark: crisp rings of light, no haze. */
function lights() { if (tint[3] < .3) return; g.globalCompositeOperation = "screen"; for (const t of s.things.values()) { if (!t.box || !inView(t.x, t.y, 120)) continue; const lamp = t.fx?.includes("glow") || /lamp|lantern|torch|fire-pit|fire-log|lighthouse/.test(t.sprite); if (!lamp) continue; const [x, y, w, h] = t.box, cx = x + w / 2 + (t.fxAt?.[0] || 0), cy = t.fxAt ? y + h + t.fxAt[1] : y + h * .3, r = Math.min(90, 20 + h * .5); for (const [k, c] of [[1, "#1c1206"], [.62, "#2a1a08"], [.3, "#3a240c"]]) { g.fillStyle = c; g.beginPath(); g.ellipse(cx, cy, r * k, r * k * .8, 0, 0, 7); g.fill(); } } g.globalCompositeOperation = "source-over"; }

// ---- every picture of the film
let was = performance.now(); const pr = Math.min(2, devicePixelRatio || 1);
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.1, (now - was) / 1000); was = now; const w = Math.round(innerWidth * pr), h = Math.round(innerHeight * pr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  jobs = jobs.filter(j => { if (j.cells) { if (dig(j, now)) { repaint(j.cells); return false; } } else if (now - j.t0 >= j.ms) { finish(j); return false; } return true; });
  const e = 1 - Math.exp(-dt * 1.8); cam.x += (cam.tx - cam.x) * e; cam.y += (cam.ty - cam.y) * e; cam.z *= (cam.tz / cam.z) ** e;
  const z = cam.z * pr; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#173f55"; g.fillRect(0, 0, w, h); g.imageSmoothingEnabled = z < 1; g.setTransform(z, 0, 0, z, Math.round(w / 2 - cam.x * z), Math.round(h / 2 - cam.y * z)); g.drawImage(land, 0, 0);
  if (!still) { g.fillStyle = "#5f9fae"; for (let i = 0; i < 260; i++) { const x = noise(i, 3) * W | 0, y = noise(i, 7) * H | 0; if (at(x, y) === 0 && Math.sin(now / 900 + i * 2.4) > .55 && inView(x, y, 20)) { g.fillRect(x, y, 7, 1); g.fillRect(x + 3, y - 1, 4, 1); } } }
  const all = [...s.things.values()].map(t => ({ t, y: t.flat ? -1e6 + t.y : t.roam || t.route ? where(t, now).y : t.y })), show = jobs.filter(j => j.o.do === "place").map(j => ({ t: { up: 0, speed: 30, ...j.o, motion: null, route: null, roam: 0 }, j, y: j.o.flat ? -1e6 + j.o.y : j.o.y })); if (me) all.push({ me, y: me.y });
  for (const a of [...all, ...show].sort((a, b) => a.y - b.y)) a.me ? visitor(now, dt) : (a.t.up || a.t.route || inView(a.t.x, a.t.y, 420)) && thing(a.t, now, dt, a.j);
  drawPuffs(dt); lights(); sky(now, dt, w, h); 
}
setInterval(() => { try { snd.places(s.sounds, cam.x, cam.y, cam.z); } catch (e) { console.warn(e); } }, 250);

// ---- words
function title() { const n = s.name || "Hermes Island"; $("name").textContent = n; document.title = n; }
const film = ask.has("film"); let caption = false;
function say(t, ms) { if (film) { if (!caption || t.length > 90) return; ms = 2400; } $("thought").textContent = t; $("thought").hidden = false; clearTimeout(say.t); say.t = setTimeout(() => $("thought").hidden = true, ms); }
function book(e) { const p = document.createElement("p"), b = document.createElement("b"); b.textContent = new Date(e.at).toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" }); p.append(b, e.o.text); $("lines").prepend(p); }
function marks() { $("follow").setAttribute("aria-pressed", follow); $("replay").textContent = old ? "Back to now" : "Play from the start"; $("sound").setAttribute("aria-pressed", snd.on()); $("sound").textContent = snd.on() ? "Sound off" : "Sound on"; }
$("sound").onclick = () => { snd.on() ? snd.stop() : snd.start(); setTimeout(marks, 80); }; $("whole").onclick = () => { follow = false; hold = 0; whole(); marks(); }; $("follow").onclick = () => { follow = !follow; hold = 0; if (follow && jobs.length) aim(jobs.at(-1).o); marks(); };
$("diary").onclick = () => $("book").hidden = !$("book").hidden; $("shut").onclick = () => $("book").hidden = true;

// ---- the log: old jobs stand there at once, new ones are built before your eyes
let log = [], pos = 0, rest = "", wait = [], old = false, clock = 0;
async function more() { const r = await fetch("data/log.jsonl", { headers: { Range: `bytes=${pos}-` }, cache: "no-store" }); if (r.status === 416 || r.status === 404) return []; if (!r.ok) throw Error(r.status); const b = new Uint8Array(await r.arrayBuffer()), cut = r.status === 200 ? b.slice(pos) : b, end = cut.lastIndexOf(10); if (end < 0) return []; pos += end + 1; return new TextDecoder().decode(cut.slice(0, end)).split("\n").filter(Boolean).map(l => JSON.parse(l)); }
function clear() { s = fresh(); art = new Map(); seed.clear(); mood = new Map(); born.clear(); jobs = []; puffs = []; me = null; $("lines").textContent = ""; toneKey = ""; lg.fillStyle = "#173f55"; lg.fillRect(0, 0, W, H); built = 0; title(); }
function jump(to) { clear(); let dirty = []; for (const e of log) { if (e.n > to) break; if (e.o.do === "ground") dirty = dirty.concat(cellsOf(e.o)); apply(s, e.o); if (e.o.do === "diary") book(e); built = e.n; } if (dirty.length) repaint([...new Set(dirty)]); title(); }
$("replay").onclick = () => { old = !old; if (old) { clear(); wait = [...log]; follow = false; cam.tx = 1500; cam.ty = 1100; hold = 0; clock = 0; } else { jump(log.at(-1)?.n || 0); wait = []; whole(); } marks(); };
async function poll() {
  try { const l = await more(); log.push(...l); if (!old) wait.push(...l); const st = await fetch("data/status.json", { cache: "no-store" }).then(r => r.json()); const t = log[0] ? Math.round((st.now - log[0].at) / 6e4) : 0;
    $("count").textContent = old ? "Playing the whole story again" : `${s.things.size} thing${s.things.size === 1 ? "" : "s"} built${t ? ` in ${t < 90 ? t + " minutes" : Math.round(t / 60) + " hours"}` : ""}. ${st.over ? "The builder is resting." : jobs.length || st.queue ? "Building now." : st.thinking ? "Thinking of the next idea…" : ""}`;
    if (!st.over && !old && !jobs.length && !st.queue && st.thinking && $("thought").hidden) say("Hmm… what shall I build next?", 5000);
  } catch (e) { console.warn("log", e); } setTimeout(poll, 3000);
}
setInterval(() => { // the pace of the show
  const now = performance.now(); if (!wait.length || now < clock) return; const quick = old ? Math.max(6, log.length / 40) : wait.length > 25 ? 6 : wait.length > 8 ? 2.5 : 1; let e; do { e = wait.shift(); begin(e, quick); } while (wait.length && e.dur < .5); clock = now + e.dur * 640 / quick; if (old) { if (e.n % 6 === 0 && e.o.do !== "sprite") whole(); if (!wait.length) { old = false; marks(); } }
}, 60);
log = await more(); const upto = +(ask.get("upto") || 0); jump(upto || log.at(-1)?.n || 0); if (ask.has("clean")) document.body.classList.add("clean");
whole(); if (ask.has("x")) { cam.tx = +ask.get("x"); cam.ty = +ask.get("y"); cam.tz = +(ask.get("z") || 2); follow = false; hold = 1e12; } Object.assign(cam, { x: cam.tx, y: cam.ty, z: cam.tz }); marks(); requestAnimationFrame(frame); if (!upto && !ask.has("film")) poll();
if (ask.has("story")) $("replay").click(); // ?story starts with an empty sea and plays it all
// The film: ?film=60 plays the whole story in 60 seconds, with the clock and the tokens. film.mjs records it.
if (ask.has("film")) {
  const D = +ask.get("film") || 60, meter = await fetch("data/meter.jsonl", { cache: "no-store" }).then(r => r.ok ? r.text() : "").then(x => x.split("\n").filter(Boolean).map(l => JSON.parse(l))), all = [...log], big = o => o.do === "place" && s.sprites.has(o.sprite) && size(o) >= 100;
  s = fresh(); const seen = new Set(), plan = all.map(e => { if (e.o.do === "sprite") apply(s, e.o); const star = big(e.o) && !seen.has(e.o.sprite); if (star) seen.add(e.o.sprite); return { e, star, w: e.dur < .5 ? 0 : star ? e.dur * 2.6 : Math.min(e.dur, 9) }; }), sum = plan.reduce((a, p) => a + p.w, 0) || 1, first = all[0]?.at || 0, began = meter[0]?.at || first;
  clear(); document.body.classList.add("film"); $("film").hidden = false; follow = false; let i = 0, next = performance.now() + 1200, stay = 0; Object.assign(cam, { x: 1500, y: 1100, tx: 1500, ty: 1100, z: clampZ(.55), tz: clampZ(.55) });
  const tell = t => { let m = null, n = null; for (const q of meter) { if (q.at <= t) m = q; else { n = q; break; } } const k = m && n ? (t - m.at) / (n.at - m.at) : 0, tok = m ? m.tokens + (n ? (n.tokens - m.tokens) * k : 0) : 0, d = Math.max(0, t - began), z = v => String(v).padStart(2, "0"); $("ftime").textContent = new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); $("fday").textContent = `${Math.floor(d / 36e5)} h ${z(Math.floor(d / 6e4) % 60)} min of building`; $("fthings").textContent = `${s.things.size} things built`; $("ftokens").textContent = `${(tok / 1e6).toFixed(2)} million tokens`; };
  const step = () => { const now = performance.now(); while (i < plan.length && now >= next) { const { e, star, w } = plan[i++], ms = w / sum * D * 1000; caption = star; begin({ ...e, dur: Math.max(.05, Math.max(ms * (star ? .92 : 1.6), star ? 0 : 260) / 1000) }); if (star) { follow = true; aim(e.o); cam.tz = Math.min(cam.tz, 2.2); follow = false; stay = now + ms + 250; } else if (now > stay && i % 4 === 0) whole(); tell(e.at); next += ms; if (!w) continue; } if (i >= plan.length && now > next + 600 && !step.end) { step.end = now; whole(); } if (step.end && now > step.end + 4000) window.filmDone = true; }; setInterval(step, 30); tell(began);
}
window.island = { get s() { return s; }, cam, get jobs() { return jobs; }, begin, whole, get wait() { return wait; }, sounds: snd };
