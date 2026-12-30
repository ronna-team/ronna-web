"""Neighbouring style files and scripts of a built page become one file, so a page asks the server for a few files instead of forty
(the shared hosting answers 509 when several visitors arrive together, 2026-12-30). Called by stamp.py for each language.
The sources stay as they are: the blocks can still be loaded one by one. The order never changes, and an inline script between two files keeps them apart."""
import hashlib, pathlib, posixpath, re, subprocess

MINIFIER = pathlib.Path(__file__).with_name('minify.mjs').read_text(encoding='utf-8')
sha = lambda s: hashlib.sha256(s.encode()).hexdigest()
FILE = r'((?:\.\.?/)*)((?:_blocks|_ds)/[\w./-]+)\?v=\w+'
OUT = '_blocks/joined'

def join(root):
    made = {}

    def styles(path):
        # an address inside a style file is counted from that file: count it from the joined one
        near = lambda m: m[0] if re.match(r'data:|https?:|/|#', m[2]) else 'url(' + m[1] + posixpath.relpath(posixpath.normpath(posixpath.join(posixpath.dirname(path), m[2])), OUT) + m[1] + ')'
        return re.sub(r"""url\(\s*(["']?)([^"')]+)\1\s*\)""", near, (root / path).read_text(encoding='utf-8'))

    # as with separate files, a mistake in one script does not stop the ones after it
    script = lambda path: 'try{\n' + (root / path).read_text(encoding='utf-8') + '\n}catch(e){setTimeout(function(){throw e})}'

    def one(up, paths, kind):
        """the address of the joined file; the name says which files are inside, the mark (?v=) what is in them"""
        name = f'{OUT}/{sha(" ".join(paths))[:8]}.{kind}'
        if name not in made:
            text = '\n'.join((styles if kind == 'css' else script)(p) for p in paths) + '\n'
            (root / OUT).mkdir(exist_ok=True); (root / name).write_text(text, encoding='utf-8'); made[name] = sha(MINIFIER + text)[:8]
        return f'{up}{name}?v={made[name]}'

    def runs(text, tag, kind, gap=r'\s*'):
        """tag: the pattern of one file; two or more of them in a row become the first one with the joined address"""
        def swap(m):
            found = list(re.finditer(tag, m[0])); first = found[0]; at = first.start('file') - first.start()
            old = first[0]; return old[:at] + one(first['up'], [f['path'] for f in found], kind) + old[at + len(first['file']):]
        plain = re.sub(r'\?P<\w+>', '?:', tag)
        return re.sub(f'(?:{plain})(?:{gap}(?:{plain}))+', swap, text)

    file = '(?P<file>' + FILE.replace('((?:', '(?P<up>(?:', 1).replace('((?:_blocks', '(?P<path>(?:_blocks', 1) + ')'
    # the home page loads its scripts by itself (site/src/page/index.jsx): the list is in the built module, the page only names them early
    groups, renamed = [], {}
    for f in (root / 'assets').glob('index-*.js'):
        text = f.read_text(encoding='utf-8'); item = r'\{src:`' + file + r'`\}'
        for m in re.finditer(f"(?:{re.sub(r'[?]P<[a-z]+>', '?:', item)},?)+", text): groups.append([x['path'] for x in re.finditer(item, m[0])])
        new = runs(text, item, 'js', ',')
        assert new != text, 'the list of scripts of the home page was not found'
        # browsers keep assets/ for a year by name: a new list gets a new name (Vite named the file before the marks were put in)
        f.unlink(); renamed[f.name] = f'index-{sha(new)[:8]}.js'; (f.parent / renamed[f.name]).write_text(new, encoding='utf-8')
    for f in root.rglob('*.html'):
        text = old = f.read_text(encoding='utf-8')
        text = runs(text, r'<link\b[^>]*rel="stylesheet"[^>]*href="' + file + '">', 'css')
        text = runs(text, r'<script defer +src="' + file + '"></script>', 'js')
        text = runs(text, r'<script src="' + file + '"></script>', 'js')
        for g in groups:   # the early names follow the same groups
            if len(g) < 2: continue
            for i, p in enumerate(g):
                text = re.sub(r'<link rel="preload" as="script" href="((?:\.\.?/)*)' + re.escape(p) + r'\?v=\w+">\n?', lambda m: '' if i else f'<link rel="preload" as="script" href="{one(m[1], g, "js")}">\n', text)
        text = re.sub(r'(RonnaCss=\(function\(\)\{var n=)\d+', lambda m: m[1] + str(len(re.findall(r'onload="RonnaCss\.in', text))), text)
        for a, b in renamed.items(): text = text.replace('/assets/' + a, '/assets/' + b)
        if text != old: f.write_text(text, encoding='utf-8')
    subprocess.run(['node', str(pathlib.Path(__file__).with_name('minify.mjs')), str(root / OUT)], check=True)
    print('joined into', len(made), 'files')
