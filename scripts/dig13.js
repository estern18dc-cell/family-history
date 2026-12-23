const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['429']='FamilySearch public ancestor pages for the Kirby family of Georgia, with the attached census, marriage and burial records.';
if(!PL.dekalbGA)PL.dekalbGA=['DeKalb County, Georgia',33.771,-84.227];
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
add('TtollJeffK',{n:'Tolleson Jefferson Kirby Sr.',dates:'1874–1930',line:PEOPLE.TtollesonKi.line,
 rel:'A Kirby cousin, not a direct ancestor',par:['TstephenKirby','TmaryAnnMann'],sp:['TlauraLittle'],
 bio:'Born in Georgia on 2 February 1874 to Stephen Kirby, then sixty-nine, and Mary Ann Mann, then thirty-four. He married Laura Lucinda Little in Pickens County on 24 February 1904 and they had eight children, four sons and four daughters. He was in Fulton County in 1920 and DeKalb County in 1930, and died there on 13 April 1930 aged fifty-six, buried at New Hope Cemetery in Dunwoody. He is included here not as an ancestor but as evidence: the forename Tolleson is still being handed down three generations after John Tolleson of the Revolution, and that habit of carrying a surname forward is the whole reason this line could be traced at all. His father Stephen was very probably a brother of our own Tolleson Kirby, which would make him a cousin rather than a grandfather — the exact degree is not yet established.',
 bc:['429']});
add('TstephenKirby',{n:'Stephen Kirby Sr.',dates:'b. c. 1805',line:PEOPLE.TtollesonKi.line,rel:'Probably a brother of Tolleson Kirby',sp:['TmaryAnnMann'],
 bio:'Of Georgia, and sixty-nine when his son Tolleson Jefferson was born in 1874. Born about 1805, he fits as a brother of our Tolleson Kirby of about 1813, which would put them both among Richard Kirby’s sons — but the relationship is inferred from dates and from the shared Tolleson name, not from a record.',bc:['429']});
add('TmaryAnnMann',{n:'Mary Ann Mann',dates:'b. c. 1840',line:PEOPLE.TtollesonKi.line,rel:'Wife of Stephen Kirby',sp:['TstephenKirby'],
 bio:'Thirty-four when her son Tolleson Jefferson was born in 1874, so some thirty-five years younger than her husband.',bc:['429']});
add('TlauraLittle',{n:'Laura Lucinda Little',line:PEOPLE.TtollesonKi.line,rel:'Wife of Tolleson Jefferson Kirby',sp:['TtollJeffK'],
 bio:'Married Tolleson Jefferson Kirby in Pickens County, Georgia on 24 February 1904.',bc:['429']});
const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1904.15,'24 Feb 1904','Tolleson Jefferson Kirby marries in Pickens County','Thirty years after his birth, and well over a century after the John Tolleson whose surname he still carried as a forename.',['TtollJeffK','TlauraLittle'],'dekalbGA',['429']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['TtollJeffK','TstephenKirby','likely','How the Kirby cousins fit','Tolleson Jefferson Kirby Sr. (1874–1930) is a son of Stephen Kirby and Mary Ann Mann, which is well recorded. What is not recorded is how Stephen joins our own line. His birth about 1805 fits a brother of our Tolleson Kirby of about 1813, which would make them both sons of Richard Kirby and Lovicy Tolleson — and the repetition of the Tolleson forename across both branches supports it. But that is an inference from dates and naming, not a document, so he is shown here as a cousin rather than grafted onto the direct line.',['429']]);
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
