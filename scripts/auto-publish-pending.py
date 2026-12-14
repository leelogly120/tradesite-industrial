"""ARCLIFT auto-publish safety net (runs from Windows Task Scheduler, no AI involved).

Every run it:
  1. Finds blog articles that are marked `[x]` in docs/arclift-daily-content-queue.md,
     exist locally, but are missing or different on GitHub main.
  2. If none -> logs "NOTHING_PENDING" and exits 0.
  3. Otherwise runs the full Astro build + scripts/audit-build.mjs (must pass),
     then calls scripts/publish-articles.py (which re-runs the article quality
     gate, pushes to GitHub main and waits for Cloudflare Workers Builds).

Log file: D:\\TradeSite\\arclift-site-fix\\logs\\auto-publish.log
Manual run: python D:\\TradeSite\\arclift-site-fix\\scripts\\auto-publish-pending.py [--dry-run]
"""
import datetime
import glob
import hashlib
import json
import os
import re
import shutil
import socket
import ssl
import subprocess
import sys
import time
import urllib.error
import urllib.request

ROOT = r"D:\TradeSite\arclift-site-fix"
CRED = r"D:\ARCLIFT-更新SOP与凭据-2026-10-02.txt"
REPO = "leelogly120/tradesite-industrial"
QUEUE_REL = "docs/arclift-daily-content-queue.md"
LOG_DIR = os.path.join(ROOT, "logs")
LOG_FILE = os.path.join(LOG_DIR, "auto-publish.log")
LOCK_FILE = os.path.join(LOG_DIR, "auto-publish.lock")
LOCAL_PROXY = ("127.0.0.1", 7897)
DRY_RUN = "--dry-run" in sys.argv

os.makedirs(LOG_DIR, exist_ok=True)
for stream in (sys.stdout, sys.stderr):
    if hasattr(stream, "reconfigure"):
        stream.reconfigure(encoding="utf-8", errors="replace")


def log(msg):
    line = f"[{datetime.datetime.now():%Y-%m-%d %H:%M:%S}] {msg}"
    print(line, flush=True)
    with open(LOG_FILE, "a", encoding="utf-8") as fh:
        fh.write(line + "\n")


def find_node():
    candidates = [os.environ.get("ARCLIFT_NODE", "")]
    which = shutil.which("node")
    if which:
        candidates.append(which)
    candidates += [r"C:\Program Files\nodejs\node.exe"]
    codex = sorted(
        glob.glob(r"C:\Users\Administrator\AppData\Local\OpenAI\Codex\runtimes\cua_node\*\bin\node.exe"),
        key=os.path.getmtime,
        reverse=True,
    )
    candidates += codex
    for c in candidates:
        if c and os.path.isfile(c):
            return c
    raise RuntimeError("node.exe not found (set ARCLIFT_NODE env var to its full path)")


# ------------------------------------------------------------------ network
def _port_open(host, port):
    try:
        with socket.create_connection((host, port), timeout=1.5):
            return True
    except OSError:
        return False


OPENERS = [("system", urllib.request.build_opener())]
if _port_open(*LOCAL_PROXY):
    _p = f"http://{LOCAL_PROXY[0]}:{LOCAL_PROXY[1]}"
    OPENERS.append(("local-proxy", urllib.request.build_opener(urllib.request.ProxyHandler({"http": _p, "https": _p}))))
OPENERS.append(("direct", urllib.request.build_opener(urllib.request.ProxyHandler({}))))

with open(CRED, "r", encoding="utf-8") as f:
    _m = re.search(r"(?m)^GITHUB_TOKEN=(.+)$", f.read())
    if not _m:
        raise RuntimeError("GITHUB_TOKEN not found in credentials file")
    TOKEN = _m.group(1).strip()


def gh_get(path, attempts=4):
    url = f"https://api.github.com/repos/{REPO}{path}"
    last = None
    for attempt in range(attempts):
        for name, opener in OPENERS:
            req = urllib.request.Request(url, headers={
                "Authorization": f"Bearer {TOKEN}",
                "Accept": "application/vnd.github+json",
                "User-Agent": "arclift-auto-publisher",
            })
            try:
                with opener.open(req, timeout=30) as resp:
                    return json.loads(resp.read().decode("utf-8"))
            except urllib.error.HTTPError as e:
                if e.code >= 500:
                    last = e
                    continue
                raise
            except (urllib.error.URLError, ssl.SSLError, ConnectionError, socket.timeout, TimeoutError) as e:
                last = e
                continue
        time.sleep(3 * (attempt + 1))
    raise RuntimeError(f"GitHub unreachable: {last}")


def git_blob_sha(path):
    with open(path, "rb") as fh:
        data = fh.read()
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


# --------------------------------------------------------------------- main
def pending_files():
    with open(os.path.join(ROOT, QUEUE_REL), "r", encoding="utf-8") as fh:
        queue = fh.read()
    done_slugs = re.findall(r"^- \[x\][^`\n]*`([a-z0-9-]+)`", queue, flags=re.M | re.I)

    head = gh_get("/git/ref/heads/main")["object"]["sha"]
    tree_sha = gh_get(f"/git/commits/{head}")["tree"]["sha"]
    tree = gh_get(f"/git/trees/{tree_sha}?recursive=1")
    remote = {t["path"]: t["sha"] for t in tree.get("tree", []) if t.get("type") == "blob"}

    pending = []
    for slug in done_slugs:
        rel = f"src/content/blog/{slug}.md"
        full = os.path.join(ROOT, rel.replace("/", os.sep))
        if not os.path.isfile(full):
            continue
        with open(full, "r", encoding="utf-8") as fh:
            head_txt = fh.read(2000)
        if re.search(r"(?m)^draft:\s*true\s*$", head_txt):
            continue
        if remote.get(rel) != git_blob_sha(full):
            pending.append(rel)

    queue_full = os.path.join(ROOT, QUEUE_REL.replace("/", os.sep))
    queue_changed = remote.get(QUEUE_REL) != git_blob_sha(queue_full)
    return pending, queue_changed, head


def run(cmd, label):
    log(f"RUN {label}: {' '.join(cmd)}")
    res = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
    tail = (res.stdout or "").strip().splitlines()[-25:] + (res.stderr or "").strip().splitlines()[-25:]
    for line in tail:
        log(f"  | {line}")
    log(f"EXIT {label}: {res.returncode}")
    return res.returncode


def main():
    if os.path.exists(LOCK_FILE) and time.time() - os.path.getmtime(LOCK_FILE) < 3600:
        log("SKIP: another auto-publish run is in progress (lock < 1h old)")
        return 0
    with open(LOCK_FILE, "w") as fh:
        fh.write(str(os.getpid()))
    try:
        pending, queue_changed, head = pending_files()
        log(f"GitHub main={head[:8]}; pending articles={len(pending)}; queue changed={queue_changed}")
        for p in pending:
            log(f"  pending: {p}")
        if not pending:
            log("NOTHING_PENDING: every [x] article in the queue is already live.")
            return 0
        if DRY_RUN:
            log("DRY_RUN: stopping before build/publish.")
            return 0

        node = find_node()
        if run([node, r"node_modules\astro\bin\astro.mjs", "build"], "astro build") != 0:
            log("ABORT: astro build failed - nothing pushed.")
            return 4
        if run([node, r"scripts\optimize-build-images.mjs"], "optimize-build-images") != 0:
            log("ABORT: optimize-build-images failed - nothing pushed.")
            return 5
        if run([node, r"scripts\audit-build.mjs"], "audit-build") != 0:
            log("ABORT: build audit failed - nothing pushed.")
            return 6

        files = pending + [QUEUE_REL]
        code = run([node, os.path.join(ROOT, "scripts", "publish-articles.mjs")] + files, "publish")
        log("DONE: published successfully." if code == 0 else f"FAILED: publisher exit code {code}")
        return code
    except Exception as e:  # noqa: BLE001
        log(f"ERROR: {type(e).__name__}: {e}")
        return 9
    finally:
        try:
            os.remove(LOCK_FILE)
        except OSError:
            pass


if __name__ == "__main__":
    sys.exit(main())
