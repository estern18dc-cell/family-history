f=open('fanrows.js').read()

# ---- a 180 degree sweep: ancestors fan upward from a hub on the baseline.
# A landscape screen is about 16:9, and a semicircle is 2:1, so this uses the
# width that the 270 degree version left empty and roughly doubles the radius.
old="  const SWEEP=270,A0=135;"
assert f.count(old)==1
f=f.replace(old,"  const SWEEP=180,A0=180;")

# the canvas: 2R wide, R tall, hub on the baseline
old="""  const R=r[USE+1],PAD=16;
  const W=R*2+PAD*2,H=R*2+PAD*2+26,cx=W/2,cy=PAD+R;"""
assert f.count(old)==1
new="""  const R=r[USE+1],PAD=16;
  const W=R*2+PAD*2,H=R+PAD*2+34,cx=W/2,cy=PAD+R;"""
f=f.replace(old,new)

# ring captions: the old ones sat in the empty wedge at the foot, which no
# longer exists. Put them under the baseline, left of the hub, one per ring.
old="""  let rings='';
  for(let d=1;d<=USE;d++){if(!used.has(d))continue;const rm=(r[d]+r[d+1])/2;
    rings+=`<text class="frg" x="${cx}" y="${(cy+rm+3).toFixed(1)}" text-anchor="middle">${esc(GENSHORT[d]||(d+' back'))}</text>`}"""
assert f.count(old)==1
new="""  let rings='';
  for(let d=1;d<=USE;d++){if(!used.has(d))continue;const rm=(r[d]+r[d+1])/2;
    rings+=`<text class="frg" x="${(cx-rm).toFixed(1)}" y="${(cy+15).toFixed(1)}" text-anchor="middle">${esc(GENSHORT[d]||(d+' back'))}</text>`
      +`<text class="frg" x="${(cx+rm).toFixed(1)}" y="${(cy+15).toFixed(1)}" text-anchor="middle">${esc(GENSHORT[d]||(d+' back'))}</text>`}
  rings+=`<line x1="${(PAD).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(W-PAD).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#E4E7EA" stroke-width="1"/>`;"""
f=f.replace(old,new)

# the root: a half-disc sitting on the baseline, not a full circle
old="""      seg+=`<g class="${cls}" data-p="${n.id}" data-path="${n.path.join(' ')}" tabindex="0" role="button" aria-label="${aria}">`
        +`<circle class="bx" cx="${cx}" cy="${cy}" r="${r[1]-3}" fill="#1D2B36" stroke="#1D2B36" stroke-width="1.6"/></g>`;"""
assert f.count(old)==1
new="""      const hr=r[1]-3;
      seg+=`<g class="${cls}" data-p="${n.id}" data-path="${n.path.join(' ')}" tabindex="0" role="button" aria-label="${aria}">`
        +`<path class="bx" d="M${(cx-hr).toFixed(1)} ${cy.toFixed(1)}A${hr} ${hr} 0 0 1 ${(cx+hr).toFixed(1)} ${cy.toFixed(1)}Z" fill="#1D2B36" stroke="#1D2B36" stroke-width="1.6"/></g>`;"""
f=f.replace(old,new)

# and its label sits inside that half-disc, above the baseline
old="""      const L=ln.slice(0,3),y0=cy-(L.length-1)*8.5;
      L.forEach((t,j)=>{lab+=`<text class="fnm inv" x="${cx}" y="${(y0+j*17+5).toFixed(1)}" text-anchor="middle" font-size="15">${esc(fit(t,118,15))}</text>`});"""
assert f.count(old)==1
new="""      const L=ln.slice(0,3),y0=cy-(r[1]-3)*.52-(L.length-1)*8;
      L.forEach((t,j)=>{lab+=`<text class="fnm inv" x="${cx}" y="${(y0+j*17+5).toFixed(1)}" text-anchor="middle" font-size="15">${esc(fit(t,r[1]*1.5,15))}</text>`});"""
f=f.replace(old,new)

# the standing caption moves to the baseline's right end so it clears the rings
old="""    +`<text class="fcap" x="${cx}" y="${(H-7).toFixed(1)}" text-anchor="middle">Each ring is one generation further back. Click any segment.</text></svg>`;"""
assert f.count(old)==1
new="""    +`<text class="fcap" x="${cx}" y="${(H-8).toFixed(1)}" text-anchor="middle">Each ring is one generation further back. Click any segment.</text></svg>`;"""
f=f.replace(old,new)

open('fanrows.js','w').write(f)
print('fanrows.js: 180 degree sweep')
