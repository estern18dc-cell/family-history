s=open('app.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80])
    s=s.replace(a,b)

# one flowing passage: the life, then the dated facts run together as prose
old="""    +(ev.length?`<ul class="life">${ev.map(e=>`<li><span class="when">${esc(e[1])}${e[5]?' · '+esc(PL[e[5]][0]):''}</span> <b>${esc(e[2])}</b>${e[3]?' — '+esc(e[3]):''}</li>`).join('')}</ul>`:'')"""
new="""    +(ev.length?`<p class="life">${ev.map(e=>{let t=esc(e[3]||e[2]);if(!/[.!?”"]$/.test(t))t+='.';return `<span class="when">${esc(e[1])}${e[5]?', '+esc(PL[e[5]][0]):''}.</span> ${t}`}).join(' ')}</p>`:'')"""
r(old,new)
r("ul.life{list-style:none;padding:0;margin:14px 0 4px}ul.life li{padding:7px 0;border-top:1px solid var(--ln);line-height:1.5}ul.life .when{color:var(--mut);font-size:12.5px;display:block}",
  "p.life{margin:12px 0 0}p.life .when{color:var(--ac);font-weight:600;white-space:nowrap}")
open('app.html','w').write(s)
print('events folded into the prose')
