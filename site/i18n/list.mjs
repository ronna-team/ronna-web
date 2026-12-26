// node list.mjs dir file... : the pieces with letters in these files, one per line, as json
import { readFileSync } from 'fs'; import { mapScript, mapPage } from './segments.mjs';
const [, , ...F] = process.argv, S = new Map();
for (const f of F) { const c = readFileSync(f, 'utf8'), g = t => { if (!S.has(t)) S.set(t, f.split('/').pop()); return null; }; f.endsWith('.html') ? mapPage(c, g) : mapScript(c, g); }
for (const [t, f] of S) console.log(f + '\t' + JSON.stringify(t));
