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

/* Language buttons: UZ RU EN beside the colour button; on a phone only the language in use, the others open under it (owner, 2026-12-26). Which language opens first: i18n/lang.js */
(function () {
  'use strict';
  var L = window.RonnaLang, NAMES = { uz: "O\u2018zbekcha", ru: '\u0420\u0443\u0441\u0441\u043a\u0438\u0439', en: 'English' }; if (!L) return;
  function put(before, after) {
    var d = document.createElement('div'); d.className = 'lang'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Til');
    d.innerHTML = '<button type="button" class="lang-b" aria-expanded="false" aria-label="' + NAMES[L.now] + '">' + L.now.toUpperCase() + '</button><div class="lang-m">' + Object.keys(NAMES).map(function (t) { return '<a href="' + L.to(t) + '" data-t="' + t + '" lang="' + t + '" hreflang="' + t + '" title="' + NAMES[t] + '"' + (t === L.now ? ' aria-current="true"' : '') + '><b>' + t.toUpperCase() + '</b><span>' + NAMES[t] + '</span></a>'; }).join('') + '</div>';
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
