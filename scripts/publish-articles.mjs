/**
 * ARCLIFT Node.js Publisher (runs under the pre-approved node.exe grant in unattended automations).
 *
 * Preferred usage (no quotes, no '&'):
 *   C:\Users\Administrator\AppData\Local\OpenAI\Codex\runtimes\cua_node\76f5b5935a63c7ba\bin\node.exe D:\TradeSite\arclift-site-fix\scripts\publish-articles.mjs src/content/blog/a.md src/content/blog/b.md docs/arclift-daily-content-queue.md
 *
 * Options:
 *   --dry-run   Verify quality gate + GitHub diff without creating a commit
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import tls from 'node:tls';

const ROOT = 'D:\\TradeSite\\arclift-site-fix';
const CRED = 'D:\\ARCLIFT-更新SOP与凭据-2026-10-02.txt';
const REPO = 'leelogly120/tradesite-industrial';
const QUEUE_REL = 'docs/arclift-daily-content-queue.md';
const REVIEW_SCRIPT = path.join(ROOT, 'scripts', 'review-article-quality.mjs');
const LOCAL_PROXY = { host: '127.0.0.1', port: 7897 };

const rawArgs = process.argv.slice(2);
const DRY_RUN = rawArgs.includes('--dry-run');
const posArgs = rawArgs.filter((a) => !a.startsWith('--'));

if (posArgs.length === 0) {
  console.error('Usage: node scripts/publish-articles.mjs [commit_message] <rel_path_1> [rel_path_2 ...] [--dry-run]');
  process.exit(1);
}

function looksLikeRepoFile(arg) {
  const norm = arg.replace(/\\/g, '/');
  const full = path.join(ROOT, ...norm.split('/'));
  return fs.existsSync(full) && fs.statSync(full).isFile();
}

let commitMsg = null;
let inputFiles = [];
if (looksLikeRepoFile(posArgs[0])) {
  inputFiles = posArgs.map((p) => p.replace(/\\/g, '/'));
} else {
  if (posArgs.length < 2) {
    console.error('ERROR: commit message provided without file paths.');
    process.exit(1);
  }
  commitMsg = posArgs[0];
  inputFiles = posArgs.slice(1).map((p) => p.replace(/\\/g, '/'));
}

for (const rel of inputFiles) {
  const full = path.join(ROOT, ...rel.split('/'));
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
    console.error(`PUBLISH_BLOCKED: file not found: ${rel}`);
    process.exit(1);
  }
}

const credText = fs.readFileSync(CRED, 'utf-8');
const tokenMatch = credText.match(/^GITHUB_TOKEN=(.+)$/m);
if (!tokenMatch) {
  console.error('PUBLISH_BLOCKED: GITHUB_TOKEN not found in credentials file');
  process.exit(1);
}
const TOKEN = tokenMatch[1].trim();

function gitBlobSha(buf) {
  const header = Buffer.from(`blob ${buf.length}\0`, 'utf-8');
  return crypto.createHash('sha1').update(header).update(buf).digest('hex');
}

function checkPortOpen(host, port, timeoutMs = 1500) {
  return new Promise((resolve) => {
    const sock = net.connect({ host, port });
    const done = (ok) => {
      sock.destroy();
      resolve(ok);
    };
    sock.setTimeout(timeoutMs);
    sock.once('connect', () => done(true));
    sock.once('timeout', () => done(false));
    sock.once('error', () => done(false));
  });
}

class HttpConnectAgent extends https.Agent {
  constructor(proxy) {
    super({ keepAlive: false });
    this.proxy = proxy;
  }
  createConnection(options, callback) {
    const targetHost = options.servername || options.host || 'api.github.com';
    const targetPort = options.port || 443;
    const connectReq = http.request({
      host: this.proxy.host,
      port: this.proxy.port,
      method: 'CONNECT',
      path: `${targetHost}:${targetPort}`,
      headers: { Host: `${targetHost}:${targetPort}` },
      timeout: 15000,
    });
    connectReq.once('connect', (res, socket, head) => {
      if (res.statusCode !== 200) {
        socket.destroy();
        callback(new Error(`Proxy CONNECT HTTP ${res.statusCode}`));
        return;
      }
      if (head && head.length > 0) socket.unshift(head);
      const tlsSock = tls.connect(
        {
          socket,
          servername: targetHost,
        },
        () => callback(null, tlsSock),
      );
      tlsSock.once('error', (err) => callback(err));
    });
    connectReq.once('timeout', () => connectReq.destroy(new Error('Proxy CONNECT timeout')));
    connectReq.once('error', (err) => callback(err));
    connectReq.end();
  }
}

function httpsJsonRequest(method, apiPath, bodyBuf, agent = undefined) {
  return new Promise((resolve, reject) => {
    const headers = {
      Host: 'api.github.com',
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'arclift-node-publisher',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (bodyBuf) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = bodyBuf.length;
    }
    const req = https.request(
      {
        hostname: 'api.github.com',
        port: 443,
        method,
        path: apiPath,
        agent,
        timeout: 30000,
        headers,
      },
      (ghRes) => {
        const chunks = [];
        ghRes.on('data', (c) => chunks.push(c));
        ghRes.on('end', () => {
          resolve({
            status: ghRes.statusCode || 0,
            text: Buffer.concat(chunks).toString('utf-8'),
          });
        });
      },
    );
    req.once('timeout', () => req.destroy(new Error('GitHub HTTPS timeout')));
    req.once('error', reject);
    if (bodyBuf) req.write(bodyBuf);
    req.end();
  });
}

function requestViaProxy(method, apiPath, bodyBuf, proxy) {
  return httpsJsonRequest(method, apiPath, bodyBuf, new HttpConnectAgent(proxy));
}

function requestDirect(method, apiPath, bodyBuf) {
  return httpsJsonRequest(method, apiPath, bodyBuf, new https.Agent({ keepAlive: false }));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const proxyAvailable = await checkPortOpen(LOCAL_PROXY.host, LOCAL_PROXY.port);
  const transports = proxyAvailable
    ? [
        { name: 'local-proxy', fn: (m, p, b) => requestViaProxy(m, p, b, LOCAL_PROXY) },
        { name: 'direct', fn: requestDirect },
      ]
    : [{ name: 'direct', fn: requestDirect }];

  async function api(method, subPath, payload = null, attempts = 4) {
    const fullPath = `/repos/${REPO}${subPath}`;
    const bodyBuf = payload !== null ? Buffer.from(JSON.stringify(payload), 'utf-8') : null;
    let lastErr = null;
    for (let attempt = 0; attempt < attempts; attempt++) {
      for (const t of transports) {
        try {
          const res = await t.fn(method, fullPath, bodyBuf);
          if (res.status >= 200 && res.status < 300) {
            return JSON.parse(res.text);
          }
          if (res.status >= 500) {
            lastErr = new Error(`HTTP ${res.status}: ${res.text.slice(0, 300)}`);
            continue;
          }
          throw new Error(`GitHub API ${method} ${subPath} -> HTTP ${res.status}: ${res.text.slice(0, 400)}`);
        } catch (err) {
          if (String(err.message || '').startsWith('GitHub API ')) throw err;
          lastErr = err;
          console.error(`[net] ${method} ${subPath} via ${t.name} failed: ${err.message}`);
        }
      }
      await sleep(3000 * (attempt + 1));
    }
    throw new Error(`Network failure after retries for ${method} ${subPath}: ${lastErr?.message || lastErr}`);
  }

  // Fetch remote tree so we can auto-include any [x] queue backlog & skip unchanged files
  const ref = await api('GET', '/git/ref/heads/main');
  const headSha = ref.object.sha;
  const headCommit = await api('GET', `/git/commits/${headSha}`);
  const baseTreeSha = headCommit.tree.sha;
  const treeResp = await api('GET', `/git/trees/${baseTreeSha}?recursive=1`);
  const remoteShas = new Map(
    (treeResp.tree || []).filter((t) => t.type === 'blob').map((t) => [t.path, t.sha]),
  );

  const fileSet = new Set(inputFiles);
  if (fileSet.has(QUEUE_REL)) {
    const queueRaw = fs.readFileSync(path.join(ROOT, ...QUEUE_REL.split('/')), 'utf-8');
    for (const m of queueRaw.matchAll(/^- \[x\][^`\n]*`([a-z0-9-]+)`/gim)) {
      const rel = `src/content/blog/${m[1]}.md`;
      const full = path.join(ROOT, ...rel.split('/'));
      if (!fs.existsSync(full)) continue;
      const headTxt = fs.readFileSync(full, 'utf-8').slice(0, 2000);
      if (/^draft:\s*true\s*$/m.test(headTxt)) continue;
      const buf = fs.readFileSync(full);
      if (remoteShas.get(rel) !== gitBlobSha(buf)) {
        fileSet.add(rel);
      }
    }
  }

  const allFiles = [...fileSet];
  const blogFiles = allFiles.filter((f) => f.startsWith('src/content/blog/') && f.endsWith('.md'));

  // Mandatory Pre-Publish Quality Gate
  if (blogFiles.length > 0) {
    const gate = spawnSync(process.execPath, [REVIEW_SCRIPT, ...blogFiles], {
      cwd: ROOT,
      encoding: 'utf-8',
    });
    if (gate.stdout) console.log(gate.stdout.trim());
    if (gate.stderr) console.error(gate.stderr.trim());
    if (gate.status !== 0) {
      console.error('PUBLISH_BLOCKED: Article quality review gate failed. Fix all issues before publishing.');
      process.exit(3);
    }
  }

  const changedFiles = allFiles.filter((rel) => {
    const buf = fs.readFileSync(path.join(ROOT, ...rel.split('/')));
    return remoteShas.get(rel) !== gitBlobSha(buf);
  });

  if (changedFiles.length === 0) {
    console.log(`NOTHING_TO_PUBLISH: all ${allFiles.length} file(s) already identical on main (${headSha})`);
    process.exit(0);
  }

  if (!commitMsg) {
    const changedBlogs = changedFiles
      .filter((f) => f.startsWith('src/content/blog/') && f.endsWith('.md'))
      .map((f) => path.basename(f, '.md'));
    const today = new Date().toISOString().slice(0, 10);
    if (changedBlogs.length > 2) {
      commitMsg = `content(daily): publish ${changedBlogs.length} B2B buyer guides (${today})\n\n${changedBlogs.map((s) => `- ${s}`).join('\n')}`;
    } else if (changedBlogs.length > 0) {
      commitMsg = `content(daily): publish ${changedBlogs.join(' and ')}`;
    } else {
      commitMsg = `chore: sync ${changedFiles.join(', ')}`;
    }
  }

  if (DRY_RUN) {
    console.log(`DRY_RUN_OK: head=${headSha.slice(0, 8)} changed=${changedFiles.length} msg="${commitMsg}"`);
    for (const f of changedFiles) console.log(`  ~ ${f}`);
    process.exit(0);
  }

  const treeEntries = [];
  for (const rel of changedFiles) {
    const raw = fs.readFileSync(path.join(ROOT, ...rel.split('/')));
    const blob = await api('POST', '/git/blobs', {
      content: raw.toString('base64'),
      encoding: 'base64',
    });
    treeEntries.push({ path: rel, mode: '100644', type: 'blob', sha: blob.sha });
  }

  const newTree = await api('POST', '/git/trees', {
    base_tree: baseTreeSha,
    tree: treeEntries,
  });
  const newCommit = await api('POST', '/git/commits', {
    message: commitMsg,
    tree: newTree.sha,
    parents: [headSha],
  });
  await api('PATCH', '/git/refs/heads/main', { sha: newCommit.sha });

  const sha = newCommit.sha;
  console.log(`PUSHED_SHA=${sha}`);
  console.log(`COMMIT_MSG=${commitMsg}`);

  for (let i = 0; i < 48; i++) {
    await sleep(5000);
    try {
      const runs = (await api('GET', `/commits/${sha}/check-runs`)).check_runs || [];
      for (const r of runs) {
        if ((r.name || '').includes('Workers Builds')) {
          console.log(`[${(i + 1) * 5}s] ${r.name}: status=${r.status}, conclusion=${r.conclusion}`);
          if (r.status === 'completed') {
            process.exit(r.conclusion === 'success' ? 0 : 2);
          }
        }
      }
    } catch (err) {
      console.error(`[poll] ${err.message}`);
    }
  }

  console.log('TIMEOUT waiting for Cloudflare Workers Builds (commit is pushed; check Cloudflare dashboard)');
  process.exit(1);
}

main().catch((err) => {
  console.error(`PUBLISH_ERROR: ${err.message || err}`);
  process.exit(1);
});
