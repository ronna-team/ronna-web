/* The one text for the opening of every Ronna design (owner, 22 Dec: all designs carry the same words; only look and effects differ).
   Change it here and every design changes. Everything below the opening already comes from ../body and ../catalog.
   window.RonnaCopy.hero = 4 scenes in order. A design with more moments repeats none: extra moments stay without text. */
/* menu items beyond the landing page open their own page (../../batafsil/), so the landing stays simple: opening, services, products, form */
window.RonnaPage = (function () { var b = new URL('../../batafsil/', (document.currentScript || {}).src || location.href).href; return function (id) { return b + '?b=' + id; }; })();
window.RonnaCopy = {
  title: "Ronna: software development IT company",
  slogan: "IT solutions for business.",
  description: "Ronna: we develop and support mobile apps, web platforms, ERP and CRM systems, integrations and artificial intelligence solutions.",
  nav: [["Services", "#xizmatlar"], ["Products", RonnaPage("portfolio")], ["Solutions", RonnaPage("yechim")], ["Process", RonnaPage("jarayon")], ["Questions", RonnaPage("savollar")]],
  cta: { main: ["Start a project", "#aloqa"], second: ["Services", "#xizmatlar"] },
  hero: [
    { h: "IT solutions for business.", s: "Ronna designs, develops and supports software products." },
    { h: "We study your business.", s: "We analyze processes and losses and prepare a technical specification." },
    { h: "We build the solution.", s: "Mobile apps, web platforms, ERP and CRM, integrations and artificial intelligence." },
    { h: "We launch.", s: "We test the system, train your staff and keep monitoring it.", cta: true }
  ]
};

/* the inner page keeps the visitor's theme and knows which design to return to */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="/batafsil/?b="]'); if (!a) return;
  var u = new URL(a.href), me = new URLSearchParams(location.search);
  u.searchParams.set('theme', document.documentElement.getAttribute('data-theme') || 'dark');
  u.searchParams.set('dan', location.pathname.indexOf('/batafsil/') >= 0 ? (me.get('dan') || '') : location.pathname); a.href = u.href;
}, true);
