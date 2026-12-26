/* Keeps the site in the browser, so the second visit opens from this computer and not from the network.
   Files whose address changes with their content (?v=..., assets/, the sign drawings, letters) are taken from here at once; pages are always asked for first, the kept copy is used only when the network is silent.
   WORDS is filled in by the build: when a translation changes, everything kept is dropped. */
const WORDS = '65a3450222', NAME = 'ronna-' + WORDS, LIMIT = 220;
const forever = u => u.origin === location.origin ? u.searchParams.has('v') || /\/assets\/|\/services\/[\w.-]+-[\w-]{8}\.js$/.test(u.pathname) : u.host === 'fonts.gstatic.com';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('ronna-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));

async function keep(req, res) {
  if (!res.ok && res.type !== 'opaque') return;
  const c = await caches.open(NAME), u = new URL(req.url);
  if (u.searchParams.has('v')) for (const k of await c.keys(req, { ignoreSearch: true })) if (k.url !== req.url) await c.delete(k);   // the older version of the same file
  await c.put(req, res);
  const all = await c.keys(); for (const k of all.slice(0, Math.max(0, all.length - LIMIT))) await c.delete(k);
}
const ask = (e, req) => fetch(req).catch(err => { if (req.mode === 'navigate') throw err; return fetch(req); }).then(r => { e.waitUntil(keep(req, r.clone()).catch(() => {})); return r; });

self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || req.cache === 'no-store' || req.headers.has('range') || u.pathname.endsWith('/version.txt')) return;
  if (forever(u)) { e.respondWith(caches.match(req).then(r => r || ask(e, req))); return; }
  if (u.host === 'fonts.googleapis.com') { e.respondWith(caches.match(req).then(r => { const n = ask(e, req); if (r) { n.catch(() => {}); return r; } return n; })); return; }
  if (u.origin !== location.origin) return;
  e.respondWith(ask(e, req).catch(err => caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(r => { if (r) return r; throw err; })));
});
