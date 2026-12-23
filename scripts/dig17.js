const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['434']='Spencer P. Mead, History and Genealogy of the Mead Family of Fairfield County, Connecticut (1901), pp. 369–370, “The John Line — David Branch, Greenwich, Conn.” https://archive.org/details/historyandgenea00meadgoog';
NOTES['435']='Vital Records of Scituate, Massachusetts, to the Year 1850, vol. 1 (Births) p. 196 and vol. 2 (Marriages), under JAMES and TURNER.';
NOTES['436']='Samuel Deane, History of Scituate, Massachusetts (1831), p. 293. https://archive.org/details/historyofscituat00dean';
NOTES['437']='William A. Stanton, A Record, Genealogical, Biographical, Statistical, of Thomas Stanton of Connecticut, and His Descendants (1891), entry 25.';
NOTES['438']='Vital Records of Oxford, Massachusetts, to the End of the Year 1849, deaths p. 311: “Joshua, March 9, 1832, a. 83. G.S.”';
NOTES['439']='Vital Records of Swansea, Massachusetts, to 1850, pp. 5 and 60, with the printed index, which lists both women as “Elizabeth (---)” and “Bethiah (—)” — the editors’ mark for a parent whose maiden surname is not in the records.';
NOTES['440']='James Savage, A Genealogical Dictionary of the First Settlers of New England, vol. 4 (1862), p. 300.';
if(!PL.greenwichCT)PL.greenwichCT=['Greenwich, Fairfield County, Connecticut',41.027,-73.629];
if(!PL.stoningtonCT)PL.stoningtonCT=['Stonington, New London County, Connecticut',41.335,-71.905];
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const L=PEOPLE.mead.line, LJ=PEOPLE.johnJ.line;

// --- Mead line, six generations back to the immigrant
add('TwmMead',{n:'William Mead',dates:'b. 1774',line:L,sp:['TjaneDil'],
 bio:'Of Greenwich in Connecticut, the fifth of Nathaniel and Martha Mead’s children, born 4 February 1774. His son became rector of Norwalk.',bc:['434']});
add('TjaneDil',{n:'Jane Dillingham',line:L,sp:['TwmMead'],
 bio:'Wife of William Mead and mother of the rector of Norwalk. The family genealogy gives her name and nothing else — no dates, no parents.',bc:['434']});
add('TnathMead2',{n:'Nathaniel Mead',dates:'b. 1746',line:L,sp:['TmarthaBr'],
 bio:'Of Greenwich, born 7 March 1746. His children ran Nehemiah 1766, Martha 1768, Nathaniel 1770, Peter 1772 and William 1774.',bc:['434']});
add('TmarthaBr',{n:'Martha Brown',dates:'1749–1818',line:L,sp:['TnathMead2'],
 bio:'Daughter of Peter Brown, born 5 September 1749 and died 27 October 1818.',bc:['434']});
add('TnathMead1',{n:'Nathaniel Mead',line:L,bio:'Of Greenwich, of the David branch of the Mead family.',bc:['434']});
add('TdavidMead',{n:'David Mead',line:L,bio:'Of Greenwich; the David after whom this branch of the family is named.',bc:['434']});
add('TjohnMead',{n:'John Mead',line:L,bio:'Son of the immigrant, and head of what the family genealogy calls the John line.',bc:['434']});
add('TwmMeadImm',{n:'William Mead',line:L,
 bio:'The immigrant, and the head of the Meads of Fairfield County. His descendants were at Greenwich for six generations before one of them became rector of Norwalk. A caution about the book that carries this line: Spencer Mead’s genealogy rests on twenty years of one clergyman’s notes, opens with a nod to The History of the Norman People, and in the very entry that gives the rector his parents misnames his second wife as the novelist Marion Harland, who married someone else entirely and outlived him by forty years. The Greenwich generations are well attested from Fairfield colonial records. The line should not be followed back into England on this book’s word.',bc:['434']});
PEOPLE.mead.par=['TwmMead','TjaneDil'];
PEOPLE.TwmMead.par=['TnathMead2','TmarthaBr'];
PEOPLE.TnathMead2.par=['TnathMead1'];
PEOPLE.TnathMead1.par=['TdavidMead'];
PEOPLE.TdavidMead.par=['TjohnMead'];
PEOPLE.TjohnMead.par=['TwmMeadImm'];
PEOPLE.mead.dates='1795–1879';
PEOPLE.mead.bio='Rector of St. Paul’s, Norwalk, Connecticut, born at Greenwich on 26 October 1795 and died 17 July 1879, ordained deacon in 1824 by Bishop Croes and at Reading and Philadelphia before Norwalk. His parents are now named — William Mead and Jane Dillingham — which carries this line back six further generations to William Mead the immigrant, all of them at Greenwich. One unresolved wrinkle: the Cyclopaedia of Biblical, Theological and Ecclesiastical Literature says he died “at the age of eighty,” which would put his birth about 1799 rather than 1795. The family’s date is the more specific and is preferred here, but the two cannot both be right.';
PEOPLE.mead.bc=[...new Set([...(PEOPLE.mead.bc||[]),'434'])];

// --- John James Jr. and Prudence Stanton
add('TdeaJohnJ',{n:'Dea. John James',line:LJ,sp:['TeuniceSt'],
 bio:'Deacon, of Scituate in Massachusetts, who married Eunice Stetson there on 18 March 1700 and succeeded to his father’s house. Their children were Eunice 1703, Mary 1704, Eunice 1706, John 1709, Benjamin 1711, Lydia 1713, Elisha 1715 and Zipporah 1717. After Eunice he married Lydia, daughter of Nathaniel Turner, in 1719.',bc:['435','436']});
add('TeuniceSt',{n:'Eunice Stetson',line:LJ,sp:['TdeaJohnJ'],
 bio:'Married Dea. John James at Scituate on 18 March 1700. The Second Church record is what supplies her as the mother of the John James born there in 1709; the town’s birth entry gives only the father.',bc:['435']});
PEOPLE.johnJ.par=['TdeaJohnJ','TeuniceSt'];
PEOPLE.johnJ.dates='1709–?';
PEOPLE.johnJ.bio='Of Scituate, born there 5 June 1709 to Dea. John James and Eunice Stetson — the town record gives the father, the Second Church record the mother, and Deane’s history of the town confirms both along with the whole sibling run. He married first Rhoda, daughter of Dea. George King, in 1730, and second Prudence Stanton of Stonington, whose children were Staunton 1738, Prudence 1740, Rhoda 1742, Elisha 1744, William 1746, Eunice 1747, Lydia 1749, Lucy 1751 and Thomas 1753. One generation further back the ground gives way: Deane writes that the first John James “appears to have been of a different family” from the other Scituate Jameses and “probably was the son of Thomas James of Dedham, 1640.” That “probably” is Deane’s own, and it should stay a probably.';
PEOPLE.johnJ.bc=[...new Set([...(PEOPLE.johnJ.bc||[]),'435','436'])];

add('TwmStanton',{n:'William Stanton',dates:'1677–?',line:PEOPLE.prudenceS.line,sp:['TannaStanton'],
 bio:'Baptised 6 May 1677, of Stonington in Connecticut, son of Thomas Stanton Jr. He married his kinswoman Anna Stanton on 7 May 1701.',bc:['437']});
add('TannaStanton',{n:'Anna Stanton',dates:'1675–?',line:PEOPLE.prudenceS.line,sp:['TwmStanton'],
 bio:'Daughter of Robert Stanton and Joanna Gardiner, and wife of her kinsman William Stanton of Stonington from 7 May 1701. The matching surnames are not an indexing error: bride and groom were cousins within the family of Thomas Stanton of Connecticut, and the family’s own genealogist says so plainly.',bc:['437']});
add('TthosStanton2',{n:'Thomas Stanton Jr.',dates:'d. 1718',line:PEOPLE.prudenceS.line,
 bio:'Of Stonington, where he died 11 April 1718. His children were Mary 1660, Thomas 1665, Sarah 1671, Anna 1675, William 1677, Dorothy 1682 and Samuel 1682.',bc:['437']});
PEOPLE.TwmStanton.par=['TthosStanton2'];
PEOPLE.prudenceS.par=['TwmStanton','TannaStanton'];
PEOPLE.prudenceS.dates='1711–?';
PEOPLE.prudenceS.bio='Born at Stonington in Connecticut on 8 April 1711, daughter of William Stanton and Anna Stanton — a cousin marriage within the family of Thomas Stanton of Connecticut, which is why both her parents bear the same surname. Her marriage to John James of Scituate was published there on 6 August 1737, and the Scituate births then record their children by name. The match is not as geographically odd as it looks: her brother William married Lucy Briggs of Pembroke in Plymouth County, so the family already had ties into that corner of Massachusetts before she married into it.';
PEOPLE.prudenceS.bc=[...new Set([...(PEOPLE.prudenceS.bc||[]),'437','435','436'])];

// --- Corrections
PEOPLE.joshuaT.dates='1747–1832';
PEOPLE.joshuaT.bio='Lieutenant, of Oxford in Massachusetts, who married Eunice James at Scituate on 2 July 1772 — the town record, in both the Turner and the James sections, so not a slip. He died at Oxford on 9 March 1832, aged 83 by his gravestone; the 1831 date that circulates is wrong, and so is the marriage date of 1777. His own parents are not found, and the Scituate birth usually given for him does not survive checking: the town’s Turner births hold no Joshua of 1747, and Deane’s account of the Humphrey Turner family has only a Joshua born 1752 and another who married in 1756, neither of whom can be a man who married in 1772 and died aged 83 in 1832. Hanover, set off from Scituate in 1727, is the obvious gap and its printed records could not be obtained.';
PEOPLE.joshuaT.bc=[...new Set([...(PEOPLE.joshuaT.bc||[]),'435','436','438'])];
PEOPLE.elizT.bio='Wife of Humphrey Tiffany, and her maiden name is not recorded anywhere. The Swansea register calls her “Elizabeth his wife” across eight separate entries and never more; the printed index marks her “Elizabeth (---)”, the editors’ sign for a surname the records do not give. Savage, who supplies a maiden name whenever he has one, writes only “by w. Eliz.” Two surnames circulate and both fail. “Baker” has no cited source at all, and the Find a Grave page usually given for it in fact says “maiden name unknown.” “Fuller” rests on an Elizabeth born in 1678 — seven years before Humphrey died — so she cannot have been his widow; that one is not merely unproven but impossible. The one real hope is probate: she was made administratrix of his estate on 27 October 1685, and the sureties on a Bristol County administration bond were commonly kin. She had remarried Simon Ray of Block Island by October 1690, and the most exacting scholar ever to work on those families, G. Andrews Moriarty, still wrote her as “Elizabeth (_____) Tiffany.” When Moriarty leaves a blank, the record is probably blank.';
PEOPLE.elizT.bc=[...new Set([...(PEOPLE.elizT.bc||[]),'439','440'])];
PEOPLE.bethiah.bio='Wife of James Tiffany, named in the Swansea register only as the mother of a daughter Elizabeth born 11 April 1687, and given no surname there or anywhere else. The printed index marks her “Bethiah (—)”. The blank is systematic rather than particular to her: the Swansea index lists three Tiffany wives of that generation — Bethiah, Elizabeth and Hannah — and all three are blanks. The men of this family were recorded; the women were not.';
PEOPLE.bethiah.bc=[...new Set([...(PEOPLE.bethiah.bc||[]),'439'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1700.21,'18 Mar 1700','John James marries Eunice Stetson','At Scituate. Their son John, born there in 1709, is the John James Jr. of this tree.',['TdeaJohnJ','TeuniceSt'],null,['435','436']);
E(1701.35,'7 May 1701','William Stanton marries Anna Stanton','At Stonington — cousins within the family of Thomas Stanton of Connecticut, which is why Prudence’s parents share a surname.',['TwmStanton','TannaStanton'],'stoningtonCT',['437']);
E(1772.5,'2 Jul 1772','Joshua Turner marries Eunice James','At Scituate. The date is the town record’s, in both the Turner and the James entries; the 1777 usually given is wrong.',['joshuaT','euniceJ'],null,['435']);
E(1832.19,'9 Mar 1832','Joshua Turner dies','At Oxford, aged 83 by his gravestone. The 1831 date that circulates is wrong.',['joshuaT'],null,['438']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['mead','TwmMead','ok','The rector of Norwalk’s parents','William Mead, born 4 February 1774, and Jane Dillingham, from the Mead family genealogy, which gives the rector in his father’s list of children with his birth, his death date of 17 July 1879 and his Norwalk rectorship — all three matching the independent Cyclopaedia entry, which also puts his birth at Greenwich, exactly where this branch lived. A compiler’s assertion rather than a register entry, but anchored at three points.',['434']]);
PROOF.push(['johnJ','TdeaJohnJ','ok','John James Jr.’s parents','Dea. John James and Eunice Stetson, married at Scituate 18 March 1700. The town birth record gives the father and the Second Church record the mother, and Deane’s history of Scituate confirms both independently along with the full list of children. Town record, not compilation.',['435','436']]);
PROOF.push(['prudenceS','TwmStanton','ok','Prudence Stanton’s parents','William Stanton and Anna Stanton, married at Stonington 7 May 1701, with Prudence born 8 April 1711 — the date matching exactly. Both parents really are Stantons: they were cousins within the family of Thomas Stanton of Connecticut, and the family genealogy says so outright, so this is not a duplicated surname in an index.',['437']]);
PROOF.push(['elizT','elizT','no','Elizabeth Tiffany’s maiden name','Neither “Baker” nor “Fuller” survives. Baker has no cited source anywhere, and the Find a Grave page usually invoked for it says plainly that her maiden name is unknown. Fuller is built on an Elizabeth born in 1678, seven years before Humphrey Tiffany died, so she cannot be his widow — chronologically impossible, not merely unproven. The records themselves give her no surname: eight Swansea entries say only “Elizabeth his wife,” the printed index marks her with the editors’ blank, Savage writes “by w. Eliz.” and nothing more, and Moriarty, the most careful scholar of the Block Island families she married into, still wrote her as “Elizabeth (_____) Tiffany.”',['439','440']]);
PROOF.push(['joshuaT','joshuaT','no','Joshua Turner’s birth at Scituate','Does not hold. The date of 31 August 1747 at Scituate circulates widely, but the town’s Turner births contain no such entry — the only Joshuas there are of 1683, 1689 and 1713/14 — and Deane’s account of the Humphrey Turner family offers only a Joshua born 1752 and another who married in 1756, neither of whom can be a man who married in 1772 and died in 1832 aged 83. He married at Scituate, so the area is right, but the birth is not documented. His death is also wrong in most trees: the Oxford record and his gravestone both say 9 March 1832, not 1831.',['435','436','438']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
let md=0;(function w(i,d){md=Math.max(md,d);(PEOPLE[i].par||[]).forEach(q=>w(q,d+1))})('emmett',0);
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'depth',md,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
