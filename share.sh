#!/bin/sh
# Gives you a live link to send to friends, so they can watch too. They can look, not touch.
#   ./share.sh        make the link        ./share.sh stop     close it
cd "$(dirname "$0")" || exit 1
if [ "$1" = stop ]; then docker compose --profile share rm -sf share >/dev/null 2>&1; echo "The link is closed."; exit 0; fi
curl -fs -o /dev/null http://localhost:8090/ || { echo "STOPPED: the island is not running. Run ./start.sh first."; exit 1; }
docker compose --profile share rm -sf share >/dev/null 2>&1; docker compose --profile share up -d share >/dev/null 2>&1 || { echo "STOPPED: could not start the link. Look at: docker compose --profile share up share"; exit 1; }
i=0; while [ $i -lt 40 ]; do
  link=$(docker compose --profile share logs share 2>/dev/null | grep -oE 'https://[a-z0-9]+(-[a-z0-9]+)+\.trycloudflare\.com' | head -1)
  [ -n "$link" ] && break
  i=$((i+1)); sleep 1
done
[ -n "$link" ] || { echo "STOPPED: no link came. Look at: docker compose --profile share logs share"; exit 1; }
# A new address takes up to a minute to work everywhere. Opening it too early makes it look broken, so wait.
echo "Got a link, waiting for it to wake up (about a minute)..."; sleep 30; i=0
until curl -s -m 8 "https://dns.google/resolve?name=${link#https://}&type=A" | grep -q '"Status":0'; do i=$((i+1)); [ $i -gt 15 ] && { echo "The link is slow today. Wait a few minutes before you open it."; break; }; sleep 5; done
echo "LIVE: $link"; echo "Anybody with this link can watch, until you run: ./share.sh stop"
