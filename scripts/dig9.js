const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
const N=(k,v)=>{NOTES[k]=v};

N('394','Vital Records of Rowley, Newbury, Bradford, Salem, Beverly, Brimfield, Marlborough and Sutton, Massachusetts — the printed town registers, searched directly. https://archive.org/details/vitalrecordsofro00rowl');
N('395','James Savage, A Genealogical Dictionary of the First Settlers of New England (1860–62), 4 vols. https://archive.org/details/genealogicaldic01savarich');
N('396','E. C. Felton, “The English Ancestors of John Bent, of Sudbury,” New England Historical and Genealogical Register 49 (January 1895): 65–67, printing the Weyhill parish register entry and abstracts of three Winchester wills; with Allen H. Bent, The Bent Family in America (1900), pp. 9–13 and 255–57. https://archive.org/details/bentfamilyinamer00bent');
N('397','Elaine C. Nichols, “Elizabeth, Wife of William Stickney of Rowley, Mass.,” New England Historical and Genealogical Register 139 (1985): 319–21, giving the marriage of William Stickney and Elizabeth Dawson at Cottingham, Yorkshire, 29 November 1628. Cited here from sources that reproduce the article.');
N('398','Matthew Adams Stickney, The Stickney Family: A Genealogical Memoir (Salem, 1869), which derives the family from Frampton in Lincolnshire on evidence “procured in England for the author, by Horatio G. Somerby,” and two pages later admits his English residence has “not been ascertained.” https://archive.org/details/stickneyfamilyge00stic');
N('399','Gilman Bigelow Howe, Howe Genealogies (Boston, 1929), vol. 1, pp. iv–vi and 1–2: “Of the ancestry of John Howe of Sudbury and Marlborough, nothing seems to be known, except that he was an Englishman.” The volume also reports the 1901 finding of the New England Historic Genealogical Society’s Committee on Heraldry that every coat of arms used by the family was spurious. https://archive.org/details/howegenealogiesb01howe');
N('400','Clifford L. Stott, “Rev. William Tilley of Broadwindsor, Dorset, and His Sons in New England,” New England Historical and Genealogical Register, Winter 2022, pp. 37–56, with Elizabeth at pp. 53–55. The article states in its own abstract: “No connection to the Mayflower Tilley family was found.” https://www.americanancestors.org/sites/default/files/2022-03/nehgr-2022-1-winter-v2.pdf');
N('401','A Genealogical Register of the Descendants in the Male Line of Robert Day, of Hartford, pp. 7–8 and 11, printing Robert Day’s will from Connecticut Colony Records 1:255–6 and Thomas Day’s from Hampshire County Probate vol. III, pp. 269–70. https://archive.org/details/genealogicalregi00dayg');
N('402','Charles M. Hyde, ed., Historical Celebration of the Town of Brimfield (1876): the Fenton family at pp. 400–401, the Hoar and Homer families at p. 415 and the Morgans at p. 433. https://archive.org/details/historicalcelebr1876brim');
N('403','Walter G. Atkins, The Fenton Family of America and Great Britain, pp. 31–33 and 42–44, including his transcriptions of the two gravestones at Wales, Massachusetts. Atkins himself says of anything earlier that “there yet remain[s] a blank of great size to be filled.” https://archive.org/details/fentonfamilyofam00atki');
N('404','Winthrop Papers, vol. 4: two letters of about 20 January 1640/1. Lucy Downing from Salem — “My maid Abigail is suddenly to be married to Robert Moulton of this town” — and Emanuel Downing to John Winthrop — “I have provided a verie good match for my neice, Nab Goad; he is old Moulton his only sonne, a member of our church.” With Myrtle Stevens Hyde, “A Study of the Downing Family in England,” The American Genealogist 74 (1999): 161–74, 299–308.');
N('405','Moulton Annals (H. W. and Claribel Moulton, Chicago, 1906), pp. 58–69, which prints the wills but also prints the story that Robert Moulton junior was “a clergyman of the Church of England” and “rector of the church at Salem in 1640.” That is a misreading of Savage’s abbreviation “rec. of the ch.” — received of the church. https://archive.org/details/moultonannals00moul');
N('406','Robert Charles Anderson, The Great Migration Begins: Immigrants to New England 1620–1633 (1995), pp. 1304–6 on Robert Moulton, including his will of 20 February 1654/5, Essex County Early Probate Records 1:210, and his disarming in November 1637 for siding with Wheelwright and Hutchinson.');
N('407','Vital Records of Newbury, Massachusetts, Marriages, s.n. WOOLLCUTT: “John, and Mary Tharly. Nov. 20, 1653” and, immediately after it, “John, and Hannah Emerson, Jan. 4, 1684.” https://archive.org/details/vitalrecordsofne22newb');
N('408','Peabody (Paybody, Pabody, Pabodie) Genealogy (1909), pp. vii–xvii, 1–3 and 7–15, which prints the Leicestershire descent under the heading “A Theory” and says of the first wife: “Who Lydia was is absolutely unknown, though every shred of contemporaneous record has been searched.” https://archive.org/details/peabodypaybodypa00peab');
N('409','Frederick C. Pierce, Foster Genealogy (1899), pp. 111 and 118–19, and the correspondence of Col. J. L. Vivian, who searched Devon for the family in 1891–92 and wrote: “I have given up Devonshire as being in no way connected with your family.” Reginald Foster’s origin is given by Anderson’s Great Migration Directory (2015), p. 119, as Theydon Garnon in Essex, where he married Judith Wignol on 28 September 1619; the register is Essex Record Office D/P 152/1/1. https://archive.org/details/fostergenealogy01pier');
N('410','George F. Daniels, History of the Town of Oxford, Massachusetts (1892), p. 389, which gives Samuel Barton no parents at all and his wife as “Hannah, perhaps dau. of Edmund Bridges, Jr., of Salem.” https://archive.org/details/historyoftownofo00dani');
N('411','M. J. Tenney, The Tenney Family (1891), which gives Thomas Tenney no parents, and of Daniel’s first wife says she was “Priscilla ___, whose birth, parentage, and date of death, the compiler has failed to find.” https://archive.org/details/tenneyfamilyorde00tenn');
N('412','Benedict and Tracy, History of the Town of Sutton, Massachusetts (1878), whose Blanchard genealogy reads, in full: “Samuel Blanchard (ancestry unknown), m. Susanna Tenney, Mar. 17, 1775.” https://archive.org/details/historyoftownofs00bene');

const addPL=(k,v)=>{if(!PL[k])PL[k]=v};
addPL('weyhill',['Weyhill, Hampshire',51.218,-1.546]);
addPL('cottingham',['Cottingham, Yorkshire',53.782,-0.410]);
addPL('theydon',['Theydon Garnon, Essex',51.667,0.127]);
addPL('rowley',['Rowley, Massachusetts',42.717,-70.883]);
addPL('brimfield',['Brimfield, Massachusetts',42.124,-72.200]);
addPL('hackneyL',['St Helen Bishopsgate, London',51.515,-0.081]);

const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[],lk:0},o)};
const L=k=>PEOPLE[k].line;

// ---------- Bent of Weyhill: the cleanest result of the whole sweep
Object.assign(PEOPLE.johnBent,{dates:'1596–1672',par:['TrobertBent','TagnesGos'],
 bio:'Baptised at Weyhill in Hampshire on 20 November 1596 — the age of 35 given for him on the passenger list of the Confidence in 1638 is simply wrong; he was forty-two. He came over with Martha and four children and settled at Sudbury. His father’s will, made in England in 1631, leaves to “my Sonne John Bent” and then to John’s children Robert, William, Peter and Anis — the same four who crossed. Independently, Thomas Lechford’s notebook in Boston records “John Bent of Sudbury in New England late of Wayhill” appointing his brother-in-law William Baker of New Sarum, and the Hampshire will names William Baker as a son-in-law. Two documents written on opposite sides of the ocean agree with each other.',
 bc:['396']});
add('TrobertBent',{n:'Robert Bent',dates:'1566–1631',line:L('johnBent'),rel:'Your 9th great-grandfather',par:['TjohnBentE','TedithBent'],sp:['TagnesGos'],
 bio:'Baptised at Penton Grafton in Hampshire in September 1566 and buried there in July 1631. His will is what proves this family, naming his son John and then John’s four children by name.',bc:['396']});
add('TagnesGos',{n:'Agnes Gosling',dates:'d. 1639',line:L('johnBent'),rel:'Your 9th great-grandmother',sp:['TrobertBent'],
 bio:'Married Robert Bent on 13 October 1589. She followed her son to New England at over seventy and died at sea in the summer of 1639, aboard the Jonathan within sight of Boston.',bc:['396']});
add('TjohnBentE',{n:'John Bent',dates:'d. 1588',line:L('johnBent'),rel:'Your 10th great-grandfather',sp:['TedithBent'],
 bio:'Of Penton Grafton in Hampshire; his will was made in 1588.',bc:['396']});
add('TedithBent',{n:'Edith Bent',dates:'d. 1601',line:L('johnBent'),rel:'Your 10th great-grandmother',sp:['TjohnBentE'],
 bio:'Her will was made on 15 June 1601 at Calne in Wiltshire and proved that September.',bc:['396']});

// ---------- Stickney: the wife was Dawson of Yorkshire, not a Lincolnshire blank
Object.assign(PEOPLE.elizSt0,{n:'Elizabeth Dawson',dates:'bapt. 1605/6',par:['TthomasDaw','TelizBurr'],
 bio:'Baptised at Cottingham in Yorkshire in February 1605/6, and married to William Stickney there on 29 November 1628. Their children were baptised at Cottingham from 1629, which fits their son Samuel’s own sworn statement that he was born in England in 1633, and fits the Yorkshire origin of the Rogers company they crossed with. She was long recorded with no surname at all.',
 bc:['397']});
add('TthomasDaw',{n:'Thomas Dawson',dates:'carpenter, of Cottingham',line:L('williamSt'),rel:'Your 10th great-grandfather',sp:['TelizBurr'],lk:1,bio:'A carpenter of Cottingham in Yorkshire.',bc:['397']});
add('TelizBurr',{n:'Elizabeth Burrell',dates:'of Cottingham',line:L('williamSt'),rel:'Your 10th great-grandmother',sp:['TthomasDaw'],lk:1,bio:'Of Cottingham in Yorkshire.',bc:['397']});
PEOPLE.williamSt.bio=String(PEOPLE.williamSt.bio||'')+' The Lincolnshire ancestry printed for him in 1869 — Frampton, a father William, a grandfather Robert — was supplied to the author by Horatio G. Somerby, who made a business of finding English gentry for American clients and is now known to have invented a great deal of it. The same book admits two pages later that where he lived in England “ha[s] not been ascertained.” It is left out here.';
PEOPLE.williamSt.bc=[...new Set([...(PEOPLE.williamSt.bc||[]),'397','398'])];

// ---------- Lowell
Object.assign(PEOPLE.elizLow,{par:['TjohnLowell','TelizGood'],
 bio:'Born at Newbury on 16 February 1645/6 — the town register has her, with her brothers Joseph and Benjamin, as a child of John. Her father died the next year while serving as town clerk. She married Philip Nelson of Rowley on 1 January 1667 as his second wife.',bc:['394','395']});
add('TjohnLowell',{n:'John Lowell',dates:'d. 1647',line:L('elizLow'),rel:'Your 8th great-grandfather',par:['TpercivalL','TrebeccaL'],sp:['TelizGood'],
 bio:'Came to Newbury in 1639 with his father Percival, was made a freeman in 1641, and died on 10 July 1647 while town clerk, leaving a will made eleven days earlier.',bc:['394','395']});
add('TelizGood',{n:'Elizabeth Goodale',line:L('elizLow'),rel:'Your 8th great-grandmother',sp:['TjohnLowell'],bio:'John Lowell’s second wife, and mother of Benjamin, Thomas and Elizabeth.',bc:['395']});
add('TpercivalL',{n:'Percival Lowle',dates:'d. 1665',line:L('elizLow'),rel:'Your 9th great-grandfather',sp:['TrebeccaL'],
 bio:'Came from Bristol in 1639 with his sons John and Richard, and was among the first settlers of Newbury. The long descent from “Walter of Yardley in Worcestershire” that is printed for him was labelled plainly by Savage as family tradition, and is not followed here.',bc:['394','395']});
add('TrebeccaL',{n:'Rebecca Lowle',dates:'d. 1645',line:L('elizLow'),rel:'Your 9th great-grandmother',sp:['TpercivalL'],bio:'Died at Newbury on 28 December 1645.',bc:['395']});

// ---------- Dickinson and Swan of Rowley
Object.assign(PEOPLE.samuelDi,{dates:'1680–1757',par:['TjamesDick','TrebeccaDick'],
 bio:'Born at Rowley on 4 February 1680 to James and Rebekah, and married there to Ruth Nelson on 6 April 1704. His will was proved on 14 March 1757 and left property to his daughter Rebecca, who had married Daniel Tenney.',bc:['394','411']});
add('TjamesDick',{n:'James Dickinson',dates:'b. 1640',line:L('samuelDi'),rel:'Your 8th great-grandfather',par:['TthomasDick','TjenetDick'],sp:['TrebeccaDick'],
 bio:'Born at Rowley in September 1640 and made a freeman in 1684.',bc:['394','395']});
add('TrebeccaDick',{n:'Rebecca Dickinson',line:L('samuelDi'),rel:'Your 8th great-grandmother',sp:['TjamesDick'],bio:'Her maiden name is not recorded. She outlived James and married Lieut. John Dresser in January 1701.',bc:['394']});
add('TthomasDick',{n:'Thomas Dickinson',dates:'of Rowley',line:L('samuelDi'),rel:'Your 9th great-grandfather',sp:['TjenetDick'],
 bio:'Of Rowley by 1640. His origin is unknown; the Yorkshire birthplace often given for him has no record behind it.',bc:['394']});
add('TjenetDick',{n:'Jenet Dickinson',line:L('samuelDi'),rel:'Your 9th great-grandmother',sp:['TthomasDick'],bio:'Named in the Rowley register in 1644 as the mother of Sarah, and in her husband’s unproved will as Jennett.',bc:['394']});
Object.assign(PEOPLE.julianS,{par:['TrichardSwan','TannSwan'],
 bio:'Married Samuel Stickney on 18 February 1653/4 and bore him four children at Rowley before dying in her father’s lifetime. Samuel’s freehold on Holmes Street is described in the records as lying near his father-in-law Richard Swan’s.',bc:['394','395']});
add('TrichardSwan',{n:'Richard Swan',dates:'d. 1678',line:L('julianS'),rel:'Your 9th great-grandfather',sp:['TannSwan'],lk:1,
 bio:'Of Rowley, and one of the company admitted to Boston First Church with William Stickney in January 1638/9 before all of them were dismissed to Rowley.',bc:['394','395']});
add('TannSwan',{n:'Ann Swan',dates:'d. 1658',line:L('julianS'),rel:'Your 9th great-grandmother',sp:['TrichardSwan'],lk:1,bio:'Buried at Rowley on 4 April 1658.',bc:['394']});

// ---------- Gray and West of Boston and Bradford
Object.assign(PEOPLE.josephGray,{n:'Joseph Gray',dates:'1706–1762',par:['TjosephGray1','TrebeccaSears'],
 bio:'Born at Boston on 27 June 1706 and married Rebecca West there on 22 August 1728. He is buried in the Granary Burying Ground.',bc:['394']});
add('TjosephGray1',{n:'Joseph Gray',dates:'1687–1716',line:L('josephGray'),rel:'Your 8th great-grandfather',sp:['TrebeccaSears'],
 bio:'Born at Boston in December 1687 and dead at twenty-nine, on Christmas Day 1716; buried in the Granary.',bc:['394']});
add('TrebeccaSears',{n:'Rebecca Sears',dates:'b. 1686',line:L('josephGray'),rel:'Your 8th great-grandmother',sp:['TjosephGray1'],bio:'Born at Boston in August 1686.',bc:['394']});
Object.assign(PEOPLE.rebeccaW,{dates:'1706–1761',par:['TjohnWest','TmaryWebster'],
 bio:'Born at Bradford in Essex County on 27 June 1706 — not at Boston, where she died in 1761.',bc:['394']});
add('TjohnWest',{n:'John West',dates:'1667–1751',line:L('rebeccaW'),rel:'Your 8th great-grandfather',sp:['TmaryWebster'],
 bio:'Born at Salem in September 1667 and married at Bradford in March 1696.',bc:['394']});
add('TmaryWebster',{n:'Mary Webster',dates:'b. 1667',line:L('rebeccaW'),rel:'Your 8th great-grandmother',sp:['TjohnWest'],bio:'Born at Newbury in May 1667.',bc:['394']});

// ---------- Day and Cooper of Springfield
Object.assign(PEOPLE.thomasDay,{dates:'d. 1711',par:['TrobertDay','TedithaSteb'],
 bio:'Of Springfield; married Sarah Cooper on 27 October 1659 and died on 27 December 1711. His will was proved in March 1712 and names his wife and four sons.',bc:['401']});
Object.assign(PEOPLE.sarahDay,{n:'Sarah Cooper',dates:'d. 1726',par:['TthomasCoop'],bio:'Married Thomas Day in 1659 and outlived him by fifteen years.',bc:['401','395']});
add('TrobertDay',{n:'Robert Day',dates:'c. 1604–1648',line:L('thomasDay'),rel:'Your 9th great-grandfather',sp:['TedithaSteb'],
 bio:'Sailed from Ipswich in Suffolk in April 1634 on the bark Elizabeth, aged thirty, with his wife Mary aged twenty-eight. He was at Newtown, then among the first settlers of Hartford, and died there in 1648. His own parents and birthplace, the family’s nineteenth-century genealogist wrote, “must be to his descendants forever unknown.”',bc:['401']});
add('TedithaSteb',{n:'Editha Stebbins',dates:'d. 1688',line:L('thomasDay'),rel:'Your 9th great-grandmother',sp:['TrobertDay'],
 bio:'Robert Day’s second wife, named in his will as “my beloued wife Edatha Day,” and sister of Deacon Edward Stebbins of Hartford. She married thirdly, in 1658, Elizur Holyoke of Springfield.',bc:['401']});
add('TthomasCoop',{n:'Lt. Thomas Cooper',dates:'d. 1675',line:L('sarahDay'),rel:'Your 9th great-grandfather',
 bio:'Came to New England about 1635 as a lad of eighteen, was at Windsor, moved to Springfield in 1641 and was made a freeman in 1649. He was killed by the Indians on 5 October 1675, the day Springfield was burned.',bc:['395']});

// ---------- Merrick and Tilley: the Mayflower claim refuted
Object.assign(PEOPLE.elizTi,{dates:'c. 1631–1684',par:['TjohnTilley','TedithMoor'],lk:1,
 bio:'She is not the Mayflower passenger of the same name, and that is settled rather than arguable: the Mayflower Elizabeth Tilley was John Howland’s wife from 1621 until his death in 1673 and his widow until 1687, so she cannot have married Thomas Merrick at Springfield in 1653, and she outlived this woman by three years. A study published in 2022 instead identifies her as a daughter of John Tilley of Dorchester, and says in its own abstract that no connection to the Mayflower family was found.',
 bc:['400','395']});
add('TjohnTilley',{n:'John Tilley',dates:'d. 1636',line:L('elizTi'),rel:'Your 9th great-grandfather',sp:['TedithMoor'],lk:1,
 bio:'A coastal trader who was overseeing the Dorchester Company’s fishery at Cape Ann from 1624 and was made a freeman in 1634/5. In October 1636 he was taken by the Pequots near Saybrook fort, tortured and killed.',bc:['400']});
add('TedithMoor',{n:'Edith Moorecock',dates:'d. by 1652',line:L('elizTi'),rel:'Your 9th great-grandmother',sp:['TjohnTilley'],lk:1,
 bio:'Married John Tilley at Broadwindsor in Dorset in 1630. Widowed at about thirty, she was granted land at Windsor in Connecticut and married thirdly, around 1646, Nicholas Camp of Milford.',bc:['400']});
PEOPLE.thomasMe.bio=String(PEOPLE.thomasMe.bio||'')+' The story that he came from Wales through Roxbury in 1636 with three brothers is tradition, and Savage took it apart: there is evidence he was at Hartford early in 1638, and “no trace is seen at R. of him, or of f. or mo. br. or sis. nor can the name be found there bef. 1649.” His first certain appearance is at Agawam on 3 January 1638, as “Tho: Mirack,” one of six men appointed to bound the plantation.';
PEOPLE.thomasMe.bc=[...new Set([...(PEOPLE.thomasMe.bc||[]),'395'])];

// ---------- Mercy was a Morgan, not a Hoar
Object.assign(PEOPLE.mercyH,{n:'Mary “Mercy” Morgan',dates:'c. 1715–',par:['TdavidMorg','TdeborahCol'],lk:1,
 bio:'Recorded under three spellings and two surnames, which is why she was so long unfindable. The Brimfield register has “Benja and Marcy Hoar, Nov. 9, 1748,” with the church book spelling her Mercy — but Hoar was her first married name, not her maiden one. She had married Leonard Hoar junior in May 1736 and was widowed in 1746. The same clerk entered her children by Hoar as those of “Leonard Jr. and Marcy” and her marriage as to “Mary Morgen.” She was a daughter of Deacon David Morgan of Brimfield.',
 bc:['394','402']});
add('TdavidMorg',{n:'Dea. David Morgan',dates:'1679–1760',line:L('mercyH'),rel:'Your 6th great-grandfather',sp:['TdeborahCol'],lk:1,
 bio:'Of Brimfield, born in February 1679 and married to Deborah Colton in 1703. He is said to be a grandson of Miles Morgan of Springfield, though which of Miles’s sons was his father is not recorded.',bc:['402']});
add('TdeborahCol',{n:'Deborah Colton',dates:'m. 1703',line:L('mercyH'),rel:'Your 6th great-grandmother',sp:['TdavidMorg'],lk:1,bio:'Married David Morgan in 1703.',bc:['402']});

// ---------- Fenton of Ulster and Rutland
Object.assign(PEOPLE.johnFe,{par:['TwmFentonJr','TanneShaw'],
 bio:'Born on 12 February 1760 and married Marcia Moulton on 26 April 1780; he moved in 1792 to the west part of the town and died on 7 September 1826. The Fentons had come from Ireland to Rutland in Massachusetts, and from there to the part of Brimfield that became Wales. The Moulton family book calls Marcia’s husband Joseph; two other sources and the exact dates say John, and their son Ziba named children Eliza Moulton Fenton and Ephraim Moulton Fenton.',
 bc:['402','403']});
add('TwmFentonJr',{n:'William Fenton',dates:'1716–1804',line:L('johnFe'),rel:'Your 6th great-grandfather',par:['TwmFentonSr'],sp:['TanneShaw'],
 bio:'Born in Ireland in 1716 and died at Brimfield on 14 November 1804, as his gravestone in the old burying ground at Wales records: “Mr. William Fenton DIED 14 NOV. 1804, Æ 88.” He and Anne had only two children, John and Timothy.',bc:['403']});
add('TanneShaw',{n:'Anne Shaw',dates:'1725–1812',line:L('johnFe'),rel:'Your 6th great-grandmother',sp:['TwmFentonJr'],
 bio:'Daughter of Joshua Shaw of Brimfield; her stone at Wales reads “Mrs. Anne, Wife of Mr. William Fenton, died 20 FEB. 1812, Æ 87.”',bc:['403']});
add('TwmFentonSr',{n:'William Fenton the settler',dates:'of Rutland',line:L('johnFe'),rel:'Your 7th great-grandfather',lk:1,
 bio:'An Ulster emigrant who bought land at Rutland in Massachusetts on 29 March 1722, in the Irish quarter the town called Dublin, and held town office there without a break from 1722 to 1747. The pedigree printed above him, running back to Sir Geoffrey Fenton of the Elizabethan Irish wars, is guesswork; the man who printed it said so himself.',bc:['403']});

// ---------- Moulton and Goode, and Downing Street
PEOPLE.robertMo1.bio=String(PEOPLE.robertMo1.bio||'')+' He came in 1629 in the Higginson fleet, and Governor Cradock’s letter from Gravesend that April names him: “We have sent six shipwrights of whom Robert Moulton is chief.” Moulton’s Point in Charlestown, where the British landed for Bunker Hill, is named after him. In November 1637 he was one of five Salem men disarmed for supporting Wheelwright and Hutchinson. The story that his son was a Church of England clergyman and rector of Salem is a misreading of Savage’s abbreviation “rec. of the ch.” — received of the church; Robert junior joined the Salem Congregational church on 10 May 1640, and Emanuel Downing, writing that same week, calls him “a member of our church.”';
PEOPLE.robertMo1.bc=[...new Set([...(PEOPLE.robertMo1.bc||[]),'405','406'])];
Object.assign(PEOPLE.abigailG,{n:'Abigail Goade',dates:'1619–1666',par:['TjohnGoad','TabigailDown'],
 bio:'Baptised at St Helen Bishopsgate in the City of London on 19 September 1619, and married at Salem about February 1640/1. Two letters written that January survive. Lucy Downing wrote from Salem, “My maid Abigail is suddenly to be married to Robert Moulton of this town: and I hope it prove a blessinge of comfort to her, for the parents and sonne are people of a religious peacable life.” Her husband Emanuel wrote to Governor Winthrop the same week: “I have provided a verie good match for my neice, Nab Goad; he is old Moulton his only sonne, a member of our church, of 4 or 500 pounds estate.”',
 bc:['404']});
add('TjohnGoad',{n:'John Goad',dates:'of London',line:L('abigailG'),rel:'Your 9th great-grandfather',sp:['TabigailDown'],
 bio:'Married Abigail Downing at St Lawrence, Ipswich, in February 1614/5; their four children were baptised at St Helen Bishopsgate in London.',bc:['404']});
add('TabigailDown',{n:'Abigail Downing',line:L('abigailG'),rel:'Your 9th great-grandmother',par:['TgeorgeDown'],sp:['TjohnGoad'],
 bio:'A sister of Emanuel Downing, who married Lucy Winthrop, the Governor’s sister. After John Goad died she married John Hill in December 1625. Her family were first cousins of the Sir George Downing that Downing Street is named for.',bc:['404']});
add('TgeorgeDown',{n:'George Downing',dates:'c. 1552–1610',line:L('abigailG'),rel:'Your 10th great-grandfather',
 bio:'Master of the Ipswich grammar school; B.A. of Queens’ College, Cambridge in 1573/4 and M.A. of Corpus Christi in 1577, buried at St Lawrence, Ipswich.',bc:['404']});
Object.assign(PEOPLE.maryCk,{dates:'1650–after 1732',par:['ThenryCook','TjudithBird'],lk:1,
 bio:'Born at Salem on 15 September 1650 and married Robert Moulton there on 17 July 1672.',bc:['394']});
add('ThenryCook',{n:'Henry Cook',line:L('maryCk'),rel:'Your 8th great-grandfather',sp:['TjudithBird'],lk:1,bio:'Of Salem.',bc:['394']});
add('TjudithBird',{n:'Judith Birdsall',line:L('maryCk'),rel:'Your 8th great-grandmother',sp:['ThenryCook'],lk:1,bio:'Of Salem.',bc:['394']});
Object.assign(PEOPLE.hannahGr,{dates:'1676–after 1755',par:['TnichGroves','ThannahSall'],lk:1,
 bio:'Baptised at Beverly in Essex County on 10 September 1676 and married Robert Moulton in April 1698. The couple carried this line out of Essex County — to Windham in Connecticut about 1705, and then to Brimfield, where Robert was moderator of the first town meeting in 1731.',bc:['394']});
add('TnichGroves',{n:'Nicholas Groves',line:L('hannahGr'),rel:'Your 7th great-grandfather',sp:['ThannahSall'],lk:1,bio:'Of Beverly.',bc:['394']});
add('ThannahSall',{n:'Hannah Sallows',line:L('hannahGr'),rel:'Your 7th great-grandmother',sp:['TnichGroves'],lk:1,bio:'Of Beverly.',bc:['394']});

// ---------- Woolcott, Stow, Foster, Peabody, Howe
Object.assign(PEOPLE.johnWo,{par:['TjohnWoollcutt','TmaryTharly'],
 bio:'Married at Newbury on 4 January 1683/4. The town clerk entered his own parents’ marriage a few lines above on the same page.',bc:['407']});
add('TjohnWoollcutt',{n:'John Woollcutt',dates:'m. 1653',line:L('johnWo'),rel:'Your 8th great-grandfather',sp:['TmaryTharly'],bio:'Married Mary Tharly at Newbury on 20 November 1653.',bc:['407']});
add('TmaryTharly',{n:'Mary Tharly',dates:'m. 1653',line:L('johnWo'),rel:'Your 8th great-grandmother',sp:['TjohnWoollcutt'],bio:'Of Newbury; the name is also written Thorley.',bc:['407']});
PEOPLE.joannaE.bio=String(PEOPLE.joannaE.bio||'')+' The Newbury clerk wrote her name Hannah, not Joanna — the two were used interchangeably then, so it is almost certainly the same woman, but Hannah is the form in the record. Her own parentage is not established: Savage lists no Emerson family at Newbury, and the Ipswich Emerson genealogy has no Woolcott marriage in it at all. One good sign that the marriage is real: the forename Emerson runs through the Brookfield Woolcotts for generations afterwards.';
PEOPLE.joannaE.bc=[...new Set([...(PEOPLE.joannaE.bc||[]),'407'])];
Object.assign(PEOPLE.maryStow,{dates:'1685–1727',par:['TsamuelStow','TelizStow'],
 bio:'Born at Marlborough on 18 July 1685 to Samuel and Elizabeth, and married Jonathan Morse there on 13 June 1706.',bc:['394']});
add('TsamuelStow',{n:'Samuel Stow',dates:'of Marlborough',line:L('maryStow'),rel:'Your 7th great-grandfather',sp:['TelizStow'],
 bio:'At Marlborough by 1676, when he was stationed as a soldier at Joseph Rice’s garrison house. Savage guessed he was a son of Nathaniel Stow of Concord, and flagged it as a guess; it is not followed here.',bc:['395']});
add('TelizStow',{n:'Elizabeth Stow',line:L('maryStow'),rel:'Your 7th great-grandmother',sp:['TsamuelStow'],bio:'Named in the Marlborough birth entries of her children.',bc:['394']});
Object.assign(PEOPLE.judithF,{n:'Judith Wignol',dates:'d. 1664',
 bio:'Married Reginald Foster at Theydon Garnon in Essex on 28 September 1619 — the register entry survives, reading “Reginaldus Foster / Juditha Wignol.” She was the mother of all his children and died at Ipswich in October 1664. She was long carried with no surname at all, and the family’s own 1899 genealogist had the wrong county entirely.',
 bc:['409']});
PEOPLE.reginaldF.bio=String(PEOPLE.reginaldF.bio||'')+' His origin is Theydon Garnon in Essex, where he married in 1619 — not Exeter in Devon, which traces no further back than a chart drawn by a descendant in the 1770s saying only “at (or near) Exeter.” A professional searcher hired by the family in 1891 gave up and wrote: “I have given up Devonshire as being in no way connected with your family.” The grander story attaching him to the Forsters of Brunton Hall in Northumberland is an invention.';
PEOPLE.reginaldF.bc=[...new Set([...(PEOPLE.reginaldF.bc||[]),'409'])];
PEOPLE.francisP.bio=String(PEOPLE.francisP.bio||'')+' The St Albans birthplace often given for him is a misreading of a ship’s heading from 1635; the family’s own genealogist investigated and concluded the St Albans minister’s certificate “was intended only to cover the case of the Tuttells,” and that “Hertfordshire had none of this family.” The same book prints its Leicestershire descent under the heading “A Theory,” and says of his first wife, flatly, “Who Lydia was is absolutely unknown, though every shred of contemporaneous record has been searched.”';
PEOPLE.francisP.bc=[...new Set([...(PEOPLE.francisP.bc||[]),'408'])];
PEOPLE.johnHowe.bio=String(PEOPLE.johnHowe.bio||'')+' The family’s own genealogist opens his chapter: “Of the ancestry of John Howe of Sudbury and Marlborough, nothing seems to be known, except that he was an Englishman.” The tradition making him a son of John How of Hodinhull in Warwickshire and kin to an Earl of Lancaster was written on the back of a painting at the Wayside Inn, and Savage killed it in a clause — there had been no such earldom for two hundred years. In 1901 the Committee on Heraldry of the New England Historic Genealogical Society examined every coat of arms the family had used and pronounced all of them spurious, one of them the work of a known Boston forger.';
PEOPLE.johnHowe.bc=[...new Set([...(PEOPLE.johnHowe.bc||[]),'399'])];

// ---------- the fabrications left out
Object.assign(PEOPLE.priscillaW,{n:'Priscilla',aka:'often given, wrongly, as Priscilla Wood',
 bio:'Daniel Tenney’s first wife, and mother of the Daniel born in 1721. The family’s own genealogist is explicit: she was “Priscilla ___, whose birth, parentage, and date of death, the compiler has failed to find.” The surname Wood, which circulates widely, appears to have been grafted onto that blank: there is no Priscilla Wood of the right date in the printed records of Rowley, Bradford, Newbury, Ipswich, Andover or Methuen, and no Tenney–Wood marriage in any of them.',
 bc:['411']});
PEOPLE.samuelBa.bio=String(PEOPLE.samuelBa.bio||'')+' The parentage usually printed for him — Matthew, son of Edward — comes from a family compilation, not from a record, and the standard history of Oxford gives him no parents at all. His wife Hannah is called there, with care, “perhaps dau. of Edmund Bridges, Jr., of Salem.” That “perhaps” is kept here.';
PEOPLE.samuelBa.bc=[...new Set([...(PEOPLE.samuelBa.bc||[]),'410'])];
PEOPLE.samuelBl.bio=String(PEOPLE.samuelBl.bio||'')+' The history of Sutton disposes of his ancestry in three words. Its entry reads, in full: “Samuel Blanchard (ancestry unknown), m. Susanna Tenney, Mar. 17, 1775.” Two other Sutton Blanchards are marked the same way. He is not in the printed births of Sutton, Andover, Methuen, Ipswich or Rowley.';
PEOPLE.samuelBl.bc=[...new Set([...(PEOPLE.samuelBl.bc||[]),'412'])];
PEOPLE.thomasT.bio=String(PEOPLE.thomasT.bio||'')+' The standard Tenney genealogy gives him no parents whatsoever, only the Rogers company, arrival at Salem in December 1638, and a deposition at Ipswich in May 1680 giving his age as about sixty-six. The parents circulated online — John Tenney and Ursula Mumby of Great Limber — fail on their own terms: Great Limber is in Lincolnshire, not the Yorkshire the Rogers company came from, and the baptism date contradicts his own sworn age.';
PEOPLE.thomasT.bc=[...new Set([...(PEOPLE.thomasT.bc||[]),'411'])];
PEOPLE.thomasN.bio=String(PEOPLE.thomasN.bio||'')+' The pedigree circulating for him — “Thomas Nelson, Gent.” and Dorothy Stapleton — is invented gentry of the usual kind and is left out. What is real is his will of December 1645, with a codicil made in England in August 1648, which makes “his uncle, Rich. Dummer, gentleman” an executor and guardian of his children — which is how we know he married into the Dummers.';
Object.assign(PEOPLE.joanD,{par:['TthomasDummer'],lk:1,bio:'A daughter of Thomas Dummer and niece of Richard and Stephen; she married Thomas Nelson at Rowley in February 1641/2. Her father’s English parish is disputed between Gloucestershire and Hampshire and is left open here.',bc:['395']});
add('TthomasDummer',{n:'Thomas Dummer',line:L('joanD'),rel:'Your 9th great-grandfather',lk:1,
 bio:'Came on the Bevis in 1638 with his brother. Thomas Nelson’s own will names “his uncle, Rich. Dummer, gentleman,” which independently places Joan in this family.',bc:['395']});

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1596.89,'20 Nov 1596','John Bent is baptised at Weyhill','“John Bent son of Robert Bent was baptized 20. November.” The age of 35 on his 1638 passenger list is six years out.',['johnBent','TrobertBent'],'weyhill',['396']);
E(1619.72,'19 Sep 1619','Abigail Goade is baptised in London','At St Helen Bishopsgate, in the City. Twenty-one years later her uncle Emanuel Downing wrote to Governor Winthrop that he had “provided a verie good match for my neice, Nab Goad.”',['abigailG','TjohnGoad','TabigailDown'],'hackneyL',['404']);
E(1619.74,'28 Sep 1619','Reginald Foster marries Judith Wignol','At Theydon Garnon in Essex. The register entry is what finally gave her a surname, and the family a county.',['reginaldF','judithF'],'theydon',['409']);
E(1628.91,'29 Nov 1628','William Stickney marries Elizabeth Dawson','At Cottingham in Yorkshire. Their children were baptised there from the next year, which fits their son Samuel’s own sworn statement that he was born in England in 1633.',['williamSt','elizSt0'],'cottingham',['397']);
E(1636.78,'Oct 1636','John Tilley is killed by the Pequots','Taken near Saybrook fort, tortured and killed. His daughter Elizabeth was about five.',['TjohnTilley','elizTi'],null,['400']);
E(1637.88,'20 Nov 1637','Robert Moulton is disarmed','One of five Salem men ordered to give up their weapons for supporting Wheelwright and Anne Hutchinson. Hugh Gunnison was disarmed at Boston in the same business.',['robertMo1','hugh'],null,['406']);
E(1675.76,'5 Oct 1675','Lt. Thomas Cooper is killed at Springfield','On the day the town was burned in King Philip’s War. His daughter Sarah had been married to Thomas Day for sixteen years.',['TthomasCoop','sarahDay'],null,['395']);
E(1748.86,'9 Nov 1748','Benjamin Merrick marries “Marcy Hoar”','The Brimfield clerk wrote it twice, under both surnames. Hoar was her first husband’s name; she was born Mary Morgan.',['mercyH'],'brimfield',['394','402']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['elizTi','elizTi','no','The Mayflower descent','Elizabeth Tilley who married Thomas Merrick at Springfield in 1653 is not Elizabeth Tilley of the Mayflower, and this is not a close call. The Mayflower Elizabeth married John Howland early in 1621, bore him ten children, was his widow from 1673, and died on 21 December 1687 aged eighty. The Springfield woman married in 1653, bore eight children there, and died on 21 August 1684. Savage treated them as two people in separate paragraphs of the same article, and the 2022 study that finally identified the Springfield woman’s father says in its own abstract that no connection to the Mayflower Tilleys was found. Any Howland or Mayflower descent through this family should be struck.',['400','395']]);
PROOF.push(['elizTi','TjohnTilley','likely','Elizabeth Tilley’s real father','A 2022 article in the Register works through every Tilley family in New England and places her as a probable daughter of John Tilley of Dorchester and Edith Moorecock. Her parents’ marriage, his death at the hands of the Pequots and her mother’s Windsor land are all record-sourced; the link from them to Elizabeth is circumstantial — the right age, twenty miles between Windsor and Springfield, her husband’s documented river trading, and the elimination of every other candidate family. No record names her father.',['400']]);
PROOF.push(['williamSt','elizSt0','ok','William Stickney’s wife','She is Elizabeth Dawson of Cottingham in Yorkshire, married there on 29 November 1628. The Cottingham baptisms of their children run 1629 to 1636/7, which brackets their son Samuel’s own sworn statement that he was born in England in 1633; and Yorkshire is where the Rogers company they crossed with came from. The Lincolnshire origin printed in 1869 came through Horatio Somerby, whose English pedigrees for American clients are now a byword, and the same book admits it could not say where in England William lived.',['397','398']]);
PROOF.push(['mercyH','TdavidMorg','likely','“Mercy Hoar” was Mary Morgan','Hoar was her married name. She married Leonard Hoar junior in May 1736, was widowed in 1746, and married Benjamin Merrick in November 1748 — and the Merrick genealogy independently calls the 1748 bride Leonard Hoar junior’s widow. Leonard’s only recorded wife was Mary Morgan, daughter of Deacon David Morgan. The same Brimfield clerk wrote her Mary in the marriage book and Marcy in the birth entries of her children.',['394','402']]);
PROOF.push(['johnBent','TrobertBent','ok','John Bent’s father','Robert Bent’s will of 1631 leaves to “my Sonne John Bent” and then names John’s children Robert, William, Peter and Anis — exactly the four who crossed on the Confidence in 1638. Separately, Thomas Lechford recorded in Boston that “John Bent of Sudbury in New England late of Wayhill” appointed his brother-in-law William Baker of New Sarum, and the Hampshire will names William Baker as a son-in-law. Two documents written on opposite sides of the ocean corroborate each other.',['396']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
let md=0;(function w(i,d){if(d>md)md=d;(PEOPLE[i].par||[]).forEach(q=>w(q,d+1))})('emmett',0);
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'depth',md,'BAD',bad.length);
bad.slice(0,14).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
