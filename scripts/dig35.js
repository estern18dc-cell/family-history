const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF,NEXT}=D;
NOTES['506']='Clarence Almon Torrey and Donald Lines Jacobus, “Notes on the Tiffany Family,” The American Genealogist 10 (1933–34):138–140 — Part I from the records of Milton, Massachusetts, Part II from other sources, citing New London Probate District files 5276 and 5279.';
NOTES['507']='George Andrews Moriarty, “Early Block Island Families: VII. The Ray Family,” The New England Historical and Genealogical Register 86 (1932):324–330, at 326.';
NOTES['508']='Richard Anson Wheeler, History of the Town of Stonington, County of New London, Connecticut (New London, 1900), “Thomas Stanton Family,” pp. 578, 579, 582, 592. https://archive.org/details/historyoftownofs00whee';
NOTES['509']='Samuel Deane, History of Scituate, Massachusetts, from its First Settlement to 1831 (Boston, 1831), p. 293. https://archive.org/details/historyofscituat00dean';
NOTES['510']='Spencer P. Mead, History and Genealogy of the Mead Family of Fairfield County, Connecticut (1901), pp. 7, 125, 368, 370. https://archive.org/details/historygenealogy00mead';
NOTES['511']='Documents Relating to the Colonial History of the State of New Jersey, vol. XXII: Marriage Records 1665–1800 (Paterson, 1900), pp. 143, 213. https://archive.org/details/documentsrelatin22newj';
NOTES['512']='Oren F. Morton, A History of Rockbridge County, Virginia (Staunton, 1920), p. 256. https://archive.org/details/historyofrockbri00mort';
NOTES['513']='Nelson Otis Tiffany, The Tiffanys of America: History and Genealogy (Buffalo, 1901), pp. 1, 4, 6, 13 and introduction pp. vii–x. https://archive.org/details/tiffanysofameric00tiff';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const K='k';

/* ============ STANTON: untangling three facts ============ */
PEOPLE.TannaStanton.dates='1684–';
PEOPLE.TannaStanton.bio='Born on 26 October 1684, daughter of Robert Stanton and Joanna Gardiner, and married to her cousin William Stanton on 7 May 1701 — both of them grandchildren of Thomas Stanton the interpreter. They lived at Stonington and had ten children between 1702 and 1724.';
PEOPLE.TannaStanton.bc=['508'];
add('TrobertStanton',{n:'Robert Stanton',dates:'b. 1653',line:K,
 bio:'Born in 1653, a son of Thomas Stanton the interpreter, and married Joanna Gardiner on 12 November 1677.',bc:['508']});
add('TjoannaGard',{n:'Joanna Gardiner',line:K,sp:['TrobertStanton'],
 bio:'Married Robert Stanton at Stonington on 12 November 1677.',bc:['508']});
PEOPLE.TrobertStanton.sp=['TjoannaGard'];
PEOPLE.TannaStanton.par=['TrobertStanton','TjoannaGard'];
add('TsarahDenison',{n:'Sarah Denison',dates:'d. 1701',line:K,sp:['TthosStanton2'],
 bio:'Married Thomas Stanton the younger in 1658; both were of Stonington. She died on 19 December 1701, eight months after the wedding of her son William.',bc:['508']});
PEOPLE.TthosStanton2.sp=['TsarahDenison'];
PEOPLE.TthosStanton2.dates='1638–1718';
PEOPLE.TthosStanton2.bio='Born in 1638, the eldest son of Thomas Stanton the interpreter, and died on 11 April 1718. He married Sarah Denison in 1658, and she outlived their son William’s marriage by seven months.';
PEOPLE.TthosStanton2.bc=['508'];
PEOPLE.TwmStanton.dates='1677–';
PEOPLE.TwmStanton.bio='Born on 6 May 1677, son of Thomas Stanton the younger and Sarah Denison, and married his cousin Anna Stanton on 7 May 1701. They lived at Stonington.';
PEOPLE.TwmStanton.bc=['508'];
add('TthomasStanton1',{n:'Thomas Stanton',dates:'d. 1677',line:K,
 bio:'The colony’s interpreter in the Indian tongues, dead on 2 December 1677 aged about sixty-eight. He married Anna, daughter of Thomas and Dorothy Lord, in 1637. The story that he was educated in England as a cadet and sailed on the Bonaventure in 1635 to land in Virginia comes from the 1900 town history and has since been discarded — two articles of 2006 dismantled what one of them called an old dogma, and any English origin given him should be treated as unsupported until they are read.',bc:['508']});
add('TannaLord',{n:'Anna Lord',line:K,sp:['TthomasStanton1'],
 bio:'Daughter of Thomas and Dorothy Lord, married to Thomas Stanton in 1637.',bc:['508']});
PEOPLE.TthomasStanton1.sp=['TannaLord'];
PEOPLE.TthosStanton2.par=['TthomasStanton1','TannaLord'];
PEOPLE.TrobertStanton.par=['TthomasStanton1','TannaLord'];

/* ============ JAMES of Scituate ============ */
add('TjohnJamesSr',{n:'John James',dates:'d. c. 1676',line:K,
 bio:'A freeman of Scituate in 1668, who bought the farm of Ephraim Kempton’s heirs at the block-house on the North river. He married Lydia Turner in 1675 and died about the time his only son was born, having been wounded by the Indians.',bc:['509']});
add('TlydiaTurner',{n:'Lydia Turner',line:K,sp:['TjohnJamesSr'],
 bio:'Daughter of John Turner senior of Scituate, married to John James in 1675 and widowed within about a year.',bc:['509']});
PEOPLE.TjohnJamesSr.sp=['TlydiaTurner'];
PEOPLE.TdeaJohnJ.par=['TjohnJamesSr','TlydiaTurner'];
PEOPLE.TdeaJohnJ.dates='1676–';
PEOPLE.TdeaJohnJ.bio='Born in 1676, the only son of John James and Lydia Turner, and born at about the time his father died of wounds taken from the Indians. He succeeded to his father’s place at Scituate, married Eunice Stetson in 1700 and Lydia, daughter of Nathaniel Turner, in 1719. The generation above his father is not established: the Scituate historian wrote only that John “probably was the son of Thomas James of Dedham,” hedged and with a garbled date, and that should not be carried as fact.';
PEOPLE.TdeaJohnJ.bc=['509'];

/* ============ MEAD ============ */
add('TpeterBrown',{n:'Peter Brown',line:K,lk:1,
 bio:'Named in the Mead genealogy as the father of the Martha Brown who married Nathaniel Mead in 1765. No record is cited for him, and the same book is demonstrably wrong two pages further on, so he is carried cautiously.',bc:['510']});
PEOPLE.TmarthaBr.par=['TpeterBrown'];PEOPLE.TmarthaBr.lk=1;
PEOPLE.TmarthaBr.bio='Born 5 September 1749 and died 27 October 1818, and given in the Mead genealogy as “Martha, dau. of Peter Brown.” Both dates match exactly, which is some comfort; her mother is not named.';
PEOPLE.TmarthaBr.bc=['510'];
PEOPLE.TwmMeadImm.dates='c. 1600–c. 1663';
PEOPLE.TwmMeadImm.bio='Born in England about 1600 and dead at Stamford about 1663. The genealogist of the family could not find whom he married — only that from the Stamford town records his wife died on 19 September 1657. His parents are not given anywhere in that book. What it does offer, in its opening chapter, is that “recent researches seem to indicate” he was a brother of Gabriel Mead and came over with him on the Elizabeth in April 1635, “furthermore, the coats of arms of the two are identical.” That is a brotherhood asserted on the matching of two coats of arms, with the researches unattributed and no parish register, will or passenger entry for William cited — Gabriel’s own passage from Lydd in Kent is documented, William’s is not. It also sits badly with the same book’s own statement that he was born about 1600 and married about 1625. Treat both the brotherhood and the 1635 passage as unproven.';
PEOPLE.TwmMeadImm.bc=['510'];
PEOPLE.TjaneDil.bio=String(PEOPLE.TjaneDil.bio||'')+' The Mead genealogy gives her no parents, no marriage date and no place — only the bare fact of the marriage.';
PEOPLE.TjaneDil.bc=[...new Set([...(PEOPLE.TjaneDil.bc||[]),'510'])];

/* ============ TIFFANY ============ */
PEOPLE.elizT.dates='c. 1645–';
PEOPLE.elizT.bio='Her maiden name is not recoverable, and that is a finding rather than a gap — the three genealogists who looked hardest at this family all leave it blank. What is known comes from her own sworn words. In the probate of her son Consider’s estate at New London she deposed as “Elizabeth Raye, aged sixty-three years, that on 7 Jan. 1707/8 my son Consider Tiffany, being sick and weak” — which puts her birth about 1645, makes her twenty-three at her first recorded child’s birth and forty when her husband was killed. After Humphrey’s death she married Simon Ray of New Shoreham on Block Island, which is why two of her sons turn up there and then at Lyme in Connecticut. Simon Ray’s granddaughter said she came to him “a widow with eleven children”; only eight Tiffany children are known, and the figure was flagged as possibly exaggerated when it was printed.';
PEOPLE.elizT.bc=['506','507'];
PEOPLE.humphrey.bio=String(PEOPLE.humphrey.bio||'')+' His English origin is unknown, and the Yorkshire birth often given him is worth nothing: the 1901 family history offers it as the author’s own guess — “Squire Humphrey probably came from Yorkshire” — on a page that also proposes that the name and family “originated in Italy about the time of the early crusades.” A Hackney birth circulates online with no printed source at all. The corrective treatment, published in 1933–34 by the two best New England genealogists of the day, establishes his movements from the records — Rehoboth in 1663, Milton from 1668 to 1681, then Swansea — and offers no origin and no parents, which is the honest position. It also found six of his children’s births in the Milton records that no earlier Tiffany book had, bringing the family to eight children and removing an “Ebenezer” who never existed.';
PEOPLE.humphrey.bc=[...new Set([...(PEOPLE.humphrey.bc||[]),'506','513'])];

/* ============ FUNDRAN ============ */
add('TwmFundran',{n:'William Fundran',line:K,lk:1,
 bio:'A mariner of Perth Amboy in New Jersey, who took out a marriage licence with Deborah Islestine of the same town on 18 December 1752. That the Mary Fundran who married Thomas Truxtun was their daughter is likely on the dates but is nowhere stated in print.',bc:['511']});
add('TdeborahIsle',{n:'Deborah Islestine',line:K,sp:['TwmFundran'],lk:1,
 bio:'Of Perth Amboy, married William Fundran by licence of 18 December 1752. Islestine is a real Perth Amboy surname — a Catherine Islestine of the same town married there in 1750.',bc:['511']});
PEOPLE.TwmFundran.sp=['TdeborahIsle'];
PEOPLE.maryF.par=['TwmFundran','TdeborahIsle'];PEOPLE.maryF.lk=1;
PEOPLE.maryF.bio=String(PEOPLE.maryF.bio||'')+' Her surname has been suspected of being a mangling of something else; it is not. The printed New Jersey marriage records carry “Fundran, William, Perth Amboy, and Deborah Islestine, Perth Amboy. 1752 Dec. 18,” and the same licence appears again under the bride. Both names are genuine Perth Amboy surnames and should not be normalised away. That she was their daughter fits a birth in 1759 but is not stated by any source.';
PEOPLE.maryF.bc=[...new Set([...(PEOPLE.maryF.bc||[]),'511'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1708.02,'7 Jan 1707/8','Elizabeth deposes about her dying son','“Elizabeth Raye, aged sixty-three years, that on 7 Jan. 1707/8 my son Consider Tiffany, being sick and weak” — the one document that fixes when Humphrey Tiffany’s widow was born, twenty-three years before the earliest of her children whose birth was recorded.',['elizT'],null,['506']);
E(1752.96,'18 Dec 1752','A marriage licence at Perth Amboy','William Fundran and Deborah Islestine, both of Perth Amboy — the record that shows the odd surname in the Truxtun line is genuine and not a copyist’s error.',['TwmFundran','TdeborahIsle','maryF'],null,['511']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['TwmStanton','TannaStanton','ok','The cousin marriage of 7 May 1701','There were two cousin marriages among these Stantons, and this tree had the wrong Anna. The Stonington history gives the 7 May 1701 marriage to William Stanton, born 6 May 1677, son of Thomas Stanton the younger and Sarah Denison — and his bride was Anna Stanton born 26 October 1684, daughter of Robert Stanton and Joanna Gardiner. The other marriage, undated and childless in the record, was Thomas Stanton born April 1670, son of Capt. John, to a different Anna Stanton, baptised 30 June 1675, daughter of Thomas the younger. It was that second Anna’s baptism that had been attached to the 1701 date here, and a third fact had drifted in with it — the death of Thomas the younger in 1718, which cannot belong to a man marrying in 1701, since his own wife Sarah was alive until that December. All three are now separated, and the descent runs through William and the Anna born in 1684.',['508']]);
PROOF.push(['TdeaJohnJ','TjohnJamesSr','ok','Dea. John James’s parents','John James, freeman of Scituate in 1668, and Lydia, daughter of John Turner senior, whom he married in 1675 — the Scituate history is explicit: “He married Lydia, daughter of John Turner, sen. in 1675. He had but one son, viz. John born 1676, and he deceased about the time of the birth of that son, having been wounded by the Indians.” That single son is the Deacon. The generation above is not established and should not be carried: the same page says only that John “probably was the son of Thomas James of Dedham, 1740,” hedged, undocumented, and with a date that is evidently a misprint for 1640. A separate confirmation of the next generation down falls out of the same page — the Deacon’s children by his second wife include a Eunice born in 1747, which matches the Eunice James who married Joshua Turner.',['509']]);
PROOF.push(['TeuniceSt','TeuniceSt','no','Eunice Stetson’s parents','Not found, and the search was thorough enough to be worth recording. The Scituate history lists Cornet Robert Stetson’s children including a Eunice born in 1650 — fifty years too early to be the 1700 bride — and then enumerates only his grandsons by name, so no father can be read out of it. The Hanover history expressly declines the family, referring readers to a separate Stetson book. The Stetson Kindred volumes of 1907 and 1932 have only the Cornet’s own daughter, confirmed by his will leaving “to my Daughter Eunice Rogers ye sume of ten pounds.” She is presumably one of his granddaughters, but naming a father from the Scituate habit of repeating forenames would be a guess. The one printed source most likely to hold her, a Records of the Stetson Family of 1847, is not digitised.',[]]);
PROOF.push(['elizT','elizT','no','Elizabeth Tiffany’s maiden name','Unrecoverable, and this is a settled negative rather than an open question. Three genealogists worked on her — the family’s own historian in 1901, and Torrey and Jacobus in 1933–34, who corrected him — and none supplies a surname. The 1932 article often cited for her turns out to be about the Ray family, not the Tiffanys, which is the point: she is written about there because she remarried a Ray. The one document that speaks in her own voice, her 1707/8 deposition in her son’s probate, identifies her simply as Elizabeth Raye. No printed source proposes a surname, so none should be invented for her.',['506','507']]);
PROOF.push(['joshuaT','joshuaT','no','Joshua Turner’s birth at Scituate','Wrong, and the source of the error can now be named. The 1901 Tiffany genealogy gives Deborah Turner as the daughter of “Joshua Turner (b. Scituate, Mass., August 31, 1747; d. Oxford, Mass., March 18, 1831).” Two things are wrong with that line. No Joshua born in 1747 appears in either of the standard printed Scituate and Hanover histories, whose Turner sections were searched. And the death date disagrees with the one established here — 9 March 1832, not 18 March 1831 — which is independent reason to distrust the birth beside it. Note also what those Turner sections open with: an “ancient family, of Norman French origin” traced to “Le sire de Tourneur” who came with the Conqueror in 1067, and thirty-five families to whom arms were granted. No parish register, no will, no link to the Scituate Turners. That is worthless as pedigree and is recorded here only so nobody mistakes it for one.',['513']]);
PROOF.push(['mead','mead','no','The second wife named in the Mead genealogy','A warning about the source rather than about him. The Mead genealogy gives his marriages as “1st, Eliza Baxter; 2d, Marion Harland, d. Apl. 9, 1875.” Marion Harland was the pen name of the novelist Mary Virginia Hawes Terhune, who lived until 1922 and was not this man’s wife — the compiler has put a famous author’s pseudonym where the real second wife’s name should be. The consequence for the first wife matters: Eliza Baxter is named on the same line as a demonstrably fabricated one, with no parents, no date and no place, so the surname Baxter should not be treated as established on this authority alone. It is the clearest single reason to check everything else this book says.',['510']]);
PROOF.push(['samHou1','samHou1','no','The Houston descent from Sir Hugh de Padvinan','Discarded, and worth explaining once so it stays discarded. Hugh de Paduinan was a real Scoto-Norman figure who held lands in Renfrewshire under Malcolm IV and gave his name to the village of Houston — “Hugh’s town.” But he belongs to about 1140–1189, not the 1100 the pedigree gives him, and nothing of any kind connects him to an eighteenth-century Ulster or Virginia family; the lairds of Houston sold those lands in 1740. The surname is locative, which makes the claim worse than merely unproven: anyone from that parish could bear it without descending from Hugh at all. Against it stands the one printed account that could be read, the 1920 Rockbridge history, which documents John as the founder of the Rockbridge line and grandfather of Gen. Sam Houston and then stops dead, giving him no parents, no Irish county, no ship and no arrival date. That silence in a county history is itself evidence that the grander pedigrees are not drawn from records.',['512']]);
PROOF.push(['truxSr','truxSr','no','Thomas Truxtun senior’s parents','A genuine dead end from free sources, and the checking was exhaustive enough to say so. There is no Truxtun family article anywhere in the genealogical periodical literature: the consolidated contents of the Register for 1847–2022, of The American Genealogist for 1932–2016, and of ten other journals were searched, and the string returns nothing at all. The two biographies of the Commodore are both lending-restricted and could not be opened. The registers of St George’s, Hempstead, where his son’s 1756 marriage was recorded, are not digitised. The same applies to Sarah Axtill, for whom the one remaining lead is a pair of Register pages from 1868 and 1890 that could not be retrieved paginated.',[]]);
NEXT.push(['The Block Island Tiffanys in the Register','Mary Banning Friedlander, “Block Island Settlers of Joshua’s Town, Lyme, Connecticut, 1701–1800: Banning, Niles and Tiffany Families,” in volume 153 of the Register for 1999 — the most recent scholarly treatment of the family and the obvious next thing to read. Register volumes after 1928 are not digitised.','']);
NEXT.push(['The two Stanton articles of 2006','Eugene Cole Zubrinsky published two pieces in The American Genealogist in 2006 taking apart the family’s English origin story — one of them subtitled “An Old Dogma’s Demise (Again).” Neither could be read here. They decide whether any English origin at all can be given Thomas Stanton.','']);
NEXT.push(['Records of the Stetson Family, 1847','Not on archive.org, and the printed source most likely to name Eunice Stetson’s father. The Hanover historian who wrote it referred readers to it rather than repeat the family in his own book.','']);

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
