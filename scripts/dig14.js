const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['430']='WikiTree profiles Davis-84907 (Joan (Davis) Sommers) and Davis-84908 (Raymond Davis), last modified 7 April 2021, managed by a member of the family. The stated sources are “My mother, my memory” and “To the best of my knowledge” — first-hand family recollection, not a record. https://www.wikitree.com/wiki/Davis-84907';
if(!PL.battleCreek)PL.battleCreek=['Battle Creek, Calhoun County, Michigan',42.321,-85.180];
if(!PL.laJolla)PL.laJolla=['La Jolla, San Diego, California',32.847,-117.274];
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};

add('TraymondDavis',{n:'Raymond Davis',dates:'c. 1898–c. 1972',line:PEOPLE.joan.line,rel:'Your great-grandfather',sp:['joan'],lk:1,
 bio:'Named at last, in December 2026, and from an unexpected direction: a family tree on WikiTree kept by one of Joan’s own relatives, which gives her father as Raymond Davis, born about 1898 and died about 1972. Nothing else about him is recorded there — no birthplace, no parents, no wife. The source given is “to the best of my knowledge,” so this is a family’s memory rather than a document, and his dates are marked uncertain even by the person who supplied them. But it is the first given name anyone has had for him, and it is what turns an unsearchable surname into a searchable one.',
 bc:['430']});
PEOPLE.joan.par=['TraymondDavis'];
PEOPLE.joan.bio=String(PEOPLE.joan.bio||'')+' Her father is now named — Raymond Davis — from a tree kept by a relative. The same tree raises a problem it is better to state than to smooth over: it puts her birth in 1929 at Battle Creek in Calhoun County, Michigan, and her death about 2001 at La Jolla in California. Two record-based sources say otherwise about the birth. The 1950 enumerator wrote that she was born in Missouri, and the Social Security applications index gives the same state for the Ann Jule Davis who matches her in every other respect. Family memory against two records is a real conflict, and it could break either way: the memory has her name exactly right through two changes, Davis to Stern to Sommers, which is not the sort of thing people misremember, while “of St. Louis” on the 1951 licence may record where she was living rather than where she was born. The question is worth putting to the family directly, and her Michigan birth certificate — which would name her mother’s maiden name — would end it.';
PEOPLE.joan.bc=[...new Set([...(PEOPLE.joan.bc||[]),'430'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(2001.5,'c. 2001','Joan dies as Ann Sommers','The family places her death at La Jolla in California, and the Social Security applications index has an Ann Jule Davis, born in Missouri, dying in 2001.',['joan'],'laJolla',['430','427']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['joan','TraymondDavis','likely','Joan’s father','Raymond Davis, born about 1898 and died about 1972, from a WikiTree profile kept by a member of the family whose stated source is “to the best of my knowledge.” That is first-hand recollection, not a record, and the dates are marked uncertain by the person who gave them — but the same tree carries Joan’s own name correctly through two marriages, Davis to Stern to Sommers, which is not a thing people get right by accident. Treat the name as a strong lead and the dates as approximate. His own parents are unknown even to the family.',['430']]);
PROOF.push(['joan','joan','no','Where Joan was born','Unresolved, and the two answers cannot both be right. The family’s tree says Battle Creek, Calhoun County, Michigan, in 1929. The 1950 census enumerator wrote Missouri, and the Social Security applications index gives Missouri for the Ann Jule Davis who matches on name, middle name and year of death. Her age also disagrees: 22 in April 1950 and 23 in June 1951 both point to 1927 or early 1928, not 1929. Two records against one memory would normally settle it, but the memory is unusually well informed about everything else. The decisive document is her own birth certificate — Michigan records name the mother’s maiden name — and it can only be ordered by a direct descendant, which this family has.',['430','427']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
