/* Ronna block: pages/services (owner's yes, 2026-12-24): thirteen services (digital marketing added 2026-12-25, IT specialists 2026-12-27): our main work (web, mobile, ERP and CRM; HRM was removed 2026-12-25) comes first under its own name. The only source for the new home and for /services/<slug>/.
   ich: [name, one plain sentence, view]; view = ['tur', drawing, product, step?] (../tur) or ['ek', scene] (../ekran). Load after service-types/texts.js and service-types/home-scene.js, before xona/block.js. */
(function () {
  'use strict';
  var T = window.RonnaTur || { fayl: {}, matn: {} }, Y = window.RonnaYangi = {};   // on the home the living screens are not loaded
  Y.yon = ["Консультация", "Создать", "Сделать умнее", "Надёжная работа", "Привлечь клиентов", "Усиление команды"];
  Y.X = [
    { id: 'veb', slug: 'web', y: 1, nom: "Веб и мобайл", gap: "Сайты, онлайн-магазины, приложения для iPhone и Android и другое.", uy: ['veb', 0], tel: ['mobil', 1], ich: [
      ["MVP для стартапа", "Чтобы проверить идею, начинаем с самой нужной части.", ['ek', 'h-startap']],
      ["Онлайн-магазин", "Выбор, оплата и доставка в одном месте.", ['ek', 'veb']],
      ["Мобильное приложение", "Для iPhone и Android, самое нужное действие на первом экране.", ['ek', 'mobil']],
      ["Доставка", "Клиент и курьер видят один заказ на карте.", ['ek', 'n-kuryer']],
      ["Маркетплейс", "Много продавцов на одной площадке, у каждого свой кабинет.", ['ek', 'n-market']],
      ["Бронирование", "Клиент сам выбирает свободное место и время.", ['ek', 'n-bron']],
      ["Сайт компании", "Кто вы, что делаете и как с вами связаться, в одном месте.", ['ek', 'veb']],
      ["SaaS-платформа", "Вашей программой по подписке пользуются многие компании.", ['ek', 'n-yuk']],
      ["Программа для ПК", "Для Windows, macOS и Linux, работает и без интернета.", ['ek', 'tizim']],
      ["Игры", "Игры и игровые приложения для телефона, браузера и компьютера.", ['ek', 'mobil']]] },
    { id: 'erp', y: 1, nom: "ERP и CRM", gap: "Клиенты, продажи, склад и финансы в одной системе.", uy: ['erp', 1], af: 'crm', ich: [
      ["CRM", "Видно, на каком этапе каждый клиент и каждая сделка.", ['ek', 'n-crm']],
      ["ERP", "Продажи, закупки, склад и финансы работают в одной базе.", ['ek', 'tizim']],
      ["Склад", "Видно, какая коробка на какой полке, и самый короткий путь к ней.", ['ek', 'n-ombor']],
      ["Образование", "Заявки, группы, оплата и живые уроки в одном месте.", ['ek', 'h-oquv']],
      ["Электронные документы", "Согласование и подписание проходят без бумаги.", ['ek', 'n-edo']],
      ["HRM", "Сотрудники, посещаемость, отпуска и зарплата в одной системе.", ['ek', 'x-kadr']],
      ["Финансы и бухгалтерия", "Приход, расход, долги и бюджет точны каждый день.", ['ek', 'x-hisob']],
      ["Логистика", "Груз, машина и водитель под наблюдением от начала до конца пути.", ['ek', 'n-kuryer']],
      ["Проекты и задачи", "Всем видно, кто, что и когда завершает.", ['ek', 'n-reja']],
      ["Рабочие процессы", "Заявка и документ сами по очереди идут к нужному человеку.", ['ek', 'n-jarayon']]] },
    { id: 'uiux', y: 1, nom: "UI/UX-дизайн", gap: "Экраны сайта и приложения становятся понятными, человек не путается.", uy: ['uiux', 0], ich: [
      ["Мобильный дизайн", "Самое нужное действие там, куда достаёт палец.", ['ek', 'mobil']],
      ["Веб-дизайн", "Экраны становятся понятными, человек не путается.", ['ek', 'dizayn']],
      ["Наблюдение", "Видно, где человек остановился и что ищет.", ['ek', 'n-sinov']],
      ["Редизайн", "Лишние поля уходят, задача решается на одном экране.", ['tur', 'uiux', 0]],
      ["Дизайн-система", "Все страницы в одном стиле, новые собираются быстрее.", ['ek', 'n-uslub']],
      ["Брендинг", "Сайт, приложение и экраны приходят к одному стилю.", ['ek', 'h-dizayn']],
      ["3D", "Товар, знак и сцена видны в объёме и вращаются со всех сторон.", ['ek', 'dizayn']],
      ["Анимация", "Движение ведёт взгляд к нужному месту и объясняет работу.", ['ek', 'n-uslub']]] },
    { id: 'marketing', y: 4, nom: "Цифровой маркетинг", gap: "SMM, SEO и реклама: клиент находит вас в интернете и выбирает.", uy: ['tahlil', 0], ich: [
      ["Instagram", "Страница, посты, reels и stories в одном стиле.", ['ek', 'n-mkt'], 'SMM'],
      ["Facebook", "Постоянное общение через страницу, группу и объявления.", ['ek', 'n-mkt']],
      ["YouTube", "Готовим канал, длинные видео и shorts от идеи до выпуска.", ['ek', 'n-mkt']],
      ["Telegram", "Прямая связь с клиентом через канал, группу и бота.", ['ek', 'n-mkt']],
      ["TikTok", "С короткими живыми видео вы выходите к новым людям.", ['ek', 'n-mkt']],
      ["SEO", "Настраиваем ваш сайт под поиск Google и Яндекс.", ['ek', 'n-mkt'], "SEO и реклама"],
      ["Место на картах", "Адрес, часы работы и отзывы на картах Google и Яндекс указаны верно.", ['ek', 'n-xarita']],
      ["Таргетинг", "Объявление видят именно те люди, которые вам подходят.", ['ek', 'n-mkt']],
      ["Поисковая реклама", "Ваше объявление появляется, когда клиент ищет вашу услугу.", ['ek', 'n-mkt']],
      ["Маркетинговая стратегия", "Заранее ясно, к кому, где и с чем выходить.", ['ek', 'n-mkt'], "Стратегия и контент"],
      ["Контент и видео", "Тексты, фото, дизайн и видео готовит одна команда.", ['ek', 'h-dizayn']],
      ["Дубляж и перевод", "Видео и тексты естественно звучат и на другом языке.", ['ek', 'n-mkt']],
      ["Email и SMS", "Нужное предложение приходит клиенту вовремя.", ['ek', 'n-mkt'], "Постоянная связь"],
      ["Автоматизация", "Следующее сообщение уходит само, по действию клиента.", ['ek', 'n-mkt']]] },
    { id: 'uy', slug: 'home-design', y: 1, nom: "Дизайн дома", gap: "Комната, дом и двор видны в 3D до начала стройки.", uy: ['uiux', 2], af: 'uy', ich: [
      ["Интерьер", "Комната, мебель и цвета видны до ремонта.", ['tur', 'uiux', 2]],
      ["Экстерьер", "Внешний вид дома и материалы.", ['tur', 'uiux', 3]],
      ["Ландшафт", "План двора, сада и дорожек.", ['tur', 'uiux', 4]],
      ["Вечерний свет", "Заранее знаете, как дом выглядит вечером с подсветкой.", ['tur', 'uiux', 3, 4]]] },
    { id: 'integratsiya', slug: 'integration', y: 1, nom: "Интеграция", gap: "Ваши программы остаются, данные между ними передаются сами.", uy: ['ulash', 0], ich: [
      ["Связь с 1С", "Продажи, остатки и счета-фактуры не вводятся дважды.", ['ek', 'h-ulash']],
      ["Банки и платежи", "Банковские выписки и счета сверяются автоматически.", ['ek', 'n-tolov']],
      ["Telegram, SMS и звонки", "Нужное сообщение приходит клиенту вовремя.", ['tur', 'ulash', 2]],
      ["API", "Сайт, касса и склад общаются через один общий канал.", ['ek', 'backend']]] },
    { id: 'ai', y: 2, nom: "Искусственный интеллект", gap: "Повторяющуюся работу делает ИИ, решение остаётся за вами.", uy: ['video', 0], ich: [
      ["ИИ для всей компании", "Передаём ИИ повторяющуюся работу отделов. Систему создаём на заказ, под вашу компанию.", ['ek', 'x-agent'], "ИИ на заказ"],
      ["ИИ для продаж", "Создаём под ваши продажи систему, которая отвечает клиентам и оформляет заказы.", ['ek', 'x-chat']],
      ["ИИ для звонков", "Создаём на заказ систему, которая отвечает на звонки, а сложный вопрос передаёт сотруднику.", ['ek', 'x-operator']],
      ["ИИ для бухгалтерии", "Создаём под ваш учёт систему, которая сверяет документы и платежи и показывает ошибки.", ['ek', 'x-hisob']],
      ["ИИ для отдела кадров", "Создаём под ваши требования систему, которая помогает подбирать кандидатов и обучать новых сотрудников.", ['ek', 'x-kadr']],
      ["Процесс от начала до конца", "ИИ ведёт повторяющуюся работу любого отдела от начала до конца. Человек только подтверждает.", ['ek', 'h-avto'], "Автоматизация с ИИ"],
      ["Подключение к программам", "Сам работает с 1С, CRM, банком и Telegram.", ['ek', 'x-ulan']],
      ["Анализ видеопотока", "Сам распознаёт и анализирует людей, машины, предметы и движение в живом видео.", ['navbat', ['koz', 'yolkam'], ['koz', 'chorraha'], ['ek', 'x-yol']], "Видеосистемы с ИИ"],
      ["Центр видеонаблюдения", "Следит за множеством камер на одном экране, сам находит опасность.", ['devor', 'turargoh', 'ofis', 'oqim', 'meva']],
      ["Завод, магазин, транспорт", "Видит рабочего в опасной зоне, покупателя у полки и пассажира в салоне.", ['devor', 'ishchi', 'dokon', 'avtobus']],
      ["Медицина", "Помощник врача и пациента от регистратуры до диагноза.", ['ek', 'x-rentgen'], "Другие отрасли"],
      ["Сельское хозяйство", "Помогает фермеру от посева и полива до скота и урожая.", ['ek', 'x-dala']],
      ["База знаний компании", "Сотрудник задаёт вопрос, ИИ находит ответ в документах компании.", ['ek', 'h-tahlil'], "Документы, речь и прогноз"],
      ["Чтение документов", "Считывает данные с фото и PDF и вносит в систему.", ['ek', 'n-edo']],
      ["Анализ речи", "Выделяет главное из записей звонков и совещаний.", ['ek', 'x-operator']],
      ["Прогноз", "По прошлым данным заранее прогнозирует спрос и риски.", ['ek', 'malumot']],
      ["Создание фото и видео", "ИИ готовит изображения, видео и звук для рекламы и товаров.", ['ek', 'h-dizayn'], "Создание и размещение"],
      ["ИИ на вашем сервере", "Модель ИИ работает на вашем внутреннем сервере, данные не выходят наружу.", ['ek', 'h-server']]],
      bosh: [[7, ['koz', 'yolkam']], [0], [1], [2], [5], [8]] },
    { id: 'data', y: 2, nom: "Данные и аналитика", gap: "Разрозненные цифры превращаются в один точный ответ.", uy: ['tahlil', 0], ich: [
      ["Data analytics и BI", "Продажи, расходы и прибыль для руководителя на одной странице.", ['ek', 'malumot']],
      ["Хранилище данных (DWH)", "Данные из всех систем и файлов очищаются и собираются в одном хранилище.", ['ek', 'n-dwh']],
      ["Data engineering", "Данные сами идут от источника до хранилища, ошибка видна сразу.", ['ek', 'h-ulash']],
      ["Data science", "Отток клиентов, спрос, цена и риск рассчитываются с помощью моделей.", ['ek', 'h-tahlil']],
      ["Data governance", "У каждого показателя есть владелец, определение и права доступа.", ['ek', 'xavfsizlik']],
      ["Вопрос и ответ", "Задаёте простой вопрос, получаете ответ в цифрах.", ['ek', 'h-tahlil']],
      ["Карта филиалов", "Сразу видно, какой город впереди, а какой отстаёт.", ['ek', 'n-xarita']],
      ["Анализ рекламы", "Видно, какая реклама привела клиента.", ['ek', 'n-mkt']],
      ["Большие данные", "Даже огромные объёмы записей быстро собираются, очищаются и считаются.", ['ek', 'n-dwh']],
      ["Отчёты онлайн", "Цифры на экране такие же, как в жизни прямо сейчас.", ['ek', 'malumot']],
      ["Прогноз", "Продажи, спрос и расходы следующего месяца прогнозируются заранее.", ['ek', 'h-tahlil']]] },
    { id: 'himoya', slug: 'security', y: 3, nom: "Кибербезопасность", gap: "Находим и закрываем слабое место раньше посторонних.", uy: ['himoya', 0], ich: [
      ["Защита от атак", "Ложные запросы блокируются, настоящий клиент продолжает работу.", ['ek', 'x-hujum']],
      ["Антифрод", "Подозрительный платёж приостанавливается, у клиента запрашивают подтверждение.", ['ek', 'h-qalqon']],
      ["Контроль доступа", "Посторонний не войдёт, каждый видит только свою работу.", ['ek', 'xavfsizlik']],
      ["Проверка безопасности", "Слабые места видны на карте и закрываются по одному.", ['ek', 'n-kodx']],
      ["Управление рисками", "Понятно, какой риск закрывать первым.", ['ek', 'xavfsizlik']],
      ["Соответствие нормам", "Проверяем систему по закону и отраслевым нормам и дорабатываем.", ['ek', 'h-audit']],
      ["Постоянный контроль", "Подозрительные действия отслеживаются круглосуточно, ответственный получает сигнал.", ['ek', 'infra']]] },
    { id: 'devops', y: 3, nom: 'DevOps', gap: "Обновления выходят по порядку, серверы под наблюдением.", uy: ['devops', 0], ich: [
      ["Серверы", "Неисправный сервер заменяется, сайт продолжает работать.", ['ek', 'h-server']],
      ["CI/CD", "Новая версия проходит тесты и сначала открывается части клиентов.", ['ek', 'n-reliz']],
      ["Нагрузка", "Клиентов больше, и серверов автоматически становится больше.", ['ek', 'n-yuk']],
      ["Мониторинг", "Сбой виден раньше, чем его заметит клиент.", ['ek', 'infra']],
      ["Сеть", "Связь между филиалами защищена.", ['ek', 'n-tarmoq']],
      ["Docker и Kubernetes", "Программа одинаково запускается на любом сервере.", ['ek', 'n-yuk']],
      ["Управление базами", "База данных работает быстро, её копия всегда готова.", ['ek', 'n-baza']],
      ["Перенос систем", "Система по плану переходит на новый сервер или в облако.", ['ek', 'n-eski']]] },
    { id: 'yordam', slug: 'support', y: 3, nom: "Поддержка", gap: "Остаёмся рядом и после запуска системы.", uy: ['yordam', 0], ich: [
      ["Обновление систем", "Программа обновляется, данные остаются на месте.", ['ek', 'n-eski']],
      ["Ускорение", "Находим медленный запрос и ускоряем его.", ['ek', 'n-baza']],
      ["Тестирование", "Находим и исправляем ошибку раньше клиента.", ['ek', 'sifat']],
      ["Техподдержка", "Вы пишете вопрос, мы находим и решаем проблему.", ['tur', 'yordam', 0, 3]]] },
    { id: 'mutaxassis', slug: 'specialists', y: 5, nom: "ИТ‑специалисты", gap: "Дадим вашей команде нужного специалиста или готовую команду.", uy: ['konsalt', 0], ich: [
      ["Один специалист", "Нужный специалист входит в вашу команду и работает по вашему плану.", ['ek', 'x-kadr']],
      ["Выделенная команда", "Разработчики, тестировщик, дизайнер и руководитель работают только над вашим проектом.", ['ek', 'tizim']],
      ["Проект под ключ", "Вы ставите задачу, мы делаем всё: от анализа до запуска.", ['ek', 'n-reja']],
      ["Технический руководитель", "Опытный руководитель отвечает за архитектуру, качество и работу команды.", ['ek', 'h-audit']]] },
    { id: 'konsalting', slug: 'consulting', y: 0, nom: "ИТ‑консалтинг", gap: "Изучаем вашу работу и точно показываем, с чего начать.", uy: ['konsalt', 0], ich: [
      ["Аудит систем", "Находим лишние шаги, и процесс становится короче.", ['ek', 'h-audit']],
      ["План цифровизации", "Самое полезное идёт первым, остальное потом.", ['ek', 'n-reja']],
      ["Бизнес-анализ", "Видно, на каком этапе работа останавливается.", ['ek', 'n-jarayon']],
      ["Карта компании", "Видно, что делается вручную, а что уже в системе.", ['tur', 'konsalt', 0, 1]]] }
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
