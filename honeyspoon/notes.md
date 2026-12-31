# HONEYSPOON — the island that bakes the golden hour

## The idea (whole place)
The sky here is golden because it is never quite finished baking. At the heart of the
island stands the SUN OVEN: a great copper oven whose crown is a giant sunflower dial
(fork for the minute hand, spoon for the hour hand), stopped at four o'clock forever.
Around it grew a small town of bakers, millers, growers and boatfolk who keep the
last light of day warm.

- North: the Dial Steps lookout, pine woods on the flanks, forest.
- Centre: Sun Oven on a waffle-paved plaza, the Great Whisk on the plaza, baker Noor.
- East: the Sugarmill (windmill) and a field of giant vegetables, scarecrow, miller Mara.
- West: Bakehouse cottage, orchard of apple/cherry/pear trees in a meadow, gardener Tomas.
- South: the harbour: wooden deck, lemonade fountain, fish shop, boathouse, the Kettle
  Light on the west point, pier, ferry, floating cafe-boat, rowboats, fisher Ife.
- SW: LITTLE CRUMB, a tiny sand islet with a bell, reached by a stone causeway.
- Everywhere: the Honey Whale (own sprite, loops the island through the sea), smoke
  from the oven, embers in the air, bunting, lamps, tall sunflowers along the mill lane,
  music on the plaza and the quay.
- ONE welcome gate over the pier road reads HONEYSPOON in pixel letters.

## Coordinates (x right, y down; world 3000x2200, centre 1500,1100)
Island: sand oval [1500,1090,560,400]; grass oval [1500,1085,535,372] rough .35
- forest NW [1230,845,110,70]; forest NE [1755,865,120,80]
- meadow east (farm) [1855,1185,130,80]; meadow west (orchard) [1195,1215,110,75]
- plaza "waffle" rect [1320,950,360,110]
- wood harbour deck x1406..1582, y1284..1444 + pier tongue 1466..1534 x 1444..1484
- BOARDWALK (wood rect) [1214,1434,198,26] joins Kettle Light to the deck (y1434..1460)
Paths (all width 28 unless noted):
  spine [[1500,1055],[1500,1160],[1500,1285]] w34
  east  [[1680,1008],[1720,1012],[1790,1056],[1848,1072]] w26
  west  [[1320,1012],[1280,1032],[1240,1082],[1215,1130],[1232,1195],[1195,1255]] w24
  north [[1318,1012],[1296,960],[1304,905],[1338,888]] w22
  MILL LANE     [[1586,1300],[1614,1314],[1640,1322],[1662,1300],[1676,1254],[1688,1200],[1696,1140],[1708,1082],[1720,1020]] w22  (harbour -> east path)
  ORCHARD LANE  [[1195,1255],[1216,1298],[1244,1342],[1266,1384],[1300,1408],[1340,1420],[1368,1426]] w22  (west path -> quay/boathouse)
  KETTLE SPUR   [[1266,1384],[1244,1408],[1224,1420]] w16
  BAKEHOUSE SPUR[[1232,1072],[1200,1062],[1174,1062]] w20

Landmarks: SUN OVEN (1500,1030); GREAT WHISK (1362,1052); BAKEHOUSE (1150,1052);
KETTLE LIGHT (1220,1424); HONEYSPOON GATE (1500,1400); G MILL (1852,1078);
FOUNTAIN (1448,1300); BOATHOUSE (1372,1428); FISH SHOP (1656,1344);
market stalls (1425,1118) (1576,1118); bunting (1500,1158) up 68;
giant carrot (1752,1178), giant pumpkin (1872,1188), scarecrow (1935,1135);
orchard apple (1105,1172), cherry (1152,1208), pear (1090,1246); hives (1128,1290)(1150,1282);
forest trees (1180,868) (1272,872) (1705,850) (1812,858).

SHIFT 2 ADDITIONS (the Harbour Front + Little Crumb):
- quay-lamp sprite (24x72) at (1600,1272)(1330,1436)(1692,1248)(1722,1090)
- tall-sunflower sprite (46x90) along mill lane: (1624,1286)(1656,1274)(1652,1226)
  (1672,1168)(1684,1108)(1692,1052), sway
- herring-bunting (1640,1310) up 64; waypost signpost (1634,1256)
- fish shop front: crates (1610,1376)(1628,1380), barrel (1600,1360), fish slab gd-table
  (1648,1402), mackerel (1634,1384), squid (1660,1386), cat Sardine (1724,1336) x2
- pier: bollards (1454,1446)(1546,1446) x2, gulls (1538,1434)(1398,1470) x2,
  buoy (1332,1490) bob, red skiff (1440,1500) bob, quay crab (1276,1452), kettle-bench
  stone-bench (1266,1442), gate posies (1436,1422)(1564,1422) x2, thrift (1246,1438)
  (1286,1446)(1312,1450)(1356,1450)
- people: IDRIS keeper (1240,1404) roam 24; WREN fiddler (1352,1448) sway+notes;
  BISCUIT dog (1610,1336) roam 70. (plus noor 1524,1048 tomas 1200,1135 ife 1560,1318
  zuri 1378,882 mara 1888,1104, duck 1512,1420)
- LITTLE CRUMB: sand oval [948,1560,88,54], grass [948,1558,72,42];
  stone causeway [[1214,1452],[1180,1488],[1146,1522],[1106,1544],[1064,1554],[1024,1558]] w14
  bell gd-bell-0 (948,1546) x2 sway "The Crumb Bell"; stone-bench (922,1580);
  gull (994,1548) x2; pine-1 (892,1544); thrift (1000,1586); posy (900,1582); bush (972,1594)
- whale route now bends wide SW past Little Crumb:
  [[1500,1610],[1994,1487],[2199,1090],[1994,693],[1500,570],[1006,693],[800,1090],
   [782,1430],[840,1720],[1200,1720],[1500,1620]]
- sound: quay-reel (tune) at (1352,1448) reach 380 beat 108, notes ONLY C4 F#3 Bb4 - .
- ferry route (1420,1524)(1540,1556)(1760,1556)(1950,1500)(2040,1430)
- cafe boat (1740,1524) bob; green rowboat (1612,1472)

SHIFT 3 — THE SUNBURST COURT (rebuilt the oldest corner: the plaza)
- materials: sun-gold (#edb94f/dots), sun-amber (#c8862f/plain)
- ground: sun-gold oval [1500,1030,188,74]; 6 sun-amber wedges (every other 30deg ray)
  from centre (1500,1030), boundary ellipse rx184 ry71; stone kerb ring path rx206 ry85 w9
  (56 segments). Burst reaches y 956..1104, x 1312..1688 -> spills a little south as apron.
- court-pennant-w / -e : sun-pennant (own sprite 44x112, 4 frames) at (1462,1076) and
  (1538,1076) flip, flanking the spine mouth; splayed outward (flag flies away from spine)
- court-lamp-ne (1650,960), court-lamp-sw (1300,1064), court-lamp-se (1700,1064): quay-lamp.
  (fourth corner = old plaza-lamp 1350,966)
- court-bench-w (1366,1108) / court-bench-e (1634,1108): stone-bench scale 1.5
- court-sun-w (1310,1096) / court-sun-e (1690,1096) / court-sun-ne (1618,970): tall-sunflower
- court-sun-w-2 (1332,1118) flowers-posy-1 x2; court-sun-e-2 (1670,1118) flowers-posy-3 x2
- court-kitten pet-kitten (1612,1096) roam 34 "Crumb the Court Kitten"
- court-snail gd-snail (1440,1110) on the kerb "The Slow Guest"; court-moth-0..3 scale 2 bob
  at (1350,902)(1652,898)(1300,1002)(1702,1002)
- court-flour-stall flour-sacks (1374,1136); court-flour-bakehouse flour-sacks (1182,1084) flip
- LITTLE CRUMB: crumb-crab fish-crab (930,1604) x2.5 shake; crumb-pennant (own 28x64, 2 fr)
  at (1026,1570); crumb-snail gd-snail (986,1580)
- diary sent (378 chars). sun-oven says line changed to "four o'clock" via change order.

SHIFT 4 — THE SUGAR GARDEN (east farm, hung below the giant vegetables)
- files: /work/s4/sp.py + sp2.py (sprites), /work/s4/mk.py -> o_main.json (50 orders, all taken)
- OWN PICTURES added: cane-organ 80x104 (8 hollow stalks, rack, carved beet, red ribbon),
  garden-arch 86x122 (ID garden-arch2 is the clean one; old "garden-arch" is the blobby first
  try — don't use), beet-barrow 68x46 (wheelbarrow of beets, name plate).
- material garden-bed. ground: garden meadow oval [1820,1292,106,50] (butts into farm meadow);
  LANE w14 [[1876,1082],[1900,1092],[1920,1110],[1938,1134],[1950,1162],[1950,1190],
  [1940,1212],[1924,1234],[1904,1250],[1888,1266]] mill foot -> garden's NE lip;
  HOE ROW w14 [[1884,1272],[1858,1282],[1834,1290],[1814,1294]];
  stone pad oval [1770,1320,40,12].
- moved via change: giant carrot -> (1736,1178), giant pumpkin -> (1850,1188),
  scarecrow -> (2016,1140) (now the sea-corner post over the field).
- garden-arch (1938,1210) "The Sugar Garden Arch" stands over the lane at the garden lip;
  cane-organ (1770,1324) "The Cane Organ" on the pad at the garden's foot, fx notes;
  beet-barrow (1700,1250) "The Beet Barrow"; garden-waypost signpost (1876,1106);
  garden-lamp quay-lamp (1934,1296) "The Bed Lantern"; listening-bench stone-bench (1832,1336);
  sugar-skep gd-hive x2 (1882,1288) "The Sugar Bee Skep".
- beds: bed-n1 [1816,1250,52,13] 3 gd-cabbage-young at y1262; bed-s1 [1804,1306,46,14]
  3 gd-peas-young y1318; bed-s2 [1858,1304,44,14] 3 gd-onion-young y1316.
  tools: gd-spade (1864,1256), gd-can (1796,1318), gd-basket-0 (1894,1298).
- life: gd-hog-0 (1848,1330) roam 26 "Bramble of the Beds"; gd-crow-0 (1806,1304) bob
  "The Pea Thief" + gd-crow-2 (1868,1298); gd-mole-0 (1800,1286) + gd-hole (1806,1290);
  croc-bale x2 at (1724,1296)(1698,1312); tall-sunflower sway at (1712,1322)(1826,1336)
  (1714,1246); posies x2 at (1742,1252)(1908,1254)(1904,1332); tufts (1802,1272)(1888,1300);
  3 gd-sun-stem-1 behind bed-n1 at (1822,1246)(1836,1246)(1850,1246).
- SOUND: sugarmill-round (tune at 1770,1320) reach 440, beat 104, triangle, 3 voices 8 bars
  in C: v1 melody, v2 same tune a 3rd below (harmony), v3 bass C3/G2 etc. circular = the round.
- diary sent (367 chars).

## Shift 5 — Dial Hill (north, on top of the north-path head)
- THE GREAT BLOOM: sprite dial-bloom 160x191, 4 animated frames (brass hands sweep), placed
  (1500,838), fx glow + embers at [0,-130], "The Great Bloom of Dial Hill". Giant sunflower that
  is also a clock: 3 rings of gold petals, dark-quoided seed spiral with a cream dial, 12 ticks,
  two brass hands standing at FOUR O'CLOCK, a big leaf each side, dark green trunk with a lit
  arched door, round window, 3 step stones, grass at its foot. Spans x1420..1580, y647..838;
  head centre ~ (1500,708) r=60, so it clears the pines from the plaza and the quay.
- HOUR RING IS TWO SPRITES so the near rim draws in front of the trunk and the far rim behind
  (sprites sort by foot y): hour-ring-back 190x35 (upper half, ellipse centre line = bottom edge)
  placed (1500,837.5, tucked to y=836 by change because y is stored as an integer) just before the Bloom by y; hour-ring-front 190x32 (lower half, centre
  line at top, y=2) placed (1500,868), carries the name "The Hour Ring" + says. Ring geometry:
  rx88 ry27, band #c9b58a rim #8a7860, 12 brass ticks (big at 12/3/6/9 with studs), 4 amber
  quarter inlays, lit rim stones, specks, 2 cracks. The old one-piece hour-ring picture id still
  exists but its place was removed (unused).
- ground: material dial-stone (bricks, base c9b58a dark a4906a light e3d2a8); meadow oval
  [1500,840,132,56]; dial-stone path w28 [[1338,888],[1362,876],[1390,864],[1416,856],[1442,850]]
  (lengthens the north path head into the terrace); stone apron oval [1500,850,92,24].
- Zuri moved by change to (1466,888), renamed "Zuri, keeper of Dial Hill", 4 says lines.
- furniture: dial-waypost signpost (1316,920) "The Dial Steps"; hill-lamp-w quay-lamp (1390,858)
  "The West Hill Lantern"; hill-lamp-e (1610,862); long-view-bench stone-bench (1520,890) s1.4
  "The Long View Bench"; hill-spyglass brass-lookout 46x64 (1440,886) "Zuri's Brass Spyglass"
  (new sprite: brass tube on a wooden tripod); terrace-pennant-w sun-pennant (1418,874);
  terrace-pennant-e flip (1582,874).
- copse: hill-pine-w tree-1 (1382,806) s1.6; hill-pine-e tree-2 flip (1612,804) s1.6;
  hill-pine-far-e pine-2 (1634,832) s1.4; hill-pine-far-w wild-tree-1 flip (1362,840) s1.25;
  wild-bush-0 (1364,862) s1.3; wild-bush-1 flip (1630,874) s1.2; wild-fern-0 flip (1408,868);
  wild-fern-1 (1596,884); flowers-posy-0 s1.7 (1380,884); flowers-posy-3 s1.7 (1620,888);
  flowers-tuft-1 s1.3 (1352,866); flowers-tuft-2 s1.3 (1646,866); flowers-1 s1.2 (1452,902);
  flowers-2 flip s1.2 (1566,900); flowers-tuft-0 (1330,886); rock-1 s1.1 (1354,846);
  pebbles (1440,868).
- lookout-cairn: 3 rocks at (1624,904) up 0/10/20 (rock-1 s1.3 named "The Lookout's Cairn",
  rock-2 s1.05, rock-1 s0.75 flip).
- dial-bee 30x22 (new sprite: gold body, two pale wings) x5 looping round the Bloom, routes are
  ellipses round (1500,842): a rx84 ry26 up150 spd26 (named "The Dial Bees"); b rx98 ry30 up138
  spd30 reversed; c rx68 ry20 up162 spd34; d rx112 ry34 up118 spd20; e 4-point hover loop at
  (1440,800) up166 spd40.
- SOUND dial-hill-song (tune at 1500,838) reach 440, triangle, beat 76, 3 voices 8 bars, C;
  v1/v2 melody a third apart, v3 bass. 7 sounds now.
- files: /work/s5/sp.py -> o_sprites.json + o_bloom.json (dial-bloom alone);
  /work/s5/mk.py -> o_main.json (41 orders); /work/s5/rings.py -> o_ring.json (2 sprites) +
  o_ringplace.json (2 half-ring places; its "remove hour-ring" order was already spent once
  when the first ring attempt was refused). Diary built inside o_main (336 chars).

## Tallies at end of shift 5
~174 places, 21 own picture ids (15 before + dial-bloom, hour-ring, dial-bee, brass-lookout,
hour-ring-back, hour-ring-front; old hour-ring picture now unused), 7 sounds (waves, crackle,
machine, waltz, quay-reel, sugarmill-round, dial-hill-song), sky golden + air embers.

## HARD RULES LEARNED
- Tune notes: any letter C D E F G A B + octave 2..6 works (C3..C6 used OK), "-" rest, "." hold;
  bar = 6 tokens, bars separated by spaces, voices as list of bar-strings. (old "only C4/F#3/Bb4"
  note was wrong — sugarmill-round took a full tune.)
- "change" orders accept x and y to move an existing place (used to clear the garden site).
- Diary text max 400 letters — count it in python before building.
- "N orders taken, M waiting" is normal (M is the build queue). Spend at most ~60/shift.
- ground "path" takes max 60 points (57 ok for a ring: 56 segments + closing point).
- A sprite id can only be DRAWN ONCE: re-sending a sprite with an old id is "taken" but the
  picture does not change. Pick a new id (or accept the old drawing).
- ground of your own material: {"do":"ground","ground":"<material id>","oval"/"poly":...}.
- "poly" takes 2 to 60 points ONLY — sample smooth arcs with step 8-10 deg, not 5.
- Draw order is by the sprite's FOOT y (the bottom point), not by its middle: a flat ring wider
  than the thing standing in it must be split into a back half (placed 1px above the thing's y,
  ellipse centre on the sprite's bottom edge) and a front half (placed below, ellipse centre at
  the sprite's top). Two different sprite ids needed.
- A "remove" order {"do":"remove","id":"..."} deletes a placed thing; the picture id stays.
- Changing a person's name/says: {"do":"change","id":"zuri","x":...,"y":...,"name":...,"says":[...]}.

## Next shifts (ideas, not built)
- Dial Hill side paths: a little stair of flat stones round the east slope of Dial Hill down to
  the east shoulder; a bench on the west shoulder facing the quay; a second cairn lower down
- night side of the Bloom: a "seed packet" stall at the foot of the steps? a wheelbarrow of
  sunflower seeds; a snail on the hour ring (tiny, named); two doves perched on the spyglass
- east farm/Sugarmill: giant corn + cabbage rows still missing; bean poles; a cold-frame;
  bake-tray of beets sold at the gate; second scarecrow; lantern at mill door
- orchard: plum tree, more bee skeps, fruit crates, washing line behind the bakehouse
- Little Crumb: rope ring bollard, tidepool with starfish, lantern on the bell post
- a little boat-life: moored dinghy at the boardwalk, crab pots stacked on the quay
- Sugar Garden polish: second row of gd-sun-stem along the garden's east lip; watering can by
  bed-n1; a "PICK YOUR OWN" slate by the barrow; more bees
- sky/air: a very long string of bunting from the Bloom's top to the Sun Oven (if paths allow)

## Shift 6 — THE CLOUD LOFT (sky above Dial Hill)  [built, island build: 37 orders taken]
Everything is around (1500,838) screen-y 422..538 — the sky band directly over the Great Bloom.
MY NEW PICTURES (all stand, 0 refusals left):
  cloud-loft 190x116 (platform, lit floor at local y=46), cloud-wisp 128x62, cloud-whisk-mill 74x100 (4 frames, 22.5deg steps, 4 whisk sails),
  cloud-oven 64x62 (2 frames, flicker), cloud-table 64x36, cloud-ladder 26x178, cloud-kite 48x92 (4 frames, tail sway),
  cloud-sheep 56x38 (4 frames, legs), cloud-lantern 28x46 (2 frames, flame), kite-post 20x58
LAYOUT (key numbers, reuse them):
- cloud-loft at (1500,838) up=300 -> screen box x 1405..1595, y 422..538; FLOOR line = screen y 468.
- things standing on the loft: y=850 with up=382 (feet at 468). Table at (1508,854) up=386.
  loft-pennant = kit sun-pennant at (1424,848) up=380 sway.
- loft-ladder (1500,842) up=190 -> hangs 474..652, top over the cloud lip, foot just above the Bloom petals (top 647). Drawn in front (y>838).
- LOFT ON TOP: loft-mill (1462,850,382), loft-table (1508,854,386), loft-oven (1560,850,382, fx smoke+embers fxAt 0,-54), loft-gull-w (1404,850,382,s2), loft-gull-e (1590,850,382,s2,flip).
- wisps (drift): wisp-w (1344,858,up322,s1.1); wisp-e (1660,860,up306,s1.0,flip); wisp-sw (1390,848,356,.62); wisp-se (1608,848,362,.55,flip);
  wisp-low-e (1716,906,up150,s.8) "The Cloud that Lost Its Way" (named); wisp-low-w (1292,930,up170,.7,flip). Low wisps sit at screen ~756, eye level east/west of the hill.
- kites (cloud-kite, motion hover): kite-sun (1338,828,up452,s1.2,sp18) named; kite-amber (1672,822,up490,s1.05,flip,sp22) named;
  kite-cream (1588,832,up418,s.8,flip,sp26) named; kite-tiny (1286,870,up500,s.62,sp30) named.
- Sky Flock (cloud-sheep): flock-nimbus (1500,790,up470,s1.4,sp11) route [[1240,840],[1380,812],[1500,800],[1620,812],[1760,840]] named;
  flock-fleece (1500,816,up520,s1.15,sp9) route [[1760,848],[1640,824],[1520,818],[1400,824],[1240,848]] named;
  flock-tuft (1500,800,up378,s.85,sp14,loop) route [[1420,806],[1462,796],[1500,792],[1540,796],[1582,806],[1540,812],[1500,808],[1456,812]] named
  -> the lamb walks ON the loft's back rim (y<838 so the rim hides its feet).
- Loft Lanterns (cloud-lantern, loop routes rising from the court, tuck under the cloud then come back):
  lantern-1 (1500,1040,up250,sp7, fx glow) named "The Loft Lanterns", route [[1452,1016],[1444,940],[1462,870],[1486,808],[1500,786],[1520,808],[1544,870],[1566,940],[1560,1016],[1504,1040]];
  lantern-2 (1500,1016,up292,sp9) route [[1494,1014],[1482,942],[1494,874],[1512,806],[1526,772],[1540,806],[1548,874],[1532,942],[1522,1014],[1508,1022]];
  lantern-3 (1508,1032,up330,s.78,sp6) route [[1506,1030],[1514,956],[1506,890],[1518,832],[1530,798],[1540,832],[1534,890],[1526,956],[1518,1030],[1512,1040]].
  With up 250 the top of a climb = screen y 786-250 = 536, exactly under the cloud's hem (538) -> they vanish behind it.
- kite-post (1594,902) on the grass shoulder between the bench (1520,890) and the cairn (1624,904).
SOUND 8: loft-lullaby, tune, at (1500,838), reach 470, loud .34, wave triangle, beat 76 — SAME key/beat/chord bass as dial-hill-song
  (bass C|G|Am|G|Am|F|C/G|C) so the two tunes ring together. notes lines = [v1 melody high C5..C6, v2 lower thirds, v3 bass].
CHANGE: zuri says rewritten (4 lines, she looks up at the Loft first).
DIARY (shift 6) written: the Cloud Loft, whisk mill, sky oven, tea table, lanterns, 3 cloud sheep, Zuri looks up.

## Next shifts (ideas, not built)
- Sky Loft second pass: a rope bunting from the Loft down to the Bloom's top? (string of little flags along the ladder);
  a tiny "cloud-cat" asleep on the loft's warm floor; a hanging brass loft-bell under the east lip (would need own sprite w/ rope);
  more sheep (a 5th: a grey one "Drizzle"); a cloud whale-like shape far west (reuse honey-whale? no - own whale-cloud);
  kite-tail streamers tied to the kite-post; a small "wind-sock" (spoon-shaped) on the loft's west edge.
- a second tune up top is fine only if in C and beat 76 (keeps harmony with loft-lullaby + dial-hill-song).
- Dial Hill side paths: flat-stone stair on the east slope, bench on the west shoulder, second cairn lower down.
- night side of the Bloom: seed-packet stall / wheelbarrow of sunflower seeds; snail on the hour ring; two doves on the spyglass.
- east farm/Sugarmill: giant corn + cabbage rows, bean poles, cold-frame, "PICK YOUR OWN" slate by the beet barrow, 2nd scarecrow.
- orchard: plum tree, more skeps, fruit crates, washing line behind bakehouse. Little Crumb: tidepool with starfish, lantern on the bell post.
- boat-life: moored dinghy at the boardwalk, crab pots on the quay.


## SHIFT 7 — PLUMFALL COURT (the jam yard west of the bakehouse)
Where: west headland, x 920..1150, y 1065..1195; court centre ~ (1038,1130). Lane comes off BAKEHOUSE SPUR
(its last point 1174,1062) west: [[1174,1062],[1150,1068],[1122,1078],[1098,1092],[1082,1106]] w18.
Ground: "meadow" oval (1038,1130,116,65) — bulges ~20px into the sea at the west and makes a little headland;
material "plum-brick" (#b56b47/#8a4a30/#d9956a tiles) oval (1032,1140,86,24); steps path w14
[[1052,1158],[1066,1176],[1080,1192],[1094,1210]] down into the orchard.
CHANGE: apple-tree moved to (1024,1228) to clear the table. Pear (1090,1246), cherry (1152,1208), hives untouched.
Own sprites built this shift (all static, draw only): great-pie 148x120, jam-copper 76x74, jam-table 108x48,
plumboard 46x68 (PLUM letters), plumboxes 46x42 (JAM stencil). WASTED ids: jam-sign, plum-crate, plumfall-sign,
plum-crates (drawn without letters), ziptest3 (test).
LESSON: pixel "rows" shapes are accepted by the validator but NOT drawn by the engine — draw letters as rects.
LESSON: a sprite id is drawn once; a re-sent id does not change the picture, so use a new id for a fixed sprite.
PIE: great-pie at (1010,1130), fx steam+embers at [0,-90]. Door is local x96 => world x~1032, base y~1128.
  says 4 lines. It is the place itself; nothing in front of the door.
PLACES (x,y):
  jam-copper 968,1160 (fx steam [0,-46]) | jam-table 1108,1136 | plum-board 1078,1100 | plum-crates 1062,1170
  jam-bench stone-bench 1030,1184 s1.4 "The Tasting Bench" | jam-lamp quay-lamp 1166,1158 | jam-can gd-can 1142,1152 s1.3
  plum-tree-old gd-tree-plum 966,1102 s1.25 | plum-tree-lane 1160,1126 s1.15 flip | plum-tree-south 1088,1308 s1.15
  plum-basket gd-basket-0 996,1178 s1.6; 6 gd-berry-plum flat at (1012,1154)(1024,1150)(1000,1140)(1072,1150)(1040,1146)(986,1164)
  flowers: posy-0 1002,1188 s1.8 | posy-2 1098,1192 s1.7 | tuft-1 972,1182 s1.4 | flowers-1 1122,1178 s1.3 | rose-3 946,1128 s1.3
  plum-thief wild-squirrel-2 1064,1190 s2 bob "Pip, the Plum Thief" (2 says)
  jam-bee-a/b/c dial-bee, routes = ellipses round (1010,1120) r72x26 up62 / r88x32 up46 / r22x9 up94 (c at 1010,1108, sp52)
SOUND 9: plum-jam-tune-2, tune, (1010,1132), reach 420, loud .36, triangle, beat 96, 3 voices, 48 tokens each (8-token bars, C major).
DIARY (shift 7) written (352 chars).
Order count: 35 in o_main.json (34 taken, sound refused once and re-sent as o_sound.json) + 5 sprites (o_sprites.json) + 2 fixed sprites.
Counts after shift 7: ~227 items listed; 35 own pictures (3 useful: plumboard/plumboxes + the 3 sprite ids), 9 sounds.

## Shift 8 — The Amber Engine (north-east headland, above the Sugarmill)
SITE: headland at x~1855..2040, y~855..1100 (grass runs to x~2030 at y 1030-1080; sand north of y~990 and east; sea beyond).
GROUND: material `works-paving` (#b3a284/#84765f/#d9c995, tiles); terrace oval [1948,1030,80,30] paving; lane path
  [[1868,1072],[1884,1062],[1902,1056],[1920,1054]] w16 (runs from the mill lane up into the terrace edge).
SPRITES (8, o_sprites.json): amber-engine 190x188 (static, 230 shapes): funnel+sky spout, pipe w/ collars, valve wheel,
  brass gauge stuck at 4 o'clock, honey vat w/ glass + brass cap, copper boiler w/ fire door (glow), A-frame, plinth;
  amber-wheel 64x64 (8 fr, 45deg stub spokes), amber-beam 140x126 (8 fr, walking beam pivot at 70,20 with rocker arc),
  amber-gauge 42x48 (4 fr, needle stuck at 4), amber-governor 46x56 (8 fr spinning flyballs), amber-carousel 66x40 (8 fr,
  4 honey jars turning); also own honey-jar 16x24 and jar-crate 46x38.
PLACED (o_places.json, 25):
  amber-engine 1952,1046 "The Amber Engine" (5 says, fx embers+smoke at -16,-186); amber-wheel 2003,1020; amber-beam 2003,1021;
  amber-gauge 1919,973; amber-governor 1889,954; amber-carousel 1977,1056;
  works-waypost signpost 1870,1074; works-lantern quay-lamp 1896,1064; sea-lantern quay-lamp 2026,1066;
  works-pennant sun-pennant 1860,1014; watch-bench stone-bench 1988,1068 s1.2; dev-machinist person-dev 1916,1066
  "Dev, keeper of the Amber Engine" (roam); works-crate-1 jar-crate 1882,1088; works-crate-2 jar-crate 2010,1076;
  works-jar-1 honey-jar 1878,1066; works-jar-2 honey-jar 2016,1088; works-jar-3 honey-jar 1890,1080;
  dev-oilcan gd-can 1944,1070; updraught-gull gull 1940,880 s2 route loop; flowers a/b/c/d + rock a/b.
SOUNDS: works-rumble (machine, 1950,1034, reach 330, loud .34); works-tick-tock (tune, 1950,1034, reach 420, loud .36,
  triangle, beat 96, 3 voices x 48 tokens, C major with rests; "C5 . E5 G5 . E5 | A5 . G5 E5 C5 - | F5 . A5 C6 . A5 | B5 A5 G5 D5 . - |
  G5 . B5 D6 . B5 | E5 . G5 C6 . G5 | A5 G5 E5 D5 C5 - | E5 D5 C5 . . .").
DIARY (shift 8) written (accepted, waiting for crew).
Refused and fixed: gd-signpost -> signpost; line widths 0.7/0.9 raised to 1.0; amber-beam draw list had 0 shapes (added 1).

## Next shifts (still open)
- amber engine dressing: brass plaque "Honey in. Sky out.", honey churn + buckets by the boiler, ladder up the vat,
  stack of firewood under the boiler door, a second carousel of lids, Dev's lunch tin on the watch bench.
- above the engine: the headland sand could take a wind-vane or a milestone post (still open).
- orchard: a second jam flavour — damson row behind the pie (2 more gd-tree-plum), fruit crates by the pear, washing line behind bakehouse.
- boat-life: moored dinghy at the boardwalk, crab pots on the quay; Cloud Loft small additions (rope bunting on the ladder,
  sleeping cloud-cat, cloud whale west, wind-sock, 5th grey sheep).
- dial hill east stair, seed-packet stall, snail on the hour ring, doves on the spyglass (all still open).

## Shift 9 — The Sun's Bed (south-west cove, below the orchard)
SITE: cove at x~860..1160, y~1305..1465 (SW shore, where the orchard's sand comes down to the sea; the orchard meadow ends y~1290).
GROUND (o_ground.json, 8 orders): materials `sun-sand` (#efc66f/#d6a44e/#ffe6a6, dots) and `night-quilt` (#46527f/#333c60/#e5c26f, stars).
  sand oval [1006,1392,150,84] r.5; sun-sand [1006,1388,128,72] r.5; sun-sand neck [1068,1348,64,36]; sun-sand apron [1006,1440,100,26];
  path (dune stair) [[1096,1212],[1108,1234],[1118,1258],[1122,1282],[1114,1308],[1100,1330],[1082,1348],[1064,1360]] w16;
  night-quilt oval [1004,1374,84,23] r.3. Plus later sun-sand [1112,1410,46,32] to widen the east rim (o_fix.json).
SPRITES 10 (o_sprites.json ids, all 152/84 tall, scale 1): sun-bed 190x152 (sleeping sun: ruff of 21 rays, nightcap w/ star tassel,
  quilt of cloud to the chin, night-blue folded corner, embroidered star, patch, freckles, rosy cheeks; fx embers),
  dream-arch 180x152 (driftwood posts, sagging rope of beads, 3 stars + crescent hanging, tiny sun charm),
  star-lamp 28x78 (crooked post + star lantern), bedside-table 56x48 (lamp/cup/book), morning-clock 38x48 (stopped at 4),
  reader-wick 60x84 (hooded reader with lantern + big book), hush-board 56x52 ("SHH"), sleep-slippers 36x20, doze-z 28x28, sun-supper 38x24.
REDRAWN for quality (sp2/mk2.py -> o_sprites2.json, new ids so old ones are unused): sun-bed2 (rays shortened, top no longer
  clipped), dream-arch2 (posts 7-9px wide not 3-4), wick-reads (hood raised, face now visible), night-table (book shifted 3px in).
PLACED (o_places.json 29 + o_dress.json 3 = 32):
  sun-bed sun-bed2 1004,1376 "The Sun's Bed" fx embers (6,6,-140); dream-arch-gate dream-arch2 1122,1288; hush-board 1146,1318;
  sun-bed-sign signpost 1142,1246 s2; wake-up-parasol parasol-1 878,1370;
  bedtime-lantern-west star-lamp 898,1410 fx glow (11,-37); bedtime-lantern-east star-lamp 1116,1418 flip, glow (-11,-37);
  sun-slippers 932,1414; wick wick-reads 1038,1438 "Wick, who reads the sun to sleep"; night-table 1108,1402 glow+steam (-8,-36);
  sun-supper 1080,1444; morning-clock 1122,1428 "The Four O'Clock Alarm";
  sleepy-z-1 doze-z 1062,1268 s1.5 loop route up to (1082,1220) sp7; sleepy-z-2 1078,1266 s1.5 sp6; nod-bat pet-bat 1160,1302 up44 bob;
  fallen-star-a tr-star 952,1394 s2 "A Fallen Star"; -b 1084,1420 s2; -c 1008,1456 s2;
  shell-a croc-shell-0 920,1396; shell-b croc-shell-1 1094,1450; shell-c tr-shell 972,1451 s2; pebbles-a pebbles 934,1436 (moved off water);
  rock-a rock-1 872,1420 s1.2; rock-b rock-2 1146,1396 s1.3; dune-tuft-a flowers-tuft-0 1050,1346; dune-tuft-b flowers-tuft-1 1094,1356;
  dune-posy flowers-posy-0 1154,1340; arch-posy flowers-posy-1 1158,1330; path-tuft flowers-tuft-0 1106,1300; leg-pebbles pebbles 1040,1298;
  moth-a/moth-b moth-0 s3, loops round the two lantern stars ((909,1373) and (1105,1381)), sp 9/10.
SOUNDS: sun-lullaby (tune, 1004,1402, reach 430, loud .32, triangle, beat 56, 3 voices x 48 tokens, C major; slow E-G-E / D-E-C...);
  bed-waves (waves, 1000,1460, reach 300, loud .24).
DIARY (shift 9) written (357 chars).  Build steps: o_sprites 10, o_sprites2 4, o_ground 8, o_places 29, o_fix 6, o_dress 3 = 60 orders.
Counts after shift 9: 283 places, 63 own pictures (49 + 14: 10 first + 4 redrawn), 13 sounds.
  (list file: /work/s9/list_now.txt; maps: map1/map2/map3.txt)
Notes for next time: `island picture ID` output is long; always redirect to a file and read_file it. `island status` does not exist
  (prints help). "waiting for the crew" just means queued; they build in a few seconds.

## Next shifts (still open)
- sun's bed extras: a folded blanket-basket, a small "do not disturb" stone, hot-water bottle, slippers' second pair, a night-light
  jar, a footstool for Wick, a pot of honey with dipper, a second snore-z from the blanket corner.
- the dune stair could use 2-3 stone steps at the top (pebbles/rock) and a "mind the sun" plaque on the arch.
- amber engine dressing (unchanged): brass plaque "Honey in. Sky out.", firewood, ladder, churn.
- orchard: damson row behind the pie, washing line, second sweets stall; boat-life: dinghy at boardwalk, crab pots; Cloud Loft bits.

## Shift 10 — THE SNAIL POST (green between plaza and harbour, x~1236..1426, y~1198..1382)
SITE: lawn west of the spine and south of the plaza, north-west of the fountain; nothing was there before.
GROUND (o_ground.json, 4): material `post-tile` (#e2c28a/#bf9e66/#f4dfb2, checks) oval [1330,1282,94,26] r.3
  (note: the rendered oval came out a bit smaller than asked — east edge ~x1398, deck untouched, fine);
  path lane from spine [[1494,1274],[1470,1270],[1446,1270],[1422,1276],[1402,1284]] w16;
  path short link to orchard lane [[1248,1292],[1238,1298],[1230,1306]] w14.
OWN SPRITES (8, /work/s10/sp.py -> o_sprites.json): snail-post 152x140 (cream plaster house, terracotta roof, chimney,
  green door w/ brass letter slot, lit window + flower box, porthole, brass plate, BIG postmark medallion w/ envelope on
  the roof; door centre = local x76 -> world x = place_x, so door of place at (x,y) is at world (x, y-? foot) i.e. x = 1330),
  post-sign 40x64 (envelope + POST in 3x5 pixel font), postbox 32x56, letter-rack 48x68 (4x4 cubbies w/ letters+parcels),
  post-desk 70x44 (brass scale, ink+quill, letter stack), parcel-cart 66x50, letter-sun 48x36 (envelope w/ sun wax seal,
  stamp), parcel-snail 46x30 4 frames (satchel + teal cap + eye stalks; 28 shapes/frame). All 8 built clean.
PLACED (o_places.json, 20): snail-post 1330,1276 "The Snail Post" (fx smoke); post-sign 1426,1262; post-desk 1278,1290
  "The Sorting Desk"; letter-rack 1384,1286 "The Sorting Rack"; letter-sun 1384,1298 "The Letter for the Sun";
  postbox 1382,1316 "The Slow Box"; parcel-cart 1312,1382 "The Parcel Cart"; post-bench stone-bench 1360,1350 s1.3
  "The Waiting Bench"; post-lamp-w quay-lamp 1248,1334; post-lamp-e 1398,1338; parcel-snail 46x30 route loop
  [[1276,1302],[1304,1292],[1336,1294],[1362,1304],[1372,1320],[1344,1330],[1312,1326],[1290,1314]] speed 5
  "Parcel, the Post-Snail"; post-understudy gd-snail 1388,1226 s2 (on top of the rack) "The Understudy";
  post-tree wild-tree-0 1238,1254 s1.3 flip; flowers posy-0 1240,1314 s1.6 / posy-3 1402,1362 s1.6 / posy-2 1262,1374 s1.5 /
  tuft-1 1296,1374 s1.3 / tuft-2 1356,1376 s1.3 / flowers-2 flip 1274,1352 s1.2 / rock-1 1230,1362 s1.15.
SOUND 14: snail-post-song (tune, 1330,1282, reach 380, loud .32, triangle, beat 100, C major, 3 voices x 48 tokens).
STORY IN PIECES (o_changes.json, 9 change orders, all accepted; wick re-sent with shorter line):
  A letter waits in the rack addressed "TO THE SUN, SOUTH COVE. BY HAND. SLOWLY."; no stamp, smells of honey, amber seal,
  sugar-sieve postmark, ten lines in ten hands, from all of us. Clues: noor lent the whisk to press the seal / second-best paper;
  tomas pressed a plum leaf; mara says a sugar sieve made the postmark; ife saw a slipper print at dawn; zuri saw a nightcap
  from the hill; idris says the Kettle Light burned late; dev-amber says the seal is his amber; wren says a tune in C is folded
  inside; wick admits reading it to the sleeping sun ("she knows how it ends"). NOTE: Dev's placed id is **dev-amber**, not dev.
DIARY (shift 10) written (388 chars).
NEW RULES LEARNED:
  - `change` needs the full placed id (dev -> use dev-amber; wick works).
  - every says LINE is max 120 letters; the whole text max 400 (diary 400). Count in python.
  - tune notes: NO "|" characters. Just space-separated bars of 6 tokens, e.g. "C5 . E5 G5 . E5 G5 . A5 G5 E5 -".
  - 3x5 pixel font via rect() works for sign text (see FONT in s10/sp.py).
  - map "T" etc.: ground cells are 8px; big ovals can rasterize smaller than the nominal half-widths.
/Work files: /work/s10/{sp.py,mk.py,o_sprites.json,o_main.json,o_fix.json,o_fix2.json,map_s10.txt,list_s10.txt,p_*.txt}
Counts after shift 10: 303 things, 71 own pictures, 14 sounds.

## Next shifts (still open)
- Snail Post extras: a pigeonhole plaque for each resident, rope bunting from the roof to the tree, a second bench / a
  "letters to the sea" box, a pigeon on the ridge, a paper aeroplane route over the yard, a lantern on the postbox.
- story continues: "The Sun's Reply" — a tiny golden letter placed at the Sun's Bed or pinned on the post door; or
  a string of replies; the moment the letter is opened at four. Residents could get second lines when the letter moves.
- older open items: amber engine dressing (brass plaque "Honey in. Sky out.", firewood, ladder, churn); orchard damson row,
  washing line behind bakehouse; boat-life dinghy + crab pots; Cloud Loft bits (rope bunting, cloud-cat, wind-sock, grey sheep);
  Dial Hill east stair, seed-packet stall, snail on the hour ring, doves on the spyglass; Sun's Bed extras.

## SHIFT 11 — THE THIMBLE WORKS (secret place under the North Oak, NW of Dial Hill)
Found by looking closely: where the north path bends to Dial Hill (x~1304,y~905) a 13px moss lane slips
west into the ferns. A lantern stands at the fork (1334,910); a small board in the grass says THIMBLE WORKS.
- Lane (ground moss-track, 5 path pts): [[1304,906],[1290,897],[1276,888],[1262,878],[1248,868],[1236,860],[1226,852]].
- Moss clearing ground moss-carpet oval [1198,854,78,34] rough .35 + worn oval [1206,848,30,8] at the door.
- THE THIMBLE WORKS = thimble-hollow 168x150 own sprite at (1204,842): a mossy root-mound whose door is a
  28x40 arched hole no taller than a loaf (door centre local x84 -> world x1204), root arch sweeping from the
  trunk (right, x1254..1286) over the door, thimble chimney at (1240,712..742) w/ fx smoke fxAt [36,-112],
  round windows (over door at 1204,786; right of door at 1236,814), brass plate "4" (the hour), boot scraper,
  broom, herbs pot, 3 mushrooms, fern+tufts at its foot. 6 says lines.
- Gate: needle-gate 60x76 at (1276,886) "The Needle Gate" — two crossed needles bound with red thread,
  bases green. Lamps: works-lamp-w thimble-lamp3 (1170,854) fx glow; works-lamp-gate (1334,910) flip.
- Yard: spool-table (1146,864); mend-bench (1244,870); bobbin-rack against the trunk (1278,852);
  button-jar-1 (1286,878); pin-cushion-1 (1128,886); pin-cushion-2 (1232,892); spool-stack (1166,894).
- Folk: darn = mender2 (thimble-capped 22x34, 4 frames of boots/needle swing) roam 26 at (1220,876)
  "Darn, keeper of the Thimble Works"; stitch = mender2 flip on loop route
  [[1148,856],[1166,864],[1190,870],[1220,870],[1246,862],[1256,850],[1240,842],[1214,846],[1186,848],[1162,846]]
  speed 8 "Stitch, on her rounds"; doorkeeper gd-snail (1182,872) s1.6; custard pet-bunny (1128,908) s1.1 bob;
  works-moth moth-0 (1236,830) up 34 s2.4 looping the window.
- Wood: ferns at 1108,848 / 1118,898 / 1150,904 / 1262,904 / 1300,886 / 1316,882; posies 1124,870 / 1274,898 /
  1232,908; tufts 1206,900 / 1174,904; flowers-1 1250,916; rocks 1112,874 / 1284,908.
- Moved: oak-north -> (1120,828) so it towers behind-left of the mound; pine-north -> (1316,862).
- SOUND 15 thimble-tune (tune, 1204,856, reach 250, loud .3, triangle, beat 92, C major, 3 voices x 48 tokens);
  SOUND 16 thimble-whirr (machine, 1204,838, reach 130, loud .24) - only heard at the door.
- CHANGE zuri: kept 2 old lines + added "Watch the ferns where my path bends. Two needles crossed. Knock twice,
  then once more, and wipe your boots." (the only in-world pointer to the lane).
- 58 orders this shift (11 sprites, 5 ground, 31 places, 5 stepping-stone places, 2 sounds, 3 changes, 1 diary). Diary 328 chars.
- Stepping stones on the lane: step-1 pebbles 1298,899 s.85; step-2 croc-stone-1 1284,890 s.5; step-3 pebbles
  1258,872 s.85; step-4 croc-stone-1 1246,864 s.5 flip; step-5 pebbles 1234,857 s.8 (a stone path through the gate).
- End of shift 11: 344 place-items? (island list lines 340), own pictures 82, sounds 16.
- Sprites this shift (/work/s11/sp.py -> o_sprites.json): thimble-hollow, thimble-sign (FONT w/ 5-wide M,W),
  needle-gate, spool-table, bobbin-rack, thimble-lamp3, mend-bench, mender2 (4 frames), pin-cushion,
  button-jar, spool-stack. thimble-lamp(1st) & mender(1st) refused: line must be >= 1.0 (0.8 refused).
- Lesson: a "line" value under 1.0 gets the sprite refused; keep lines 1..24. A refused sprite frees its id
  (re-sent as thimble-lamp2/3 fine; mender2 fine).

## Next shifts (still open)
- Thimble Works extras: a thimble-bell by the door, a bucket of buttons, a boot-rack, a cat in the window,
  a little chimney ladder, a "closed on four o'clock" note, a spinning-wheel, Stitch's basket of mending,
  a stepping-stone line from the lane to the door, lanterns on the gate needles, and one job pinned to the
  door ("LOST: one button, red, answers to Pip").
- The Thimble Works could later make the SUN's new nightcap or mend the quilt after the Amber Engine; a note
  could appear saying what Darn is mending today.

## SHIFT 12 — THE CINDER ROOST + THE DOUGH DRAGON (north cinder headland, x~1282,y~758)
Situation: the north shore at x1232..1400 had sand at y716..748. I built a sand SPIT out over the sea
(oval [1284,764,70,20] rough .35) which rasterises into a sand bank reaching y~644..748 — that is the
headland the roost stands on. Cinder-rock oval [1284,762,44,12] rough .3 under the stack (reads as 'm').
A cinder-rock track (width 10) [[1268,774],[1274,786],[1286,798],[1300,806],[1316,812]] runs from the
stack down into the north forest edge. Signpost at its foot (1322,814).
- THE CINDER ROOST = roost-stack 176x128 at (1282,758), fx embers fxAt [0,-14] (the den door glows at
  world (1282,746)). A stack of retired bread ovens + chimney pots, nest on top (nest world x1212..1362,
  rim y~648..690), gulls on the rim. 4 says lines.
- Nest: eggs placed BEFORE the stack, so the stack's rim (world y660..692) draws OVER their feet — they
  peek out of the bowl. Corrected with `change` to: roost-egg-1 (1272,674), roost-egg-2 (1326,674) flip,
  roost-hatch (1298,676) "The One Who Hatched First" (thinks it is a gull), roost-blanket (1232,668).
  (First put them at y684-692 = completely hidden behind the rim; y674 leaves ~16px of egg showing.)
  3 warm sparks (moth-0 s1.7, loop, speed 14) circle the nest at (1262,690)(1300,676)(1332,694).
- Yard: cinder-lamp-w (1230,788) glow, cinder-lamp-e (1340,780) flip glow; honey-trough (1310,792)
  "The Dipper Trough"; bun-rock rock-1 (1338,794) s1.3 "The Bun Rock" + bun-tray (1338,794) up 20
  "Today's Burnt Buns"; roost-sign (1206,780) "The Roost Board"; roost-sock (1352,778) "The Sock on the
  Line" (4-frame sock); rowboat-red (1226,792) bob "The Bakers' Boat"; fish-crab (1214,786) s1.1 flip
  "Cinder the Crab"; gulls (1340,664) s1.5 on the rim + (1356,772) s1.6 bob; rocks (1208,778) s1.2 /
  (1362,772) s1.05 flip; pebbles (1296,794) s.9; thrift/posies/flowers x6 at 1218,792 / 1352,790 /
  1246,794 / 1322,798 / 1366,784 / 1222,798.
- THE DOUGH DRAGON: dough-dragon 190x116, 8 frames @7fps (facing LEFT, tail jar lantern on the right,
  two wings, horns, whiskers, belly strip, ridge fins, ember dots on the back). Placed (2140,1090) up 340,
  speed 52, loop, fx embers fxAt [-58,-54]. Route (13 pts, clockwise from the east, over open sea):
  [[2140,1090],[2054,860],[1830,700],[1500,630],[1330,672],[1230,716],[1010,830],[860,1090],
   [946,1320],[1180,1488],[1500,1550],[1820,1488],[2054,1320]]. It passes right over the roost
  (1330,672 -> 1230,716). Name "The Dough Dragon", 4 says lines (tail lantern was a Sugarmill jar;
  Dev says it was a gift).
- SOUNDS 17-19: cinder-hum (machine 1282,752 reach 300 loud .3); cinder-wind (wind 1282,748 reach 320
  loud .26); roost-lullaby (tune 1282,752 reach 440 loud .34 triangle beat 76, C major, 3 voices x 48
  tokens: G4./E4./C3. starts).
- CHANGE zuri: 3 old lines + "A dragon of dough circles the island now. I count it. I am up to four."
  (total 394 chars — the 400-char total limit is the binding one, not 4x120).
- Sprites this shift (/work/s12/sp.py -> o_sprites.json, 10): dough-dragon, roost-stack, roost-egg,
  roost-hatch, bun-tray, honey-trough, cinder-lamp, roost-sock, roost-sign, darned-blanket.
  Files: /work/s12/{sp.py,mk.py,o_sprites.json,o_ground.json,o_places.json,o_sound.json,o_changes.json,o_extra.json}
- Orders: 10 sprites + 4 ground + 30 places + 3 sounds + 1 change + 1 diary = 49. Diary written (348 chars).
- End of shift 12: own pictures 100, sounds 19.
- LESSON: rough .3-.35 on a SMALL oval (r<80) inflates it a lot — a 70x20 sand oval became a 170x100 bank.
  Use it on purpose (spits/headlands) or use rough .15 for tight shapes.
- LESSON: "In the water, is that right?" is only a warning; sprites at nest height above the shore are fine.
- LESSON: a `place` id can NOT be re-sent (refused: "already stands on the island: use do change or another
  id") — and re-placing does not reorder drawing. To move something use `change` with x,y. Drawing order =
  placement order, so anything that must sit BEHIND an earlier object has to be placed before it.
- LESSON: sprites ARE re-drawn if you re-send the same sprite id (the picture updated), but places are not.

## SHIFT 13 — THE TEACUP ISLE (saucer at x~2484,y~1704, far SE sea) [reconstructed from s13 orders after a notes splice]
- GROUND: saucer-china oval [2484,1704,152,80] rough .12; china-rim path (38-pt ring) w9; tea path
  [[2566,1712],[2596,1722],[2622,1736],[2646,1750],[2668,1762],[2690,1772]] w12; tea oval [2696,1784,86,36] rough .18;
  milk oval [2740,1796,34,13]. Materials: saucer-china #efe8d6, china-rim #3d5c92, tea #b0682f, milk #f6f1e6.
- OWN SPRITES: teacup-house2 180x176, spoon-jetty 190x44, cosy-hut2 70x66, tea-table 64x44, sugar-steps 44x40,
  lemon-wheel 48x28 (4fr), biscuit-bench 64x40, isle-sign 50x70, strainer-lamp 28x74, milk-jug 30x40, spilt-milk 46x30,
  sip 30x40 (4fr), sugar-mouse 28x20 (4fr), tea-balloon 44x68 (4fr), steam-puff 56x40 (4fr).
- PLACES: teacup-house2 (2500,1700) "The Great Cup"; cosy-hut2 (2372,1712) "The Cosy"; spoon-jetty (2322,1742)
  "The Teaspoon Jetty"; isle-rowboat = rowboat-green (2252,1768) "The Stirrer"; tea-balloon (2500,1690) "The Teabag
  Balloon"; strainer-lamp (2432,1690) "The Strainer Lamps" + (2596,1716); sugar-steps (2470,1702) "The Sugar Steps";
  isle-sign (2440,1760) "The Tea Isle Sign"; biscuit-bench (2510,1750); tea-table (2576,1744); milk-jug (2424,1726)
  "The Milk Jug" + (2380,1752); spilt-milk (2716,1790); lemon-wheel (2652,1776) "Lemon Wheels" + (2722,1770) s.9 +
  (2752,1806) s.8; sugar-mouse (2464,1738) "Lump"; sip (2436,1714) "Sip"; gulls (2290,1738)(2610,1712)(2602,1668)
  "The Spoon Gulls"; posies/tufts/shells/rock at the rim.
- STEAM LANE: steam-puff drift x1.2 (2320,1650), x1.5 (2080,1580), x1.9 (1840,1540), x2.4 (1620,1520) "The Steam Lane".
- SOUNDS: teacup-tune (tune 2500,1710 reach 420 loud .34 triangle beat 96), tea-bubbles (bubbles 2696,1786 reach 260
  loud .3), tea-steam (wind 2500,1620 reach 200 loud .2).
- CHANGE: honey-whale says updated (found a saucer that steams...) and its route made loop:true through SE
  [[1500,1610],[1994,1487],[2199,1090],[1994,693],[1500,570],[1006,693],[800,1090],[782,1430],[840,1720],[1200,1720],[1500,1620]].
- DIARY (written): the Teacup Isle line.

## SHIFT 14 — THE SUGARCUBE CROSSING (Honeyspoon SE beach -> Teacup Isle rim) [reconstructed from s14 orders]
- GROUND: sugar-icing material #f3e6d2; icing path from (1900,1384) curving to (2350,1675), 26 pts, w11;
  sugar-icing ovals [1900,1382,17,7] and [2351,1674,17,7]; plain path w12 [[1898,1372]...[1884,1272]].
- OWN SPRITES (7): sugar-cube 44x34, sugar-shard 38x16, candy-post 22x70, crossing-sign 62x80, ice-buoy 26x36 (4fr),
  halfway-biscuit 100x48, letter-tea 44x34.
- PLACES: 12 cubes: cube-01..12 at (1918,1400)(1957,1421)(1991,1449)(2031,1468)(2067,1494)(2107,1513)(2143,1538)
  (2184,1555)(2218,1583)(2257,1605)(2289,1636)(2327,1658); 6 candy-post lamps cube-lamp-1..6 at (1926,1430)(2024,1441)
  (2078,1524)(2176,1528)(2226,1613)(2322,1631) "The Icing Lamps"; 4 sugar-shard crumbs cube-crumb-1..4 at
  (1991,1461)(2072,1478)(2196,1584)(2330,1648); 3 ice-buoy bob cube-buoy-1..3 at (1999,1399)(2105,1567)(2297,1586)
  "The Tea-Bag Buoys"; halfway-biscuit (2128,1527) "The Halfway Biscuit"; crossing-sign (1880,1322) "The Sugarcube
  Crossing" + (2364,1666) "Sip's Note"; tea-postbox = postbox (2388,1682) "The Overseas Box"; tea-letter = letter-tea
  (2374,1692) "Sip's Letter"; cube-nib = sugar-mouse (2100,1527) "Nib, who nibbles the crossing"; departure-bench =
  stone-bench (1866,1380) s1.2 "The Last Dry Bench"; beach-waypost = signpost (1890,1288); posies/tufts/pebbles/rock/
  shell/gulls at both ends (landing-gull bob (1934,1374), cube-gull bob (2069,1490) s1.15).
- LEMONS: drift-lemon-1..3 lemon-wheel bob (2000,1512)(2138,1582)(2258,1666) "The Drifting Lemons".
- SOUNDS: crossing-tune-2 (tune 2128,1527 reach 470 loud .34 triangle beat 96, 3 voices x 48 tokens; C major),
  crossing-waves (waves 2128,1547 reach 360 loud .24), cube-bells (bells 2128,1527 reach 330 loud .22).
  The refused id "crossing-tune" stays unused.
- DIARY (354 chars) written: the Sugarcube Crossing line. Orders shift 14: 7 sprites + 5 ground + 39 places + 3 lemon
  + 3 sound + 3 extra + 1 diary = 61.
- LESSON (tune): notes is ONE STRING PER VOICE (all bars of that voice inside one string); one string per bar is
  refused. 48 half-beats per voice fine. (Shift 15 added: voices may differ in length, 33/33/36 ok.)
- Counts end of shift 14: own pictures 92, sounds 25.

## SHIFT 15 — THE CRUMB LIGHT (Little Crumb rebuilt; SUPERSEDES old Little Crumb lines)
What it is: the little crumb islet off the south coast now has a bell-tower-lighthouse that answers the Kettle Light.
- GROUND: sand oval [966,1558,146,72] (crumb-sand), grass oval [958,1552,116,52] (crumb-grass),
  stone oval [1036,1534,24,32] (restores the landing, causeway now lands on it), tide-blue oval [948,1620,37,13],
  crumb-path [[1032,1556],[1010,1556],[988,1558],[966,1562],[946,1564],[936,1564]] w10 (landing -> door).
  Islet now spans x 816..1112, y 1480..1630. Stone causeway from the harbour still arrives at (1080,1540)-(1024,1558).
- OLD crumb-bell (gd-bell-0) REMOVED. Its bell is now inside the tower.
- OWN SPRITES (7 new): crumb-tower 150x190 (crust plinth, cream shaft, teal door w/ fanlight, 2 arched lit
  windows, wooden gallery + railing, 4-post belfry, brass bell w/ sun badge & warm halo, copper cap, spoon weather-vane);
  crumb-owl 34x46 (4 frames: open, blink, tilt, ruffle); crumb-sign 62x68 ("CRUMB / LIGHT" painted 3x5 font);
  crumb-jetty 64x38; crumb-boat 72x34 (toast slice-rowboat, butter pat seat); crumb-pool 78x36 (starfish, 2 winkles, crab);
  crumb-steps 46x28 (3 steps + striped doormat WIPE).
- PLACES (the Crumb Light, x~930,y~1560):
  crumb-tower (930,1560) "The Crumb Light" fx glow+notes at [0,-132];
  crumb-steps (930,1562) "The Door Steps"; crumb-owl (966,1548) "Hoot, Keeper of the Rope" (pulls rope, rings once at 4);
  crumb-sign (1004,1544) "The Landing Sign"; crumb-pool (948,1620) flat "The Crumb Pool";
  crumb-jetty (1066,1626) "The Crumb Jetty"; crumb-boat (1098,1634) bob "The Toast";
  crumb-lamp = quay-lamp (1036,1516) fx glow "The Landing Lamp"; crumb-cup = cup-tea x2 (946,1556) "The Keeper's Cup";
  crumb-tuft-1 (962,1584), crumb-tuft-2 (846,1558), crumb-posy-2 (1030,1598),
  crumb-rock-1 rock-1 (858,1596), crumb-rock-2 rock-2 (1022,1604), crumb-pebbles (1008,1614).
- MOVED: crumb-pine -> (1048,1518) wind-bent over the landing; far-bench -> (894,1596) flip (under the west side);
  crumb-bush -> (872,1566); crumb-posy -> (1030,1598) (dupe of crumb-posy-2? both exist, harmless);
  crumb-gull -> (1052,1562) on the sand by the landing; crumb-snail -> (956,1566) at the door steps.
  Unmoved: crumb-thrift (1000,1586), crumb-crab (930,1604), crumb-pennant (1026,1570).
- IDRIS says updated (3 lines): kettle light burned late; letter for the Sun by south road, nobody wakes a sun
  before four, wrote it on a coaster; "Now a small light answers my kettle from Little Crumb. At four it rings
  once. I blink twice. That is our game."
- SOUNDS (3): crumb-light-tune (tune 930,1560 reach 480 loud .33 triangle beat 88, 3 voices x 33/33/36 tokens;
  v1 E5 G5 C6 . . . v2 C4 E4 G4 thirds v3 C3/F3/G3/A3 bass), crumb-bell (bells 930,1546 reach 520 loud .26),
  crumb-waves (waves 980,1640 reach 340 loud .22).
- DIARY (397 chars) written. Orders this shift: 8 sprite builds (incl. 1 steps fix) + 9 ground/material + 8 changes
  (remove bell, idris, 6 moves) + 15 places + 3 sounds + 3 extra (rock move, tower fx, cup) + 1 diary = 47.
- LESSONS: (a) in a draw list, c:null with line= RUB-OUT a ring of pixels — never use it for outlines;
  (b) a tune's 3 voices do NOT need equal length (33/33/36 tokens was accepted);
  (c) `island list` prints sounds + own pictures after the things - grep it, do not read it whole;
  (d) after `island build`, wait ~2-3s and check `island list <family>`; warnings "In the water, is that right?"
  for places are printed against the state BEFORE queued ground orders, harmless if ground is queued in the same file;
  (e) generate the order JSON from the SAME regenerated sp.py (I once built o_steps.json from a stale o_sprites.json and
  got the same refusal twice).
- Counts end of shift 15: own pictures 123, sounds 28.

## Next shifts (still open)
- Crumb Light extras: a bell-rope pull at the door, a visitor book on a lectern, an owl pellet/feather on the steps,
  downpour of "notes" fx is already on the tower; the Crumb Bell's old site could become a "where the bell stood" stone.
- The Dragon finds out: bend the Dough Dragon's route SE over the crossing (placed id dough-dragon, route is a
  13-pt loop) or put one scorched cube / a claw print on the icing; a Dragon Watch bench.
- Story: the amber-sealed letter for the Sun in the Snail Post rack is STILL waiting ("nobody has told the
  snail"). Sip's letter now lies by the Overseas Box. "The Sun's Reply" has never been built.
- The Kettle Light <-> Crumb Light game could get a third partner (a lamp on Tea Isle? Sip's lantern) or a
  scoreboard slate ("Kettle 1 - Crumb 0").
- Older open: dragon-feeding bell at four, roost extras (coal bucket, sweep's brush, eggshell, roost cat, sign
  with a 4, old nest); Thimble Works extras (thimble-bell, button bucket, boot-rack, window cat, ladder, closed
  note, spinning wheel, mending basket, LOST button note); amber engine dressing (brass plaque "Honey in. Sky
  out.", firewood, ladder, churn); orchard damson row + washing line; dinghy + crab pots; Cloud Loft bits (rope
  bunting, cloud-cat, wind-sock, grey sheep); Dial Hill east stair, seed-packet stall, snail on the hour ring,
  doves on the spyglass; Sun's Bed extras; Snail Post pigeonhole plaques + rope bunting + pigeon on the ridge.

## SHIFT 16 — THE HONEYSPOON (south sea, the island's own name; centre ~(1540,1878))
THE IDEA: the island is called Honeyspoon and had no spoon. Now, out in the south sea below
the harbour (between the whale's south bend and the bottom edge, x 1424..1768, y 1812..1952),
there is a SPOON-SHAPED ISLET: the bowl is an oval of grass ringed in oak planks with a pool
of honey in it; the handle is an oak plank jetty running east over the sea; at its end a round
knob, "the Spoon Rest", where the punt lands. Sign story: the Sun Oven's spoon hand was carved
here from wild pear, so the island took the name.
- GROUND (o_ground.json, 8): materials `spoon-wood` (#c08a52/#8b5c31/#e2ba84, planks) and
  `honey-pool` (#e3a53c/#b97b28/#f7d47a, plain). sand oval [1582,1882,158,70] r.18;
  grass oval [1512,1876,78,54] r.25; spoon-wood ring path (centre 1512,1876, rx71 ry47, 24 pts
  + closing pt) w11 = the bowl rim; honey-pool oval [1512,1876,44,28] r.12;
  spoon-wood handle path [[1574,1876],[1610,1874],[1650,1872],[1688,1870],[1722,1866]] w15;
  spoon-wood oval [1742,1864,26,18] r.1 = the Spoon Rest.
- OWN SPRITES (8, /work/s16/sp.py -> o_sprites.json, all built clean): honeyspoon-sign 64x86
  ("HONEY / SPOON" with a gold spoon crown, honey drip off the corner), spoon-tree 64x98
  (spoon-leaved tree), spoon-gate 66x90 (two crossed spoons + raffia knot + hanging jar),
  spoon-chimes 64x92 (5 spoons of graded oak hung from a beam, mallet + shelf + brass plaque —
  REWRITE: first version had a huge roof and overlapping spoons; re-sent as o_fix1.json, ids
  redraw OK), dipper-big 46x98 (stacked-disc dipper, honey threads, 2 bees),
  honey-table 82x50 (jars, pot with dipper, bread, honey over the edge),
  carver-bench 80x54 (giant spoon blank, chisels, mallet, shavings, oil pot),
  spoon-punt 84x40 (spoon-bowl hull, handle stern, honey pot, paddle).
  Plus LATER: `pier-sign` 52x68 ("SPOON" + big gold DOWN arrow) via /work/s16/pier.py.
- PLACES (o_places.json 28 + o_fix2.json 6 re-sent with new ids + o_pierplace.json 1 = 29 new):
  honeyspoon-sign 1548,1826 "The Honeyspoon Sign" | spoon-tree 1444,1850 "The Spoon Tree" |
  spoon-gate 1592,1880 "The Crossed Spoons" | spoon-bees-1 gd-hive 1606,1906 s1.3 "The Spoon Bees" |
  great-dipper 1560,1890 "The Great Dipper" | tasting-table 1444,1898 "The Tasting Table" |
  carver-bench 1512,1934 "The Carver's Bench" | spoon-chimes 1584,1920 "The Spoon Chimes" (fx notes) |
  handle-lantern quay-lamp 1684,1880 | knob-crates jar-crate 1742,1874 "The Landing Jars" |
  knob-jar honey-jar 1726,1880 | knob-skep gd-hive 1750,1850 s1.15 | spoon-rest-lamp quay-lamp
  1768,1870 | knob-gull gull 1758,1858 s1.3 bob | beach-gull gull 1438,1898 s1.35 flip bob |
  honey-posy-1 flowers-posy-0 1462,1838 s1.4 | honey-posy-2 flowers-posy-3 1648,1928 s1.4 |
  honey-tuft-1 1436,1866 | honey-tuft-2 1672,1908 | tuft-3 (flowers-tuft-2) 1622,1946 |
  pebbles-1 1560,1946 | pebbles-2 1694,1900 s.9 | honey-rock-1 1690,1934 s1.15 | honey-rock-2
  1624,1948 flip | honey-bees: spoon-bee-a dial-bee ellipse rx98 ry36 up40 sp20 (named "The Honey
  Bees"), spoon-bee-b rx120 ry46 up58 sp26 reversed, spoon-bee-c rx34 ry16 up34 round the skep |
  little-dipper spoon-punt on a 16-pt LOOP route pier head -> Spoon Rest at speed 22 "The Little
  Dipper" | spoon-pointer pier-sign 1462,1480 "The Spoon Pointer" (on the harbour pier head, says
  SPOON + down arrow; the only pointer to the place).
- SOUNDS: spoon-song (tune 1584,1900 reach 480 loud .34 triangle beat 96, 3 voices x 48 tokens,
  C: E5 G5 C6 . G5 . / A5 G5 E5 G5 . . / F5 A5 C6 . A5 . / G5 . D5 G5 . . / E5 G5 C6 . E6 . /
  D6 C6 A5 G5 . . / F5 E5 D5 . G5 . / C5 . C5 . . . ; bass C3/G3... ends C3); honey-bubbles
  (bubbles 1512,1878 reach 190 loud .22); spoon-bell-notes (bells 1584,1904 reach 310 loud .2).
- DIARY (345 chars) written: "South of the harbour the sea now wears a spoon...".
- ORDERS this shift: 8 sprites + 1 chime redraw + 1 pier sprite + 8 ground + 29 places + 3 sounds
  + 1 diary = 51. Nothing left waiting. Counts after shift 16: 491 things, 131 own pictures, 31 sounds.
- LESSONS: (a) the nested-function-name-shadows-colour bug (def X inside a sprite using colour X)
  -> json "Object of type function is not JSON serializable"; never name a local like a palette var.
  (b) `island picture` only knows pictures already BUILT — build sprites first, look, then re-send
  the same sprite id to redraw (works). (c) place ids are global: "posy-1/rock-1/tuft-1/..." were
  already used shifts ago — prefix new ids (honey-posy-1 ...). (d) an oval "line" ring with c:null
  rubs out; use the wood colour for coil/shavings rings.

## Next shifts (ideas, not built)
- Honeyspoon extras: a bell at the Spoon Rest rung when the punt lands; a mooring ring / rope coil
  post; a little "4" carved in the handle; a third skep; a spoon-o-meter (tide gauge shaped like a
  spoon); a "lost spoons" pot by the gate; a moonlit second tune? (C, beat 96 only if added here);
  a tiny rowboat "The Thimble" moored at the knob; an otter or crab living under the handle; the
  Honeyspoon could be where the Sun Oven's spoon was mended after the Amber Engine.
- The Dragon finds out: bend dough-dragon's 13-pt loop SE over the Sugarcube Crossing, scorched
  cube, claw print on the icing, a Dragon Watch bench at the SE beach. Sip's letter still waits.
- The amber-sealed letter for the Sun is STILL in the Snail Post rack (nobody has told the snail).
  "The Sun's Reply" has never been built.
- Amber Engine dressing (brass plaque "Honey in. Sky out.", firewood, ladder, churn); Thimble Works
  extras (thimble-bell, button bucket, boot-rack, window cat, closed note, spinning wheel);
  Cloud Loft bits (rope bunting on the ladder, cloud-cat, wind-sock, 5th grey sheep);
  Dial Hill east stair, seed-packet stall, snail on the hour ring, doves on the spyglass;
  Sun's Bed extras; Snail Post pigeonholes + pigeon on the ridge; roost extras.

## SHIFT 17 — THE SEA WHISK (far west sea, islet at ~(642,1026); whisk foot (640,1014))
The island bakes the golden hour; now the WEST SEA MAKES THE CLOUDS. A giant balloon whisk
(own sprite sea-whisk 176x192, 8 frames @7fps, turning cream loops + orbiting flung drops + splash fx)
stands on a foam-ringed rock 640 px out west, past the whale's western bend. Story: the whisk
turns the sea into cream; the morning wind lifts it east and that is THE CREAM ROAD the clouds
take to the Cloud Loft (the little cloud-whisk-mill up there is "its grandchild").
- GROUND (o_ground.json, 7): materials whisk-rock (#928c80/#625d54/#bab4a6 cracks),
  whipped-cream (#f8f2e3/#e0d4b8/#fffdf6 waves), cream-foam (#f2ead6/#d8cbb0/#fffdf4 dots);
  sand oval [642,1028,58,24] r.12 -> cream-foam oval [642,1026,66,28] r.12 -> whisk-rock oval
  [642,1020,42,16] r.12 -> whipped-cream pool oval [640,1014,38,13] r.1. Islet lands x~560..740,
  y~1000..1052.
- SPRITES (o_sprites.json, 2): sea-whisk 176x192 (base draw: wooden handle w/ brass "4" plate,
  rock foot w/ cream spill; frames: 3 steel loops + 3 cream-coated loops at 30deg spacing rotating
  3.75deg/frame, brass collar, cream crown, drips, 5 crown drops, 4 big flying drops), whisk-sign 64x92
  (top board "SEA / WHISK" cream, lower teal board "CLOUDS" + "EAST" + arrow, cream drips).
  Files: /work/s17/sp.py -> o_sprites.json; /work/s17/mk.py -> o_ground/o_places/o_sound/o_diary.json;
  o_fix.json (2 puff scales raised to .5), o_extra.json (3 rim details).
- PLACES (o_places 14 + o_fix 2 + o_extra 3 = 19): sea-whisk 640,1014 "The Sea Whisk" fx splash+glow
  fxAt [0,-168] (5 says); whisk-sign 688,1028 "The Whisk Sign"; churn-boat = rowboat-green on LOOP
  route [[770,1052],[736,1120],[672,1150],[604,1120],[566,1060],[590,1000],[650,976],[716,992]] speed 14
  "The Churn Boat"; custard-boat = rowboat-red 706,1044 bob "The Custard"; whisk-buoy-1 buoy 566,1048 bob
  "The Whisk Buoys" + whisk-buoy-2 718,1014; whisk-gull-a gull 560,1030 s1.8 flip bob "The Whisk Gulls" +
  whisk-gull-b 716,1032; cream puffs cloud-wisp drift: puff-a 744,902 s.5; puff-b2 540,904 s.5 flip;
  puff-c 694,848 s.55; puff-d2 598,860 s.5 flip. CREAM ROAD: cream-road-a cloud-wisp 676,974 s1.05 up 404
  speed 8 loop "The Cream Road" + cream-road-b 980,942 s.85 up 398 speed 11 loop, route
  [[676,974],[800,956],[980,942],[1160,932],[1270,926],[1338,920],[1352,932],[1310,946],[1200,952],
  [1020,950],[872,958],[748,970]] (screen bottom ~516..576, ends just west of Cloud Loft).
  Rim: whisk-rock-1 rock-1 588,1042 s1.2; whisk-rock-2 rock-2 704,1046 s1.3 flip; whisk-pebbles
  pebbles 666,1054 s.9.
- SOUNDS 32-34: sea-whisk-song (tune 640,1014 reach 500 loud .34 triangle beat 96, 3 voices x 48 tok,
  C major, G4./C5 E5 D5 C5...), whisk-churn (machine 640,1010 reach 240 loud .26), whisk-sea (waves
  640,1046 reach 340 loud .24).
- DIARY (shift 17, 340 chars) written: the Sea Whisk / Cream Road / CLOUDS EAST line. (o_diary.json)
- Orders: 2 sprites + 7 ground + 14 places + 2 fix + 3 extra + 3 sounds + 1 diary = 32 taken.
- LESSON: scale min is 0.5 (0.4/0.45 refused).
- Counts after shift 17: 510 list lines (things+sounds+pictures), 134 own pictures, 34 sounds.
- Next ideas: a tiny "cream jar" rack on the rock; a west ferry route from the harbour around the
  south of the Sun's Bed (careful: Little Crumb reaches x1112, Sun's Bed x856..1156,y1308..1476);
  a "butter" islet further west; the Cream Road's lower end could be met by a wisp that rises from
  the whisk head (constant `up` cannot climb); the Dragon still has not found the crossing (bend
  dough-dragon's route SE, scorched cube, claw print, Dragon Watch bench at SE beach); the Sun's
  Reply never built; letter for the Sun still in the Snail Post rack (nobody has told the snail).

## SHIFT 18 (133 min) — THE MOON'S HAMMOCK (sky, west, above the Cream Road)
- 4 new own sprites (s18/sp.py): moon-hammock 190x162 (4 frames, fps 2.5: sleep bubbles grow from the
  Moon's mouth and pop; clouds left+right, sagging striped indigo hammock, crescent Moon with nightcap +
  cream band + gold stars + pom, closed eyes, rose cheeks, smile, cream pillow, gold fringe, cloud lips);
  moon-clock 36x60 (brass twin-bell alarm, dial hands at 4:00, ring + chain); moon-sign 64x84 (teal board
  "MOON / ASLEEP / TILL 4" + gold tassels); moon-tray 44x38 (glass of milk, honey dipper, biscuit).
- PLACES 14 (s18/o_places.json + o_fix for clock says):
  moon-hammock 1000,930 up 490 hover s1.4 "The Moon's Hammock" (5 says);
  moon-sign 926,930 up 430 sway s1.1 "The Moon's Signboard" (2);
  moon-clock 1066,930 up 472 sway s1.3 "The Moon's Alarm Clock" (2; fixed: line was 193 letters > 120);
  moon-tray 990,930 up 466 fx steam fxAt [0,-26] "The Moon's Milk Tray" (2);
  moon-zzz-a/b/c doze-z 1014,900 up566 s1.1 / 1040,890 up576 s1.5 / 1070,880 up588 s1.9 hover layer sky;
  moon-sheep-r cloud-sheep 1064,900 up512 s.85 flip sway "Crescent, First Watch"; moon-sheep-l 934,900
  up514 s.8 sway "Drowse, Second Watch";
  moon-moth-1/2/3 moth-0 884,930 up500 s2.0 / 1114,936 up500 s2.2 / 972,884 up596 s1.7 hover layer sky
  ("The Star Moths" on -1); moon-wisp-l cloud-wisp 858,938 up470 s.6 drift; moon-wisp-r 1150,946 up440
  s.62 flip drift. Screen box of hammock: x 905..1095, y 278..440 (clouds sit ~378..430; Cream Road passes
  ~50px below). Hammock tied to clouds at ~x 50 and x 146.
- SOUNDS 35-36: moon-hammock-lullaby tune 1000,930 reach 480 loud .32 triangle beat 76, 3 voices x 48 tok,
  C major (bass C|G|Am|G|Am|F|C/G|C like loft-lullaby); moon-hammock-wind wind 1000,930 reach 430 loud .18.
  SOUND ORDER FORMAT: {"do":"sound","id","sound":"tune|wind|...","x","y","reach","loud","wave","beat",
  "notes":[3 strings of 48 tokens]} — key "kind" is refused, must be "sound"; tune uses "notes" not "voices".
- CHANGE: wick says now 3 lines (added: "I read to the Moon too, up over the west grass, when the wind
  carries. She never gets past page four."); total 312 chars. Zuri left at 4 lines (~391 chars, full).
- DIARY (364 chars) written (s18/o_diary.json): hammock between two clouds, nightcap, milk tray, alarm
  at four, sign, two cloud lambs; Sun has her cove bed, Moon has hers, nobody wakes either.
- Counts after shift 18: 522 things (508+14), 138 own pictures, 36 sounds. No refusals left.
- Story: the Sun sleeps in her bed in the cove; the Moon sleeps in a hammock strung between two clouds
  above the west grass, clock stopped at four, cloud lambs Crescent (first watch) & Drowse (second).
  At four the Sun sets and the Moon takes the night shift. (Pairs with Sun's Bed at 1000,1450, the
  Four O'Clock Alarm, the Crumb Bell at 930,1546, and Wick's page-reading.)
- LESSON: build prints "N taken, M waiting for the crew" — fine; `island list <word>` confirms placement;
  `island picture ID` dumps ASCII to check a drawing; `tail NOTES.md` to find where to append.
- Next ideas: a "Moonrise" flight of cloud-lantern kites from Dial Hill up to the hammock; the Sun's
  Reply letter (Snail Post rack); the Dragon finding the Sugarcube Crossing (bend dough-dragon route SE,
  scorched cube, claw print, watch bench); a butter islet west; cream wisp rising from the Sea Whisk head
  (constant up cannot climb); a "Night Shift" hand-over bell at four shared by Crumb Bell + Moon clock.
