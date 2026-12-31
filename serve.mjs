// Shows the island. On its own it plays back Honeyspoon, no key and no Docker needed:  node serve.mjs
import http from "node:http"; import { readFile, stat } from "node:fs/promises"; import { extname, join } from "node:path"; import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)), TYPE = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jsonl": "text/plain" };
const DATA = ["log.jsonl", "status.json", "meter.jsonl"];
export function serve(data, port) {
  return http.createServer(async (q, r) => {
    try {
      const p = decodeURIComponent(new URL(q.url, "http://x").pathname).slice(1) || "index.html", isData = p.startsWith("data/");
      if (p.includes("..") || isData && !DATA.includes(p.slice(5))) throw Error("no");
      const f = isData ? join(data, p.slice(5)) : join(here, "page", p); if (!(await stat(f)).isFile()) throw Error("no");
      const b = await readFile(f), from = +(q.headers.range?.match(/^bytes=(\d+)-$/)?.[1] ?? -1), head = { "content-type": (TYPE[extname(f)] || "application/octet-stream") + "; charset=utf-8", "cache-control": "no-store" };
      if (from >= b.length) { r.writeHead(416, { "content-range": `bytes */${b.length}` }); return r.end(); } // nothing new yet
      if (from >= 0) { r.writeHead(206, { ...head, "content-range": `bytes ${from}-${b.length - 1}/${b.length}` }); return r.end(b.subarray(from)); }
      r.writeHead(200, head); r.end(b);
    } catch { r.writeHead(404); r.end("not here"); }
  }).listen(port, () => console.log(`The island is at http://localhost:${port}`));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) serve(join(here, process.argv[2] || "honeyspoon"), +(process.env.PAGE_PORT || 8090));
