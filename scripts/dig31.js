const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF,CONF,NEXT}=D;
// Each settled question moves onto the page of the person it concerns, where the
// proof rows already render. CONF was never read by the app, so all 28 were invisible.
const MAP=[
 ['TelishaM','no'],['TwalterScG','no'],['ben2','likely'],['orrin','no'],['loraine','no'],
 ['elihu2','likely'],['shep','ok'],['elizM','ok'],['isabella','no'],['ben2','ok'],
 ['joan','no'],['laurence','likely'],['yetta','ok'],['yetta','ok'],['helenMk','no'],
 ['yetta','ok'],['joseph','ok'],['joseph','likely'],['marciaMk','ok'],['marciaMk','no'],
 ['laurence','likely'],['laurence','ok'],['yetta','likely'],['joseph','likely'],['august','no'],
 ['josephM','no'],['samuel','no'],['TjosephMc','no'],
];
if(MAP.length!==CONF.length)throw new Error('map '+MAP.length+' vs conf '+CONF.length);
let moved=0;
CONF.forEach((c,i)=>{
  const [who,verdict]=MAP[i];
  if(!PEOPLE[who])throw new Error('no person '+who+' for conflict '+i);
  const cites=(c[3]||[]).filter(x=>NOTES[x]);           // drop the dead letter keys
  const text=String(c[1]||'').trim()+' — '+String(c[2]||'').trim();
  PROOF.push([who,who,verdict,String(c[0]).replace(/\?$/,''),text,cites]);
  moved++;
});
CONF.length=0;
console.log('moved',moved,'settled questions onto person pages; CONF emptied');

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'proof',PROOF.length,'conf',CONF.length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(CONF)+';\nconst NEXT='+JSON.stringify(NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
