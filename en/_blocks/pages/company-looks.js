/* Ronna block: pages/company-looks: three looks of the company page, one is to be chosen by the owner (?d=1 photos, ?d=2 mosaic, ?d=3 sheets). The words come from company.js and are the same in all three. No dust and nothing borrowed from the service pages. */
(function () {
  'use strict';
  var H1 = "Ronna: an IT company of the artificial intelligence era", KIR = "We build software solutions on the capabilities of artificial intelligence. The goal is simple: your business should run faster, more accurately and at lower cost.";
  var BIZ = "Ronna builds software systems for businesses, large organizations and startups.", BIZ2 = "A team of seasoned specialists: analysis, design, development, security and support.";
  var JM = "The analyst studies your process, the designer turns it into a clear screen, the developer builds it, the tester looks for errors, the engineer launches it.";
  var RASM = ['bank', 'insurance', 'health', 'trade', 'industry', 'logistics', 'construction', 'education', 'service', 'government'];
  var IX = ['web', 'erp', 'ai', 'data', 'devops', 'himoya', 'uiux', 'nishon', 'integ', 'odamlar', 'maslahat', 'yordam'], IS = ['tolov', 'himoya', 'yurak', 'savat', 'sozlama', 'yuk', 'uy', 'fayl', 'yulduz', 'kompaniya'], IJ = ['qidiruv', 'ai', 'server', 'mobil', 'uiux', 'qulf', 'yaxshi'];
  var R = '<svg viewBox="0 0 104 120" aria-hidden="true"><rect class="u" width="12" height="120"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g></svg>';
  var li = function (d, A) { return '<ul class="kv-l">' + d.map(A, function (r) { return '<li>' + d.ik(r[0]) + '<span>' + r[1] + '</span></li>'; }) + '</ul>'; };
  var bosq = function (d) { return '<ol>' + d.map(d.YOL, function (y) { return '<li><h3>' + y[0] + '</h3><p>' + y[1] + '</p></li>'; }) + '</ol>'; };
  var kor = function (E, f, t) { new IntersectionObserver(function (e) { f(e[e.length - 1].isIntersecting); }, { threshold: t || .3 }).observe(E); };
  /* turns by itself while it is on the screen; stops for good once somebody has chosen */
  function aylan(E, n, ms, tanla, RM) { var i = 0, tm = 0, oz = RM; kor(E, function (k) { clearInterval(tm); if (k && !oz) tm = setInterval(function () { if (!document.hidden) tanla(i = (i + 1) % n); }, ms); }); return function (k) { oz = true; clearInterval(tm); tanla(i = k); }; }

  var K = window.RonnaKomp = {};

  /* 1. Photos: the fields themselves are the picture */
  K[1] = {
    html: function (d) {
      var f = function (i) { return '<img src="' + d.rasm + RASM[i] + '.jpg" alt="" ' + (i > 4 ? 'loading="lazy"' : '') + '>'; };
      return '<section class="k1-h"><div class="k1-m"><h1>' + H1 + '</h1><p>' + KIR + '</p></div><div class="k1-t" aria-hidden="true">' + d.map([4, 2, -1, 5, 6], function (i) { return i < 0 ? '<i class="q">' + R + '</i>' : '<i>' + f(i) + '</i>'; }) + '</div></section>' +
        "<section class=\"kv-s k1-q\"><h2>About Ronna</h2><div><p class=\"b\">" + BIZ + '</p><p>' + BIZ2 + '</p></div></section>' +
        "<section class=\"kv-s k1-f\"><header><h2>Our experience</h2><p>Our team has worked in various industries.</p></header><div class=\"k1-a\">" + d.map(d.SOHA, function (s, i) { return '<button type="button" aria-expanded="' + (i === 0) + '">' + f(i) + '<b>' + s[0] + '</b><span><strong>' + s[0] + '</strong><em>' + s[1] + '</em></span></button>'; }) + "</div><p class=\"k1-v\">and more</p></section>" +
        "<section class=\"kv-s k1-i\"><h2>What we do</h2><ul>" + d.map(d.ISH, function (s, i) { return '<li><a href="' + d.manzil(s[0]) + '">' + d.ik(IX[i]) + '<h3>' + s[1] + '</h3><p>' + s[2] + '</p></a></li>'; }) + '</ul></section>' +
        "<section class=\"kv-s k1-k\"><h2>Who we work with</h2><ul>" + d.map(d.KIM, function (s) { return '<li><h3>' + s[0] + '</h3><p>' + s[1] + '</p></li>'; }) + '</ul></section>' +
        "<section class=\"kv-s k1-j\"><header><h2>Our team</h2><p>" + JM + '</p></header><ul>' + d.map(d.JAMOA, function (j, i) { return '<li>' + d.ik(IJ[i]) + '<div><h3>' + j[0] + '</h3><p>' + j[1] + '</p></div></li>'; }) + '</ul></section>' +
        "<section class=\"kv-s k1-y\"><h2>How a project runs</h2>" + bosq(d) + '</section>' +
        "<section class=\"kv-s k1-n\"><div><h2>Quality and security</h2><p>Protection starts at the design stage.</p>" + li(d, d.HIMOYA) + "</div><div><h2>What we are responsible for</h2><p>These apply to every project.</p>" + li(d, d.JAVOB) + '</div></section>';
    },
    yur: function (el, d) {
      var A = el.querySelector('.k1-a'), B = [].slice.call(A.children), t = function (k) { B.forEach(function (b, i) { b.setAttribute('aria-expanded', i === k); }); }, q = aylan(A, B.length, 3400, t, d.RM || innerWidth < 901);
      B.forEach(function (b, i) { b.addEventListener('click', function () { q(i); }); if (matchMedia('(hover:hover)').matches) b.addEventListener('mouseenter', function () { q(i); }); });
    }
  };

  /* 2. Mosaic: the whole company on one board */
  K[2] = {
    html: function (d) {
      return '<section class="k2">' +
        '<div class="k2-h"><h1>' + H1 + '</h1><p>' + KIR + '</p></div><div class="k2-r" aria-hidden="true">' + R + '</div>' +
        "<div class=\"k2-b\"><h2>About Ronna</h2><div><p class=\"b\">" + BIZ + '</p><p>' + BIZ2 + '</p></div></div>' +
        "<div class=\"k2-i\"><h2>What we do</h2><ul>" + d.map(d.ISH, function (s, i) { return '<li><a href="' + d.manzil(s[0]) + '">' + d.ik(IX[i]) + '<span><b>' + s[1] + '</b><small>' + s[2] + '</small></span></a></li>'; }) + '</ul></div>' +
        "<div class=\"k2-f\"><header><h2>Our experience</h2><p>Our team has worked in various industries.</p></header><div class=\"k2-c\">" + d.map(d.SOHA, function (s, i) { return '<button type="button" aria-pressed="' + (i === 0) + '">' + d.ik(IS[i]) + '<span>' + s[0] + '</span></button>'; }) + "<i>and more</i></div><div class=\"k2-p\">" + d.map(d.SOHA, function (s, i) { return '<p' + (i ? '' : ' class="on"') + '>' + s[1] + '</p>'; }) + '</div></div>' +
        "<div class=\"k2-k\"><h2>Who we work with</h2><ul>" + d.map(d.KIM, function (s) { return '<li><h3>' + s[0] + '</h3><p>' + s[1] + '</p></li>'; }) + '</ul></div>' +
        "<div class=\"k2-j\"><h2>Our team</h2><p>" + JM + '</p><ul>' + d.map(d.JAMOA, function (j, i) { return '<li>' + d.ik(IJ[i]) + '<div><h3>' + j[0] + '</h3><p>' + j[1] + '</p></div></li>'; }) + '</ul></div>' +
        "<div class=\"k2-y\"><h2>How a project runs</h2>" + bosq(d) + '</div>' +
        "<div class=\"k2-n\"><h2>Quality and security</h2><p>Protection starts at the design stage.</p>" + li(d, d.HIMOYA) + "</div><div class=\"k2-n\"><h2>What we are responsible for</h2><p>These apply to every project.</p>" + li(d, d.JAVOB) + '</div></section>';
    },
    yur: function (el, d) {
      var F = el.querySelector('.k2-f'), B = [].slice.call(F.querySelectorAll('button')), P = [].slice.call(F.querySelectorAll('.k2-p p')), q = aylan(F, B.length, 2600, function (k) { B.forEach(function (b, i) { b.setAttribute('aria-pressed', i === k); P[i].className = i === k ? 'on' : ''; }); }, d.RM);
      B.forEach(function (b, i) { b.addEventListener('click', function () { q(i); }); });
      if (!d.RM) { var L = [].slice.call(el.querySelectorAll('.k2-y li')); L[0].className = 'on'; aylan(el.querySelector('.k2-y'), L.length, 1900, function (k) { L.forEach(function (l, i) { l.className = i === k ? 'on' : ''; }); }); }
    }
  };

  /* 3. Sheets: every subject is a full sheet of its own colour and slides over the one before */
  K[3] = {
    html: function (d) {
      var s = function (c, h, p, b) { return '<section class="k3-s ' + c + '"><header><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</header>' + b + '</section>'; };
      return '<div class="k3"><section class="k3-s k3-h"><div class="k3-r" aria-hidden="true">' + R + '</div><h1>' + H1 + '</h1><p>' + KIR + '</p></section>' +
        s('oq k3-q', "About Ronna", '', '<div><p class="b">' + BIZ + '</p><p>' + BIZ2 + '</p></div>') +
        s('qo k3-i', "What we do", '', '<ul>' + d.map(d.ISH, function (x, i) { return '<li><a href="' + d.manzil(x[0]) + '">' + d.ik(IX[i]) + '<h3>' + x[1] + '</h3><p>' + x[2] + '</p></a></li>'; }) + '</ul>') +
        s('ku k3-f', "Our experience", "Our team has worked in various industries.", '<ul>' + d.map(d.SOHA, function (x, i) { return '<li>' + d.ik(IS[i]) + '<h3>' + x[0] + '</h3><p>' + x[1] + '</p></li>'; }) + "</ul><p class=\"k3-v\">and more</p>") +
        s('oq k3-k', "Who we work with", '', '<ul>' + d.map(d.KIM, function (x) { return '<li><h3>' + x[0] + '</h3><p>' + x[1] + '</p></li>'; }) + '</ul>') +
        s('qo k3-j', "Our team", JM, '<ul>' + d.map(d.JAMOA, function (x, i) { return '<li>' + d.ik(IJ[i]) + '<div><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div></li>'; }) + '</ul>') +
        s('ku k3-y', "How a project runs", '', bosq(d)) +
        "<section class=\"k3-s oq k3-n\"><div><h2>Quality and security</h2><p>Protection starts at the design stage.</p>" + li(d, d.HIMOYA) + "</div><div><h2>What we are responsible for</h2><p>These apply to every project.</p>" + li(d, d.JAVOB) + '</div></section></div>';
    },
    yur: function (el) {
      /* a sheet taller than the screen sticks by its lower edge, so all of it can be read */
      var S = [].slice.call(el.querySelectorAll('.k3-s')), top = function () { S.forEach(function (s) { s.style.top = Math.min(innerWidth < 901 ? 58 : 64, innerHeight - s.offsetHeight) + 'px'; }); };
      top(); addEventListener('resize', top); if (window.ResizeObserver) { var o = new ResizeObserver(top); S.forEach(function (s) { o.observe(s); }); }
    }
  };

  /* the switch between the three, only on the local copy */
  if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) addEventListener('DOMContentLoaded', function () { var n = (location.search.match(/[?&]d=([123])/) || [0, 1])[1], b = document.createElement('div'); b.className = 'kv-x'; b.innerHTML = [1, 2, 3].map(function (i) { return '<a href="?d=' + i + '"' + (i == n ? ' aria-current="page"' : '') + '>' + i + '</a>'; }).join(''); document.body.appendChild(b); });
})();
