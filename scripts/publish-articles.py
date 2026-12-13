"""Publish files to GitHub main and wait for Cloudflare Workers Builds.

Usage (preferred, auto commit message - no quotes / no '&' so the
automation permission grant `command(python D:\\TradeSite\\arclift-site-fix\\scripts\\publish-articles.py)`
matches cleanly):

    python D:\\TradeSite\\arclift-site-fix\\scripts\\publish-articles.py src/content/blog/a.md src/content/blog/b.md docs/arclift-daily-content-queue.md

Legacy usage (still supported):

    python publish-articles.py "<commit message>" <rel_path_1> [rel_path_2 ...]
"""
import base64
import glob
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
def _find_node():
    candidates = [os.environ.get("ARCLIFT_NODE", ""), shutil.which("node") or "", r"C:\Program Files\nodejs\node.exe"]
    candidates += sorted(
        glob.glob(r"C:\Users\Administrator\AppData\Local\OpenAI\Codex\runtimes\cua_node\*\bin\node.exe"),
        key=os.path.getmtime,
        reverse=True,
    )
    for c in candidates:
        if c and os.path.isfile(c):
            return c
    raise RuntimeError("node.exe not found (set ARCLIFT_NODE env var to its full path)")


NODE = _find_node()
REVIEW_SCRIPT = os.path.join(ROOT, "scripts", "review-article-quality.mjs")
LOCAL_PROXY = ("127.0.0.1", 7897)

for stream in (sys.stdout, sys.stderr):
    if hasattr(stream, "reconfigure"):
        stream.reconfigure(encoding="utf-8", errors="replace")


def looks_like_path(arg):
    a = arg.replace("\\", "/")
    return "/" in a and os.path.isfile(os.path.join(ROOT, a.replace("/", os.sep)))


args = sys.argv[1:]
if not args:
    print(__doc__)
    sys.exit(1)

if looks_like_path(args[0]):
    FILES = [p.replace("\\", "/") for p in args]
    COMMIT_MSG = None
else:
    if len(args) < 2:
        print(__doc__)
        sys.exit(1)
    COMMIT_MSG = args[0]
    FILES = [p.replace("\\", "/") for p in args[1:]]

for rel in FILES:
    if not os.path.isfile(os.path.join(ROOT, rel.replace("/", os.sep))):
        print(f"PUBLISH_BLOCKED: file not found: {rel}", file=sys.stderr)
        sys.exit(1)

blog_files = [f for f in FILES if f.startswith("src/content/blog/") and f.endswith(".md")]
if COMMIT_MSG is None:
    slugs = [os.path.splitext(os.path.basename(f))[0] for f in blog_files]
    COMMIT_MSG = ("content(daily): publish " + " and ".join(slugs)) if slugs else "chore: update site files"

# ---------------------------------------------------------------- quality gate
if blog_files:
    res = subprocess.run(
        [NODE, REVIEW_SCRIPT] + blog_files,
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if res.stdout:
        print(res.stdout.strip())
    if res.stderr:
        print(res.stderr.strip(), file=sys.stderr)
    if res.returncode != 0:
        print("PUBLISH_BLOCKED: Article quality review gate failed. Fix all issues before publishing.", file=sys.stderr)
        sys.exit(3)

with open(CRED, "r", encoding="utf-8") as f:
    m = re.search(r"(?m)^GITHUB_TOKEN=(.+)$", f.read())
    if not m:
        raise RuntimeError("GITHUB_TOKEN not found in credentials file")
    TOKEN = m.group(1).strip()


# ------------------------------------------------------- resilient networking
def _port_open(host, port):
    try:
        with socket.create_connection((host, port), timeout=1.5):
            return True
    except OSError:
        return False


def _build_openers():
    openers = [("system", urllib.request.build_opener())]
    if _port_open(*LOCAL_PROXY):
        p = f"http://{LOCAL_PROXY[0]}:{LOCAL_PROXY[1]}"
        openers.append(("local-proxy", urllib.request.build_opener(urllib.request.ProxyHandler({"http": p, "https": p}))))
    openers.append(("direct", urllib.request.build_opener(urllib.request.ProxyHandler({}))))
    return openers


OPENERS = _build_openers()
_preferred = 0


def api(method, path, payload=None, attempts=4):
    global _preferred
    url = f"https://api.github.com/repos/{REPO}{path}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    last_err = None
    for attempt in range(attempts):
        order = OPENERS[_preferred:] + OPENERS[:_preferred]
        for idx, (name, opener) in enumerate(order):
            req = urllib.request.Request(
                url,
                data=data,
                method=method,
                headers={
                    "Authorization": f"Bearer {TOKEN}",
                    "Accept": "application/vnd.github+json",
                    "User-Agent": "arclift-daily-publisher",
                    "Content-Type": "application/json",
                },
            )
            try:
                with opener.open(req, timeout=30) as resp:
                    _preferred = OPENERS.index((name, opener))
                    return json.loads(resp.read().decode("utf-8"))
            except urllib.error.HTTPError as e:
                if e.code in (500, 502, 503, 504):
                    last_err = e
                    continue
                body = e.read().decode("utf-8", "replace")[:500]
                raise RuntimeError(f"GitHub API {method} {path} -> HTTP {e.code}: {body}") from e
            except (urllib.error.URLError, ssl.SSLError, ConnectionError, socket.timeout, TimeoutError) as e:
                last_err = e
                print(f"[net] {method} {path} via {name} failed: {e}", file=sys.stderr)
                continue
        time.sleep(3 * (attempt + 1))
    raise RuntimeError(f"Network failure after retries for {method} {path}: {last_err}")


# --------------------------------------------------------------------- publish
ref = api("GET", "/git/ref/heads/main")
head_sha = ref["object"]["sha"]
base_tree = api("GET", f"/git/commits/{head_sha}")["tree"]["sha"]

tree_entries = []
for rel in FILES:
    with open(os.path.join(ROOT, rel.replace("/", os.sep)), "rb") as fh:
        raw = fh.read()
    blob = api("POST", "/git/blobs", {"content": base64.b64encode(raw).decode("ascii"), "encoding": "base64"})
    tree_entries.append({"path": rel, "mode": "100644", "type": "blob", "sha": blob["sha"]})

new_tree = api("POST", "/git/trees", {"base_tree": base_tree, "tree": tree_entries})
if new_tree["sha"] == base_tree:
    print(f"NOTHING_TO_PUBLISH: all files already identical on main ({head_sha})")
    sys.exit(0)

new_commit = api("POST", "/git/commits", {"message": COMMIT_MSG, "tree": new_tree["sha"], "parents": [head_sha]})
api("PATCH", "/git/refs/heads/main", {"sha": new_commit["sha"]})
sha = new_commit["sha"]
print(f"PUSHED_SHA={sha}")
print(f"COMMIT_MSG={COMMIT_MSG}")

for i in range(48):
    time.sleep(5)
    try:
        runs = api("GET", f"/commits/{sha}/check-runs").get("check_runs", [])
    except RuntimeError as e:
        print(f"[poll] {e}", file=sys.stderr)
        continue
    for r in runs:
        if "Workers Builds" in r.get("name", ""):
            st, conc = r.get("status"), r.get("conclusion")
            print(f"[{(i + 1) * 5}s] {r['name']}: status={st}, conclusion={conc}")
            if st == "completed":
                sys.exit(0 if conc == "success" else 2)

print("TIMEOUT waiting for Cloudflare Workers Builds (commit is pushed; check Cloudflare dashboard)")
sys.exit(1)
