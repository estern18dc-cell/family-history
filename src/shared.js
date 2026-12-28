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
/* FULL TREE — left to right, every ancestor. Names wrap instead of being cut,
   and each branch reserves the height its own boxes need, so nothing overlaps. */
function treeSVG(root,LIMIT){
  const BW=208,COLW=244,GAP=10,PADX=24,PADY=58,LH=17,WRAP=23;
  const off=root==='emmett'?0:2;
  const gen=d=>{const i=d+off;return GEN[i]||((i-2)+'th great')};
  const wrap=s=>{const o=[];let c='';s.split(' ').forEach(w=>{const t=c?c+' '+w:w;if(c&&t.length>WRAP){o.push(c);c=w}else c=t});if(c)o.push(c);return o};
  const size=n=>{n.ln=wrap(n.p.n);n.dt=n.rep?'shown elsewhere in this tree':(n.p.dates||'');n.dl=n.dt?wrap(n.dt):[];n.h=14+n.ln.length*LH+n.dl.length*15;return n};
  const seen=new Set();let maxd=0;
  const build=(id,path)=>{const p=PEOPLE[id],rep=seen.has(id);seen.add(id);
    const me=path.concat(id),d=path.length;if(d>maxd)maxd=d;
    const par=(p.par||[]).filter(q=>PEOPLE[q]);
    const stop=rep||(LIMIT!==undefined&&d>=LIMIT);
    const n=size({id,p,rep,d,path:me});
    n.more=!rep&&stop&&par.length>0;
    n.k=stop?[]:par.map(q=>build(q,me));
    n.sum=n.k.reduce((a,c)=>a+c.tot,0);n.tot=Math.max(n.h+GAP,n.sum);return n};
  const T=build(root,[]);
  (function place(n,top){let y=top+(n.tot-n.sum)/2;n.k.forEach(c=>{place(c,y);y+=c.tot});
    const mid=n.k.length?(n.k[0].cy+n.k[n.k.length-1].cy)/2:top+n.tot/2;
    n.cy=Math.max(top+n.h/2,Math.min(top+n.tot-n.h/2,mid))})(T,PADY);
  const X=d=>PADX+d*COLW;let o='',lines='',H=PADY+T.tot+20;
  const box=(n,cls)=>{const x=X(n.d),y=n.cy-n.h/2,p=n.p,c=LC[p.line]||['#6B7785','#E1E6EA','#C3CCD4'],rt=cls===' rt',lk=(p.lk||n.rep)&&!rt;
    let ty=y+7+12.5,t='';
    n.ln.forEach(s=>{t+=`<text class="tnm" x="${x+14}" y="${ty.toFixed(1)}">${esc(s)}</text>`;ty+=LH});ty-=1.5;
    n.dl.forEach(s=>{t+=`<text class="tdt" x="${x+14}" y="${ty.toFixed(1)}">${esc(s)}</text>`;ty+=15});
    o+=`<g class="pbx${lk?' lk':''}${cls}" data-p="${n.id}" data-path="${n.path.join(' ')}" tabindex="0" role="button" aria-label="${esc(p.n)}${p.dates?', '+esc(p.dates):''}${p.rel?', '+esc(p.rel):''}${lk&&p.lk?', likely':''}">`
     +`<rect class="bx" x="${x}" y="${y.toFixed(1)}" width="${BW}" height="${n.h}" rx="5" fill="${rt?'#1D2B36':(lk?c[1]:'#fff')}" stroke="${rt?'#1D2B36':c[0]}" stroke-width="1.2"${lk?' stroke-dasharray="3 2"':''}/>`
     +`<rect x="${x}" y="${y.toFixed(1)}" width="5" height="${n.h}" rx="2" fill="${c[0]}"/>${t}</g>`
     +(n.more?`<text class="tdt" x="${x+BW+6}" y="${(n.cy+4).toFixed(1)}">…</text>`:'')};
  (function draw(n){const mx=X(n.d)+BW+(COLW-BW)/2;
    n.k.forEach(c=>{lines+=`<path class="pln" data-line="${c.path.join(' ')}" d="M${X(n.d)+BW} ${n.cy.toFixed(1)}H${mx}V${c.cy.toFixed(1)}H${X(c.d)}"/>`;draw(c)});
    box(n,n.d===0?' rt':'')})(T);
  /* brothers and sisters of the person at the start sit underneath */
  const rp=(PEOPLE[root].par||[]).filter(q=>PEOPLE[q]);
  const sibs=rp.length?Object.keys(PEOPLE).filter(k=>{if(k===root)return false;const q=(PEOPLE[k].par||[]).filter(z=>PEOPLE[z]);return q.length===rp.length&&q.every(z=>rp.includes(z))}):[];
  let sy=T.cy+T.h/2+GAP;const mx=X(0)+BW+(COLW-BW)/2;
  sibs.forEach(k=>{const n=size({id:k,p:PEOPLE[k],d:0,path:[k]});n.cy=sy+n.h/2;sy+=n.h+GAP;box(n,' sib');
    lines+=`<path class="pln" d="M${X(0)+BW} ${n.cy.toFixed(1)}H${mx}V${T.cy.toFixed(1)}"/>`});
  H=Math.max(H,sy+20);const W=(maxd+1)*COLW+PADX*2;let hd='';
  for(let d=0;d<=maxd;d++)hd+=`<text class="gh" x="${X(d)}" y="26">${esc(gen(d))}</text>`;
  return `<svg class="ped" viewBox="0 0 ${W} ${H.toFixed(0)}" width="${W}" height="${H.toFixed(0)}" xmlns="http://www.w3.org/2000/svg"><g>${lines}</g>${o}<g class="ghs"><rect x="0" y="0" width="${W}" height="42" fill="#F4F7F8"/><line x1="0" y1="42" x2="${W}" y2="42" stroke="#DCE4E8"/>${hd}</g></svg>`;
}
