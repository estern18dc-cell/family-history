s=open('app.html').read()

def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90])
    s=s.replace(a,b)

# The Story tab becomes one piece of prose: the life, then a plain dated list,
# then a single source line for the whole page instead of one under every item.
old=""" if(tab==='Story')b=`${p.photo?`<button data-r="${p.photo}" style="padding:0"><img src="${IMG[p.photo]}" alt="${esc(p.n)}" style="width:150px;border-radius:6px"></button>`:''}<p>${prose(p.bio)} ${cites(p.bc)}</p>${ev.map(e=>`<div class="ev"><time>${esc(e[1])}${e[5]?', '+esc(PL[e[5]][0]):''}</time>${evBody(e,0)}</div>`).join('')}`;"""
new=""" if(tab==='Story'){
   const all=[...(p.bc||[]),...ev.flatMap(e=>e[6]||[])].map(String);
   const pics=ev.filter(e=>e[7]);
   b=`${p.photo?`<button data-r="${p.photo}" style="padding:0"><img src="${IMG[p.photo]}" alt="${esc(p.n)}" style="width:150px;border-radius:6px"></button>`:''}`
    +`<p>${prose(p.bio)}</p>`
    +(ev.length?`<ul class="life">${ev.map(e=>`<li><span class="when">${esc(e[1])}${e[5]?' · '+esc(PL[e[5]][0]):''}</span> <b>${esc(e[2])}</b>${e[3]?' — '+esc(e[3]):''}</li>`).join('')}</ul>`:'')
    +(pics.length?`<div class="shelf">${pics.map(e=>thumb(e[7])).join('')}</div>`:'')
    +`<p class="srcline">${cites(all)}</p>`;
 }"""
r(old,new)

# styles for the single list and the one source line
r(".ev{padding:14px 0;border-top:1px solid var(--ln)}",
  "ul.life{list-style:none;padding:0;margin:14px 0 4px}ul.life li{padding:7px 0;border-top:1px solid var(--ln);line-height:1.5}ul.life .when{color:var(--mut);font-size:12.5px;display:block}.srcline{margin-top:14px;padding-top:10px;border-top:1px solid var(--ln)}.shelf{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.ev{padding:14px 0;border-top:1px solid var(--ln)}")

open('app.html','w').write(s)
print('story tab folded into one section;', len(s)//1024, 'KB')
