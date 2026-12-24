const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['475']='Samuel P. May, The Descendants of Richard Sares (Sears) of Yarmouth, Mass. (Albany, 1890), Appendix: “Other Families of Sears,” p. 567, printing the 1732 will of Alexander Sears of Boston and quoting Rev. E. H. Sears. https://archive.org/details/descendantsofric00mays';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const L=PEOPLE.TrebeccaSears.line;
if(!PL.bostonNE)PL.bostonNE=['Boston, Massachusetts',42.360,-71.058];

add('TalexSears',{n:'Alexander Sears',dates:'d. after 1732',line:L,
 bio:'A shipwright in Boston, with a yard opposite the end of Prince Street on Fish Street — now Ann Street — and a house on Charter Street, where the Rev. E. H. Sears said he and his wife “lived all their lives.” He was admitted to church membership on 23 May 1722, taken in, the record notes, after the minister. His will of 1732 is the document that holds this family together: it leaves fifty pounds to his daughter Sarah, a spinster, with bed, bedding and furniture “to make her equal to the rest,” and divides the residue among his children — Rebecca Hill, Sarah Sears, Mary Treat, Joyce Marble, Ann Phillips, Hannah Snelling and Deliverance Atkins. Seven daughters and no surviving son, every one but Sarah named by a married surname, which is how a shipwright’s will comes to be a genealogy. One correction worth making plainly: he appears in Samuel May’s Sears genealogy only in the appendix of “Other Families of Sears,” which means that the standard authority on the family could not connect him to Richard Sears of Yarmouth, the immigrant from whom most American Searses descend. These are Boston Searses, and their own origin is not shown.',bc:['475']});
add('TrebeccaSearsW',{n:'Rebecca, wife of Alexander Sears',line:L,sp:['TalexSears'],
 bio:'Known from her husband’s will and from one sentence of family memory: “Alexander Sears and his wife Rebecca were two most worthy people, who lived all their lives on Charter street.” Her maiden name is not given there, and her daughter and granddaughter both carried her forename.',bc:['475']});
PEOPLE.TalexSears.sp=['TrebeccaSearsW'];
PEOPLE.TrebeccaSears.par=['TalexSears','TrebeccaSearsW'];
PEOPLE.TrebeccaSears.dates='1686–after 1732';
PEOPLE.TrebeccaSears.bio=String(PEOPLE.TrebeccaSears.bio||'')+' Born at Boston on 12 August 1686, the eldest of Alexander Sears’s seven daughters, and married to Joseph Gray on 27 June 1706 — a marriage of ten years, since he died in 1716 and left her widowed at thirty. She married again, to Arthur Hill “of Great Britain,” and it is as Rebecca Hill that she appears first in the list of children in her father’s will of 1732. That second marriage leads somewhere unexpected. Her son by Hill, Alexander Hill, married Thankful Allen; their son Alexander Sears Hill took his degree at Harvard in 1764 and married Mary Richey of Philadelphia; and their daughter Lucy Hill married the Rev. Oliver Everett of Boston on 6 November 1787 and became the mother of Edward Everett — the orator who spoke for two hours at Gettysburg before Lincoln spoke for two minutes. This family descends from her first marriage and Everett from her second, so he is no ancestor here; but the same woman stands at the head of both.';
PEOPLE.TrebeccaSears.bc=[...new Set([...(PEOPLE.TrebeccaSears.bc||[]),'475'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1706.49,'27 Jun 1706','Rebecca Sears marries Joseph Gray','She was nineteen, the eldest of a Boston shipwright’s seven daughters. He died ten years later.',['TrebeccaSears','TjosephGray1'],'bostonNE',['475']);
E(1732,'1732','Alexander Sears makes his will','Fifty pounds to Sarah, a spinster, with bed and bedding “to make her equal to the rest,” and the residue among seven daughters — Rebecca Hill, Sarah Sears, Mary Treat, Joyce Marble, Ann Phillips, Hannah Snelling and Deliverance Atkins.',['TalexSears','TrebeccaSearsW','TrebeccaSears'],'bostonNE',['475']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['TrebeccaSears','TalexSears','ok','Rebecca Sears’s parents','Alexander Sears, shipwright of Boston, and his wife Rebecca. His will of 1732 names her first among his children — as “Rebecca Hill,” by her second husband — and May’s Sears genealogy gives her birth at Boston on 12 August 1686 and her marriage to Joseph Gray on 27 June 1706 in the same entry. Two independent things agree: the will names her, and the printed birth and marriage dates fit the Joseph Gray of this tree, who died in 1716 and whose widow therefore had reason to be a Hill by 1732.',['475']]);
PROOF.push(['TalexSears','TalexSears','no','The Boston Searses as descendants of Richard Sears of Yarmouth','A connection often assumed and not supported. Samuel May’s Descendants of Richard Sares (1890) is the standard authority on the family, and he places Alexander Sears of Boston not in the main descent but in his appendix of “Other Families of Sears” — which is where he put the Searses he could not link to the Yarmouth immigrant. Richard Sears of Yarmouth is the ancestor of most American Searses and has a large documented posterity, so the temptation to attach a stray Boston family to him is obvious; May, who had every reason to want the connection, did not make it. The origin of these Searses is simply unknown, and Boston shipwrights of the 1680s are as likely to have come straight from England as from Cape Cod.',['475']]);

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
