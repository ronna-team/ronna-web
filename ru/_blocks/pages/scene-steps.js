/* Ronna block: pages/scene-steps. In the opening one turn of the wheel, one swipe or one arrow key brings the next scene (owner, 2026-12-24); after the last scene come the services.
   Only inside #story; below it the page scrolls as usual. Reduced motion and ?p= keep the plain scroll. */
(function () {
  'use strict';
  var S = document.getElementById('story'); if (!S || document.documentElement.dataset.opening === 'word' || matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]p=/.test(location.search)) return;
  var JOY = [0, .4, .6, .735, .9], MS = 950, raf = 0, yon = 0, oxiri = 0, kut = 0, oxW = 0, orta = 0, qol = 0, barmoq = false, tinch = 0, USHLA = { 2: 900 }, kelI = -1, kelT = 0, navbat = 0;   // USHLA: the scene of the four words stays just long enough to be read, under a second (owner: 2.5 s was too long)
  function chek() { var t = S.getBoundingClientRect().top + scrollY, h = S.offsetHeight; return JOY.map(function (j) { return Math.round(t + j * (h - innerHeight)); }).concat(Math.round(t + h)); }
  function ichida() { return S.getBoundingClientRect().bottom > 2; }
  function toxta() { cancelAnimationFrame(raf); raf = 0; clearTimeout(navbat); navbat = 0; }
  function bor(y, d) {
    toxta(); var a = scrollY, t0 = 0, qoy = a; yon = d;
    raf = requestAnimationFrame(function k(n) { if (!t0) t0 = n; if (Math.abs(scrollY - qoy) > 60) { raf = 0; return; }   // something else moved the page (a menu link): give way
      var u = Math.min(1, (n - t0) / MS), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; qoy = a + (y - a) * e; scrollTo({ top: qoy, behavior: 'instant' }); if (u < 1) raf = requestAnimationFrame(k); else { raf = 0; oxiri = performance.now(); } });
  }
  function qadam(d) { var C = chek(), y = scrollY, i; if (d > 0) { for (i = 0; i < C.length; i++) if (C[i] > y + 12) { var q = i - 1 === kelI && Math.abs(y - C[i - 1]) < 14 ? kelT + (USHLA[i - 1] || 0) - performance.now() : 0; if (q > 0 && USHLA[i - 1]) { if (!navbat && q < USHLA[i - 1] - 400) navbat = setTimeout(function () { navbat = 0; if (Math.abs(scrollY - C[kelI]) < 14) qadam(1); }, q); return true; } bor(C[i], 1); kelI = i; kelT = performance.now() + MS; return true; } } else for (i = C.length - 1; i >= 0; i--) if (C[i] < y - 12) { bor(C[i], -1); kelI = i; kelT = performance.now() + MS; return true; } return false; }
  /* the wheel: one gesture, one scene. What a trackpad still sends after the finger has left is swallowed until it is quiet */
  function wheel(e) {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return; var now = performance.now(), v = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 30 : e.deltaMode === 2 ? 600 : 1), d = e.deltaY > 0 ? 1 : -1, vq = e.timeStamp || now, jim = vq - oxW > 180, tez = v > 14 && v > orta * 1.6; oxW = vq; orta = jim ? v : orta * .7 + v * .3; qol = now;
    var ich = ichida(); if (!ich && !kut) return;
    if (raf) { e.preventDefault(); if (d !== yon && (jim || tez) && ich) qadam(d); return; }
    var yangi = !kut || jim || d !== yon || (now - oxiri > 120 && tez) || (now - oxiri > 500 && v > 40);
    if (!yangi) { e.preventDefault(); return; }
    if (!ich) { kut = 0; return; }
    if (qadam(d)) { e.preventDefault(); kut = 1; }
  }
  S.addEventListener('wheel', wheel, { passive: false });
  var body = document.getElementById('body'); if (body) body.addEventListener('wheel', function (e) { if (kut || raf || ichida()) wheel(e); }, { passive: false });
  /* a finger: one swipe, one scene */
  var x0 = 0, y0 = 0, hol = 0;
  addEventListener('touchstart', function (e) { barmoq = true; qol = performance.now(); hol = e.touches.length === 1 && !raf ? 1 : raf ? 3 : 0; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  S.addEventListener('touchmove', function (e) {
    if (!hol || e.touches.length > 1 || !e.cancelable) return; if (hol > 1) { e.preventDefault(); return; } var dx = e.touches[0].clientX - x0, dy = y0 - e.touches[0].clientY; if (!dx && !dy) return;
    if (Math.abs(dx) > Math.abs(dy) || (dy < 0 && scrollY < 2)) { hol = 0; return; }   // sideways, or pulling the page down at the very top: the browser's own
    e.preventDefault(); if (Math.abs(dy) > 18) { hol = 2; qadam(dy > 0 ? 1 : -1); }
  }, { passive: false });
  ['touchend', 'touchcancel'].forEach(function (n) { addEventListener(n, function (e) { barmoq = e.touches.length > 0; qol = performance.now(); joyla(); }, { passive: true }); });
  /* coming back up from the services the page may stop between two scenes: it settles on the nearer one in the direction of travel */
  var oy = scrollY, yo = 1, ox = 0; function olch() { ox = S.getBoundingClientRect().bottom + scrollY; } olch(); addEventListener('resize', olch); addEventListener('load', olch); function joyla() { clearTimeout(tinch); tinch = setTimeout(function () { if (raf || barmoq || performance.now() - qol > 3000 || !ichida()) return; var C = chek(), y = scrollY; if (C.some(function (c) { return Math.abs(c - y) < 13; })) return; qadam(yo); }, 170); }
  addEventListener('scroll', function () { var y = scrollY; if (y !== oy) yo = y > oy ? 1 : -1; oy = y; if (!raf && y < ox) joyla(); }, { passive: true });
  addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !ichida() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    var d = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : e.key === ' ' && !/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName) ? (e.shiftKey ? -1 : 1) : 0; if (!d) return; if (raf) { e.preventDefault(); return; } if (qadam(d)) e.preventDefault();
  });
  addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href^="#"]')) { toxta(); qol = 0; } }, true);
})();
