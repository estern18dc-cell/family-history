const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['477']='Vital Records of Newbury, Massachusetts, to the End of the Year 1849, vol. 1, Births (Salem: Essex Institute, 1911), under Webster: “Mary, d. [John. ct. r. and S. dup.], May 24 [1667. ct. r. and S. dup.].” The bracketed matter is supplied from the Ipswich quarterly court records and the Salem duplicate, the town entry itself being incomplete. https://archive.org/details/vitalrecordsofne01newb_0';
NOTES['478']='Vital Records of Salem, Massachusetts, to the End of the Year 1849, Births (Salem: Essex Institute), under West: “John, s. Thomas and Phebe, 9 : 7 m: 1667,” and “Benjamin, s. Thomas and Phebe, Oct. 1, 1665. ct. r.” https://archive.org/details/vitalrecordsofsa00salemas';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
if(!PL.newburyMA)PL.newburyMA=['Newbury, Essex County, Massachusetts',42.797,-70.874];
if(!PL.salemMA)PL.salemMA=['Salem, Essex County, Massachusetts',42.519,-70.896];

// --- Mary Webster of Newbury
add('TjohnWebster',{n:'John Webster',line:PEOPLE.TmaryWebster.line,
 bio:'Of Newbury, where a long row of his children is entered in the town births between 1655 and 1681 — John, Mary, Sarah, Abigail, Lucy, a second Mary, Steven, Ann, Nicholas, Jonathan. Two daughters called Mary, the first born in 1658 and the second in 1667, which usually means the first did not live. His wife is not named in any of those entries: early Newbury recorded the father alone. Which John Webster he was is a question this record cannot answer either — the name is common in Essex County in these years, and the Newbury marriages would be needed to place him.',bc:['477']});
PEOPLE.TmaryWebster.par=['TjohnWebster'];
PEOPLE.TmaryWebster.dates='1667–';
PEOPLE.TmaryWebster.bio=String(PEOPLE.TmaryWebster.bio||'')+' The Newbury register gives her as “Mary, d. [John], May 24 [1667]” — and the brackets are worth explaining, because they are the reason this entry is trustworthy rather than less so. The town’s own book was incomplete here, and the editors supplied the father’s name and the year from two independent places: the Ipswich quarterly court records and the Salem duplicate copy. Three records, two of them external to the town, agree on the same child.';
PEOPLE.TmaryWebster.bc=[...new Set([...(PEOPLE.TmaryWebster.bc||[]),'477'])];

// --- John West of Salem
add('TthomasWest',{n:'Thomas West',line:PEOPLE.TjohnWest.line,
 bio:'Of Salem, with at least two sons entered in the town births — Benjamin on 1 October 1665 and John in September 1667. Nothing further about him has been established here; the Salem Searses, Wests and Henrys of these decades are numerous, and the Essex County quarterly court files are where a man of this standing leaves his traces.',bc:['478']});
add('TphebeWest',{n:'Phebe',line:PEOPLE.TjohnWest.line,sp:['TthomasWest'],
 bio:'Named in the Salem birth entries of both her sons, and nowhere else so far. Her maiden name is not given.',bc:['478']});
PEOPLE.TthomasWest.sp=['TphebeWest'];
PEOPLE.TjohnWest.par=['TthomasWest','TphebeWest'];
PEOPLE.TjohnWest.bio=String(PEOPLE.TjohnWest.bio||'')+' The Salem register has him as “John, s. Thomas and Phebe, 9 : 7 m: 1667.” That dating is the old reckoning, in which March is the first month, so the seventh month is September and the date is 9 September 1667 — which is exactly where this tree had already put his birth from another source, and what makes the identification firm rather than merely possible. A brother Benjamin had been born on 1 October 1665.';
PEOPLE.TjohnWest.bc=[...new Set([...(PEOPLE.TjohnWest.bc||[]),'478'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1667.4,'24 May 1667','Mary Webster is born at Newbury','The town’s own entry was incomplete; her father’s name and the year come from the Ipswich court records and the Salem duplicate, which agree.',['TmaryWebster','TjohnWebster'],'newburyMA',['477']);
E(1667.69,'9 Sep 1667','John West is born at Salem','“John, s. Thomas and Phebe, 9 : 7 m: 1667” — the seventh month being September in the old reckoning, where March came first.',['TjohnWest','TthomasWest','TphebeWest'],'salemMA',['478']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['TmaryWebster','TjohnWebster','ok','Mary Webster’s father','John Webster of Newbury, from the printed Newbury births. The town entry was defective, so the editors filled it from the Ipswich quarterly court records and from the Salem duplicate, both of which supply the father’s name and the year — three records agreeing, two of them kept outside the town. The date, 24 May 1667, matches what this tree already held for her birth. Her mother is not named: early Newbury entered the father alone. And which John Webster this was is a separate question the birth record cannot settle, the name being common in Essex County then.',['477']]);
PROOF.push(['TjohnWest','TthomasWest','ok','John West’s parents','Thomas West and Phebe, from the printed Salem births: “John, s. Thomas and Phebe, 9 : 7 m: 1667.” Read in the old reckoning, where March is the first month, that is 9 September 1667 — the month this tree had independently for his birth. A brother Benjamin, son of the same couple, was born 1 October 1665. Phebe’s maiden name is not given in either entry.',['478']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'openends',[...anc].filter(k=>!(PEOPLE[k].par||[]).length).length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
