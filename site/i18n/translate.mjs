// node translate.mjs <built site> : makes the Russian and the English copy beside it (<built site>-ru, -en) and puts the language script into every page of all three.
import { mkdirSync, cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, relative } from 'node:path';
import { mapPage, mapScript } from './segments.mjs';
import { catalogue } from './catalogue.mjs';
const W = process.argv[2].replace(/\/$/, ''), here = new URL('.', import.meta.url), read = n => readFileSync(new URL(n, here), 'utf8');
const HOST = 'https://ronna-team.github.io', BASE = '/ronna-web/', MARK = createHash('sha256').update(read('ru.json') + read('en.json') + read('segments.mjs') + read('words.js') + read('../public/_blocks/shared/panel.js')).digest('hex').slice(0, 10), script = read('lang.js').trim().replace('__WORDS__', MARK), LANGS = ['uz', 'ru', 'en'];
const files = d => readdirSync(d, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => join(f.parentPath, f.name));
const page = (f, root) => relative(root, f).replace(/index\.html$/, '');

writeFileSync(join(W, 'sw.js'), readFileSync(join(W, 'sw.js'), 'utf8').replace('__WORDS__', MARK));
for (const t of ['ru', 'en']) {
  const D = W + '-' + t, words = JSON.parse(read(t + '.json')), left = new Map(); rmSync(D, { recursive: true, force: true }); cpSync(W, D, { recursive: true }); for (const f of ['sw.js', 'og.jpg', 'robots.txt', 'assets/fonts', '_blocks/signs']) rmSync(join(D, f), { recursive: true, force: true });
  for (const f of files(D)) {
    if (!/\.(js|html)$/.test(f) || /three\.module|BufferGeometry|preload-helper/.test(f)) continue;
    const look = s => { if (Object.hasOwn(words, s)) return words[s]; if (!/[{};=()<>]|px\b/.test(s) && /[a-z]{3}.*\s|\s.*[a-z]{3}|[a-z]'[a-z]/i.test(s)) left.set(s, relative(D, f)); return null; };
    const old = readFileSync(f, 'utf8'); let n = f.endsWith('.html') ? mapPage(old, look) : mapScript(old, look);
    if (f.endsWith('.html')) n = n.replace(/<html([^>]*?)\slang="uz"/, `<html$1 lang="${t}"`).replaceAll(BASE, BASE + t + '/').replaceAll(BASE + t + '/og.jpg', BASE + 'og.jpg').replaceAll(BASE + t + '/assets/fonts/', BASE + 'assets/fonts/');
    else if (/\/assets\//.test(f)) n = n.replaceAll(BASE, BASE + t + '/');
    if (n !== old) writeFileSync(f, n);
  }
  writeFileSync(W + '-' + t + '.left.txt', [...left].map(([s, f]) => f + '\t' + s).join('\n'));
  console.log(t, 'words', Object.keys(words).length, 'not translated', left.size);
}
const plain = s => s.replace(/&(nbsp|amp|lt|gt|quot|#39|laquo|raquo|ndash|mdash|rarr|larr|middot|copy);/g, (m, k) => ({ nbsp: '\u00a0', amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", laquo: '«', raquo: '»', ndash: '–', mdash: '—', rarr: '→', larr: '←', middot: '·', copy: '©' })[k]).replace(/\s+/g, ' ').trim();
/* What search engines read. Everything is taken from the title and the description of the page itself, and the contacts from the footer, so there is nothing to keep in step.
   head: the one address of the page, the same page in the other languages (x-default = the root, which chooses the language by itself), and who we are (schema.org).
   body: the page in plain words for robots that run no scripts; a browser does not show it. */
const address = (t, p) => HOST + BASE + (t === 'uz' ? '' : t + '/') + p;
const about = html => ({ title: /<title>([^<]*)/.exec(html)[1], text: /<meta name="description" content="([^"]*)"/.exec(html)[1] });
function contacts(D) {
  const f = readFileSync(join(D, '_blocks/pages/footer.js'), 'utf8'), one = re => re.exec(f)[1], [addressLocality, ...street] = one(/\['joy', "([^"]+)"/).split(', ');
  return { sameAs: [...f.matchAll(/\['\w\w', '[^']+', '(https:[^']+)'\]/g)].map(m => m[1]), telephone: one(/'tel:(\+\d+)'/), email: one(/'mailto:([^']+)'/), address: { '@type': 'PostalAddress', streetAddress: street.join(', '), addressLocality, addressCountry: 'UZ' } };
}
/* <x data-fill="name"></x> on the privacy page. The tax number is written once, in site/company.json; while it is empty the mark stays and deploy/prepare.mjs stops the release. The date is the day the text or the number last changed. */
const { stir } = JSON.parse(readFileSync(new URL('../company.json', here), 'utf8'));
if (stir && !/^\d{9}$/.test(stir)) throw new Error('site/company.json: stir must be 9 digits');
const changed = execFileSync('git', ['log', '-1', '--format=%cs', '--', 'public/privacy', 'company.json'], { cwd: new URL('..', here), encoding: 'utf8' }).trim() || new Date().toISOString().slice(0, 10);
function filler(D) {
  const f = readFileSync(join(D, '_blocks/pages/footer.js'), 'utf8'), one = re => re.exec(f)[1], tel = one(/RAQAM = '([^']+)'/), email = one(/'mailto:([^']+)'/);
  const values = { stir, date: changed, address: one(/\['joy', "([^"]+)"/), phone: [tel, one(/'(tel:\+\d+)'/)], telegram: [tel, one(/'(https:\/\/t\.me\/\+\d+)'/)], email: [email, 'mailto:' + email] };
  return html => html.replace(/<(\w+) data-fill="(\w+)"><\/\1>/g, (mark, tag, name) => { const [text, href] = [values[name]].flat(); return text ? `<${tag}${href ? ` href="${href}"` : ''}>${text}</${tag}>` : mark.replace('><', '>[STIR]<'); });
}
function forSearch(html, t, p, menu, company) {
  const { title, text } = about(html), url = address(t, p), home = address('uz', ''), id = home + '#ronna';
  const data = p
    ? { '@type': 'BreadcrumbList', itemListElement: [['Ronna', address(t, '')], [title.replace(/^Ronna: /, ''), url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name: plain(name), item })) }
    : { '@graph': [{ '@type': 'Organization', '@id': id, name: 'Ronna', url: home, logo: home + 'icon.png', description: plain(text), ...company }, { '@type': 'WebSite', name: 'Ronna', url: home, inLanguage: LANGS, publisher: { '@id': id } }] };
  return {
    head: `<link rel="canonical" href="${url}">` + [...LANGS.map(l => [l, l]), ['x-default', 'uz']].map(([name, l]) => `<link rel="alternate" hreflang="${name}" href="${address(l, p)}">`).join('')
      + `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}</script>`,
    body: `<noscript><h1>${title}</h1><p>${text}</p><ul>${menu.map(m => `<li><a href="${BASE + (t === 'uz' ? '' : t + '/') + m.p}">${m.title}</a></li>`).join('')}</ul></noscript>`
  };
}
for (const t of LANGS) {
  const D = t === 'uz' ? W : W + '-' + t, company = contacts(D), fill = filler(D);
  const menu = files(D).filter(f => f.endsWith('.html') && !f.endsWith('404.html')).map(f => ({ p: page(f, D), title: about(readFileSync(f, 'utf8')).title })).sort((a, b) => a.p < b.p ? -1 : 1);
  for (const f of files(D).filter(f => f.endsWith('.html'))) {
    const p = page(f, D), lost = p === '404.html', up = '../'.repeat(p.split('/').length - 1 + (t === 'uz' ? 0 : 1)) || './';
    const html = fill(readFileSync(f, 'utf8')); if (html.split('<head>').length !== 2) throw new Error('head: ' + f);
    const seo = lost ? { head: '', body: '' } : forSearch(html, t, p, menu, company);
    writeFileSync(f, html.replace('<head>', () => `<head><script>${script}('${t}','${lost ? BASE : up}','${p}')</script>${lost ? '' : `<script defer src="${'../'.repeat(p.split('/').length - 1) || './'}_blocks/shared/analytics.js"></script>`}${seo.head}`).replace(/<body[^>]*>/, b => b + seo.body));
  }
}
// what a standing page needs to change its words by itself (words.js): the dictionaries as the browser holds the texts, without marks of html
mkdirSync(join(W, '_words'), { recursive: true }); writeFileSync(join(W, '_words/words.js'), read('words.js'));
const both = ['ru', 'en'].map(t => JSON.parse(read(t + '.json'))), all = [...new Set(both.flatMap(b => Object.keys(b)))];   // a word one language leaves as it is ("Email") is written down too, so the way back is never guessed
['ru', 'en'].forEach((t, i) => writeFileSync(join(W, '_words', t + '.json'), JSON.stringify(Object.fromEntries(all.map(k => [plain(k), plain(both[i][k] ?? k)])))));
// the same texts for the admin panel, sorted by page
writeFileSync(join(W, '_words/texts.json'), JSON.stringify(catalogue({ ru: both[0], en: both[1] }, plain)));
