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

/* The language: a round flag beside the colour button, the three names open under it. Which language opens first: i18n/lang.js */
(function () {
  'use strict';
  var L = window.RonnaLang, NAMES = { uz: "O\u2018zbekcha", ru: '\u0420\u0443\u0441\u0441\u043a\u0438\u0439', en: 'English' };
  /* round flags, the list stands upright (owner, 2026-12-27) */
  var FLAGS = { uz: '<svg class="flag" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0099B5" d="M0 0h24v8H0z"/><path fill="#fff" d="M0 8h24v8H0z"/><path fill="#1EB53A" d="M0 16h24v8H0z"/><path fill="#CE1126" d="M0 7.7h24v.7H0zM0 15.6h24v.7H0z"/><path fill="#fff" d="M8.6 2.2a2.6 2.6 0 1 0 0 5 2.6 2.6 0 0 1 0-5zM19.00 2.18L19.17 2.67L19.68 2.68L19.27 2.99L19.42 3.48L19.00 3.19L18.58 3.48L18.73 2.99L18.32 2.68L18.83 2.67ZM17.00 2.18L17.17 2.67L17.68 2.68L17.27 2.99L17.42 3.48L17.00 3.19L16.58 3.48L16.73 2.99L16.32 2.68L16.83 2.67ZM15.00 2.18L15.17 2.67L15.68 2.68L15.27 2.99L15.42 3.48L15.00 3.19L14.58 3.48L14.73 2.99L14.32 2.68L14.83 2.67ZM19.00 3.98L19.17 4.47L19.68 4.48L19.27 4.79L19.42 5.28L19.00 4.99L18.58 5.28L18.73 4.79L18.32 4.48L18.83 4.47ZM17.00 3.98L17.17 4.47L17.68 4.48L17.27 4.79L17.42 5.28L17.00 4.99L16.58 5.28L16.73 4.79L16.32 4.48L16.83 4.47ZM15.00 3.98L15.17 4.47L15.68 4.48L15.27 4.79L15.42 5.28L15.00 4.99L14.58 5.28L14.73 4.79L14.32 4.48L14.83 4.47ZM13.00 3.98L13.17 4.47L13.68 4.48L13.27 4.79L13.42 5.28L13.00 4.99L12.58 5.28L12.73 4.79L12.32 4.48L12.83 4.47ZM19.00 5.78L19.17 6.27L19.68 6.28L19.27 6.59L19.42 7.08L19.00 6.79L18.58 7.08L18.73 6.59L18.32 6.28L18.83 6.27ZM17.00 5.78L17.17 6.27L17.68 6.28L17.27 6.59L17.42 7.08L17.00 6.79L16.58 7.08L16.73 6.59L16.32 6.28L16.83 6.27ZM15.00 5.78L15.17 6.27L15.68 6.28L15.27 6.59L15.42 7.08L15.00 6.79L14.58 7.08L14.73 6.59L14.32 6.28L14.83 6.27ZM13.00 5.78L13.17 6.27L13.68 6.28L13.27 6.59L13.42 7.08L13.00 6.79L12.58 7.08L12.73 6.59L12.32 6.28L12.83 6.27ZM11.00 5.78L11.17 6.27L11.68 6.28L11.27 6.59L11.42 7.08L11.00 6.79L10.58 7.08L10.73 6.59L10.32 6.28L10.83 6.27Z"/></svg>', ru: '<svg class="flag" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M0 0h24v8H0z"/><path fill="#0039A6" d="M0 8h24v8H0z"/><path fill="#D52B1E" d="M0 16h24v8H0z"/></svg>', en: '<svg class="flag" viewBox="0 0 24 24" aria-hidden="true"><path fill="#012169" d="M0 0h24v24H0z"/><path stroke="#fff" stroke-width="4.8" d="m0 0 24 24M24 0 0 24"/><path stroke="#C8102E" stroke-width="1.8" d="m0 0 24 24M24 0 0 24"/><path stroke="#fff" stroke-width="7.6" d="M12 0v24M0 12h24"/><path stroke="#C8102E" stroke-width="4.4" d="M12 0v24M0 12h24"/></svg>' }; if (!L) return;
  function put(before, after) {
    var d = document.createElement('div'); d.className = 'lang'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Til');
    d.innerHTML = '<button type="button" class="lang-b" aria-expanded="false" aria-label="' + NAMES[L.now] + '">' + FLAGS[L.now] + '</button><div class="lang-m">' + Object.keys(NAMES).map(function (t) { return '<a href="' + L.to(t) + '" data-t="' + t + '" lang="' + t + '" hreflang="' + t + '" title="' + NAMES[t] + '"' + (t === L.now ? ' aria-current="true"' : '') + '>' + FLAGS[t] + '<span>' + NAMES[t] + '</span></a>'; }).join('') + '</div>';
    if (before) before.insertAdjacentElement('beforebegin', d); else after.insertAdjacentElement('afterend', d);
    var b = d.firstChild, open = function (y) { d.classList.toggle('on', y); b.setAttribute('aria-expanded', y); };
    b.addEventListener('click', function () { open(!d.classList.contains('on')); });
    document.addEventListener('click', function (e) { if (!d.contains(e.target)) open(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { open(false); b.focus(); } });
    d.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); var t = a.getAttribute('data-t'); open(false); if (t === L.now) return;
      var kept = L.keep(t); location.href = L.to(t) + (kept ? '' : '?lang=' + t) + location.hash;
    });
  }
  function go() { if (document.querySelector('.lang')) return; var h = document.querySelector('.ntools [data-theme-toggle]'), n = document.querySelector('.tu-top nav'); if (h) put(h); else if (n) put(null, n); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
