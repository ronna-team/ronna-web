/* The words of the site inside its built files. Every string of a script and every text of a page is cut into plain pieces (what stands between tags, and the attributes a person reads);
   a piece is looked up in a dictionary and put back in its place. No page has to know about languages. */
import { parseAst } from 'rolldown/parseAst';
const ATTR = /(\s(?:aria-label|placeholder|title|alt|content|data-nom)=)(["'])([^"'<>]*?(?:'[^"'<>]*?)*)\2/g;
const LETTER = /\p{L}/u;
// text between tags; the edge spaces and marks stay where they are
export function mapText(s, f) {
  if (!LETTER.test(s)) return s;
  // a piece of a page may begin inside a tag or end inside one: '">Xizmatlar', 'Tepaga<i class="'
  const parts = []; let rest = s; const head = /^[^<>]*>/.exec(s); if (head && /["'\w-]>$/.test(head[0]) && !/^\s*[\p{L}\d][^"=]*>$/u.test(head[0])) { const h = head[0], m = /^([^"]*)(">)$/.exec(h), w = m && one(m[1], f); parts.push('\0' + (m ? w + m[2] : h.replace(ATTR, (m, a, q, v) => a + q + one(v, f) + q))); rest = s.slice(h.length); }
  const tail = /<[a-z/!][^>]*$/i.exec(rest); if (tail) rest = rest.slice(0, tail.index); parts.push(...rest.split(/(<[a-z/!][^>]*>)/i)); if (tail) parts.push('\0' + tail[0].replace(ATTR, (m, a, q, v) => a + q + one(v, f) + q));
  return parts.map(p => {
    if (p[0] === '\0') return p.slice(1);
    if (/^<[^>]*>$/.test(p)) return p.replace(ATTR, (m, a, q, v) => { const t = one(v, f); return a + q + (q === "'" ? t.replace(/'/g, '&#39;') : t.replace(/"/g, '&quot;')) + q; });
    return one(p, f);
  }).join('');
}
function one(p, f) { if (!LETTER.test(p)) return p; const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(p), t = f(m[2]); return t == null ? p : m[1] + t + m[3]; }
// all plain strings of a script, last first, so that places stay right while they are changed
export function strings(code) {
  const out = []; const walk = n => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) { n.forEach(walk); return; }
    if (n.type === 'Literal' && typeof n.value === 'string') out.push({ a: n.start, b: n.end, v: n.value, t: 0 });
    else if (n.type === 'TemplateElement') out.push({ a: n.start, b: n.end, v: n.value.cooked, t: 1 });
    for (const k in n) if (k !== 'type' && k !== 'start' && k !== 'end' && k !== 'value') walk(n[k]); else if (k === 'value' && n[k] && n[k].type) walk(n[k]); };
  walk(parseAst(code)); return out.sort((x, y) => y.a - x.a);
}
// the home page carries two of its scripts as text (index.jsx, ?raw): they are read as scripts, not as words
function inner(s, f) { if (s.length < 400 || !/^\s*(?:\/\*|\/\/|\(|import |const |var |let )/.test(s) || !/function|=>/.test(s)) return null; try { return mapScript(s, f); } catch { return null; } }
export function mapScript(code, f) {
  for (const s of strings(code)) { const n = inner(s.v, f) ?? mapText(s.v, f); if (n === s.v) continue; let raw = JSON.stringify(n).slice(1, -1); if (s.t) { const q = code[s.a] === '`' ? 1 : 0; raw = raw.replace(/\\"/g, '"').replace(/`/g, '\\`').replace(/\$\{/g, '\\${'); code = code.slice(0, s.a + q) + raw + code.slice(s.b - (q && code[s.b - 1] === '`' ? 1 : 0)); } else code = code.slice(0, s.a) + '"' + raw + '"' + code.slice(s.b); }
  return code;
}
export function mapPage(html, f) {
  return html.split(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->)/).map(p => { if (/^<(style|!--)/.test(p)) return p; const m = /^(<script\b[^>]*>)([\s\S]*)(<\/script>)$/.exec(p); if (m) return m[2].trim() && !/type="application/.test(m[1]) ? m[1] + mapScript(m[2], f) + m[3] : p; return mapText(p, f); }).join('');
}
