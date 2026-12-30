"""Build the site into one index.html from the files in data/.  Usage:  python3 src/build.py
Output goes to dist/ (or to the folder named in the FH_OUT environment variable)."""
import os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
r = lambda p: open(os.path.join(HERE, p), encoding='utf-8').read()
O = os.environ.get('FH_OUT') or os.path.join(HERE, '..', 'dist')
os.makedirs(O, exist_ok=True)
subprocess.run(['node', os.path.join(HERE, '..', 'scripts', 'datafiles.js'), 'join'], check=True)
data = r('data.js').split("if(typeof module")[0]
h = (r('app.html').replace('/*FONTS*/', r('fonts.css'))
     .replace('/*ASSETS*/', r('assets.js').replace('</', '<\\/'))
     .replace('/*DATA*/', data).replace('/*SHARED*/', r('shared.js') + '\n' + r('chart.js') + '\n' + r('desc.js')))
h = h.replace('<img src="${IMG[k]}" alt="${esc(r.t)}">', '<img src="${IMG[k]}" alt="${esc(r.t)}" loading="lazy">')
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8').write(h)
print('index.html', len(h) // 1024, 'KB ->', os.path.abspath(O))
