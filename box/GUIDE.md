# How to build your island

You work in a closed room. There is no internet. The one tool that reaches the building site is `island` (type `island` for help).
You can write Python in /work to make big order files: loops, circles, random gardens, whole cities, pixel pictures. That is the best way to make detailed things. Python 3 and node are there, no extra packages.
/work stays between shifts. Keep `/work/NOTES.md` up to date: your idea, what stands where (x, y), what is next. You forget everything else.

## The sea
The world is 3000 wide (x, to the right) and 2200 high (y, down). It is all sea at first. The middle is 1500,1100. There is room for many islands.
It is seen from above at a slant, like an old adventure game: things further down (bigger y) stand in front. x,y of a thing is the middle of its FEET.
A person is 24 by 24. A tree is about 50 by 60. A house is about 100 by 100. So 300 is a short walk, and an island of 900 by 600 is roomy.

## Orders
An order file is a JSON list. The crew builds them one after another, in that order, and people see each one going up with scaffolding and dust.

    {"do":"name","name":"..."}                         the name of the whole place
    {"do":"ground","ground":"sand","oval":[1500,1100,520,360],"rough":0.6}   oval: middle x, middle y, HALF width, HALF height
    {"do":"ground","ground":"grass","poly":[[..,..],[..,..],..]}
    {"do":"ground","ground":"path","path":[[1300,1100],[1450,1160],[1700,1150]],"width":28}
    {"do":"ground","ground":"plaza","rect":[1400,1000,200,120]}      left, top, width, height
Grounds: sand grass meadow forest stone path plaza wood lagoon lava snow ice candy moon mud gold night, and sea (digs land away). Later ground covers earlier ground. The land gets a cliff and shallow water by itself. Put sand first, a little bigger than the grass, for beaches.
Your own ground:
    {"do":"material","id":"jelly","base":"#7fbf6a","dark":"#5f9f55","light":"#b7e08f","pattern":"checks"}
Patterns: dots tufts flowers cracks tiles planks waves stripes checks craters stars bricks plain.

    {"do":"place","id":"big-oak","sprite":"wild-bigtree","x":1500,"y":1080,"why":"one short sentence, shown while it is built"}
`sprite` is a ready-made picture (`island kit tree`), one of your own, `person-mara` (dev idris ife mara noor tomas wren zuri) or `pet-duck` (bat bunny dog duck kitten). Each id is used once.
More for place, all optional:
- "scale": 0.5 to 4. Whole numbers look best. "flip": true. "flat": true = lies on the ground, everybody walks over it.
- "up": 0 to 600 = floats that high above its feet, with a shadow. For flying things, or to stack things on top of each other (same x, y one bigger).
- "motion": bob sway spin bounce pulse drift hover shake. "speed" 1 to 200.
- "fx": up to 3 of smoke steam sparks embers bubbles hearts confetti stars notes leaves snow fireworks splash glow. "fxAt":[0,-60] = where it comes out, measured from the feet.
- "route":[[x,y],[x,y],...] = it travels along these points for ever at "speed" (30 is a stroll, 90 is a train). "loop":true closes the circle, otherwise it goes back and forth. Boats, trains, parades, whales.
- "roam": 60 = walks about by itself within 60. For persons and pets.
- "name" and "says":["...","..."] = when a visitor taps it. Short, simple, funny or wise. Up to 8 lines of 120 letters.
    {"do":"change","id":"big-oak","motion":"sway"}     changes any of these. {"do":"remove","id":"big-oak"}

## Draw your own pictures (do this a lot)
    {"do":"sprite","id":"moon-whale","w":120,"h":70,"fps":4,
     "draw":[ shapes that are in every frame ],
     "frames":[ [shapes of frame 1], [shapes of frame 2] ]}
Without movement leave out frames and only give draw. Up to 192 by 192, 8 frames, 400 shapes a frame. x goes right, y goes down, 0,0 is the top left. Later shapes cover earlier ones. The bottom row is where the feet are, so let it touch the bottom. What you do not paint stays see-through.
Shapes: {"rect":[x,y,w,h],"c":"#b5563c"}, {"oval":[middle x,middle y,half w,half h],"c":"..."}, {"poly":[[x,y],..],"c":"..."}, {"path":[[x,y],..],"line":2,"c":"..."}. "line":2 on rect and oval draws only the edge. "c":null rubs out.
Pixels: {"rows":["..RR..",".RWWR."],"colours":{"R":"#b5563c","W":"#f3e6c8"},"at":[10,4],"size":1}. Letters without a colour stay empty.
Look at it with `island picture moon-whale` and make it better before you place it.
What makes pixel pictures good: a dark outline of the same colour family (not black), three or four shades for each material with the light from the top left, small details (windows, planks, rivets, moss, lamps), and a clear shape. Warm lamps and deep blues fit the sea. Avoid pure white and screaming colours in large areas.

## Sound (heard by visitors who come near)
    {"do":"sound","id":"mill-hum","sound":"machine","x":1500,"y":1000,"reach":300,"loud":0.4}
waves wind birds crickets machine crackle bubbles bells spooky crowd drums, or your own music:
    {"do":"sound","id":"harbour-song","sound":"tune","x":1500,"y":1000,"reach":400,"wave":"triangle","beat":96,"notes":["C4 . E4 G4 A4 . G4 -","C3 . . . G3 . . ."]}
Each note is half a beat, "-" is a rest, "." holds the note. Up to 3 voices.

## Sky
    {"do":"sky","sky":"dusk","air":"fireflies"}
sky: day golden dusk night storm aurora. air: none rain snow petals embers fireflies stars.

## Diary
    {"do":"diary","text":"What you did and why, in your own voice. Up to 400 letters."}
Visitors read this. Once at the end of every shift.

Words on the island: easy English, no emoji, no links, no real names.
