/* The one text for the opening of every Ronna design (owner, 22 Dec: all designs carry the same words; only look and effects differ).
   Change it here and every design changes. Everything below the opening already comes from ../body and ../catalog.
   window.RonnaCopy.hero = 4 scenes in order. A design with more moments repeats none: extra moments stay without text. */
/* menu items beyond the landing page open their own page (../../batafsil/), so the landing stays simple: opening, services, products, form */
window.RonnaPage = (function () { var b = new URL('../../batafsil/', (document.currentScript || {}).src || location.href).href; return function (id) { return b + '?b=' + id; }; })();
window.RonnaCopy = {
  title: "Ronna: ИТ‑компания, разработчик программного обеспечения",
  slogan: "ИТ‑решения для бизнеса.",
  description: "Ronna: разрабатываем и поддерживаем мобильные приложения, веб-платформы, системы ERP и CRM, интеграции и решения с искусственным интеллектом.",
  nav: [["Услуги", "#xizmatlar"], ["Продукты", RonnaPage("portfolio")], ["Решения", RonnaPage("yechim")], ["Процесс", RonnaPage("jarayon")], ["Вопросы", RonnaPage("savollar")]],
  cta: { main: ["Начать проект", "#aloqa"], second: ["Услуги", "#xizmatlar"] },
  hero: [
    { h: "ИТ‑решения для бизнеса.", s: "Ronna проектирует, разрабатывает и поддерживает программные продукты." },
    { h: "Изучаем ваш бизнес.", s: "Анализируем процессы и потери, готовим техническое задание." },
    { h: "Создаём решение.", s: "Мобильные приложения, веб-платформы, ERP и CRM, интеграции и искусственный интеллект." },
    { h: "Запускаем.", s: "Тестируем, обучаем ваших сотрудников и сопровождаем систему.", cta: true }
  ]
};

/* the inner page keeps the visitor's theme and knows which design to return to */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="/batafsil/?b="]'); if (!a) return;
  var u = new URL(a.href), me = new URLSearchParams(location.search);
  u.searchParams.set('theme', document.documentElement.getAttribute('data-theme') || 'dark');
  u.searchParams.set('dan', location.pathname.indexOf('/batafsil/') >= 0 ? (me.get('dan') || '') : location.pathname); a.href = u.href;
}, true);
