#!/bin/sh
# One short, plain report. Changes nothing.
cd "$(dirname "$0")" || exit 1
docker compose ps --format '{{.Service}}: {{.Status}}'
docker compose exec -T foreman node -e '
const fs=require("fs"),r=f=>{try{return fs.readFileSync(f,"utf8")}catch{return ""}},s=JSON.parse(r("/data/log/status.json")||"{}"),m=JSON.parse(r("/data/keep/state.json")||"{}").mem||{},l=r("/data/log/log.jsonl").split("\n").filter(Boolean).map(JSON.parse),h=new Set();
for(const e of l){if(e.o.do==="place")h.add(e.o.id);if(e.o.do==="remove")h.delete(e.o.id)}
const d=k=>l.filter(e=>e.o.do===k);
console.log(`name: ${d("name").pop()?.o.name||"none yet"}\nthings: ${h.size}\nown pictures: ${new Set(d("sprite").map(e=>e.o.id)).size}\nwaiting to be built: ${s.queue??0}\nshift: ${m.shift||0}\nmodel calls: ${m.calls||0}\ntokens: ${((m.tokens||0)/1e6).toFixed(2)} million\nstate: ${s.over?"finished ("+s.over+")":"working"}\nlast diary line: ${d("diary").pop()?.o.text||"none yet"}`)'
