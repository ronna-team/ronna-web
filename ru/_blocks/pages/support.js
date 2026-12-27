/* Ronna block: pages/support (owner, 2026-12-27): support on the contact page: a topic, its ready answers, a letter of one's own, and the Ronna bot. Look: support.css (yd-)
   RonnaYordam.manzil = '' : nothing is sent anywhere yet. The address of the admin server goes here (one place): then topics and answers come from the panel (GET /api/public/faq) and letters go into its chat (POST /api/public/support).
   RonnaYordam.bot = '' : the owner gives the bot later; until then its place says "Tez orada" and leads nowhere. The questions below are the same as in the panel. */
(function () {
  'use strict';
  var U = window.RonnaUI, D = document.documentElement, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var S = window.RonnaYordam = { manzil: '', bot: '', mount: mount };
  var IKON = { kirish: 'qulf', qosh: 'qosh', monitor: 'web', savol: 'maslahat' };   // names of the panel's icons that differ here
  var M = [
    { ikon: 'qulf', nom: "Kirish va parol", savol: [
      ["Parolni unutdim", "Kirish sahifasida \"Parolni unutdingizmi?\" tugmasini bosing va yangi parol qo'ying. Tugma bo'lmasa, bizga yozing. Parolning o'zini hech kimga yubormang."],
      ["Kod kelmayapti", "Raqam yoki pochta to'g'riligini va spam papkasini tekshiring, keyin kodni qayta so'rang. Baribir kelmasa, qaysi usulda kutayotganingizni yozing: SMS, email yoki Telegram."],
      ["Yangi xodimga kirish kerak", "Xodimning ismi, lavozimi va qaysi bo'limlarni ko'rishi kerakligini yozing. So'rovni mas'ul shaxs tasdiqlaydi."],
      ["Xodim ishdan ketdi", "Darhol yozing, kirishini yopamiz. Uning ma'lumotlari tizimda qoladi."]] },
    { ikon: 'odam', nom: "Profil", savol: [
      ["Ism yoki rasmni almashtirish", "Profilingizni oching, kerakli joyni o'zgartiring va saqlang."],
      ["Telefon yoki pochtam o'zgardi", "Yangisini profilga kiriting. Eskisiga kira olmasangiz, bizga yozing, avval shaxsingizni tekshiramiz."],
      ["Tilni almashtirish", "Tepadagi bayroqchani bosib, tilni tanlang."],
      ["Bildirishnomalar ko'payib ketdi", "Sozlamalarda keraklilarini qoldirib, qolganini o'chiring."]] },
    { ikon: 'qosh', nom: "Yangi loyiha", savol: [
      ["Boshlash uchun nima kerak?", "Qanday ishni yengillashtirmoqchi ekaningizni yozing. Texnik topshiriq shart emas, uni birga tuzamiz."],
      ["Faqat g'oyam bor", "Shu yetarli. Savollar beramiz va g'oyani aniq rejaga aylantiramiz."],
      ["Narx qanday hisoblanadi?", "Ish hajmi, ulanadigan tizimlar va murakkabligiga qarab. Talablar aniq bo'lgach, hisobini yozib beramiz."],
      ["Qancha vaqt oladi?", "Bu ish hajmiga bog'liq. Ishni bosqichlarga bo'lamiz, har bosqich muddatini oldindan kelishamiz."]] },
    { ikon: 'web', nom: "Ishlab turgan tizim", savol: [
      ["Ochilmayapti yoki sekin", "Internetni tekshiring va sahifani yangilang. O'zgarmasa, qachon boshlangani va hammada shundaymi, yozing."],
      ["Xato chiqdi", "Ekran rasmini, qaysi sahifada va nima qilayotganda chiqqanini yuboring. Rasmda parol yoki karta raqami ko'rinmasin."],
      ["Yangi imkoniyat kerak", "Nima kerakligi va u qaysi ishni yengillashtirishini yozing. O'rganib, taklif beramiz."],
      ["Tizimni boshqa jamoa qilgan", "Olib davom ettirish mumkin. Avval kodi va holatini ko'rib chiqamiz, keyin aniq javob beramiz."]] },
    { ikon: 'himoya', nom: "Xavfsizlik va ma'lumotlar", savol: [
      ["Ma'lumotlar qayerda saqlanadi?", "Loyiha boshida siz bilan kelishilgan serverda: o'zingiznikida yoki bulutda."],
      ["Zaxira nusxa bormi?", "Uning tartibi har loyihada alohida belgilanadi. Sizdagi holatni bilish uchun tizim nomini yozing."],
      ["Shubhali kirishni ko'rdim", "Parolni darhol almashtiring va bizga yozing: vaqti va nimani ko'rganingiz."]] },
    { ikon: 'integ', nom: "Интеграция", savol: [
      ["1C, bank yoki to'lov tizimi ulanadimi?", "Ulash yo'li (API) ochiq bo'lsa, ha. Tizim nomi va versiyasini yozing, tekshirib aytamiz."],
      ["Telegram bot yoki SMS qo'shsa bo'ladimi?", "Ha. Qanday xabar, kimga va qachon borishi kerakligini yozing."],
      ["Tizimimizning API'si bor", "Hujjatining havolasini yuboring. Maxfiy kalitni chatga yozmang."]] },
    { ikon: 'maslahat', nom: "Boshqa savol", savol: [] }
  ];
  function mount(h) {
    var on = 0, bot = U.svg('telegram') + '<span><b>Ronna bot</b><small>Shu savollarni Telegram botimizga ham berasiz.</small></span>';
    h.className = 'tu-ar yd u-ui'; h.setAttribute('aria-labelledby', 'yd-h');
    h.innerHTML = '<div class="tu-amt"><h2 id="yd-h">Yordam va savollar</h2><p>Mavzuni tanlang, tayyor javobni o\'qing yoki o\'zingiz yozing.</p><div class="yd-m" role="group" aria-label="Mavzular"></div>' +
      (S.bot ? '<a class="yd-b" href="' + esc(S.bot) + '" target="_blank" rel="noopener">' + bot + '<i>Ochish</i></a>' : '<div class="yd-b">' + bot + '<i>Tez orada</i></div>') + '</div>' +
      '<div class="yd-o"><ul class="yd-q"></ul><form novalidate><h3>Bizga yozing<span>Mavzu: <b class="yd-n"></b></span></h3>' +
      U.field({ nom: 'Xabaringiz', inp: '<textarea name="xabar" rows="3" maxlength="2000" required aria-describedby="yd-1 yd-e" placeholder="Nima bo\'lganini yoki nima kerakligini yozing"></textarea>' }).replace('<small', '<small id="yd-1"') +
      '<div class="a-2">' + U.ism('yd-2') + U.aloqa('yd-3') + "</div><input class=\"yd-t\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><button class=\"u-t kt\" type=\"submit\">Отправить " + U.svg('ok', 'o m') + '</button><p class="tu-xb" id="yd-e" role="status">Parol va karta raqamini yozmang.</p></form></div>';
    var m = h.querySelector('.yd-m'), q = h.querySelector('.yd-q'), f = h.querySelector('form'), x = f.querySelector('.tu-xb'), t = f.elements.xabar, tek = U.bog(f);
    function mavzular() { m.innerHTML = M.map(function (a, i) { return '<button type="button" data-m="' + i + '" aria-pressed="' + (i === on) + '">' + U.svg(a.ikon) + '<span>' + esc(a.nom) + '</span></button>'; }).join(''); savollar(); }
    function savollar() {
      q.innerHTML = M[on].savol.map(function (s, i) { return '<li><h3><button type="button" aria-expanded="false" aria-controls="yd-j' + i + '">' + '<span>' + esc(s[0]) + '</span>' + U.svg('past', 'm') + '</button></h3><div class="yd-j" id="yd-j' + i + '"><div><p>' + esc(s[1]).replace(/\n/g, '<br>') + '</p></div></div></li>'; }).join('');
      f.querySelector('.yd-n').textContent = M[on].nom;
    }
    mavzular();
    m.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; on = +b.dataset.m; [].forEach.call(m.children, function (c) { c.setAttribute('aria-pressed', c === b); }); savollar(); });
    q.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var l = b.closest('li'), v = !l.classList.contains('och'); [].forEach.call(q.children, function (c) { var o = c === l && v; c.classList.toggle('och', o); c.querySelector('button').setAttribute('aria-expanded', o); }); });
    t.addEventListener('input', function () { if (t.value.trim()) U.xato(t.closest('.u-m'), ''); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = tek(), bo = !t.value.trim(), y = f.querySelector('[type=submit]'); U.xato(t.closest('.u-m'), bo ? 'Xabaringizni yozing.' : ''); if (bo) bad = t; if (bad) { bad.focus(); return; }
      if (!S.manzil) { x.textContent = 'Bu namuna: xat hali ulanmagan, hech qayerga yuborilmadi.'; U.xabar({ tur: 'ogoh', nom: "Это пример", matn: 'Xat hali ulanmagan, hech qayerga yuborilmadi.' }); return; }
      if (y.disabled) return; y.disabled = true;
      fetch(S.manzil + '/api/public/support', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mavzu: M[on].id || null, ism: f.ism.value.trim(), tur: f.elements.tur.value.toLowerCase(), aloqa: f.aloqa.value.trim(), xabar: t.value.trim(), til: D.lang, website: f.website.value }) }).then(function (r) { if (!r.ok) throw r.status; t.value = ''; x.textContent = 'Xatingiz yuborildi. Siz qoldirgan manzilga javob yozamiz.'; U.xabar({ tur: 'yaxshi', nom: 'Xat yuborildi', matn: 'Siz qoldirgan manzilga javob yozamiz.' }); })
        .catch(function (r) { var s = r === 429 ? "Xatlaringiz bizda bor. Birozdan keyin qayta yozing." : "Проверьте интернет и нажмите ещё раз."; x.textContent = s; U.xabar({ tur: 'xato', nom: "Не отправлено", matn: s }); }).then(function () { y.disabled = false; });
    });
    function panel() {   // what is switched on in the panel; when it does not answer the questions above stay
      fetch(S.manzil + '/api/public/faq?lang=' + D.lang).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (a) { if (!a.length) return; var id = M[on].id; M = a.map(function (k) { return { id: k.id, ikon: IKON[k.icon] || k.icon, nom: k.name, savol: k.questions.map(function (s) { return [s.title, s.text]; }) }; }); on = Math.max(0, M.findIndex(function (k) { return k.id === id; })); mavzular(); }).catch(function () { });
    }
    if (S.manzil) { panel(); document.addEventListener('ronna:language', panel); }
  }
})();
