// The rules of the island, shared by the page (draws them) and the foreman on the server (checks them).
export const W = 3000, H = 2200, CELL = 8, GW = W / CELL, GH = H / CELL;
/** Grounds: base, dark, light, pattern. 0 is the sea. */
export const GROUNDS = [
  ["sea", "#173f55", "#12344a", "#22566b", "waves"],
  ["sand", "#d9b77e", "#c39d63", "#e6cb98", "dots"],
  ["grass", "#5d8f4e", "#4b7a43", "#76a75c", "tufts"],
  ["meadow", "#6d9c52", "#578743", "#e8c1d2", "flowers"],
  ["forest", "#3f6b45", "#32583b", "#55825a", "tufts"],
  ["stone", "#8a8b8f", "#70727a", "#a4a5a6", "cracks"],
  ["path", "#b99668", "#a07f54", "#cbab7e", "dots"],
  ["plaza", "#b5a690", "#94876f", "#cabda8", "tiles"],
  ["wood", "#9a6c45", "#7a5233", "#b18157", "planks"],
  ["lagoon", "#3f97a3", "#34858f", "#74bcc0", "waves"],
  ["lava", "#d1532c", "#8f2f22", "#f0a13f", "cracks"],
  ["snow", "#d5dfe4", "#b6c6d1", "#eaf0f1", "dots"],
  ["ice", "#9cc8d8", "#7fb0c6", "#c4e1e8", "cracks"],
  ["candy", "#e39bb4", "#cb7d9b", "#f3c6d2", "stripes"],
  ["moon", "#6b6a80", "#54536a", "#8583a0", "craters"],
  ["mud", "#6e5240", "#5a4234", "#836450", "dots"],
  ["gold", "#d5a53f", "#b1822c", "#ecc970", "tiles"],
  ["night", "#322d50", "#262241", "#7d73b5", "stars"],
];
export const PATTERNS = ["dots", "tufts", "flowers", "cracks", "tiles", "planks", "waves", "stripes", "checks", "craters", "stars", "bricks", "plain"];
export const MOTIONS = ["bob", "sway", "spin", "bounce", "pulse", "drift", "hover", "shake"];
export const FX = ["smoke", "steam", "sparks", "embers", "bubbles", "hearts", "confetti", "stars", "notes", "leaves", "snow", "fireworks", "splash", "glow"];
export const SOUNDS = ["waves", "wind", "birds", "crickets", "machine", "crackle", "bubbles", "bells", "spooky", "crowd", "drums", "tune"];
export const SKIES = ["day", "golden", "dusk", "night", "storm", "aurora"];
export const AIR = ["none", "rain", "snow", "petals", "embers", "fireflies", "stars"];

const hex = c => typeof c === "string" && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c);
export const rgb = c => { const s = c.length === 4 ? c.slice(1).replace(/./g, "$&$&") : c.slice(1); const n = parseInt(s, 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const num = (v, lo, hi, name) => { const n = Number(v); if (v === null || v === "" || !Number.isFinite(n) || n < lo || n > hi) throw Error(`${name} must be a number from ${lo} to ${hi}, got ${JSON.stringify(v)}`); return n; };
const opt = (v, lo, hi, d, name) => v === undefined ? d : num(v, lo, hi, name);
const one = (v, list, name) => { if (!list.includes(v)) throw Error(`${name} must be one of: ${list.join(", ")}. Got ${JSON.stringify(v)}`); return v; };
export const words = (v, max, name) => {
  if (typeof v !== "string") throw Error(`${name} must be text`);
  const t = v.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim();
  if (/https?:|www\.|@\w|\.(com|net|org|io)\b/i.test(t)) throw Error(`${name}: no links or addresses, please`);
  if (/[\u{1F000}-\u{1FAFF}]/u.test(t)) throw Error(`${name}: no emoji, please (draw it instead)`);
  if (t.length > max) throw Error(`${name} is ${t.length} letters, at most ${max}`);
  return t;
};
const id = v => { if (typeof v !== "string" || !/^[a-z0-9][a-z0-9-]{1,39}$/.test(v)) throw Error(`id must be 2 to 40 small letters, numbers or dashes, got ${JSON.stringify(v)}`); return v; };
const pts = (v, max, w, h, name) => { if (!Array.isArray(v) || v.length < 2 || v.length > max) throw Error(`${name} needs 2 to ${max} points like [[x,y],[x,y]]`); return v.map(p => [num(p?.[0], 0, w, name + " x"), num(p?.[1], 0, h, name + " y")]); };

/** Draws shapes and pixels into a plain RGBA picture: no smoothing, so everything stays pixel art. */
export function raster(w, h, ops) {
  const px = new Uint8ClampedArray(w * h * 4);
  const dot = (x, y, c) => { if (x < 0 || y < 0 || x >= w || y >= h) return; const i = (y * w + x) * 4; if (!c) { px[i + 3] = 0; return; } px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = 255; };
  for (const o of ops) {
    const c = o.c ? rgb(o.c) : null;
    if (o.rect) { const [x, y, a, b] = o.rect.map(Math.round); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) if (!o.line || i < o.line || j < o.line || i >= a - o.line || j >= b - o.line) dot(x + i, y + j, c); }
    else if (o.oval) { const [cx, cy, rx, ry] = o.oval; for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const d = ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2; if (d <= 1 && (!o.line || ((x + .5 - cx) / Math.max(.1, rx - o.line)) ** 2 + ((y + .5 - cy) / Math.max(.1, ry - o.line)) ** 2 > 1)) dot(x, y, c); } }
    else if (o.path) { const t = o.line || 1; for (let k = 1; k < o.path.length; k++) { const [x0, y0] = o.path[k - 1], [x1, y1] = o.path[k], n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n - (t - 1) / 2), y = Math.round(y0 + (y1 - y0) * s / n - (t - 1) / 2); for (let a = 0; a < t; a++) for (let b = 0; b < t; b++) dot(x + a, y + b, c); } } }
    else if (o.poly) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inside(x + .5, y + .5, o.poly)) dot(x, y, c);
    else if (o.rows) o.rows.forEach((r, j) => [...r].forEach((k, i) => { const z = o.colours[k]; if (z) { const t = o.size || 1; for (let a = 0; a < t; a++) for (let b = 0; b < t; b++) dot((o.at?.[0] || 0) + i * t + a, (o.at?.[1] || 0) + j * t + b, rgb(z)); } }));
  }
  return px;
}
export const inside = (x, y, p) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; };

function checkOps(ops, w, h) {
  if (!Array.isArray(ops) || !ops.length || ops.length > 400) throw Error("draw needs a list of 1 to 400 shapes");
  return ops.map((o, i) => {
    const at = `shape ${i + 1}`, r = {};
    if (!o || typeof o !== "object") throw Error(`${at} is not a shape`);
    if (!o.rows) { if (o.c !== null && !hex(o.c)) throw Error(`${at}: c must be a colour like "#c94f3d", or null to rub out`); r.c = o.c; }
    if (o.line !== undefined) r.line = Math.round(num(o.line, 1, 24, at + " line"));
    if (o.rect) r.rect = [0, 1, 2, 3].map(k => num(o.rect[k], -200, 400, at + " rect"));
    else if (o.oval) { r.oval = [0, 1, 2, 3].map(k => num(o.oval[k], -200, 400, at + " oval")); if (r.oval[2] < .5 || r.oval[3] < .5) throw Error(at + ": an oval is [middle x, middle y, half width, half height]"); }
    else if (o.path || o.poly) { const k = o.path ? "path" : "poly"; if (!Array.isArray(o[k]) || o[k].length < 2 || o[k].length > 60) throw Error(`${at}: ${k} needs 2 to 60 points`); r[k] = o[k].map(p => [num(p?.[0], -200, 400, at + " x"), num(p?.[1], -200, 400, at + " y")]); }
    else if (o.rows) {
      if (!Array.isArray(o.rows) || o.rows.length > h || o.rows.some(s => typeof s !== "string" || s.length > w)) throw Error(`${at}: rows must be lines of letters that fit ${w} by ${h}`);
      if (!o.colours || Object.keys(o.colours).length > 40) throw Error(at + ': rows needs colours like {"R":"#c94f3d"}'); r.rows = o.rows; r.colours = {};
      for (const [k, v] of Object.entries(o.colours)) { if (v === null) continue; if (!hex(v)) throw Error(`${at}: colour of ${k} must be like "#c94f3d"`); r.colours[k] = v; }
      if (o.at) r.at = [0, 1].map(k => Math.round(num(o.at[k], -200, 200, at + " at"))); if (o.size) r.size = Math.round(num(o.size, 1, 8, at + " size"));
    } else throw Error(`${at} needs one of rect, oval, path, poly, rows`);
    return r;
  });
}

export const fresh = () => ({ name: "", cells: new Uint8Array(GW * GH), grounds: GROUNDS.map(g => [...g]), sprites: new Map(), things: new Map(), sounds: new Map(), sky: "golden", air: "none", diary: [], count: 0 });
export const isLand = (s, x, y) => { const c = s.cells[Math.floor(y / CELL) * GW + Math.floor(x / CELL)]; return c > 0 && !["waves"].includes(s.grounds[c]?.[4]); };

/** Checks one order. Gives back a clean copy, or throws a sentence that says how to put it right. `kit` = name -> [w,h] of ready-made pictures. */
export function check(s, o, kit) {
  if (!o || typeof o !== "object" || Array.isArray(o)) throw Error("an order is an object with do: ...");
  const size = n => s.sprites.has(n) ? [s.sprites.get(n).w, s.sprites.get(n).h] : kit[n];
  const thing = (t, r) => {
    if (t.x !== undefined) r.x = Math.round(num(t.x, 0, W, "x")); if (t.y !== undefined) r.y = Math.round(num(t.y, 0, H, "y"));
    if (t.scale !== undefined) r.scale = num(t.scale, .5, 4, "scale"); if (t.up !== undefined) r.up = Math.round(num(t.up, 0, 600, "up"));
    if (t.flip !== undefined) r.flip = !!t.flip; if (t.flat !== undefined) r.flat = !!t.flat;
    if (t.motion !== undefined) r.motion = t.motion === null ? null : one(t.motion, MOTIONS, "motion");
    if (t.speed !== undefined) r.speed = num(t.speed, 1, 200, "speed");
    if (t.fx !== undefined) { const l = Array.isArray(t.fx) ? t.fx : t.fx ? [t.fx] : []; if (l.length > 3) throw Error("at most 3 fx on one thing"); r.fx = l.map(f => one(f, FX, "fx")); }
    if (t.fxAt !== undefined) r.fxAt = [num(t.fxAt?.[0], -400, 400, "fxAt x"), num(t.fxAt?.[1], -800, 100, "fxAt y")];
    if (t.route !== undefined) r.route = t.route === null ? null : pts(t.route, 60, W, H, "route"); if (t.loop !== undefined) r.loop = !!t.loop;
    if (t.roam !== undefined) r.roam = num(t.roam, 0, 400, "roam");
    if (t.name !== undefined) r.name = words(t.name, 40, "name");
    if (t.says !== undefined) { const l = Array.isArray(t.says) ? t.says : [t.says]; if (l.length > 8) throw Error("at most 8 lines in says"); r.says = l.map(x => words(x, 120, "says")); }
    return r;
  };
  switch (o.do) {
    case "name": return { do: "name", name: words(o.name, 40, "name") };
    case "diary": return { do: "diary", text: words(o.text, 400, "text") };
    case "sky": { const r = { do: "sky" }; if (o.sky !== undefined) r.sky = one(o.sky, SKIES, "sky"); if (o.air !== undefined) r.air = one(o.air, AIR, "air"); if (!r.sky && !r.air) throw Error("sky needs sky or air"); return r; }
    case "material": {
      if (s.grounds.length >= 120 && !s.grounds.some(g => g[0] === o.id)) throw Error("at most 100 own grounds");
      if (GROUNDS.some(g => g[0] === o.id)) throw Error("that name is a ready-made ground, choose another"); if (![o.base, o.dark, o.light].every(hex)) throw Error('material needs base, dark and light like "#6d9c52"');
      return { do: "material", id: id(o.id), base: o.base, dark: o.dark, light: o.light, pattern: one(o.pattern || "dots", PATTERNS, "pattern") };
    }
    case "ground": {
      const r = { do: "ground", ground: one(o.ground, s.grounds.map(g => g[0]), "ground") };
      if (o.oval) { r.oval = [num(o.oval[0], 0, W, "oval x"), num(o.oval[1], 0, H, "oval y"), num(o.oval[2], 4, 1400, "oval half width"), num(o.oval[3], 4, 1000, "oval half height")]; }
      else if (o.rect) r.rect = [num(o.rect[0], 0, W, "rect x"), num(o.rect[1], 0, H, "rect y"), num(o.rect[2], 8, W, "rect width"), num(o.rect[3], 8, H, "rect height")];
      else if (o.path) { r.path = pts(o.path, 60, W, H, "path"); r.width = opt(o.width, 8, 300, 24, "width"); }
      else if (o.poly) r.poly = pts(o.poly, 80, W, H, "poly"); else throw Error("ground needs one of oval, rect, path (with width), poly");
      if (o.rough !== undefined) r.rough = num(o.rough, 0, 1, "rough"); return r;
    }
    case "sprite": {
      const w = Math.round(num(o.w, 4, 192, "w")), h = Math.round(num(o.h, 4, 192, "h")); id(o.id);
      if (kit[o.id]) throw Error("that name belongs to a ready-made picture, choose another"); if (s.sprites.size >= 400 && !s.sprites.has(o.id)) throw Error("at most 400 own pictures");
      const f = o.frames || [o.draw]; if (!Array.isArray(f) || f.length < 1 || f.length > 8) throw Error("frames is a list of 1 to 8 drawings");
      const base = o.frames && o.draw ? checkOps(o.draw, w, h) : [];
      const r = { do: "sprite", id: o.id, w, h, frames: f.map(d => checkOps(d, w, h)), fps: opt(o.fps, .5, 12, 5, "fps") }; if (base.length) r.draw = base;
      r.frames.forEach((d, i) => { const p = raster(w, h, [...base, ...d]); let n = 0; for (let k = 3; k < p.length; k += 4) if (p[k]) n++; if (n < 4) throw Error(`frame ${i + 1} of ${o.id} is empty: are the shapes inside ${w} by ${h}?`); });
      return r;
    }
    case "place": {
      id(o.id); if (s.things.has(o.id)) throw Error(`${o.id} already stands on the island: use do "change" or another id`); if (s.things.size >= 1500) throw Error("the island is full (1500 things): remove something first");
      if (!size(o.sprite)) throw Error(`there is no picture called ${JSON.stringify(o.sprite)}: look with "island kit <word>", or draw your own with do "sprite"`);
      if (o.x === undefined || o.y === undefined) throw Error("place needs x and y (the middle of its feet)");
      return thing(o, { do: "place", id: o.id, sprite: o.sprite, why: o.why ? words(o.why, 200, "why") : undefined });
    }
    case "change": { if (!s.things.has(o.id)) throw Error(`nothing called ${JSON.stringify(o.id)} on the island`); const r = { do: "change", id: o.id }; if (o.sprite !== undefined) { if (!size(o.sprite)) throw Error("there is no picture called " + o.sprite); r.sprite = o.sprite; } return thing(o, r); }
    case "remove": if (!s.things.has(o.id) && !s.sounds.has(o.id)) throw Error(`nothing called ${JSON.stringify(o.id)} on the island`); return { do: "remove", id: o.id };
    case "sound": {
      id(o.id); if (s.sounds.size >= 60 && !s.sounds.has(o.id)) throw Error("at most 60 sounds"); const r = { do: "sound", id: o.id, sound: one(o.sound, SOUNDS, "sound"), x: num(o.x, 0, W, "x"), y: num(o.y, 0, H, "y"), reach: opt(o.reach, 40, 1200, 300, "reach"), loud: opt(o.loud, .05, 1, .5, "loud") };
      if (r.sound === "tune") { r.wave = one(o.wave || "triangle", ["sine", "triangle", "square", "sawtooth"], "wave"); r.beat = opt(o.beat, 40, 220, 100, "beat"); const cut = x => typeof x === "string" ? x.trim().split(/\s+/) : x, v = typeof o.notes === "string" ? [cut(o.notes)] : !Array.isArray(o.notes) ? null : o.notes.some(x => Array.isArray(x) || typeof x === "string" && /\s/.test(x.trim())) ? o.notes.map(cut) : [o.notes]; if (!v || v.length > 3 || v.some(l => !l.length || l.length > 128)) throw Error('a tune needs notes like "C4 E4 G4 - C5" (up to 128 half beats, up to 3 voices as lists)'); r.notes = v.map(l => l.map(n => { if (!/^([A-G][#b]?[1-7]|-|\.)$/.test(n)) throw Error(`note ${JSON.stringify(n)}: use C4, F#3, Bb4, "-" for rest, "." to hold`); return n; })); }
      return r;
    }
    default: throw Error('do must be one of: name, diary, ground, material, sprite, place, change, remove, sound, sky');
  }
}

const bump = (x, y) => { const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return n - Math.floor(n); };
/** The squares a ground order covers. */
export function cellsOf(o) {
  const out = [], rough = o.rough ?? .5; let x0, y0, x1, y1, hit;
  const wob = (x, y) => { const a = Math.atan2(y, x); return 1 + rough * .16 * (Math.sin(a * 3 + x0 * .07) + .6 * Math.sin(a * 7 + y0 * .11) + .4 * Math.sin(a * 13)); };
  if (o.oval) { const [cx, cy, rx, ry] = o.oval; x0 = cx - rx * 1.4; x1 = cx + rx * 1.4; y0 = cy - ry * 1.4; y1 = cy + ry * 1.4; hit = (x, y) => { const a = (x - cx) / rx, b = (y - cy) / ry; return Math.hypot(a, b) <= wob(a, b); }; }
  else if (o.rect) { const [x, y, w, h] = o.rect; x0 = x; y0 = y; x1 = x + w; y1 = y + h; hit = () => true; }
  else { const p = o.path || o.poly, m = o.path ? o.width : 0; x0 = Math.min(...p.map(q => q[0])) - m; x1 = Math.max(...p.map(q => q[0])) + m; y0 = Math.min(...p.map(q => q[1])) - m; y1 = Math.max(...p.map(q => q[1])) + m;
    hit = o.poly ? (x, y) => inside(x, y, p) : (x, y) => { for (let k = 1; k < p.length; k++) { const [ax, ay] = p[k - 1], [bx, by] = p[k], d = (bx - ax) ** 2 + (by - ay) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / d)); if (Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) <= m / 2) return true; } return false; }; }
  for (let j = Math.max(0, Math.floor(y0 / CELL)); j < Math.min(GH, Math.ceil(y1 / CELL)); j++) for (let i = Math.max(0, Math.floor(x0 / CELL)); i < Math.min(GW, Math.ceil(x1 / CELL)); i++) if (hit(i * CELL + 4, j * CELL + 4)) out.push(j * GW + i);
  return out;
}
/** Changes the island by one checked order. */
export function apply(s, o) {
  const strip = ({ do: _, ...r }) => r;
  switch (o.do) {
    case "name": s.name = o.name; break;
    case "diary": s.diary.push(o.text); break;
    case "sky": if (o.sky) s.sky = o.sky; if (o.air) s.air = o.air; break;
    case "material": { const g = [o.id, o.base, o.dark, o.light, o.pattern], i = s.grounds.findIndex(q => q[0] === o.id); if (i < 0) s.grounds.push(g); else s.grounds[i] = g; break; }
    case "ground": { const g = s.grounds.findIndex(q => q[0] === o.ground); for (const c of cellsOf(o)) s.cells[c] = g; break; }
    case "sprite": s.sprites.set(o.id, strip(o)); break;
    case "place": s.things.set(o.id, { scale: 1, up: 0, speed: 30, fx: [], ...strip(o) }); s.count++; break;
    case "change": Object.assign(s.things.get(o.id) || {}, strip(o)); break;
    case "remove": s.things.delete(o.id); s.sounds.delete(o.id); break;
    case "sound": s.sounds.set(o.id, strip(o)); break;
  }
}
/** How long the crew works on it, in seconds. */
export function work(s, o, kit) {
  if (o.do === "place") { const p = s.sprites.get(o.sprite), [w, h] = p ? [p.w, p.h] : kit[o.sprite] || [20, 20], a = Math.sqrt(w * h) * (o.scale || 1); return Math.round(Math.min(26, 2 + a / 9) * 10) / 10; }
  if (o.do === "ground") return Math.round(Math.min(18, 3 + Math.sqrt(cellsOf(o).length) / 5) * 10) / 10;
  return { remove: 2, change: 1.5, name: 3, diary: 4, sky: 4, sound: 1 }[o.do] ?? .2;
}
export const noise = bump;
