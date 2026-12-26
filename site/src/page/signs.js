/* The signs of the services. The two looks are drawn by two separate files, so work on one can never change the other (owner, 2026-12-26):
   signs-dark.js (the first drawing, left alone) and signs-light.js. Only the look in use is loaded; the other one comes when the visitor changes the look.
   window.RonnaTimsol(pin, ids, names, place) -> { p(value), kor(on), tanla(i, n), band() } */
const LOAD = { dark: () => import('./signs-dark.js'), light: () => import('./signs-light.js') }, READY = {};
const look = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
const get = async k => READY[k] || (READY[k] = (await LOAD[k]()).default);

function signs(pin, ids, names, place) {
  const made = {}; let pick = null, now = null, p = 0, on = false;
  function show(k) {
    if (!READY[k]) { get(k).then(() => { if (look() === k) show(k); }); return; }
    if (now === k) return;
    if (now) { made[now].api.kor(false); made[now].canvas.style.display = 'none'; }
    if (!made[k]) { const api = READY[k](pin, ids, names, place); made[k] = { api, canvas: pin.querySelector('canvas.tm-cv') }; }   // a new canvas always goes in first
    now = k; const { api, canvas } = made[k]; canvas.style.display = ''; api.p(p);
    if (pick) api.tanla(...pick); api.kor(on);
  }
  show(look()); new MutationObserver(() => show(look())).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return { band: () => !!now && made[now].api.band(), p: v => { p = v; if (pick && pick[0] !== Math.round(v)) pick = null; if (now) made[now].api.p(v); }, kor: v => { on = v; if (now) made[now].api.kor(v); }, tanla: (i, n) => { pick = [i, n]; if (now) made[now].api.tanla(i, n); } };
}
get(look()).then(() => { window.RonnaTimsol = signs; dispatchEvent(new Event('ronna:timsol')); });
