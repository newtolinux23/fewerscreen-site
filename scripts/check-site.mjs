// Check the generated Astro pages and images, without adding test dependencies.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const root = 'dist';
const origin = 'https://fewerscreen.com';
const read = (file) => readFileSync(join(root, file), 'utf8');
const pages = new Map(readdirSync(root)
  .filter((f) => f.endsWith('.html'))
  .map((f) => [f === 'index.html' ? '/' : '/' + f.replace(/\.html$/, ''), read(f)]));
const errors = [];
const attr = (tag, name) => tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`, 'i'))?.[1]?.replaceAll('&amp;', '&');
const hasId = (html, id) => [...html.matchAll(/\sid="([^"]+)"/g)].some((m) => m[1] === id);
const local = (value, route) => {
  const url = new URL(value, origin + route);
  return url.origin === origin ? url : null;
};

for (const [route, html] of pages) {
  if (route === '/other-work') continue; // generated redirect
  if ((html.match(/<h1(?:\s|>)/g) ?? []).length !== 1) errors.push(`${route}: expected exactly one h1`);
  for (const [tag] of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = attr(tag, 'href');
    if (!href) continue;
    const url = local(href, route);
    if (!url) continue;
    const dest = url.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    if (!pages.has(dest)) errors.push(`${route}: broken route ${href}`);
    else if (url.hash && !hasId(pages.get(dest), decodeURIComponent(url.hash.slice(1)))) errors.push(`${route}: broken anchor ${href}`);
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    if (attr(tag, 'alt') === undefined) errors.push(`${route}: image missing alt`);
    const src = attr(tag, 'src');
    const url = src && local(src, route);
    if (url && !existsSync(join(root, url.pathname))) errors.push(`${route}: missing image ${src}`);
  }
  for (const [tag] of html.matchAll(/<source\b[^>]*>/gi)) {
    const srcset = attr(tag, 'srcset');
    if (!srcset) continue;
    for (const item of srcset.split(',')) {
      const path = item.trim().split(/\s+/)[0];
      const url = local(path, route);
      if (url && !existsSync(join(root, url.pathname))) errors.push(`${route}: missing source ${path}`);
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${pages.size} generated pages: links, anchors, image paths, alt text and primary headings.`);
}
