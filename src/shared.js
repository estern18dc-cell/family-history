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
const GEN=['Emmett, August and Finn','Parents','Grandparents','Great-grandparents','2nd great-grandparents','3rd great','4th great','5th great','6th great','7th great','8th great','9th great','10th great','11th great','12th great','13th great'];
