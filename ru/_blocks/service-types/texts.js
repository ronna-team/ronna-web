/* Ronna block: service-types/texts (2026-12-23). Every word of the service pages: the only source, for the pages and for the home.
   matn[id] = { nom, qisqa, en, lead, fon: 'oq'|'tun', oqim?, uy: product shown on the home, manba?, yana: [names], mahsulotlar: [
     { id, nom, biz?: true (Ronna's own product), muammo, yechim, qadamlar: [{ nom, gap, ai?, kim?, kimT? }], kiradi: [...], ulanadi?: [...] } ] }
   ai = what the AI does here; kim = who decides (kimT replaces the word "Qaror").
   Limits: nom 24, muammo 120, yechim 120, gap 130, ai 70, kim 62 characters. Check with: node tekshir.js */
(function () {
  'use strict';
  var T = window.RonnaTur = window.RonnaTur || {};
  T.tartib = ['avto', 'erp', 'veb', 'mobil', 'uiux', 'ai', 'ulash', 'video', 'himoya', 'tahlil'];

  // files a page needs besides the frame (order matters). x- fields and water, n- offices and maps, t- security sheets
  var N = ['screens/block', 'screens/malumot', 'screens/malumot2', 'screens/malumot3', 'screens/block5', 'screens/block7', 'screens/block8', 'service-types/sahna'];
  T.fayl = {
    avto: ['service-types/avto'],
    erp: N.concat(['service-types/erp']),
    veb: N.concat(['service-types/veb']),
    mobil: N.concat(['service-types/mobil']),
    uiux: N.concat(['screens/block12', 'service-types/uiux']),
    ai: ['screens/block', 'screens/malumot', 'screens/malumot2', 'screens/malumot3', 'screens/block5', 'screens/block6', 'koz/block', 'service-types/sahna', 'service-types/ai'],
    ulash: ['service-types/ulash'],
    video: ['koz/block', 'service-types/video'],
    bank: ['service-types/bank'],
    himoya: ['service-types/himoya'],
    tahlil: ['service-types/tahlil']
  };

  T.matn = {
    /* ------------------------------------------------------------------ 1 */
    avto: { nom: "Автоматизация с ИИ", qisqa: "Автоматизация с ИИ", en: 'AI automation', fon: 'tun', uy: 0,
      lead: "Hujjat, xat va arizalarni AI o'qiydi, tayyorlaydi va yozadi. Qarorni xodim qabul qiladi.",
      yana: ['Kompaniya bilim yordamchisi', 'Ovozli yordamchi', "Qo'ng'iroqlar tahlili", 'Shartnoma tekshiruvi', 'Ichki arizalar'],
      mahsulotlar: [
        { id: 'hujjat', nom: "Hujjat o'quvchi",
          muammo: "Hisob-fakturalar qo'lda ko'chiriladi. Vaqt ketadi, noto'g'ri summa ham o'tib ketadi.",
          yechim: "AI hujjatni o'qiydi, shartnoma bilan solishtiradi va xatosini buxgalterga ko'rsatadi.",
          qadamlar: [
            { nom: 'Hujjat keldi', gap: 'Pochta, Telegram yoki skanerdan kelgan hujjat bitta navbatga tushadi.', ai: 'Hujjat turini aniqlaydi.' },
            { nom: "O'qib chiqdi", gap: "Yetkazib beruvchi, sana, mahsulot va summa hujjatdan o'zi yozib olinadi.", ai: "Skaner va telefon suratidan ham o'qiydi." },
            { nom: 'Solishtirdi', gap: 'Har bir qator qayta hisoblanadi va shartnomadagi narx bilan solishtiriladi.', ai: "1 200 000 so'm farq topdi." },
            { nom: 'Buxgalter qarori', gap: 'Farq bor hujjat buxgalterga boradi. Tasdiqlash ham, qaytarish ham bir bosishda.', kim: 'Buxgalter tuzatishga qaytardi.' },
            { nom: 'Dasturga yozildi', gap: "Tuzatilgan hujjat 1C ga kirim bo'lib yoziladi, nusxasi arxivga tushadi.", ai: "Bugun 124 hujjatdan 121 tasini o'zi yozdi." }],
          kiradi: ['Hujjatlarni bitta joydan qabul qilish', "Hisob-faktura, dalolatnoma va shartnomani o'qish", 'Narx va summani solishtirish', "Takror to'lovni topish", 'Elektron arxiv va qidiruv', 'Har bir amal tarixi'],
          ulanadi: ['1C', 'pochta', 'Telegram', 'elektron hujjat tizimlari'] },
        { id: 'javob', nom: 'Mijozlarga javob',
          muammo: 'Mijoz yozadi, javob esa kechikadi. Kechasi kelgan savol ertalabgacha kutadi.',
          yechim: "AI Telegram, Instagram va saytdagi savollarga javob beradi, qiyinini operatorga o'tkazadi.",
          qadamlar: [
            { nom: 'Savol keldi', gap: "Telegram, Instagram va saytdan kelgan xabarlar bitta oynaga yig'iladi.", ai: 'Mijozning oldingi yozishmasini topadi.' },
            { nom: 'Tushundi', gap: 'Xabar nima haqida ekani va qaysi buyurtmaga tegishli ekani aniqlanadi.', ai: "Buyurtma № 1482 bilan bog'ladi." },
            { nom: 'Javob berdi', gap: "Javob kompaniyaning o'z ma'lumotidan olinadi: narx, qoldiq, yetkazish holati.", ai: 'Javobni mijozning tilida yozadi.' },
            { nom: "Operatorga o'tkazdi", gap: 'Shikoyat yoki bahsli savol operatorga yozishma xulosasi bilan boradi.', ai: 'Xulosa yozib beradi.', kim: 'Operator davom ettiradi.' }],
          kiradi: ['Telegram, Instagram va sayt chati bitta oynada', "O'zbek, rus va ingliz tilida javob", 'Buyurtma holatini aytish', "Operatorga o'tkazish", 'Savollar hisoboti', 'Javoblar bazasini yangilash'],
          ulanadi: ['Telegram', 'Instagram', 'sayt', 'CRM'] },
        { id: 'agent', nom: "ИИ-сотрудники",
          muammo: "Hisobot yig'ish, eslatish va tekshirish kabi mayda ishlar bo'limlarning kunini oladi.",
          yechim: "Har bir bo'limga AI agent biriktiriladi. U ishni bajaradi, muhim qarorni rahbardan so'raydi.",
          qadamlar: [
            { nom: 'Topshiriq', gap: 'Rahbar topshiriqni oddiy gap bilan yozadi.', ai: 'Tushunmagan joyini darhol so\'raydi.' },
            { nom: 'Reja', gap: "Topshiriq bo'limlar orasida bo'linadi, kim nima qilishi ko'rinadi.", ai: "To'rtta ishga bo'ldi." },
            { nom: 'Bajarish', gap: 'Savdo, moliya, ombor va dasturchi agentlar bir vaqtda ishlaydi.', ai: 'Har bir qadamini yozib boradi.' },
            { nom: 'Ruxsat va hisobot', gap: "To'lov, shartnoma va e'lon kabi ishlar ruxsatsiz bajarilmaydi.", kim: "Rahbar 38 400 000 so'mlik to'lovni tasdiqladi." }],
          kiradi: ['Savdo, moliya, ombor va kadrlar agentlari', 'Dasturchilar uchun kod agenti', 'Kim nimaga ruxsat berishi', 'Amallar tarixi', 'Telegram orqali boshqarish', 'Kunlik xulosa'],
          ulanadi: ['CRM', '1C', 'pochta', 'Telegram'] }] },

    /* ------------------------------------------------------------------ 2 */
    erp: { nom: 'ERP va CRM tizimlari', qisqa: "ERP и CRM", en: 'ERP, CRM', fon: 'oq', uy: 0,
      lead: "Xodim, savdo, ombor va hujjatlar bitta tizimda yuritiladi. Har bo'lim o'ziga keraklisini ko'radi.",
      yana: ['Buxgalteriya', "Xarid va ta'minot", "Производство", 'Elektron hujjat aylanishi', "Qo'ng'iroq markazi", 'Loyihalar nazorati'],
      mahsulotlar: [
        { id: 'hr', nom: 'HR platforma',
          muammo: 'Rezyume pochtada, shartnoma papkada, oylik Excelda. Bitta xodim haqida beshta joydan qidiriladi.',
          yechim: "Ishga olishdan oylikkacha bitta tizimda. Bir marta kiritilgan ma'lumot hamma bosqichda ishlaydi.",
          qadamlar: [
            { nom: 'Ishga olish', gap: "Vakansiya ochiladi. Saytdan, Telegramdan va tavsiyadan kelgan rezyumelar bitta ro'yxatga tushadi.", ai: 'Rezyumeni talab bilan solishtiradi: 92% mos.', kim: 'Nomzodni kadrlar xodimi tanlaydi.' },
            { nom: 'Suhbat', gap: "Bo'sh vaqt topiladi, nomzodga xabar boradi, savollar va baholar bir joyda qoladi.", ai: 'Suhbat xulosasini yozadi.', kim: 'Rahbar qabul qiladi.' },
            { nom: "Документы", gap: "Shartnoma, buyruq va dalolatnoma nomzod kartasidan to'ldiriladi. Ikki tomon elektron imzolaydi.", ai: "Uchta hujjatni to'ldirdi.", kim: 'Direktor va xodim imzolaydi.' },
            { nom: 'Ish kuni', gap: "Davomat, ta'til, ariza va hujjat almashish kadrlar bo'limiga bormasdan hal bo'ladi.", ai: 'Arizani tekshirdi: 12 kun qolgan.', kim: "Bo'lim rahbari tasdiqlaydi." },
            { nom: 'Oylik', gap: 'Ish kuni, mukofot va soliq hisoblanadi. Varaqcha xodimning telefoniga boradi.', ai: "440 000 so'm farqni topdi.", kim: 'Buxgalter tasdiqlaydi.' }],
          kiradi: ['Vakansiya va nomzodlar', 'Rezyumeni saralash', 'Suhbat va baholash', 'Shartnoma, buyruq va dalolatnoma', 'Elektron imzo', "Davomat va ta'til", 'Oylik, mukofot va soliq', 'Kadrlar hisoboti'],
          ulanadi: ['1C', 'turniket', 'Telegram', 'bank'] },
        { id: 'crm', nom: 'Savdo CRM',
          muammo: "Mijoz so'rovi menejerning daftarida qoladi. Kim javob bergani va nega ketgani noma'lum.",
          yechim: "Har bir so'rov bitta kartada yuradi: birinchi qo'ng'iroqdan to'lovgacha.",
          qadamlar: [
            { nom: 'Murojaat', gap: "Sayt, Telegram va qo'ng'iroqdan kelgan so'rov karta bo'lib ochiladi.", ai: 'Takror murojaatni bitta kartaga birlashtiradi.', kim: 'Menejer kartani oladi.' },
            { nom: 'Taklif', gap: "Narx taklifi shablondan to'ldiriladi va yuboriladi. Mijoz ochgani ko'rinadi.", ai: 'Taklif matnini tayyorlaydi.' },
            { nom: 'Shartnoma', gap: "Shartnoma kartadagi ma'lumotdan tuziladi, kelishuv shu yerda o'tadi.", ai: 'Shartlarni oldingisi bilan solishtiradi.', kim: '5% dan katta chegirmani rahbar tasdiqlaydi.' },
            { nom: "To'lov", gap: "To'lov tushishi bilan karta yopiladi va savdo hisobotga qo'shiladi.", ai: "Keyingi qo'ng'iroq vaqtini eslatadi." }],
          kiradi: ['Murojaatlar va savdo bosqichlari', "Qo'ng'iroq yozuvi va tarixi", 'Narx takliflari va shartnomalar', 'Vazifa va eslatmalar', 'Menejerlar hisoboti', 'Savdo rejasi'],
          ulanadi: ['telefoniya', 'Telegram', 'sayt', '1C'] },
        { id: 'ombor', nom: 'Ombor boshqaruvi',
          muammo: "Qoldiq dasturda bir xil, javonda boshqa. Buyurtmani yig'ish uchun butun ombor aylaniladi.",
          yechim: "Har bir qutining joyi ma'lum. Yig'uvchiga eng qisqa yo'l ko'rsatiladi.",
          qadamlar: [
            { nom: 'Qabul', gap: 'Kelgan yuk shtrix-kod bilan sanaladi va hujjatdagi son bilan solishtiriladi.', ai: "2 quti kam kelganini ko'rsatdi.", kim: 'Omborchi qabul qiladi.' },
            { nom: 'Joylash', gap: "Har bir qutiga javon va qavat beriladi. Ko'p sotiladigani eshikka yaqin turadi.", ai: 'Joyni sotuv tezligiga qarab tanlaydi.' },
            { nom: "Yig'ish", gap: "Buyurtma bo'yicha yurish yo'li chiziladi, yig'uvchi telefonda ko'rib boradi.", ai: "452 metrlik eng qisqa yo'lni tuzdi." },
            { nom: "Jo'natish", gap: 'Yuk tekshirilib mashinaga yuklanadi, qoldiq shu zahoti yangilanadi.', ai: 'Tugayotgan mahsulotga xarid tayyorlaydi.', kim: 'Omborchi xaridni tasdiqlaydi.' }],
          kiradi: ['Qabul va joylashtirish', 'Shtrix-kod va terminal', "Yig'ish yo'li", 'Sanoq (inventarizatsiya)', 'Yaroqlilik muddati nazorati', 'Xarid taklifi'],
          ulanadi: ['1C', 'kassa', "onlayn do'kon", 'shtrix-kod terminali'] },
        { id: 'talim', nom: "Ta'lim CRM",
          muammo: "O'quvchi sinov darsiga keldi, keyin unutildi. To'lov va davomat alohida daftarda.",
          yechim: "O'quvchining yo'li bitta tizimda: murojaat, sinov darsi, guruh, dars va to'lov.",
          qadamlar: [
            { nom: 'Murojaat', gap: "Sayt, Telegram va qo'ng'iroqdan kelgan o'quvchi bitta ro'yxatga tushadi.", ai: 'Javobsiz qolgan murojaatni eslatadi.' },
            { nom: 'Sinov darsi', gap: "Bo'sh vaqt va o'qituvchi tanlanadi, o'quvchiga xabar boradi.", ai: 'Darajasiga mos guruhni taklif qiladi.', kim: "Administrator guruhga qo'shadi." },
            { nom: 'Guruh va dars', gap: 'Jadval, onlayn doska, davomat va vazifa bir joyda turadi.', ai: 'Dars konspektini yozadi.' },
            { nom: "To'lov", gap: "Kim to'lagani, kimning muddati kelgani ko'rinadi. Eslatma o'zi ketadi.", ai: "Ketib qolishi mumkin bo'lgan o'quvchini ko'rsatadi.", kim: "Administrator qo'ng'iroq qiladi." }],
          kiradi: ['Murojaat va sinov darslari', 'Guruh, xona va dars jadvali', 'Onlayn dars va doska', 'Davomat va baholar', "To'lov va qarzdorlik", "O'qituvchi ish haqi", 'Ota-ona uchun xabar'],
          ulanadi: ['Payme', 'Click', 'Telegram', 'telefoniya'] }] },

    /* ------------------------------------------------------------------ 3 */
    veb: { nom: 'Web-saytlar', qisqa: 'Web-saytlar', en: 'Web development', fon: 'oq', uy: 0,
      lead: "Kompaniya sayti, onlayn do'kon va mijoz kabineti. Telefonda ham, kompyuterda ham qulay.",
      yana: ["Маркетплейс", 'Ulgurji savdo kabineti', "Ko'chmas mulk sayti", 'Mehmonxona sayti', "O'quv platformasi", 'Klinika sayti'],
      mahsulotlar: [
        { id: 'dokon', nom: "Онлайн-магазин",
          muammo: "Xaridor narxni Telegramda so'raydi, javob kutadi va boshqa joydan oladi.",
          yechim: "Katalog, to'lov va yetkazish saytning o'zida. Buyurtma omborga o'zi tushadi.",
          qadamlar: [
            { nom: "Главная страница", gap: "Xaridor nima sotilishini va narxini birinchi ekranda ko'radi.", ai: "Ko'rgan mahsulotiga qarab tavsiya beradi." },
            { nom: 'Katalog', gap: "Narx, rang va o'lcham bo'yicha saralanadi. Qoldiq ombordan olinadi.", ai: "Suratdan o'xshash mahsulotni topadi." },
            { nom: 'Mahsulot', gap: "Rang, o'lcham, yetkazish narxi va bo'lib to'lash bitta sahifada." },
            { nom: "To'lov", gap: "Ro'yxatdan o'tmasdan buyurtma beriladi.", kimT: "To'lov", kim: 'Payme, Click va bank kartasi.' },
            { nom: 'Egasining kabineti', gap: "Buyurtma, qoldiq va savdo bir joyda. Yangi mahsulotni xodim qo'shadi.", ai: "Mahsulot ta'rifini yozadi.", kim: "Do'kon egasi chop etadi." }],
          kiradi: ['Katalog va qidiruv', "Savat va to'lov", 'Yetkazish va olib ketish', 'Chegirma va promokod', 'Egasi uchun boshqaruv', 'Qidiruv tizimlari uchun sozlash (SEO)'],
          ulanadi: ['Payme', 'Click', '1C', 'ombor', 'Telegram'] },
        { id: 'kompaniya', nom: "Сайт компании",
          muammo: "Sayt bor, lekin kompaniya nima qilishi tushunarsiz. So'rov kelmaydi.",
          yechim: "Xizmat, loyiha va aloqa bir qarashda ko'rinadi. So'rov to'g'ri bo'limga boradi.",
          qadamlar: [
            { nom: "Главная страница", gap: "Nima qilasiz, qayerda ishlaysiz va qanday bog'lanish mumkin: hammasi birinchi ekranda." },
            { nom: 'Loyihalar', gap: "Har bir obyektning o'z sahifasi bor: surat, joylashuv va qurilish holati.", ai: 'Suratlarga izoh yozadi.' },
            { nom: "So'rov", gap: "Mijoz vaqtni tanlaydi, so'rov savdo bo'limiga va CRM ga tushadi.", kim: "Menejer qo'ng'iroq qiladi." }],
          kiradi: ['Dizayn va matnlar', "O'zbek, rus va ingliz tillari", "Yangilik va loyihalarni o'zingiz qo'shasiz", "So'rov shakllari", 'Tashriflar hisoboti', 'Tez ochilish va xavfsizlik'],
          ulanadi: ['CRM', 'Telegram', 'xarita'] },
        { id: 'bron', nom: 'Bron qilish sayti',
          muammo: "Mijoz qo'ng'iroq qiladi, joy daftarga yoziladi, bitta stol ikki kishiga berilib qoladi.",
          yechim: "Mijoz joy va vaqtni o'zi tanlaydi. Band joy darhol yopiladi.",
          qadamlar: [
            { nom: 'Vaqt', gap: "Sana, soat va necha kishi ekani tanlanadi. Faqat bo'sh vaqtlar ko'rinadi." },
            { nom: 'Joy', gap: "Mijoz zal chizmasidan stolni o'zi tanlaydi." },
            { nom: "Подтверждение", gap: "Xabar mijozga va administratorga boradi, stol band bo'ladi.", ai: "Kelmay qolishi mumkin bo'lgan bronni eslatadi.", kim: "Administrator joyni o'zgartira oladi." }],
          kiradi: ['Zal va xona chizmasi', "Oldindan to'lov", 'Eslatma xabarlari', 'Administrator oynasi', 'Doimiy mijozlar', 'Bandlik hisoboti'],
          ulanadi: ['Telegram', 'SMS', 'Payme', 'Click'] }] },

    /* ------------------------------------------------------------------ 4 */
    mobil: { nom: "Мобильные приложения", qisqa: "Мобильные приложения", en: 'Mobile development', fon: 'tun', uy: 0,
      lead: "iPhone va Android uchun ilovalar hamda Telegram ichidagi do'konlar.",
      yana: ['Shifokor qabuliga yozilish', 'Taksi va haydovchi ilovasi', 'Sodiqlik dasturi', 'Xodimlar ilovasi', 'Telemeditsina'],
      mahsulotlar: [
        { id: 'bank', nom: 'Bank ilovasi',
          muammo: 'Mijoz har bir amal uchun filialga keladi yoki uzoq menyudan qidiradi.',
          yechim: "Eng ko'p ishlatiladigan amal birinchi ekranda. O'tkazma uch bosishda tugaydi.",
          qadamlar: [
            { nom: 'Bosh ekran', gap: 'Karta, qoldiq va oxirgi amallar birinchi ekranda turadi.', ai: 'Xarajatni turlarga ajratadi.' },
            { nom: "O'tkazma", gap: "Oluvchi telefon raqami yoki karta orqali topiladi. Summa yirik ko'rinadi." },
            { nom: "Подтверждение", gap: "O'tkazma yuz yoki barmoq izi bilan tasdiqlanadi.", ai: "Shubhali o'tkazmadan oldin ogohlantiradi.", kim: 'Mijoz tasdiqlaydi.' },
            { nom: 'Chek', gap: 'Chek shu zahoti chiqadi, uni yuborish yoki saqlash mumkin.' }],
          kiradi: ['Karta va hisoblar', "O'tkazma va to'lovlar", 'Kredit va omonat', 'Yuz va barmoq izi bilan kirish', 'Xarajatlar tahlili', 'Bildirishnomalar'],
          ulanadi: ['bank tizimi', 'Uzcard', 'Humo'] },
        { id: 'yetkazish', nom: 'Yetkazib berish ilovasi',
          muammo: "Mijoz kuryer qayerdaligini so'rab qo'ng'iroq qiladi, kuryer manzilni topolmaydi.",
          yechim: "Mijoz, kuryer va oshxona bitta buyurtmani bir vaqtda ko'radi.",
          qadamlar: [
            { nom: 'Tanlash', gap: "Taomlar surati va narxi bilan ko'rinadi, savat pastda turadi.", ai: 'Oldingi buyurtmaga qarab taklif qiladi.' },
            { nom: "Адрес", gap: 'Uy va kirish xaritada belgilanadi, izoh kuryerga boradi.' },
            { nom: "Kuryer yo'lda", gap: "Kuryer xaritada ko'rinadi, yetib kelish vaqti yangilanib turadi.", ai: "Yo'lni tirbandlikka qarab tuzadi." },
            { nom: 'Qabul', gap: "Buyurtma kod bilan topshiriladi, mijoz baho qo'yadi.", kim: 'Operator muammoli buyurtmani hal qiladi.' }],
          kiradi: ['Mijoz ilovasi', 'Kuryer ilovasi', "Oshxona yoki do'kon oynasi", "Xarita va yo'nalish", "Onlayn to'lov", 'Operator oynasi'],
          ulanadi: ['xarita', 'Payme', 'Click', 'kassa'] },
        { id: 'mini', nom: 'Telegram Mini App',
          muammo: "Kanalda obunachi ko'p, buyurtma esa yozishmada yo'qoladi.",
          yechim: "Do'kon Telegramning ichida ochiladi. Ilova o'rnatish shart emas.",
          qadamlar: [
            { nom: 'Kanaldan kirish', gap: "Postdagi tugma do'konni shu zahoti ochadi. Ro'yxatdan o'tish kerak emas." },
            { nom: "Tanlash va to'lov", gap: "Savat va to'lov Telegramdan chiqmasdan bajariladi.", kimT: "To'lov", kim: 'Payme va Click.' },
            { nom: 'Xabar va hisob', gap: "Buyurtma holati botdan keladi, egasi kunlik savdoni ko'radi.", ai: 'Kunlik savdo xulosasini yozadi.' }],
          kiradi: ['Katalog va savat', "To'lov", 'Buyurtma holati xabarlari', 'Egasi uchun boshqaruv', 'Aksiya va promokod', 'Mijozlar bazasi'],
          ulanadi: ['Telegram', 'Payme', 'Click', '1C'] }] },

    /* ------------------------------------------------------------------ 5 */
    uiux: { nom: 'UI/UX va uy dizayni', qisqa: 'UI/UX va uy dizayni', en: 'UI/UX, home design', fon: 'oq', uy: 2,
      lead: "Tizim, sayt va ilova dizayni. Uy interyeri, eksteryeri va landshaft dizayni.",
      yana: ['Ilova dizayni', 'Sayt dizayni', 'Foydalanuvchi sinovi', 'Logotip va brend uslubi', "Qo'shimcha reallik (AR)"],
      mahsulotlar: [
        { id: 'yangilash', nom: "Обновление систем",
          muammo: 'Dastur ishlaydi, lekin xodim kerakli tugmani topguncha vaqt ketadi.',
          yechim: 'Ortiqcha maydon va qadamlar olib tashlanadi. Vazifa bitta ekranda tugaydi.',
          qadamlar: [
            { nom: 'Hozirgi holat', gap: "Xodim qanday ishlashi kuzatiladi: qayerda to'xtaydi, nimani qidiradi.", ai: "Eng ko'p bosilgan joylarni ko'rsatadi." },
            { nom: "Yo'lni qisqartirish", gap: "Har bir maydon ko'rib chiqiladi. Keraksizi olib tashlanadi.", kim: 'Buyurtmachi bilan birga kelishiladi.' },
            { nom: 'Chizma', gap: 'Avval oddiy chizma tuziladi va xodimlar bilan sinab ko\'riladi.' },
            { nom: "Yangi ko'rinish", gap: "Tayyor dizayn dasturchilarga o'lcham va holatlari bilan topshiriladi." }],
          kiradi: ['Foydalanuvchi kuzatuvi', 'Vazifa bosqichlari xaritasi', 'Bosiladigan chizma (prototip)', 'Tayyor dizayn', 'Dasturchilar uchun topshiriq', "Telefon va planshet ko'rinishi"] },
        { id: 'tizim', nom: "Дизайн-система",
          muammo: 'Har bir sahifada tugma boshqacha. Yangi ekran chizish har safar noldan boshlanadi.',
          yechim: "Rang, shrift va tugmalar bitta to'plamda. Bir joyda o'zgarsa, hamma joyda o'zgaradi.",
          qadamlar: [
            { nom: 'Qoidalar', gap: 'Rang, shrift va oraliqlar bitta jadvalga keltiriladi.' },
            { nom: 'Qismlar', gap: 'Tugma, maydon, jadval va oynalar hamma holati bilan chiziladi.' },
            { nom: 'Hamma ekranda', gap: "Rang yoki shakl bir joyda o'zgartiriladi, sayt va ilova birga yangilanadi.", kim: "Dizayn jamoasi o'zgarishni tasdiqlaydi." }],
          kiradi: ['Rang va shriftlar', "Tayyor qismlar to'plami", "Qorong'i ko'rinish", "Qo'llanma", 'Dasturchilar uchun kod', 'Yangilab borish'] },
        { id: 'uy', nom: 'Uy interyeri',
          muammo: "Mijoz divan xonaga sig'ishini va rangini ko'z oldiga keltira olmaydi.",
          yechim: "Xona o'lchami kiritiladi, mebel joyiga qo'yiladi, rang va yorug'lik shu yerda almashadi.",
          qadamlar: [
            { nom: "Bo'sh xona", gap: "Xona o'lchami kiritiladi yoki telefon bilan o'lchanadi." },
            { nom: 'Mebel', gap: "Katalogdagi mebel haqiqiy o'lchamida joyiga qo'yiladi.", ai: "Xonaga sig'adigan variantni taklif qiladi." },
            { nom: 'Rang', gap: 'Mato rangi bir bosishda almashadi, narx yangilanadi.' },
            { nom: "Вечерний свет", gap: "Xona kunduzi va kechqurun qanday ko'rinishini solishtirish mumkin.", kim: "Mijoz tanlovini do'konga yuboradi." }],
          kiradi: ['Mebel va buyumlarning 3D modeli', "Xona o'lchami", 'Rang va mato almashtirish', "Kunduzgi va kechki yorug'lik", 'Narx hisobi', 'Saytga joylash'],
          ulanadi: ["onlayn do'kon", 'CRM'] },
        { id: 'tashqi', nom: 'Uy eksteryeri',
          muammo: "Fasad qurilib bo'lgach yoqmasa, uni qayta qilish qimmatga tushadi.",
          yechim: "Uy tashqi ko'rinishi qurilishdan oldin 3D da ko'riladi, material va rang tanlab olinadi.",
          qadamlar: [
            { nom: "Uy shakli", gap: "Uyning o'lchami, qavatlari va derazalari 3D shaklga keltiriladi." },
            { nom: 'Fasad', gap: "Devor, yog'och va romlar haqiqiy materialda ko'rsatiladi." },
            { nom: 'Boshqa variant', gap: "Shu uyning o'zi boshqa materialda ko'riladi, xarajat ham yonida turadi.", ai: 'Material miqdorini hisoblaydi.', kim: 'Uy egasi variantni tanlaydi.' },
            { nom: "Вечерний свет", gap: "Fasad chiroqlari joylashtiriladi, uy kunduzi va kechqurun solishtiriladi." }],
          kiradi: ['Uyning 3D modeli', 'Fasad variantlari', "Material va rang ro'yxati", 'Fasad yoritilishi', 'Material miqdori hisobi', 'Quruvchilar uchun chizmalar'],
          ulanadi: ['chizma dasturlari', 'smeta'] },
        { id: 'hovli', nom: 'Landshaft dizayni',
          muammo: "Ko'chat va yo'lak rejasiz qo'yilsa, daraxt o'sgach hovli torayib qoladi.",
          yechim: "Hovli rejasi, o'simliklar va yoritish oldindan ko'riladi: hozir ham, o'sgandan keyin ham.",
          qadamlar: [
            { nom: 'Hovli rejasi', gap: "Yo'lak, maysa, hovuz va terrassa yer o'lchamiga qarab joylashtiriladi." },
            { nom: "O'simliklar", gap: "Daraxt, buta va gullar iqlim, soya va sug'orishga qarab tanlanadi.", ai: "Joyga mos o'simliklarni taklif qiladi." },
            { nom: "O'sgandan keyin", gap: "Ko'chatlar o'sgach hovli qanday bo'lishi yonma-yon ko'rsatiladi.", kim: "Uy egasi rejani tasdiqlaydi." },
            { nom: 'Kechki yoritish', gap: "Yo'lak, daraxt va hovuz chiroqlari kechki ko'rinishda sinab ko'riladi." }],
          kiradi: ["Hovli rejasi, o'lchamlari bilan", "O'simliklar ro'yxati", "Yo'lak, terrassa va hovuz", "Sug'orish chizmasi", 'Hovli yoritilishi', 'Ish hajmi va xarajat'],
          ulanadi: ['xarita', 'smeta'] }] },

    /* ------------------------------------------------------------------ 6 */
    ai: { nom: 'AI mahsulotlar', qisqa: 'AI mahsulotlar', en: 'AI products', fon: 'tun', uy: 0,
      lead: "Kamera, sun'iy yo'ldosh va tibbiy suratdan ma'no chiqaradigan tizimlar.",
      manba: "Videolar: Intel IoT DevKit sample-videos (CC BY 4.0, kesilgan va kichraytirilgan) va Mixkit. Sun'iy yo'ldosh suratlari: Copernicus Sentinel-2. Yo'l va kanallar: OpenStreetMap. Shamol: NOAA GFS. Tibbiy surat: Wikimedia Commons.",
      sohalar: [['shahar', "Shahar xo'jaligi"], ['zavod', 'Zavod'], ['qurilish', "Строительство"], ['salomatlik', "Здравоохранение"]],
      yana: ['Zavod sifat nazorati', 'Qurilish nazorati', "Javondagi mahsulot sanog'i", 'Haydovchi nazorati', 'Shahar xizmatlari'],
      mahsulotlar: [
        { id: 'kamera', nom: 'Kamera nazorati',
          muammo: 'Kameralar yozib turadi, lekin ularni hech kim uzluksiz kuzatmaydi.',
          yechim: "AI ko'rgan narsasini tushunadi va muhim holatda darhol xabar beradi.",
          qadamlar: [
            { nom: "Ko'radi", gap: 'Ishchi, texnika va himoya kiyimi kadrda topiladi.', ai: 'Har bir odamni alohida kuzatadi.' },
            { nom: 'Shaxsni yashiradi', gap: "Yuz va kiyim o'rniga oddiy chizma ko'rinadi. Kimligi bilinmaydi.", ai: 'Harakatni taniydi, shaxsni emas.' },
            { nom: 'Joyni tushunadi', gap: 'Tekis suratdan masofa va hudud tiklanadi.', ai: 'Xavfli hududni ajratadi.' },
            { nom: 'Xabar beradi', gap: 'Qoida buzilsa, surat va vaqti bilan xabar boradi.', ai: 'Faqat muhim holatni yuboradi.', kim: "Smena boshlig'i ishni to'xtatadi." },
            { nom: 'Hisobot', gap: "Kun davomidagi holatlar soat va joy bo'yicha yig'iladi.", ai: "Takrorlanadigan xavfni ko'rsatadi." }],
          kiradi: ['Mavjud kameralarga ulanish', 'Himoya kiyimi va xavfli hudud', 'Odam va mashina sanash', 'Shaxsni yashirish rejimi', 'Telegram va SMS xabar', 'Arxivdan qidirish'],
          ulanadi: ['IP kameralar', 'videoregistrator', 'Telegram'] },
        { id: 'dala', nom: 'Dala kuzatuvi',
          muammo: "Katta maydonda qaysi dala suv yoki o'g'it so'rayotganini ko'z bilan bilib bo'lmaydi.",
          yechim: "Sun'iy yo'ldosh surati har dalaning holatini ko'rsatadi, agronomga topshiriq boradi.",
          qadamlar: [
            { nom: 'Surat', gap: "Sun'iy yo'ldosh surati olinadi va dala chegaralari belgilanadi.", ai: 'Bulutli suratni ajratib tashlaydi.' },
            { nom: 'Ekin holati', gap: "O'simlik zichligi rangda ko'rinadi.", ai: "5 dalada o'sish orqada qolganini topdi." },
            { nom: 'Suv', gap: "Quruq joy va sug'orish kanali bitta xaritada turadi.", ai: '4 gektar quruq joyni topdi.' },
            { nom: 'Ish rejasi', gap: "Ob-havo hisobga olinib, kunlik ish ro'yxati tuziladi.", ai: "Shamolli kunda dori sepishni ko'chiradi.", kim: 'Agronom topshiriqni tasdiqlaydi.' }],
          kiradi: ["Sun'iy yo'ldosh suratlari", 'Ekin holati xaritasi', "Sug'orish rejasi", 'Ob-havo va shamol', 'Agronom topshiriqlari', 'Hosil hisoboti'],
          ulanadi: ["sun'iy yo'ldosh", 'ob-havo xizmati', 'nasos va shlyuzlar', 'Telegram'] },
        { id: 'shifokor', nom: 'Shifokor yordamchisi',
          muammo: 'Suratlar navbatda turadi, shoshilinch bemor esa oddiy navbatda kutadi.',
          yechim: "AI suratni oldindan ko'rib, shubhali joyni belgilaydi. Tashxisni shifokor qo'yadi.",
          qadamlar: [
            { nom: 'Surat keldi', gap: 'Rentgen apparatidan surat tizimga tushadi.', ai: 'Surat sifatini tekshiradi.' },
            { nom: 'Belgiladi', gap: "Shubhali joylar surat ustida ko'rsatiladi.", ai: 'Ikki joyni belgiladi: 87% va 64%.' },
            { nom: 'Shifokor qarori', gap: 'Shifokor belgini qabul qiladi yoki rad etadi, xulosa yoziladi.', ai: 'Xulosa loyihasini tayyorlaydi.', kim: "Tashxisni shifokor qo'yadi." }],
          kiradi: ['Rentgen, KT va MRT suratlari', 'Shoshilinch holatni oldinga chiqarish', 'Xulosa shabloni', 'Bemor tarixi', 'Shifokorlar maslahati', 'Kirish huquqlari'],
          ulanadi: ['rentgen apparati', 'klinika tizimi', 'laboratoriya'] }] },

    /* ------------------------------------------------------------------ 7 */
    ulash: { nom: 'Tizimlar integratsiyasi', qisqa: "Интеграция", en: 'System integration', fon: 'oq', oqim: true, uy: 0,
      lead: "1C, bank, kassa, sayt va Telegram bir-biri bilan o'zi ma'lumot almashadi.",
      yana: ["Eski tizimdan ko'chirish", 'Soliq va onlayn kassa', 'Turniket va kamera', 'AI uchun ulanish (MCP)', 'Ochiq API'],
      mahsulotlar: [
        { id: 'onec', nom: "Связь с 1С",
          muammo: "Bitta savdo kassada, 1C da va omborda alohida kiritiladi. Kechqurun raqamlar to'g'ri kelmaydi.",
          yechim: "Savdo bir marta kiritiladi, qolgan dasturlar uni o'zi oladi.",
          qadamlar: [
            { nom: 'Kassa', gap: "Sotuvchi jurnal stolini urdi: 1 280 000 so'm. Boshqa hech narsa kiritilmaydi." },
            { nom: '1C', gap: "Savdo hujjati va tushum 1C da o'zi ochiladi.", ai: "Nomi boshqacha yozilgan mahsulotni ham moslaydi." },
            { nom: "Склад", gap: "Qoldiq kamayadi: 9 ta edi, 8 ta qoldi. Saytda ham shu son ko'rinadi." },
            { nom: 'Bank', gap: "Karta to'lovi bank ko'chirmasi bilan solishtiriladi." },
            { nom: 'Rahbar', gap: 'Kun yakuni Telegramga keladi.', ai: "Farq bo'lsa, sababini yozadi.", kim: "Rahbar faqat farqni ko'rib chiqadi." }],
          kiradi: ['Savdo va xarid hujjatlari', 'Qoldiq va narxlar', 'Kontragentlar', 'Kassa va bank', 'Xato va qayta yuborish jurnali', 'Hozirgi 1C bazangiz saqlanadi'],
          ulanadi: ['1C', 'kassa', 'sayt', 'bank', 'Telegram'] },
        { id: 'tolov', nom: "Банки и платежи",
          muammo: "To'lovlar ko'chirmadan qo'lda qidiriladi. Kimdan kelgani noma'lum pul qolib ketadi.",
          yechim: "Payme, Click va bank to'lovlari buyurtma bilan o'zi bog'lanadi.",
          qadamlar: [
            { nom: 'Havola', gap: "Mijozga to'lov havolasi yoki QR kod boradi." },
            { nom: "To'lov", gap: "Mijoz o'zi odatlangan usulda to'laydi.", kimT: "To'lov", kim: 'Payme, Click va bank kartasi.' },
            { nom: 'Solishtirish', gap: 'Har bir tushum buyurtma bilan juftlanadi, juftsizi alohida chiqadi.', ai: "2 300 000 so'mning egasini taxmin qildi.", kim: 'Buxgalter tasdiqlaydi.' },
            { nom: 'Qaytarish', gap: "Pul qaytarish so'rovi va cheki bitta joyda turadi.", kim: 'Rahbar ruxsati bilan qaytariladi.' }],
          kiradi: ["To'lov havolasi va QR kod", "Bank ko'chirmasini olish", 'Buyurtma bilan solishtirish', 'Qaytarish va bekor qilish', 'Onlayn kassa cheki', 'Kunlik hisobot'],
          ulanadi: ['Payme', 'Click', 'bank', '1C'] },
        { id: 'xabar', nom: "Telegram, SMS, qo'ng'iroq",
          muammo: "Mijoz holatni bilmay qo'ng'iroq qiladi, operator bir xil savolga javob beradi.",
          yechim: "Dasturdagi har bir o'zgarish mijozga kerakli kanalda o'zi boradi.",
          qadamlar: [
            { nom: 'Hodisa', gap: "Dasturda holat o'zgardi: buyurtma № 1482 jo'natildi." },
            { nom: 'Telegram', gap: 'Xabar avval Telegramga boradi: holat, xarita va tugmalar bilan.' },
            { nom: 'SMS', gap: "Telegrami yo'q mijozga shu xabar SMS bo'lib boradi." },
            { nom: "Qo'ng'iroq", gap: 'Muhim xabarni ovozli yordamchi telefonda aytadi.', ai: 'Javobni eshitib, dasturga yozadi.', kim: 'Murakkab savol operatorga ulanadi.' }],
          kiradi: ['Xabar shablonlari', 'Kanalni tanlash qoidasi', "Yuborilgan va o'qilgan xabarlar", "Ovozli qo'ng'iroq", 'Mijoz roziligi', 'Xarajat hisobi'],
          ulanadi: ['Telegram', 'SMS xizmati', 'telefoniya', 'CRM'] }] },

    /* ------------------------------------------------------------------ 8 */
    video: { nom: 'Video streaming', qisqa: 'Video streaming', en: 'Video streaming, AI', fon: 'tun', uy: 0,
      lead: "Kameralar, Zoom va jonli efirdan kelayotgan videoni AI shu zahoti tahlil qiladi.",
      manba: 'Videolar: Intel IoT DevKit sample-videos (CC BY 4.0, kesilgan va kichraytirilgan) va Mixkit.',
      yana: ['Haydovchi nazorati', 'Konveyerda saralash', 'Avtoturargoh', 'Odamlar oqimi'],
      mahsulotlar: [
        { id: 'tizim', nom: 'Jonli video tahlili',
          muammo: "Kameralar yozadi, lekin hech kim kun bo'yi qarab o'tirmaydi. Muhim daqiqa arxivda qolib ketadi.",
          yechim: "Kamera va video dasturlaringiz joyida qoladi. Biz ularga AI tahlilini ulab beramiz.",
          qadamlar: [
            { nom: "Do'kon kamerasi", gap: "Zaldagi xaridorlar sanaladi, qaysi javon oldida to'xtashi ko'rinadi. Sotuvchiga darrov xabar boradi.", ai: "Xaridor va uning harakatini ajratadi." },
            { nom: 'Sex kamerasi', gap: "Ishchi xavfli hududga kirsa, ekranda qizil bo'ladi. Smena boshlig'iga xabar shu zahoti boradi.", kim: "Ishni smena boshlig'i to'xtatadi." },
            { nom: 'Zoom darsi', gap: "Gapirilgan so'z matnga aylanadi. Davomat va konspekt dars tugashi bilan tayyor bo'ladi.", ai: "Muhim joylarini vaqti bilan belgilaydi." },
            { nom: 'Jonli savdo', gap: "Usta nimani ko'rsatsa, o'sha mahsulot kartasi chiqadi. Tomoshabin savollari bitta ro'yxatga yig'iladi.", ai: "Mahsulotni taniydi, savolni izohdan ajratadi." }],
          kiradi: ['Mavjud kameralarga ulanish', 'Zoom va Google Meet videosi', 'Odam va mashina sanash', 'Xavf haqida darrov xabar', 'Nutqni matnga aylantirish', 'Arxivdan qidirish'],
          ulanadi: ['IP kameralar (RTSP)', 'videoregistrator', 'Zoom', 'Google Meet', 'WebRTC', 'Telegram'] }] },

    /* ------------------------------------------------------------------ 9 */
    bank: { nom: 'Bank va fintech', qisqa: 'Bank va fintech', en: 'Banking, fintech', fon: 'oq', uy: 0,
      lead: "Kredit, to'lov va firibgarlikka qarshi tizimlar. Qarorni bank xodimi qabul qiladi.",
      yana: ['Skoring modeli', 'Elektron hamyon', "Bo'lib to'lash tizimi", "Pul o'tkazmalari", 'Valyuta va kassa'],
      mahsulotlar: [
        { id: 'kredit', nom: 'Kredit arizasi',
          muammo: "Ariza filialda to'ldiriladi, hujjatlar qo'lda tekshiriladi, mijoz javobni kutadi.",
          yechim: "Hujjatlar o'zi tekshiriladi, ball sababi bilan chiqadi, qarorni bank xodimi qabul qiladi.",
          qadamlar: [
            { nom: 'Ariza', gap: "Mijoz arizani telefonda yoki filialda to'ldiradi: summa, muddat, maqsad." },
            { nom: "Документы", gap: "Daromad, ish joyi va kredit tarixi bazalardan olinib, ariza bilan solishtiriladi.", ai: '5 hujjatdan 5 tasi mos keldi.' },
            { nom: 'Ball', gap: "Ball qaysi sabab bilan qancha o'zgargani ochiq ko'rinadi.", ai: '850 dan 742 ball.' },
            { nom: 'Xodim qarori', gap: "Xodim arizani, ballni va xavflarni bitta sahifada ko'radi.", kim: "Kredit xodimi ma'qulladi." },
            { nom: 'Jadval', gap: "To'lov jadvali tuziladi, shartnoma elektron imzolanadi." }],
          kiradi: ['Onlayn ariza', 'Hujjatlarni tekshirish', 'Skoring va sabablari', 'Qaror bosqichlari', "To'lov jadvali", 'Elektron shartnoma'],
          ulanadi: ['kredit byurosi', 'davlat bazalari', 'bank tizimi'] },
        { id: 'sondirish', nom: "Kreditni avtomatik so'ndirish",
          muammo: "Mijoz puli kartada bor, lekin to'lov kuni yechilmay qoladi. Xodim har birini qo'lda tekshiradi.",
          yechim: "Muddati kelgan kreditlar bo'yicha mablag' o'zi tekshiriladi va faqat qarz miqdori yechiladi.",
          qadamlar: [
            { nom: "Ro'yxat", gap: "Bugun muddati kelgan kreditlar bir joyga yig'iladi: 1 284 ta." },
            { nom: "Mablag'", gap: "Kartalardagi mablag' tekshiriladi.", kimT: 'Natija', kim: '1 180 tasida yetarli, 66 tasida qisman, 38 tasida kutilmoqda.' },
            { nom: 'Yechish', gap: 'Faqat qarz miqdori yechiladi, qolgan pul mijozda qoladi.' },
            { nom: 'Nazorat va hisobot', gap: "Har bir amal tarixi saqlanadi, hal bo'lmagani xodimga chiqadi.", kim: 'Bank xodimi qaror qiladi.' }],
          kiradi: ["To'lov kuni ro'yxati", 'Kartalarni tekshirish', 'Qisman yechish qoidasi', 'Qayta urinish tartibi', 'Amallar tarixi', 'Bank xodimi uchun hisobot'],
          ulanadi: ['bank tizimi', 'Uzcard', 'Humo'] },
        { id: 'qalqon', nom: 'Qalqon antifraud',
          muammo: 'Firibgar pulni bir necha daqiqada olib ketadi, bank buni ertasi kuni biladi.',
          yechim: "Har bir to'lov o'tayotgan paytda baholanadi, shubhalisi sababi bilan to'xtatiladi.",
          qadamlar: [
            { nom: "To'lov", gap: "Kechasi soat 02:14 da 14 800 000 so'mlik o'tkazma boshlandi." },
            { nom: 'Belgilar', gap: 'Qurilma, vaqt, summa va oluvchi odatdagi holat bilan solishtiriladi.', ai: "To'rtta shubhali belgi topdi." },
            { nom: 'Xavf bahosi', gap: "Belgilar yig'ilib, bitta bahoga aylanadi.", ai: '100 dan 94: yuqori xavf.' },
            { nom: "To'xtatildi", gap: 'Pul joyida qoladi. Sababi xodimga oddiy tilda yoziladi.', kim: "Bank xodimi ko'rib chiqadi." },
            { nom: 'Mijoz javobi', gap: "Mijozga savol boradi, u o'tkazmani o'zi qilmaganini aytadi.", kimT: 'Natija', kim: "O'tkazma bekor, karta vaqtincha yopildi." }],
          kiradi: ["To'lovni o'sha zahoti tekshirish", 'Qoidalar va AI model birga', 'Sababini tushuntirish', "Bog'langan hisoblarni topish", 'Xodim ish oynasi', "Mijozdan tasdiq so'rash"],
          ulanadi: ['bank tizimi', "to'lov tizimlari", 'mobil ilova', 'SMS'] }] },
    /* ------------------------------------------------------------------ 10 */
    himoya: { nom: 'Xavfsizlik va serverlar', qisqa: 'Xavfsizlik va serverlar', en: 'Security, DevOps', fon: 'oq', uy: 0,
      lead: "Tizimingizni tekshiramiz, topilgan kamchiliklarni yopamiz va keyin kuzatib boramiz.",
      yana: ['Server va bulut sozlash', "Filiallar tarmog'i", "Ma'lumotlar bazasini tezlashtirish", "Xodimlar uchun qo'llanma"],
      mahsulotlar: [
        { id: 'tizim', nom: "Проверка безопасности",
          muammo: "Eski parol, ochiq qolgan kirish yoki olinmagan nusxa bitta kunda ishni to'xtatadi.",
          yechim: "Hozirgi tizimingizni tekshiramiz va himoyasini sozlaymiz. Hammasini almashtirish shart emas.",
          qadamlar: [
            { nom: 'Tekshiramiz', gap: "Sayt, server, dastur va kirish huquqlarini ko'rib chiqamiz. Topilgani oddiy tilda yoziladi, shoshilinchi belgilanadi." },
            { nom: 'Yopamiz', gap: "Kamchiliklar shoshilinchidan boshlab birma-bir yopiladi. Hisobotda har biri belgilanadi.", kim: "Har bir o'zgarishni siz tasdiqlaysiz." },
            { nom: 'Kuzatib boramiz', gap: "Oldingi va keyingi holat yonma-yon turadi. G'alati kirish bo'lsa, telefoningizga xabar keladi.", ai: "Odatdagidan boshqacha kirishni ajratadi." }],
          kiradi: ['Sayt va ilova tekshiruvi', 'Kirish huquqlarini tartiblash', 'Ikki bosqichli kirish', 'Zaxira nusxa va tiklash sinovi', 'Server yangilanishlari', "Постоянный контроль"],
          ulanadi: ['sayt', 'mobil ilova', '1C', 'bulut', "o'z serveringiz", 'Telegram'] }] },
    /* ------------------------------------------------------------------ 11 */
    tahlil: { nom: "Ma'lumotlar tahlili", qisqa: "Ma'lumotlar tahlili", en: 'Data analytics, BI', fon: 'tun', uy: 0,
      lead: "Excel, 1C va kassadagi raqamlaringizni bitta sahifaga yig'amiz. Savolingizga aniq javob chiqadi.",
      yana: ['Savdo bashorati', 'Reklama samarasi', 'Mijozlar tahlili', "Хранилище данных"],
      mahsulotlar: [
        { id: 'tizim', nom: 'Bitta savol, bitta javob',
          muammo: "Raqamlar Excel, 1C va cheklarda tarqalib yotadi. Foyda nega kamayganini hech kim aniq aytolmaydi.",
          yechim: "Sizda bor raqamlarni ulaymiz va tartibga solamiz. Savolingizga bitta sahifa javob beradi.",
          qadamlar: [
            { nom: 'Tarqoq raqamlar', gap: "Savdo bitta faylda, yetkazish boshqasida, kassa daftarda. Bir xil savolga har kim har xil raqam aytadi." },
            { nom: 'Bitta javob', gap: "Hamma manba bir joyga ulanadi. Sahifada savol, javob va bitta grafik turadi.", ai: "Farqni qaysi xarajat bergani ko'rsatiladi." },
            { nom: 'Keyingi qadam', gap: "Telefondan oddiy so'z bilan so'raysiz. Javob o'sha raqamlardan, hisobi bilan keladi.", kim: 'Qarorni rahbar qabul qiladi.' }],
          kiradi: ['Excel, 1C va kassani ulash', 'Xato va takrorlarni tozalash', 'Savdo, xarajat va foyda', "Savolga yozma javob", 'Telegramga haftalik xulosa', "Kim nimani ko'rishi"],
          ulanadi: ['Excel', '1C', 'kassa', 'CRM', 'ombor', 'Power BI'] }] }
  };
})();
