/* Ronna block: pages/privacy: the bar and the footer round the privacy policy, whose text stands in privacy/index.html (Uzbek; Russian and English: site/i18n). Company, contacts and date are filled in by the build (i18n/translate.mjs).
   Change the text whenever the site starts to collect, send or keep something else. The periods it names are kept by: the mailbox (requests), Google Analytics > Data retention (visits), deploy/server-setup.sh (error records). */
(function () {
  'use strict';
  var Y = window.RonnaYangi, D = document, map = function (a, f) { return a.map(f).join(''); };
  var LOGO = '<svg viewBox="0 0 480 120" aria-hidden="true"><rect width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>';
  Y.siyosat = function (o) {
    var main = D.querySelector('.mx'), el = D.createElement('div'), again = main.querySelector('button'); Y.ildiz = o.ildiz + 'services/';
    el.className = 'tu yx'; el.setAttribute('data-fon', D.documentElement.getAttribute('data-theme') === 'dark' ? 'tun' : 'oq');
    el.innerHTML = '<header class="tu-top"><a class="tu-lg" href="' + o.ildiz + '" aria-label="Ronna bosh sahifasi">' + LOGO + '</a><nav aria-label="Asosiy"><details><summary>Xizmatlar</summary><div class="tu-dd">' + map(Y.X, function (k) { return '<a href="' + Y.manzil(k.id) + '">' + k.nom + '</a>'; }) + '</div></details><a class="tu-al" href="' + Y.kompaniyaYol() + '">Kompaniya</a><a class="tu-al" href="' + Y.aloqaYol() + '">Aloqa</a></nav><a class="tu-b tu-cta" href="' + Y.aloqaYol() + '#ariza">Loyihani boshlash ' + Y.ok + '</a></header><footer class="oy">' + Y.oyoqHtml({ uy: o.ildiz, aloqa: Y.aloqaYol() + '#ariza', tug: 'tu-b', logo: LOGO }) + '</footer>';
    main.before(el); el.lastChild.before(main);
    var dt = el.querySelector('details'); D.addEventListener('click', function (e) { if (dt.open && !dt.contains(e.target)) dt.open = false; }); addEventListener('keydown', function (e) { if (e.key === 'Escape' && dt.open) { dt.open = false; dt.firstChild.focus(); } });
    // the question about visits lives only on ronna.uz (shared/analytics.js, a deferred script)
    D.addEventListener('DOMContentLoaded', function () { if (!window.RonnaVisits) return; again.hidden = false; again.addEventListener('click', window.RonnaVisits); });
  };
})();
