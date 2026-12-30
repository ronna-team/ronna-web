"""Adds ?v=<content hash> to the addresses of the shared files (_blocks, _ds, services/signs.js) in the built pages."""
import hashlib, json, pathlib, re, sys
from join import join
root = pathlib.Path(sys.argv[1]).resolve()
mark = lambda f: hashlib.sha256(f.read_bytes()).hexdigest()[:8]
pattern = re.compile(r"""(["'`])((?:\.\.?/)*(?:_blocks|_ds)/[\w./-]+\.(?:js|css)|\.\./signs\.js)(?=\1)""")

def swap(m):
    path = m[2]
    f = root / 'services/signs.js' if path == '../signs.js' else root / re.sub(r'^(?:\.\.?/)+', '', path)
    return m[1] + path + ('?v=' + mark(f) if f.exists() else '')

count = 0
for f in [*root.rglob('*.html'), *(root / 'assets').glob('*.js')]:
    text = f.read_text(encoding='utf-8')
    new, n = pattern.subn(swap, text)
    if n:
        f.write_text(new, encoding='utf-8'); count += n
# the blocks also load each other by name: the home page carries the list of marks for them
home, base = root / 'index.html', root / '_blocks'
marks = {f.relative_to(base).as_posix(): mark(f) for f in sorted(base.rglob('*')) if f.suffix in ('.js', '.css')}
text = home.read_text(encoding='utf-8')
assert text.count('<head>') == 1
home.write_text(text.replace('<head>', '<head><script>window.RonnaV=' + json.dumps(marks, separators=(',', ':')) + '</script>'), encoding='utf-8')
print('stamped', count, '+ list of', len(marks))
join(root)

# GitHub Pages lets a browser keep a page for ten minutes. Every page knows its own version and asks for the live one as it opens:
# an older copy is fetched again at once. It never reloads a page where somebody has typed, or is reading further down; but whoever comes back to a tab left open gets the new version, wherever the page stands
# (the owner kept seeing old colours in such a tab, 2026-12-26). Once per version.
pages = [f for f in sorted(root.rglob('*.html')) if f.name != '404.html']
check = """<script>(function(){var V='%s',R=new URL('%s',location.href).href;function look(back){fetch(R+'version.txt?'+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():V}).then(function(n){n=n.trim();if(!/^[0-9a-f]{12}$/.test(n)||n===V||!back&&scrollY>40||[].some.call(document.querySelectorAll('input,textarea'),function(e){return e.value&&e.type!=='hidden'&&e.type!=='checkbox'&&e.type!=='radio'}))return;try{if(sessionStorage.getItem('ronna-version')===n)return;sessionStorage.setItem('ronna-version',n)}catch(e){return}fetch(location.href.split('#')[0],{cache:'reload'}).then(function(){location.reload()})}).catch(function(){})}look();document.addEventListener('visibilitychange',function(){if(!document.hidden)look(1)});addEventListener('pageshow',function(e){if(e.persisted)look(1)})})()</script>"""
version = hashlib.sha256(b''.join(f.read_bytes() for f in pages) + check.encode()).hexdigest()[:12]
(root / 'version.txt').write_text(version)
for f in pages:
    up = '../' * (len(f.relative_to(root).parts) - 1) or './'
    text = f.read_text(encoding='utf-8')
    assert text.count('<head>') == 1, f
    f.write_text(text.replace('<head>', '<head>' + check % (version, up)), encoding='utf-8')
print('version', version, 'in', len(pages), 'pages')
