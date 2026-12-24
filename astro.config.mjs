import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { shouldIncludeInSitemap } from './scripts/lib/sitemap-policy.mjs';
import { readdirSync, readFileSync } from 'node:fs';
import { articleUpdatedDate, applyArticleLastmod } from './scripts/lib/article-updated-dates.mjs';

const blogDirectory = new URL('./src/content/blog/', import.meta.url);
const productsDirectory = new URL('./src/content/products/', import.meta.url);

function articlePublishedDate(markdown) {
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
  const value = frontmatter?.match(/^date:\s*['"]?(\d{4}-\d{2}-\d{2})['"]?\s*$/m)?.[1];
  if (!value) return undefined;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? value : undefined;
}

function isActiveBlog(markdown) {
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1] ?? '';
  return !/^noindex:\s*true\s*$/im.test(frontmatter) && !/^draft:\s*true\s*$/im.test(frontmatter);
}

let latestActiveBlogDate;
const articleUpdates = new Map(readdirSync(blogDirectory).filter(name => name.endsWith('.md')).flatMap(name => {
  const raw = readFileSync(new URL(name, blogDirectory), 'utf8');
  const lastmod = articleUpdatedDate(raw) ?? articlePublishedDate(raw);
  if (lastmod && isActiveBlog(raw) && (!latestActiveBlogDate || lastmod > latestActiveBlogDate)) {
    latestActiveBlogDate = lastmod;
  }
  return lastmod ? [[`/blog/${name.slice(0, -3)}/`, lastmod]] : [];
}));

if (latestActiveBlogDate) {
  for (const hubPath of [
    '/',
    '/blog/',
    '/products/',
    '/applications/',
    '/applications/warehouse/',
    '/applications/airport/',
    '/applications/stadium/',
  ]) {
    articleUpdates.set(hubPath, latestActiveBlogDate);
  }
  for (const name of readdirSync(productsDirectory)) {
    if (!name.endsWith('.md') || name.startsWith('_')) continue;
    articleUpdates.set(`/products/${name.slice(0, -3)}/`, latestActiveBlogDate);
  }
}

export default defineConfig({
  site: 'https://www.arclifteq.com',
  trailingSlash: 'always',
  redirects: {
    '/products/fddpt-20m-crawler-ceiling-platform/': '/products/arc-f20-crawler-ceiling-platform/',
    '/products/fddpt-25m-crawler-ceiling-platform/': '/products/arc-f25-crawler-ceiling-platform/',
    '/products/fddpt-31m-crawler-ceiling-platform/': '/products/arc-f31-crawler-ceiling-platform/',
    '/products/fddpt-35m-crawler-ceiling-platform/': '/products/arc-f35-crawler-ceiling-platform/',
  },
  integrations: [
    sitemap({
      filter: shouldIncludeInSitemap,
      serialize: item => applyArticleLastmod(item, articleUpdates),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', zh: 'zh-CN' },
      },
    }),
    mdx(),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
});
