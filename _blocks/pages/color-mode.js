/* Ronna block: pages/color-mode. Light and dark for the whole site (owner, 2026-12-24). The home has its own switch (shared/theme.js); this file carries the same choice to the service pages
   and puts the switch in their bar. Load it in <head>, before the page is built. The look: color-mode.css. */
(function () {
  'use strict';
  var H = document.documentElement, KEY = 'ronna-look:' + (window.RONNA_ASOS || location.pathname).replace(/404\.html$/, '').split(/\/(?:services|contact|company)\//)[0].replace(/\/$/, '') + '/', oqi = function () { var t = null; try { t = sessionStorage.getItem(KEY); } catch (e) {} return t === 'dark' ? 'dark' : 'light'; };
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
