import io
s=io.open('app.html',encoding='utf8').read()

# --- replace the whole pin-drawing block -------------------------
start=s.index(" const vis=g.filter(c=>c.x>-40")
end=s.index(".join('')}",start)+len(".join('')}")
old=s[start:end]
assert old.count('#pins')==1, 'unexpected block'

new = """ const vis=g.filter(c=>c.x>-40&&c.y>-40&&c.x<svg.clientWidth+40&&c.y<svg.clientHeight+40);
 const W=svg.clientWidth,hit=(a,b)=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t;
 // every pin's disc is an obstacle, so a name never runs under a dot
 const kept=vis.map(c=>({l:c.x-17,r:c.x+17,t:c.y-17,b:c.y+17}));
 // four places to try, in order: under, over, right, left. Busiest pin picks first.
 const slots=(x,y,w)=>[['b',{l:x-w/2,r:x+w/2,t:y+18,b:y+35}],['a',{l:x-w/2,r:x+w/2,t:y-35,b:y-18}],
                       ['r',{l:x+22,r:x+22+w,t:y-9,b:y+8}],['l',{l:x-22-w,r:x-22,t:y-9,b:y+8}]];
 vis.forEach(c=>{c.t=PL[c.ks[0]][0].replace(/, .*/,'')+(c.ks.length>1?' +'+(c.ks.length-1):'');
  const w=c.t.length*6.6+8;c.lab=0;
  for(const [pos,bx] of slots(c.x,c.y,w)){
   const d=bx.l<3?3-bx.l:bx.r>W-3?W-3-bx.r:0;      // slide a name at the edge inward
   const t={l:bx.l+d,r:bx.r+d,t:bx.t,b:bx.b};
   if(kept.some(k=>hit(t,k)))continue;
   c.lab=1;c.pos=pos;c.dx=d;kept.push(t);break}});
 const LS={b:c=>`left:50%;top:100%;margin-top:3px;transform:translateX(calc(-50% + ${c.dx}px))`,
           a:c=>`left:50%;bottom:100%;margin-bottom:3px;transform:translateX(calc(-50% + ${c.dx}px))`,
           r:c=>`left:100%;top:50%;margin-left:5px;transform:translateY(-50%)`,
           l:c=>`right:100%;top:50%;margin-right:5px;transform:translateY(-50%)`};
 $('#pins').innerHTML=vis.map(c=>`<button class="pin${c.lab?'':' nl'}" style="left:${c.x}px;top:${c.y}px" data-pl="${c.ks}" title="${esc(c.t)}"><b>${c.n}</b><span style="${c.lab?LS[c.pos](c):''}">${esc(c.t)}</span></button>`).join('')}"""
s=s[:start]+new+s[end:]

# --- the span is now positioned, not stacked ---------------------
old_css=""".pin{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center}"""
assert s.count(old_css)==1, 'pin css not found once'
s=s.replace(old_css,""".pin{position:absolute;transform:translate(-50%,-50%)}""")

old_span=""".pin.nl span{display:none}.pin span{font-size:12.5px;white-space:nowrap;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff;margin-top:2px}"""
assert s.count(old_span)==1, 'pin span css not found once'
s=s.replace(old_span,""".pin.nl span{display:none}.pin span{position:absolute;font-size:12.5px;white-space:nowrap;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff;pointer-events:none}""")

io.open('app.html','w',encoding='utf8').write(s)
print('patched ok')
