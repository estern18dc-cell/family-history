const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

/* ===== 1. DELETE THE DUPLICATE HENDRICK DE BOOGH ===== */
if(!PEOPLE.ThendricksBo||!PEOPLE.ThendrikDeBoog)throw new Error('de Boogh keys changed');
const dead=['ThendricksBo'];
const refs=[];
Object.entries(PEOPLE).forEach(([k,p])=>{if(!dead.includes(k))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(dead.includes(q))refs.push('person '+k)})});
EV.forEach(e=>e[4].forEach(q=>{if(dead.includes(q))refs.push('EV '+e[2])}));
Object.entries(REC).forEach(([k,r])=>(r.p||[]).forEach(q=>{if(dead.includes(q))refs.push('REC '+k)}));
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(dead.includes(q))refs.push('PROOF '+x[3])})});
if(refs.length)throw new Error('still referenced: '+refs.join('; '));
delete PEOPLE.ThendricksBo;

/* ===== 2. AMY STEENROD: WIRE HER TO HER SON, AND FIX HER GENERATION ===== */
const nAmy=note('An omission of ours, found by auditing the tree against itself rather than against a book. '+
 'Amy Steenrod was entered as Capt. Cornelius Steenrod\u2019s wife and labelled a direct ancestor, but no child was ever linked to her, '+
 'so she hung off the tree with a relationship the data could not support. '+
 'Daniel Steenrod, born 1784, was recorded with a father and no mother. '+
 'Amy married Cornelius about 1759 and bore his children from 1760 to 1791, and was still his wife when he died in 1796, '+
 'so Daniel falls inside her childbearing years and inside her marriage with no second wife on record for Cornelius in that span. '+
 'She is entered as his mother on that reasoning, which is an inference from the dates rather than a baptism or a will naming her. '+
 'Her own label was wrong too, and by exactly the amount this error would predict: she was called a 5th great-grandmother, the generation of Daniel her son, '+
 'where her husband Cornelius is a 6th great-grandfather. Corrected to 6th great-grandmother.');
set('TdanielSt','par',['TcornSt','TamySteenrod']);
set('TamySteenrod','bio',String(PEOPLE.TamySteenrod.bio).trim()+' Her son Daniel, born in 1784, is linked to her on the dates rather than on a record that names her as his mother{'+nAmy+'}.');
PROOF.push(['TdanielSt','TamySteenrod','likely','Daniel Steenrod\u2019s mother, by inference',
 'Daniel Steenrod was in this tree with a father and no mother, while Amy Steenrod was in it as his father\u2019s wife and as a direct ancestor with no child attached \u2014 two halves of one missing link. '+
 'Amy married Capt. Cornelius Steenrod about 1759 and bore his children from 1760 to 1791; she was still his wife at his death in 1796, and no other wife of his is recorded in that period. '+
 'Daniel\u2019s birth in 1784 therefore falls inside her marriage and her childbearing years. That is good enough to wire the link and not good enough to call it proved: '+
 'no baptism, will or deed seen here names Amy as Daniel\u2019s mother.',[nAmy]]);

/* ===== 3. COUPLES WHO SHARE A WIRED CHILD BUT NO MUTUAL SPOUSE LINK ===== */
const couples=[['jirehBull','sibellaPk'],['georgeColton','deborahGardner'],['thomasLordHart','dorothyLord'],['benedictBl','sybellaBry'],['samuelBry','marthaWhi'],
 ['TalexT','TabigailBl'],['TcorneliusB','TchristianaH']];
let fixedSp=0;
couples.forEach(([a,b])=>{if(!PEOPLE[a]||!PEOPLE[b])throw new Error('couple key missing '+a+'/'+b);
 const sa=PEOPLE[a].sp||[],sb=PEOPLE[b].sp||[];
 if(!sa.includes(b)){PEOPLE[a].sp=sa.concat([b]);fixedSp++}
 if(!sb.includes(a)){PEOPLE[b].sp=sb.concat([a]);fixedSp++}});

/* ===== 4. RECOMPUTE EVERY DESCENT LABEL FROM THE TREE ===== */
/* gender comes from which parent slot the person occupies, not from the old wording */
/* Sex comes from the parent slot ONLY when both parents are recorded: par is [father, mother].
   Where a person is their child's sole recorded parent the slot says nothing, and in this
   data that person is almost always the father. The two exceptions were found by reading
   all 75 such bios: Martha Winter Howe ("She died at 92...") and Anne Waters ("A widow of
   St Sepulchre's..."). Everyone else in that set has a male forename and male pronouns. */
const FEMALE_SOLE_PARENT=['marthaH','TanneWaters'];
const dep={},fem={};
(function(){const q=[['emmett',0]];dep.emmett=0;
 while(q.length){const [k,g]=q.shift();const pr=(PEOPLE[k].par||[]);
  const both=pr.filter(Boolean).length===2;
  pr.forEach((x,i)=>{
   if(PEOPLE[x]&&dep[x]===undefined){dep[x]=g+1;
    fem[x]=both?(i===1):FEMALE_SOLE_PARENT.includes(x);
    q.push([x,g+1])}})}})();
const word=(g,f)=>{const r=f?'grandmother':'grandfather';
 if(g===1)return 'Your '+(f?'mother':'father');
 if(g===2)return 'Your '+r;
 if(g===3)return 'Your great-'+r;
 const n=g-2,s=n%10===1&&n%100!==11?'st':n%10===2&&n%100!==12?'nd':n%10===3&&n%100!==13?'rd':'th';
 return 'Your '+n+s+' great-'+r};
const isDescent=s=>/^Your /.test(String(s||''))&&/grand(father|mother)|^Your (father|mother)$/.test(String(s||''));
let relFixed=0,relFilled=0,genderFixed=0;
const changes=[];
Object.keys(PEOPLE).forEach(k=>{
 if(k==='emmett'||dep[k]===undefined)return;
 const want=word(dep[k],fem[k]);
 const have=PEOPLE[k].rel;
 if(have===undefined||have===''){PEOPLE[k].rel=want;relFilled++;return}
 if(!isDescent(have))return;                       /* leave 'Brother of your...' etc alone */
 if(have!==want){
  if(/grandmother/.test(have)!==!!fem[k])genderFixed++;
  changes.push(k+': "'+have+'" -> "'+want+'"');
  PEOPLE[k].rel=want;relFixed++}});

/* ===== 5. GUARDS ===== */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
if(has('ThendricksBo'))bad.push('GUARD: duplicate de Boogh not deleted');
if((PEOPLE.TdanielSt.par||[]).length!==2)bad.push('GUARD: Daniel Steenrod still has one parent');
if(!/grandmother$/.test(String(PEOPLE.marthaH.rel)))bad.push('GUARD: Martha Winter Howe not female -> '+PEOPLE.marthaH.rel);
if(!/grandmother$/.test(String(PEOPLE.TanneWaters.rel)))bad.push('GUARD: Anne Waters not female -> '+PEOPLE.TanneWaters.rel);
if(genderFixed>0)bad.push('GUARD: a sex was changed, which this pass should never need to do: '+genderFixed);
if(PEOPLE.TamySteenrod.rel!=='Your 6th great-grandmother')bad.push('GUARD: Amy still mislabelled -> '+PEOPLE.TamySteenrod.rel);
couples.forEach(([a,b])=>{if(!(PEOPLE[a].sp||[]).includes(b)||!(PEOPLE[b].sp||[]).includes(a))bad.push('GUARD: couple not linked '+a+'/'+b)});
/* every descent label must now agree with the tree */
const dep2={},fem2={};
(function(){const q=[['emmett',0]];dep2.emmett=0;
 while(q.length){const [k,g]=q.shift();const pr=(PEOPLE[k].par||[]);
  const both=pr.filter(Boolean).length===2;
  pr.forEach((x,i)=>{
   if(PEOPLE[x]&&dep2[x]===undefined){dep2[x]=g+1;
    fem2[x]=both?(i===1):FEMALE_SOLE_PARENT.includes(x);q.push([x,g+1])}})}})();
Object.entries(PEOPLE).forEach(([k,p])=>{if(!isDescent(p.rel))return;
 if(dep2[k]===undefined){bad.push('GUARD: claims descent but unreachable -> '+k+' '+p.n+' "'+p.rel+'"');return}
 if(p.rel!==word(dep2[k],fem2[k]))bad.push('GUARD: label still wrong -> '+k+' "'+p.rel+'" want "'+word(dep2[k],fem2[k])+'"')});
/* spouse symmetry everywhere */
Object.entries(PEOPLE).forEach(([k,p])=>{(p.sp||[]).forEach(s=>{
 if(PEOPLE[s]&&!(PEOPLE[s].sp||[]).includes(k))bad.push('GUARD: spouse link not mutual '+k+' -> '+s)})});

/* standard validator */
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});

console.log('spouse links added:',fixedSp);
console.log('labels corrected:',relFixed,' labels filled in:',relFilled,' of which gender was wrong:',genderFixed);
console.log('BAD',bad.length);bad.slice(0,14).forEach(b=>console.log('  '+b));
if(bad.length)process.exit(1);
console.log('\nfirst 10 label corrections:');changes.slice(0,10).forEach(c=>console.log('  '+c));

const S=o=>JSON.stringify(o);
let js='const NOTES='+S(NOTES)+';\nconst OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\nconst EV='+S(EV)+';\nconst VOY='+S(VOY)+';\nconst REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\nconst CONF='+S(CONF)+';\nconst NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\nconst ORIG='+S(ORIG)+';\nconst DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);
console.log('\npeople',Object.keys(PEOPLE).length,'| notes',Object.keys(NOTES).length,'|',(js.length/1024).toFixed(0)+'KB');
