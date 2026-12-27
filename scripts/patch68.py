import io,re
s=io.open('app.html',encoding='utf8').read()

# ---------------------------------------------------------------
# 1. Pins: keep a label only where it does not collide with one
#    already kept. Pins are in descending order of event count, so
#    the busiest place keeps its name and the quiet ones give way.
# ---------------------------------------------------------------
old_pins = """ $('#pins').innerHTML=g.filter(c=>c.x>-40&&c.y>-40&&c.x<svg.clientWidth+40&&c.y<svg.clientHeight+40).map(c=>{const ny=0;return `<button class="pin" style="left:${c.x}px;top:${c.y}px" data-pl="${c.ks}"><b>${c.n}</b><span>${esc(ny?'New York area':PL[c.ks[0]][0].replace(/, .*/,'')+(c.ks.length>1?' +'+(c.ks.length-1):''))}</span></button>`}).join('')}"""
assert s.count(old_pins)==1, 'pin markup not found once'
new_pins = """ const vis=g.filter(c=>c.x>-40&&c.y>-40&&c.x<svg.clientWidth+40&&c.y<svg.clientHeight+40),kept=[];
 vis.forEach(c=>{c.t=PL[c.ks[0]][0].replace(/, .*/,'')+(c.ks.length>1?' +'+(c.ks.length-1):'');
  const w=c.t.length*6.6+8,bx={l:c.x-w/2,r:c.x+w/2,t:c.y+14,b:c.y+33};
  c.lab=!kept.some(k=>bx.l<k.r&&bx.r>k.l&&bx.t<k.b&&bx.b>k.t);
  if(c.lab)kept.push(bx)});
 $('#pins').innerHTML=vis.map(c=>`<button class="pin${c.lab?'':' nl'}" style="left:${c.x}px;top:${c.y}px" data-pl="${c.ks}" title="${esc(c.t)}"><b>${c.n}</b><span>${esc(c.t)}</span></button>`).join('')}"""
s=s.replace(old_pins,new_pins)

# ---------------------------------------------------------------
# 2. Views. "Everything" was hard-coded to longitude -117..+4,
#    which dropped sixteen places off the map -- every Polish town
#    among them, so a whole side of the family was invisible on it.
#    Compute it from the places themselves, and add the two regions
#    the family actually came from.
# ---------------------------------------------------------------
old_go = """const go=g=>box({all:[-117,16,4,56],ne:[-73.9,40.6,-70.4,43.2],ma:[-77.5,38.3,-73.3,41.1]}[g]);"""
assert s.count(old_go)==1, 'go() not found once'
new_go = """const bounds=(f,pad)=>{const p=act.map(k=>PL[k]).filter(f);const la=p.map(x=>x[1]),lo=p.map(x=>x[2]);
 return [Math.min(...lo)-pad,Math.min(...la)-pad,Math.max(...lo)+pad,Math.max(...la)+pad]};
const go=g=>box({all:bounds(()=>1,3),
 gb:bounds(p=>p[2]>-11&&p[2]<2.2&&p[1]>49,1.2),
 pl:bounds(p=>p[2]>14,1.2),
 ne:[-73.9,40.6,-70.4,43.2],ma:[-77.5,38.3,-73.3,41.1]}[g]);"""
s=s.replace(old_go,new_go)

old_btn = """<button data-g="all">Everything</button>"""
assert s.count(old_btn)==1, 'Everything button not found once'
new_btn = """<button data-g="gb">Britain</button><button data-g="pl">Poland</button><button data-g="all">Everything</button>"""
s=s.replace(old_btn,new_btn)

# ---------------------------------------------------------------
# 3. CSS for a pin whose label was suppressed.
# ---------------------------------------------------------------
old_css = """.pin span{font-size:12.5px;"""
assert s.count(old_css)==1, 'pin span css not found once'
s=s.replace(old_css,""".pin.nl span{display:none}.pin span{font-size:12.5px;""")

io.open('app.html','w',encoding='utf8').write(s)
print('patched ok')
