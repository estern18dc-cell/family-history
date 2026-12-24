const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF,NEXT}=D;
NOTES['502']='Donald Lines Jacobus, History and Genealogy of the Families of Old Fairfield (1930), vol. 1, pp. 127–29 (Burr), 184–86 (Dimon), 231–32 (Gold). https://archive.org/details/isbn_0806312971_1';
NOTES['503']='David W. Hoyt, A Genealogical History of the Hoyt, Haight, and Hight Families (Boston, 1871), pp. 284–85, 311, 323–24, 348, 363, 376, 423, 506. https://archive.org/details/genealogicalhist00hoyt';
NOTES['504']='Edward Dimon Harris, The Genealogy of the Dimond or Dimon Family of Fairfield, Conn. (1891), pp. 23–25. https://archive.org/details/genealogyofdimon00dimo';
NOTES['505']='Eli Field Cooley and William S. Cooley, Genealogy of the Early Settlers in Trenton and Ewing, “Old Hunterdon County,” New Jersey (Trenton, 1883), pp. 35–36, 39, 160. https://archive.org/details/genealogyofearly00cool';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const K='k';

/* ============ GOLD of Stamford ============ */
PEOPLE.ThannahGo.bio='Married James Hoyt of Norwalk by 1733, and died on 31 December 1778 aged sixty-three. Her father died when she was about four, and what fixes her parentage is an ordinary piece of estate business: on 20 February 1732/3 her husband signed a receipt for his wife’s portion to Hannah Seymour, “his wife’s mother and guardian.” In the Fairfield records the surname is spelled Gold, which is why she is hard to find under Gould.';
PEOPLE.ThannahGo.bc=['502','503'];
add('TjohnGoldJr',{n:'John Gold',dates:'d. 1720',line:K,
 bio:'Of Stamford, married there on 3 April 1707 and dead on 27 March 1720, leaving a widow and four young children — John, Munson, Sarah and Hannah. His widow and his brother administered the estate.',bc:['502']});
add('ThannahHigg',{n:'Hannah Higginbotham',line:K,sp:['TjohnGoldJr'],
 bio:'Married John Gold at Stamford on 3 April 1707 and was left a widow with four children in 1720. She married secondly John Seymour, and it is as “Hannah Sayraore, his wife’s mother and guardian” that she appears in the receipt James Hoyt signed in 1732/3 — the document that identifies her daughter. She was a daughter of Richard Higginbotham and his wife Elizabeth, born Munson, previously Cooper.',bc:['502']});
PEOPLE.TjohnGoldJr.sp=['ThannahHigg'];
PEOPLE.ThannahGo.par=['TjohnGoldJr','ThannahHigg'];
add('TrichHigg',{n:'Richard Higginbotham',line:K,
 bio:'Of Stamford, father of the Hannah Higginbotham who married John Gold. His wife Elizabeth had been married twice before.',bc:['502']});
add('TelizMunson',{n:'Elizabeth Munson',line:K,sp:['TrichHigg'],
 bio:'Married first a Cooper and then Richard Higginbotham. Her three surnames are how the Fairfield genealogy identifies her — “Elizabeth (Munson) (Cooper) Higginbothom.”',bc:['502']});
PEOPLE.TrichHigg.sp=['TelizMunson'];
PEOPLE.ThannahHigg.par=['TrichHigg','TelizMunson'];
add('TjohnGoldSr',{n:'John Gold',dates:'d. 1712',line:K,lk:1,
 bio:'Of New Haven and then Stamford, dead on 14 July 1712. His children are placed partly by circumstantial evidence rather than by record, which the genealogist who placed them was careful to say.',bc:['502']});
add('ThannahSlaw',{n:'Hannah Slawson',line:K,sp:['TjohnGoldSr'],lk:1,
 bio:'Daughter of George Slawson of Stamford, and wife of the elder John Gold.',bc:['502']});
PEOPLE.TjohnGoldSr.sp=['ThannahSlaw'];
PEOPLE.TjohnGoldJr.par=['TjohnGoldSr','ThannahSlaw'];PEOPLE.TjohnGoldJr.lk=1;

/* ============ DIMON of Fairfield ============ */
PEOPLE.TebenezerDim.dates='1704/5–1746';
PEOPLE.TebenezerDim.bio='Baptised at Fairfield on 18 March 1704/5 and dead on 28 May 1746 in his forty-second year, as his gravestone says. He took his degree at Yale and was for some years sheriff of the county. His will was made on 1 May 1746, three weeks before he died, and proved on 1 July.';
PEOPLE.TebenezerDim.bc=['502','504'];
add('TmosesDimonJr',{n:'Capt. Moses Dimon',dates:'1672–1748',line:K,
 bio:'Born at Fairfield on 7 October 1672 and died on 7 August 1748. He married first Jane Pinkney, the mother of his son Ebenezer.',bc:['502']});
add('TjanePinkney',{n:'Jane Pinkney',line:K,sp:['TmosesDimonJr'],
 bio:'First wife of Capt. Moses Dimon of Fairfield, and a daughter of Philip Pinkney.',bc:['502']});
PEOPLE.TmosesDimonJr.sp=['TjanePinkney'];
PEOPLE.TebenezerDim.par=['TmosesDimonJr','TjanePinkney'];
add('TmosesDimonSr',{n:'Moses Dimon',dates:'d. 1684',line:K,
 bio:'Of Fairfield. He made his will on 21 March 1683/4 and was dead that year.',bc:['502']});
add('TabigailWard',{n:'Abigail Ward',line:K,sp:['TmosesDimonSr'],
 bio:'Wife of Moses Dimon of Fairfield, and a daughter of Andrew Ward.',bc:['502']});
PEOPLE.TmosesDimonSr.sp=['TabigailWard'];
PEOPLE.TmosesDimonJr.par=['TmosesDimonSr','TabigailWard'];
add('TthomasDimon',{n:'Thomas Dimon',line:K,lk:1,
 bio:'Named in the Fairfield genealogy as the father of Moses Dimon who died in 1684. Nothing is recorded above him.',bc:['502']});
PEOPLE.TmosesDimonSr.par=['TthomasDimon'];

/* ============ BURR of Fairfield ============ */
PEOPLE.TmaryBurr.dates='1708–1766';
PEOPLE.TmaryBurr.bio='Baptised at Stratfield on 4 July 1708 and died at Fairfield on 12 September 1766 in her fifty-eighth year. She married Ebenezer Dimon in January 1730/1 and, widowed, married Col. James Smedley in January 1747/8. Her father’s will provided “unto my daughter Mary, one hundred pounds, to be paid her, when she shall arrive at the age of 18 years, or at marriage if sooner.”';
PEOPLE.TmaryBurr.bc=['502','504'];
add('TcolJohnBurr',{n:'Col. John Burr',dates:'c. 1672–1750',line:K,
 bio:'Of Fairfield, born about 1672 and dead on 13 June 1750 in his seventy-ninth year, by his gravestone at Stratfield. He was a son of Nathaniel Burr. His will of 26 April 1750 names his “gr. son Ebenezer Dimon, son of said dau. Mary,” and grandsons William and David Dimon — which is what ties the two families together beyond argument.',bc:['502']});
add('TdeborahBarlow',{n:'Deborah Barlow',dates:'c. 1675–1726',line:K,sp:['TcolJohnBurr'],
 bio:'First wife of Col. John Burr, born about 1675 and dead on 4 December 1726 in her fifty-second year. She was a daughter of John Barlow.',bc:['502']});
PEOPLE.TcolJohnBurr.sp=['TdeborahBarlow'];
PEOPLE.TmaryBurr.par=['TcolJohnBurr','TdeborahBarlow'];
add('TnathBurr',{n:'Nathaniel Burr',line:K,
 bio:'Of Fairfield, named as Col. John Burr’s father in the Fairfield genealogy.',bc:['502']});
PEOPLE.TcolJohnBurr.par=['TnathBurr'];

/* ============ Hoyt and Clark detail ============ */
PEOPLE.TsimonHo.dates='c. 1590–1657';
PEOPLE.TsimonHo.bio='The immigrant of the family, named among the settlers of Charlestown in 1628/9 and afterwards at Dorchester, Scituate, Windsor, Fairfield and Stamford. His own parents are not established: the 1871 genealogy gives him none and attempts no English pedigree, and the names that circulate for them rest on nothing in print.';
PEOPLE.TsimonHo.bc=['503'];
PEOPLE.TmaryHoy.bio='Her surname is not recorded. The 1871 genealogy has her only as “Mary”: her husband died about 1721 or 1722, she and his brother administered the estate at Fairfield in February 1722, the estate of £311 was divided among four minor children in March 1723/4, and she married Joseph Brown in January 1725/6 and died on 2 August 1728.';
PEOPLE.TmaryHoy.bc=['503'];
PEOPLE.charlesCl.bio=String(PEOPLE.charlesCl.bio||'')+' The Trenton genealogy says he “came from Long Island in company with John Burroughs, about the year 1700. They were then unmarried” — an origin but no parish and no parents. He was a trustee of the First Presbyterian Church from 1757 to 1775, and died on the night of the battle of Trenton, aged eighty-eight, having fallen into an open fire.';
PEOPLE.charlesCl.bc=[...new Set([...(PEOPLE.charlesCl.bc||[]),'505'])];
PEOPLE.abigailCl.bio=String(PEOPLE.abigailCl.bio||'')+' The source gives her no maiden name at all — only that Charles Clark died “having had by his wife, Abigail, who died November 12th, 1762, aged 77.” Any surname given her goes beyond the record.';
PEOPLE.abigailCl.bc=[...new Set([...(PEOPLE.abigailCl.bc||[]),'505'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1733.14,'20 Feb 1732/3','James Hoyt signs a receipt for his wife’s portion','Given to “Hannah Sayraore, his wife’s mother and guardian.” An ordinary piece of estate business, and the document that identifies Hannah Gould’s parents thirteen years after her father’s death.',['TjamesHo','ThannahGo','ThannahHigg'],null,['502','503']);
E(1750.32,'26 Apr 1750','Col. John Burr’s will names his Dimon grandsons','It provides for “gr. son Ebenezer Dimon, son of said dau. Mary,” and for grandsons William and David — a grandfather naming the next family down, which is as good as colonial Connecticut evidence gets.',['TcolJohnBurr','TmaryBurr','TebenezerDim'],null,['502']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['ThannahGo','TjohnGoldJr','ok','Hannah Gould’s parents','John Gold of Stamford, who died in March 1720, and Hannah Higginbotham, whom he married there on 3 April 1707 — and two independent books agree, each resting on the same record. On 20 February 1732/3 her husband James Hoyt signed a receipt for his wife’s portion to “Hannah Sayraore, his wife’s mother and guardian,” Hannah having remarried a Seymour after her first husband’s death left her with four young children. The dates reconcile cleanly: baptised about 1716 by one account, dead on 31 December 1778 aged sixty-three by the other. Her mother’s own parents are given as Richard Higginbotham and Elizabeth, born Munson and previously Cooper. The generation above John is softer — the genealogist noted that some of that generation’s children “are placed hypothetically or by circumstantial evidence” — so John Gold senior and Hannah Slawson are carried as likely. One practical note: Fairfield spells the name Gold, not Gould, which is why a search on the modern spelling misses her.',['502','503']]);
PROOF.push(['TebenezerDim','TmosesDimonJr','ok','Ebenezer Dimon’s parents','Capt. Moses Dimon of Fairfield and his first wife Jane Pinkney, daughter of Philip Pinkney — agreed by both the Fairfield genealogy and the family’s own 1891 book, which quotes an older account directly: “Ebenezer Dimon, son of Capt. Moses Dimon, settled in his native town.” The dates match across the two: baptised 18 March 1704/5, dead 28 May 1746 in his forty-second year by his gravestone, Yale graduate, sheriff, will made 1 May 1746 and proved 1 July. Two further generations follow from the same source — Capt. Moses was a son of Moses Dimon, who made his will on 21 March 1683/4, and Abigail Ward, daughter of Andrew Ward; and that Moses was a son of Thomas Dimon, above whom nothing is recorded.',['502','504']]);
PROOF.push(['TmaryBurr','TcolJohnBurr','ok','Mary Burr’s parents','Col. John Burr of Fairfield and Deborah Barlow, daughter of John Barlow — on the strongest kind of colonial evidence, a grandfather’s will naming the grandchildren. Col. John’s will of 26 April 1750 provides for “gr. son Ebenezer Dimon, son of said dau. Mary,” and for grandsons William and David Dimon. The family’s own book says the same from the other side: “Daughter of Hon. John and Deborah (Barlow) Burr of Fairfield,” quoting his provision of a hundred pounds for Mary at eighteen or at marriage. Both give her baptism at Stratfield on 4 July 1708 and her death on 12 September 1766 in her fifty-eighth year. Col. John was himself a son of Nathaniel Burr.',['502','504']]);
PROOF.push(['TsimonHo','TsimonHo','no','Simon Hoyt’s parents','Not established, and the names in circulation should not be adopted. The 1871 genealogy, which is the authority for this descent, gives him no parents and attempts no English pedigree; it quotes only the Charlestown record naming “Simon Hoyte” among the settlers of 1628/9. The pairs that appear in online trees — Michael Hoyt and Ruth Smith, or John and Ruth Hoyt — have no printed source behind either. An origin at West Hatch in Somerset is reported from the standard modern work on the Great Migration, which could not be read here, so it is noted as unverified rather than carried. One caution on the descent itself: an article of 1991 in The American Genealogist revisits Thomas Hoyt, son of Walter and brother of the Zerubbabel in this line. It could not be read either, and should be before the steps from Simon down to Zerubbabel are treated as closed.',['503']]);
PROOF.push(['Tsabina','ThenrySheaff','likely','Sabina Sheaff’s mother','Sabina Lydig — and the whole of the evidence is a forename. The 1871 genealogy names Goold Hoyt’s wife as “Sabina Sheaf, of Philadelphia” and says nothing of a Lydig. What points to the marriage is that she and Goold christened a son Lydig Monson Hoyt, and naming a child for the mother’s family was the ordinary practice. No record of a Sheaff–Lydig marriage was found. The New York Lydigs of that generation were Philip Lydig, who married Margaret Grim in 1763, and their son David; a Sabina of the right age would most naturally be Philip’s daughter and David’s sister, but no source lists any daughter of that couple at all, and the only places the name appears are compiled trees with no references. Henry Sheaff himself is documented as a Philadelphia wine merchant at 180 High Street who supplied both Washington and Jefferson and lost heavily when Robert Morris failed, but his parents are not found either. The record that would settle both is a Sheaff family genealogy held on-site at the Historical Society of Pennsylvania.',['503']]);
PROOF.push(['TnancyGater','TnancyGater','no','Whether she was Nancy or Emma','Unresolved, and only one printed source names her at all. A county biography of 1890, written three generations later, says of Daniel Steenrod that “his wife’s maiden name was Emma Gater.” Not Nancy. The earlier and generally better history of the region, published in 1879, does not contain the name Gater in any spelling. So the forename in this tree rests on something other than these two books, and the one book that does name her disagrees with it. Her parents are not found. Ohio County marriage bonds or a Steenrod family Bible would settle it.',[]]);
PROOF.push(['elizLott','elizLott','likely','Elizabeth Lott’s father','Hendrick Lott, probably — and the word is the source’s own. The Trenton genealogy opens its Lott article with “Much obscurity rests on the family of Lott,” says of Hendrick that “who constituted his family it seems impossible now to determine with certainty,” and then offers that Elizabeth, “who married Daniel Clark, about 1760, and Jane, who married Timothy Smith, were probably daughters of his.” That is a careful compiler’s guess from a century and a half later, not evidence, and it is recorded here as a hypothesis. The family was of the Dutch Lotts of Flatbush and Newtown on Long Island.',['505']]);
NEXT.push(['Cornelius Steenrod’s baptism in Dutchess County','He is the open end at the top of the Steenrod line, and the family is said to have been among the earliest settlers in Dutchess County. A Dutch Reformed baptism at Fishkill, Hopewell, Poughkeepsie or Rhinebeck would give his parents. There is also a Steenrod family history held at the Ohio County Public Library in Wheeling which is not online and would probably answer it outright.','']);
NEXT.push(['The Antwerp ancestry of Cornelis Melyn','An article in two parts in the Record for 1936 and 1937, past the end of the freely digitised run, which stops at 1922. It is the one piece of real scholarship on the family’s origin, as against the invented descent from the Lords of Malines “descended from Bertold, living in 800.”','']);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'proof',PROOF.length,'leads',NEXT.length,'openends',[...anc].filter(k=>!(PEOPLE[k].par||[]).length).length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
