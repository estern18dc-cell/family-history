const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF,NEXT}=D;
NOTES['492']='Robert Battle, “Ancestors of Widow Martha¹ (Wood) Beard and Mary¹ (Wood) Platt, Both of Milford, Connecticut,” The New England Historical and Genealogical Register 178 (Spring 2024):150–168 and (Summer 2024):272–292.';
NOTES['493']='Robert Battle, “Ancestors of James Beard, Husband of Widow Martha¹ Beard of Milford, Connecticut,” The New England Historical and Genealogical Register 179 (Winter 2025):47–72, with the appendix on the Camp marriage at p. 70.';
NOTES['494']='Peter Wilson Coldham, “Genealogical Gleanings in England,” National Genealogical Society Quarterly 64 (1976):213–226, at 219–20, abstracting the Chancery suit of 1722 (The National Archives, C 11/1190/9).';
NOTES['495']='“The Father of the Concord Wheelers,” The American Genealogist 14 (July 1937):1–4, printing the will of Thomas Wheeler sen. of Cranfield, dated 7 December 1627 with a postscript of 18 June 1633, proved at the Archdeaconry Court of Bedford 24 February 1634.';
NOTES['496']='Homer W. Brainard, “Captain Thomas Wheeler and Some of His Descendants,” The American Genealogist 12 (July 1935):4–6, from the parish register of Cranfield, Bedfordshire.';
NOTES['497']='Donald Lines Jacobus, History and Genealogy of the Families of Old Fairfield (1930), vol. 1, pp. 228–29. https://archive.org/details/isbn_0806312971_1';
NOTES['498']='George Clarke Bryant, Deacon George Clark(e) of Milford, Connecticut, and Some of His Descendants, prepared for publication by Donald Lines Jacobus (Ansonia, 1949), pp. 3, 35, 40–41. https://archive.org/details/deacongeorgeclar00brya';
NOTES['499']='Donald Lines Jacobus, “Milford Church Records: Admissions, First Church, 1639–1687,” The American Genealogist 16 (July 1939):29–31.';
NOTES['500']='Donald Lines Jacobus, “Nicholas Camp of Milford, Connecticut,” The American Genealogist 15 (October 1938):125–126.';
NOTES['501']='S. Allyn Peck, “Reverend Peter Prudden, Pastor and Founder of Milford, Connecticut, and His English Ancestry,” The American Genealogist 16 (1939):28.';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const K='k';
if(!PL.gtparndon)PL.gtparndon=['Great Parndon, Essex',51.761,0.079];
if(!PL.epping)PL.epping=['Epping, Essex',51.700,0.112];
if(!PL.cranfield)PL.cranfield=['Cranfield, Bedfordshire',52.070,-0.613];

/* ================= BEARD: four new generations, from 2024-25 work ================= */
PEOPLE.TmrBeard.n='James Beard';
PEOPLE.TmrBeard.dates='1585–1639';
PEOPLE.TmrBeard.bio='Baptised at Great Parndon in Essex on 8 August 1585 and dead soon after 9 September 1639, when he made his will — by the family’s tradition aboard ship on the way to New England, or just after landing. He married at Epping on 19 June 1623, perhaps as a second marriage given that he was then thirty-seven. For nearly four centuries he was nameless: the old accounts have only “widow Martha Beard, whose husband died on the passage.” His name, his parish and four generations behind him were recovered in 2024 and 2025 from Essex parish registers and a chain of wills — he is named in his grandfather’s will of 1600, his father’s of 1602, as “brother” in Edward Rime’s of 1617, as “kinsman” in William Adams’s of 1618, and as an overseer of his brother Basil’s in 1632. His own will is lost and was probably never proved; what it contained is known only from a Chancery suit of 1722.';
PEOPLE.TmrBeard.bc=['492','493','494'];
add('TjohnBeardA',{n:'John Beard',dates:'d. 1602',line:K,
 bio:'Of Great Parndon in Essex, born say 1549 and buried there on 17 April 1602. He married first, at Great Parndon on 24 November 1574, Agnes Rime, a widow, and the will he left in 1602 is one of the documents that names his son James.',bc:['493']});
add('TagnesAdams',{n:'Agnes Adams',dates:'d. 1596',line:K,sp:['TjohnBeardA'],
 bio:'Married first Thomas Rime, and then, on 24 November 1574 at Great Parndon, John Beard. She was buried there on 11 September 1596. Her son by the first marriage, Edward Rime, called James Beard “brother” in his will of 1617, and a William Adams called him “kinsman” in 1618 — the two wills that establish her maiden name.',bc:['493']});
PEOPLE.TjohnBeardA.sp=['TagnesAdams'];
PEOPLE.TmrBeard.par=['TjohnBeardA','TagnesAdams'];
add('TjohnBeardB',{n:'John Beard',dates:'d. 1600/1',line:K,
 bio:'Born say 1521, buried at Netteswell in Essex on 14 February 1600/1. It is his will of 1600 that names his grandson James, which is how the generations hold together.',bc:['493']});
add('TclemenceB',{n:'Clemence',line:K,sp:['TjohnBeardB'],
 bio:'Wife of John Beard of Netteswell. Her surname is not recorded.',bc:['493']});
PEOPLE.TjohnBeardB.sp=['TclemenceB'];
PEOPLE.TjohnBeardA.par=['TjohnBeardB','TclemenceB'];

/* ================= WOOD: Martha named at last ================= */
PEOPLE.TmarthaBeard.n='Martha Wood';
PEOPLE.TmarthaBeard.dates='1598–1647';
PEOPLE.TmarthaBeard.aka='widow Martha Beard';
PEOPLE.TmarthaBeard.bio='Baptised at Epping in Essex on 2 April 1598 and married there to James Beard on 19 June 1623. Widowed on the voyage or just after it, she arrived at Milford with three sons and three daughters, joined the church there on 1 November 1640, and died in June 1647. Her maiden name was recovered only in 2024, from her father’s will of 1629, which speaks of “daughter Martha the now wife of James Beard” and of the three children of “my son-in-law James Beard.” The same work showed that she was a double first cousin of Mary Wood, wife of Richard Platt of Milford — their fathers were brothers and their mothers sisters.';
PEOPLE.TmarthaBeard.bc=['492','499'];
add('TwmWood',{n:'William Wood',dates:'1560/1–1631',line:K,
 bio:'Baptised at Hunsdon in Hertfordshire on 24 February 1560/1 and buried at Epping in Essex on 28 September 1631, where he had married Mary Stracy on 25 February 1589/90. His will, made on 10 November 1629 and proved on 20 October 1631, names his daughter Martha as the wife of James Beard — the words lined through, because by then she was a widow — and provides for her three children.',bc:['492']});
add('TmaryStracy',{n:'Mary Stracy',line:K,sp:['TwmWood'],
 bio:'Married William Wood at Epping on 25 February 1589/90. Her sister married William’s brother, which made their daughters double first cousins.',bc:['492']});
PEOPLE.TwmWood.sp=['TmaryStracy'];
PEOPLE.TmarthaBeard.par=['TwmWood','TmaryStracy'];
add('TrobertWood',{n:'Robert Wood',line:K,lk:1,
 bio:'Of Hunsdon in Hertfordshire, named as William Wood’s father in the 2024 study of the family. His own father is unidentified.',bc:['492']});
PEOPLE.TwmWood.par=['TrobertWood'];

/* --- the daughter long called Sarah --- */
PEOPLE.sarahBe.n='Mary Beard';
PEOPLE.sarahBe.aka='long recorded as Sarah';
PEOPLE.sarahBe.dates='1624–1689';
PEOPLE.sarahBe.bio='Baptised at Little Parndon in Essex on 30 May 1624 and died at Milford in August 1689. She married first Nathaniel Briscoe and then, about 1651, Nicholas Camp the younger. She has been called Sarah in print since the nineteenth century, but the editor of the Register showed in 2025 that this is almost certainly wrong: no Sarah Beard was ever baptised in the Essex registers, her father’s will of November 1629 names only Mary, James and Martha, and the Mary baptised in 1624 is otherwise unaccounted for. The “Sarah” appears to have been borrowed from the first Nicholas Camp’s wife, who really was a Sarah.';
PEOPLE.sarahBe.bc=['493'];

/* ================= WHEELER: the elder, corrected from his own will ================= */
PEOPLE.TwheelerElder.dates='c. 1565–1633/4';
PEOPLE.TwheelerElder.bio='A yeoman of Cranfield in Bedfordshire, born about 1565 and dead between 18 June 1633 and 24 February 1634. His will, which he signed “I Thomas Wheler sen of Cranfield in the County of Bedf. yeoman” on 7 December 1627, with a postscript added on 18 June 1633, was proved at the Archdeaconry Court of Bedford on 24 February 1634; his son Timothy was executor. He married twice; the first wife is unnamed and the second was Rebecca. The Bedfordshire roll of arrears of ship money for 1637 carries, against the parish of Cranfield, the entry “Thomas Wheeler gone into New England 01-05-00.”';
PEOPLE.TwheelerElder.bc=['495'];
add('TrebeccaWh',{n:'Rebecca',line:K,sp:['TwheelerElder'],
 bio:'Second wife of Thomas Wheeler the elder of Cranfield, named in his will of 1627. Her surname is not recorded, and she was not the mother of his eldest son.',bc:['495']});
PEOPLE.TwheelerElder.sp=['TrebeccaWh'];
PEOPLE.thomasW.bio=String(PEOPLE.thomasW.bio||'')+' He was born at Cranfield about 1591 and married Ann Halsey there on 5 May 1613; their children were baptised in the same parish — Richard in 1614, Anna in February 1617/8, Thomas in 1621, John in 1624/5 and Sarah in 1627/8.';
PEOPLE.thomasW.bc=[...new Set([...(PEOPLE.thomasW.bc||[]),'496'])];

/* ================= GOLD: Deborah's father and his English parents ================= */
add('TnathanGold',{n:'Major Nathan Gold',dates:'d. 1694',line:K,
 bio:'Of Fairfield, one of the wealthiest men in the colony and a magistrate of it. He married first the widow Martha Harvey, and by May 1660 a young widow, Sarah Yeo, born Phippen, who was almost certainly the mother of his children — though which of them bore Deborah has never been settled.',bc:['497','498']});
PEOPLE.TdeborahGold.par=['TnathanGold'];
PEOPLE.TdeborahGold.bio='Died at Milford on 2 June 1697, within days of bearing her last child: the church record of the baptism of Silence on 6 June adds that “the mother of this child died quickly after it was born—June 2, 1697.” She was a daughter of Major Nathan Gold of Fairfield. Her own mother is not established — her father had two wives, and the second was probably but not certainly hers.';
PEOPLE.TdeborahGold.bc=['497','498'];
add('TjohnGould',{n:'John Gould',dates:'d. 1633',line:K,lk:1,
 bio:'A yeoman of Kings Langley in Hertfordshire. He made his will on 30 June 1633 and it was proved on 18 July. His widow Judith left money “for my son Nathan and my daughter Sarah their own children” to be sent to New England, which is the thread that ties the Fairfield magistrate back to England.',bc:['497']});
add('TjudithGould',{n:'Judith',dates:'d. 1650',line:K,sp:['TjohnGould'],lk:1,
 bio:'Widow of John Gould of Kings Langley. She married secondly, by licence of 20 September 1639, Simon Gould of Bovingdon, a distant cousin of her first husband, and was buried at Watford on 15 May 1650. Her will, made that 6 May and proved on 3 September, names children Nathan, Sarah, Hannah, Mary, Abel, Lydia and Elizabeth, and a son Zaccheus already dead “ultra marinis coelebis” — overseas and unmarried.',bc:['497']});
PEOPLE.TjohnGould.sp=['TjudithGould'];
PEOPLE.TnathanGold.par=['TjohnGould','TjudithGould'];PEOPLE.TnathanGold.lk=1;

/* ================= Camp, Coley, Prudden detail ================= */
PEOPLE.TnichCampSr.bio=String(PEOPLE.TnichCampSr.bio||'')+' Where he came from has been known for a long time and is not in doubt: Nazeing in Essex, where the lay subsidies of 1624 and 1628 and the ship-money returns of 1636 show a Nicholas Campe holding land, alongside Thomas, Robert, Richard, Edward, John, William and George Campe. But those are tax rolls, not a pedigree, and they name no parents. He died between 14 July 1652 and February 1655/6 — a date worth keeping straight, because the standard dictionary of first settlers merged him with his son and produced one man who married in 1652 and died in 1706.';
PEOPLE.TnichCampSr.bc=[...new Set([...(PEOPLE.TnichCampSr.bc||[]),'500'])];
PEOPLE.TsarahCampSr.bio=String(PEOPLE.TsarahCampSr.bio||'')+' The Milford church book records her end in the pastor’s own hand: admitted 4 August, and then “d. in child bed 6 Sep. 1645 & was buried in ye evening in my garden, haueing bin well delivered of 2 sonnes vpon the 24 of sam month, & very well as could be expected till ye 4th day in yt night when she began to be very ill haueing taken cold yt evening before.” She was buried in Rev. Peter Prudden’s garden. Her maiden name is not given.';
PEOPLE.TsarahCampSr.bc=[...new Set([...(PEOPLE.TsarahCampSr.bc||[]),'499'])];
add('TjamesPrudden',{n:'James Prudden',dates:'d. 1648',line:K,lk:1,
 bio:'One of the first settlers at Milford in 1639, and before that, if the identification holds, of Kings Walden in Hertfordshire, where a James Prudden married Sibil Mitchell on 7 April 1608 and had a daughter Anna baptised in February 1617/8. The genealogist who found those entries was careful about what they proved: the parentage “is not disclosed by these records; nor is he mentioned in any Prudden wills which have been searched,” and the identity of the Kings Walden man with the Milford planter rests on the name being uncommon and on both having a daughter Anna.',bc:['501']});
PEOPLE.TannPrudden.par=['TjamesPrudden'];
PEOPLE.TannPrudden.dates='1617/8–1689';
PEOPLE.TannPrudden.bio='Baptised at Kings Walden in Hertfordshire on 8 February 1617/8 if the English identification is right, married Samuel Coley at Milford on 14 February 1640/1, and died there in October 1689. Her will of February 1688/9 names her children Peter, Samuel, Thomas, Sarah Baldwin, Abilene Chapin, Mary and Hannah. Her mother is not established: Sibil Mitchell, whom James Prudden married in 1608, is possible but unproven.';
PEOPLE.TannPrudden.bc=['501'];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1623.46,'19 Jun 1623','James Beard marries Martha Wood at Epping','The marriage that gave Milford its widow Beard. Both names were lost for centuries — he was simply “Mr Beard, who died at sea” — and were recovered from the Essex registers in 2024.',['TmrBeard','TmarthaBeard'],'epping',['492','493']);
E(1629.86,'10 Nov 1629','William Wood’s will names his son-in-law','It speaks of “daughter Martha the now wife of James Beard,” those words struck through because by the time it was proved she was a widow, and provides for the three children of “my son-in-law James Beard.” This is the document that gave Martha her surname.',['TwmWood','TmarthaBeard','TmrBeard'],'epping',['492']);
E(1645.68,'6 Sep 1645','Sarah Camp dies in childbed','Delivered of twin sons, and well “as could be expected” until the fourth night. She was buried the same evening in the minister’s garden at Milford.',['TsarahCampSr','TnichCampSr'],null,['499']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['TmrBeard','TjohnBeardA','ok','James Beard’s name and parents','James Beard, baptised at Great Parndon in Essex on 8 August 1585, son of John Beard and Agnes (Adams) Rime — and this is the best-evidenced thing in the English half of this tree. For three centuries he had no name at all. The 1838 history of New Haven colony has only “widow Martha Beard, whose husband died on the passage to America”; the standard dictionary of first settlers in 1860 says the father died “as the fam. tradit. tells” and declines to name him, adding that “it adds no more should not discourage large inq.” The inquiry came in 2024 and 2025, in two articles in the Register built on Essex parish registers and a chain of five wills: his grandfather’s of 1600 names him, his father’s of 1602 names him, his half-brother Edward Rime called him “brother” in 1617, a William Adams called him “kinsman” in 1618, and he was an overseer of his brother Basil’s will in 1632. His own will, dated 9 September 1639, is lost and was probably never proved; its contents survive only through a Chancery suit of 1722.',['492','493','494']]);
PROOF.push(['TmarthaBeard','TwmWood','ok','Martha Beard’s maiden name','Wood — she was baptised at Epping in Essex on 2 April 1598, daughter of William Wood, and the proof is her father’s own will. Made on 10 November 1629 and proved on 20 October 1631, it names “daughter Martha the now wife of James Beard,” with those words lined out because she had been widowed in the meantime, and provides for the three children of “my son-in-law James Beard.” Her father was baptised at Hunsdon in Hertfordshire in February 1560/1 and married Mary Stracy at Epping in February 1589/90. One consequence is worth recording: her mother’s sister married her father’s brother, so Martha and Mary Wood, who married Richard Platt of Milford, were double first cousins — two of Milford’s founding women were far more closely related than anyone knew.',['492']]);
PROOF.push(['sarahBe','sarahBe','likely','Whether she was Sarah or Mary','Mary, almost certainly — and the Sarah that has stood in print since the nineteenth century looks like a borrowing. The 2025 article’s appendix sets out why: no baptism of a Sarah Beard exists in the Essex registers; her father’s will of 10 November 1629 names only Mary, James and Martha among the children; the wife of Nathaniel Briscoe must have borne a child by 1646 and so was born by about 1627; and the Mary baptised at Little Parndon on 30 May 1624 is otherwise unaccounted for. The author suggests the name was “initially assigned to her from confusing her with the first wife of Nicholas Camp,” who was genuinely a Sarah. This corrects not only the old county histories but Jacobus himself, who wrote “Sarah (Beard) Brisco” in 1959. Carried as likely rather than confirmed because it is an argument from silence in the registers, strong as that argument is.',['493']]);
PROOF.push(['TwheelerElder','TwheelerElder','ok','Thomas Wheeler the elder — a challenge that does not hold','He was questioned in this research as a generation invented by a later compiler. He is not. His will survives and was printed in full in 1937 from a verbatim copy made in Birmingham: “I Thomas Wheler sen of Cranfield in the County of Bedf. yeoman,” dated 7 December 1627, with a postscript of 18 June 1633, witnesses Thomas and Richard Arnald and Thomas Baker, no inventory, proved at the Archdeaconry Court of Bedford on 24 February 1634, his son Timothy executor. That fixes his death between June 1633 and February 1634, which corrects the 1635 once given him. Two further corrections came with it. His wife was not Anne Halsey — she married his son, at Cranfield on 5 May 1613 — his own first wife being unnamed and his second Rebecca. And three children the 1930 Fairfield genealogy gave to the son, baptised at Cranfield in 1615, 1618/19 and 1620, belong to the father: they were the son’s siblings, not his children. The parish is Cranfield in Bedfordshire, not Buckinghamshire, and the register before 1600 does not survive, which is why nothing goes back beyond him.',['495','496']]);
PROOF.push(['TdeborahGold','TnathanGold','ok','Deborah Gold’s father, and who she married','Major Nathan Gold of Fairfield — stated by both authorities on the family, resting on his will. Two things need saying alongside it. Her mother is not proved: her father married the widow Martha Harvey by 1655 and then, by May 1660, the young widow Sarah Yeo born Phippen, and while the second was almost certainly the mother of his children, the 1949 study allows “the possible exception of Deborah.” And the husband is a generation question that this tree gets right: she married Ensign George Clark, baptised at Milford in April 1648, not his father Deacon George Clark. Both printed authorities put her there. Note also that two unrelated George Clarks settled at Milford in 1639, both with wives named Sarah and both dying in 1690, and the 1949 study opens by warning that no relationship between them has ever been found.',['497','498']]);
PROOF.push(['TnathanGold','TjohnGould','likely','Nathan Gold’s English parents','John Gould, yeoman of Kings Langley in Hertfordshire, and his wife Judith — argued rather than proved, and the genealogist who argued it laid out the evidence against himself. Judith’s will of May 1650 leaves money to be sent to New England “for my son Nathan and my daughter Sarah their own children,” which requires a son Nathan in New England by 1650. The difficulty is that a Nathan Gould of Salisbury in Massachusetts deposed in 1682, aged 68, that he came to “this Country and Town” in September 1652 — too late to be Judith’s son. The resolution offered is that Judith’s son was the Fairfield man, not the Salisbury one, partly on the ground that Fairfield’s Nathan was wealthy and Salisbury’s a yeoman. That is reasonable but it is reasoning. The English research behind it was done for a private client, which is worth knowing when weighing it.',['497']]);
PROOF.push(['TannPrudden','TjamesPrudden','likely','Ann Prudden’s parents','James Prudden is named as her father by two independent authorities and that much is secure. What is not secure is everything English about him, and the man who found the records said so: of the Kings Walden entries, “his parentage is not disclosed by these records; nor is he mentioned in any Prudden wills which have been searched,” and the identification of the Kings Walden man with the Milford planter is introduced with “possibly,” resting on the name James being uncommon and on both men having a daughter Anna — which he himself calls an assumption. Her mother is a further step out: James married Sibil Mitchell at Kings Walden in 1608, but “whether or not this lady was the mother of his daughter, Anna Prudden, baptized there Feb. 8, 1617/8 is not known.” One printed error is worth noting as corrected: a published source made her the wife of a Samuel Colby of Amesbury; she was the wife of Samuel Coley of Milford.',['501']]);
PROOF.push(['TalexTh','TalexTh','no','Alexander Thompson as John Thompson’s father','Undocumented, and the structure this tree uses is the only one that can be right. Both Wheeling histories name John Thompson, a native of Ireland born in 1764, as the husband of Sarah Talbot, who came over at nineteen or twenty with his young wife and settled on Wheeling creek in 1783. Neither mentions an Alexander Thompson at all. Putting Alexander a generation above John, as here, is chronologically sound and contradicted by nothing — but no source found places him there, and his own parents are unknown.',[]]);
PEOPLE.TsarahTa.bio=String(PEOPLE.TsarahTa.bio||'')+' Her family was at Cootehill in County Cavan, just over the border from Monaghan, and the 1879 history preserves a tradition that she was a first or second cousin of Andrew Jackson — the ground being that “James Jackson, her uncle, residing at Coote Hill, Ireland, claimed to be General Jackson’s uncle.” That names an uncle and a town but no father, and her parents are not recorded.';
PEOPLE.roseCr.bio=String(PEOPLE.roseCr.bio||'')+' The Trenton genealogy of 1883 gives her birthplace with unusual precision — “Belentopen, in the parish of Clownish, within the mile of Monaghan, Ireland” — which is a townland and a parish to search, probably Clones. Her parents are not named. Trees pairing a Margaret Rose Craig of 1680 with an Alexander Chambers of 1661 describe a different and chronologically impossible couple.';
NEXT.push(['Abbott’s Families of Early Milford','Both volumes are on archive.org but lending-restricted, and the 2025 Register article defers to Abbott for the Camp children. Nine open questions in the Milford lines turn on it — Alice, wife of Joseph Peck; Thomas Hine’s wife Elizabeth; Sarah and Eunice Baldwin. A library copy or an American Ancestors login would settle them.','']);
NEXT.push(['The Sheaff family record at the Historical Society of Pennsylvania','“Genealogical record of the Sheaff family in America, 1752–1941,” unindexed and on-site only. It is the record most likely to give Henry Sheaff parents and, through him, to settle whether Sabina Lydig is who the family name suggests. At present that link rests on a grandson being christened Lydig.','']);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'proof',PROOF.length,'openends',[...anc].filter(k=>!(PEOPLE[k].par||[]).length).length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
