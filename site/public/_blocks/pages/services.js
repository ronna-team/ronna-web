/* Ronna block: pages/services (owner's yes, 2026-12-24): thirteen services (digital marketing added 2026-12-25, IT specialists 2026-12-27): our main work (web, mobile, ERP and CRM; HRM was removed 2026-12-25) comes first under its own name. The only source for the new home and for /services/<slug>/.
   ich: [name, one plain sentence, view]; view = ['tur', drawing, product, step?] (../tur) or ['ek', scene] (../ekran). Load after service-types/texts.js and service-types/home-scene.js, before xona/block.js. */
(function () {
  'use strict';
  var T = window.RonnaTur || { fayl: {}, matn: {} }, Y = window.RonnaYangi = {};   // on the home the living screens are not loaded
  Y.yon = ['Maslahat', 'Yaratish', 'Aqlli qilish', 'Ishonchli ishlatish', 'Mijoz topish', "Jamoani to'ldirish"];
  Y.X = [
    { id: 'veb', slug: 'web', y: 1, nom: 'Web va mobil', gap: "Sayt, onlayn do'kon, iPhone va Android ilovalari va boshqalar.", uy: ['veb', 0], tel: ['mobil', 1], ich: [
      ["Startap uchun MVP", "G'oyani sinash uchun eng kerakli qismidan boshlaymiz.", ['ek', 'h-startap']],
      ["Onlayn do'kon", "Tanlash, to'lov va yetkazish bitta joyda.", ['ek', 'veb']],
      ["Mobil ilova", "iPhone va Android uchun, eng kerakli amal birinchi ekranda.", ['ek', 'mobil']],
      ["Yetkazib berish", "Mijoz va kuryer bitta buyurtmani xaritada ko'radi.", ['ek', 'n-kuryer']],
      ["Marketpleys", "Ko'p sotuvchi bitta maydonda, har birining o'z kabineti bor.", ['ek', 'n-market']],
      ["Bron qilish", "Mijoz bo'sh joy va vaqtni o'zi tanlaydi.", ['ek', 'n-bron']],
      ["Kompaniya sayti", "Kimsiz, nima qilasiz va qanday bog'lanish kerakligi bitta joyda.", ['ek', 'veb']],
      ["SaaS platforma", "Dasturingizni ko'p kompaniya obuna orqali ishlatadi.", ['ek', 'n-yuk']],
      ["Kompyuter dasturi", "Windows, macOS va Linux uchun, internet uzilsa ham ishlaydi.", ['ek', 'tizim']],
      ["O'yinlar", "Telefon, brauzer va kompyuter uchun o'yin va o'yinli ilovalar.", ['ek', 'mobil']]] },
    { id: 'erp', y: 1, nom: 'ERP va CRM', gap: "Mijoz, savdo, ombor va moliya bitta tizimda yuradi.", uy: ['erp', 1], af: 'crm', ich: [
      ["CRM", "Har bir mijoz va kelishuv qaysi bosqichda ekani ko'rinib turadi.", ['ek', 'n-crm']],
      ["ERP", "Savdo, xarid, ombor va moliya bitta bazada ishlaydi.", ['ek', 'tizim']],
      ["Ombor", "Qaysi quti qaysi javonda ekani va eng qisqa yo'l ko'rinadi.", ['ek', 'n-ombor']],
      ["Ta'lim yo'nalishi", "Murojaat, guruh, to'lov va jonli dars bitta joyda.", ['ek', 'h-oquv']],
      ["Elektron hujjat", "Kelishish va imzolash qog'ozsiz o'tadi.", ['ek', 'n-edo']],
      ["HRM", "Xodim, davomat, ta'til va maosh bitta tizimda yuradi.", ['ek', 'x-kadr']],
      ["Moliya va buxgalteriya", "Kirim, chiqim, qarz va byudjet har kuni aniq turadi.", ['ek', 'x-hisob']],
      ["Logistika", "Yuk, mashina va haydovchi yo'l boshidan oxirigacha kuzatuvda.", ['ek', 'n-kuryer']],
      ["Loyiha va vazifalar", "Kim nimani qachon tugatishi hammaga ko'rinadi.", ['ek', 'n-reja']],
      ["Ish jarayonlari", "Ariza va hujjat kerakli odamga navbati bilan o'zi boradi.", ['ek', 'n-jarayon']]] },
    { id: 'uiux', y: 1, nom: 'UI/UX dizayn', gap: "Sayt va ilova ekranlari tushunarli bo'ladi, odam adashmaydi.", uy: ['uiux', 0], ich: [
      ["Mobil dizayn", "Eng kerakli amal barmoq yetadigan joyda turadi.", ['ek', 'mobil']],
      ["Web dizayn", "Ekranlar tushunarli bo'ladi, odam adashmaydi.", ['ek', 'dizayn']],
      ["Kuzatuv", "Odam qayerda to'xtab, nimani qidirayotgani ko'rinadi.", ['ek', 'n-sinov']],
      ["Eskisini yangilash", "Ortiqcha maydonlar ketadi, vazifa bitta ekranda tugaydi.", ['tur', 'uiux', 0]],
      ["Dizayn tizimi", "Hamma sahifa bir xil uslubda, yangisi tezroq yig'iladi.", ['ek', 'n-uslub']],
      ["Brending", "Sayt, ilova va ekranlar bitta uslubga keladi.", ['ek', 'h-dizayn']],
      ["3D", "Mahsulot, belgi va sahna hajmda ko'rinadi, har tomondan aylanadi.", ['ek', 'dizayn']],
      ["Animatsiya", "Harakat e'tiborni kerakli joyga olib boradi va ishni tushuntiradi.", ['ek', 'n-uslub']]] },
    { id: 'marketing', y: 4, nom: 'Raqamli marketing', gap: "SMM, SEO va reklama: mijoz sizni internetda topadi va tanlaydi.", uy: ['tahlil', 0], ich: [
      ["Instagram", "Sahifa, post, reels va storis bitta uslubda yuradi.", ['ek', 'n-mkt'], 'SMM'],
      ["Facebook", "Sahifa, guruh va e'lonlar orqali doimiy muloqot.", ['ek', 'n-mkt']],
      ["YouTube", "Kanal, uzun video va shorts g'oyadan chiqarishgacha tayyorlanadi.", ['ek', 'n-mkt']],
      ["Telegram", "Kanal, guruh va bot orqali mijoz bilan to'g'ridan-to'g'ri aloqa.", ['ek', 'n-mkt']],
      ["TikTok", "Qisqa va jonli videolar bilan yangi odamlarga chiqasiz.", ['ek', 'n-mkt']],
      ["SEO", "Saytingizni Google va Yandex qidiruviga moslaymiz.", ['ek', 'n-mkt'], 'SEO va reklama'],
      ["Xaritada ko'rinish", "Google va Yandex xaritada manzil, ish vaqti va fikrlar to'g'ri turadi.", ['ek', 'n-xarita']],
      ["Target reklama", "E'lon aynan sizga mos odamlarga ko'rsatiladi.", ['ek', 'n-mkt']],
      ["Qidiruv reklamasi", "Mijoz xizmatingizni qidirgan paytda e'loningiz chiqadi.", ['ek', 'n-mkt']],
      ["Marketing strategiyasi", "Kimga, qayerda va nima bilan chiqish oldindan aniq bo'ladi.", ['ek', 'n-mkt'], 'Strategiya va kontent'],
      ["Kontent va video", "Matn, surat, dizayn va video bitta jamoada tayyorlanadi.", ['ek', 'h-dizayn']],
      ["Dublyaj va tarjima", "Video va matnlar boshqa tilda ham tabiiy eshitiladi.", ['ek', 'n-mkt']],
      ["Email va SMS", "Mijozga kerakli taklif o'z vaqtida boradi.", ['ek', 'n-mkt'], "Doimiy aloqa"],
      ["Avtomatlashtirish", "Mijoz qadamiga qarab keyingi xabar o'zi ketadi.", ['ek', 'n-mkt']]] },
    { id: 'uy', slug: 'home-design', y: 1, nom: 'Uy dizayni', gap: "Xona, uy va hovli qurilishdan oldin 3D da ko'rinadi.", uy: ['uiux', 2], af: 'uy', ich: [
      ['Interyer', "Xona, mebel va ranglar ta'mirdan oldin ko'rinadi.", ['tur', 'uiux', 2]],
      ['Eksteryer', "Uyning tashqi ko'rinishi va materiallari.", ['tur', 'uiux', 3]],
      ['Landshaft', "Hovli, bog' va yo'laklar rejasi.", ['tur', 'uiux', 4]],
      ["Kechki yorug'lik", "Uy kechqurun chiroqlar bilan qanday ko'rinishini oldindan bilasiz.", ['tur', 'uiux', 3, 4]]] },
    { id: 'integratsiya', slug: 'integration', y: 1, nom: 'Integratsiya', gap: "Ishlab turgan dasturlaringiz qoladi, ular orasida ma'lumot o'zi yuradi.", uy: ['ulash', 0], ich: [
      ["1C bilan ulash", "Savdo, qoldiq va hisob-faktura ikki marta yozilmaydi.", ['ek', 'h-ulash']],
      ["Bank va to'lov tizimlari", "Bank ko'chirmasi va hisoblar o'zi solishtiriladi.", ['ek', 'n-tolov']],
      ["Telegram, SMS va qo'ng'iroq", "Mijozga kerakli xabar o'z vaqtida boradi.", ['tur', 'ulash', 2]],
      ["API", "Sayt, kassa va ombor bitta umumiy yo'l orqali gaplashadi.", ['ek', 'backend']]] },
    { id: 'ai', y: 2, nom: "Sun'iy intellekt", gap: "Takroriy ishni AI bajaradi, qaror sizda qoladi.", uy: ['video', 0], ich: [
      ["Butun kompaniya uchun AI", "Bo'limlardagi takroriy ishni AI ga o'tkazamiz. Tizim kompaniyangizga moslab, buyurtma asosida quriladi.", ['ek', 'x-agent'], 'Buyurtma asosida AI'],
      ["Savdo uchun AI", "Mijozga javob beradigan va buyurtmani rasmiylashtiradigan tizimni savdongizga moslab quramiz.", ['ek', 'x-chat']],
      ["Qo'ng'iroqlar uchun AI", "Qo'ng'iroqqa javob beradigan, qiyin savolni xodimga ulaydigan tizimni buyurtma asosida quramiz.", ['ek', 'x-operator']],
      ["Buxgalteriya uchun AI", "Hujjat va to'lovlarni solishtirib, xatosini ko'rsatadigan tizimni hisobingizga moslab quramiz.", ['ek', 'x-hisob']],
      ["Kadrlar bo'limi uchun AI", "Nomzod tanlash va yangi xodimni o'rgatishda yordam beradigan tizimni talabingizga moslab quramiz.", ['ek', 'x-kadr']],
      ["Jarayon boshidan oxirigacha", "Istalgan bo'limdagi takroriy ishni AI boshidan oxirigacha olib boradi. Odam faqat tasdiqlaydi.", ['ek', 'h-avto'], 'AI avtomatlashtirish'],
      ["Dasturlarga ulanish", "1C, CRM, bank va Telegram bilan o'zi ishlaydi.", ['ek', 'x-ulan']],
      ["Video oqim tahlili", "Jonli videoda odam, mashina, buyum va harakatni o'zi taniydi va tahlil qiladi.", ['navbat', ['koz', 'yolkam'], ['koz', 'chorraha'], ['ek', 'x-yol']], 'AI video tizimlar'],
      ["Video nazorat markazi", "Ko'p kamerani bitta ekranda kuzatadi, xavfni o'zi topadi.", ['devor', 'turargoh', 'ofis', 'oqim', 'meva']],
      ["Zavod, do'kon va transport", "Xavfli joydagi ishchini, javon oldidagi xaridorni va salondagi yo'lovchini ko'radi.", ['devor', 'ishchi', 'dokon', 'avtobus']],
      ["Tibbiyot", "Qabulxonadan tashxisgacha shifokor va bemorning yordamchisi.", ['ek', 'x-rentgen'], 'Boshqa sohalar'],
      ["Qishloq xo'jaligi", "Ekish, sug'orish, chorva va hosilgacha fermerning yordamchisi.", ['ek', 'x-dala']],
      ["Kompaniya bilimlari bazasi", "Xodim savol beradi, AI javobni kompaniya hujjatlaridan topadi.", ['ek', 'h-tahlil'], "Hujjat, ovoz va bashorat"],
      ["Hujjatlarni o'qish", "Surat va PDF dagi ma'lumotni o'qib, tizimga kiritadi.", ['ek', 'n-edo']],
      ["Ovoz tahlili", "Qo'ng'iroq va majlis yozuvidan muhimini ajratib beradi.", ['ek', 'x-operator']],
      ["Bashorat", "O'tgan ma'lumotlarga qarab talab va xavfni oldindan taxmin qiladi.", ['ek', 'malumot']],
      ["Rasm va video yaratish", "Reklama va mahsulot uchun rasm, video va ovozni AI tayyorlaydi.", ['ek', 'h-dizayn'], "Yaratish va joylashtirish"],
      ["O'z serveringizdagi AI", "AI modeli ichki serveringizda ishlaydi, ma'lumot tashqariga chiqmaydi.", ['ek', 'h-server']]],
      bosh: [[7, ['koz', 'yolkam']], [0], [1], [2], [5], [8]] },
    { id: 'data', y: 2, nom: 'Data va analitika', gap: "Tarqoq raqamlar bitta aniq javobga aylanadi.", uy: ['tahlil', 0], ich: [
      ["Data analytics va BI", "Savdo, xarajat va foyda rahbar uchun bitta sahifada.", ['ek', 'malumot']],
      ["Ma'lumotlar ombori (DWH)", "Barcha tizim va fayllardagi ma'lumot tozalanib, bitta omborga yig'iladi.", ['ek', 'n-dwh']],
      ["Data engineering", "Ma'lumot manbadan omborgacha o'zi oqib keladi, xatosi darhol ko'rinadi.", ['ek', 'h-ulash']],
      ["Data science", "Mijoz ketishi, talab, narx va xavf modellar yordamida hisoblanadi.", ['ek', 'h-tahlil']],
      ["Data governance", "Har bir raqamning egasi, ta'rifi va kirish huquqi aniq bo'ladi.", ['ek', 'xavfsizlik']],
      ["Savol va javob", "Oddiy savol berasiz, raqam bilan javob olasiz.", ['ek', 'h-tahlil']],
      ["Filiallar xaritasi", "Qaysi shahar oldinda, qaysi biri ortda, darhol ko'rinadi.", ['ek', 'n-xarita']],
      ["Reklama tahlili", "Qaysi reklama mijoz olib kelgani ko'rinadi.", ['ek', 'n-mkt']],
      ["Katta ma'lumotlar", "Juda ko'p yozuv ham tez yig'iladi, tozalanadi va hisoblanadi.", ['ek', 'n-dwh']],
      ["Real vaqt hisoboti", "Raqam hozir qanday bo'lsa, ekranda ham shunday ko'rinadi.", ['ek', 'malumot']],
      ["Bashorat", "Keyingi oy savdosi, talab va xarajat oldindan taxmin qilinadi.", ['ek', 'h-tahlil']]] },
    { id: 'himoya', slug: 'security', y: 3, nom: 'Kiberxavfsizlik', gap: "Zaif joyni begona odamdan oldin topamiz va yopamiz.", uy: ['himoya', 0], ich: [
      ["Hujumdan himoya", "Soxta so'rovlar to'siladi, haqiqiy mijoz ishini davom ettiradi.", ['ek', 'x-hujum']],
      ["Antifraud", "Shubhali to'lov to'xtatib turiladi va mijozdan so'raladi.", ['ek', 'h-qalqon']],
      ["Kirish nazorati", "Begona kirish to'xtatiladi, har kim faqat o'z ishini ko'radi.", ['ek', 'xavfsizlik']],
      ["Xavfsizlik tekshiruvi", "Zaif joylar xaritada topiladi va birma-bir yopiladi.", ['ek', 'n-kodx']],
      ["Risk boshqaruvi", "Qaysi xavf birinchi yopilishi kerakligi aniq bo'ladi.", ['ek', 'xavfsizlik']],
      ["Talablarga moslik", "Tizim qonun va soha talablariga tekshiriladi va moslanadi.", ['ek', 'h-audit']],
      ["Doimiy kuzatuv", "Shubhali harakat kechayu kunduz kuzatiladi, mas'ulga xabar boradi.", ['ek', 'infra']]] },
    { id: 'devops', y: 3, nom: 'DevOps', gap: "Yangilanish tartib bilan chiqadi, serverlar kuzatuvda turadi.", uy: ['devops', 0], ich: [
      ["Serverlar", "Nosoz server almashtiriladi, sayt ishlab turadi.", ['ek', 'h-server']],
      ["CI/CD", "Yangi versiya sinovdan o'tib, avval oz sonli mijozga ochiladi.", ['ek', 'n-reliz']],
      ["Yuklama", "Mijoz ko'paysa, serverlar ham o'zi ko'payadi.", ['ek', 'n-yuk']],
      ["Monitoring", "Nosozlik mijoz sezishidan oldin ko'rinadi.", ['ek', 'infra']],
      ["Tarmoq", "Filiallar orasidagi aloqa himoyalangan.", ['ek', 'n-tarmoq']],
      ["Docker va Kubernetes", "Dastur har qanday serverda bir xil ishga tushadi.", ['ek', 'n-yuk']],
      ["Baza boshqaruvi", "Ma'lumotlar bazasi tez ishlaydi, nusxasi doim tayyor turadi.", ['ek', 'n-baza']],
      ["Tizimni ko'chirish", "Tizim yangi server yoki bulutga tartib bilan o'tadi.", ['ek', 'n-eski']]] },
    { id: 'yordam', slug: 'support', y: 3, nom: "Qo'llab-quvvatlash", gap: "Tizim ishga tushgach ham yoningizda bo'lamiz.", uy: ['yordam', 0], ich: [
      ["Eski tizimni yangilash", "Dastur yangilanadi, ma'lumot joyida qoladi.", ['ek', 'n-eski']],
      ["Tezlikni oshirish", "Sekin so'rov topiladi va tezlashtiriladi.", ['ek', 'n-baza']],
      ["Testlash", "Xatoni mijozdan oldin topib, tuzatamiz.", ['ek', 'sifat']],
      ["Texnik yordam", "Savol yozasiz, muammo topilib hal qilinadi.", ['tur', 'yordam', 0, 3]]] },
    { id: 'mutaxassis', slug: 'specialists', y: 5, nom: 'IT mutaxassislar', gap: "Jamoangizga kerakli mutaxassis yoki tayyor jamoa beramiz.", uy: ['konsalt', 0], ich: [
      ["Bitta mutaxassis", "Kerakli mutaxassis jamoangizga qo'shiladi va sizning rejangiz bilan ishlaydi.", ['ek', 'x-kadr']],
      ["Tayyor jamoa", "Dasturchi, sinovchi, dizayner va rahbardan iborat jamoa faqat sizning loyihangizda ishlaydi.", ['ek', 'tizim']],
      ["Loyihani to'liq topshirish", "Vazifani berasiz, tahlildan ishga tushirishgacha hammasini biz qilamiz.", ['ek', 'n-reja']],
      ["Texnik rahbar", "Tajribali rahbar arxitektura, sifat va jamoa ishini boshqaradi.", ['ek', 'h-audit']]] },
    { id: 'konsalting', slug: 'consulting', y: 0, nom: 'IT konsalting', gap: "Ishingizni o'rganamiz va nimadan boshlashni aniq ko'rsatamiz.", uy: ['konsalt', 0], ich: [
      ["Tizim auditi", "Ortiqcha qadamlar topiladi va jarayon qisqaradi.", ['ek', 'h-audit']],
      ["Raqamlashtirish rejasi", "Eng foydali ish birinchi turadi, qolgani keyinga qoladi.", ['ek', 'n-reja']],
      ["Biznes tahlil", "Ish qayerda to'xtab qolayotgani ko'rinadi.", ['ek', 'n-jarayon']],
      ["Kompaniya xaritasi", "Qaysi ish qo'lda, qaysi biri tizimda ekani ko'rinadi.", ['tur', 'konsalt', 0, 1]]] }
  ];
  // any view in a host: ['tur', drawing, product, step] | ['ek', scene] | ['koz', clip]; -> { play, pause, destroy }
  var EKF = ['block', 'block2', 'block3', 'block4', 'malumot', 'block5', 'malumot2', 'malumot3', 'block6', 'block7', 'block8', 'block9', 'block10', 'block11', 'block12', 'block13', 'block14'], ekk = null, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = document.createElement('style'); st.textContent = '.yr{cursor:default}.yr.tu-uy:hover{box-shadow:none}.yr-ek{overflow:visible;border-radius:0;inset:var(--ryr,5%)}.yr-koz{border-radius:inherit}.yr-koz .kz{display:block;height:100%;border-radius:0}.yr-koz .kz-v{height:100%;aspect-ratio:auto}.yr-koz .kz-a{position:absolute;left:3.500%;right:auto;bottom:4%;max-width:min(76%,520px);padding:0;border:0;display:block;overflow:visible}.yr-koz .kz-k,.yr-koz .kz-l{display:none!important}.yr-koz .kz-s{min-height:0;padding:12px 16px;border-radius:12px;background:rgba(9,10,12,.82);color:#fff;font-size:clamp(14px,1.1vw,18px)}.yr-koz .kz-s.r{background:#E10014;color:#fff}' +
    '.yo{display:inline-block;flex:none;width:18px;height:18px;vertical-align:-4px}.yo svg{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round;animation:yo 1.5s infinite}@keyframes yo{0%,30%{transform:none;animation-timing-function:cubic-bezier(.5,0,.9,.5)}48%{transform:translateX(5px);animation-timing-function:ease-out}62%{transform:translateX(1px);animation-timing-function:ease-in}74%{transform:translateX(3.5px);animation-timing-function:ease-out}90%,100%{transform:none}}@media (prefers-reduced-motion:reduce){.yo svg{animation:none}}' +
    '.yr-nv,.yr-nv>div{position:absolute;inset:0;border-radius:inherit}.yr-nv>div{opacity:0;transition:opacity .6s;background:#DEDBD4}.yr-nv>.on{opacity:1}.yr-dv.uch>div:first-child{grid-column:1/-1}.yr{--yl:#0B0B0C;--yd:#F2F1EE}' +
    '.yr-dv.tu-uy{position:absolute;inset:0;display:grid;background:none;overflow:visible;border-radius:0;box-shadow:none;grid-template:1fr 1fr auto/1fr 1fr;gap:10px}.yr-dv>div{position:relative;overflow:hidden;border-radius:14px;background:#111;box-shadow:0 0 0 0 #E10014;transition:box-shadow .3s}.yr-dv>div.on{box-shadow:0 0 0 3px #E10014}.yr-dv .kz,.yr-dv .kz-v{height:100%;width:100%;border-radius:0;aspect-ratio:auto}.yr-dv p{grid-column:1/-1;margin:0;display:flex;gap:14px;align-items:center;min-height:50px;padding:10px 18px;border-radius:14px;background:#0b0b0c;color:#fff;font-size:clamp(14px,1.1vw,17px);line-height:1.3}.yr-dv p b{flex:none}.yr-dv p.r{background:#E10014}@media (max-width:900px){.yr-dv{gap:6px}.yr-dv p{display:block;padding:10px 14px}.yr-dv p b{display:none}}'; document.head.appendChild(st);
  // the arrow in every button: it stays in place and taps forward (owner: no flying out and round)
  Y.ok = '<i class="yo" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M3 10h13M11 5l5 5-5 5"/></svg></i>';
  // four cameras at once: every one is watched, the line below tells what was seen
  function devor(L, v) {
    var h = document.createElement('div'), M = [], dead = false, want = false, n = -1, tm = 0; h.className = 'tu-uy yr yr-dv' + (v.length === 4 ? ' uch' : ''); h.innerHTML = v.slice(1).map(function () { return '<div></div>'; }).join('') + '<p aria-live="off"></p>'; L.appendChild(h); var p = h.querySelector('p');
    function xabar() { if (!M.length) return; n = (n + 1) % M.length; var k = v[n + 1], E = RonnaKoz.klip[k], l = M[n].kadr().L, s = l.some(function (x) { return x.s === 'r'; }) ? 'r' : l.some(function (x) { return x.s === 'y'; }) && E.soz.y ? 'y' : 'g'; p.className = s; p.innerHTML = '<b>' + E.kam + '</b>' + (E.soz[s] || E.soz.g); [].forEach.call(h.children, function (d, i) { d.classList.toggle('on', i === n); }); }
    T.bir('koz/block').then(function () { if (dead) return; M = v.slice(1).map(function (k, i) { return RonnaKoz.mount(h.children[i], { klip: k, mini: true, yoz: true, still: RM }); }); if (want) M.forEach(function (m) { m.play(); }); setTimeout(xabar, 500); });
    return { play: function () { want = true; M.forEach(function (m) { m.play(); }); if (!tm && !RM) tm = setInterval(xabar, 1500); }, pause: function () { want = false; clearInterval(tm); tm = 0; M.forEach(function (m) { m.pause(); }); }, destroy: function () { dead = true; clearInterval(tm); M.forEach(function (m) { m.destroy(); }); h.remove(); } };
  }
  // several views one after another in one place
  function navbat(L, v, o) {
    var h = document.createElement('div'), J = null, n = -1, tm = 0, want = false; h.className = 'yr-nv'; L.appendChild(h);
    function kel() { n = (n + 1) % (v.length - 1); var eski = J, e = document.createElement('div'); h.appendChild(e); var w = v[n + 1]; e.setAttribute('data-t', w[0]); J = Y.rasm(e, w, o); J.e = e; if (want) J.play(); requestAnimationFrame(function () { requestAnimationFrame(function () { e.className = 'on'; }); }); if (eski) setTimeout(function () { eski.destroy(); eski.e.remove(); }, 700); }
    kel(); return { play: function () { want = true; J.play(); if (!tm && !RM) tm = setInterval(kel, 8400); }, pause: function () { want = false; clearInterval(tm); tm = 0; J.pause(); }, destroy: function () { want = false; clearInterval(tm); J.destroy(); h.remove(); } };
  }
  Y.rasm = function (L, v, o) {
    o = o || {}; if (v[0] === 'navbat') return navbat(L, v, o); if (v[0] === 'devor') return devor(L, v); if (v[0] === 'tur') return (Y.jonli || T.uyga)(L, v[1], { m: v[2], q: v[3], ms: o.tez ? 1300 : v[3] ? 5600 : 3600, oq: 1 });
    var h = document.createElement('div'), M = null, dead = false, want = false, koz = v[0] === 'koz'; h.className = 'tu-uy yr jonli ' + (koz ? 'yr-koz' : 'yr-ek'); L.appendChild(h);
    (koz ? T.bir('koz/block') : ekk = ekk || EKF.reduce(function (p, f) { return p.then(function () { return T.bir('screens/' + f); }); }, Promise.resolve())).then(function () {
      if (dead) return; M = koz ? RonnaKoz.mount(h, { klip: v[1], katta: innerWidth > 900 && !o.kichik, still: RM }) : RonnaEkran.mount(h, { scene: RonnaEkran.id(v[1]), still: RM, boshi: o.tez ? .3 : 0, tez: o.tez ? 1.9 : 1 }); if (want && M.play) M.play(); });
    return { play: function () { want = true; if (M && M.play) M.play(); }, pause: function () { want = false; if (M && M.pause) M.pause(); }, destroy: function () { dead = true; if (M && M.destroy) M.destroy(); h.remove(); } };
  };
  /* the admin panel says which services are shown and in what order (shared/panel.js). Y.tartib: the order was changed there, so nobody here puts AI first. A hidden service keeps its page */
  var ALL = Y.X.slice(), P = window.RonnaPanel;
  if (P) {
    var slug = function (x) { return x.slug || x.id; }, S = P.services, pos = {}; S.forEach(function (s, i) { pos[s.id] = s.visible ? i : -1; });
    var kept = ALL.filter(function (x) { return pos[slug(x)] !== -1; }), was = kept.slice(), n = function (x) { var i = pos[slug(x)]; return i === undefined ? S.length : i; };
    var first = was.slice().sort(function (a, b) { return (b.id === 'ai') - (a.id === 'ai'); });   // our own order: AI first on the home, the lists as they are here
    kept.sort(function (a, b) { return n(a) - n(b); }); Y.tartib = kept.some(function (x, i) { return x !== first[i]; }); if (kept.length) Y.X = Y.tartib ? kept : was;
  }
  Y.top = function (id) { return ALL.filter(function (x) { return x.id === id; })[0]; };
  // drawings that have no page of their own in /tur/
  function q(n) { var a = []; while (n--) a.push({ nom: '' }); return a; }
  [['konsalt', 'oq', 4], ['devops', 'tun', 5], ['yordam', 'oq', 4], ['fraud', 'tun', 3]].forEach(function (d) { T.fayl[d[0]] = (T.fayl[d[0]] || []).concat(['service-types/' + d[0]]); T.matn[d[0]] = { nom: d[0], fon: d[1], uy: 0, mahsulotlar: [{ id: d[0], nom: d[0], qadamlar: q(d[2]) }] }; });

  var LIVE = /\/ronna-web\//.test(location.pathname);
  Y.vn = +document.documentElement.getAttribute('data-xiz') || 0;   // <html data-xiz="4">: which look the services have on this home (4 = Kino, as on site 6)
  /* the list under "Xizmatlar" in the top bar of the inner pages: every service with its own small icon (owner, 2026-12-27) */
  var BELGI = { veb: 'web', erp: 'erp', uiux: 'uiux', marketing: 'marketing', uy: 'uy', integratsiya: 'integ', ai: 'ai', data: 'data', himoya: 'himoya', devops: 'devops', yordam: 'yordam', mutaxassis: '', konsalting: 'maslahat' };
  var ODAMLAR = '<path class="f" d="M12.5 5.8A4.7 4.7 0 1 1 12.5 15.2A4.7 4.7 0 1 1 12.5 5.8Z"/><path class="f" d="M5.8 26.5C4.5 26.5 3.9 25.8 4.1 24.6C4.7 21 7.9 19 12.5 19S20.3 21 20.9 24.6C21.1 25.8 20.5 26.5 19.2 26.5Z"/><path class="q" d="M20 6.1A4.7 4.7 0 0 1 20 14.9"/><path class="q" d="M22.8 19.6C25.8 20.5 27.7 22.6 28 25.8"/>';   // a group of people, the same as in dust/icons.js
  Y.royxatMenyu = function (cur) { return Y.X.map(function (k) { return '<a href="' + Y.manzil(k.id) + '"' + (k === cur ? ' aria-current="page"' : '') + '>' + (!window.RonnaUI ? '' : BELGI[k.id] ? RonnaUI.svg(BELGI[k.id]) : RonnaUI.svg('odamlar').replace('></svg>', '>' + ODAMLAR + '</svg>')) + '<span>' + k.nom + '</span></a>'; }).join(''); };
  Y.manzil = function (id, k) { return (Y.ildiz || 'services/') + (Y.top(id).slug || id) + '/' + (k == null || k === '' ? '' : '#' + k); };
  // the home blocks ask RonnaTur for their list, sheets and addresses: here they get these services
  if (!window.RonnaTur) Y.rasm = function () { var none = function () { }; return { play: none, pause: none, destroy: none }; };
  if (T.uyga) {
    if (Y.vn && !/[?&]ekran/.test(location.search)) { var jim = function () { }; T.uyga = Y.rasm = function () { return { play: jim, pause: jim, destroy: jim }; }; }   // the services stand as dust signs: the earlier drawn screens are never loaded (owner, 2026-12-24)
    var uyga = T.uyga; Y.jonli = uyga;
    T.uyga = function (L, id) { var x = Y.top(id); if (!x) return uyga(L, id); var r = uyga(L, x.uy[0], { m: x.uy[1], af: x.af, q: x.tel ? 1 : 0, ms: x.tel ? 9e5 : x.uy[0] === 'yordam' ? 4200 : 3600 }); if (!L.lastChild || !x.tel || Y.vn) return r; L.lastChild.setAttribute('data-xiz', id);
      // site and phone together: the phone lies over the corner of the site
      var h = document.createElement('div'); h.className = 'yn-tel'; L.appendChild(h); var t = uyga(h, x.tel[0], { m: x.tel[1], ms: 4200, oq: 1 }); h.lastChild.setAttribute('data-xiz', id);
      return { play: function () { r.play(); t.play(); }, pause: function () { r.pause(); t.pause(); }, destroy: function () { r.destroy(); t.destroy(); h.remove(); } }; };
    T.royxat = function () { return Y.X.map(function (x) { return { id: 'tur-' + x.id, title: x.nom, short: x.nom, en: Y.yon[x.y], lead: x.gap, tag: x.nom, items: [], ekran: 'tur-' + x.id, eg: '', tur: x.ich.map(function (k, i) { return [String(i + 1), k[0]]; }) }; }); };
    T.manzil = function (id, k) { return Y.manzil(id, k); };
    addEventListener('click', function (e) {
      var t = e.target; if (!t.closest || e.button) return; var b = t.closest('[data-enter^="tur-"]'), h = t.closest('.tu-uy[data-xiz]'); if (!b && (!h || t.closest('a'))) return;
      var id = b ? b.getAttribute('data-enter').slice(4) : h.getAttribute('data-xiz'); if (!Y.top(id)) return; e.preventDefault(); e.stopImmediatePropagation();
      h = h || document.querySelector('#xizmatlar .tu-uy[data-xiz="' + id + '"]'); if (h) h.style.viewTransitionName = 'tu-rasm'; location.href = Y.manzil(id, b && b.getAttribute('data-item') || '');
    }, true);
  }
})();
