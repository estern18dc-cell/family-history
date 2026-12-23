s=open('app.html').read()
def r(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,n,a[:90])
    s=s.replace(a,b)

TITLE='Stern &amp; Homans: a family history'
r('<title>Homans &amp; Bennett: a family tree</title>','<title>'+TITLE+'</title>') if '<title>Homans &amp; Bennett: a family tree</title>' in s else r('<title>Homans & Bennett: a family tree</title>','<title>Stern & Homans: a family history</title>')
r('class="brand">Homans & Bennett','class="brand">Stern &amp; Homans')

# ---------- CSS
r('.fanbox{flex:1;min-height:0;padding:0 18px 14px}',
 '.fanbox{flex:1;min-height:0;padding:0 18px 14px}'
 '.pedwrap{flex:1;min-height:0;display:flex;flex-direction:column}.pedwrap[hidden]{display:none}'
 '.pedlede{margin:0 18px 8px;font:15.5px/1.5 Literata,serif;color:#43525e;max-width:760px}'
 '.pedbox{flex:1;min-height:0;overflow:auto;padding:0 18px 16px;cursor:grab;-webkit-overflow-scrolling:touch}'
 '.pedbox.drag{cursor:grabbing}.ped{display:block}'
 '.ped .gh{font:600 10.5px/1 "Instrument Sans",sans-serif;fill:#8A95A0;letter-spacing:.07em;text-transform:uppercase}'
 '.ped .pln{fill:none;stroke:#CBD5DB;stroke-width:1.1}'
 '.ped .pnm{font:600 12px/1 "Instrument Sans",sans-serif;fill:var(--ink)}'
 '.ped .pdt{font:10.5px/1 "Instrument Sans",sans-serif;fill:#6B7785}'
 '.pbx{cursor:pointer}.pbx:hover .bx{filter:brightness(.96)}'
 '.pbx.hi .bx{stroke-width:2.6}.pbx.hi .pnm{fill:#1D2B36}'
 '.pedbox.lit .pbx:not(.hi){opacity:.38}'
 '.pbx:focus{outline:none}.pbx:focus-visible .bx{stroke:#2F7F86;stroke-width:3}')

# ---------- markup: view switch, root filter, zoom, pedigree pane
r('<div class="seg" id="tv"><button data-t="fan" aria-pressed="true">Direct line</button><button data-t="hh" aria-pressed="false">Whole family</button></div>',
  '<div class="seg" id="tv"><button data-t="ped" aria-pressed="true">Family tree</button><button data-t="fan" aria-pressed="false">Fan chart</button><button data-t="hh" aria-pressed="false">Whole family</button></div>')
r('<div class="seg" id="sd"><button data-f="helen" aria-pressed="true">Helen’s side</button><button data-f="Twalter" aria-pressed="false">Walter’s side</button></div>',
  '<div class="seg" id="sd"><button data-root="emmett" aria-pressed="true">Everyone</button><button data-root="christopher" aria-pressed="false">Father’s side</button><button data-root="bettina" aria-pressed="false">Mother’s side</button></div>'
  '<div class="seg" id="zm" role="group" aria-label="Zoom"><button data-pz="o" aria-label="Zoom out">&minus;</button><button data-pz="f">Fit</button><button data-pz="i" aria-label="Zoom in">+</button></div>')
r('<div class="stage">','<div class="pedwrap"><p class="pedlede"></p><div class="pedbox"></div></div><div class="stage" hidden>')

# ---------- JS: tree modes
old=s[s.index("$('.hp img').src=IMG.hurdle;"):s.index("const HH=Object.keys(LN)")]
new=("$('.hp img').src=IMG.hurdle;\n"
 "let TROOT='emmett',PZ=1;\n"
 "const ROOTN={emmett:['The whole tree','Emmett Stern and every ancestor found on both sides: his father’s line back to Drobin in Poland, his mother’s back to Boston, New Amsterdam and Scotland. Every generation is shown — nothing is hidden behind a click. Hover a name to light its line back to Emmett.'],"
 "christopher:['Your father’s side','Christopher Stern’s line: the Sterns of Drobin and the Markusfelds of Siedlce, back to about 1720.'],"
 "bettina:['Your mother’s side','Bettina’s line: Homans, Gunnison, Bennett, Tiffany, Vanderpool, Thompson, Livingston and Lewis, back to the 1600s.']};\n"
 "const pedb=()=>$('.pedbox');\n"
 "function setPZ(z){const sv=pedb().querySelector('svg');if(!sv)return;const vb=sv.viewBox.baseVal;PZ=Math.max(.10,Math.min(2.5,z));sv.setAttribute('width',Math.round(vb.width*PZ));sv.setAttribute('height',Math.round(vb.height*PZ))}\n"
 "function fitPed(){const b=pedb(),sv=b.querySelector('svg');if(!sv)return;setPZ(Math.min(1,(b.clientWidth-38)/sv.viewBox.baseVal.width))}\n"
 "function drawPed(){const b=pedb();b.innerHTML=treeSVG(TROOT);const h=ROOTN[TROOT];$('.pedlede').textContent=h[1];fitPed();b.scrollTop=0;b.scrollLeft=0;"
 "$$('#sd button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.root===TROOT));"
 "$('#key').innerHTML=Object.keys(LN).filter(l=>b.querySelector('.pbx')&&LKEEP.has(l)).map(l=>`<span><i style=\"background:${LC[l][0]}\"></i>${LN[l]}</span>`).join('')+'<span>White: confirmed. Tinted and dashed: likely</span>'}\n"
 "let LKEEP=new Set();\n"
 "const fan=id=>{const f=$('.fanbox');f.innerHTML=fanSVG(id);f.scrollLeft=(f.scrollWidth-f.clientWidth)/2};\n")
s=s.replace(old,new)

# lines actually present under the chosen root -> legend
r("function drawPed(){const b=pedb();b.innerHTML=treeSVG(TROOT);",
  "function drawPed(){const b=pedb();LKEEP=new Set();(function w(i,seen){if(seen.has(i))return;seen.add(i);LKEEP.add(PEOPLE[i].line);(PEOPLE[i].par||[]).forEach(q=>w(q,seen))})(TROOT,new Set());b.innerHTML=treeSVG(TROOT);")
r("$('#key').innerHTML=Object.keys(LN).filter(l=>b.querySelector('.pbx')&&LKEEP.has(l))","$('#key').innerHTML=Object.keys(LN).filter(l=>LKEEP.has(l))")

# ---------- whole-family list must tolerate people with no sp
r("a.map(k=>PEOPLE[k].sp.length?PEOPLE[k].sp.map(w=>fam(k,w)).join(''):fam(k)).join('')",
  "a.map(k=>(PEOPLE[k].sp||[]).length?PEOPLE[k].sp.map(w=>fam(k,w)).join(''):fam(k)).join('')")
r("+fam('bettina','christopher')+fam('Twalter')","+fam('christopher','bettina')+fam('laurence','joan')+fam('Twalter')")

# ---------- view switcher
r("$('#tv').onclick=e=>{const t=e.target.dataset.t;if(!t)return;$$('#tv button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));$('.stage').hidden=t!=='fan';$('.houses').hidden=t==='fan'};",
  "function mode(t){$$('#tv button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));"
  "$('.pedwrap').hidden=t!=='ped';$('.stage').hidden=t!=='fan';$('.houses').hidden=t!=='hh';"
  "$('#sd').style.display=t==='ped'?'':'none';$('#zm').style.display=t==='ped'?'':'none';"
  "if(t==='ped')drawPed();if(t==='fan'&&!$('.fanbox').innerHTML)fan('helen')}\n"
  "$('#tv').onclick=e=>{const t=e.target.dataset.t;if(t)mode(t)};\n"
  "$('#sd').onclick=e=>{const b=e.target.closest('[data-root]');if(!b)return;TROOT=b.dataset.root;drawPed()};\n"
  "$('#zm').onclick=e=>{const b=e.target.closest('[data-pz]');if(!b)return;b.dataset.pz==='f'?fitPed():setPZ(PZ*(b.dataset.pz==='i'?1.35:.74))};\n"
  "{const b=pedb();let dn=false,sx,sy,cl,ct;\n"
  " b.addEventListener('pointerdown',e=>{if(e.target.closest('.pbx'))return;dn=true;sx=e.clientX;sy=e.clientY;cl=b.scrollLeft;ct=b.scrollTop;b.classList.add('drag');b.setPointerCapture(e.pointerId)});\n"
  " b.addEventListener('pointermove',e=>{if(!dn)return;b.scrollLeft=cl-(e.clientX-sx);b.scrollTop=ct-(e.clientY-sy)});\n"
  " const up=e=>{dn=false;b.classList.remove('drag')};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);\n"
  " b.addEventListener('mouseover',e=>{const g=e.target.closest('.pbx');if(!g)return;const set=new Set(g.dataset.path.split(' '));b.classList.add('lit');b.querySelectorAll('.pbx').forEach(x=>x.classList.toggle('hi',set.has(x.dataset.p)))});\n"
  " b.addEventListener('mouseleave',()=>{b.classList.remove('lit');b.querySelectorAll('.pbx.hi').forEach(x=>x.classList.remove('hi'))});}\n")

# ---------- keyboard + follow-back + first paint
r("e.target.matches('g.w')","e.target.matches('g.w,g.pbx')")
r("else if(d.f){show('tree');$('#tv [data-t=fan]').click();fan(d.f)}","else if(d.f){show('tree');mode('fan');fan(d.f)}")
r("show('tree');{const f=$('.fanbox');f.scrollLeft=(f.scrollWidth-f.clientWidth)/2}","show('tree');mode('ped');addEventListener('resize',()=>{if(!$('.pedwrap').hidden&&PZ<=1)fitPed()});")
open('app.html','w').write(s)
print('patched',len(s)//1024,'KB')

