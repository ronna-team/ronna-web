/* Ronna block: pages/home (2026-12-24): what stands around the services on the home: the order form, the menu and the footer links. The AI ideas, company and products sections were taken out by the owner on 2026-12-25 (archive: ~/ronna/_arxiv/bolimlar-va-matn-2026-12-25).
   RonnaYangi.qur() after RonnaBody.mount. Look: home.css (yn-). */
(function () {
  'use strict';
  var Y = window.RonnaYangi, map = function (a, f) { return a.map(f).join(''); };
  // the order form is the one of the UI kit (tur/ui.js)
  Y.forma = function () { var T = Y.X.map(function (x) { return x.nom; }); T.unshift(T.splice(T.indexOf("Artificial intelligence"), 1)[0]); return window.RonnaUI.forma({ id: 'aloqa', xiz: T }); };
  // every arrow in a button moves the same way
  Y.oklar = function (r) { [].forEach.call(r.querySelectorAll('.rn-btn .rn-ar,.rn-btn .rb-ar,.rn-btn>svg:last-child'), function (a) { var t = document.createElement('i'); t.innerHTML = Y.ok; a.replaceWith(t.firstChild); }); };
  Y.qur = function () {
    var xz = document.querySelector('#body #xizmatlar'), ona = xz.parentNode;
    var P = window.RonnaXona.portfolio(xz); if (P && P.el) P.el.remove(); var yn = xz.querySelector('.xo-yana'); if (yn) yn.remove();   // menu and order form come from there, the empty portfolio does not
    var vn = Y.vn || +new URLSearchParams(location.search).get('v') || 0, VS = vn && Y.variant ? Y.variant(xz, vn) : null;   // ?v=1..12: another look of the services
    if (document.documentElement.hasAttribute('data-xiz')) {   // the owner's own lines (2026-12-24): one at the order form, one in the footer
      var ah = document.getElementById('aloqa'); if (ah) ah.replaceWith(Y.forma());
      if (window.RonnaBody) RonnaBody.slogan = "Together into the future.";
    }
    try { sessionStorage.setItem('ronna-uy', location.pathname + location.search); } catch (e) {}   // service pages come back to this home
    var products = window.RonnaProducts && RonnaProducts.section(Y.ok), form = document.getElementById('aloqa');
    if (products && form) { form.before(products); if (window.RonnaChang) RonnaChang.yig(products.querySelector('h2')); }
    var H = [['#xizmatlar', "Services"]].concat(products ? [['#' + RonnaProducts.id, RonnaProducts.name]] : [], [[Y.kompaniyaYol ? Y.kompaniyaYol() : 'company/', "Company"], [Y.aloqaYol ? Y.aloqaYol() : '#aloqa', "Contact"]]).map(function (a) { return '<a href="' + a[0] + '">' + a[1] + '</a>'; }).join('');
    [].forEach.call(document.querySelectorAll('#nav .rn-nav__links,#hdr .rn-nav__links,#hdr nav:not(.rn-nav),#xo-mn'), function (n) { n.innerHTML = H; });
    var n = 0; (function pas() { [].forEach.call(document.querySelectorAll('.rb-foot p, footer p'), function (q) { if (/^Ronna: dasturiy/.test(q.textContent)) q.textContent = q.textContent.replace(/^Ronna:.*?kompaniya\./, "Ronna: full-cycle IT company."); }); var ey = document.querySelector('footer.rb-foot'); if (ey && Y.oyoq && document.documentElement.hasAttribute('data-xiz')) Y.oyoq(ey); var f = document.querySelector('.rb-foot__nav'); if (f) f.innerHTML = H + map(Y.X, function (x) { return '<a href="' + Y.manzil(x.id) + '">' + x.nom + '</a>'; });
      Y.oklar(document); if (++n < 12) setTimeout(pas, 250); })();
    // back from a service page (#x-<id>): straight to its sheet
    var m = /^#x-(\w+)$/.exec(location.hash), i = m ? Y.X.indexOf(Y.top(m[1])) : -1, u = 0;
    if (i >= 0 && VS) setTimeout(function () { VS.go(m[1]); }, 400);
    if (VS && location.hash === '#xizmatlar') setTimeout(function () { VS.scrollIntoView({ behavior: 'instant' }); }, 60);
    if (i >= 0 && !VS) (function top() { var b = document.querySelector('#xizmatlar [data-go="' + i + '"]'); if (!b) return ++u < 40 && setTimeout(top, 100); var o = window.scrollTo; window.scrollTo = function (x, y) { o.call(window, { top: x && x.top != null ? x.top : y, behavior: 'instant' }); }; try { b.click(); } finally { window.scrollTo = o; } })();
  };
})();
