/* Ronna block: pages/home-body. The places of the home page under the opening: services, order form, footer, and the menu of a phone. pages/home.js fills them.
   It stands here instead of body/body.js + service-rooms/block.js (2026-12-27): those built eight more sections nobody saw (problems, prices, questions, portfolio ...) and fetched the drawings for them, a quarter of the page's weight. */
(function () {
  'use strict';
  var LOGO = '<svg class="rb-logo" viewBox="0 0 480 120" role="img" aria-label="Ronna"><rect x="0" y="0" width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>';
  window.RonnaBody = {
    mount: function (el) {
      el.innerHTML = '<div class="rb-body"><section class="rb-sec" id="xizmatlar"></section><section class="rb-sec" id="aloqa"></section><footer class="rb-foot"><a class="rb-foot__logo" href="#top">' + LOGO + '</a></footer></div>'; return { el: el.firstChild };
    },
    // the links themselves are written by home.js
    menu: function () {
      var nv = document.getElementById('nav'); if (!nv || document.getElementById('xo-mn')) return; var b = document.createElement('button'), d = document.createElement('div');
      b.type = 'button'; b.className = 'xo-mb'; b.textContent = 'Menyu'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'xo-mn'); d.id = 'xo-mn'; d.hidden = true; (nv.querySelector('.ntools') || nv).appendChild(b); nv.appendChild(d);
      function show(v) { d.hidden = !v; b.setAttribute('aria-expanded', v); } b.addEventListener('click', function () { show(d.hidden); }); d.addEventListener('click', function () { show(false); }); addEventListener('keydown', function (e) { if (e.key === 'Escape') show(false); });
    }
  };
})();
