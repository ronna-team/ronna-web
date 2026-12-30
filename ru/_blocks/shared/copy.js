/* The one text for the opening of every Ronna design (owner, 22 Dec: all designs carry the same words; only look and effects differ).
   Change it here and every design changes. Everything below the opening already comes from ../body and ../catalog.
   window.RonnaCopy.hero = 4 scenes in order. A design with more moments repeats none: extra moments stay without text. */
window.RonnaCopy = {
  title: "Ronna: ИТ‑компания, разработчик программного обеспечения",
  slogan: "ИТ‑решения для бизнеса.",
  description: "Ronna: разрабатываем и поддерживаем мобильные приложения, веб-платформы, системы ERP и CRM, интеграции и решения с искусственным интеллектом.",
  nav: [["Услуги", "#xizmatlar"], ["Компания", "company/"], ["Контакты", "contact/"]],   // the menu until pages/home.js writes its own, the same one
  cta: { main: ["Начать проект", "#aloqa"], second: ["Услуги", "#xizmatlar"] },
  hero: [
    { h: "ИТ‑решения для бизнеса.", s: "Ronna проектирует, разрабатывает и поддерживает программные продукты." },
    { h: "Изучаем ваш бизнес.", s: "Анализируем процессы и потери, готовим техническое задание." },
    { h: "Создаём решение.", s: "Мобильные приложения, веб-платформы, ERP и CRM, интеграции и искусственный интеллект." },
    { h: "Запускаем.", s: "Тестируем, обучаем ваших сотрудников и сопровождаем систему.", cta: true }
  ]
};
