s=open('app.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# --- view switch: tree + whole family only
r('<div class="seg" id="tv"><button data-t="ped" aria-pressed="true">Family tree</button><button data-t="fan" aria-pressed="false">Fan chart</button><button data-t="hh" aria-pressed="false">Whole family</button></div>',
  '<div class="seg" id="tv"><button data-t="ped" aria-pressed="true">Family tree</button><button data-t="hh" aria-pressed="false">Whole family</button></div>')
# --- one tab per grandparent
r('<div class="seg" id="sd"><button data-root="emmett" aria-pressed="true">Everyone</button><button data-root="christopher" aria-pressed="false">Father’s side</button><button data-root="bettina" aria-pressed="false">Mother’s side</button></div>',
  '<div class="seg" id="sd"></div>')
# --- drop the fan pane and its hero
i=s.index('<div class="stage" hidden>'); j=s.index('<div class="houses"')
s=s[:i]+s[j:]
# --- roots
old=s[s.index("$('.hp img').src=IMG.hurdle;"):s.index("const pedb=()=>")]
s=s.replace(old,
 "let TROOT='emmett',PZ=1;\n"
 "const ROOTS=[['emmett','Your family','You, August and Finn, with your parents and your four grandparents. Each grandparent’s own line is a tab of its own.',3],\n"
 " ['laurence','Laurence Stern','Your father’s father. The Sterns of Drobin and the Markusfelds of Siedlce, back to about 1720.'],\n"
 " ['joan','Joan Jule Davis','Your father’s mother. Her parents are the one gap left in the tree: she was 23 and from St. Louis when she married in 1951, and everything searched for her so far is listed under Notes.'],\n"
 " ['Twalter','Walter Gordon Thompson','Your mother’s father. Thompson and Steenrod, Morgan and Hoyt, and through the Lewises and Livingstons to a signer of the Declaration of Independence.'],\n"
 " ['helen','Helen Vanderpool Homans','Your mother’s mother. Homans and Gunnison back to Boston in 1634, with Bennett, Tiffany, Vanderpool and Commodore Truxtun.']];\n"
 "const ROOTN=Object.fromEntries(ROOTS.map(r=>[r[0],r]));\n"
 "$('#sd').innerHTML=ROOTS.map(r=>`<button data-root=\"${r[0]}\" aria-pressed=\"${r[0]==='emmett'}\">${esc(r[0]==='emmett'?r[1]:PEOPLE[r[0]].n.split(' ')[0]+' '+(PEOPLE[r[0]].n.split(' ').slice(-1)))}</button>`).join('');\n")
r("function drawPed(){const b=pedb();LKEEP=new Set();(function w(i,seen){if(seen.has(i))return;seen.add(i);LKEEP.add(PEOPLE[i].line);(PEOPLE[i].par||[]).forEach(q=>w(q,seen))})(TROOT,new Set());b.innerHTML=treeSVG(TROOT);const h=ROOTN[TROOT];",
  "function drawPed(){const b=pedb(),h=ROOTN[TROOT],lim=h[3];LKEEP=new Set();(function w(i,seen,d){if(seen.has(i)||(lim!==undefined&&d>lim))return;seen.add(i);LKEEP.add(PEOPLE[i].line);(PEOPLE[i].par||[]).forEach(q=>w(q,seen,d+1))})(TROOT,new Set(),0);b.innerHTML=treeSVG(TROOT,lim);")
r("$('.pedlede').textContent=h[1];fitWide();","$('.pedlede').textContent=h[2];fitWide();")
# --- modes
r("$('.pedwrap').hidden=t!=='ped';$('.stage').hidden=t!=='fan';$('.houses').hidden=t!=='hh';","$('.pedwrap').hidden=t!=='ped';$('.houses').hidden=t!=='hh';")
r("if(t==='ped')drawPed();if(t==='fan'&&!$('.fanbox').innerHTML)fan('helen')}","if(t==='ped')drawPed()}")
# --- 'follow this line back' now opens the line's own tab
r("else if(d.f){show('tree');mode('fan');fan(d.f)}",
  "else if(d.f){const t=ROOTS.map(r=>r[0]).find(rt=>{let ok=false;(function w(i,seen){if(seen.has(i)||ok)return;seen.add(i);if(i===d.f){ok=true;return}(PEOPLE[i].par||[]).forEach(q=>w(q,seen))})(rt,new Set());return ok});if(t){TROOT=t;show('tree');mode('ped');setTimeout(()=>{const g=pedb().querySelector(`.pbx[data-p=\"${d.f}\"] rect`);if(g){const b=pedb();b.scrollTop=Math.max(0,parseFloat(g.getAttribute('y'))*PZ-b.clientHeight/2);b.scrollLeft=Math.max(0,parseFloat(g.getAttribute('x'))*PZ-b.clientWidth/2);pinH()}},60)}}")
r("${['helen','Twalter'].includes(id)?'Show the whole tree':'Follow this line back'}","Show this line in the tree")
open('app.html','w').write(s); print('patched',len(s)//1024,'KB')
