import { useLayoutEffect, useRef } from 'react';

/* One design page. React owns the page; the animation engine is started once its markup is in the document. */
const addScript = step => new Promise((done, fail) => {
  const s = document.createElement('script');
  if (step.src) { s.src = new URL(step.src, location.href).href; s.async = false; s.onload = done; s.onerror = () => fail(new Error('Failed to load: ' + s.src)); document.head.append(s); }
  else { s.textContent = step.code; document.head.append(s); done(); }
});

/* The engines wait for DOMContentLoaded / load. Both have passed by the time React has rendered, so late listeners are called after the last step. */
function lateEvents() {
  const waiting = [], undo = [];
  for (const [target, name] of [[document, 'DOMContentLoaded'], [window, 'DOMContentLoaded'], [window, 'load']]) {
    const own = target.addEventListener;
    if (undo.some(u => u.target === target)) continue;
    const names = target === window ? ['DOMContentLoaded', 'load'] : [name];
    target.addEventListener = function (type, fn, o) {
      if (names.includes(type)) { waiting.push([type, fn, target]); return; }
      return own.call(this === undefined ? target : this, type, fn, o);
    };
    undo.push({ target });
  }
  return () => { undo.forEach(u => delete u.target.addEventListener);
    waiting.sort((a, b) => (a[0] === 'load') - (b[0] === 'load')).forEach(([type, fn, target]) => { const e = new Event(type); typeof fn === 'function' ? fn.call(target, e) : fn.handleEvent(e); }); };
}

export default function Scene({ markup, steps }) {
  const started = useRef(false);
  useLayoutEffect(() => {
    if (started.current) return; started.current = true;
    (async () => {
      if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }));
      if (window.RonnaTheme) window.RonnaTheme.refresh();   // theme.js ran before React: give its button an icon now
      const flush = lateEvents();
      try { for (const s of steps) if (!s.when || s.when()) await (s.load ? s.load() : addScript(s)); } finally { flush(); }
    })().catch(e => console.error(e));
  }, [steps]);
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: markup }} />;
}
