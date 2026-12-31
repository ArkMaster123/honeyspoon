// Draws docs/how-it-works.gif. Run: node docs/how-it-works.mjs  (needs Playwright, Chrome and ffmpeg)
import { createRequire } from 'node:module'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url)('playwright')
const here = new URL('.', import.meta.url).pathname
const W = 900, H = 1420, FRAMES = 48
const C = { blue: ['#e9eefb', '#4c6fb3'], purple: ['#efe9f8', '#76549f'], green: ['#e3f2ec', '#368172'], orange: ['#fdf0da', '#a9671c'], red: ['#fbe9e4', '#b4533b'] }
let s = ''
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const text = (x, y, t, size, o = {}) => s += `<text x="${x}" y="${y}" font-size="${size}" font-weight="${o.w || 400}" fill="${o.c || '#3d4a52'}" text-anchor="${o.a || 'start'}" ${o.mono ? 'font-family="Menlo, monospace"' : ''} letter-spacing="${o.ls || 0}">${esc(t)}</text>`
const card = (x, y, w, h, col, title, lines) => { const [bg, edge] = C[col]; s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${bg}" stroke="${edge}" stroke-width="2"/><rect x="${x + 13}" y="${y + 15}" width="6" height="${h - 30}" rx="3" fill="${edge}"/>`; text(x + 32, y + 35, title, 21, { w: 700, c: '#17232b' }); lines.forEach((l, i) => text(x + 32, y + 61 + i * 21, l, 15.5)) }
const paths = []
let labels = ''
const arrow = (pts, label, lx, ly, bg = '#fffefa') => { paths.push(pts); s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#667278" stroke-width="2" marker-end="url(#tip)"/>`; if (label) { const keep = s, w = label.length * 7.4 + 12; s = ''; s += `<rect x="${lx - w / 2}" y="${ly - 14}" width="${w}" height="19" fill="${bg}"/>`; text(lx, ly, label, 14, { w: 700, a: 'middle' }); labels += s; s = keep } }
const section = (y, n, t, where) => { s += `<line x1="45" y1="${y - 26}" x2="${W - 45}" y2="${y - 26}" stroke="#cdd4d8" stroke-width="2"/>`; text(45, y, `${n}  ${t}`, 17, { w: 800, c: '#17232b', ls: 1.5 }); text(W - 45, y, where, 15, { a: 'end' }) }

const box = (y, h, name, where) => { s += `<rect x="30" y="${y}" width="840" height="${h}" rx="20" fill="#f6f6f0" stroke="#98a3a8" stroke-width="2" stroke-dasharray="7 6"/>`; text(50, y + 29, name, 16, { w: 800, c: '#17232b', ls: 1.5 }); text(850, y + 29, where, 15, { a: 'end' }) }
text(45, 52, 'HONEYSPOON', 20, { w: 700, c: '#17232b' })
text(45, 110, 'This island is a 1.2 MB text file', 48, { w: 800, c: '#17232b' })
text(45, 148, 'An AI wrote it overnight: 991 building orders in 19 shifts. It never touched the page or its code.', 17)
text(45, 172, '1.2 MB is the building log. Opening the web page downloads 1.3 MB in all, measured in Chrome.', 15, { c: '#6b777e' })

box(200, 186, 'LOCKED ROOM', 'Docker, no internet, no API key')
card(50, 246, 420, 120, 'purple', 'Hermes agent', ['Writes Python that writes JSON.', 'Up to 75 steps a shift, then it starts fresh.'])
card(620, 246, 230, 120, 'green', 'NOTES.md', ['What stands where,', 'and what comes next.'])
box(480, 186, 'FOREMAN', 'Node, the only way out')
card(50, 526, 420, 120, 'purple', 'Checks every order', ['10 kinds: ground, sprite, place, sound...', 'Good ones queue up and get built one by one.'])
card(560, 526, 290, 120, 'orange', 'Guards the key', ['Adds it to each model call.', 'Stops at the token limit.'])
card(50, 752, 420, 98, 'green', 'log.jsonl', ['One line per order. Play it back and', 'the whole island builds itself again.'])
card(560, 752, 290, 98, 'orange', 'DeepSeek V4.1 Flash', ['645 calls, 38.7M tokens,', 'about 90% from cache.'])
box(934, 186, 'YOUR BROWSER', 'no game engine, no framework')
card(50, 980, 370, 120, 'blue', 'Checks for news', ['Every 3 seconds, with an HTTP', 'Range request.'])
card(500, 980, 350, 120, 'blue', 'Draws it on a canvas', ['Shapes become pixel art, with', 'scaffolding, dust and sound.'])

arrow([[470, 274], [620, 274]], 'writes', 545, 279, '#f6f6f0')
arrow([[620, 304], [470, 304]], 'reads', 545, 309, '#f6f6f0')
arrow([[200, 366], [200, 526]], 'JSON orders', 200, 438)
arrow([[370, 526], [370, 366]], 'refused, and why', 370, 438)
arrow([[560, 600], [515, 600], [515, 352], [470, 352]], 'answer', 515, 438)
arrow([[470, 332], [610, 332], [610, 526]], 'prompt', 610, 438)
arrow([[260, 646], [260, 752]], '1 new line', 260, 712)
arrow([[650, 646], [650, 752]], 'prompt + key', 650, 712)
arrow([[790, 752], [790, 646]], 'answer', 790, 712)
arrow([[235, 850], [235, 980]], 'only the new lines', 235, 897)
arrow([[420, 1040], [500, 1040]])

s += `<rect x="30" y="1146" width="590" height="196" rx="14" fill="#17303f"/>`
text(54, 1178, 'ONE REAL ORDER, SHORTENED', 14, { w: 800, c: '#f0c25a', ls: 1.5 });
['{"do":"place", "id":"sun-bed",', ' "sprite":"sun-bed2",', ' "x":1004, "y":1376, "fx":["embers"],', ' "why":"The sun, fast asleep', '        in the cove."}'].forEach((l, i) => s += `<text xml:space="preserve" x="54" y="${1211 + i * 27}" font-size="18.5" font-family="Menlo, monospace" fill="#e8f0ee">${esc(l)}</text>`)
arrow([[620, 1244], [674, 1244]])
s += `<clipPath id="r"><rect x="674" y="1146" width="196" height="196" rx="14"/></clipPath><image href="data:image/png;base64,${readFileSync(here + 'sun.png').toString('base64')}" x="618" y="1146" width="313.6" height="196" clip-path="url(#r)" style="image-rendering:pixelated"/>`
text(45, 1390, 'Grow your own, or watch this one', 17, { w: 700, c: '#17232b' })
text(W - 45, 1390, 'github.com/ArkMaster123/honeyspoon', 17, { a: 'end' })

const html = `<body style="margin:0;background:#fffefa"><svg width="${W}" height="${H}" font-family="Helvetica Neue, Helvetica, Arial" style="display:block"><defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#667278"/></marker></defs>${s}<g id="dots"></g>${labels}</svg><script>
const P = ${JSON.stringify(paths)}
window.at = t => { document.getElementById('dots').innerHTML = P.map(p => { const L = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])), total = L.reduce((a, b) => a + b), n = Math.max(1, Math.round(total / 240))
  return Array.from({ length: n }, (_, k) => { let d = ((t + k) / n) * total, i = 0; while (d > L[i] && i < L.length - 1) d -= L[i++]; const f = d / L[i], x = p[i][0] + (p[i+1][0] - p[i][0]) * f, y = p[i][1] + (p[i+1][1] - p[i][1]) * f; return '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="#e23d2e" stroke="#fff" stroke-width="1.5"/>' }).join('') }).join('') }
at(.35)</script>`
const tmp = mkdtempSync(tmpdir() + '/gif-'), b = await chromium.launch({ channel: 'chromium' }), p = await b.newPage({ viewport: { width: W, height: H } })
writeFileSync(tmp + '/d.html', html); await p.goto('file://' + tmp + '/d.html')
await p.screenshot({ path: here + 'how-it-works.png' })
for (let i = 0; i < FRAMES; i++) { await p.evaluate(t => at(t), i / FRAMES); await p.screenshot({ path: `${tmp}/f${String(i).padStart(3, '0')}.png` }) }
await b.close()
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '16', '-i', tmp + '/f%03d.png', '-vf', 'split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none', '-loop', '0', here + 'how-it-works.gif'])
rmSync(tmp, { recursive: true })
