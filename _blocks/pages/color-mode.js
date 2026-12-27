/* Ronna block: pages/color-mode. Light and dark for the whole site (owner, 2026-12-24). The home has its own switch (shared/theme.js); this file carries the same choice to the service pages
   and puts the switch in their bar. Load it in <head>, before the page is built. The look: color-mode.css. */
/* Rest (2026-12-26): what is not on the screen does not move. Every section out of sight gets data-rest and its css animations stand still; without this the browser counts hundreds of unseen ones in every picture.
   The spark that walks from word to word (s-z): one clock lights only the words whose turn has come, instead of an endless animation in every word. The look is the same: 5 seconds a round, .13 s from word to word. */
(function () {
  'use strict';
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var D = document, seen = new WeakSet(), io = new IntersectionObserver(function (E) { E.forEach(function (e) { e.target.toggleAttribute('data-rest', !e.isIntersecting); }); }, { rootMargin: '-1px 0px' });
  function find() { D.querySelectorAll('section,footer').forEach(function (e) { if (!seen.has(e)) { seen.add(e); io.observe(e); } }); }
  ['DOMContentLoaded', 'ronna:body-ready', 'ronna:theme'].forEach(function (n) { D.addEventListener(n, find); }); addEventListener('load', function () { find(); setTimeout(find, 1500); });
  var W = D.getElementsByTagName('s-z'), k = 0, ROUND = 38;
  D.addEventListener('animationend', function (e) { if (e.target.localName === 's-z') e.target.classList.remove('on'); });
  setInterval(function () {
    if (D.hidden) return; k = (k + 1) % ROUND;
    for (var a = D.querySelectorAll('.vr-tm>.vr-i'), q = 0; q < a.length; q++) { var y = a[q].style.visibility === 'hidden'; if (a[q].hasAttribute('data-rest') !== y) a[q].toggleAttribute('data-rest', y); }   // the services that wait behind the one shown (no css rule on the style attribute: it would make every moved line count the whole page again)
    for (var i = 0, n = W.length, w; i < n; i++) { w = W[i]; if (w._i == null) w._i = (parseInt(w.style.getPropertyValue('--i'), 10) || 0) % ROUND; if (w._i === k && !w.closest('[data-rest]')) w.classList.add('on'); }
  }, 130);
  // the glow of the red buttons breathes: 4.3 s, twelve steps a second are enough for so slow a light
  var RED = ':is(.vr-b,.rn-btn--primary,.tu-b:not(.tu-b2),:is(.a-f,.tu-ar) .u-t[type=submit])', B = [], m = 0;
  setInterval(function () {
    if (D.hidden) return; if (m++ % 24 === 0) B = [].slice.call(D.querySelectorAll(RED)); var g = .5 - .5 * Math.cos(performance.now() / 4300 * 2 * Math.PI), s = '0 0 ' + (26 * g).toFixed(1) + 'px ' + (2 * g).toFixed(1) + 'px rgba(255,40,50,.5)';
    B.forEach(function (b) { if (!b.closest('[data-rest]')) b.style.boxShadow = s; });
  }, 83);
})();

(function () {
  'use strict';
  var H = document.documentElement, KEY = 'ronna-look:' + (window.RONNA_ASOS || location.pathname).replace(/404\.html$/, '').split(/\/(?:services|contact|company)\//)[0].replace(/\/$/, '').replace(/\/(?:ru|en)$/, '') + '/', oqi = function () { var t = null; try { t = sessionStorage.getItem(KEY); } catch (e) {} return t === 'dark' ? 'dark' : 'light'; };
  addEventListener('pageshow', function (e) { if (!e.persisted) return; if (window.RonnaTheme) RonnaTheme.set(oqi(), false); else qoy(oqi()); });
  if (window.RonnaTheme) return;
  var SUN = '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>', MOON = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>', b;
  function qoy(t) {
    var eski = H.getAttribute('data-theme'); H.setAttribute('data-theme', t); H.setAttribute('data-rj', ''); var d = t === 'dark';
    [].forEach.call(document.querySelectorAll('.tu.yx'), function (e) { e.setAttribute('data-fon', d ? 'tun' : 'oq'); }); [].forEach.call(document.querySelectorAll('.tu-ar'), function (e) { e.classList.toggle('u-qora', d); });
    if (b) { b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (d ? SUN : MOON) + '</svg>'; b.setAttribute('aria-label', d ? "Yorug' ko'rinishga o'tish" : "Qorong'i ko'rinishga o'tish"); }
    if (eski && eski !== t) document.dispatchEvent(new CustomEvent('ronna:theme', { detail: { theme: t } }));
  }
  qoy(oqi());
  document.addEventListener('DOMContentLoaded', function () { var n = document.querySelector('.tu-top nav'); if (n) { b = document.createElement('button'); b.type = 'button'; b.className = 'rj-b'; n.insertAdjacentElement('afterend', b); b.addEventListener('click', function () { var t = H.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; try { sessionStorage.setItem(KEY, t); } catch (e) {} qoy(t); }); } qoy(oqi()); });
})();

/* The language: a flag beside the colour button, the three names open under it. Which language opens first: i18n/lang.js */
(function () {
  'use strict';
  var L = window.RonnaLang, NAMES = { uz: "O\u2018zbekcha", ru: '\u0420\u0443\u0441\u0441\u043a\u0438\u0439', en: 'English' };
  /* flags are rectangles with soft corners, the list stands upright (owner, 2026-12-27) */
  var FLAGS = { uz: '<svg class="flag" viewBox="0 0 36 24" aria-hidden="true"><path fill="#0099B5" d="M0 0h36v8H0z"/><path fill="#fff" d="M0 8h36v8H0z"/><path fill="#1EB53A" d="M0 16h36v8H0z"/><path fill="#CE1126" d="M0 7.7h36v.7H0zM0 15.6h36v.7H0z"/><path fill="#fff" d="M6.6 1.2a2.9 2.9 0 1 0 0 5.6 2.9 2.9 0 0 1 0-5.6zM16.60 1.10L16.80 1.67L17.41 1.69L16.92 2.06L17.10 2.64L16.60 2.29L16.10 2.64L16.28 2.06L15.79 1.69L16.40 1.67ZM14.50 1.10L14.70 1.67L15.31 1.69L14.82 2.06L15.00 2.64L14.50 2.29L14.00 2.64L14.18 2.06L13.69 1.69L14.30 1.67ZM12.40 1.10L12.60 1.67L13.21 1.69L12.72 2.06L12.90 2.64L12.40 2.29L11.90 2.64L12.08 2.06L11.59 1.69L12.20 1.67ZM16.60 3.10L16.80 3.67L17.41 3.69L16.92 4.06L17.10 4.64L16.60 4.29L16.10 4.64L16.28 4.06L15.79 3.69L16.40 3.67ZM14.50 3.10L14.70 3.67L15.31 3.69L14.82 4.06L15.00 4.64L14.50 4.29L14.00 4.64L14.18 4.06L13.69 3.69L14.30 3.67ZM12.40 3.10L12.60 3.67L13.21 3.69L12.72 4.06L12.90 4.64L12.40 4.29L11.90 4.64L12.08 4.06L11.59 3.69L12.20 3.67ZM10.30 3.10L10.50 3.67L11.11 3.69L10.62 4.06L10.80 4.64L10.30 4.29L9.80 4.64L9.98 4.06L9.49 3.69L10.10 3.67ZM16.60 5.10L16.80 5.67L17.41 5.69L16.92 6.06L17.10 6.64L16.60 6.29L16.10 6.64L16.28 6.06L15.79 5.69L16.40 5.67ZM14.50 5.10L14.70 5.67L15.31 5.69L14.82 6.06L15.00 6.64L14.50 6.29L14.00 6.64L14.18 6.06L13.69 5.69L14.30 5.67ZM12.40 5.10L12.60 5.67L13.21 5.69L12.72 6.06L12.90 6.64L12.40 6.29L11.90 6.64L12.08 6.06L11.59 5.69L12.20 5.67ZM10.30 5.10L10.50 5.67L11.11 5.69L10.62 6.06L10.80 6.64L10.30 6.29L9.80 6.64L9.98 6.06L9.49 5.69L10.10 5.67ZM8.20 5.10L8.40 5.67L9.01 5.69L8.52 6.06L8.70 6.64L8.20 6.29L7.70 6.64L7.88 6.06L7.39 5.69L8.00 5.67Z"/></svg>', ru: '<svg class="flag" viewBox="0 0 36 24" aria-hidden="true"><path fill="#fff" d="M0 0h36v8H0z"/><path fill="#0039A6" d="M0 8h36v8H0z"/><path fill="#D52B1E" d="M0 16h36v8H0z"/></svg>', en: '<svg class="flag" viewBox="0 0 36 24" aria-hidden="true"><path fill="#012169" d="M0 0h36v24H0z"/><path stroke="#fff" stroke-width="4.8" d="M0 0l36 24M36 0L0 24"/><path stroke="#C8102E" stroke-width="1.7" d="M0 0l36 24M36 0L0 24"/><path stroke="#fff" stroke-width="8" d="M18 0v24M0 12h36"/><path stroke="#C8102E" stroke-width="4.8" d="M18 0v24M0 12h36"/></svg>' }; if (!L) return;
  function put(before, after) {
    var d = document.createElement('div'); d.className = 'lang'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Til');
    d.innerHTML = '<button type="button" class="lang-b" aria-expanded="false" aria-label="' + NAMES[L.now] + '">' + FLAGS[L.now] + '</button><div class="lang-m">' + Object.keys(NAMES).map(function (t) { return '<a href="' + L.to(t) + '" data-t="' + t + '" lang="' + t + '" hreflang="' + t + '" title="' + NAMES[t] + '"' + (t === L.now ? ' aria-current="true"' : '') + '>' + FLAGS[t] + '<span>' + NAMES[t] + '</span></a>'; }).join('') + '</div>';
    if (before) before.insertAdjacentElement('beforebegin', d); else after.insertAdjacentElement('afterend', d);
    var b = d.firstChild, open = function (y) { d.classList.toggle('on', y); b.setAttribute('aria-expanded', y); };
    b.addEventListener('click', function () { open(!d.classList.contains('on')); ready(); });   // the other languages come while the list is being read
    var ready = function () { if (navigator.connection && navigator.connection.saveData) return; Object.keys(NAMES).filter(function (t) { return t !== L.now; }).reduce(function (p, t) { return p.then(function () { return bring(t); }); }, Promise.resolve()); };
    if (matchMedia('(hover:hover)').matches) b.addEventListener('pointerenter', ready, { once: true });
    ['pointerover', 'pointerdown', 'focusin'].forEach(function (n) { d.addEventListener(n, function (e) { var a = e.target.closest('a'); if (a && a.getAttribute('data-t') !== L.now) bring(a.getAttribute('data-t')); }, { passive: true }); });
    document.addEventListener('click', function (e) { if (!d.contains(e.target)) open(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { open(false); b.focus(); } });
    d.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); var t = a.getAttribute('data-t'); open(false); if (t === L.now) return;
      if (d.dataset.busy) return; d.dataset.busy = 1; d.lastChild.style.transition = 'none'; b.innerHTML = FLAGS[t]; setTimeout(function () { delete d.dataset.busy; d.lastChild.style.transition = ''; b.innerHTML = FLAGS[L.now]; }, 6000);   // the list goes at once: it must not stay in the old picture
      // this page stays alive until the other one is in the browser, at most three seconds
      Promise.race([bring(t), new Promise(function (r) { setTimeout(r, 3000); })]).then(function () {
        var kept = L.keep(t); try { sessionStorage.setItem('ronna-swap', JSON.stringify(place(t, !e.detail))); } catch (e) { }
        var s = document.createElement('style'); s.textContent = '@view-transition{navigation:auto}'; document.head.appendChild(s);
        location.href = L.to(t) + (kept ? '' : '?lang=' + t) + location.hash;
      });
    });
  }
  /* the files of the same page in the other language: the ones this page has used, under their addresses there */
  var brought = {};
  function bring(t) {
    if (brought[t]) return brought[t];
    var home = L.to(L.now).slice(0, L.to(L.now).length - L.page.length), there = L.to(t).slice(0, L.to(t).length - L.page.length), text = '', get = function (u) { return fetch(u).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }); };
    var F = performance.getEntriesByType('resource').map(function (r) { return r.name.split(/[?#]/)[0]; }).filter(function (u, i, A) { return u.indexOf(home) === 0 && /\.(js|css)$/.test(u) && A.indexOf(u) === i; }).map(function (u) { return u.slice(home.length); }), own = F.filter(function (f) { return /^assets\//.test(f); });
    return brought[t] = Promise.all([L.to(t), there].concat(own.map(function (f) { return there + f; })).map(get)).then(function (A) {
      text = A.join('\n'); var marks = {}, m = /RonnaV=(\{[^}]*\})/.exec(text); try { marks = JSON.parse(m[1]); } catch (e) { }
      return Promise.all(F.filter(function (f) { return own.indexOf(f) < 0; }).map(function (f) { var v = marks[f.replace(/^_blocks\//, '')], q = v ? 0 : text.indexOf(f.replace(/^services\//, '') + '?v='); if (!v && q >= 0) v = text.substr(q + f.replace(/^services\//, '').length + 3, 8); return get(there + f + (v ? '?v=' + v : '')); }));
    });
  }
  /* where the visitor stands: the section on the screen and how far into it, the kind of service, the line under the word, what is typed */
  var PARTS = 'section,footer,#story,.vr-tr,.yx-tr';
  function place(t, key) {
    var A = [].slice.call(document.querySelectorAll(PARTS)), n = -1; A.forEach(function (e, i) { var r = e.getBoundingClientRect(); if (r.height && r.top <= 1 && r.bottom > 1) n = i; });
    var r = n < 0 ? null : A[n].getBoundingClientRect(), P = document.querySelector('.vr-tm'), Z = window.RonnaYulduz;
    return { to: t, key: key, at: Date.now(), y: scrollY, n: n, k: r ? -r.top / r.height : 0, tur: P && P.hozir ? P.hozir() : 0, oi: Z && Z.hozir ? Z.hozir() : 0, typed: [].map.call(document.querySelectorAll('form input,form textarea'), function (i) { return /checkbox|radio|file|hidden/.test(i.type) ? '' : i.value; }) };
  }
  /* the new page: brought to the same place under the old picture, then the old picture goes */
  function settle() {
    var W = L.swap, t0 = performance.now(), still = 0, was = -1, turned = false, typed = false, lead = null; if (!W) return;
    (function look() {
      var A = document.querySelectorAll(PARTS), e = A[W.n], r = e && e.getBoundingClientRect(), y = r && r.height ? r.top + scrollY + W.k * r.height : W.y, P = document.querySelector('.vr-tm'), n = performance.now();
      if (Math.abs(scrollY - y) > 1) scrollTo({ top: y, behavior: 'instant' });
      var stage = document.querySelector('.vr-tm,.yx-b'), q = stage && stage.getBoundingClientRect(), seen = q && q.height && q.top < innerHeight && q.bottom > 0, home = document.getElementById('story');
      if (P && P.hozir && seen && W.tur && !turned && still > 6 && window.RonnaTimsol) turned = P.tur(W.tur) !== false;
      var I = document.querySelectorAll('form input,form textarea'); if (!typed && I.length === W.typed.length) { typed = true; W.typed.forEach(function (v, i) { if (v) { I[i].value = v; I[i].dispatchEvent(new Event('input', { bubbles: true })); } }); }
      still = Math.abs(scrollY - was) < 1 ? still + 1 : 0; was = scrollY;
      var ready = document.readyState === 'complete' && still > 3 && (!home || document.getElementById('body') && document.getElementById('body').firstChild && (!window.RonnaBoot || RonnaBoot.open)) && (!seen || stage.querySelector('canvas:not(.yx-oq)') && (!P || !W.tur || turned));
      if (!ready) lead = null; else if (lead === null) lead = n;
      if (lead !== null && n - lead > (seen ? 620 : 260) || n - t0 > 4500) return done(); setTimeout(look, 16);
    })();
    function done() { L.swap = null; document.documentElement.classList.add('rl-go'); setTimeout(function () { var s = document.getElementById('ronna-swap'); if (s) s.remove(); document.documentElement.classList.remove('rl-go'); var b = W.key && document.querySelector('.lang-b'); if (b) b.focus({ preventScroll: true }); }, 500); }
  }
  settle();
  function go() { if (document.querySelector('.lang')) return; var h = document.querySelector('.ntools [data-theme-toggle]'), n = document.querySelector('.tu-top nav'); if (h) put(h); else if (n) put(null, n); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
