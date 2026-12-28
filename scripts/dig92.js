const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};

/* Two people whose own bios call the parentage uncertain while the tree marked it proved.
   Found by the audit, not by new reading: the prose and the confidence flag disagreed. */
if(PEOPLE.TwalterHo.lk!==0)throw new Error('Walter Hoyt already downgraded');
if(PEOPLE.marthaT.lk!==0)throw new Error('Martha Trickey already downgraded');

PEOPLE.TwalterHo.lk=1;
PEOPLE.marthaT.lk=1;

const nW=note('Downgraded by audit rather than by new reading. The entry already said that the Hoyt genealogy calls him \u201cperhaps\u201d Simon\u2019s son, '+
 'and the tree nevertheless carried the link as proved. The word is the genealogy\u2019s own, and nothing else here supports the filiation, so the link is now marked likely. '+
 'This is the second parentage problem found in this family: in an earlier round James Hoyt of Norwalk had to be moved from a Benjamin Hoyt to Joseph, '+
 'where the genealogy\u2019s own numbered entry places him.');

const nM=note('Downgraded by audit rather than by new reading. The entry already set out the problem and the tree still called it proved: '+
 'the Kittery historian says it two ways in one book, flatly in his topographical walk along Crooked Lane, where Martha is \u201ctheir daughter\u201d, '+
 'and cautiously in his genealogy, where she is \u201cprobably dau.\u201d of Francis. A conclusion stated twice at two different strengths by one author is not a document, so the link is now marked likely.');

PEOPLE.TwalterHo.bio=String(PEOPLE.TwalterHo.bio).trim()+' The link to Simon is marked likely rather than proved, to match what the source actually says{'+nW+'}.';
PEOPLE.marthaT.bio=String(PEOPLE.marthaT.bio).trim()+' The link to Francis is marked likely rather than proved, to match what the source actually says{'+nM+'}.';

PROOF.push(['TwalterHo','TsimonHo','likely','Walter Hoyt\u2019s father, on the genealogy\u2019s own \u201cperhaps\u201d',
 'The Hoyt genealogy, which is the only authority for this generation, prints Walter as \u201cperhaps\u201d Simon\u2019s son. '+
 'No deed, will, baptism or probate seen here names the relationship. The tree had carried it as proved, which the prose of its own entry contradicted; it is now likely. '+
 'The same genealogy was found, in an earlier round, to have been misread here in the other direction: James Hoyt of Norwalk was entered under a Benjamin Hoyt when the book\u2019s own numbered entry puts him under Joseph and Sarah.',[nW]]);

PROOF.push(['marthaT','francisT','likely','Martha Trickey\u2019s father, stated two ways by one author',
 'Everything for this rests on one book. In his topographical chapter the Kittery historian walks along Crooked Lane and calls Martha \u201ctheir daughter\u201d; '+
 'in his genealogical section, writing more carefully, the same author makes her \u201cprobably dau.\u201d of Francis. '+
 'One man\u2019s conclusion given at two different strengths in one volume is not evidence of the relationship, and no record naming her parents has been found. Marked likely.',[nM]]);

/* guards */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
if(PEOPLE.TwalterHo.lk!==1)bad.push('GUARD: Walter Hoyt not downgraded');
if(PEOPLE.marthaT.lk!==1)bad.push('GUARD: Martha Trickey not downgraded');
if(!/marked likely rather than proved/.test(PEOPLE.TwalterHo.bio))bad.push('GUARD: Walter Hoyt bio not updated');
if(!/marked likely rather than proved/.test(PEOPLE.marthaT.bio))bad.push('GUARD: Martha Trickey bio not updated');
/* nobody marked proved may still hedge their own parentage */
const hedge=/\b(probably|perhaps|is said|supposed|we suppose|not proved|unproved|conjectur|presumably|may have been|thought to be)\b/i;
Object.entries(PEOPLE).forEach(([k,p])=>{if(p.lk!==0)return;
 const t=String(p.bio||'').replace(/\{[^}]+\}/g,'').replace(/<[^>]+>/g,'');
 if(!hedge.test(t))return;const i=t.search(hedge);
 const sent=t.slice(Math.max(0,t.lastIndexOf('.',i)+1),t.indexOf('.',i)+1);
 if(/\b(perhaps|probably) (his|her|the) (son|dau|daughter|father|mother)\b/i.test(sent)||/was \u201cperhaps\u201d/.test(sent))
  bad.push('GUARD: still marked proved while hedging parentage -> '+k+' '+p.n)});

for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
console.log('BAD',bad.length);bad.slice(0,10).forEach(b=>console.log('  '+b));
if(bad.length)process.exit(1);

const S=o=>JSON.stringify(o);
let js='const NOTES='+S(NOTES)+';\nconst OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\nconst EV='+S(EV)+';\nconst VOY='+S(VOY)+';\nconst REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\nconst CONF='+S(CONF)+';\nconst NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\nconst ORIG='+S(ORIG)+';\nconst DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);
console.log('people',Object.keys(PEOPLE).length,'| notes',Object.keys(NOTES).length,'| proof rows',PROOF.length,'|',(js.length/1024).toFixed(0)+'KB');
