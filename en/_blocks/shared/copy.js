/* The one text for the opening of every Ronna design (owner, 22 Dec: all designs carry the same words; only look and effects differ).
   Change it here and every design changes. Everything below the opening already comes from ../body and ../catalog.
   window.RonnaCopy.hero = 4 scenes in order. A design with more moments repeats none: extra moments stay without text. */
window.RonnaCopy = {
  title: "Ronna: software development IT company",
  slogan: "IT solutions for business.",
  description: "Ronna: we develop and support mobile apps, web platforms, ERP and CRM systems, integrations and artificial intelligence solutions.",
  nav: [["Services", "#xizmatlar"], ["Company", "company/"], ["Contact", "contact/"]],   // the menu until pages/home.js writes its own, the same one
  cta: { main: ["Start a project", "#aloqa"], second: ["Services", "#xizmatlar"] },
  hero: [
    { h: "IT solutions for business.", s: "Ronna designs, develops and supports software products." },
    { h: "We study your business.", s: "We analyze processes and losses and prepare a technical specification." },
    { h: "We build the solution.", s: "Mobile apps, web platforms, ERP and CRM, integrations and artificial intelligence." },
    { h: "We launch.", s: "We test the system, train your staff and keep monitoring it.", cta: true }
  ]
};
