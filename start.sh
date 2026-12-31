#!/bin/sh
# Checks everything, starts the island, and tells you in plain words if something is missing. Safe to run again.
cd "$(dirname "$0")" || exit 1
say() { printf '%s\n' "$*"; }; stop() { say "STOPPED: $*"; exit 1; }
command -v docker >/dev/null 2>&1 || stop "Docker is not installed. Get it at https://docs.docker.com/get-started/get-docker/"
docker info >/dev/null 2>&1 || stop "Docker is installed but not running, or this user may not use it. Open Docker Desktop, or on a server run: sudo systemctl start docker"
docker compose version >/dev/null 2>&1 || stop "Docker Compose is missing. See https://docs.docker.com/compose/install/"
[ -f .env ] || { (umask 077; cp .env.example .env); say "Made the file .env for you."; }
grep -qE '^MODEL_KEY=.+' .env || stop "Put your model key after MODEL_KEY= in the file .env, then run ./start.sh again. You can get one at https://platform.deepseek.com/api_keys"
val() { sed -n "s/^$1=//p" .env | tail -1; }
# Ask the model for one word, so a bad key shows up now and not at 3 in the morning.
say "Checking your key..."
code=$(printf 'header = "authorization: Bearer %s"\n' "$(val MODEL_KEY)" | curl -sS -m 60 -o /dev/null -w '%{http_code}' -K - -A honeyspoon -H 'x-opencode-session: honeyspoon-check' -H 'content-type: application/json' -d "{\"model\":\"$(val MODEL)\",\"max_tokens\":50,\"messages\":[{\"role\":\"user\",\"content\":\"Say hi\"}]}" "$(val MODEL_URL)/chat/completions" 2>/dev/null)
case "$code" in 200) say "Key works.";; 401|403) stop "The key was refused ($code). Check MODEL_KEY and MODEL_URL in .env.";; 402) stop "The key works but the account has no credit (402).";; 429) stop "The model says you have used too much for now (429). Try later.";; *) stop "The model did not answer properly (code $code). Check MODEL_URL and MODEL in .env, and your internet.";; esac
say "Starting. The first time this downloads about 1.5 GB."
docker compose up -d || stop "Docker could not start it. The reason is in the lines above."
i=0; until curl -fs -o /dev/null http://localhost:8090/; do i=$((i+1)); [ $i -gt 30 ] && stop "The page did not open. Look at: docker compose logs foreman"; sleep 1; done
say "RUNNING. Open http://localhost:8090"
say "The sea stays empty for the first 5 to 10 minutes while the AI has its idea. See how it is going with: ./status.sh"
