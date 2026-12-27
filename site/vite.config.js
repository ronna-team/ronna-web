import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/* Everything the opening needs is named in the page itself, so the browser fetches it at once instead of file after file. */
const preloadOpening = {
  name: 'preload-opening',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      if (!bundle) return html;
      const scripts = [...readFileSync(new URL('./src/page/index.jsx', import.meta.url), 'utf8').matchAll(/src: '([^']+)' \}/g)].map(m => `<link rel="preload" as="script" href="${m[1]}">`);
      const chunks = Object.keys(bundle).filter(f => /assets\/(engine|three\.module)-.*\.js$/.test(f)).map(f => `<link rel="modulepreload" crossorigin href="/ronna-web/${f}">`);
      /* The style files keep their order but no longer hold back the first picture: the loader is seen as soon as this page arrives. window.RonnaCss tells when all of them are in; the page starts after that. */
      let n = 0;
      html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, t => (n++, t.replace('<link', '<link media="print" fetchpriority="high" onload="RonnaCss.in(this)" onerror="RonnaCss.in(this)"')));
      html = html.replace('<link rel="preconnect"', `<script>window.RonnaCss=(function(){var n=${n},f,p=new Promise(function(r){f=r});p.in=function(l){l.onload=l.onerror=null;l.media='all';if(!--n)f()};return p})()</script>\n<link rel="preconnect"`);
      return html.replace('<title>', [...chunks, ...scripts].join('\n') + '\n<title>');
    }
  }
};

/* The loader stands in the page itself: it must not wait for another file. */
const bootInline = { name: 'boot-inline', transformIndexHtml: { order: 'pre', handler: html => html.replace('<!--boot-->', () => '<script>' + readFileSync(new URL('./src/page/boot.js', import.meta.url), 'utf8') + '</script>') } };

export default defineConfig({ base: '/ronna-web/', plugins: [react(), bootInline, preloadOpening], build: { chunkSizeWarningLimit: 900 } });
