/* Ronna theme switch (shared). Load it synchronously in <head>, right after tokens.css, so there is no flash:
     <html lang="uz" data-theme="dark">            <- the design's native theme
     <script src="../_blocks/shared/theme.js"></script>
   Then put <button data-theme-toggle></button> anywhere (the header). An empty button gets the icon and label.
   - Sets data-theme="dark|light" on <html>; remembers the visitor's choice per design (sessionStorage, key by page path).
   - The choice lives as long as the tab: every new visit opens light (owner, 2026-12-26).
   - ?theme=light|dark overrides (for screenshots) without saving.
   - window.RonnaTheme = { get(), set(t), toggle(), native }; fires 'ronna:theme' on document with detail {theme}. */
(function () {
  'use strict';
  if (window.RonnaTheme) return;
  var html = document.documentElement;
  var KEY = 'ronna-look:' + location.pathname.replace(/index\.html?$/, '').replace(/\/(?:ru|en)\/$/, '/');   // one choice for all three languages
  var native = html.getAttribute('data-theme') === 'light' ? 'light' : (html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  var ok = function (t) { return t === 'light' || t === 'dark'; };
  var saved = null, q = null;
  try { saved = sessionStorage.getItem(KEY); } catch (e) {}
  try { q = new URLSearchParams(location.search).get('theme'); } catch (e) {}
  var cur = ok(q) ? q : ok(saved) ? saved : native;
  html.setAttribute('data-theme', cur);
  html.setAttribute('data-theme-native', native);

  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>';

  function paint() {
    var btns = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (!b.hasAttribute('data-filled') && !b.innerHTML.trim()) b.setAttribute('data-filled', '');
      if (b.hasAttribute('data-filled')) b.innerHTML = cur === 'dark' ? SUN : MOON;
      b.setAttribute('aria-label', cur === 'dark' ? "Yorug' ko'rinishga o'tish" : "Qorong'i ko'rinishga o'tish");
      b.setAttribute('title', b.getAttribute('aria-label'));
      if (!b.classList.contains('rn-theme-btn')) b.classList.add('rn-theme-btn');
      if (b.tagName === 'BUTTON' && !b.type) b.type = 'button';
    }
  }
  function set(t, keep) {
    if (!ok(t)) return;
    cur = t; html.setAttribute('data-theme', t);
    if (keep !== false) { try { sessionStorage.setItem(KEY, t); } catch (e) {} }
    paint();
    try { document.dispatchEvent(new CustomEvent('ronna:theme', { detail: { theme: t } })); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-toggle]');
    if (b) { e.preventDefault(); set(cur === 'dark' ? 'light' : 'dark'); }
  });
  // small default look; a page may restyle .rn-theme-btn
  var st = document.createElement('style');
  st.textContent = '.rn-theme-btn{display:inline-grid;place-items:center;width:40px;height:40px;flex:none;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 22%,transparent);background:transparent;color:inherit;cursor:pointer;padding:0;transition:border-color .16s}' +
    '.rn-theme-btn:hover{border-color:#E10014}.rn-theme-btn:focus-visible{outline:2px solid #E10014;outline-offset:2px}.rn-theme-btn svg{width:18px;height:18px}';
  (document.head || html).appendChild(st);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint); else paint();

  window.RonnaTheme = { get: function () { return cur; }, set: set, toggle: function () { set(cur === 'dark' ? 'light' : 'dark'); }, native: native, refresh: paint };
})();
