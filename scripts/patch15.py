f=open('fanrows.js').read()

# ---- ring captions: one set, not two, and only where there is room for them.
# Printed on both sides they ran together ("GREAT-GRANDPARENTSGRANDPARENTS").
old="""  let rings='';
  for(let d=1;d<=USE;d++){if(!used.has(d))continue;const rm=(r[d]+r[d+1])/2;
    rings+=`<text class="frg" x="${(cx-rm).toFixed(1)}" y="${(cy+15).toFixed(1)}" text-anchor="middle">${esc(GENSHORT[d]||(d+' back'))}</text>`
      +`<text class="frg" x="${(cx+rm).toFixed(1)}" y="${(cy+15).toFixed(1)}" text-anchor="middle">${esc(GENSHORT[d]||(d+' back'))}</text>`}
  rings+=`<line x1="${(PAD).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(W-PAD).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#E4E7EA" stroke-width="1"/>`;"""
assert f.count(old)==1
new="""  let rings='';
  /* one caption per ring, under the right half of the baseline, and only when
     the ring is wide enough to hold the word at the caption's own size */
  for(let d=1;d<=USE;d++){if(!used.has(d))continue;
    const t=GENSHORT[d]||(d+' back'),w=r[d+1]-r[d];
    if(w<t.length*5.6)continue;
    rings+=`<text class="frg" x="${(cx+(r[d]+r[d+1])/2).toFixed(1)}" y="${(cy+16).toFixed(1)}" text-anchor="middle">${esc(t)}</text>`}
  rings+=`<line x1="${PAD}" y1="${cy.toFixed(1)}" x2="${(W-PAD).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#E4E7EA" stroke-width="1"/>`;"""
f=f.replace(old,new)

# ---- the hub name was being clipped ("Laurence Marcus Ste..."): the half-disc
# is far wider than the measure it was given, so widen the measure.
old="""      const w=p.n.split(' ');const ln=[];let cur='';
      w.forEach(t=>{const t2=cur?cur+' '+t:t;if(t2.length<=13||!cur)cur=t2;else{ln.push(cur);cur=t}});if(cur)ln.push(cur);"""
assert f.count(old)==1
new="""      const w=p.n.split(' ');const ln=[];let cur='';
      w.forEach(t=>{const t2=cur?cur+' '+t:t;if(t2.length<=15||!cur)cur=t2;else{ln.push(cur);cur=t}});if(cur)ln.push(cur);"""
f=f.replace(old,new)

old="""      L.forEach((t,j)=>{lab+=`<text class="fnm inv" x="${cx}" y="${(y0+j*17+5).toFixed(1)}" text-anchor="middle" font-size="15">${esc(fit(t,r[1]*1.5,15))}</text>`});"""
assert f.count(old)==1
new="""      L.forEach((t,j)=>{lab+=`<text class="fnm inv" x="${cx}" y="${(y0+j*17+5).toFixed(1)}" text-anchor="middle" font-size="15">${esc(fit(t,r[1]*1.95,15))}</text>`});"""
f=f.replace(old,new)

# ---- names along the ring: wrap onto the surname rather than cutting it.
# "Marya Wachenbe..." and "Nussen Lewek Wachenb..." were losing the surname,
# which is the part that identifies the person.
old="""    const w=p.n.split(' '),first=w[0],rest=w.slice(1).join(' ');"""
assert f.count(old)==1
new="""    const w=p.n.split(' '),first=w[0];let rest=w.slice(1).join(' ');
    /* a long given name plus a long surname cannot share one line; keep the
       surname whole and let the middle names go */
    if(w.length>2&&rest.length>14)rest=w[w.length-1];"""
f=f.replace(old,new)

open('fanrows.js','w').write(f)
print('fanrows.js: captions, hub measure, surname wrap')
