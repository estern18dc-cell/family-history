import re
# ---------- shared.js: footnotes become plain hyperlinks ----------
s=open('shared.js').read()

a="const srcURL=k=>{const m=String(note(k)||'').match(/https?:\\/\\/[^\\s)]+/);return m?m[0].replace(/[.,;?]+$/,''):''};"
assert s.count(a)==1, 'srcURL not found'
b="const srcURL=k=>{const m=String(note(k)||'').match(/https?:\\/\\/[^\\s)\"'<>]+/);return m?m[0].replace(/[.,;?]+$/,''):''};"
s=s.replace(a,b)

a2="const srcName=k=>{let t=String(note(k)||'').replace("
assert s.count(a2)==1, 'srcName not found'
b2="const srcName=k=>{let t=String(note(k)||'').replace(/<[^>]*>/g,' ').replace("
s=s.replace(a2,b2)

a3="""const srcOne=k=>{const n=esc(srcName(k)),u=srcURL(k),f=esc(String(note(k)||''));
 return u?`<a class="fn" href="${u}" target="_blank" rel="noopener" title="${f}">${n}</a>`:`<span class="fn nolink" title="${f}">${n}</span>`};"""
assert s.count(a3)==1, 'srcOne not found'
b3="""const srcOne=k=>{const n=esc(srcName(k)),u=srcURL(k);
 return u?`<a class="fn" href="${u}" target="_blank" rel="noopener">${n}</a>`:`<span class="fn nolink">${n}</span>`};"""
s=s.replace(a3,b3)
open('shared.js','w').write(s)
print('shared.js patched')

# ---------- app.html ----------
h=open('app.html').read()

# 1. drop the view switcher from the toolbar
a4='<div class="seg" id="vw" role="group" aria-label="Layout"><button data-vw="tree" aria-pressed="true">Tree</button><button data-vw="rows" aria-pressed="false">Rows</button><button data-vw="fan" aria-pressed="false">Fan</button></div>'
assert h.count(a4)==1, 'switcher markup not found'
h=h.replace(a4,'')

# 2. fan is the only view
a5="let TROOT='laurence',PZ=1,VIEW='tree',"
assert h.count(a5)==1, 'VIEW default not found'
h=h.replace(a5,"let TROOT='laurence',PZ=1,VIEW='fan',")

# 3. remove the now-dead switcher handler
a6="$('#vw').onclick=e=>{const b=e.target.closest('[data-vw]');if(!b||b.dataset.vw===VIEW)return;VIEW=b.dataset.vw;$$('#vw button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.vw===VIEW));drawPed()};"
assert h.count(a6)==1, 'switcher handler not found'
h=h.replace(a6,'')

# 4. the person Story tab stops repeating the bio as a run of events
m=re.search(r"\n    \+\(ev\.length\?`<p class=\"life\">.*?\)\n", h, re.S)
assert m, 'event run not found'
assert m.group(0).count('\n')==2, 'event run match spans too much'
h=h[:m.start()]+"\n"+h[m.end():]
open('app.html','w').write(h)
print('app.html patched')
