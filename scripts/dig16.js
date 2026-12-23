const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['433']='Confirmed by the family in December 2026.';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const LN=PEOPLE.joan.line;

add('TjuleDavis',{n:'Jule Davis',line:LN,rel:'Your great-grandmother',sp:['TraymondDavis'],
 bio:'Joan’s mother, and the answer to a question that took most of a day. Her daughter was christened Joan Jule Davis, and the middle name had been the one real handle on this family — but it was always read as a maiden surname, and searched for as one. It is not. A sweep of St. Louis found sixty-three people called Jule and every one bore it as a forename; there was no Jule family there at all. Jule is a German-American woman’s given name, and Joan was simply named for her mother. Her maiden name is now the open question on this side of the family.',
 bc:['433']});
PEOPLE.joan.par=['TraymondDavis','TjuleDavis'];
PEOPLE.TraymondDavis.sp=['TjuleDavis'];
PEOPLE.TraymondDavis.bio=String(PEOPLE.TraymondDavis.bio||'')+' His wife is now named too: Jule. One candidate can be struck on the strength of it — a Raymond B. Davis Jr. who died in St. Louis in 1955, whose certificate gives his mother as Nancy O. Marrs. Whatever family that was, it was not this one.';
PEOPLE.TraymondDavis.bc=[...new Set([...(PEOPLE.TraymondDavis.bc||[]),'433'])];

add('TraymondJr',{n:'Raymond Davis Jr.',line:LN,rel:'Joan’s brother',par:['TraymondDavis','TjuleDavis'],
 bio:'A son of Raymond and Jule Davis, and Joan’s brother. The family carried the name on for a third generation.',bc:['433']});

PEOPLE.joan.bio=String(PEOPLE.joan.bio||'')+' Her parents are now named by the family: Raymond Davis and Jule Davis. That resolves the middle name — she was named for her mother, not for a vanished maiden surname — and it leaves one question in its place, which is what Jule’s own surname was before she married.';
PEOPLE.joan.bc=[...new Set([...(PEOPLE.joan.bc||[]),'433'])];

PROOF.push(['joan','TjuleDavis','ok','Joan’s mother','Jule Davis, confirmed by the family. It also explains the middle name and closes a false trail: Joan Jule Davis was named for her mother, and “Jule” was never a maiden surname. The documentary evidence had already pointed this way without being able to say so — of sixty-three people called Jule in St. Louis in 1950, every one bore it as a given name, and the only Missouri surnames starting so were Julean, Juler and Juleson. Her maiden name remains unknown, and is now the thing to look for.',['433']]);
PROOF.push(['TraymondDavis','TraymondDavis','no','Raymond B. Davis of St. Louis','Struck. Before Joan’s mother was named, a Raymond B. Davis Jr. who died in St. Louis in 1955 looked promising: born about 1921, which implied a father born in the late 1890s, matching Raymond Davis. His death certificate names his mother as Nancy O. Marrs. With Jule now confirmed as Raymond’s wife, that family is not this one. Four other Missouri candidates fall with it — the mothers recorded were Jean Campbell, Ora Richey, Calvina Miller and Judith Scharf, and none is a Jule.',['433']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
