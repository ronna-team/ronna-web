/* The signs as ready pictures, for a computer whose graphics card is off or busy (a remote screen, an old driver): there the dust cannot be drawn and the place would stay empty.
   Same calls as signs-dark.js and signs-light.js. The pictures: public/_blocks/signs/<look>/<sign>.webp, without the name, so one set serves the three languages; they are asked for only here. */
const HERE = import.meta.url, BASE = new URL('../_blocks/signs/', HERE).href.replace(/\/(ru|en)\/_blocks\//, '/_blocks/');
const VIEW = 2 * 9 * Math.tan(Math.PI / 12);   // the height the camera of the dust sees
export default function still(look, SH, pin, ids, names, place) {
  const box = document.createElement('div'); box.className = 'tm-cv tm-still'; box.setAttribute('aria-hidden', 'true'); pin.insertBefore(box, pin.firstChild);
  const kind = ids.map(() => 0); let p = 0, on = false, shown = '', card = null;
  const say = t => window.RonnaLang?.say ? RonnaLang.say(t) : t;
  function lay() {
    const W = pin.clientWidth, H = pin.clientHeight, w = VIEW * W / H, [x, y, k] = place ? place(w, VIEW) : W < 901 ? [0, -VIEW * .13, Math.min(w / 4, VIEW * .46 / 3.75)] : [w * .2, -VIEW * .012, Math.min(VIEW / 4.35, w * .5 / 4)], px = H / VIEW;
    box.style.setProperty('--x', W / 2 + x * px + 'px'); box.style.setProperty('--y', H / 2 - y * px + 'px'); box.style.setProperty('--k', k * px + 'px');
  }
  function draw() {
    const i = Math.max(0, Math.min(ids.length - 1, Math.round(p))), n = kind[i], L = SH[ids[i]], key = i + ':' + n; if (!on || key === shown) return; shown = key;
    const c = document.createElement('div'), im = new Image(), name = names[i]?.[n]; im.alt = ''; im.src = BASE + look + '/' + (L[n] || L[0]) + '.webp'; c.append(im);
    if (name) { const b = document.createElement('b'); b.textContent = say(name); c.append(b); }
    const go = () => { if (shown !== key) return; const old = card; card = c; box.append(c); c.getBoundingClientRect(); c.classList.add('on'); if (old) { old.classList.remove('on'); setTimeout(() => old.remove(), 900); } };
    im.decode().then(go, go);
  }
  lay(); new ResizeObserver(lay).observe(pin); document.addEventListener('ronna:language', () => { shown = ''; draw(); });
  return { el: box, api: { band: () => false, p: v => { const a = Math.round(p); p = v; if (Math.round(v) !== a) { kind.fill(0); draw(); } }, kor: v => { on = v; draw(); }, tanla: (i, n) => { kind[i] = n; draw(); } } };
}
