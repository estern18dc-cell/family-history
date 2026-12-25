const GENSHORT=['You','Parents','Grandparents','Great-grandparents','2nd great','3rd great','4th great','5th great','6th great','7th great','8th great','9th great','10th great','11th great','12th great','13th great'];

/* A node tree of ancestors. A person with one known parent gets a dashed
   placeholder for the other, which is how the printed charts show a gap. */
function ancTree(root,MAXD,gaps){
  const seen=new Set();let gi=0;
  return (function build(id,d,path){
    const p=PEOPLE[id],rep=seen.has(id);seen.add(id);
    const me=path.concat(id);
    const n={id,p,d,rep,path:me,k:[]};
    if(rep||d>=MAXD)return n;
    const par=(p.par||[]).filter(q=>PEOPLE[q]);
    if(par.length===2)n.k=[build(par[0],d+1,me),build(par[1],d+1,me)];
    else if(par.length===1)n.k=gaps?[build(par[0],d+1,me),{gap:'Not yet found',d:d+1,id:'_g'+(gi++),k:[]}]
                                   :[build(par[0],d+1,me)];
    else if(gaps&&d===0)n.k=[{gap:'Father — not yet found',d:1,id:'_g'+(gi++),k:[]},{gap:'Mother — not yet found',d:1,id:'_g'+(gi++),k:[]}];
    return n;
  })(root,0,[]);
}

/* ================= FAN CHART — a 270° sweep, the gap at the foot
   carrying the ring captions ================= */
function fanSVG(root,MAXD){
  MAXD=MAXD||6;
  const SWEEP=180,A0=180;
  /* wider rings than the type strictly needs: the slack is what makes a
     two-line name legible once the whole chart is scaled to the page */
  const RW=[66,88,84,84,86,88,90,78,66,56,50,45,40,36];
  const FS=[17,16.5,15.5,14.5,13.5,12.5,11.5,10.5,9.5,9,8.5,8,7.5,7];
  const r=[0];for(let d=0;d<=MAXD;d++)r.push(r[d]+RW[d]);
  /* a slot per person, father 2i and mother 2i+1, so the ring stays in order */
  const nodes=[];const seen=new Set();
  (function w(id,d,i,path){
    if(!PEOPLE[id]||d>MAXD)return;
    const rep=seen.has(id);seen.add(id);const me=path.concat(id);
    nodes.push({id,p:PEOPLE[id],d,i,rep,path:me});
    if(rep)return;
    const par=(PEOPLE[id].par||[]).filter(q=>PEOPLE[q]);
    if(par[0])w(par[0],d+1,i*2,me);
    if(par[1])w(par[1],d+1,i*2+1,me);
  })(root,0,0,[]);
  const deep=nodes.reduce((m,n)=>Math.max(m,n.d),0);
  const USE=Math.min(MAXD,deep);
  const R=r[USE+1],PAD=16;
  const W=R*2+PAD*2,H=R+PAD*2+34,cx=W/2,cy=PAD+R;
  const rd=a=>a*Math.PI/180,pt=(a,rr)=>[cx+rr*Math.cos(rd(a)),cy+rr*Math.sin(rd(a))];
  const fit=(s,px,fs)=>{const n=Math.floor(px/(fs*.56));return s.length<=n?s:(n<4?'':s.slice(0,n-1)+'…')};
  let seg='',lab='';const used=new Set();
  nodes.forEach(n=>{
    const {d,i,p}=n;if(d>USE)return;used.add(d);
    const c=LC[p.line]||['#6B7785','#E1E6EA','#C3CCD4'],lk=p.lk||n.rep,fs=FS[d];
    const cls=`pbx${lk?' lk':''}${d===0?' rt':''}`;
    const aria=`${esc(p.n)}${p.dates?', '+esc(p.dates):''}${lk?', likely':''}`;
    if(d===0){
      const hr=r[1]-3;
      seg+=`<g class="${cls}" data-p="${n.id}" data-path="${n.path.join(' ')}" tabindex="0" role="button" aria-label="${aria}">`
        +`<path class="bx" d="M${(cx-hr).toFixed(1)} ${cy.toFixed(1)}A${hr} ${hr} 0 0 1 ${(cx+hr).toFixed(1)} ${cy.toFixed(1)}Z" fill="#1D2B36" stroke="#1D2B36" stroke-width="1.6"/></g>`;
      const w=p.n.split(' ');const ln=[];let cur='';
      w.forEach(t=>{const t2=cur?cur+' '+t:t;if(t2.length<=15||!cur)cur=t2;else{ln.push(cur);cur=t}});if(cur)ln.push(cur);
      const L=ln.slice(0,3),y0=cy-(r[1]-3)*.52-(L.length-1)*8;
      L.forEach((t,j)=>{lab+=`<text class="fnm inv" x="${cx}" y="${(y0+j*17+5).toFixed(1)}" text-anchor="middle" font-size="15">${esc(fit(t,r[1]*1.95,15))}</text>`});
      return;
    }
    const span=SWEEP/Math.pow(2,d),a0=A0+i*span,a1=a0+span,am=(a0+a1)/2,r0=r[d],r1=r[d+1];
    const [x0,y0]=pt(a0,r0),[x1,y1]=pt(a1,r0),[x2,y2]=pt(a1,r1),[x3,y3]=pt(a0,r1);
    const big=span>180?1:0;
    const dp=`M${x0.toFixed(2)} ${y0.toFixed(2)}A${r0} ${r0} 0 ${big} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
      +`L${x2.toFixed(2)} ${y2.toFixed(2)}A${r1} ${r1} 0 ${big} 0 ${x3.toFixed(2)} ${y3.toFixed(2)}Z`;
    seg+=`<g class="${cls}" data-p="${n.id}" data-path="${n.path.join(' ')}" tabindex="0" role="button" aria-label="${aria}">`
      +`<path class="bx" d="${dp}" fill="${lk?c[1]:'#fff'}" stroke="${c[0]}" stroke-width=".9"${lk?' stroke-dasharray="3 2"':''}/>`
      +`<path d="${dp}" fill="${c[0]}" opacity="${d<=3?.11:.06}" pointer-events="none"/></g>`;
    const rm=(r0+r1)/2,[px,py]=pt(am,rm);
    const arc=2*Math.PI*rm*span/360-7, radial=r1-r0-8;
    const w=p.n.split(' '),first=w[0];let rest=w.slice(1).join(' ');
    /* a long given name plus a long surname cannot share one line; keep the
       surname whole and let the middle names go */
    if(w.length>2&&rest.length>14)rest=w[w.length-1];
    if(arc>=44&&d<=4){                      /* wide enough to read along the ring */
      let rot=am+90;while(rot>90)rot-=180;while(rot<-90)rot+=180;
      lab+=`<g transform="translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${rot.toFixed(1)})" pointer-events="none">`
        +`<text class="fnm" text-anchor="middle" y="${rest?-4:(p.dates?-2:4)}" font-size="${fs}">${esc(fit(first,arc,fs))}</text>`
        +(rest?`<text class="fnm" text-anchor="middle" y="${fs*.78}" font-size="${fs}">${esc(fit(rest,arc,fs))}</text>`:'')
        +(p.dates?`<text class="fdt" text-anchor="middle" y="${rest?fs*1.72:fs*.95}" font-size="${(fs-2.5).toFixed(1)}">${esc(fit(p.dates,arc,fs-2.5))}</text>`:'')
        +`</g>`;
    }else{                                   /* narrow: read outward along the radius */
      /* the arc is what crowds a radial label, so the type shrinks to fit it
         and is left off entirely once it would be too small to read */
      const sz=Math.min(fs,arc*1.02);
      if(sz<4.6)return;
      let rot=am;if(am>90&&am<270)rot=am-180;
      const two=p.dates&&radial>=52&&arc>=2.0*sz;
      const short=p.n.length>24?first+' '+w.slice(-1):p.n;
      lab+=`<g transform="translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${rot.toFixed(1)})" pointer-events="none">`
        +`<text class="fnm" text-anchor="middle" y="${two?-2.5:sz*.36}" font-size="${sz.toFixed(1)}">${esc(fit(short,radial,sz))}</text>`
        +(two?`<text class="fdt" text-anchor="middle" y="${(sz*.95).toFixed(1)}" font-size="${(sz-1.6).toFixed(1)}">${esc(fit(p.dates,radial,sz-1.6))}</text>`:'')
        +`</g>`;
    }
  });
  /* the ring captions live in the empty wedge at the foot */
  let rings='';
  /* one caption per ring, under the right half of the baseline, and only when
     the ring is wide enough to hold the word at the caption's own size */
  for(let d=1;d<=USE;d++){if(!used.has(d))continue;
    const t=GENSHORT[d]||(d+' back'),w=r[d+1]-r[d];
    if(w<t.length*5.6)continue;
    rings+=`<text class="frg" x="${(cx+(r[d]+r[d+1])/2).toFixed(1)}" y="${(cy+16).toFixed(1)}" text-anchor="middle">${esc(t)}</text>`}
  rings+=`<line x1="${PAD}" y1="${cy.toFixed(1)}" x2="${(W-PAD).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#E4E7EA" stroke-width="1"/>`;
  return `<svg class="ped fanch" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">`
    +`<g>${seg}</g><g>${lab}</g><g>${rings}</g>`
    +`<text class="fcap" x="${cx}" y="${(H-8).toFixed(1)}" text-anchor="middle">Each ring is one generation further back. Click any segment.</text></svg>`;
}

/* ================= ROWS — the printed pattern: you at the foot,
   each generation a row above, couples bracketed ================= */
function rowsSVG(root,MAXD){
  MAXD=MAXD===undefined?5:MAXD;
  const BW=132,BH=72,GAPX=16,ROWH=136,PADX=118,PADY=22,LAB=30;
  const T=ancTree(root,MAXD,true);
  let x=0,deep=0;
  (function place(n){if(n.d>deep)deep=n.d;
    if(!n.k.length){n.x=x;x+=BW+GAPX}
    else{n.k.forEach(place);n.x=(n.k[0].x+n.k[n.k.length-1].x)/2}})(T);
  const W=x+PADX+GAPX*2, H=(deep+1)*ROWH+PADY*2;
  const Y=d=>PADY+(deep-d)*ROWH;
  let box='',lines='',rowl='';
  (function draw(n){
    const y=Y(n.d),bx=PADX+n.x;
    if(n.k.length){
      const yb=y, mid=bx+BW/2;
      const xs=n.k.map(c=>PADX+c.x+BW/2);
      const bar=y-26;
      lines+=`<path class="rln" d="M${mid.toFixed(1)} ${yb}V${bar}"/>`;
      lines+=`<path class="rln" d="M${Math.min(...xs).toFixed(1)} ${bar}H${Math.max(...xs).toFixed(1)}"/>`;
      n.k.forEach(c=>{const cx2=PADX+c.x+BW/2;lines+=`<path class="rln" d="M${cx2.toFixed(1)} ${bar}V${Y(c.d)+BH}"/>`;draw(c)});
    }
    if(n.gap){
      box+=`<g class="gap"><rect x="${bx.toFixed(1)}" y="${y}" width="${BW}" height="${BH}" rx="3" fill="none" stroke="#C2CCD3" stroke-width="1.1" stroke-dasharray="5 4"/>`
        +`<text class="rgap" x="${(bx+BW/2).toFixed(1)}" y="${y+BH/2+4}" text-anchor="middle">${esc(n.gap)}</text></g>`;
      return;
    }
    const p=n.p,c=LC[p.line]||['#6B7785','#E1E6EA','#C3CCD4'],lk=p.lk||n.rep,rt=n.d===0;
    const dts=String(p.dates||'').split(/[–—]/);
    const bth=(dts[0]||'').trim(),dth=(dts[1]||'').trim();
    box+=`<g class="pbx${lk?' lk':''}${rt?' rt':''}" data-p="${n.id}" data-path="${n.path.join(' ')}" tabindex="0" role="button" aria-label="${esc(p.n)}${p.dates?', '+esc(p.dates):''}${lk?', likely':''}">`
      +`<rect class="bx" x="${bx.toFixed(1)}" y="${y}" width="${BW}" height="${BH}" rx="3" fill="${rt?'#1D2B36':(lk?c[1]:'#fff')}" stroke="${rt?'#1D2B36':c[0]}" stroke-width="${rt?1.6:1.1}"${lk&&!rt?' stroke-dasharray="3 2"':''}/>`
      +`<rect x="${bx.toFixed(1)}" y="${y}" width="${BW}" height="3.5" rx="1.5" fill="${c[0]}"/>`;
    const wr=p.n.length>18?p.n.split(' ')[0]+' '+p.n.split(' ').slice(-1):p.n;
    box+=`<text class="rnm" x="${(bx+BW/2).toFixed(1)}" y="${y+20}" text-anchor="middle">${esc(wr.length>20?wr.slice(0,19)+'…':wr)}</text>`;
    if(n.rep)box+=`<text class="rdt" x="${(bx+BW/2).toFixed(1)}" y="${y+40}" text-anchor="middle">appears twice</text>`;
    else if(bth||dth){
      if(bth)box+=`<text class="rdt" x="${(bx+8).toFixed(1)}" y="${y+40}"><tspan class="rk">B:</tspan> ${esc(bth.slice(0,17))}</text>`;
      if(dth)box+=`<text class="rdt" x="${(bx+8).toFixed(1)}" y="${y+55}"><tspan class="rk">D:</tspan> ${esc(dth.slice(0,17))}</text>`;
    }else if(p.rel)box+=`<text class="rdt" x="${(bx+BW/2).toFixed(1)}" y="${y+42}" text-anchor="middle">${esc(p.rel.length>19?p.rel.slice(0,18)+'…':p.rel)}</text>`;
    box+=`</g>`;
  })(T);
  for(let d=0;d<=deep;d++)
    rowl+=`<text class="rgl" x="14" y="${(Y(d)+BH/2+3).toFixed(1)}">${esc(GENSHORT[d]||(d+' back'))}</text>`
      +`<line x1="14" y1="${(Y(d)+BH/2+12).toFixed(1)}" x2="${PADX-18}" y2="${(Y(d)+BH/2+12).toFixed(1)}" stroke="#E2E8EC"/>`;
  return `<svg class="ped rowsch" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`
    +`<g>${rowl}</g><g>${lines}</g>${box}</svg>`;
}
