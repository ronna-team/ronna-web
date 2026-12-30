/* The one text for the opening of every Ronna design (owner, 22 Dec: all designs carry the same words; only look and effects differ).
   Change it here and every design changes. Everything below the opening already comes from ../body and ../catalog.
   window.RonnaCopy.hero = 4 scenes in order. A design with more moments repeats none: extra moments stay without text. */
window.RonnaCopy = {
  title: "Ronna: dasturiy ta'minot ishlab chiquvchi IT kompaniya",
  slogan: "Biznes uchun IT yechimlar.",
  description: "Ronna: mobil ilovalar, web-platformalar, ERP va CRM tizimlari, integratsiyalar va sun'iy intellekt yechimlarini ishlab chiqamiz va qo'llab-quvvatlaymiz.",
  nav: [["Xizmatlar", "#xizmatlar"], ["Kompaniya", "company/"], ["Aloqa", "contact/"]],   // the menu until pages/home.js writes its own, the same one
  cta: { main: ["Loyihani boshlash", "#aloqa"], second: ["Xizmatlar", "#xizmatlar"] },
  hero: [
    { h: "Biznes uchun IT yechimlar.", s: "Ronna dasturiy mahsulotlarni loyihalaydi, ishlab chiqadi va qo'llab-quvvatlaydi." },
    { h: "Biznesingizni o'rganamiz.", s: "Jarayonlar va yo'qotishlarni tahlil qilib, texnik topshiriq tayyorlaymiz." },
    { h: "Yechimni yaratamiz.", s: "Mobil ilova, web-platforma, ERP va CRM, integratsiyalar va sun'iy intellekt." },
    { h: "Ishga tushiramiz.", s: "Sinovdan o'tkazamiz, xodimlaringizni o'qitamiz va tizimni kuzatib boramiz.", cta: true }
  ]
};
