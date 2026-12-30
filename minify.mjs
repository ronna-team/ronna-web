// node minify.mjs <directory>: the joined files without notes and blanks; what they do stays the same
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { minifySync } from 'rolldown/utils';
import { transform } from 'lightningcss';
const dir = process.argv[2]; let before = 0, after = 0;
for (const f of readdirSync(dir)) {
  const path = join(dir, f), text = readFileSync(path, 'utf8'); let out;
  if (f.endsWith('.css')) out = transform({ filename: f, code: Buffer.from(text), minify: true }).code.toString();
  else { const r = minifySync(f, text, { sourcemap: false }); if (r.errors?.length) throw new Error(f + ': ' + r.errors[0].message); out = r.code; }
  writeFileSync(path, out); before += text.length; after += out.length;
}
console.log('minified', Math.round(before / 1024), '->', Math.round(after / 1024), 'KB');
