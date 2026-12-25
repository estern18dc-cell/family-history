const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,REC,VOY,ORIG,PROOF,CONF,NEXT,STORY,DEPTH,OTHER}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const lambert=note('Edward R. Lambert, <i>History of the Colony of New Haven</i> (New Haven, 1838), 215 \u2014 in the appendix \u201cGenealogy of the Lambert Family,\u201d not in the history proper. <a href="https://archive.org/details/histcolnewhaven00lambrich">archive.org</a>');
const austin=note('John Osborne Austin, <i>Genealogical Dictionary of Rhode Island</i> (Albany, 1887), under Bull. The scan\u2019s text layer is poor, so the readings here are the ones that are legible and repeated. <a href="https://archive.org/details/genealogicaldict00aust">archive.org</a>');

set('abigailBu','bio','Her dates are firm and her birthplace is not. Orcutt has her exactly: she married David Baldwin, who \u201csettled on Long Mountain in N. M., about 1794 or 5\u201d, and she \u201cwas b. Apr. 9, 1768, and d. Dec., 1815\u201d. Her daughter Martha Pond Baldwin, born 9 August 1791, married Orrin Bennett, which makes this entry the joint between the Baldwin and Bennett halves of the tree. The crowd-sourced claim that she was born at New Milford should be struck, and the reason is in the same pages: her husband\u2019s family was of Milford until the 1790s \u2014 his father \u201ccame to New Milford soon after his son Jeremiah 3d settled here in 1793\u201d \u2014 and their eldest child was born in 1791, so the marriage was made at Milford. Orcutt\u2019s New Milford genealogies contain no Bull family at all before one who came from Danbury in 1779. <b>Her parents are not established, and nothing connects her to any particular Bull family.</b> There was a Bull family at Milford that had come from Newport, and the often-repeated claim that it descended from a governor of Rhode Island traces to a single sentence, which is worth quoting exactly because it is usually quoted loosely. It is not a statement about the Milford Bulls in general: it sits in the appendix Lambert wrote about his own relations, and describes one man \u2014 born 10 March 1757, died 24 May 1832 \u2014 who \u201cwas son of Jirah, and grandson of Benedict, who settled in Milford, from Newport, R. I., and descended in a direct line from Thomas Bull, one of the early governors of the colony.\u201d {'+lambert+'} No Thomas Bull was ever governor of Rhode Island. The man meant is almost certainly Henry Bull, who was governor in 1685\u20136 and again in 1690, and the grounds for saying so are better than the simple fact that he is the governor of that surname: the two forenames in Lambert\u2019s own sentence both belong to Henry Bull\u2019s immediate family. Henry\u2019s son was Jireh Bull of Kings Town, and Jireh married Godsgift Arnold, daughter of Benedict Arnold \u2014 which is how a Rhode Island Bull line comes to carry both Jireh and Benedict. {'+austin+'} None of that reaches Abigail. Two links are missing, not one: nothing shows she belonged to Benedict\u2019s family rather than being another Bull at the same place in the same years, and Lambert offers no evidence at all for the descent from the governor, while getting his forename wrong. The Henry Bull descent is a family tradition recorded in 1838, and it is carried here as a tradition.');

NEXT.push(['Abigail Bull\u2019s parents','The one link that would settle, or kill, the Rhode Island governor tradition. She was born 9 April 1768 and married David Baldwin at Milford, Connecticut. Lambert names a Milford Bull household there in those years \u2014 Benedict, then his son Jirah \u2014 so the question is whether Abigail belongs to it. Connecticut\u2019s town vital records are indexed in the Barbour Collection, which is not digitised on archive.org; the Milford volume, the First Church records and Milford probate are where this is answered, and none of the three can be read from here.','']);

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
console.log('people',Object.keys(PEOPLE).length,'notes',Object.keys(NOTES).length,'leads',NEXT.length);
