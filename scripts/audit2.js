const d=require('./data.js');const P=d.PEOPLE,NOTES=d.NOTES,REC=d.REC,EV=d.EV,PROOF=d.PROOF;
const strip=s=>String(s||'').replace(/\{[^}]+\}/g,'').replace(/<[^>]+>/g,'');
const by=k=>{const p=P[k];if(!p)return null;const m=String(p.dates||'').match(/^(?:c\.\s*|abt\.?\s*|b\.\s*)?(1[0-9]{3}|20[0-9]{2})/);return m?+m[1]:null};
const dy=k=>{const p=P[k];if(!p)return null;let m=String(p.dates||'').match(/[\u2013-]\s*(?:c\.\s*)?(1[0-9]{3}|20[0-9]{2})/);if(m)return +m[1];
 m=String(p.dates||'').match(/^d\.\s*(?:c\.\s*)?(1[0-9]{3}|20[0-9]{2})/);return m?+m[1]:null};
const out=[];const add=(t,...r)=>out.push([t,...r]);

/* 1. SPOUSE SYMMETRY -- the dig validator never checks this */
Object.entries(P).forEach(([k,p])=>{(p.sp||[]).forEach(s=>{
 if(P[s]&&!(P[s].sp||[]).includes(k))add('SPOUSE LINK NOT MUTUAL',k+' ('+p.n+') -> '+s+' ('+P[s].n+') but not back')})});

/* 2. CHILDREN SHARE PARENTS BUT NOT BOTH -- half-wired couples */
const kidsOf={};
Object.entries(P).forEach(([k,p])=>{const pr=p.par||[];if(pr.length===2&&pr[0]&&pr[1]){
 const key=pr[0]+'|'+pr[1];(kidsOf[key]=kidsOf[key]||[]).push(k)}});
Object.keys(kidsOf).forEach(key=>{const [f,m]=key.split('|');
 if(P[f]&&P[m]&&!(P[f].sp||[]).includes(m))add('PARENTS OF A CHILD NOT MARRIED TO EACH OTHER',
  P[f].n+' + '+P[m].n+' share '+kidsOf[key].length+' child(ren) but are not linked as spouses')});

/* 3. SIBLING SPACING -- two full siblings born under 9 months apart */
Object.keys(kidsOf).forEach(key=>{const ks=kidsOf[key].filter(k=>by(k));
 for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){
  const a=by(ks[i]),b=by(ks[j]);
  if(a===b&&P[ks[i]].n!==P[ks[j]].n)add('SIBLINGS SAME BIRTH YEAR',P[ks[i]].n+' + '+P[ks[j]].n+' both '+a+' (twins? or an error)')}});

/* 4. BIO DATES vs THE dates FIELD */
Object.entries(P).forEach(([k,p])=>{const b=by(k),dd=dy(k);const t=strip(p.bio);
 let m=t.match(/[Bb]orn (?:at [^,]{1,40}, )?(?:on |in )?(?:[0-9]{1,2} [A-Z][a-z]+ )?(1[0-9]{3})/);
 if(m&&b&&Math.abs(+m[1]-b)>0&&Math.abs(+m[1]-b)<400)add('BIO BIRTH YEAR \u2260 dates FIELD',k+' | '+p.n+' | dates say '+b+' | bio says '+m[1]);
 m=t.match(/[Dd]ied (?:at [^,]{1,40}[, ])?(?:there )?(?:on |in )?(?:[0-9]{1,2} [A-Z][a-z]+ )?(1[0-9]{3})/);
 if(m&&dd&&+m[1]!==dd)add('BIO DEATH YEAR \u2260 dates FIELD',k+' | '+p.n+' | dates say '+dd+' | bio says '+m[1]);});

/* 5. CONFIDENCE vs LANGUAGE */
const hedge=/\b(probably|perhaps|tradition says|by tradition|is said|it is said|supposed|we suppose|not proved|unproved|cannot be proved|no record|conjectur|presumably|apparently|may have been|thought to be|claimed)\b/i;
const firm=/\b(proved|confirmed|documented|names him|names her|beyond doubt|three ways over|is proof)\b/i;
Object.entries(P).forEach(([k,p])=>{const t=strip(p.bio);if(!t)return;
 if(p.lk===0&&hedge.test(t)&&!firm.test(t))add('MARKED SOLID BUT BIO HEDGES',k+' | '+p.n+' | "'+(t.match(hedge)||[])[0]+'"');
 if(p.lk===1&&/\b(will of .{0,30}names|father\u2019s will names|proved three ways|documented three times)\b/i.test(t))add('MARKED LIKELY BUT BIO CLAIMS PROOF',k+' | '+p.n);});

/* 6. NOTES NOBODY CITES, AND NOTES WITH NO SOURCE */
const cited=new Set();
Object.values(P).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>cited.add(x.trim())));(p.bc||[]).forEach(x=>cited.add(String(x)))});
EV.forEach(e=>(e[6]||[]).forEach(c=>cited.add(String(c))));
PROOF.forEach(x=>(x[5]||[]).forEach(c=>cited.add(String(c))));
Object.values(REC).forEach(r=>(r.c||[]).forEach(c=>cited.add(String(c))));
const orphan=Object.keys(NOTES).filter(n=>/^\d+$/.test(n)&&!cited.has(n));
if(orphan.length)add('NOTES CITED BY NOBODY',orphan.length+' of '+Object.keys(NOTES).length+': '+orphan.slice(0,20).join(', '));
const nosrc=Object.entries(NOTES).filter(([n,t])=>/^\d+$/.test(n)&&!/https?:\/\//.test(String(t))&&!/<i>/.test(String(t)));
if(nosrc.length)add('NOTES WITH NO LINK AND NO BOOK TITLE',nosrc.length+': '+nosrc.slice(0,8).map(x=>x[0]).join(', '));

/* 7. BIO NAMES A PARENT BUT par IS EMPTY */
Object.entries(P).forEach(([k,p])=>{if((p.par||[]).length)return;const t=strip(p.bio);
 const m=t.match(/\b(?:son|daughter|child) of ([A-Z][a-zA-Z.\u2019 ]{2,40})/);
 if(m)add('BIO NAMES A PARENT, par IS EMPTY',k+' | '+p.n+' | "son/dau of '+m[1].trim()+'"')});

/* 8. RECORD SORT YEAR vs ITS OWN DATE TEXT */
Object.entries(REC).forEach(([k,r])=>{const m=String(r.d||'').match(/(1[0-9]{3}|20[0-9]{2})/);
 if(m&&r.y&&Math.abs(+m[1]-r.y)>0)add('RECORD y \u2260 ITS DATE TEXT',k+' | y='+r.y+' | d="'+r.d+'"')});

/* 9. PEOPLE WITH NO SOURCE AT ALL */
const nocite=Object.entries(P).filter(([k,p])=>{const t=String(p.bio||'');
 return t.trim().length>60&&!/\{/.test(t)&&!(p.bc||[]).length});
if(nocite.length)add('BIO OVER 60 CHARS WITH NO CITATION',nocite.length+': '+nocite.slice(0,14).map(x=>x[0]+' ('+x[1].n+')').join(', '));

/* 10. LINE TAG DISAGREES WITH BOTH PARENTS */
Object.entries(P).forEach(([k,p])=>{const pr=(p.par||[]).filter(x=>P[x]);if(pr.length<2||p.line==='o')return;
 const ls=pr.map(x=>P[x].line);
 if(!ls.includes(p.line)&&!ls.includes('o'))add('LINE TAG MATCHES NEITHER PARENT',k+' | '+p.n+' | line='+p.line+' | parents='+ls.join('+'))});

/* 11. DUPLICATE NAMES WITH NO DATES TO TELL THEM APART */
const nm={};Object.entries(P).forEach(([k,p])=>{const n=String(p.n).toLowerCase().replace(/[^a-z ]/g,'').trim();
 if(n.split(' ').length<2)return;(nm[n]=nm[n]||[]).push(k)});
Object.entries(nm).filter(([n,v])=>v.length>1).forEach(([n,v])=>add('SAME NAME, MORE THAN ONE PERSON',v.map(k=>k+' ['+(P[k].dates||'no dates')+']').join('  ||  ')+'  ('+n+')'));

/* 12. ANCESTOR REACHABILITY */
const anc=new Set();(function w(i){if(anc.has(i)||!P[i])return;anc.add(i);(P[i].par||[]).forEach(x=>w(x))})('emmett');
const stray=Object.keys(P).filter(k=>!anc.has(k)&&!(P[k].rel)&&!(P[k].sp||[]).some(s=>anc.has(s))&&!Object.values(P).some(q=>(q.par||[]).includes(k)));
if(stray.length)add('IN THE DATA BUT CONNECTED TO NOBODY',stray.length+': '+stray.slice(0,14).join(', '));

/* 13. RELATIONSHIP LABELS vs THE ACTUAL TREE  (added after the Dec 2026 audit found 95 wrong) */
const FEMALE_SOLE_PARENT=['marthaH','TanneWaters'];
const dep={},fem={};
(function(){const q=[['emmett',0]];dep.emmett=0;
 while(q.length){const [k,g]=q.shift();const pr=(P[k].par||[]);
  const both=pr.filter(Boolean).length===2;
  pr.forEach((x,i)=>{if(P[x]&&dep[x]===undefined){dep[x]=g+1;
   fem[x]=both?(i===1):FEMALE_SOLE_PARENT.includes(x);q.push([x,g+1])}})}})();
const word=(g,f)=>{const r=f?'grandmother':'grandfather';
 if(g===1)return 'Your '+(f?'mother':'father');
 if(g===2)return 'Your '+r; if(g===3)return 'Your great-'+r;
 const n=g-2,s=n%10===1&&n%100!==11?'st':n%10===2&&n%100!==12?'nd':n%10===3&&n%100!==13?'rd':'th';
 return 'Your '+n+s+' great-'+r};
const isDescent=s=>/^Your /.test(String(s||''))&&/grand(father|mother)|^Your (father|mother)$/.test(String(s||''));
Object.entries(P).forEach(([k,p])=>{if(!isDescent(p.rel))return;
 if(dep[k]===undefined){add('REL CLAIMS DESCENT BUT NOT REACHABLE',k+' | '+p.n+' | "'+p.rel+'"');return}
 if(p.rel!==word(dep[k],fem[k]))add('REL DISAGREES WITH THE TREE',k+' | '+p.n+' | stored "'+p.rel+'" | tree says "'+word(dep[k],fem[k])+'"')});
Object.keys(dep).forEach(k=>{if(k!=='emmett'&&!P[k].rel)add('DIRECT ANCESTOR WITH NO RELATIONSHIP LABEL',k+' | '+P[k].n)});

console.log('TOTAL FLAGS',out.length);
const byT={};out.forEach(r=>{(byT[r[0]]=byT[r[0]]||[]).push(r)});
Object.entries(byT).sort((a,b)=>b[1].length-a[1].length).forEach(([t,rows])=>{
 console.log('\n##### '+t+'  ('+rows.length+')');
 rows.slice(0,14).forEach(r=>console.log('   '+r.slice(1).join(' | ')));
 if(rows.length>14)console.log('   ... and '+(rows.length-14)+' more');});
