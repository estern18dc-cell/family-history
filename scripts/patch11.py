s=open('app.html').read()
old="""${ev.map(e=>{let t=esc(e[3]||e[2]);if(!/[.!?”"]$/.test(t))t+='.';return `<span class="when">${esc(e[1])}${e[5]?', '+esc(PL[e[5]][0]):''}.</span> ${t}`}).join(' ')}"""
new="""${ev.map(e=>{const raw=e[3]||'';let t=/^(He|She|They|It|His|Her|Their)\\b/.test(raw)?esc(e[2])+' — '+esc(raw):esc(raw||e[2]);if(!/[.!?”"]$/.test(t))t+='.';return `<span class="when">${esc(e[1])}${e[5]?', '+esc(PL[e[5]][0]):''}.</span> ${t}`}).join(' ')}"""
assert s.count(old)==1
open('app.html','w').write(s.replace(old,new))
print('pronoun-led facts keep their heading')
