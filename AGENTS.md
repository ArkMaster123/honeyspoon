# For AI agents: how to set this up for your person

Your person sent you this repo because they want an AI to build them an island. Follow these steps in order. Do not redesign anything.

## 1. Pick the place
Use the machine you can run commands on: their computer or their server. You need Docker with Compose, about 5 GB of free disk and 2 GB of free memory.

- **No Docker, but Node 20 or newer:** you can still show them the finished island. Run `node serve.mjs`, give them http://localhost:8090, and say that growing their own needs Docker. Ask before you install Docker.
- **You cannot run commands at all:** say so, and give them the three commands from the README.

## 2. Get the code
```bash
git clone https://github.com/ArkMaster123/honeyspoon && cd honeyspoon
cp .env.example .env && chmod 600 .env
```

## 3. The key
The island needs one model key in `.env`, as `MODEL_KEY=`.

- Ask your person for a key, or ask if you may use one that is already there. Never take a key without asking.
- Best: they put it in `.env` themselves. Never print it, log it, commit it or repeat it in chat.
- The defaults are for DeepSeek's own API. For another provider, change `MODEL_URL` and `MODEL` too.

**Tell them the cost before you start.** Honeyspoon used 38.7 million tokens, about $2.30 at DeepSeek's peak prices in December 2026. Other models can cost far more. For a cheap first try, set `SHIFTS=2` in `.env`.

## 4. Start
```bash
./start.sh
```
It checks Docker and the key, then starts everything. It prints `RUNNING` when it worked, or `STOPPED:` and the reason. Fix that one thing and run it again.

## 5. Check that it builds
Wait 10 minutes, then run `./status.sh`. Good: `model calls` is above 0, and `things` or `waiting to be built` is above 0. An empty sea for the first 5 to 10 minutes is normal, do not restart it. If `model calls` is still 0 after 10 minutes, read `docker compose logs --tail 50`.

## 6. Show them
- **Same computer:** http://localhost:8090
- **A server, or their phone, or friends:** ask if a public link is fine. Anybody with the link can watch, nobody can change anything. If yes, run `./share.sh` and send them the address after `LIVE:`. Close it with `./share.sh stop`.
- **A server, but no public link:** give them this to run on their own computer, then http://localhost:8090 works there:
  ```bash
  ssh -N -L 8090:localhost:8090 USER@SERVER
  ```

**Watching it is the whole point**, so do not finish without giving them a way to look.

Then tell them, in your own words: it is running, it stops by itself, how to stop it early (`docker compose stop builder`), and that in the morning **Play from the start** shows the whole night again.

## 7. In the morning
Run `./status.sh`. Tell them the island's name, how many things it has, and the strangest thing in the diary.

## Do not
- Do not tell the builder what to build, unless your person asks. The surprise is the point.
- Do not build the island yourself or edit `page/` to add things. The AI in the box does that.
- Do not give the builder internet, the key or more rights.
- Do not run `docker compose down -v` without asking. It deletes the island.
