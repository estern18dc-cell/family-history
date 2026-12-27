import io
s=io.open('app.html',encoding='utf8').read()

old = """ const vis=g.filter(c=>c.x>-40&&c.y>-40&&c.x<svg.clientWidth+40&&c.y<svg.clientHeight+40),kept=[];
 vis.forEach(c=>{c.t=PL[c.ks[0]][0].replace(/, .*/,'')+(c.ks.length>1?' +'+(c.ks.length-1):'');
  const w=c.t.length*6.6+8,bx={l:c.x-w/2,r:c.x+w/2,t:c.y+14,b:c.y+33};
  c.lab=!kept.some(k=>bx.l<k.r&&bx.r>k.l&&bx.t<k.b&&bx.b>k.t);
  if(c.lab)kept.push(bx)});
 $('#pins').innerHTML=vis.map(c=>`<button class="pin${c.lab?'':' nl'}" style="left:${c.x}px;top:${c.y}px" data-pl="${c.ks}" title="${esc(c.t)}"><b>${c.n}</b><span>${esc(c.t)}</span></button>`).join('')}"""
assert s.count(old)==1, 'pin block not found once'

new = """ const vis=g.filter(c=>c.x>-40&&c.y>-40&&c.x<svg.clientWidth+40&&c.y<svg.clientHeight+40);
 const W=svg.clientWidth,hit=(a,b)=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t;
 // seed with every pin's own disc, so a name never runs under a dot
 const kept=vis.map(c=>({l:c.x-19,r:c.x+19,t:c.y-19,b:c.y+19}));
 vis.forEach(c=>{c.t=PL[c.ks[0]][0].replace(/, .*/,'')+(c.ks.length>1?' +'+(c.ks.length-1):'');
  const w=c.t.length*6.6+8;let bx={l:c.x-w/2,r:c.x+w/2,t:c.y+14,b:c.y+33};
  // a name at the edge slides inward rather than being cut off
  c.dx=bx.l<3?3-bx.l:bx.r>W-3?W-3-bx.r:0;bx.l+=c.dx;bx.r+=c.dx;
  c.lab=!kept.some(k=>hit(bx,k));
  if(c.lab)kept.push(bx)});
 $('#pins').innerHTML=vis.map(c=>`<button class="pin${c.lab?'':' nl'}" style="left:${c.x}px;top:${c.y}px" data-pl="${c.ks}" title="${esc(c.t)}"><b>${c.n}</b><span style="transform:translateX(${c.dx}px)">${esc(c.t)}</span></button>`).join('')}"""
s=s.replace(old,new)

io.open('app.html','w',encoding='utf8').write(s)
print('patched ok')
