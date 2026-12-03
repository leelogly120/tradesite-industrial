import { readdir, readFile } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';
import { BASELINE_BLOG_SLUGS } from '../lift-platform-article-registry.mjs';

const SITE = 'https://www.arclifteq.com';

const PRODUCT_SLUGS = [
  'arc-c17-crawler-roll-forming-lift',
  'arc-c21-crawler-roll-forming-lift',
  'arc-c25-crawler-roll-forming-lift',
  'arc-c28-crawler-roll-forming-lift',
  'arc-c32-crawler-roll-forming-lift',
  'arc-t12-truck-mounted-roll-forming-lift',
  'arc-t18-truck-mounted-roll-forming-lift',
  'arc-t25-truck-mounted-roll-forming-lift',
  'arc-t25hq-truck-mounted-roll-forming-lift-40hq',
  'arc-t31-truck-mounted-roll-forming-lift',
  'arc-f20-crawler-ceiling-platform',
  'arc-f25-crawler-ceiling-platform',
  'arc-f31-crawler-ceiling-platform',
  'arc-f35-crawler-ceiling-platform',
  'arc-rf8-roll-forming-machine',
];

const BASELINE_INDEXABLE_ROUTES = Object.freeze([
  '/',
  '/about/',
  '/contact/',
  '/catalog/',
  '/tools/lift-selector/',
  '/cases/',
  '/cases/25m-crawler-peb-roof-forming-and-crane-package/',
  '/cases/arc-t25hq-40hq-container-export-local-chassis-setup/',
  '/cases/large-deck-crawler-reverse-ceiling-installation/',
  '/applications/',
  '/applications/airport/',
  '/applications/stadium/',
  '/applications/warehouse/',
  '/products/',
  ...PRODUCT_SLUGS.map(slug => `/products/${slug}/`),
  '/blog/',
  '/blog/high-altitude-roll-forming-lift-cost-and-roi-vs-crane/',
  ...BASELINE_BLOG_SLUGS.map(slug => `/blog/${slug}/`),
]);

const LEGACY_REDIRECTS = new Map([
  ['fddpt-20m-crawler-ceiling-platform', 'arc-f20-crawler-ceiling-platform'],
  ['fddpt-25m-crawler-ceiling-platform', 'arc-f25-crawler-ceiling-platform'],
  ['fddpt-31m-crawler-ceiling-platform', 'arc-f31-crawler-ceiling-platform'],
  ['fddpt-35m-crawler-ceiling-platform', 'arc-f35-crawler-ceiling-platform'],
]);

const PROHIBITED_SCHEMA_TYPES = new Set(['Review', 'AggregateRating', 'Rating']);

function isBlogPagination(route) {
  return /^\/blog\/page\/\d+\/$/.test(route);
}

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  }));
  return nested.flat();
}

function routeFromIndexFile(distDir, file) {
  const path = relative(distDir, file).split(sep).join('/');
  if (path === 'index.html') return '/';
  if (!path.endsWith('/index.html')) return undefined;
  return `/${path.slice(0, -'index.html'.length)}`;
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
  return match?.[1] ?? match?.[2];
}

function canonicalValues(html) {
  return [...html.matchAll(/<link\b[^>]*>/gi)]
    .filter(match => (attribute(match[0], 'rel') ?? '').split(/\s+/).includes('canonical'))
    .map(match => attribute(match[0], 'href'))
    .filter(Boolean);
}

function robotsValues(html) {
  return [...html.matchAll(/<meta\b[^>]*>/gi)]
    .filter(match => (attribute(match[0], 'name') ?? '').toLowerCase() === 'robots')
    .map(match => (attribute(match[0], 'content') ?? '').toLowerCase().replace(/\s+/g, ''));
}

function countMatches(text, pattern) {
  return [...text.matchAll(pattern)].length;
}

function collectSchemaTypes(value, types = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectSchemaTypes(item, types);
  } else if (value && typeof value === 'object') {
    const schemaType = value['@type'];
    if (Array.isArray(schemaType)) types.push(...schemaType);
    else if (typeof schemaType === 'string') types.push(schemaType);
    for (const child of Object.values(value)) collectSchemaTypes(child, types);
  }
  return types;
}

function auditSchemas(route, html, errors) {
  let foundTypes = [];
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if ((attribute(match[1], 'type') ?? '').toLowerCase() !== 'application/ld+json') continue;
    try {
      const types = collectSchemaTypes(JSON.parse(match[2]));
      foundTypes.push(...types);
      for (const type of types) {
        if (PROHIBITED_SCHEMA_TYPES.has(type)) {
          errors.push(`${route} contains prohibited ${type} structured data`);
        }
      }
    } catch (error) {
      errors.push(`${route} contains invalid JSON-LD: ${error.message}`);
    }
  }
  return foundTypes;
}

function parseSitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(match => match[1].trim());
}

function parseFrontmatterFlag(markdown, key) {
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return frontmatter ? new RegExp(`^${key}:\\s*true\\s*$`, 'im').test(frontmatter[1]) : false;
}

async function readBlogInventory(directory) {
  const files = (await readdir(directory)).filter(name => name.endsWith('.md'));
  const records = await Promise.all(files.map(async name => {
    const markdown = await readFile(join(directory, name), 'utf8');
    return {
      slug: name.slice(0, -3),
      draft: parseFrontmatterFlag(markdown, 'draft'),
      noindex: parseFrontmatterFlag(markdown, 'noindex'),
    };
  }));
  const published = records.filter(r => !r.draft);
  return {
    allSlugs: published.map(r => r.slug).sort(),
    indexableSlugs: published.filter(r => !r.noindex).map(r => r.slug).sort(),
    noindexRoutes: new Set(published.filter(r => r.noindex).map(r => `/blog/${r.slug}/`)),
  };
}

async function publicMarkdownSlugs(directory, ignored = new Set()) {
  const files = (await readdir(directory)).filter(name => name.endsWith('.md') && !ignored.has(name));
  const records = await Promise.all(files.map(async name => ({
    name,
    markdown: await readFile(join(directory, name), 'utf8'),
  })));
  return records.filter(record => !parseFrontmatterFlag(record.markdown, 'draft')).map(record => record.name.slice(0, -3)).sort();
}

function expectCanonical(route, html, errors, site) {
  const values = canonicalValues(html);
  const expected = `${site}${route}`;
  if (values.length !== 1 || values[0] !== expected) {
    errors.push(`${route} has wrong canonical; expected ${expected}, found ${values.join(', ') || 'none'}`);
  }
}

export async function auditBuildOutput({
  root = process.cwd(),
  distDir = resolve(root, 'dist'),
  site = SITE,
} = {}) {
  const errors = [];
  const files = await listFiles(distDir);
  const htmlFiles = files.filter(file => file.endsWith('.html'));
  const pages = new Map();
  for (const file of htmlFiles) {
    const route = routeFromIndexFile(distDir, file);
    if (route) pages.set(route, { file, html: await readFile(file, 'utf8') });
  }

  const productContentSlugs = await publicMarkdownSlugs(resolve(root, 'src/content/products'), new Set(['_template.md']));
  if (productContentSlugs.join('\n') !== [...PRODUCT_SLUGS].sort().join('\n')) {
    errors.push(`public product content must match the 15 canonical models; found ${productContentSlugs.length}`);
  }

  const blogInv = await readBlogInventory(resolve(root, 'src/content/blog'));
  for (const slug of BASELINE_BLOG_SLUGS) {
    if (!blogInv.indexableSlugs.includes(slug)) {
      errors.push(`baseline published blog content is missing or noindexed: ${slug}`);
    }
  }

  const requiredRoutes = [...new Set([
    ...BASELINE_INDEXABLE_ROUTES,
    '/compare/',
    ...blogInv.allSlugs.map(slug => `/blog/${slug}/`),
  ])];
  for (const route of requiredRoutes) {
    if (!pages.has(route)) errors.push(`missing built route ${route}`);
  }

  const redirectRoutes = new Set([...LEGACY_REDIRECTS.keys()].map(slug => `/products/${slug}/`));
  const contentPages = [...pages.entries()].filter(([route]) => !redirectRoutes.has(route));

  for (const [route, { html }] of contentPages) {
    expectCanonical(route, html, errors, site);
    const schemaTypes = auditSchemas(route, html, errors);
    const robots = robotsValues(html);
    const shouldNoindex = route === '/compare/' || isBlogPagination(route) || blogInv.noindexRoutes.has(route);
    if (shouldNoindex) {
      if (robots.length !== 1 || robots[0] !== 'noindex,follow') {
        errors.push(`${route} must emit exactly one noindex,follow robots directive`);
      }
    } else if (robots.some(value => value.includes('noindex'))) {
      errors.push(`${route} is indexable but emits noindex`);
    }

    if (route.startsWith('/products/') && route !== '/products/') {
      if (!schemaTypes.includes('Product')) {
        errors.push(`${route} is missing Product JSON-LD structured data`);
      }
      if (countMatches(html, /<main\b/gi) !== 1) {
        errors.push(`${route} must contain exactly one built main landmark`);
      }
      if (/Confirm on RFQ/i.test(html)) {
        errors.push(`${route} still contains placeholder "Confirm on RFQ" copy`);
      }
      if (/Archive reference|Archived Height Class|AI-assisted editorial|not model-specific evidence/i.test(html)) {
        errors.push(`${route} still contains deprecated archived/AI-disclaimer wording`);
      }
    }
  }

  // Check core pages for deprecated self-negation language
  for (const coreRoute of ['/', '/about/', '/products/', '/compare/', '/applications/', '/applications/warehouse/', '/applications/stadium/', '/applications/airport/']) {
    const html = pages.get(coreRoute)?.html ?? '';
    if (/COMPARE ARCHIVED REFERENCES|only when the real files are available|Reference concept|not a verified configuration|does not demonstrate stadium suitability|not a claimed ARCLIFT project/i.test(html)) {
      errors.push(`${coreRoute} still contains deprecated self-negation copy`);
    }
  }

  // Verify legacy redirects preserved
  for (const [legacySlug, targetSlug] of LEGACY_REDIRECTS) {
    const route = `/products/${legacySlug}/`;
    const html = pages.get(route)?.html ?? '';
    const targetRoute = `/products/${targetSlug}/`;
    if (!html.includes(`url=${targetRoute}`) || !html.includes(`href="${targetRoute}"`)) {
      errors.push(`legacy redirect ${route} must preserve its ${targetRoute} output`);
    }
    if (!robotsValues(html).includes('noindex')) {
      errors.push(`legacy redirect ${route} must remain noindex`);
    }
  }

  const notFound = await readFile(resolve(distDir, '404.html'), 'utf8').catch(() => '');
  if (!notFound) {
    errors.push('missing dist/404.html');
  } else {
    if (canonicalValues(notFound).length !== 0) errors.push('404.html must not emit a canonical');
    if (!robotsValues(notFound).includes('noindex,nofollow')) errors.push('404.html must emit noindex,nofollow');
  }

  // Sitemap exact sync check
  const sitemapFiles = files.filter(file => /sitemap-\d+\.xml$/i.test(file));
  const sitemapUrls = new Set((await Promise.all(sitemapFiles.map(file => readFile(file, 'utf8')))).flatMap(parseSitemapUrls));
  if (sitemapFiles.length === 0) errors.push('missing generated sitemap shard');
  if (sitemapUrls.has(`${site}/compare/`)) errors.push('/compare/ is noindex and must not remain in the sitemap');

  const indexableRoutes = contentPages
    .map(([route]) => route)
    .filter(route => route !== '/compare/' && !isBlogPagination(route) && !blogInv.noindexRoutes.has(route));
  const expectedSitemapUrls = new Set(indexableRoutes.map(route => `${site}${route}`));

  for (const url of expectedSitemapUrls) {
    if (!sitemapUrls.has(url)) errors.push(`sitemap is missing indexable canonical ${url}`);
  }
  for (const url of sitemapUrls) {
    if (!expectedSitemapUrls.has(url)) errors.push(`sitemap contains non-indexable or unexpected route ${url}`);
  }

  if (errors.length) {
    throw new Error(`Build output audit failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  }
  return {
    htmlFileCount: htmlFiles.length,
    indexableRouteCount: indexableRoutes.length,
    sitemapUrlCount: sitemapUrls.size,
    productRouteCount: PRODUCT_SLUGS.length,
    blogArticleRouteCount: blogInv.allSlugs.length,
    indexableBlogCount: blogInv.indexableSlugs.length,
    noindexedBlogCount: blogInv.noindexRoutes.size,
    legacyRedirectCount: LEGACY_REDIRECTS.size,
  };
}
