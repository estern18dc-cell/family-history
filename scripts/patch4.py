s=open('app.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r("function toRoot(){const b=pedb(),g=b.querySelector('.pbx.rt rect');if(!g)return;const y=parseFloat(g.getAttribute('y'))*PZ;b.scrollTop=Math.max(0,y-b.clientHeight/2);b.scrollLeft=0}",
  "function toRoot(){const b=pedb(),g=b.querySelector('.pbx.rt rect');if(!g)return;const y=parseFloat(g.getAttribute('y'))*PZ;b.scrollTop=Math.max(0,y-b.clientHeight/2);b.scrollLeft=0;pinH()}\n"
  "function pinH(){const b=pedb(),h=b.querySelector('.ghs');if(h&&PZ)h.setAttribute('transform','translate(0,'+(b.scrollTop/PZ)+')')}")
r("function setPZ(z){const sv=pedb().querySelector('svg');if(!sv)return;const vb=sv.viewBox.baseVal;PZ=Math.max(.10,Math.min(2.5,z));sv.setAttribute('width',Math.round(vb.width*PZ));sv.setAttribute('height',Math.round(vb.height*PZ))}",
  "function setPZ(z){const sv=pedb().querySelector('svg');if(!sv)return;const vb=sv.viewBox.baseVal;PZ=Math.max(.10,Math.min(2.5,z));sv.setAttribute('width',Math.round(vb.width*PZ));sv.setAttribute('height',Math.round(vb.height*PZ));pinH()}")
r(" b.addEventListener('pointermove',e=>{if(!dn)return;b.scrollLeft=cl-(e.clientX-sx);b.scrollTop=ct-(e.clientY-sy)});",
  " b.addEventListener('pointermove',e=>{if(!dn)return;b.scrollLeft=cl-(e.clientX-sx);b.scrollTop=ct-(e.clientY-sy)});\n b.addEventListener('scroll',pinH,{passive:true});")
r("'The whole tree','Emmett Stern and every ancestor found on both sides: his father’s line back to Drobin in Poland, his mother’s back to Boston, New Amsterdam and Scotland. Every generation is shown — nothing is hidden behind a click. Hover a name to light its line back to Emmett.'",
  "'The whole tree','Every ancestor found on both sides, from Emmett at the left back to Poland, Boston, New Amsterdam and Scotland. Nothing is hidden behind a click. Hover a name to light its line back to Emmett; drag to move; use Fit to see the whole shape.'")
open('app.html','w').write(s); print('patched')
