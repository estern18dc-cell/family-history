const fs=require('fs');
const A=require('../build/data.js'), B=require('../buildH/data.js');
const grabNotes=p=>{const t=fs.readFileSync(p,'utf8');const i=t.indexOf('const NOTES=');const j=t.indexOf('};',i);return JSON.parse(t.slice(i+12,j+1))};
const AN=grabNotes('../build/assets.js'), BN=grabNotes('../buildH/assets.js');
console.log('notes: stern',Object.keys(AN).length,'homans',Object.keys(BN).length,'letters: stern',Object.keys(A.OTHER).length,'homans',Object.keys(B.OTHER).length);

// namespaced citation space: every key becomes S#n / S@L / H#n / H@L
const SRC={};
for(const [k,v] of Object.entries(AN))SRC['S#'+k]=v;
for(const [k,v] of Object.entries(A.OTHER))SRC['S@'+k]=v;
for(const [k,v] of Object.entries(BN))SRC['H#'+k]=v;
for(const [k,v] of Object.entries(B.OTHER))SRC['H@'+k]=v;
const nsA=k=>(/^\d+$/.test(k)?'S#':'S@')+k, nsB=k=>(/^\d+$/.test(k)?'H#':'H@')+k;

const PK={marcia:'marciaMk',helenM:'helenMk'};
const LK={s:'st',m:'mk',w:'wb',z:'sz',g:'gu',d:'go',o:'o'};
const pk=k=>PK[k]||k;
const mk=(ns)=>({
  pr:s=>typeof s==='string'?s.replace(/\{([^}]+)\}/g,(_,c)=>'{'+c.split(',').map(x=>ns(x.trim())).join(',')+'}'):s,
  cs:a=>(a||[]).map(ns)
});
function side(D,ns,people,lines){
  const {pr,cs}=mk(ns);
  const P={};
  for(const [k,v] of Object.entries(D.PEOPLE)){const p={...v};
    p.par=(p.par||[]).map(people); if(p.sp)p.sp=p.sp.map(people);
    if(lines)p.line=lines[p.line]||p.line;
    if(p.bio)p.bio=pr(p.bio); if(p.aka)p.aka=pr(p.aka); if(p.bc)p.bc=cs(p.bc);
    P[people(k)]=p}
  const EV=D.EV.map(e=>{const x=[...e];x[3]=pr(x[3]);x[4]=x[4].map(people);x[6]=cs(x[6]);return x});
  const REC={};for(const [k,v] of Object.entries(D.REC)){const r={...v};r.p=r.p.map(people);r.c=cs(r.c);if(r.s)r.s=pr(r.s);if(r.tx)r.tx=pr(r.tx);REC[k]=r}
  const PROOF=D.PROOF.map(x=>[people(x[0]),people(x[1]),x[2],x[3],pr(x[4]),cs(x[5])]);
  const STORY=D.STORY.map(s=>[s[0],s[1],s[2].map(pr)]);
  const CONF=D.CONF.map(c=>c.map(pr)), NEXT=D.NEXT.map(c=>c.map(pr));
  return {P,EV,REC,PROOF,STORY,CONF,NEXT};
}
const S=side(A,nsA,pk,LK), H=side(B,nsB,k=>k,null);

const PEOPLE={...H.P};
for(const [k,v] of Object.entries(S.P)) if(!PEOPLE[k]) PEOPLE[k]=v;
PEOPLE.emmett={...H.P.emmett,...S.P.emmett,par:['christopher','bettina'],line:'st',bio:'The person this tree is built for. The two sides of the family meet here.'};
PEOPLE.augustE={...H.P.augustE,...S.P.augustE,par:['christopher','bettina'],line:'st'};
PEOPLE.finn={...H.P.finn,...S.P.finn,par:['christopher','bettina'],line:'st'};
PEOPLE.christopher={...S.P.christopher,par:['laurence','joan'],sp:['bettina'],line:'st',bio:'Commissioned the genealogical research on the Stern side. His own line runs back to Drobin in Poland; his wife Bettina’s runs back to Boston and New Amsterdam.'};
PEOPLE.bettina={...H.P.bettina,par:['Twalter','helen'],sp:['christopher'],line:'h'};

const PL={...B.PL,...A.PL}, REC={...H.REC,...S.REC};
const EV=[...H.EV,...S.EV].sort((a,b)=>a[0]-b[0]);
const PROOF=[...H.PROOF,...S.PROOF];
const CONF=[...H.CONF,...S.CONF], NEXT=[...H.NEXT,...S.NEXT];
const STORY=[...S.STORY,...H.STORY];
const VOY=[...A.VOY.map(v=>[String(v[0]),v[1],v[2],v[3],v[4]||'ny']),...B.VOY.map(v=>[String(v[0]),v[1],v[2],v[3],v[4]])];

// ---- renumber every citation 1..N by first appearance
const ORDER=[];const seen=new Set();
const take=k=>{if(!seen.has(k)){seen.add(k);ORDER.push(k)}};
const scan=t=>String(t).replace(/\{([^}]+)\}/g,(_,c)=>{c.split(',').forEach(x=>take(x.trim()));return ''});
STORY.forEach(s=>s[2].forEach(scan));
EV.forEach(e=>{scan(e[3]);e[6].forEach(take)});
Object.values(REC).forEach(r=>{scan(r.s||'');scan(r.tx||'');r.c.forEach(take)});
Object.values(PEOPLE).forEach(p=>{scan(p.bio||'');scan(p.aka||'');(p.bc||[]).forEach(take)});
PROOF.forEach(x=>{scan(x[4]);x[5].forEach(take)});
CONF.forEach(c=>c.forEach(scan));NEXT.forEach(c=>c.forEach(scan));
Object.keys(SRC).forEach(take);               // anything never referenced still gets a number
const MAP={};ORDER.forEach((k,i)=>MAP[k]=String(i+1));
const NOTES={};ORDER.forEach((k,i)=>{if(SRC[k])NOTES[String(i+1)]=SRC[k]});

const rn=t=>typeof t==='string'?t.replace(/\{([^}]+)\}/g,(_,c)=>'{'+c.split(',').map(x=>MAP[x.trim()]||x.trim()).join(',')+'}'):t;
const rc=a=>(a||[]).map(k=>MAP[k]||k);
STORY.forEach(s=>s[2]=s[2].map(rn));
EV.forEach(e=>{e[3]=rn(e[3]);e[6]=rc(e[6])});
Object.values(REC).forEach(r=>{if(r.s)r.s=rn(r.s);if(r.tx)r.tx=rn(r.tx);r.c=rc(r.c)});
Object.values(PEOPLE).forEach(p=>{if(p.bio)p.bio=rn(p.bio);if(p.aka)p.aka=rn(p.aka);if(p.bc)p.bc=rc(p.bc)});
PROOF.forEach(x=>{x[4]=rn(x[4]);x[5]=rc(x[5])});
for(let i=0;i<CONF.length;i++)CONF[i]=CONF[i].map(rn);
for(let i=0;i<NEXT.length;i++)NEXT[i]=NEXT[i].map(rn);

// ---- integrity
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});e[6].forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
Object.entries(REC).forEach(([k,r])=>{r.p.forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});r.c.forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)})});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m2=new Set();[...STORY.flatMap(s=>s[2]),...Object.values(PEOPLE).map(p=>p.bio||''),...CONF.flat(),...NEXT.flat()].forEach(t=>String(t).replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m2.add(x.trim()))));
m2.forEach(x=>{if(!NOTES[x])bad.push('prose cite -> '+x)});
// every person reachable from emmett?
const R=new Set();(function w(id){if(R.has(id))return;R.add(id);(PEOPLE[id].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'reachable from emmett',R.size,'notes',Object.keys(NOTES).length,'places',Object.keys(PL).length,'records',Object.keys(REC).length,'events',EV.length,'proof',PROOF.length,'story',STORY.length,'voyages',VOY.length);
console.log('BAD',bad.length);bad.slice(0,25).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);

const out=['OTHER={}','PEOPLE','PL','EV','VOY','REC','PROOF','CONF','NEXT','STORY','NOTES'];
let js='';
js+='const NOTES='+JSON.stringify(NOTES)+';\n';
js+='const OTHER={};\n';
js+='const PEOPLE='+JSON.stringify(PEOPLE)+';\n';
js+='const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(VOY)+';\nconst REC='+JSON.stringify(REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(CONF)+';\nconst NEXT='+JSON.stringify(NEXT)+';\nconst STORY='+JSON.stringify(STORY)+';\n';
js+='const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n';
js+='if(typeof module!=="undefined")module.exports={OTHER,NOTES,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);
console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
