import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'D:\\TradeSite\\arclift-site-fix';
const PUBLIC_DIR = path.join(ROOT, 'public');
const PRODUCTS_DIR = path.join(ROOT, 'src', 'content', 'products');
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');

const BANNED_PATTERNS = [
  { re: /\bCE\s+certified\b/i, reason: 'Unverified CE certification claim' },
  { re: /\bISO\s*9001\s+certified\b/i, reason: 'Unverified ISO 9001 certification claim' },
  { re: /\bUL\s+listed\b/i, reason: 'Unverified UL listing claim' },
  { re: /\bConfirm on RFQ\b/i, reason: 'Deprecated placeholder phrase' },
  { re: /\bReference concept\b/i, reason: 'Deprecated placeholder phrase' },
  { re: /\bAI-assisted editorial\b/i, reason: 'Deprecated disclosure phrase' },
  { re: /\bLorem ipsum\b/i, reason: 'Placeholder text' },
  { re: /\$\s*\d{2,3},\d{3}/, reason: 'Unverified hardcoded USD price figure' },
];

const validProductSlugs = new Set(
  fs
    .readdirSync(PRODUCTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, '')),
);

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { fm: {}, body: raw };
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    fm[kv[1]] = val;
  }
  return { fm, body: m[2] };
}

function wordCount(markdown) {
  const plain = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`|_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain ? plain.split(' ').length : 0;
}

function checkArticle(relOrAbsPath) {
  const fullPath = path.isAbsolute(relOrAbsPath)
    ? relOrAbsPath
    : path.join(ROOT, relOrAbsPath);
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(fullPath)) {
    return { file: relOrAbsPath, errors: [`File does not exist: ${fullPath}`], warnings };
  }

  const raw = fs.readFileSync(fullPath, 'utf-8');
  const { fm, body } = parseFrontmatter(raw);

  // 1. Frontmatter completeness & SEO bounds
  if (!fm.title || fm.title.length < 30 || fm.title.length > 90) {
    errors.push(`title must be 30–90 chars (got ${fm.title ? fm.title.length : 0})`);
  }
  if (!fm.description || fm.description.length < 100 || fm.description.length > 165) {
    errors.push(`description must be 100–165 chars (got ${fm.description ? fm.description.length : 0})`);
  }
  if (fm.draft === 'true') errors.push('draft must be false');
  if (fm.noindex === 'true') errors.push('noindex must be false for published high-value guides');
  if (!fm.coverImage) {
    errors.push('missing coverImage');
  } else {
    const imgDisk = path.join(PUBLIC_DIR, fm.coverImage.replace(/^\//, ''));
    if (!fs.existsSync(imgDisk)) errors.push(`coverImage not found on disk: ${fm.coverImage}`);
  }
  if (!fm.coverAlt || fm.coverAlt.length < 25) errors.push('coverAlt must be >= 25 chars');
  if (!fm.coverCaption || fm.coverCaption.length < 25) errors.push('coverCaption must be >= 25 chars');

  // 2. Depth & direct-answer opening (GEO)
  const words = wordCount(body);
  if (words < 850) {
    errors.push(`Article too thin: ${words} words (minimum 850 words required)`);
  }
  if (!/^\s*\*\*Direct answer:\*\*/i.test(body)) {
    errors.push('Must open with a "**Direct answer:**" executive summary paragraph for GEO/buyer clarity');
  }

  // 3. Structured engineering table
  if (!/\|[-:\s]+\|[-:\s]+\|/.test(body)) {
    errors.push('Must contain at least 1 structured Markdown specification/comparison table');
  }

  // 4. Embedded real equipment photographs verified on disk
  const embeddedImgs = [...body.matchAll(/!\[([^\]]*)\]\((\/images\/equipment\/[^)]+\.webp)\)/g)];
  if (embeddedImgs.length < 1) {
    errors.push('Must embed at least 1 real .webp equipment photograph in the article body');
  }
  for (const m of embeddedImgs) {
    const alt = m[1].trim();
    const src = m[2];
    if (alt.length < 20) errors.push(`Embedded image alt text too short (<20 chars): ${src}`);
    const imgDisk = path.join(PUBLIC_DIR, src.replace(/^\//, ''));
    if (!fs.existsSync(imgDisk)) errors.push(`Embedded image missing on disk: ${src}`);
  }

  // 5. Section structure & FAQs
  const h2s = [...body.matchAll(/^##\s+(.+)$/gm)];
  if (h2s.length < 4) errors.push(`Needs at least 4 H2 sections (found ${h2s.length})`);
  const hasFaqH2 = h2s.some((m) => /frequently asked questions|faq/i.test(m[1]));
  const faqQs = [...body.matchAll(/^###\s+.+\?/gm)];
  if (!hasFaqH2 || faqQs.length < 3) {
    errors.push(`Must include a "## Frequently Asked Questions" section with >= 3 "### ...?" Q&As (found ${faqQs.length})`);
  }

  // 6. Verified product links & conversion hubs
  const prodLinks = [...body.matchAll(/\]\(\/products\/([a-z0-9-]+)\/\)/g)].map((m) => m[1]);
  const uniqueProdLinks = new Set(prodLinks);
  for (const slug of uniqueProdLinks) {
    if (!validProductSlugs.has(slug)) {
      errors.push(`Broken product link slug: /products/${slug}/`);
    }
  }
  if (uniqueProdLinks.size < 2) {
    errors.push(`Must link to at least 2 verified ARCLIFT product pages (found ${uniqueProdLinks.size})`);
  }

  const conversionTargets = ['/contact/', '/tools/lift-selector/', '/catalog/', '/compare/', '/cases/'];
  const matchedHubs = conversionTargets.filter((t) => body.includes(`(${t}`));
  if (matchedHubs.length < 2) {
    errors.push(`Must link to at least 2 conversion hubs (${conversionTargets.join(', ')}); found: ${matchedHubs.join(', ') || 'none'}`);
  }
  if (!body.includes('+86 15515922444')) {
    errors.push('Must include direct WhatsApp contact (+86 15515922444)');
  }

  // 7. Banned / hallucinated claims check
  for (const rule of BANNED_PATTERNS) {
    if (rule.re.test(raw)) {
      errors.push(`Prohibited content detected: ${rule.reason} (${rule.re})`);
    }
  }

  // 8. Title uniqueness check against other published blogs
  const selfName = path.basename(fullPath);
  const normTitle = (fm.title || '').toLowerCase().trim();
  for (const fn of fs.readdirSync(BLOG_DIR)) {
    if (!fn.endsWith('.md') || fn === selfName) continue;
    const otherRaw = fs.readFileSync(path.join(BLOG_DIR, fn), 'utf-8');
    const otherFm = parseFrontmatter(otherRaw).fm;
    if ((otherFm.title || '').toLowerCase().trim() === normTitle) {
      errors.push(`Duplicate title matches existing article: ${fn}`);
    }
  }

  return { file: relOrAbsPath, words, prodLinks: uniqueProdLinks.size, hubs: matchedHubs.length, faqs: faqQs.length, imgs: embeddedImgs.length, errors, warnings };
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('Usage: node scripts/review-article-quality.mjs <blog_file_1.md> [blog_file_2.md ...]');
  process.exit(1);
}

let failed = false;
for (const fileArg of args) {
  const res = checkArticle(fileArg);
  if (res.errors.length > 0) {
    failed = true;
    console.error(`FAIL: ${res.file}`);
    for (const err of res.errors) console.error(`  - ${err}`);
  } else {
    console.log(
      `PASS: ${res.file} (${res.words} words, ${res.prodLinks} product links, ${res.hubs} conversion hubs, ${res.imgs} inline photos, ${res.faqs} FAQs)`,
    );
  }
}

process.exit(failed ? 1 : 0);
