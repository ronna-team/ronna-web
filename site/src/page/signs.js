/* The signs of the services. The two looks are drawn by two separate files, so work on one can never change the other (owner, 2026-12-26):
   signs-dark.js (the first drawing, left alone) and signs-light.js. Only the look in use is loaded; the other one comes when the visitor changes the look.
   window.RonnaTimsol(pin, ids, names, place) -> { p(value), kor(on), tanla(i, n), band() } */
import still from './signs-still.js';
const LOAD = { dark: () => import('./signs-dark.js'), light: () => import('./signs-light.js') }, READY = {};
const look = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
const get = async k => READY[k] || (READY[k] = (await LOAD[k]()).default);

let card = null; const noCard = () => { if (card === null) { const g = document.createElement('canvas').getContext('webgl2'); card = !!g; g?.getExtension('WEBGL_lose_context')?.loseContext(); } return !card; };

function signs(pin, ids, names, place) {
  const made = {}; let pick = null, now = null, p = 0, on = false;
  const seen = () => { const r = pin.getBoundingClientRect(); return r.top < innerHeight - 1 && r.bottom > 1; };
  // the first signs are cut little by little while the stage is still below the screen; switched on at once, they would hold the page
  function run(k) { const m = made[k]; clearTimeout(m.wait); if (!on || m.ran || k === 'light' || seen() || performance.now() - m.born > 4500) { if (on) m.ran = true; m.api.kor(on); } else m.wait = setTimeout(() => { if (now === k) run(k); }, 100); }
  const pictures = k => { const s = still(k, READY[k].SH, pin, ids, names, place); return { api: s.api, canvas: s.el, born: performance.now() }; };
  // no graphics card: ready pictures stand in. The card can also be taken away later; if it is not given back soon, the pictures come then
  function make(k) {
    if (noCard()) return pictures(k);
    let api; try { api = READY[k](pin, ids, names, place); } catch (e) { pin.querySelector('canvas.tm-cv')?.remove(); return pictures(k); }
    const canvas = pin.querySelector('canvas.tm-cv'); let t = 0;   // a new canvas always goes in first
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); clearTimeout(t); t = setTimeout(() => { api.kor(false); canvas.remove(); made[k] = pictures(k); if (now === k) { now = null; show(k); } }, 1500); });
    canvas.addEventListener('webglcontextrestored', () => clearTimeout(t));
    return { api, canvas, born: performance.now() };
  }
  function show(k) {
    if (!READY[k]) { get(k).then(() => { if (look() === k) show(k); }); return; }
    if (now === k) return;
    if (now) { made[now].api.kor(false); made[now].canvas.style.display = 'none'; }
    if (!made[k]) made[k] = make(k);
    now = k; const { api, canvas } = made[k]; canvas.style.display = ''; api.p(p);
    if (pick) api.tanla(...pick); run(k);
  }
  show(look()); new MutationObserver(() => show(look())).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return { band: () => !!now && made[now].api.band(), p: v => { p = v; if (pick && pick[0] !== Math.round(v)) pick = null; if (now) made[now].api.p(v); }, kor: v => { on = v; if (now) run(now); }, tanla: (i, n) => { pick = [i, n]; if (now) made[now].api.tanla(i, n); } };
}
get(look()).then(() => { window.RonnaTimsol = signs; dispatchEvent(new Event('ronna:timsol')); });
