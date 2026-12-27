const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

// --- CORRECTION 1: note 113 misdescribes the book.
if(!/Prominent Men of West Virginia/.test(NOTES['113']))throw new Error('note 113 not as expected');
NOTES['113']='Atkinson and Gibbens, <i>Prominent Men of West Virginia</i> (1890), the biography of Judge George W. Thompson at p. 782. The book carries no biography of his son Col. William P. Thompson: the one “William P. Thompson” in it is the Judge’s uncle, “a resident of Richmond, Va., a man of wealth and high standing,” who in 1826 “invited him to Richmond to further perfect himself in the law.” The two men should not be run together. <a href="https://archive.org/details/prominentmenofwe00atki">archive.org</a>';

const nOffices=note('The colonel’s particular offices in Standard Oil — the sequence of titles and the years he moved from Cleveland to New York — are reported in secondary accounts but are not yet confirmed here from a source I have read. What is sourced is the Savannah <i>Morning News</i> on his death: “Col. Thompson owed the foundation of his fortune to his connection with the Standard Oil Company… He was really the founder of the National Lead Company.”');

set('TcolWP','bio','Spoke against secession, then became colonel of the 19th Virginia Cavalry. After the war he went into oil at Parkersburg, rose high in Standard Oil, and organized the National Lead Trust in 1889, of which he was president — the Savannah paper on his death said he “owed the foundation of his fortune to his connection with the Standard Oil Company” and “was really the founder of the National Lead Company,” though his exact titles and the years he moved from Cleveland to New York are not yet confirmed from a source read here{'+nOffices+'}. He bought Brookdale Farm out of the Withers estate in 1893 and built the house there{669}. He was a charter member and an original steward of the Jockey Club, and his two sons were already his partners in the farm and the stable before he died in February 1896{676}.');

// --- CORRECTION 2: the one real chronological tension in the tree.
const nEyzyk=note('A caution on the dates: Eyzyk’s age in the records puts his birth about 1770, but his father Jonas is thought to have died about 1768. Both are approximate and derived from ages given in later records, so one of them is a little out; the parentage itself rests on the two death records naming the same parents, not on the years.');
if(!PEOPLE.eyzyk)throw new Error('missing eyzyk');
PEOPLE.eyzyk.bio='Fajgl’s much younger brother, by the ages in the records. His death record of 1827 names the same parents, which backs up hers{'+nEyzyk+'}.';

NEXT.push(['Col. William Payne Thompson in Standard Oil','His offices and dates inside the company are repeated in secondary accounts but I have not read a source for them. Prominent Men of West Virginia (1890) does not contain him — only his great-uncle of the same name. The places to look are the company’s own published histories, the New York and Cleveland city directories for 1881–1896, and his obituaries in the New York papers of 3–5 February 1896.','']);
NEXT.push(['Two ancestors with no citation at all','Joel Halbert (fl. 1725–1762) and Phineas Fiske carry no source of any kind — the only two dead people in the tree in that position, out of 797. Both need one before anything else is built on them.','']);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
console.log('BAD',bad.length);bad.slice(0,12).forEach(b=>console.log('  '+b));
if(bad.length)process.exit(1);

const S=o=>JSON.stringify(o);
let js='const NOTES='+S(NOTES)+';\nconst OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\nconst EV='+S(EV)+';\nconst VOY='+S(VOY)+';\nconst REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\nconst CONF='+S(CONF)+';\nconst NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\nconst ORIG='+S(ORIG)+';\nconst DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);
console.log('people',Object.keys(PEOPLE).length,'notes',N,'leads',NEXT.length,'|',(js.length/1024).toFixed(0)+'KB');
