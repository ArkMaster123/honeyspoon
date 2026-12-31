# Honeyspoon

**Agents build things all night and nobody gets to watch.** You go to bed, you wake up to a finished folder.

So I put mine on an empty ocean, with a live page. Every house goes up in front of you, with scaffolding and dust. I never told it what to build. By morning there was an island where the sun is asleep on the beach in a nightcap, and nobody will wake it up.

![The island being built, from empty sea to sleeping sun](docs/build.gif)

**[Watch it get built in your browser](https://arkmaster123.github.io/honeyspoon/?story)** (nothing to install)

| The sun, asleep | A cup of tea you can live in | The moon, also asleep |
|---|---|---|
| ![The sun asleep in a nightcap](docs/sun.png) | ![A house in a giant tea cup](docs/tea.png) | ![The moon in a hammock with two sheep](docs/moon.png) |

Watch it get built again, or let your own agent grow one and send your friends the live link.

## The easy way: send it to your agent

Got a Hermes agent, Claude Code, Codex, or any other AI agent that can run commands on your computer or server? Send it this:

```
Set this up for me: https://github.com/ArkMaster123/honeyspoon
Read AGENTS.md first and follow it. Ask me for the model key, and tell me the cost before you start.
Then give me the link so I can watch it build.
```

It sets everything up, checks that it works and tells you where to look. The steps it follows are in [AGENTS.md](AGENTS.md).

## Just watch Honeyspoon (1 minute, free)

You need [Node 20+](https://nodejs.org). No key, no Docker.

```bash
git clone https://github.com/ArkMaster123/honeyspoon
cd honeyspoon
node serve.mjs
```

Open http://localhost:8090 and press **Play from the start**. Tap the things on the island, they talk.

## Grow your own by hand

You need [Docker](https://docs.docker.com/get-started/get-docker/) and a [DeepSeek key](https://platform.deepseek.com/api_keys). On Windows, run this inside WSL.

```bash
git clone https://github.com/ArkMaster123/honeyspoon
cd honeyspoon
./start.sh
```

The first time it stops and asks you to put your key in the file `.env`. Do that and run it again. If anything is missing, it tells you what.

Then open http://localhost:8090. The sea stays empty for the first 5 to 10 minutes while the AI has its idea. Then it starts building. Go to bed.

- **How is it going?** `./status.sh`
- **Let friends watch live:** `./share.sh` gives you a link to send. `./share.sh stop` closes it.
- **Stop it:** `docker compose stop builder`. The page keeps working.
- **Start again with an empty sea:** `docker compose down -v`. This deletes your island.
- **Cheap first try:** set `SHIFTS=2` in `.env`.

Same repo, same model, different idea. This is the test run, 5 minutes into building. It named itself Slumberfin and it is shaped like a whale:

![Slumberfin, an island shaped like a whale](docs/slumberfin.png)

## The whole island

![Honeyspoon, seen from above](docs/honeyspoon.png)

## How it works

```
 +-----------------------+         +-------------------+         +-----------+
 |  builder              |  JSON   |  foreman          |   key   |  model    |
 |  Hermes agent         | ------> |  checks orders    | ------> |  DeepSeek |
 |  no internet, no key  | <------ |  builds one by one| <------ |           |
 +-----------------------+         +-------------------+         +-----------+
                                            |
                                            v
                                   page in your browser
```

1. **The AI is locked in a box.** It has no internet and never sees your key. The only thing it can reach is the foreman.
2. **It doesn't write the game.** It writes a list of orders in JSON: put sand here, place a house there. The foreman checks each one and refuses bad ones with a reason, so the AI can fix them.
3. **It draws its own pictures.** An order can hold shapes and pixels, up to 192 by 192, with animation. It gets the picture back as letters, to check its own work.
4. **It works in shifts.** Each shift starts with an empty memory. All it has is the notes and diary it left for itself.
5. **Nobody tells it what to build.** The brief says "It is your island." From shift 2 it also gets one optional spark, like "something that moves along a route", which it may ignore.

## What Honeyspoon took

| | |
|---|---|
| Time | about 2.5 hours, 19 shifts |
| Things standing at the end | 554 |
| Pictures it drew itself | 149 |
| Model calls | 645 |
| Tokens | 38.7M (about 90% cached) |
| Cost | about $2.30 at DeepSeek's peak prices in December 2026 |

The cost is my own sum from the token log. I ran it on a flat monthly plan. The video says 553 things because my counter took one off when a sound was removed.

Honeyspoon was made with DeepSeek V4.1 Flash and Hermes Agent 0.21.2. This repo uses the public Hermes image v1.1.2, so yours will behave a little differently. It will build something else anyway.

## Change it

| File | What it does |
|---|---|
| `box/SOUL.md` | The AI's character and taste. Start here. |
| `box/GUIDE.md` | Everything it is allowed to order |
| `foreman.mjs` | The rules, the brief for each shift, the limits |
| `page/` | The page that draws the island |
| `honeyspoon/` | The full building log, the diary and the notes it left for itself |
| `.env` | Your key, the model and when to stop |

Any model with an OpenAI-style chat API and tool calls should work. I have only run it with DeepSeek V4.1 Flash on an OpenCode Go plan.

## Good to know

- It stops at whichever limit in `.env` comes first. Set a spending limit with your model provider too.
- If you restart the builder it loses its notes, but the island is safe.
- The page only opens on your own computer until you run `./share.sh`. That uses a free [Cloudflare quick tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/trycloudflare/): no account, a new address each time, meant for showing friends and not for big crowds. People with the link can look but not change anything.
- The AI writes the words on the island by itself. Have a look before you share it.

## Thanks

[Hermes Agent](https://github.com/NousResearch/hermes-agent) by Nous Research, and [DeepSeek](https://www.deepseek.com).

The code, and everything the AI made for Honeyspoon, is under the [MIT licence](LICENSE). The ready-made pictures in `page/art/` come from my own game and are [only for use with this project](page/art/LICENSE.md).
