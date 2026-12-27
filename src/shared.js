const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const LC={gq:['#4C5B69','#DFE4E9','#BFC9D2'],mh:['#9B5F2E','#F2E2D0','#E4C3A4'],bk:['#44688A','#D9E4EF','#B2C7DD'],el:['#3F7A5E','#D6E8DF','#AED1C1'],hb:['#7B3F6B','#EFDCEA','#DDBAD3'],sp:['#5F8A3A','#DEEBD2','#BFD9A8'],sm:['#39507A','#DBE2EF','#B4C1DC'],dv:['#6E4B2A','#EFE0CE','#DCC0A0'],st:['#C98A2B','#F4E3C4','#EBC98A'],mk:['#A8475A','#F0D5DA','#E3AFB9'],wb:['#2F7F86','#CFE6E7','#A6D2D4'],sz:['#4F7D45','#D9E8D3','#B9D6AE'],gu:['#5A62A8','#DEE0F2','#B9BEE6'],go:['#8B5A9E','#EBDFF0','#D6B9E0'], h:['#A8475A','#F0D5DA','#E3AFB9'],g:['#6B7785','#E1E6EA','#C3CCD4'],t:['#2F7F86','#CFE6E7','#A6D2D4'],v:['#B5622B','#F5DDCB','#EDBE9C'],f:['#C98A2B','#F4E3C4','#EBCF95'],b:['#4F7D45','#D9E8D3','#B9D6AE'],y:['#5A62A8','#DEE0F2','#BCC1E8'],a:['#8B5A9E','#EBDFF0','#D6B9E0'],k:['#7E7A2E','#ECEAC8','#D8D495'],w:['#2E5E8C','#D6E3F0','#A9C6E2'],m:['#2F7F62','#D2E9DF','#A5D3BF'],l:['#A8622B','#F6DFCE','#EDC3A0'],o:['#6B7785','#E1E6EA','#C3CCD4'],tm:['#7A4FA3','#E8DCF3','#CDB4E4'],gd:['#9C4B36','#F3DCD5','#E3B5A7'],mc:['#3F6E4E','#D7E8DC','#AFCDB9']};
const LN={gq:'Poole, Shipley and Sharpless',o:'Married into the family',mh:'Mahon and Goodman',bk:'Baker and Little',el:'Ellison, Cook and Loughridge',hb:'Halbert, Hill and Winston',sp:'Speas and Shore',sm:'Sommers',dv:'Davis',st:'Stern',mk:'Markusfeld',wb:'Weichenberg',sz:'Szlengel',gu:'Gutsztadt',go:'Goldszlak', h:'Homans',g:'Gunnison',t:'Houston and Truxtun',v:'Vanderpool',f:'Tiffany',b:'Bennett and Hine',y:'Hellyar and Howe',a:'Blanchard and Barton',k:'Merrick',w:'Thompson and Steenrod',m:'Morgan and Hoyt',l:'Livingston, Lewis and Schuyler',tm:'Thomson',gd:'Gordon and Cox',mc:'McClendon and Kirby'};
const VN={ok:'Confirmed',likely:'Likely',no:'Unproven'};
const link=s=>esc(s).replace(/https?:\/\/[^\s)]+/g,u=>{const t=u.match(/[.,;?]+$/);const c=t?u.slice(0,-t[0].length):u;return `<a href="${c}" target="_blank" rel="noopener">${c}</a>${t?t[0]:''}`});
const note=k=>NOTES[k]||OTHER[k];
const prose=t=>esc(t).replace(/\s*\{[^}]+\}/g,'').replace(/&lt;(\/?(?:i|b|em|strong))>/g,'<$1>');
const srcURL=k=>{const m=String(note(k)||'').match(/https?:\/\/[^\s)"'<>]+/);return m?m[0].replace(/[.,;?]+$/,''):''};
const cparts=t=>{const o=[];let b='',q=false;
 for(const c of t){if(c==='“'||c==='”'||c==='"')q=!q;
  if(c===','&&!q){o.push(b.trim());b=''}else b+=c}
 if(b.trim())o.push(b.trim());return o};
const srcName=k=>{let t=String(note(k)||'').replace(/<[^>]*>/g,' ').replace(/\s*\(https?:\/\/[^)]*\)?/g,'').replace(/https?:\/\/\S+/g,'').replace(/\s+/g,' ').trim();
 const m=t.match(/^[“"]([^”"]{4,})[”"]/);
 if(m)t=m[1];
 else{const p=cparts(t);t=p[0]||t;let i=1;while(t.length<34&&p[i]){t+=', '+p[i];i++}}
 t=t.split(' (')[0].replace(/[.,;:\s]+$/,'');
 if(t.length>58)t=t.slice(0,57)+'…';
 if((t.match(/[“”"]/g)||[]).length%2)t=t.replace(/[“”"]/g,'');
 return t.replace(/\s+([,…])/g,'$1').trim()};
const srcHost=u=>{const p=u.replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[?#]/)[0].split('/').filter(Boolean);
 let t=p[0]||u;if(p.length>1){let l=decodeURIComponent(p[p.length-1]);if(l.length>34)l=l.slice(0,33)+'…';t+='/'+l}
 return t};
const srcOne=k=>{const u=srcURL(k);return u?`<a class="fn" href="${u}" target="_blank" rel="noopener">${esc(srcHost(u))}</a>`:''};
const bioCites=p=>{const o=[];String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>o.push(x.trim())));return o};
const cites=c=>{if(!(c||[]).length)return '';const seen=new Set(),out=[];
 [...new Set(c.map(String))].forEach(k=>{const u=srcURL(k);if(!u||seen.has(u))return;seen.add(u);out.push(srcOne(k))});
 return out.length?`<span class="cites">${out.join(' · ')}</span>`:''};
function wedge(cx,cy,r0,r1,a0,a1){const p=(r,a)=>[cx+r*Math.sin(a),cy-r*Math.cos(a)].map(v=>v.toFixed(1)).join(' ');return `M${p(r0,a0)}L${p(r1,a0)}A${r1} ${r1} 0 ${+(a1-a0>Math.PI)} 1 ${p(r1,a1)}L${p(r0,a1)}A${r0} ${r0} 0 ${+(a1-a0>Math.PI)} 0 ${p(r0,a0)}Z`}
const RINGS=5,CR=88,R=[88,192,300,408,520,634];
const MW=8000,merc=(a,b)=>[(b+180)/360*MW,MW/2-(MW/(2*Math.PI))*Math.log(Math.tan(Math.PI/4+a*Math.PI/360))];
const placeEv=k=>EV.filter(e=>e[5]===k);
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
