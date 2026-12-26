/* Ronna block: service-types/home-scene (2026-12-23). The home shows every service type as a small living copy of its own page. Nothing is drawn twice:
   the drawing of the page plays by itself inside the sheet (RonnaTur.kichik). Files of a page are fetched only when its sheet comes near.
   RonnaTur.uyga(host, 'erp') -> { play, pause, destroy }        same contract as RonnaEkran.mount, so the deck and almashuv blocks need no change
   RonnaTur.royxat()          -> list for RonnaBody (blockOpts.list): one entry per type
   RonnaTur.manzil('erp', 'hr') -> address of the page           RonnaTur.och('erp', 'hr', host): opens it, the sheet grows into the page */
(function () {
  'use strict';
  var T = window.RonnaTur = window.RonnaTur || {}, SELF = document.currentScript.src, LIVE = /\/ronna-web\//.test(location.pathname), IKKI = /iplar-ronna-2\//.test(location.pathname);
  // on the live site the pages keep their files in /ronna-web/tur/_blocks/, in the sources everything is in /_blocks/
  var BASE = T.asos ? new URL(T.asos, location.href).href : LIVE ? new URL('../tur/_blocks/', location.href).href : new URL('../', SELF).href, kut = {};
  // the styles of a page use short names (.w, .br, i ...): on the home they may touch only the inside of a sheet, so every rule gets ':where(.tu-uy) ' in front (:where adds no weight); a page's own file only its own sheet, because the pages reuse the same names
  function bol(s) { var A = [], d = 0, l = 0, i, c, k = ''; for (i = 0; i < s.length; i++) { c = s[i]; if (k) { if (c === k) k = ''; } else if (c === '"' || c === "'") k = c; else if (c === '(' || c === '[') d++; else if (c === ')' || c === ']') d--; else if (c === ',' && !d) { A.push(s.slice(l, i)); l = i + 1; } } A.push(s.slice(l)); return A; }
  function ichida(R, O) { for (var i = 0; i < R.length; i++) { var r = R[i]; if (r.selectorText) r.selectorText = bol(r.selectorText).map(function (x) { return O + x.trim(); }).join(','); else if (r.cssRules && !/keyframes/i.test(r.cssText.slice(0, 24))) ichida(r.cssRules, O); } }
  function rang(R) { for (var i = 0; i < R.length; i++) { var t = R[i].style; if (t && /rgb\((21, 127, 60|43, 224, 138|61, 220, 120|37, 196, 106|31, 168, 99)\)/.test(t.cssText)) t.cssText = t.cssText.replace(/rgb\((21, 127, 60|31, 168, 99)\)/g, '#0B0B0C').replace(/rgb\((43, 224, 138|61, 220, 120|37, 196, 106)\)/g, '#F2F1EE'); if (R[i].cssRules && !t) rang(R[i].cssRules); } }
  function css(f) { return new Promise(function (ok) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.media = 'not all'; l.href = BASE + f + '.css'; l.onload = function () { try { var id = f.replace(/^service-types\//, ''); if (/^screens/.test(f)) rang(l.sheet.cssRules); ichida(l.sheet.cssRules, ':where(.tu-uy' + (T.tartib.indexOf(id) < 0 ? '' : '[data-tur=' + id + ']') + ') '); l.media = 'all'; } catch (e) { console.warn('RonnaTur.css', f, e.message); } ok(); }; l.onerror = ok; document.head.appendChild(l); }); }
  function js(f) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = BASE + f + '.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function bir(f) { if (kut[f]) return kut[f]; var bor = f === 'screens/block' && window.RonnaEkran;   // the home already runs this script; a second copy would replace RonnaEkran and every later sheet would show the same screen
    var c = /malumot|sahna/.test(f) ? Promise.resolve() : css(f); return kut[f] = Promise.all([c, bor ? 0 : js(f)]); }
  T.yukla = function (id) { return ['service-types/qism'].concat(T.fayl[id]).reduce(function (p, f) { return p.then(function () { return bir(f); }); }, Promise.resolve()); };   // one after another: later files use the earlier ones
  T.bir = bir;
  T.uyga = function (L, id, o) {   // o: { m: product, q: only this step, ms, oq: no poster, af: another poster }
    o = o || {};
    var h = document.createElement('div'), im = new Image(), D = null, want = false, dead = false; h.className = 'tu-uy'; h.setAttribute('data-tur', id); if (!o.oq) { im.src = BASE + 'service-types/posters/' + (o.af || id) + '.webp'; im.alt = ''; h.appendChild(im); } L.appendChild(h);
    T.yukla(id).then(function () { if (dead) return; D = T.kichik(h, id, { m: o.m == null ? T.matn[id].uy : o.m, q: o.q, ms: o.ms }); h.classList.add('jonli'); if (want) D.play(); }, function () { console.warn('RonnaTur.uyga: files of', id, 'not loaded; the picture stays'); });
    return { play: function () { want = true; if (D) D.play(); }, pause: function () { want = false; if (D) D.pause(); }, destroy: function () { dead = true; if (D) D.destroy(); h.remove(); } };
  };
  T.manzil = function (id, m) { return (LIVE ? '../service-types/' : new URL('../../service-types/', SELF).href) + id + '/' + (IKKI ? '?u=2' : '') + (m ? '#' + m : ''); };
  T.och = function (id, m, h) { if (h) h.style.viewTransitionName = 'tu-rasm'; location.href = T.manzil(id, m); };
  addEventListener('pageshow', function () { [].forEach.call(document.querySelectorAll('.tu-uy'), function (h) { h.style.viewTransitionName = ''; }); });
  T.royxat = function () { return T.tartib.map(function (id) { var d = T.matn[id]; return { id: 'tur-' + id, title: d.nom, short: d.qisqa, en: d.en, lead: d.lead, tag: 'AI', items: [], ekran: 'tur-' + id, eg: '', tur: d.mahsulotlar.length > 1 ? d.mahsulotlar.map(function (p) { return [p.id, p.nom]; }) : d.mahsulotlar[0].qadamlar.map(function (k) { return [d.mahsulotlar[0].id, k.nom]; }) }; }); };
})();
