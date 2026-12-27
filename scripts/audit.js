const d=require('./data.js');const P=d.PEOPLE;
const yr=s=>{if(!s)return null;const m=String(s).match(/(1[0-9]{3}|20[0-9]{2})/);return m?+m[1]:null};
const by=k=>{const p=P[k];if(!p)return null;const m=String(p.dates||'').match(/^(?:c\.\s*|abt\.?\s*|b\.\s*)?(1[0-9]{3}|20[0-9]{2})/);return m?+m[1]:null};
const dy=k=>{const p=P[k];if(!p)return null;const m=String(p.dates||'').match(/[–-]\s*(?:c\.\s*)?(1[0-9]{3}|20[0-9]{2})/);return m?+m[1]:(/^d\.\s*(1[0-9]{3})/.test(p.dates||'')?+String(p.dates).match(/^d\.\s*(1[0-9]{3})/)[1]:null)};
const out=[];
Object.entries(P).forEach(([k,p])=>{
  const b=by(k),dd=dy(k);
  if(b&&dd&&dd<b) out.push(['DIED BEFORE BORN',k,p.n,p.dates]);
  if(b&&dd&&dd-b>105) out.push(['AGE OVER 105',k,p.n,p.dates,(dd-b)+'y']);
  (p.par||[]).forEach((pa,i)=>{
    const pb=by(pa),pd=dy(pa);
    if(b&&pb){const gap=b-pb;
      if(gap<13) out.push(['PARENT TOO YOUNG',k,p.n,p.dates,'<- '+(P[pa]?P[pa].n:pa)+' '+(P[pa]?P[pa].dates:''),'gap '+gap]);
      if(i===1&&gap>50) out.push(['MOTHER OVER 50',k,p.n,p.dates,'<- '+(P[pa]?P[pa].n:pa)+' '+(P[pa]?P[pa].dates:''),'gap '+gap]);
      if(i===0&&gap>72) out.push(['FATHER OVER 72',k,p.n,p.dates,'<- '+(P[pa]?P[pa].n:pa)+' '+(P[pa]?P[pa].dates:''),'gap '+gap]);}
    if(b&&pd&&i===1&&pd<b) out.push(['MOTHER DIED BEFORE BIRTH',k,p.n,p.dates,'<- '+(P[pa]?P[pa].n:pa)+' '+(P[pa]?P[pa].dates:'')]);
    if(b&&pd&&i===0&&pd<b-1) out.push(['FATHER DIED >1y BEFORE BIRTH',k,p.n,p.dates,'<- '+(P[pa]?P[pa].n:pa)+' '+(P[pa]?P[pa].dates:'')]);
  });
});
// duplicate detection: same name + same birth year, different keys
const seen={};
Object.entries(P).forEach(([k,p])=>{const b=by(k);if(!b)return;
  const nm=String(p.n).toLowerCase().replace(/[^a-z ]/g,'').trim();
  const sig=nm+'|'+b; (seen[sig]=seen[sig]||[]).push(k)});
Object.entries(seen).filter(([s,v])=>v.length>1).forEach(([s,v])=>out.push(['POSSIBLE DUPLICATE',v.join(' + '),s]));
// self-parent / cycle
Object.entries(P).forEach(([k,p])=>{if((p.par||[]).includes(k))out.push(['SELF PARENT',k,p.n])});
const cyc=[];Object.keys(P).forEach(k=>{const seenp=new Set();let cur=k;
  while(cur){if(seenp.has(cur)){cyc.push(k);break}seenp.add(cur);cur=(P[cur].par||[])[0]}});
if(cyc.length)out.push(['ANCESTRY CYCLE',cyc.slice(0,5).join(',')]);
console.log('FLAGS',out.length);
const byType={};out.forEach(r=>{(byType[r[0]]=byType[r[0]]||[]).push(r)});
Object.entries(byType).sort((a,b)=>b[1].length-a[1].length).forEach(([t,rows])=>{
  console.log('\n### '+t+' ('+rows.length+')');
  rows.slice(0,12).forEach(r=>console.log('   '+r.slice(1).join(' | ')));});
