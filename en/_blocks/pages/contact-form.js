/* Ronna block: pages/contact-form (owner, 2026-12-27): the one form of the contact page. What it is about, a ready question with its answer or words of one's own, where the answer should come, send. Look: contact-form.css (cf-)
   The address of the admin server is in one place, RonnaTur.ariza.manzil (request-form.js); '' = nothing is sent anywhere yet. With an address the questions come from the panel (GET /api/public/faq) and the form goes to its chat (POST /api/public/requests).
   RonnaXat.bot = '' : the owner gives the Ronna bot later; until then its place says "Tez orada" and leads nowhere. The questions below are the same as in the panel. The page is for people who are not clients yet (owner, 2026-12-27): help with passwords and errors stays in the bot. */
(function () {
  'use strict';
  var U = window.RonnaUI, A = window.RonnaTur.ariza, D = document.documentElement, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var S = window.RonnaXat = { bot: '', mount: mount };
  var ID = ['project', 'question', 'partner', 'other'], NOM = { 'Yangi loyiha': 'qosh', 'Umumiy savol': 'maslahat', 'Hamkorlik': 'odam', "Other": 'boshqa' }, TUR = ['telefon', 'telegram', 'whatsapp', 'email', 'boshqa'];   // sent by place in the list: the words change with the language
  var Q = [
    { mavzu: 'project', ikon: 'maslahat', nom: "Yangi loyiha", savol: [
      ["Boshlash uchun nima kerak?", "Qanday ishni yengillashtirmoqchi ekaningizni yozing. Texnik topshiriq shart emas, uni birga tuzamiz."],
      ["Faqat g'oyam bor", "Shu yetarli. Savollar beramiz va g'oyani aniq rejaga aylantiramiz."],
      ["Narx qanday hisoblanadi?", "Ish hajmi, ulanadigan tizimlar va murakkabligiga qarab. Talablar aniq bo'lgach, hisobini yozib beramiz."],
      ["Qancha vaqt oladi?", "Bu ish hajmiga bog'liq. Ishni bosqichlarga bo'lamiz, har bosqich muddatini oldindan kelishamiz."],
      ["Tizimni boshqa jamoa qilgan", "Olib davom ettirish mumkin. Avval kodi va holatini ko'rib chiqamiz, keyin aniq javob beramiz."]] },
    { mavzu: 'question', ikon: 'integ', nom: "Integration", savol: [
      ["1C, bank yoki to'lov tizimi ulanadimi?", "Ulash yo'li (API) ochiq bo'lsa, ha. Tizim nomi va versiyasini yozing, tekshirib aytamiz."],
      ["Telegram bot yoki SMS qo'shsa bo'ladimi?", "Ha. Qanday xabar, kimga va qachon borishi kerakligini yozing."]] }
  ];
  function mount(h) {
    var bot = U.svg('telegram') + '<span><b>Ronna bot</b><small>Savolni Telegram botimizga ham yozasiz.</small></span>', R = [];
    h.classList.add('u-ui', 'cf'); h.innerHTML = "<div class=\"tu-amt\"><h2 id=\"tu-ah\">Don't wait for tomorrow, start today.</h2><p>Leave your contact details and we will get in touch.</p></div><div class=\"cf-o\"><form novalidate>" + U.royxat('mavzu', "Nima bo'yicha?", NOM) + '<div class="cf-s" hidden></div><div class="cf-j" role="status"></div>' +
      U.field({ nom: 'Xabaringiz', inp: "<textarea name=\"xabar\" rows=\"2\" maxlength=\"1500\" aria-describedby=\"cf-1\" placeholder=\"Tell us what you need\"></textarea>" }).replace('<small', '<small id="cf-1"') + U.ism('cf-2') +
      '<div class="u-m a-a cf-a">' + U.royxat('tur', 'Javob qayerga kelsin?') + '<label class="u-f"><span><b class="an"></b><input name="aloqa" required aria-describedby="cf-3"></span></label><small id="cf-3" hidden></small></div>' +
      "<input class=\"cf-t\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><button class=\"u-t kt\" type=\"submit\">Send " + U.svg('ok', 'o m') + '</button><p class="tu-xb" role="status">Parol va karta raqamini yozmang.</p></form>' +
      (S.bot ? '<a class="cf-b" href="' + esc(S.bot) + '" target="_blank" rel="noopener">' + bot + '<i>Ochish</i></a>' : '<div class="cf-b">' + bot + '<i>Tez orada</i></div>') + '</div>';
    var f = h.querySelector('form'), s = f.querySelector('.cf-s'), j = f.querySelector('.cf-j'), t = f.elements.xabar, tm = t.closest('.u-m'), x = f.querySelector('.tu-xb'), y = f.querySelector('[type=submit]'), tek = U.bog(f), joy = function (n) { return [].findIndex.call(f.querySelectorAll('[name=' + n + ']'), function (r) { return r.checked; }); };
    var mavzu = function () { return ID[joy('mavzu')]; }, savol = function () { return R[joy('savol') - 1]; };
    function savollar() {   // the ready questions of the subject, under the names of their topics
      var T = Q.filter(function (k) { return k.mavzu === mavzu() && k.savol.length; }); R = []; s.hidden = !T.length;
      s.innerHTML = T.length ? U.royxat('savol', 'Savol', { "O'zim yozaman": 'qalam' }).replace('</fieldset>', T.map(function (k) { return (T.length > 1 ? '<b class="cf-g">' + esc(k.nom) + '</b>' : '') + k.savol.map(function (q) { R.push(q); return '<label><input type="radio" name="savol" value="' + esc(q[0]) + '"><span>' + U.svg(k.ikon) + esc(q[0]) + U.svg('belgi', 'p m') + '</span></label>'; }).join(''); }).join('') + '</fieldset>') : '';
      if (T.length) U.select(s.firstChild); javob();
    }
    function kerak() { return !savol() && mavzu() !== 'project'; }   // for a project the name and the contact are enough
    function javob() { var q = savol(); j.innerHTML = q ? '<p>' + esc(q[1]).replace(/\n/g, '<br>') + '</p><small>Javob yetarli bo\'lmasa, savolni bizga yuboring.</small>' : ''; tm.querySelector('b').textContent = kerak() ? 'Xabaringiz' : "Your message (optional)"; t.required = kerak(); U.xato(tm, ''); }
    U.select(f.querySelector('.u-s')); savollar();
    f.addEventListener('change', function (e) { if (e.target.name === 'mavzu') savollar(); else if (e.target.name === 'savol') javob(); });
    t.addEventListener('input', function () { if (t.value.trim()) U.xato(tm, ''); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = tek(), bo = kerak() && !t.value.trim(), q = savol(); U.xato(tm, bo ? 'Xabaringizni yozing.' : ''); if (bo) bad = t; if (bad) { bad.focus(); return; }
      if (!A.manzil) { x.textContent = "This is a sample: the form is not connected yet, nothing was sent."; U.xabar({ tur: 'ogoh', nom: "This is a sample", matn: "The form is not connected yet, nothing was sent." }); return; }
      if (y.disabled) return; y.disabled = true;
      fetch(A.manzil + '/api/public/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mavzu: mavzu(), savol: q && q[2] || null, ism: f.elements.ism.value.trim(), tur: TUR[joy('tur')], aloqa: f.elements.aloqa.value.trim(), xabar: [q && q[0], t.value.trim()].filter(Boolean).join('\n\n'), til: D.lang, website: f.elements.website.value }) }).then(function (r) { if (!r.ok) throw r.status; t.value = ''; savollar(); x.textContent = 'Yuborildi. Javob siz tanlagan manzilga keladi.'; U.xabar({ tur: 'yaxshi', nom: 'Yuborildi', matn: 'Javob siz tanlagan manzilga keladi.' }); })
        .catch(function (r) { var m = typeof r === 'number' ? 'Birozdan keyin qayta yuboring.' : "Check your internet and press again."; x.textContent = m; U.xabar({ tur: 'xato', nom: "Not sent", matn: m }); }).then(function () { y.disabled = false; });
    });
    function panel() {   // what is switched on in the panel; when it does not answer the questions above stay
      fetch(A.manzil + '/api/public/faq?lang=' + D.lang).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (a) { var q = savol(); Q = a.map(function (k) { return { mavzu: k.about, ikon: 'maslahat', nom: k.name, savol: k.questions.map(function (v) { return [v.title, v.text, v.id]; }) }; }); savollar(); var n = q ? R.findIndex(function (v) { return v[2] === q[2]; }) : -1, r = f.querySelectorAll('[name=savol]')[n + 1]; if (n >= 0) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } }).catch(function () { });
    }
    if (A.manzil) { panel(); document.addEventListener('ronna:language', panel); }
  }
})();
