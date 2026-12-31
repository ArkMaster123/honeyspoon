# Runs one shift of Hermes after another. Hermes cannot change this file.
import subprocess, time, urllib.request
while True:
    try:
        with urllib.request.urlopen("http://foreman:8080/next", timeout=30) as r: t = r.read().decode()
    except Exception as e: print("no foreman:", e, flush=True); time.sleep(10); continue
    if not t: time.sleep(5); continue
    print("== shift", time.strftime("%H:%M:%S"), flush=True)
    try: subprocess.run(["hermes", "chat", "-Q", "--yolo", "-t", "terminal,file,todo,memory,skills", "--max-turns", "75", "-q", t], cwd="/work", timeout=2400, stdin=subprocess.DEVNULL)
    except subprocess.TimeoutExpired: print("== shift was too long, stopped", flush=True)
    time.sleep(3)
