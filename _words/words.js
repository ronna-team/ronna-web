/* A change of language without opening the page again (owner, 2026-12-27: "only the texts should change, in the background").
   The page keeps standing, with everything on it: only its words are put in another language, from the same dictionaries the build uses (_words/ru.json and en.json: Uzbek -> that language).
   What the scripts write later is in the language the page was built in; it is put into the chosen one before it is seen. While the page stands in its own language nothing here works, so it costs nothing.
   Texts changed in the admin panel (RonnaPanel.words, shared/panel.js) go the same way, last of all; then this file is loaded with the page and works in its own language too.
   RonnaLang.say(s): one word for those who draw it themselves. Event ronna:language: draw the words again. */
(function () {
  'use strict';
  var L = window.RonnaLang; if (!L || L.change) return;
  var D = document, H = D.documentElement, OWN = L.now, BOOK = {}, back = null, MAP = null, ATTR = ['aria-label', 'placeholder', 'title', 'alt', 'content', 'data-nom'], LETTER = /[A-Za-z\u0400-\u04FF]/, SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/, seen = new WeakMap(), marks = new WeakMap(), ask = {}, said = new Map(), EDIT = {};
  var flat = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  function book(t) { return t === 'uz' ? Promise.resolve({}) : ask[t] = ask[t] || fetch(L.root + '_words/' + t + '.json?v=' + L.words).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (b) { return BOOK[t] = wide(b); }).catch(function (e) { delete ask[t]; throw e; }); }
  function bring(t) { return Promise.all([book(OWN), book(t)]); }
  // the scripts cut some texts at a bar ("one line|the other") and at a colon ("Name: what it is"): the halves are words too
  function wide(b) { Object.keys(b).forEach(function (k) { [['|', '|'], ['|', ' '], [': ', ': ']].forEach(function (c) { var x = k.split(c[0]), y = b[k].split(c[0]); if (x.length < 2 || x.length !== y.length) return; if (c[1] === ' ') { x = [x.join(' ')]; y = [y.join(' ')]; } x.forEach(function (w, i) { w = flat(w); if (!own(b, w)) b[w] = flat(y[i]); }); }); }); return b; }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function ready(t) {   // from the words of this page to those of t
    if (OWN !== 'uz' && !back && BOOK[OWN]) { back = new Map(); var B = BOOK[OWN], K = Object.keys(B); K.forEach(function (k) { if (B[k] === k) back.set(k, k); }); K.forEach(function (k) { if (!back.has(B[k])) back.set(B[k], k); }); }
    var to = BOOK[t], mine = EDIT[t], turn = t === OWN ? null : function (s) { var u = back ? back.get(s) : s; if (u === undefined) return; return t === 'uz' ? u : own(to, u) ? to[u] : back ? u : undefined; };
    MAP = !mine ? turn : function (s) { var w = turn ? turn(s) : undefined, k = w === undefined ? s : w; return own(mine, k) ? mine[k] : w; };
  }
  // a text put together from words and values ("Phone +998 ..., copy"): word by word
  function parts(s) {
    var w = MAP(s), m; if (w !== undefined || s.length > 160) return w; var re = /[:,] /g;
    while ((m = re.exec(s))) { var i = m.index, l = s.slice(0, i), a = MAP(s.slice(i)), r = a !== undefined ? a : undefined, x = parts(l); if (r === undefined) { var q = parts(s.slice(i + 2)); if (q !== undefined) r = m[0] + q; } if (r !== undefined || x !== undefined && m[0] === ': ') return (x === undefined ? l : x) + (r === undefined ? s.slice(i) : r); }
    m = /^(.*[A-Za-z\u0400-\u04FF.]) ([+@\d].*|\S+@\S+)$/.exec(s); if (m && (w = MAP(m[1])) !== undefined) return w + ' ' + m[2];
  }
  function piece(s) { if (!MAP || !LETTER.test(s)) return s; var a = /^\s*/.exec(s)[0], b = /\s*$/.exec(s)[0], w = parts(flat(s)); return w === undefined ? s : a + w + b; }
  // a text that holds a changed word keeps its first form, so every later language starts from it and not from a translation
  function first(M, k, now) { var o = M.get(k); return o && o[1] === now ? o[0] : said.has(now) ? said.get(now) : now; }
  function text(n) { var s = first(seen, n, n.data), w = piece(s); seen.set(n, [s, w]); if (n.data !== w) n.data = w; }
  // a line cut into single words (s-z, heading-dust.js) is read as one line and cut again
  function line(p) {
    var N = [].slice.call(p.childNodes), i = 0; while (i < N.length) {
      var R = []; while (i < N.length && (N[i].localName === 's-z' || N[i].nodeType === 3 && !N[i].data.trim())) R.push(N[i++]); if (!R.length) { i++; continue; } while (R.length && R[0].nodeType === 3) R.shift(); while (R.length && R[R.length - 1].nodeType === 3) R.pop(); if (!R.length) continue;
      var now = R.map(function (n) { return n.textContent; }).join(''), s = first(seen, R[0], now), w = piece(s); if (w === now) { seen.set(R[0], [s, w]); continue; }
      var one = p.tagName === 'A' || R.length === 1, k = parseInt(R[0].style.getPropertyValue('--i'), 10) || 0, f = D.createDocumentFragment(), lead = null; (one ? [w] : w.split(/(\s+)/)).forEach(function (q) { if (!q.trim()) { f.appendChild(D.createTextNode(q)); return; } var e = D.createElement('s-z'); e.textContent = q; e.style.setProperty('--i', k++); lead = lead || e; f.appendChild(e); });
      p.insertBefore(f, R[0]); R.forEach(function (n) { n.remove(); }); if (lead) seen.set(lead, [s, w]);
    }
  }
  function attrs(e) { for (var i = 0; i < ATTR.length; i++) { var a = ATTR[i], v = e.getAttribute(a); if (v === null || a === 'content' && e.localName !== 'meta') continue; var M = marks.get(e); if (!M) marks.set(e, M = new Map()); var s = first(M, a, v), w = piece(s); M.set(a, [s, w]); if (w !== v) e.setAttribute(a, w); } }
  function walk(root) {
    if (root.nodeType === 3) { var p = root.parentElement; if (p && !SKIP.test(p.tagName) && !p.closest('.lang')) p.localName === 's-z' ? p.parentElement && line(p.parentElement) : p.querySelector(':scope>s-z') ? line(p) : text(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 || root.closest && root.closest('.lang,svg defs')) return; if (root.nodeType === 1) attrs(root);
    var W = D.createTreeWalker(root, 5, { acceptNode: function (n) { return n.nodeType === 1 && (SKIP.test(n.tagName) && n.tagName !== 'TEXTAREA' || n.classList.contains('lang')) ? 2 : 1; } }), n, T = [], P = new Set();
    if (root.localName === 's-z') { if (root.parentElement) P.add(root.parentElement); } while ((n = W.nextNode())) { if (n.nodeType === 1) { if (n.localName === 's-z') P.add(n.parentElement); attrs(n); } else if (n.parentNode.localName !== 's-z' && n.parentNode.localName !== 'textarea') T.push(n); }
    T.forEach(function (n) { if (n.data.trim()) text(n); }); P.forEach(line);
  }
  var eye = new MutationObserver(function (M) {
    M.forEach(function (m) { if (m.type === 'attributes') { attrs(m.target); return; } if (m.type === 'characterData') { walk(m.target); return; } for (var i = 0; i < m.addedNodes.length; i++) if (m.addedNodes[i].isConnected) walk(m.addedNodes[i]); }); eye.takeRecords();
  });
  // links and the address lead to the same page in the chosen language
  var home = function (t) { return L.to(t).slice(0, L.to(t).length - L.page.length); };
  function lead(a) { var u = a.href, b = home('uz'); if (!u || typeof u !== 'string' || u.indexOf(b) || a.closest('.lang')) return; var r = u.slice(b.length).replace(/^(ru|en)\//, ''), w = home(L.now) + r; if (w !== u) a.href = w; }
  ['pointerdown', 'click', 'focusin'].forEach(function (n) { D.addEventListener(n, function (e) { if (L.now === OWN) return; var a = e.target.closest && e.target.closest('a[href]'); if (a) lead(a); }, true); });
  function change(t) {
    ready(t); eye.disconnect(); eye.takeRecords();
    var A = [].slice.call(D.querySelectorAll('a[href]')).map(function (a) { return [a, a.href]; }), P = D.querySelectorAll('section,footer,#story,.vr-tr,.yx-tr'), at = null, k = 0; [].forEach.call(P, function (e) { var r = e.getBoundingClientRect(); if (r.height && r.top <= 1 && r.bottom > 1) { at = e; k = -r.top / r.height; } });
    L.now = t; H.lang = t; var kept = L.keep(t);
    try { history.replaceState(history.state, '', L.to(t) + (kept ? '' : '?lang=' + t) + location.hash); } catch (e) { }
    A.forEach(function (q) { if (/^#/.test(q[0].getAttribute('href'))) return; q[0].href = q[1]; lead(q[0]); });
    walk(D); if (MAP) watch();
    D.dispatchEvent(new CustomEvent('ronna:language', { detail: { lang: t } })); eye.takeRecords();
    if (at && scrollY > 40) { var r = at.getBoundingClientRect(), y = r.top + scrollY + k * r.height; if (Math.abs(y - scrollY) > 1) scrollTo({ top: y, behavior: 'instant' }); }
  }
  function watch() { eye.observe(D, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR }); }
  (window.RonnaPanel ? window.RonnaPanel.words : []).forEach(function (w) { Object.keys(w.now).forEach(function (t) { if (w.was[t]) (EDIT[t] = EDIT[t] || {})[flat(w.was[t])] = flat(w.now[t]); }); });
  Object.keys(EDIT).forEach(function (t) { wide(EDIT[t]); });
  if (EDIT[OWN]) { ready(OWN); walk(D); watch(); }
  L.say = function (s) { var w = piece(s); if (w !== s) said.set(w, s); return w; }; L.bring = bring; L.change = function (t) { return bring(t).then(function () { change(t); }); };
})();
