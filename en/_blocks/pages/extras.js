/* Ronna block: pages/extras. See extras.css. Needs dust/grains.js for the logo. window.RonnaR() gives the waiting R */
(function () {
  'use strict';
  var D = document, H = D.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.RonnaR = function () { return '<svg class="qs-r" viewBox="0 0 104 124" aria-hidden="true"><path pathLength="100" d="M6 118V11H58A23 23 0 0 1 58 57H24H58L87 118"/><path class="y" pathLength="100" d="M6 118V11H58A23 23 0 0 1 58 57H24H58L87 118"/><path class="y" pathLength="100" d="M6 118V11H58A23 23 0 0 1 58 57H24H58L87 118"/><path class="y" pathLength="100" d="M6 118V11H58A23 23 0 0 1 58 57H24H58L87 118"/></svg>'; };
  /* the logo in the bar as dust. It is small, so the grains are fine, dense and stand on a faint sharp copy: the word stays readable. ?logo=oddiy keeps the plain one */
  function chang(a) {
    var s = a.querySelector('svg'), Q = window.RonnaQum; if (!s || !Q) return; a.classList.add('qs-l'); var w = s.getBoundingClientRect().width, h = s.getBoundingClientRect().height; if (!w || !h) return;
    var och = H.getAttribute('data-theme') === 'light', K = 5, P = 6, m = D.createElement('canvas'), g = m.getContext('2d', { willReadFrequently: true }), pr = Math.min(3, Math.max(2, devicePixelRatio || 1)), C = [], i; m.width = (w + P * 2) * K; m.height = (h + P * 2) * K; g.scale(K, K); Q.logo(g, P, P, h, och ? { R: '#E10014', A: '#141214' } : { R: '#FF1428', A: '#F4F0ED' });
    for (i = 0; i < 3; i++) { var c = D.createElement('canvas'), x = c.getContext('2d'); c.width = (w + P * 2) * pr; c.height = (h + P * 2) * pr; C.push(x); if (!i) { x.imageSmoothingQuality = 'high'; if (!och) { x.filter = 'blur(' + 3 * pr + 'px)'; x.globalAlpha = .55; x.drawImage(m, 0, 0, c.width, c.height); x.filter = 'none'; } x.globalAlpha = och ? .92 : .42; x.drawImage(m, 0, 0, c.width, c.height); } x.setTransform(pr, 0, 0, pr, 0, 0); }
    var d = g.getImageData(0, 0, m.width, m.height).data, n = Math.round(w * h * 2.4), t = 0; for (i = 0; t < n && i < n * 30; i++) { var X = Math.random() * m.width | 0, Y = Math.random() * m.height | 0, k = (Y * m.width + X) * 4; if (d[k + 3] < 128) continue; t++; var chet = Math.random() > .95 ? 1.5 : .12, q = C[t % 5 < 3 ? 0 : t % 5 - 2], o = Math.random(); q.globalAlpha = .5 + Math.random() * .5; q.fillStyle = o > .86 && !och ? '#fff' : 'rgb(' + d[k] + ',' + d[k + 1] + ',' + d[k + 2] + ')'; q.beginPath(); q.arc(X / K + (Math.random() - .5) * chet * 2, Y / K + (Math.random() - .5) * chet * 2, .16 + Math.pow(Math.random(), 2) * .4, 0, 7); q.fill(); }
    [].forEach.call(a.querySelectorAll('canvas'), function (c) { c.remove(); }); C.forEach(function (x) { a.appendChild(x.canvas); });
  }
  function logolar() { if (/[?&]logo=oddiy/.test(location.search)) return; [].forEach.call(D.querySelectorAll('.nav .rn-nav__logo,.tu-top .tu-lg,.oy-l'), chang); }
  /* one press: the whole way down or up. The way it points follows the reader; the ring shows how far the page is read */
  function sakra(y) { if (RM) return scrollTo({ top: y(), behavior: 'instant' }); var p = D.querySelector('.qs-parda') || D.body.appendChild(Object.assign(D.createElement('div'), { className: 'qs-parda' })); p.offsetWidth; p.classList.add('on'); setTimeout(function () { scrollTo({ top: y(), behavior: 'instant' }); setTimeout(function () { p.classList.remove('on'); }, 90); }, 210); }
  var tep = function () { return 0; }, past = function () { return D.documentElement.scrollHeight - innerHeight; };
  function strelka() {
    var b = D.createElement('a'); b.className = 'qs-y'; b.href = '#'; b.setAttribute('role', 'button'); b.innerHTML = '<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24.5" pathLength="100"/><circle cx="26" cy="26" r="24.5" pathLength="100"/></svg><i><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3.500v15M4.800 12.300l6.200 6.200 6.200-6.200"/></svg></i>'; D.body.appendChild(b);
    var oy = scrollY, yon = 0, kut = 0, vq = 0, yopiq = 0; function yoz(y) { yon = y; b.setAttribute('data-y', y); b.setAttribute('aria-label', y ? "Go to the top of the page" : "Go to the end of the page"); } yoz(0);
    // it never lies on something the reader may want to press, and on a phone it waits until the reading has begun
    function band() { if (innerWidth < 900 && scrollY < innerHeight * .4) return 1; if (D.querySelector('.qs-tp.yur')) return 1; var W = D.documentElement.clientWidth, s = W - 18 - 52, t = innerHeight - 18 - 52; return [[s, t], [s + 26, t], [s, t + 26], [s + 26, t + 26], [s + 51, t + 51], [s, t + 51]].some(function (n) { return D.elementsFromPoint(n[0], n[1]).some(function (e) { return e !== b && !b.contains(e) && e.closest('a,button,input,textarea,select,label'); }); }); }
    function ol() { kut = 0; var y = scrollY, m = past(); if (performance.now() - vq > 160) { vq = performance.now(); yopiq = band(); } b.classList.toggle('bor', m > innerHeight * .8 && !yopiq); b.style.setProperty('--p', m ? Math.round(y / m * 1000) / 10 : 0); var n = y < 60 ? 0 : y > m - 120 ? 1 : Math.abs(y - oy) < 24 ? yon : y > oy ? 0 : 1; if (Math.abs(y - oy) >= 24) oy = y; if (n !== yon) yoz(n); }
    var tm; addEventListener('scroll', function () { if (!kut) kut = requestAnimationFrame(ol); clearTimeout(tm); tm = setTimeout(ol, 220); }, { passive: true }); addEventListener('resize', ol); setTimeout(ol, 900); setInterval(ol, 2500);
    b.addEventListener('click', function (e) { e.preventDefault(); sakra(yon ? tep : past); });
  }
  function footer() { var t = D.querySelector('.qs-tp'); if (!t || t.dataset.b) return; t.dataset.b = 1; t.addEventListener('click', function (e) { e.preventDefault(); sakra(tep); }); new IntersectionObserver(function (e) { t.classList.toggle('yur', e[e.length - 1].isIntersecting); }).observe(t); }
  function bosh() { if (!D.querySelector('.qs-y')) strelka(); logolar(); footer(); }
  var n = 0; (function kut() { if (D.querySelector('footer.oy,.xt') || ++n > 60) return bosh(); setTimeout(kut, 150); })();
  D.addEventListener('ronna:theme', function () { requestAnimationFrame(logolar); }); addEventListener('resize', function () { clearTimeout(bosh.t); bosh.t = setTimeout(logolar, 250); });
})();
