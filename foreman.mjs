// The foreman: takes building orders from Hermes, checks them, and lets the crew build them one by one.
// It is the only door out of the sandbox: it also passes Hermes' thinking on to the model, and keeps the key.
import http from "node:http";
import { appendFileSync, existsSync, readFileSync, writeFileSync, renameSync } from "node:fs";
import { serve } from "./serve.mjs";
import { apply, cellsOf, check, fresh, isLand, raster, work, words, W, H, CELL, GW, SOUNDS } from "./page/island.js";

const env = process.env, DATA = env.DATA || "/data", KEEP = env.KEEP || "/keep", LOG = `${DATA}/log.jsonl`;
const LIMIT = { shifts: +(env.SHIFTS || 100), hours: +(env.HOURS || 8), tokens: +(env.TOKENS || 6e7), calls: +(env.CALLS || 3000) };
const kit = JSON.parse(readFileSync(new URL("./page/kit.json", import.meta.url))), size = Object.fromEntries(Object.entries(kit).map(([k, v]) => [k, [v.w, v.h]]));
const s = fresh(); let n = 0, queue = [], busy = 0, thinking = 0, last = Date.now();
const mem = { shift: 0, calls: 0, tokens: 0, plan: 0, started: Date.now(), refused: 0, orders: 0, errors: [] };
const keep = () => { writeFileSync(`${KEEP}/state.tmp`, JSON.stringify({ mem, queue })); renameSync(`${KEEP}/state.tmp`, `${KEEP}/state.json`); };
if (existsSync(LOG)) for (const l of readFileSync(LOG, "utf8").split("\n")) if (l) { const e = JSON.parse(l); apply(s, e.o); n = e.n; }
if (existsSync(`${KEEP}/state.json`)) { const k = JSON.parse(readFileSync(`${KEEP}/state.json`)); Object.assign(mem, k.mem); queue = k.queue; for (const o of queue) apply(s, o); }
const note = t => { console.log(new Date().toISOString(), t); };
// Only for an OpenCode Go plan (USAGE_URL): stop at MONTH percent of the month, rest when the five hours are nearly full.
let plan = null; const MONTH = +(env.MONTH || 87);
async function meter() { try { const r = await fetch(env.USAGE_URL, { headers: { authorization: `Bearer ${env.MODEL_KEY}`, "user-agent": env.AGENT || "honeyspoon" }, signal: AbortSignal.timeout(15e3) }); if (!r.ok) throw Error(r.status); plan = (await r.json()).usage; mem.planFirst ??= plan.monthly.percent; mem.planNow = [plan.rolling.percent, plan.weekly.percent, plan.monthly.percent]; } catch (e) { note("meter: " + e.message); } }
if (env.USAGE_URL) { await meter(); setInterval(meter, 12e4); }
const rest = () => plan && (plan.rolling.percent >= 88 || plan.weekly.percent >= 80);
// Money and time come first: they stop the AI even in the middle of a shift. "all shifts done" lets the last shift finish.
const over = () => plan && plan.monthly.percent >= MONTH ? "enough of the plan used" : existsSync(`${KEEP}/STOP`) ? "stopped by hand" : mem.tokens >= LIMIT.tokens || mem.calls >= LIMIT.calls ? "thinking budget used" : Date.now() - mem.started > LIMIT.hours * 36e5 ? "the night is over" : mem.shift >= LIMIT.shifts ? "all shifts done" : "";

// ---- the crew: one job after another; small ones overlap a little on the page
function crew() {
  if (Date.now() < busy || !queue.length) return; const o = queue.shift(), dur = work(s, o, size);
  appendFileSync(LOG, JSON.stringify({ n: ++n, at: Date.now(), dur, o }) + "\n"); busy = Date.now() + dur * 650; keep();
}
setInterval(crew, 200);
setInterval(() => { writeFileSync(`${DATA}/status.tmp`, JSON.stringify({ now: Date.now(), n, queue: queue.length, thinking: thinking && Date.now() - thinking < 9e5 ? thinking : 0, shift: mem.shift, over: thinking && over() === "all shifts done" || queue.length ? "" : over() })); renameSync(`${DATA}/status.tmp`, `${DATA}/status.json`); }, 3000);

// ---- what Hermes can look at
const seen = () => [...s.things.values()].map(t => ({ ...t, says: t.says?.length }));
function map(x = 0, y = 0, w = W, h = H) {
  const step = Math.max(8, Math.ceil(w / 75 / 8) * 8), used = {}, rows = [], pool = "~.,;:%#=+oOxX&@$^*abcdefghijklmnpqrstuvwyz123456789";
  for (let b = y; b < Math.min(H, y + h); b += step) { let r = ""; for (let a = x; a < Math.min(W, x + w); a += step) { const g = s.cells[Math.floor(Math.min(H - 1, b + step / 2) / CELL) * GW + Math.floor(Math.min(W - 1, a + step / 2) / CELL)]; used[g] ??= pool[g % pool.length]; r += seen().some(t => !t.up && t.x >= a && t.x < a + step && t.y >= b && t.y < b + step) ? "T" : used[g]; } rows.push(String(b).padStart(5) + " " + r); }
  return `One letter is ${step} by ${step}. Left edge x=${x}, top y=${y}. T = a thing stands there. ${Object.entries(used).map(([g, c]) => `${c} ${s.grounds[g][0]}`).join(", ")}\n${rows.join("\n")}`;
}
function picture(name, frame = 0) {
  const p = s.sprites.get(name); if (!p) return kit[name] ? `${name} is a ready-made picture, ${kit[name].w} by ${kit[name].h}` : "no picture called " + name;
  const px = raster(p.w, p.h, [...(p.draw || []), ...p.frames[Math.min(frame, p.frames.length - 1)]]), key = {}, pool = "#OXo+=-:abcdefghijklmnpqrstuvwyzABCDEFGHIJKLMNPQRSTUVWYZ0123456789", z = Math.max(1, Math.ceil(p.w / 96)), rows = [];
  for (let y = 0; y < p.h; y += z) { let r = ""; for (let x = 0; x < p.w; x += z) { const i = (y * p.w + x) * 4; if (!px[i + 3]) { r += "."; continue; } const c = "#" + [0, 1, 2].map(k => px[i + k].toString(16).padStart(2, "0")).join(""); r += key[c] ??= pool[Object.keys(key).length % pool.length]; } rows.push(r); }
  return `${name}: ${p.w} by ${p.h}, ${p.frames.length} frame(s). ${Object.entries(key).map(([c, l]) => l + "=" + c).join(" ")}\n${rows.join("\n")}`;
}

const NUDGE = ["Something that moves along a route (a train, a boat, a dragon, a parade).", "One very large thing that you draw yourself, 120 pixels or more, that can be seen from far away.", "Residents who know each other: give them things to say that tell a small story in pieces.", "Look at your oldest corner. Is it still good enough? Rebuild it better.", "A machine with several moving parts that all belong together.", "Something in the open sea, far from the first island: a second island, a sea monster, a wreck, a floating thing.", "Something up in the sky (use up and hover).", "A secret place that a visitor only finds by looking closely.", "Music: a tune of your own that fits one place.", "Something nobody would expect here. Surprise the person who is asleep.", "Join places together: paths, bridges, steps, lamps, planting. Make it feel lived in.", "Change the sky or the air if your story needs it."];
function brief() {
  const mins = Math.round((Date.now() - mem.started) / 6e4), first = mem.shift === 1;
  return `${first ? "This is your first shift. The sea is empty. There is no island yet: you make it.\nRead /guide/GUIDE.md first, all of it." : `Shift ${mem.shift}. You have been building for ${mins} minutes. (The guide is /guide/GUIDE.md.) Read your own notes first: /work/NOTES.md`}
Island: ${s.name || "(no name yet)"}. ${s.things.size} things, ${s.sprites.size} pictures of your own, ${s.sounds.size} sounds. Sky ${s.sky}, air ${s.air}.
${s.diary.length ? "Your last diary lines:\n" + s.diary.slice(-4).map(d => "- " + d).join("\n") + "\n" : ""}${mem.errors.length ? "Refused last time: " + mem.errors.slice(-3).join(" | ") + "\n" : ""}
It is your island. Nobody tells you what to build: decide it yourself. ${first ? "Begin with a wild idea for the whole place, write the plan in /work/NOTES.md, then raise the land and build the first big thing in this shift." : `If you want a spark, here is one, you may ignore it: ${NUDGE[(mem.shift * 5) % NUDGE.length]}`}
Really build in this shift: write order files, run "island build", look at "island map" to check, and fix what was refused. Aim for one finished, detailed place, 15 to 60 orders, not a few loose things. You have about 70 steps in a shift, so be quick: write order files with Python, build them early, do not test small things one by one. The room for steps runs out, so by step 45 write one diary line (order "diary") and by updating /work/NOTES.md with what stands where and what comes next. Diary and notes matter most: you forget everything else. Then finish and stop.`;
}

// ---- the door to the model
async function think(body, res) {
  const why = over(); if (why && why !== "all shifts done") { res.writeHead(402).end(JSON.stringify({ error: { message: why } })); return; }
  mem.calls++; const o = JSON.parse(body); let r, kind;
  for (const model of [env.MODEL]) {
    kind = "plan"; o.model = model;
    r = await fetch(env.MODEL_URL + "/chat/completions", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${env.MODEL_KEY}`, "user-agent": env.AGENT || "honeyspoon", "x-opencode-session": `hermes-island-${mem.started}-${mem.shift}` }, body: JSON.stringify(o), signal: AbortSignal.timeout(9e5) }).catch(e => ({ ok: false, status: 599, text: async () => String(e.cause?.code || e.name) }));
    if (r.ok) break; const t = await r.text(); note(`model ${kind} said ${r.status} ${t.slice(0, 160)}`); { res.writeHead(r.status === 599 ? 502 : r.status, { "content-type": "application/json" }).end(JSON.stringify({ error: { message: "the model did not answer" } })); return; }
  }
  mem[kind]++; res.writeHead(200, { "content-type": r.headers.get("content-type") || "application/json" }); let tail = "";
  try { for await (const c of r.body) { res.write(c); tail = (tail + Buffer.from(c).toString()).slice(-4000); } } catch { note("the model stopped in the middle"); }
  res.end(); const u = [...tail.matchAll(/"total_tokens":\s*(\d+)/g)].pop(); mem.tokens += u ? +u[1] : Math.round(body.length / 4); keep();
}

const read = (q, max) => new Promise((ok, no) => { let b = "", l = 0; q.on("data", c => { l += c.length; if (l > max) { no(Error("too big")); q.destroy(); } else b += c; }).on("end", () => ok(b)).on("error", no); });
http.createServer(async (q, r) => {
  const u = new URL(q.url, "http://x"), say = (t, c = 200) => { r.writeHead(c, { "content-type": "text/plain; charset=utf-8" }); r.end(t); }, g = k => u.searchParams.has(k) ? +u.searchParams.get(k) : undefined;
  try {
    if (q.method === "POST" && u.pathname === "/v1/chat/completions") return await think(await read(q, 6e6), r);
    if (u.pathname === "/v1/models") { r.writeHead(200, { "content-type": "application/json" }); return r.end(JSON.stringify({ object: "list", data: [{ id: "island-brain", object: "model", context_length: 128000 }] })); }
    if (u.pathname === "/next") { // one shift at a time, and only when the crew has nearly caught up
      thinking = 0; keep(); if (over() || rest() || queue.length > 6 || Date.now() - last < 2e4) return say("", 204);
      mem.shift++; last = thinking = Date.now(); const t = brief(); mem.errors = []; keep(); note(`shift ${mem.shift}: ${s.things.size} things, ${mem.calls} calls, ${mem.tokens} tokens, plan ${mem.planNow}`); return say(t);
    }
    if (q.method === "POST" && u.pathname === "/orders") {
      const b = await read(q, 2e6); let list; try { list = JSON.parse(b); } catch (e) { return say("That is not good JSON: " + e.message, 400); }
      if (!Array.isArray(list)) list = [list]; if (list.length > 300) return say("at most 300 orders at once", 400); if (queue.length > 400) return say(`The crew still has ${queue.length} jobs waiting. End your shift now, they will catch up.`, 429);
      const bad = []; let good = 0, wet = [];
      list.forEach((o, i) => { try { const c = check(s, o, size); if (c.do === "place" && !c.up && !c.route && !isLand(s, c.x, c.y)) wet.push(c.id); apply(s, c); queue.push(c); good++; } catch (e) { bad.push(`order ${i + 1} (${o?.do} ${o?.id ?? ""}): ${e.message}`.slice(0, 260)); } });
      mem.orders += good; mem.refused += bad.length; mem.errors.push(...bad.slice(0, 3)); keep();
      return say(`${good} order(s) taken, ${queue.length} waiting for the crew.${wet.length ? ` In the water, is that right? ${wet.slice(0, 12).join(", ")}.` : ""}${bad.length ? `\n${bad.length} refused:\n${bad.slice(0, 25).join("\n")}` : ""}`);
    }
    if (u.pathname === "/map") return say(map(g("x"), g("y"), g("w"), g("h")));
    if (u.pathname === "/list") { const w = u.searchParams.get("q") || ""; return say(seen().filter(t => JSON.stringify(t).includes(w)).map(t => `${t.id}: ${t.sprite} at ${t.x},${t.y}${t.scale !== 1 ? " scale " + t.scale : ""}${t.up ? " up " + t.up : ""}${t.motion ? " " + t.motion : ""}${t.route ? " on a route" : ""}${t.name ? ` "${t.name}"` : ""}`).join("\n") + `\nsounds: ${[...s.sounds.values()].map(t => `${t.id} (${t.sound} at ${t.x},${t.y})`).join(", ") || "none"}\nown pictures: ${[...s.sprites.values()].map(p => `${p.id} ${p.w}x${p.h}`).join(", ") || "none"}`); }
    if (u.pathname === "/kit") { const w = (u.searchParams.get("q") || "").toLowerCase(); return say(Object.entries(kit).filter(([k]) => k.includes(w)).map(([k, v]) => `${k} ${v.w}x${v.h}${v.f?.length > 1 ? " moving" : ""}`).join(", ") || "nothing with that word"); }
    if (u.pathname === "/picture") return say(picture(u.searchParams.get("q"), g("frame")));
    say("no such door", 404);
  } catch (e) { note("trouble: " + e.message); if (!r.headersSent) say("trouble: " + e.message, 400); else r.end(); }
}).listen(+(env.PORT || 8080), () => note("foreman ready, " + n + " jobs done"));
serve(DATA, +(env.PAGE_PORT || 8090)); // the page people watch
