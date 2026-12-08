import base64
import json
import os
import re
import subprocess
import sys
import time
import urllib.request

ROOT = r"D:\TradeSite\arclift-site-fix"
CRED = r"D:\ARCLIFT-更新SOP与凭据-2026-10-02.txt"
REPO = "leelogly120/tradesite-industrial"
NODE = r"C:\Users\Administrator\AppData\Local\OpenAI\Codex\runtimes\cua_node\76f5b5935a63c7ba\bin\node.exe"
REVIEW_SCRIPT = os.path.join(ROOT, "scripts", "review-article-quality.mjs")

if len(sys.argv) < 3:
    print("Usage: python publish-articles.py <commit_message> <rel_path_1> [rel_path_2 ...]")
    sys.exit(1)

COMMIT_MSG = sys.argv[1]
FILES = [p.replace("\\", "/") for p in sys.argv[2:]]

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(errors="replace")

# Mandatory Pre-Publish Quality Gate for every blog article
blog_files = [f for f in FILES if f.startswith("src/content/blog/") and f.endswith(".md")]
if blog_files:
    gate_cmd = [NODE, REVIEW_SCRIPT] + blog_files
    res = subprocess.run(
        gate_cmd,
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


def api(method, path, payload=None):
    url = f"https://api.github.com/repos/{REPO}{path}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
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
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


ref = api("GET", "/git/ref/heads/main")
head_sha = ref["object"]["sha"]
commit = api("GET", f"/git/commits/{head_sha}")
base_tree = commit["tree"]["sha"]

tree_entries = []
for rel in FILES:
    full = os.path.join(ROOT, rel.replace("/", os.sep))
    if not os.path.isfile(full):
        raise FileNotFoundError(f"File not found: {full}")
    with open(full, "rb") as fh:
        raw = fh.read()
    blob = api(
        "POST",
        "/git/blobs",
        {"content": base64.b64encode(raw).decode("ascii"), "encoding": "base64"},
    )
    tree_entries.append({"path": rel, "mode": "100644", "type": "blob", "sha": blob["sha"]})

new_tree = api("POST", "/git/trees", {"base_tree": base_tree, "tree": tree_entries})
new_commit = api(
    "POST",
    "/git/commits",
    {"message": COMMIT_MSG, "tree": new_tree["sha"], "parents": [head_sha]},
)
api("PATCH", "/git/refs/heads/main", {"sha": new_commit["sha"]})
sha = new_commit["sha"]
print(f"PUSHED_SHA={sha}")

for i in range(36):
    time.sleep(5)
    runs = api("GET", f"/commits/{sha}/check-runs").get("check_runs", [])
    for r in runs:
        if "Workers Builds" in r.get("name", ""):
            st = r.get("status")
            conc = r.get("conclusion")
            print(f"[{(i + 1) * 5}s] {r['name']}: status={st}, conclusion={conc}")
            if st == "completed":
                sys.exit(0 if conc == "success" else 2)

print("TIMEOUT waiting for Cloudflare Workers Builds")
sys.exit(1)
