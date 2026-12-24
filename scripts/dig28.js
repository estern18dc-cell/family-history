const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['476']='A Report of the Record Commissioners of the City of Boston, containing Boston births, baptisms, marriages and deaths, 1630–1699 (Boston, 1883), the ninth report: “Joseph of Samuel & Susanna Gray born Dec. 6” in the births for 1687, with siblings Elizabeth, Susanna, Rebecca and John; and in the marriages, “Samuel Gray of Salem & Susanna Baster of Boston were married by Rev. Saml Willard Apr. 15.” https://archive.org/details/reportofrecordco09bost';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const L=PEOPLE.TjosephGray1.line;

add('TsamuelGray',{n:'Samuel Gray',line:L,
 bio:'Of Salem when he married, and settled at Boston after. Five of his children by Susanna are entered in the Boston births — Elizabeth, Joseph, Susanna, Rebecca and John — and he named a daughter for his wife and another Rebecca, which is the name his son Joseph’s own wife would carry. Nothing else about him has been found here; Salem, where he came from, keeps its own vital records, and his parents would be in them.',bc:['476']});
add('TsusannaBaster',{n:'Susanna Baster',line:L,sp:['TsamuelGray'],
 bio:'Of Boston, and married there to Samuel Gray of Salem by the Rev. Samuel Willard — the minister of the town’s Third Church, the Old South. Baster is a name the Boston records carry in its own right, spelled Bastar and Bastarr as well, and it should not be read as a mangling of Baxter, which the same records keep separate.',bc:['476']});
PEOPLE.TsamuelGray.sp=['TsusannaBaster'];
PEOPLE.TjosephGray1.par=['TsamuelGray','TsusannaBaster'];
PEOPLE.TjosephGray1.bio=String(PEOPLE.TjosephGray1.bio||'')+' The Boston record gives him exactly: “Joseph of Samuel & Susanna Gray born Dec. 6,” among the births of 1687, which is where this tree had already placed his birth from another source. He had four recorded siblings — Elizabeth, Susanna, Rebecca and John.';
PEOPLE.TjosephGray1.bc=[...new Set([...(PEOPLE.TjosephGray1.bc||[]),'476'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1687.93,'6 Dec 1687','Joseph Gray is born at Boston','“Joseph of Samuel & Susanna Gray born Dec. 6.” One line in the town’s birth register, and it is what gives this branch two more generations.',['TjosephGray1','TsamuelGray','TsusannaBaster'],'bostonNE',['476']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['TjosephGray1','TsamuelGray','ok','Joseph Gray’s parents','Samuel and Susanna Gray, from the Boston birth register itself: “Joseph of Samuel & Susanna Gray born Dec. 6,” entered among the births of 1687. This is a contemporary town record naming both parents, not a later reconstruction, and the year matches what this tree already held for his birth from an independent source.',['476']]);
PROOF.push(['TsamuelGray','TsusannaBaster','likely','Susanna’s maiden name, and Samuel’s Salem origin','From the Boston marriage entry, “Samuel Gray of Salem & Susanna Baster of Boston were married by Rev. Saml Willard Apr. 15” — the right pair of forenames, in the right town, and a surname the records keep distinct from Baxter. What cannot be pinned down is the year. The marriages in this volume are grouped by year but the printed headings survive the scanning poorly, and the nearest legible year to this entry is too far off to rely on. The entry is bounded at one end by Samuel Willard, who was minister of Boston’s Third Church from 1678, and at the other by the first recorded child of the couple; within that span nothing fixes it. So the identification rests on the names rather than on a date, and is marked likely for that reason alone.',['476']]);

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
