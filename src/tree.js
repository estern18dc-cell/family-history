const GEN=['You','Parents','Grandparents','Great-grandparents','2nd great-grandparents','3rd great','4th great','5th great','6th great','7th great','8th great','9th great','10th great','11th great','12th great','13th great'];
function treeSVG(root,LIMIT){
  const ROW=34,BW=184,BH=26,COLW=212,PADX=26,PADY=58;
  const seen=new Set();
  const build=(id,path)=>{const p=PEOPLE[id],rep=seen.has(id);seen.add(id);
    const me=path.concat(id);
    const stop=rep||(LIMIT!==undefined&&path.length>=LIMIT);
    return {id,p,rep,path:me,k:stop?[]:(p.par||[]).filter(q=>PEOPLE[q]).map(q=>build(q,me))}};
  const T=build(root,[]);
  let y=0,maxd=0;
  (function place(n,d){n.d=d;if(d>maxd)maxd=d;
    if(!n.k.length){n.y=y;y+=ROW}else{n.k.forEach(c=>place(c,d+1));n.y=(n.k[0].y+n.k[n.k.length-1].y)/2}})(T,0);
  // the root's brothers and sisters sit beside it, so the immediate family is in the picture
  const rp=(PEOPLE[root].par||[]).filter(q=>PEOPLE[q]);
  const sibs=rp.length?Object.keys(PEOPLE).filter(k=>{if(k===root)return false;const q=(PEOPLE[k].par||[]).filter(z=>PEOPLE[z]);
    return q.length===rp.length&&q.every(z=>rp.includes(z))}):[];
  let H=Math.max(y+sibs.length*ROW,ROW)+PADY+16, W=(maxd+1)*COLW+PADX*2;
  const X=d=>PADX+d*COLW, Y=n=>PADY+n.y;
  let o='',lines='',hd='';
  for(let d=0;d<=maxd;d++) hd+=`<text class="gh" x="${X(d)}" y="32">${esc(GEN[d]||(d+' back'))}</text>`;
  (function draw(n){
    const x=X(n.d),yy=Y(n);
    n.k.forEach(c=>{const cx=X(c.d),cy=Y(c),mx=x+BW+(COLW-BW)/2;
      lines+=`<path class="pln" d="M${x+BW} ${(yy+BH/2).toFixed(1)}H${mx}V${(cy+BH/2).toFixed(1)}H${cx}"/>`;draw(c)});
    const p=n.p,c=(LC[p.line])||['#6B7785','#E1E6EA','#C3CCD4'],lk=p.lk||n.rep;
    const nm=p.n.length>28?p.n.slice(0,27)+'…':p.n;
    const dt=n.rep?'repeated above':(p.dates||'');
    const isroot=n.d===0;
    o+=`<g class="pbx${lk?' lk':''}${isroot?' rt':''}" data-p="${n.id}" data-path="${n.path.join(' ')}" tabindex="0" role="button" aria-label="${esc(p.n)}${p.dates?', '+esc(p.dates):''}${p.rel?', '+esc(p.rel):''}${lk?', likely':''}">`
     +`<rect class="bx" x="${x}" y="${yy}" width="${BW}" height="${BH}" rx="4" fill="${isroot?'#1D2B36':(lk?c[1]:'#fff')}" stroke="${isroot?'#1D2B36':c[0]}" stroke-width="${isroot?1.6:1.2}"${lk&&!isroot?' stroke-dasharray="3 2"':''}/>`
     +`<rect x="${x}" y="${yy}" width="4" height="${BH}" rx="2" fill="${c[0]}"/>`
     +`<text class="pnm" x="${x+11}" y="${yy+(dt?11.5:17)}">${esc(nm)}</text>`
     +(dt?`<text class="pdt" x="${x+11}" y="${yy+21.5}">${esc(dt)}</text>`:'')
     +`</g>`;
  })(T);
  if(!rp.length){const mx=X(0)+BW+(COLW-BW)/2, ry=Y(T)+BH/2;
    [['Father — not yet found',-ROW],['Mother — not yet found',ROW]].forEach(([lab,dy])=>{
      const gy=Y(T)+dy;
      lines+=`<path class="pln" d="M${X(0)+BW} ${ry.toFixed(1)}H${mx}V${(gy+BH/2).toFixed(1)}H${X(1)}"/>`;
      o+=`<g class="gap"><rect x="${X(1)}" y="${gy}" width="${BW}" height="${BH}" rx="4" fill="none" stroke="#B4C0C8" stroke-width="1.1" stroke-dasharray="4 3"/>`
       +`<text class="pgap" x="${X(1)+11}" y="${gy+17}">${esc(lab)}</text></g>`});
    maxd=Math.max(maxd,1);}
  if(sibs.length){const mx=X(0)+BW+(COLW-BW)/2, ry=Y(T)+BH/2;
    let low=ry;
    sibs.forEach((k,i)=>{const p=PEOPLE[k],sy=Y(T)+(i+1)*ROW,c=LC[p.line]||['#6B7785','#E1E6EA','#C3CCD4'];
      low=sy+BH/2;
      lines+=`<path class="pln" d="M${X(0)+BW} ${(sy+BH/2).toFixed(1)}H${mx}"/>`;
      o+=`<g class="pbx sib" data-p="${k}" data-path="${k}" tabindex="0" role="button" aria-label="${esc(p.n)}${p.rel?', '+esc(p.rel):''}">`
       +`<rect class="bx" x="${X(0)}" y="${sy}" width="${BW}" height="${BH}" rx="4" fill="#fff" stroke="${c[0]}" stroke-width="1.2"/>`
       +`<rect x="${X(0)}" y="${sy}" width="4" height="${BH}" rx="2" fill="${c[0]}"/>`
       +`<text class="pnm" x="${X(0)+11}" y="${sy+(p.dates?11.5:17)}">${esc(p.n.length>28?p.n.slice(0,27)+'…':p.n)}</text>`
       +(p.dates?`<text class="pdt" x="${X(0)+11}" y="${sy+21.5}">${esc(p.dates)}</text>`:'')+`</g>`});
    lines+=`<path class="pln" d="M${mx} ${ry.toFixed(1)}V${low.toFixed(1)}"/>`;}
  W=(maxd+1)*COLW+PADX*2; H=Math.max(H,PADY+Y(T)+2*ROW+40);
  return `<svg class="ped" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><g>${lines}</g>${o}<g class="ghs"><rect x="0" y="0" width="${W}" height="42" fill="#F4F7F8"/><line x1="0" y1="42" x2="${W}" y2="42" stroke="#DCE4E8"/>${hd}</g></svg>`;
}
