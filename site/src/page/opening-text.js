/* opening text from _blocks/shared/copy.js (same words on every design); Signal only decides line breaks and accents */
(function () {
  var C = window.RonnaCopy; if (!C) return;
C.title = "Ronna: to'liq siklli IT kompaniya"; C.description = "Dasturiy ta'minot, biznes tizimlari, integratsiya, sun'iy intellekt, kiberxavfsizlik va DevOps. Maslahatdan qo'llab-quvvatlashgacha."; C.slogan = "Kelajak siz o'ylagandan yaqin.";   /* the motto: one place, change it here */
  /* what stands under the big Ronna and changes every few seconds (picked by the owner, 2026-12-26). One place, change it here. "|" is where a phone breaks the line: keep each half under 28 letters */
  C.offers = ["Biznesingizni yangi|bosqichga olib chiqing.", "Qo'l mehnatini kamaytiring,|samarani oshiring.", "Biznesingizni|avtomatlashtiring.", "Loyihangizni ishonchli|jamoada amalga oshiring.", "Biznesingizga mos|dasturiy yechim yarating.", "G'oyangizni tayyor|mahsulotga aylantiring."];
  var WORD = document.documentElement.dataset.opening === 'word';
  C.hero = [{ h: "Biznes uchun IT yechimlar.", s: "Ronna dasturiy mahsulotlarni loyihalaydi, ishlab chiqadi va qo'llab-quvvatlaydi." }, { h: "Biznesingizni o'rganamiz.", s: "Jarayonlar va yo'qotishlarni tahlil qilib, texnik topshiriq tayyorlaymiz." }, { h: "Yechimni yaratamiz.", s: "Mobil ilova, web-platforma, ERP va CRM, integratsiyalar va sun'iy intellekt." }, { h: WORD ? C.offers[0] : C.slogan, s: '', cta: true }];
  var E = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var AR = ' <span class="rn-ar">→</span>';
  // two lines, broken near the middle; the second line carries Signal's accent
  function halves(h) {
    if (String(h).indexOf('|') > 0) return h.split('|');
    var w = String(h).split(' '), best = 1, half = h.length / 2; if (w.length < 2) return [h, ''];
    for (var i = 2; i < w.length; i++) if (Math.abs(w.slice(0, i).join(' ').length - half) < Math.abs(w.slice(0, best).join(' ').length - half)) best = i;
    return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
  }
  function lines(h, acc) {
    var q = halves(h), a = q[0], b = q[1]; if (!b) return '<span class="ln">' + E(h) + '</span>';
    return '<span class="ln">' + E(a) + '</span><span class="ln' + (acc === 'dim' ? ' dim' : '') + '">' + (acc === 'em' ? '<em>' + E(b) + '</em>' : E(b)) + '</span>';
  }
  var ACC = ['em', 'dim', 'dim', ''];
  var btns = '<a class="rn-btn rn-btn--primary rn-btn--lg" href="' + C.cta.main[1] + '">' + E(C.cta.main[0]) + AR + '</a>' +
    '<a class="rn-btn rn-btn--outline rn-btn--lg" href="' + C.cta.second[1] + '">' + E(C.cta.second[0]) + '</a>';
  document.querySelectorAll('#story [data-copy]').forEach(function (st) {
    var c = C.hero[+st.dataset.copy]; if (!c) { st.remove(); return; }
    st.querySelector('h1,h2').innerHTML = lines(c.h, ACC[+st.dataset.copy]);
    st.querySelector('.sub').textContent = c.s;
    var cta = st.querySelector('[data-copy-cta]'); if (cta) cta.innerHTML = btns;
  });
  if (WORD) { var bosh = document.querySelector('.s4 h2'); if (bosh) bosh.setAttribute('aria-level', '1'); window.RonnaOffers = C.offers.map(halves); }   // stars/block.js changes them
  document.title = 'Ronna';
  var md = document.querySelector('meta[name="description"]'); if (md) md.content = C.description;
  document.getElementById('story').setAttribute('aria-label', C.title);
  var links = document.querySelector('#nav .rn-nav__links');
  if (links) links.innerHTML = C.nav.map(function (n) { return '<a href="' + n[1] + '">' + E(n[0]) + '</a>'; }).join('');
  var nb = document.querySelector('#nav .ntools .rn-btn'); if (nb) { nb.href = C.cta.main[1]; nb.innerHTML = E(C.cta.main[0]) + AR; }
})();
