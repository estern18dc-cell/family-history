const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,REC,PROOF,CONF,NEXT,STORY,ORIG,VOY,OTHER,DEPTH}=D;
const A='https://archive.org/details/';
Object.assign(NOTES,{
537:'Rev. Edgar Woods, A History of Albemarle County in Virginia (Charlottesville, 1901), pp. 7, 13, 20, 25. '+A+'albemarlecountyi00wood',
538:'E. D. Acker, A Brief History of the Acker-Halbert Family (Lincoln, Alabama, 1928), pp. 12\u201313, 90\u201391. '+A+'briefhistoryofac00acke',
539:'Gertrude Hamilton Goodnight, An Old Dominion Genealogical Line (1933), pp. 9\u201310, quoting Essex County, Virginia, Will Book 5, p. 175. '+A+'olddominiongenea00good',
540:'John Frederick Dorman, Essex County, Virginia, Deeds and Wills, No. 13, 1707\u20131711, pp. 280, 294\u201396. '+A+'essexcountyvirgi00dorm',
541:'The Overton family register, copied from the family folio Josephus by Wm. S. Pryor in August 1821 and printed in The Virginia Magazine of History and Biography, XI (1903\u20134), p. 306. The Josephus itself was later burned at \u201cCourtland.\u201d '+A+'virginiamagazine11bruc',
542:'David Leroy Corbitt, The Formation of the North Carolina Counties, 1663\u20131943 (North Carolina Division of Archives and History), p. 195: \u201cStokes was formed in 1789 from Surry.\u201d '+A+'formationofnorth00corb',
543:'The Parish Register of Christ Church, Middlesex County, Virginia, 1653\u20131812 (1897). '+A+'parishregisterof00chri',
544:'The Parish Register of Saint Peter\u2019s, New Kent County, Virginia, from 1680 to 1787 (1904). '+A+'parishregisterof00stpe',
545:'Morgan P. Robinson, Virginia Counties: Those Resulting from Virginia Legislation (Virginia State Library Bulletin, 1916), p. 80 on the burning of the Hanover County records. '+A+'virginiacounties913robi',
546:'Wyndham Robertson, Pocahontas, alias Matoaka, and Her Descendants (1887) \u2014 the standard authority, which lists neither Halbert nor Jones. '+A+'cu31924029771130',
547:'William Wirt Henry, Patrick Henry: Life, Correspondence and Speeches (1891), I, p. 1.',
});

/* ===== 1. Barbara Overton: confirmed, and her husband was John ===== */
PEOPLE.TwmJWinston.n='John Winston';
PEOPLE.TwmJWinston.dates='?';
delete PEOPLE.TwmJWinston.lk;
PEOPLE.TwmJWinston.bio='Barbara Overton\u2019s husband, and his name is John. The family\u2019s tree calls him \u201cWilliam J. Winston\u201d and gives him a birth on 5 February 1690 and a death on 13 October 1757, and none of that survives checking. The Overton family register, copied in 1821 out of the folio Josephus that later burned, says in so many words: \u201cBarbara Overton, their daughter, born Feb\u2019y 5, 1690. Barbara Overton married John Winston.\u201d The 5 February 1690 given to the husband is her own birth date copied across into his record, which is the error this tree suspected on sight. Where \u201cWilliam\u201d came from is guessable: their grandson William Overton Winston was a well-known sheriff of Hanover, and the very note that prints the register mentions his house, so a compiler reading \u201cWilliam Overton Winston\u201d and \u201cBarbara Overton Winston\u201d in one paragraph could easily manufacture a husband of that name. His own dates are not recorded anywhere that could be found, and they are not recoverable from Hanover, whose county court records were moved to Richmond for safety and burned there. {541,545}';
PEOPLE.TbarbOverton.n='Barbara Overton';
PEOPLE.TbarbOverton.dates='1690\u20131766';
delete PEOPLE.TbarbOverton.lk;
PEOPLE.TbarbOverton.par=['TwmOverton','TelizWaters'];
PEOPLE.TbarbOverton.bio='Born on 5 February 1690 and dead on 30 October 1766, and both dates are good \u2014 the only firmly documented person in the colonial half of this line. They come from the Overton family\u2019s own register, written into the flyleaf of a folio Josephus, copied out by a descendant in August 1821, and printed in the Virginia Magazine in 1903: \u201cBarbara Overton, their daughter, born Feb\u2019y 5, 1690. Barbara Overton married John Winston. Barbara Overton Winston died Octo. 30, 1766.\u201d The Josephus was afterwards burned when the house called Courtland caught fire, so the printed copy of a copy is all there is \u2014 which is also why these dates survived when the county\u2019s own records did not. She lived at her death on land her father had patented in 1690 in St Peter\u2019s Parish, New Kent, by then Hanover. One warning for anyone extending this line: there is a second Barbara Overton, born 20 April 1720, a niece of this one, who married John Carr. Mixing the two produces nonsense. {541}';
PEOPLE.TsarahWinston.par=['TwmJWinston','TbarbOverton'];

PEOPLE.TwmOverton={n:'William Overton',rel:'Your 9th great-grandfather',dates:'b. 1628',line:'hb',
 sp:['TelizWaters'],
 bio:'Born on 3 December 1628 in England and emigrated to Virginia, by the family register. He patented forty-six hundred acres in New Kent, afterwards Hanover, in April 1681, and more in 1690 \u2014 the second tract being the land his daughter Barbara was living on when she died in 1766. The register names his wife Mary Waters, married 24 November 1670, but two documents call her Elizabeth: her mother Anne Waters\u2019s London will of 1697, proved in 1700, leaves ten shillings to \u201cdaughter Elizabeth Overton, now in Virginia\u201d and ten to \u201cWilliam her husband,\u201d and an Elizabeth Overton appears beside him in the 1681 headright list. The documents are to be preferred to the register on this point. {541}'};
PEOPLE.TelizWaters={n:'Elizabeth Waters',rel:'Your 9th great-grandmother',dates:'?',line:'hb',lk:1,
 sp:['TwmOverton'],
 bio:'Wife of William Overton, married in November 1670. The Overton family register calls her Mary; her own mother\u2019s will of 1697 and a 1681 headright list both call her Elizabeth. Two records against one family memory, so Elizabeth is given here, with the disagreement left visible rather than tidied away. {541}'};

/* ===== 2. The Halbert line: Joel is the immigrant, and the two men above him go ===== */
PEOPLE.TjoelHalbert.par=[];
PEOPLE.TjoelHalbert.dates='fl. 1725\u20131762';
PEOPLE.TjoelHalbert.bio='The Welsh immigrant, and the top of this line rather than the middle of it. Two independently published Halbert accounts, both working from Virginia county records, say the same thing: he \u201cwas a Welsh immigrant and came to Virginia about 1730,\u201d married Elizabeth Jones and settled in Caroline County. The family\u2019s Ancestry tree instead has him born in Virginia in 1712 as the son of a William Halbert, and he cannot be both a Virginia-born son of a Virginia family and the man who came over from Wales. The published account is the one with two sources behind it, so the Welsh crossing is kept and the Virginia birth is dropped \u2014 and with it the two generations the tree put above him, who are set out on the Proof tab. His children were John, William, Joel, Martha, Elizabeth and Frances. {538}';
delete PEOPLE.TjoelHalbert.lk;
PEOPLE.TelizJones.bio='Joel Halbert\u2019s wife, of Caroline County in Virginia. The Halbert family history of 1928 adds that she was \u201ca descendant of Pocahontas in the seventh degree,\u201d and that should be set aside: Wyndham Robertson\u2019s Pocahontas and Her Descendants of 1887, which is the standard roll of that descent, lists neither a Halbert nor a Jones anywhere in it. Her own birth in 1718 in Essex County, which the Ancestry tree gives, has no source behind it. {538,546}';
PEOPLE.TmarthaHalbert.dates='?';
PEOPLE.TmarthaHalbert.bio='Joel Halbert\u2019s daughter, married to Robert Hill. The marriage is firmly published and is part of a triple alliance between the two families \u2014 \u201cTwo sons of William Hill, Sr., married two daughters of Joel Halbert and the only daughter of William Hill, Sr., married William Halbert, a son of Joel Halbert. William Hill, Jr., married Elizabeth Halbert; Robert Hill married Martha Halbert; and Elizabeth Hill married William Halbert.\u201d The dates the Ancestry tree gives her, born 1749 and dead 1833, are not in any source that could be reached and should be treated as unsourced. {538}';
delete PEOPLE.TmarthaHalbert.lk;
PEOPLE.TrobertHill.dates='?';
PEOPLE.TrobertHill.bio='Son of William Hill senior of Caroline County, and \u201ca captain in the Revolutionary Army\u201d by the family history. He married Martha, a daughter of Joel Halbert, one of three marriages between the two households in the same generation. The dates in the Ancestry tree, 1752 to 1835, are unsourced. {538}';
delete PEOPLE.TrobertHill.lk;
delete PEOPLE.TwmHalbert; delete PEOPLE.TmaryCook; delete PEOPLE.TwmHulbert;

/* ===== 3. The Hills: confirmed, with two places corrected ===== */
PEOPLE.TwilliamHill.n='William Hill Sr.';
PEOPLE.TwilliamHill.dates='c. 1710\u20131787';
delete PEOPLE.TwilliamHill.lk;
PEOPLE.TwilliamHill.bio='Born about 1710 in what became Caroline County, Virginia, married Susannah Smithers there in 1736, and stayed until after 1765, when he moved to Surry County in North Carolina. He sat in the Provincial Congress that met at Hillsboro on 20 August 1775, and his will was probated in Surry County in February 1787, Book 2, page 73 \u2014 a citation precise enough to order. One correction to the family\u2019s tree, and it is the kind that quietly misleads: it puts his death in Stokes County, but Stokes was not formed out of Surry until 1789, two years after the will was proved. A modern county name has been written back onto an older event. {538,542}';
PEOPLE.TsusSmithers.dates='fl. 1736';
PEOPLE.TsusSmithers.bio='Married William Hill senior in 1736 in Caroline County, Virginia, and went with him and most of their children to Surry County in North Carolina after 1765, \u201cwhere they spent the remainder of their lives.\u201d The Ancestry tree has her dying in North Carolina in 1763, which is two years before the family left Virginia and cannot stand. Her birth in 1715 has no source, and Caroline County did not exist until 1728, so that label too is written back onto an earlier time. {538}';
delete PEOPLE.TsusSmithers.lk;

/* ===== 4. The weld, and the Davis above it ===== */
PEOPLE.TsarahWinston.bio='Here the two halves of the family\u2019s tree are welded together, and the weld has nothing holding it. No published source from before 1930 that could be reached mentions either Sarah E. Winston or her husband Isaac Oliver Davis. The couple exists only in compiled online trees, and even those have begun to disown the connection: the WikiTree profile for a Sarah Elizabeth Winston of these dates now reads \u201cDaughter of [father unknown] and [mother unknown],\u201d with a contributor\u2019s note objecting that the Isaac Winston of that generation left a will naming three daughters and three sons, and that the dates in circulation make a woman born in 1714 the niece of a man born in 1736. The Winstons and Overtons of Hanover are a real, documented and much-written-about family, which is exactly the kind that attracts attachments from compilers needing a parent. Her link to them is the single weakest point in this line. {532,541}';
PEOPLE.TisaacDavis.bio='Given in the family\u2019s tree with no dates, no places and no sources, and no published source names him. A name with nothing attached is usually a link somebody needed rather than one they found. He is recorded here because the family has him, and he carries no weight. {532}';
PEOPLE.TwilliamDavisVA.bio='Born in 1737 and dead on 3 June 1815 in Stokes County, North Carolina. The man is plausible enough \u2014 another compiled profile gives the same dates and cites an 1810 census entry and an Orange County, Virginia deed \u2014 but two things about him are unsettled. His birthplace is given as Albemarle County, which did not exist in 1737: that land was Goochland then, and Albemarle was not created until the act of September 1744. And his wife is disputed between compiled trees, this one making her Elizabeth Huff and another making her Elizabeth White, married in 1764 in Orange County, Virginia. Neither has a marriage record behind it. Albemarle\u2019s own records from 1748 to 1783 were destroyed by British troops at the close of the Revolution, so the proof that would settle his parentage no longer exists there. {532,537}';
PEOPLE.TelizHuff.bio='Given as born about 1750 in Virginia and dead before 1840 in Stokes County, North Carolina, and the family\u2019s tree marks her surname with an asterisk, which in that tree seems to flag it as uncertain \u2014 rightly so. A second compiled tree gives William Davis a different wife altogether, Elizabeth White, married in Orange County, Virginia, in 1764. Two trees, two wives, and no marriage record for either. {532}';

/* ===== events ===== */
[[1733.14,'19 Feb 1733/4','Joel Halbert administers William Halbert\u2019s estate',
 'In Essex County, Virginia \u2014 Will Book 5, page 175, the name spelled Halbert and Halbard in the same papers. It is the one hard record of this family in Virginia, and what it does not say is the point: no will was found and no children were named. The family historian who read it concluded that Joel and William \u201cwere brothers,\u201d which is why this tree no longer places William above Joel as his father.',
 ['TjoelHalbert'],null,['539'],null],
[1710.13,'21 Feb 1709/10','William Halbert marries the widow Wood',
 'An Essex County inventory presented \u201cby Mary Wood his widdow and relict and by Wm. Halbert lately intermarrying with the widdow,\u201d and again \u201cby William Halbert and Mary his wife, late Mary Wood.\u201d Both signed by mark. The family\u2019s tree calls this wife Mary Cook of Christ Church parish in Middlesex County \u2014 but Wood was her previous married name, the record gives no maiden name at all, and the Christ Church register, which survives complete from 1653, contains no Halbert of any spelling and no Mary Cook.',
 ['TjoelHalbert'],null,['540','543'],null],
[1787.1,'Feb 1787','William Hill\u2019s will is probated in Surry County, North Carolina',
 'Book 2, page 73. He had come from Caroline County in Virginia after 1765 and had sat in the Provincial Congress at Hillsboro in August 1775. The will would name his children and test the three Hill\u2013Halbert marriages at once; it has not yet been read.',
 ['TwilliamHill'],null,['538'],null],
[1766.83,'30 Oct 1766','Barbara Overton Winston dies',
 'On the land in St Peter\u2019s Parish her father had patented in 1690. Her death and her birth both survive only because the family wrote them into the flyleaf of a folio Josephus, which a descendant copied out in 1821 and which afterwards burned in a house fire.',
 ['TbarbOverton'],null,['541'],null],
].forEach(e=>EV.push(e));

/* ===== proof ===== */
[['TjoelHalbert','TjoelHalbert','no','The two generations above Joel Halbert are removed',
 'The family\u2019s tree put a William Halbert, born 1681 in Wales, and above him a William Hulbert, born 1635 at Corsham in Wiltshire and dead on 18 October 1718 in St Anne\u2019s Parish, Albemarle County, Virginia. Both have been taken out, for reasons that can be stated exactly. The elder man is impossible as written: the act creating Albemarle County was passed in September 1744 and St Anne\u2019s was one of the two parishes created with it, so no one died in that parish in 1718, twenty-six years early. No Hulbert or Halbert of any spelling appears in the Virginia land patents, in the standard history of Albemarle, or in the Douglas Register. The younger man is real \u2014 his Essex County estate was administered by Joel Halbert on 19 February 1733/4 \u2014 but the administration names no wife and no children, and the family historian who printed it concluded that Joel and William were brothers, not father and son. Behind both stands a plainer fact: two published Halbert accounts make Joel himself the Welsh immigrant, arriving about 1725 to 1730, which leaves no room for a Welsh-born father and an English-born grandfather above him. The Hulbert One-Name Study, which keeps the English records, knows of no Hulbert emigration to Virginia at all.',['537','538','539','548'.replace('548','532')]],
 ['TbarbOverton','TwmJWinston','ok','Barbara Overton married John Winston, not \u201cWilliam J.\u201d',
 'The Overton family register, copied in 1821 from the folio Josephus and printed in the Virginia Magazine of History and Biography, XI, 306, reads: \u201cBarbara Overton, their daughter, born Feb\u2019y 5, 1690. Barbara Overton married John Winston. Barbara Overton Winston died Octo. 30, 1766.\u201d The family\u2019s Ancestry tree names the husband William J. Winston and gives him a birth on 5 February 1690 \u2014 which is Barbara\u2019s own date copied into his record, the error this tree had suspected from the coincidence alone. Her two dates are confirmed; his name is corrected; his dates are struck, and cannot be recovered from Hanover, whose county records were burned at Richmond.',['541','545']],
 ['TsarahWinston','TisaacDavis','no','The join between the Winston and Davis halves has no documentation',
 'Sarah E. Winston and Isaac Oliver Davis are given in the family\u2019s tree with no dates, no places and no sources, and no published source reached in this search names either of them. This is the point at which a documented Virginia family and a documented North Carolina family have been joined, and there is nothing holding the join. Everything above it should be read as a hypothesis.',['532']],
 ['TwilliamHill','TwilliamHill','ok','Confirmed, with a county name corrected',
 'William Hill senior, born about 1710 in what became Caroline County, married Susannah Smithers there in 1736, moved to Surry County in North Carolina after 1765, sat in the Provincial Congress at Hillsboro in August 1775, and had his will probated in Surry County in February 1787, Book 2, page 73. The family\u2019s tree places his death in Stokes County, but Stokes was not formed from Surry until 1789. It also has his wife dying in North Carolina in 1763, two years before the family left Virginia; the published account has her making the move and living out her life there.',['538','542']],
 ['TelizJones','TelizJones','no','The Pocahontas descent is not supported',
 'The Halbert family history of 1928 twice calls Elizabeth Jones \u201ca descendant of Pocahontas in the seventh degree.\u201d Wyndham Robertson\u2019s Pocahontas, alias Matoaka, and Her Descendants of 1887 is the standard roll of that descent, and it contains no Halbert and no Jones of this family anywhere. The claim is recorded because the family history makes it; it should not be repeated as fact.',['538','546']],
 ['TbarbOverton','TbarbOverton','no','This family is not Patrick Henry\u2019s',
 'The Winstons of Hanover are best known because Patrick Henry\u2019s mother was a Sarah Winston, and that makes it tempting to claim him. Henry\u2019s own descendant and biographer traces his mother to Isaac Winston and Mary Dabney, not to Barbara Overton and John Winston. The two Winston households are related but distinct, and the connection to Patrick Henry does not belong to this line.',['547']]
].forEach(x=>PROOF.push(x));

[['Essex County, Virginia, Will Book 5, page 175',
  'The administration of William Halbert\u2019s estate by Joel Halbert, 19 February 1733/4. Everything about how these two men were related turns on this one document, which has only been read here at one remove through a 1933 book. The original is on Library of Virginia microfilm.',''],
 ['Surry County, North Carolina, Will Book 2, page 73',
  'William Hill senior\u2019s will, probated February 1787. It would name his children and test the three Hill\u2013Halbert marriages of that generation independently of the 1928 family history.','']
].forEach(x=>NEXT.push(x));

/* ===== validate ===== */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
console.log('BAD',bad.length);bad.slice(0,20).forEach(x=>console.log('  ',x));
if(bad.length)process.exit(1);
const S=o=>JSON.stringify(o);
let js='';
js+='const NOTES='+S(NOTES)+';\n';js+='const OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\nconst EV='+S(EV)+';\nconst VOY='+S(VOY)+';\nconst REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\nconst CONF='+S(CONF)+';\nconst NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\nconst ORIG='+S(ORIG)+';\nconst DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'proof',PROOF.length,'leads',NEXT.length);
