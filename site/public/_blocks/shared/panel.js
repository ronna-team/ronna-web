/* Ronna block: shared/panel. The site follows the admin panel: what is published there stands here (owner, 2026-12-28: one backend, one database).
   i18n/lang.js puts two scripts at the very top of the page: the panel's own answer (window.RonnaPanel, see PublicSiteController.script) and this file, so the page is drawn with the right words from the start and nothing jumps.
   When the panel does not answer, the last answer kept in this browser is used, and without it the site stands with its own words.
     words      every changed text: {was: {uz, ru, en}, now: {uz, ru, en}}; put in by i18n/words.js
     services   order and visibility, by the last part of the address (services.js)       menu, sections, languages   here, as a style
     form       which fields are asked (ui.js)       company, socials   contacts (footer.js)       requests go to the panel (send-request.js) */
(function () {
  'use strict';
  var L = window.RonnaLang, P = window.RonnaPanel, KEY = 'ronna-panel', css = '';
  try { if (P) localStorage.setItem(KEY, JSON.stringify(P)); else P = window.RonnaPanel = JSON.parse(localStorage.getItem(KEY)) || undefined; } catch (e) { }
  if (!P) return;

  var to = function (p) { return L.page === p ? ':is([href$="' + p + '"],[href="./"])' : '[href$="' + p + '"]'; };   // a page calls itself "./"
  var LINK = { '#services': '[href$="#xizmatlar"]', 'company/': to('company/'), 'contact/': to('contact/') }, BAR = ['#nav .rn-nav__links', '.tu-top nav', '#xo-mn'];
  P.menu.forEach(function (m, i) {
    var a = LINK[m.href]; if (!a) return; var list = m.href === '#services', own = BAR.map(function (b) { return b + '>a' + a; }).concat(list ? BAR.map(function (b) { return b + '>details'; }) : []).join();
    if (!m.visible) css += own + '{display:none!important}'; else if (P.menuMoved) css += own + '{order:' + (i + 1) + '}';
  });
  if (P.menuMoved) css += '#xo-mn:not([hidden]){display:flex;flex-direction:column}';
  P.sections.forEach(function (s) { var id = { services: '#xizmatlar,.vr-sec', contact: '#aloqa' }[s.id]; if (id && !s.visible) css += id.replace(/(^|,)/g, '$1.rb-body>') + '{display:none!important}'; });
  // a language that is switched off leaves the list of flags, and its pages lead to the Uzbek ones
  P.languages.forEach(function (l) { if (l.enabled || l.code === 'uz') return; css += '.lang a[data-t="' + l.code + '"]{display:none!important}'; if (L.now === l.code) { L.keep('uz'); location.replace(L.to('uz')); } });
  if (css) { var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }

  if (P.words.length) document.write('<script src="' + L.root + '_words/words.js?v=' + L.words + '"><\/script>');
})();
