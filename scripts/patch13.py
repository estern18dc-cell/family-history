import re
s=open('shared.js').read()
a="const srcHost=u=>u.replace(/^https?:\\/\\//,'').replace(/^www\\./,'').split('/')[0];"
assert s.count(a)==1
b="""const srcHost=u=>{const p=u.replace(/^https?:\\/\\//,'').replace(/^www\\./,'').split(/[?#]/)[0].split('/').filter(Boolean);
 let t=p[0]||u;if(p.length>1){let l=decodeURIComponent(p[p.length-1]);if(l.length>34)l=l.slice(0,33)+'…';t+='/'+l}
 return t};"""
s=s.replace(a,b)
# every citation a person's page can show, bio markers included
a2="const cites=c=>{"
assert s.count(a2)==1
b2="""const bioCites=p=>{const o=[];String(p.bio||'').replace(/\\{([^}]+)\\}/g,(_,c)=>c.split(',').forEach(x=>o.push(x.trim())));return o};
const cites=c=>{"""
s=s.replace(a2,b2)
open('shared.js','w').write(s)
print('shared.js patched')

h=open('app.html').read()
a3="   const all=[...(p.bc||[]),...ev.flatMap(e=>e[6]||[])].map(String);"
assert h.count(a3)==1, 'Story all[] not found'
h=h.replace(a3,"   const all=[...(p.bc||[]),...bioCites(p),...ev.flatMap(e=>e[6]||[])].map(String);")
a4="if(tab==='Sources'){const c=[...new Set([...(p.bc||[]),...ev.flatMap(e=>e[6])].map(String))]"
assert h.count(a4)==1, 'Sources tab not found'
h=h.replace(a4,"if(tab==='Sources'){const c=[...new Set([...(p.bc||[]),...bioCites(p),...ev.flatMap(e=>e[6])].map(String))]")
open('app.html','w').write(h)
print('app.html patched')
