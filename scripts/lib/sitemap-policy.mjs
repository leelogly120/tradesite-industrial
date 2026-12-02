import { readdirSync, readFileSync } from 'node:fs';

const NOINDEX_ROUTES = new Set(['/compare/']);

function loadNoindexBlogRoutes() {
  const blogDir = new URL('../../src/content/blog/', import.meta.url);
  const routes = new Set();
  for (const name of readdirSync(blogDir)) {
    if (!name.endsWith('.md')) continue;
    const raw = readFileSync(new URL(name, blogDir), 'utf8');
    const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    if (/^noindex:\s*true\s*$/im.test(fm)) {
      routes.add(`/blog/${name.slice(0, -3)}/`);
    }
  }
  return routes;
}

export const NOINDEX_BLOG_ROUTES = loadNoindexBlogRoutes();

export function shouldIncludeInSitemap(page) {
  const pathname = new URL(page).pathname;
  if (NOINDEX_ROUTES.has(pathname) || NOINDEX_BLOG_ROUTES.has(pathname)) return false;
  return !/^\/blog\/page(?:\/|$)/.test(pathname);
}
