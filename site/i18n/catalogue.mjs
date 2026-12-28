/* Every text of the site a person can read, for the admin panel (_words/texts.json): there it is changed without a programmer.
   { groups: [{ id, name, texts: [[key, uz, ru, en], ...] }], pages: { "contact/": { title: [uz, ru, en], description: [...] } } }
   key: made from the Uzbek words, so a text that a programmer has rewritten is a new text and an old change no longer touches it. A text stands once, in the first group that has it. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { mapPage, mapScript, mapText, strings } from './segments.mjs';

const at = p => new URL('../' + p, import.meta.url), read = p => readFileSync(at(p), 'utf8'), B = 'public/_blocks/';
const GROUPS = [
  ['home', 'Bosh sahifa', ['index.html', 'src/page/opening-text.js', B + 'pages/service-variants.js', B + 'pages/home.js', B + 'pages/products.js']],
  ['form', 'Ariza formasi', [B + 'service-types/ui.js', B + 'service-types/request-form.js', B + 'shared/send-request.js']],
  ['company', 'Kompaniya', ['public/company/index.html', B + 'pages/company.js']],
  ['contact', 'Aloqa', ['public/contact/index.html', B + 'pages/contact.js']],
  ['footer', 'Pastki qism', [B + 'pages/footer.js']],
  ['common', 'Umumiy', [B + 'pages/color-mode.js', B + 'pages/service-page.js', B + 'pages/extras.js', B + 'shared/analytics.js', 'public/404.html', B + 'pages/not-found.js']],
  ['privacy', 'Maxfiylik siyosati', ['public/privacy/index.html', B + 'pages/privacy.js']]
];

// in the code but never on a page: names of set-aside layouts of the services and of the sample form. Changing them would change nothing
const UNSEEN = new Set(["Kelajak siz o'ylagandan yaqin.", 'Kelajak sari birga.', "Ronna: to'liq siklli IT kompaniya.", 'Mahsulotlar', 'Variantlar', "Ag'", 'Yagona tizim', 'Ulanish', 'Yordam', 'Bu namuna', "Ariza hali ulanmagan, hech qayerga yuborilmadi.", "Bu namuna: ariza hali ulanmagan, hech qayerga yuborilmadi.", 'Davom etish', 'Tasdiq', 'Orqaga', 'Yozilmagan']);
for (const s of strings(/^ *Y\.V = .*$/m.exec(read(B + 'pages/service-variants.js'))[0])) UNSEEN.add(s.v);

/** @param {{ru: object, en: object}} words the dictionaries  @param {(s: string) => string} plain takes html marks out */
export function catalogue(words, plain) {
  const groups = [], taken = new Set();
  const group = (id, name, texts) => { const own = texts.filter(t => (Object.hasOwn(words.ru, t) || t === name) && !UNSEEN.has(t) && !taken.has(t) && taken.add(t)); if (own.length) groups.push({ id, name, texts: own.map(t => [key(t), ...three(t)]) }); };
  const key = t => 't.' + createHash('sha256').update(plain(t)).digest('hex').slice(0, 12), three = t => [t, words.ru[t] ?? t, words.en[t] ?? t].map(plain);
  const pieces = f => { const L = [], put = t => { L.push(t); return null; }; if (f.endsWith('.html')) mapPage(read(f), put); else for (const s of strings(read(f)).reverse()) mapText(s.v, put); return L; };

  const services = parts(B + 'pages/services.js', /\{ id: '(\w+)'(?:, slug: '([\w-]+)')?.*?nom: (["'])(.+?)\3,/g), more = parts(B + 'pages/descriptions.js', /^ {4}(\w+): \[/gm), pages = services.map(s => s.m[2] || s.m[1]);
  const [home, ...rest] = GROUPS;
  group(home[0], home[1], home[2].flatMap(pieces));
  services.forEach((s, i) => group('service.' + pages[i], s.m[4], [...pieces(`public/services/${pages[i]}/index.html`), ...s.texts, ...more.filter(d => d.m[1] === s.m[1]).flatMap(d => d.texts)]));
  rest.forEach(([id, name, files]) => group(id, name, files.flatMap(pieces)));

  const heads = {};
  for (const p of ['', 'company/', 'contact/', ...pages.map(s => `services/${s}/`)]) { const html = read((p ? 'public/' + p : '') + 'index.html'); heads[p] = { title: three(/<title>([^<]*)/.exec(html)[1]), description: three(/<meta name="description" content="([^"]*)"/.exec(html)[1]) }; }
  return { groups, pages: heads };
}

/** The texts of a file cut where the pattern begins a new service. */
function parts(file, start) {
  const code = read(file), marks = [...code.matchAll(start)].map(m => ({ m, from: m.index, texts: [] }));
  for (const s of strings(code).reverse()) { const p = marks.findLast(x => x.from <= s.a); if (p) mapText(s.v, t => { p.texts.push(t); return null; }); }
  return marks;
}
