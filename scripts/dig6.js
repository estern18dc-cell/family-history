const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;

NOTES['378']='Robert Charles Anderson, The Great Migration: Immigrants to New England, 1634–1635, vol. 3 (G–H), p. 173, on Hugh Gunnison: born about 1612, origins unknown, emigrated 1635, no parents identified; and his second wife Sarah identified as a daughter of Thomas Blower and Alice Frost. The volume is behind a subscription, so this is taken from the Great Migration Study Project’s own published profile rather than from the printed page. https://americanancestors.org/publications/great-migration-study-project';
NOTES['379']='George W. Gunnison, Genealogy of the Descendants of Hugh Gunnison of Boston, Mass. (1880), pp. 13–14: “Tradition informs us that Hugh Gunnison was born in Sweden … My father had this direct from his grandfather, who was born in 1713.” The same pages then give the records that contradict the tradition’s details. https://archive.org/details/genealogyofdesce00gunn';
NOTES['380']='Charles Henry Pope, The Pioneers of Maine and New Hampshire (1908), p. 86, a fully record-cited entry for Hugh Gunnison that gives him no origin and no parents, and records his widow Sarah’s 1660 letter mentioning her “father Tilly.” https://archive.org/details/pioneersofmainen00pope';
NOTES['381']='Parish registers of Sudbury, Stanstead and Glemsford in Suffolk for the Blower and Frost families, including the marriage of Edward Frost and Thomasina Belgrave at Glemsford, 26 September 1585. Read through the FamilySearch public pages for Thomas Blower (LCWJ-MNS), Alice Frost (MHY8-SW1) and Edward Frost (LCFK-X4R), which carry the register entries. https://ancestors.familysearch.org/en/LCWJ-MNS/x';
NOTES['382']='Nelson Otis Tiffany, The Tiffanys of America (Buffalo, 1901), the authorised family history, which knows of no English baptism, birth date or parents for Humphrey Tiffany and says only that he “probably came from Yorkshire.” https://archive.org/details/tiffanysofameric00tiff';
NOTES['383']='Mary Banning Friedlander, “Block Island Settlers of Joshua’s Town, Lyme, Connecticut, 1701–1800,” New England Historical and Genealogical Register 153 (1999), at p. 453, which calls Humphrey “probably the man of that name who was baptized at St John’s, Hackney, London, 4 June 1630, son of Henry and Elizabeth (___) Tiffany.” The baptism itself is London Metropolitan Archives, parish registers P79/JN1/022. The article is behind a subscription and is cited here from sources that quote it.';

const addPL=(k,v)=>{if(!PL[k])PL[k]=v};
addPL('sudburysf',['Sudbury, Suffolk',52.039,0.730]);
addPL('glemsford',['Glemsford, Suffolk',52.106,0.673]);
addPL('hackney',['Hackney, Middlesex',51.546,-0.056]);

// ---- Hugh Gunnison: the Swedish birth does not survive its own source
Object.assign(PEOPLE.hugh,{dates:'c. 1612–c. 1660',
 bio:'In Boston by 1634 or 1635 as a servant to Richard Bellingham, a future governor of Massachusetts, who had himself come from Boston in Lincolnshire. In 1637 he was among the men ordered to give up their weapons for siding with Anne Hutchinson. He kept the King’s Arms tavern, sold it in 1651 for £600 — a great sum — and moved north to Kittery, where he was a commissioner, a judge of common pleas and a deputy. He died between September 1659 and March 1660. The family long said he was born in Sweden, but that rests on a tradition written down in 1880 at third hand, and the same pages that record it also print the records that contradict its details. The Great Migration project gives his origins as simply unknown, and the surname is an English one. We leave his birthplace open.',
 bc:['59','60','274','378','379','380']});

// ---- his second wife: Blower, not Tilly
Object.assign(PEOPLE.sarahTi,{n:'Sarah Blower',dates:'c. 1619–',aka:'Sarah Lynn, Sarah Gunnison, Sarah Tilly',
 bio:'Born at Sudbury in Suffolk and already the widow of Henry Lynn when she married Hugh in May 1647. She married twice more after him. She is the ancestor of this line — Elihu was her son, not the first wife’s. She was long called Sarah Tilly, because in 1660 she spoke of her “father Tilly”; he was in fact her stepfather, her mother Alice having remarried a Tilley after Thomas Blower died. Her own father was Thomas Blower of Sudbury.',
 bc:['378','380','381']});
Object.assign(PEOPLE.williamTi,{n:'Thomas Blower',dates:'of Sudbury, Suffolk',
 bio:'Of Sudbury in Suffolk, named by the Great Migration project as Sarah’s father. The Suffolk parish registers carry the family, and his daughter’s later talk of a “father Tilly” is explained by his widow’s remarriage rather than by his own name.',
 bc:['378','381']});
Object.assign(PEOPLE.aliceTi,{n:'Alice Frost',dates:'1594–1649',par:['TedwardFr','TthomasinaB'],
 bio:'Baptised at Stanstead in Suffolk in November 1594 and married to Thomas Blower at Stanstead on 19 November 1612. After his death she married a Tilley, which is how her daughter came to speak of a father of that name. She died in 1649 at Barnstable in Massachusetts, having followed her children across.',
 bc:['381','378']});

const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[],lk:0,line:'g'},o)};
add('TedwardFr',{n:'Edward Frost',dates:'1560–1616',rel:'Your 11th great-grandfather',sp:['TthomasinaB'],
 bio:'Baptised at Glemsford in Suffolk in March 1560, and married there to Thomasina Belgrave on 26 September 1585. The Frosts of Glemsford and Stanstead are a well-recorded Suffolk family, and the marriage entry survives in the parish register.',bc:['381']});
add('TthomasinaB',{n:'Thomasina Belgrave',dates:'b. c. 1565',rel:'Your 11th great-grandmother',sp:['TedwardFr'],
 bio:'Married Edward Frost at Glemsford in September 1585.',bc:['381']});

// ---- Humphrey Tiffany: say why the line stops, and what not to believe
Object.assign(PEOPLE.humphrey,{
 bio:'The first of the American Tiffanys, and the ancestor of all of them. He first appears at Rehoboth on 22 January 1663, permitted “to be a sojourner and to buy or hire.” He was killed by lightning on 15 July 1685, on the road to Boston — Samuel Sewall noted it in his diary — and his widow Elizabeth was granted administration that October. He is often given a baptism at St John at Hackney in London on 4 June 1630, as a son of Henry and Elizabeth Tiffany. That baptism is real, but the identification of the child with our man is an inference, published with the word “probably” and never more than that; the authorised family history of 1901 knew of no English origin at all. The elaborate English ancestry circulated above those parents — a Henry of Yorkshire, an Elizabeth Mary Smith, a Jenour, a Stapleton — collapses on inspection, with mothers aged fourteen and parishes stitched together, and none of it is recorded here.',
 bc:['99','382','383']});

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1585.73,'26 Sep 1585','Edward Frost marries Thomasina Belgrave','At Glemsford in Suffolk. The register entry survives.',['TedwardFr','TthomasinaB'],'glemsford',['381']);
E(1612.88,'19 Nov 1612','Thomas Blower marries Alice Frost','At Stanstead in Suffolk. Their daughter Sarah would cross to New England and marry Hugh Gunnison.',['williamTi','aliceTi'],'sudburysf',['381']);
E(1647.39,'23 May 1647','Hugh Gunnison marries Sarah Blower','She was the widow of Henry Lynn. Elihu, through whom this family descends, was her son.',['hugh','sarahTi','elihu1'],null,['378','380']);
E(1663.06,'22 Jan 1663','Humphrey Tiffany appears at Rehoboth','“Permitted to be a sojourner and to buy or hire” — his first certain record anywhere.',['humphrey'],null,['382']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['sarahTi','williamTi','likely','Sarah Gunnison’s father: Blower, not Tilly','The Great Migration project identifies Hugh Gunnison’s second wife Sarah as a daughter of Thomas Blower and Alice Frost of Sudbury, Suffolk. The old reading, “Tilly,” came from the widow’s own words in 1660 about her “father Tilly” — but Alice Frost remarried a Tilley after Thomas Blower died, so the man she meant was her stepfather. That independently explains the record rather than contradicting it, which is why the Blower identification is preferred here. We have not read Anderson’s printed volume ourselves.',['378','380','381']]);
PROOF.push(['hugh','sweden','no','Hugh Gunnison’s Swedish birth','The story that he was born in Sweden comes from the 1880 family genealogy, which states it as tradition passed down from an author’s great-grandfather born in 1713 — third hand, two centuries after the event. Its verifiable details are wrong: it has him reaching Piscataqua before 1631 and settling at Dover Neck, while the records put him in Boston in 1634 as Richard Bellingham’s servant. The Great Migration project gives his origins as unknown. The tradition is recorded here but not followed.',['378','379']]);
PROOF.push(['humphrey','henryTiffany','no','Humphrey Tiffany’s English parents','A baptism at St John at Hackney on 4 June 1630 to Henry and Elizabeth Tiffany is a real record, and a 1999 article in the Register suggests our Humphrey is “probably” that child. Probably is as far as it has ever been taken, and the 1901 family history knew of no English origin at all. Nothing connects the London infant to the man who turns up at Rehoboth in 1663. The further pedigree often attached above those parents is not merely unproven but impossible in places, and is left out.',['382','383']]);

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
