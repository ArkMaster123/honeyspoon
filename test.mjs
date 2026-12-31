// Quick check of the rules: node test.mjs
import assert from "node:assert"; import { readFileSync } from "node:fs"; import * as I from "./page/island.js";
const kit = Object.fromEntries(Object.entries(JSON.parse(readFileSync(new URL("./page/kit.json", import.meta.url)))).map(([k, v]) => [k, [v.w, v.h]])), s = I.fresh();
const go = o => I.apply(s, I.check(s, o, kit)), no = o => assert.throws(() => I.check(s, o, kit));
go({ do: "ground", ground: "sand", oval: [1500, 1100, 400, 300] }); assert(I.isLand(s, 1500, 1100) && !I.isLand(s, 100, 100));
go({ do: "sprite", id: "a-b", w: 20, h: 20, draw: [{ oval: [10, 10, 6, 6], c: "#fa0" }], frames: [[{ rect: [0, 0, 5, 5], c: "#112233" }], [{ poly: [[0, 0], [9, 0], [9, 9]], c: "#112233" }]] });
go({ do: "place", id: "x1", sprite: "a-b", x: 1500, y: 1100, fx: ["smoke"] }); no({ do: "place", id: "x1", sprite: "a-b", x: 1, y: 1 }); no({ do: "place", id: "x2", sprite: "zzz", x: 1, y: 1 }); no({ do: "place", id: "x3", sprite: "a-b", x: 9999, y: 1 });
no({ do: "diary", text: "see https://x.y" }); no({ do: "sprite", id: "q-q", w: 20, h: 20, draw: [{ rect: [50, 50, 5, 5], c: "#fff" }] }); go({ do: "sound", id: "t1", sound: "tune", x: 5, y: 5, notes: "C4 - E4" }); go({ do: "sound", id: "t2", sound: "tune", x: 5, y: 5, notes: ["C4 . E4 G4 -", "C3 . . - ."] }); assert.equal(s.sounds.get("t2").notes.length, 2); go({ do: "change", id: "x1", up: 40 }); assert.equal(s.things.get("x1").up, 40); go({ do: "remove", id: "x1" }); console.log("rules fine");
