const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;

NOTES['369']='Donald Lines Jacobus, “The Father of the Concord Wheelers,” The American Genealogist 14 (1937): 1–4, establishing the parentage of the Concord and Fairfield Wheelers from the will of Thomas Wheeler of Cranfield, dated 7 December 1627 with a codicil of 18 June 1633 (Bedfordshire Wills 1637/110). Quoted and cited in Raymond David Wheeler, The Wheeler Genealogy: The Wheeler Family of Cranfield, Bedfordshire, vol. 3. https://web.cortland.edu/wheeler/Genealogy/Appendices/appendix%2000%20I.pdf';
NOTES['370']='Donald Lines Jacobus, History and Genealogy of the Families of Old Fairfield, vol. 1 (1930), Wheeler of Fairfield, pp. 662–663, giving the will of Thomas Wheeler dated 5 May 1654 and proved 23 August 1654, and the will of Ann Wheeler dated 21 August 1659. https://archive.org/details/isbn_0806312971_1';
NOTES['371']='James Savage, A Genealogical Dictionary of the First Settlers of New England, vol. 1, under Bennett: “JAMES, Concord, freem. 13 Mar. 1639, by w. Hannah, eldest d. of the first Thomas Wheeler of C. … rem. with his f.-in-law to Fairfield, 1644.” No origin or parents are given. https://archive.org/details/genealogicaldic01savarich';
NOTES['372']='Cornelius Steenrod, captain in the 1st New York Regiment, recognised as a patriot ancestor by the Sons of the American Revolution (P-296822) and the Daughters of the American Revolution (A108384). An SAR application approved in 2023 runs Cornelius to Daniel to Elizabeth Steenrod.';
NOTES['373']='FamilySearch community tree, public ancestor pages for Elizabeth Steenrod (4SZT-1YF), Daniel Steenrod (LC72-RD2), Nancy Gater (KHK4-8SK) and Capt. Cornelius Steenrod (LCYQ-XLK), read December 2026. https://ancestors.familysearch.org/en/4SZT-1YF/x';

const addPL=(k,v)=>{if(!PL[k])PL[k]=v};
addPL('cranfield',['Cranfield, Bedfordshire',52.070,-0.613]);
addPL('salemcenter',['Salem Center, Westchester County, New York',41.333,-73.597]);

const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[],lk:0},o)};

// ---- Wheeler: one generation back, on a will
add('TwheelerElder',{n:'Thomas Wheeler the elder',dates:'1563–1635',line:'b',rel:'Your 10th great-grandfather',
 bio:'Of Wharley End and then Bourne End in Cranfield, Bedfordshire. His will, made in December 1627 with a codicil of 1633, names the sons who went to Massachusetts, and it is the document that ties the Concord and Fairfield Wheelers to an English family. Donald Lines Jacobus set the family out from it in 1937 — seven years after his own Old Fairfield appeared, which is why that book shows our Thomas with no father. There were three contemporary Thomas Wheelers in the one parish, and the register tells them apart only by where in the village they lived.',
 bc:['369']});
Object.assign(PEOPLE.thomasW,{dates:'1589–1654',par:['TwheelerElder'],
 bio:'Baptised at Cranfield in Bedfordshire and a freeman of Concord, Massachusetts, before he moved to Fairfield. His will of 5 May 1654, proved that August, leaves to his wife Ann, his sons Thomas and John, his daughter Sarah, an unnamed daughter, and four Bennett grandchildren — Mary, James, Thomas and John. That unnamed daughter is Hannah, and the will is what proves the Bennett link.',
 bc:['370','369','106']});
Object.assign(PEOPLE.annW,{dates:'1591–1659',
 bio:'Her own will, made 21 August 1659 and the companion to her husband’s, names the children of her daughter Hannah, among them granddaughters Sarah and Hannah Bennett — a different set of grandchildren from the four her husband had named five years before. She is widely called Anne Halsey, of Flamstead in Hertfordshire, but Jacobus would not vouch for it: that surname comes from The Wheeler Family in America of 1914, which he said he could not follow. We leave her parents open.',
 bc:['370','369']});
Object.assign(PEOPLE.jamesB1,{
 bio:'Freeman of Concord, Massachusetts, in 1639, and at Fairfield from 1644, where he died in 1659. He is where this line stops. Savage in 1860 and Jacobus in 1930 both set him out and neither gives him parents, a birthplace or an English origin, and nothing has been attached to him since. The parents often seen online — Nicholas and Jane Brown of Cranfield — rest on no cited record at all, and the Cranfield detail looks borrowed from his wife’s parish rather than his own.',
 bc:['106','371']});

// ---- Steenrod: Elizabeth's mother, and Daniel's father
add('TnancyGater',{n:'Nancy Gater',dates:'1785–1823',line:'w',rel:'Your 5th great-grandmother',lk:1,sp:['TdanielSt'],
 bio:'Born in Ohio County, Virginia, and married to Daniel Steenrod there in 1806. All ten of his children were hers. She died at thirty-eight and is buried at the Stone Church in Wheeling; her granddaughter Anne Gaither Thompson, born in 1835, carries her name.',bc:['373']});
add('TcornSt',{n:'Capt. Cornelius Steenrod',dates:'1735–1796',line:'w',rel:'Your 6th great-grandfather',lk:1,
 bio:'Born at Salem Center in Westchester County, New York, and a captain in the 1st New York Regiment during the Revolution — both the Sons and the Daughters of the American Revolution recognise him as a patriot ancestor. He went west to Ohio County, Virginia, and died at Elm Grove in 1796, where he is buried at the Stone Church. Which of his wives was Daniel’s mother is not settled: the public tree says Amy Elizabeth Briggs, an approved SAR line says Mary Elizabeth Caldwell, and the two women look to have been run together.',
 bc:['372','373']});
Object.assign(PEOPLE.TdanielSt,{dates:'1784–1864',par:['TcornSt'],sp:['TnancyGater'],
 bio:'Born in Dutchess County, New York, and at Wheeling for some forty years. He kept a tavern on the National Road, built and repaired its bridges, and made a fortune. His son Lewis sat in Congress. He died in April 1864 and is buried at the Stone Church.',
 bc:['113','253','364','373']});
Object.assign(PEOPLE.TelizSt,{par:['TdanielSt','TnancyGater'],
 bio:'The second daughter of Daniel Steenrod and Nancy Gater, born at Wheeling in April 1817 and married to George Western Thompson in 1832. She outlived all four of her sons. Her brother Lewis Steenrod was a member of Congress. She is buried at Elm Grove.',
 bc:['113','114','253','373']});

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1627.93,'7 Dec 1627','Thomas Wheeler makes his will at Cranfield','The will that names his sons, and the document three hundred years later that let Jacobus tie the Concord Wheelers to an English parish.',['TwheelerElder'],'cranfield',['369']);
E(1654.34,'5 May 1654','Thomas Wheeler’s will at Fairfield','It leaves to his wife Ann, two sons, a daughter Sarah, an unnamed daughter, and four Bennett grandchildren. Proved that August.',['thomasW','annW','hannahW'],null,['370']);
E(1659.64,'21 Aug 1659','Ann Wheeler’s will','Made in the year her son-in-law James Bennett died, it names her daughter Hannah’s children, including granddaughters Sarah and Hannah Bennett.',['annW','hannahW'],null,['370']);
E(1806.5,'1806','Daniel Steenrod marries Nancy Gater','In Ohio County, Virginia. Ten children followed.',['TdanielSt','TnancyGater'],null,['373']);
E(1823.5,'1823','Nancy Gater dies','She was thirty-eight, and left ten children. Buried at the Stone Church, Wheeling.',['TnancyGater'],null,['373']);
E(1864.33,'28 Apr 1864','Daniel Steenrod dies at Wheeling','After about forty years on the National Road.',['TdanielSt'],null,['373']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['thomasW','TwheelerElder','ok','Thomas Wheeler’s father','The will of Thomas Wheeler of Cranfield, made 7 December 1627 with a codicil of 1633, names the sons who emigrated. Jacobus published the family from it in The American Genealogist in 1937, separating three contemporary Thomas Wheelers of the parish by the locality tags the register gives them. This is a record, not a tree, and it is why the link can be stated plainly even though Jacobus’s own 1930 book left our Thomas fatherless.',['369','370']]);
PROOF.push(['TdanielSt','TcornSt','likely','Daniel Steenrod’s father','The public tree gives Daniel as a son of Capt. Cornelius Steenrod, and an SAR application approved in 2023 runs the same line from Cornelius through Daniel to Elizabeth. The attached records on the tree itself are thin, so this is likely rather than proved. Which wife was Daniel’s mother is openly contradicted between the two, so we name no mother for him.',['372','373']]);
PROOF.push(['jamesB1','nicholasBennett','no','James Bennett’s supposed parents','Nicholas and Jane Brown of Cranfield, Bedfordshire, are widely given online as his parents, with a birth in 1618 and a crossing on the Hercules as an indentured servant. None of it carries a cited record. Savage in 1860 and Jacobus in 1930 both give him no origin at all, and the Cranfield detail appears to be borrowed from his wife’s parish. The line stops with him.',['106','371']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
let md=0;(function w(i,d){if(d>md)md=d;(PEOPLE[i].par||[]).forEach(q=>w(q,d+1))})('emmett',0);
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'depth',md,'BAD',bad.length);
bad.slice(0,12).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);

let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
