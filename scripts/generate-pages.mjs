import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, origin } from './page-data.mjs';
import { renderPage } from './render-route.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, '..', 'dist');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const routeUrl = (path) => new URL(path, origin).href;



const urls = [];
for (const page of pages) {
  for (const locale of ['en', 'bn']) {
    const path = page[locale];
    const target = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, renderPage(template, page, locale));
    urls.push(`  <url><loc>${routeUrl(path)}</loc><xhtml:link rel="alternate" hreflang="en" href="${routeUrl(page.en)}"/><xhtml:link rel="alternate" hreflang="bn" href="${routeUrl(page.bn)}"/></url>`);
  }
}
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`Generated ${urls.length} static portfolio routes and reciprocal language alternates.`);
