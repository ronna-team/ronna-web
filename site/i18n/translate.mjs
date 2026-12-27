// node translate.mjs <built site> : makes the Russian and the English copy beside it (<built site>-ru, -en) and puts the language script into every page of all three.
import { mkdirSync, cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
import { mapPage, mapScript } from './segments.mjs';
const W = process.argv[2].replace(/\/$/, ''), here = new URL('.', import.meta.url), read = n => readFileSync(new URL(n, here), 'utf8');
const HOST = 'https://ronna-team.github.io', BASE = '/ronna-web/', MARK = createHash('sha256').update(read('ru.json') + read('en.json') + read('segments.mjs') + read('words.js')).digest('hex').slice(0, 10), script = read('lang.js').trim().replace('__WORDS__', MARK), LANGS = ['uz', 'ru', 'en'];
const files = d => readdirSync(d, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => join(f.parentPath, f.name));
const page = (f, root) => relative(root, f).replace(/index\.html$/, '');

writeFileSync(join(W, 'sw.js'), readFileSync(join(W, 'sw.js'), 'utf8').replace('__WORDS__', MARK));
for (const t of ['ru', 'en']) {
  const D = W + '-' + t, words = JSON.parse(read(t + '.json')), left = new Map(); rmSync(D, { recursive: true, force: true }); cpSync(W, D, { recursive: true }); for (const f of ['sw.js', 'og.jpg', 'robots.txt']) rmSync(join(D, f), { force: true });
  for (const f of files(D)) {
    if (!/\.(js|html)$/.test(f) || /three\.module|BufferGeometry|preload-helper/.test(f)) continue;
    const look = s => { if (Object.hasOwn(words, s)) return words[s]; if (!/[{};=()<>]|px\b/.test(s) && /[a-z]{3}.*\s|\s.*[a-z]{3}|[a-z]'[a-z]/i.test(s)) left.set(s, relative(D, f)); return null; };
    const old = readFileSync(f, 'utf8'); let n = f.endsWith('.html') ? mapPage(old, look) : mapScript(old, look);
    if (f.endsWith('.html')) n = n.replace(/<html([^>]*?)\slang="uz"/, `<html$1 lang="${t}"`).replaceAll(BASE, BASE + t + '/').replaceAll(BASE + t + '/og.jpg', BASE + 'og.jpg');
    else if (/\/assets\//.test(f)) n = n.replaceAll(BASE, BASE + t + '/');
    if (n !== old) writeFileSync(f, n);
  }
  writeFileSync(W + '-' + t + '.left.txt', [...left].map(([s, f]) => f + '\t' + s).join('\n'));
  console.log(t, 'words', Object.keys(words).length, 'not translated', left.size);
}
for (const t of LANGS) {
  const D = t === 'uz' ? W : W + '-' + t;
  for (const f of files(D).filter(f => f.endsWith('.html'))) {
    const p = page(f, D), lost = p === '404.html', up = '../'.repeat(p.split('/').length - 1 + (t === 'uz' ? 0 : 1)) || './';
    const alt = lost ? '' : LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${HOST + BASE + (l === 'uz' ? '' : l + '/') + p}">`).join('');
    const html = readFileSync(f, 'utf8'); if (html.split('<head>').length !== 2) throw new Error('head: ' + f);
    writeFileSync(f, html.replace('<head>', () => `<head><script>${script}('${t}','${lost ? BASE : up}','${p}')</script>${lost ? '' : `<script defer src="${'../'.repeat(p.split('/').length - 1) || './'}_blocks/shared/analytics.js"></script>`}${alt}`));
  }
}
// what a standing page needs to change its words by itself (words.js): the dictionaries as the browser holds the texts, without marks of html
const plain = s => s.replace(/&(nbsp|amp|lt|gt|quot|#39|laquo|raquo|ndash|mdash|rarr|larr|middot|copy);/g, (m, k) => ({ nbsp: '\u00a0', amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", laquo: '«', raquo: '»', ndash: '–', mdash: '—', rarr: '→', larr: '←', middot: '·', copy: '©' })[k]).replace(/\s+/g, ' ').trim();
mkdirSync(join(W, '_words'), { recursive: true }); writeFileSync(join(W, '_words/words.js'), read('words.js'));
const both = ['ru', 'en'].map(t => JSON.parse(read(t + '.json'))), all = [...new Set(both.flatMap(b => Object.keys(b)))];   // a word one language leaves as it is ("Email") is written down too, so the way back is never guessed
['ru', 'en'].forEach((t, i) => writeFileSync(join(W, '_words', t + '.json'), JSON.stringify(Object.fromEntries(all.map(k => [plain(k), plain(both[i][k] ?? k)])))));
