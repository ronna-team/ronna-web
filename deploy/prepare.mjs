// node deploy/prepare.mjs <built site> <out>
// Copies a GitHub Pages build and makes it ready for the root of ronna.uz. Fails if an address is broken or was missed.
// SITE_INDEXABLE=true opens the site to search engines; the 404 pages stay hidden.
import { cpSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, sep } from 'node:path';

const [src, out] = process.argv.slice(2);
if (!src || !out || existsSync(out)) throw new Error('usage: prepare.mjs <built site> <new directory>');

const SITE = 'https://ronna.uz/';
const indexable = process.env.SITE_INDEXABLE === 'true';
const errors = [];

const toRoot = text => text
  .replace(/https:\/\/[\w-]+\.github\.io\/ronna-web\//g, SITE)
  .replaceAll('\\/ronna-web\\/', '\\/')   // inside regular expressions
  .replaceAll('/ronna-web/', '/');

const unhide = html => html.replace(/<meta name="robots"[^>]*>\s*/g, '');

cpSync(src, out, { recursive: true });
const files = readdirSync(out, { recursive: true }).filter(f => statSync(join(out, f)).isFile());

for (const f of files.filter(f => /\.(html|js|css|json|svg|txt|xml|webmanifest)$/.test(f))) {
  const path = join(out, f), old = readFileSync(path, 'utf8');
  let text = toRoot(old);
  if (indexable && f.endsWith('.html') && !f.endsWith('404.html')) text = unhide(text);
  if (/ data-fill="/.test(text)) errors.push(`${f}: the tax number is missing, write it in site/company.json`);
  if (/ronna-web|\.github\.io/.test(text)) errors.push(`${f}: GitHub Pages address left`);
  if (text !== old) writeFileSync(path, text);
}
if (indexable) {
  const pages = files.filter(f => /(^|[\\/])index\.html$/.test(f)).map(f => SITE + f.split(sep).join('/').slice(0, -'index.html'.length)).sort();
  writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `<url><loc>${p}</loc></url>`).join('\n')}\n</urlset>\n`);
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
}

// Every address written in the HTML and CSS must lead to a file. Links that scripts add in the browser are not seen here.
const known = new Set(files.map(f => f.split(sep).join('/')));
let checked = 0;
const check = (f, ref) => {
  const url = URL.parse(ref.replaceAll('&amp;', '&'), SITE + f);
  if (!url || url.origin + '/' !== SITE) return;
  checked++;
  const target = decodeURIComponent(url.pathname).slice(1);
  if (!known.has(target) && !known.has(join(target, 'index.html'))) errors.push(`${f}: ${ref} leads nowhere`);
};
for (const f of known) {
  if (!/\.(html|css)$/.test(f)) continue;
  const text = readFileSync(join(out, f), 'utf8').replace(/(<script\b[^>]*>)[^]*?<\/script>/g, '$1');   // an address put together inside a script is not one yet
  const refs = f.endsWith('.css') ? /url\(\s*['"]?([^'")]+)/g : /\s(?:href|src|poster)="([^"]+)"|\scontent="(https?:[^"]+)"/g;
  for (const [, a, b] of text.matchAll(refs)) check(f, a ?? b);
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${files.length} files, ${checked} addresses checked, search engines ${indexable ? 'allowed' : 'blocked'}`);
