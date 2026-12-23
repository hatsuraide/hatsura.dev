// Renders every route to static HTML in dist/client, plus 404.html and sitemap.xml.
import { rm } from 'node:fs/promises';
import { join } from 'node:path';

const dist = join(import.meta.dir, '../dist');
const { render, pagePaths, localizePath, SITE_URL } = (await import(
  join(dist, 'ssr/entry-server.js')
)) as typeof import('../src/entry-server.tsx');

const template = await Bun.file(join(dist, 'client/index.html')).text();

async function writePage(path: string, file: string) {
  const { lang, head, html } = render(path);
  // Function replacers: the rendered text may contain "$" patterns.
  const page = template
    .replace('<html lang="en">', () => `<html lang="${lang}">`)
    .replace('<!--app-head-->', () => head)
    .replace('<div id="root"><!--app-html-->', () => `<div id="root" data-path="${path}">${html}`);
  if (!page.includes(`data-path="${path}"`) || !page.includes(head)) {
    throw new Error('index.html is missing a prerender placeholder');
  }
  await Bun.write(join(dist, 'client', file), page);
  console.log(`prerendered ${path} -> ${file}`);
}

const urls: string[] = [];
for (const page of pagePaths) {
  const en = localizePath(page, 'en');
  const ja = localizePath(page, 'ja');
  const alternates = [
    ['en', en],
    ['ja', ja],
    ['x-default', en],
  ]
    .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${p}" />`)
    .join('\n');

  for (const path of [en, ja]) {
    await writePage(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
    urls.push(`  <url>\n    <loc>${SITE_URL}${path}</loc>\n${alternates}\n  </url>`);
  }
}
await writePage('/404', '404.html');

await Bun.write(
  join(dist, 'client/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
);
await rm(join(dist, 'ssr'), { recursive: true });
