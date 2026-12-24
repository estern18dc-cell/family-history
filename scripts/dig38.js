const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,REC,PROOF,CONF,NEXT,STORY,ORIG,VOY,OTHER,DEPTH}=D;

/* ---------- sources ---------- */
const N={
531:'1950 United States census, Missouri, Boone County, Columbia, enumeration district 10-38F, sheet 11, line 13, Joan J. Davis, a roomer in the household of Syblia B. Condras at 402 Conley Avenue. Sheet begun 24 April 1950 by the enumerator George A. Rush. Digital image, National Archives, https://1950census.archives.gov/',
532:'Family tree compiled on Ancestry and supplied by the family in December 2026, headed "Christopher Sommers family tree". A compiled tree, not a record: it cites no sources and gives no evidence for any link in it.',
533:'Missouri Death Certificates, 1910-1975, Missouri Secretary of State, https://s1.sos.mo.gov/Records/Archives/ArchivesMvc/BirthDeath — searched for this family in December 2026.',
534:'Michigan death records 1897-1952, Archives of Michigan Digital Collections, https://michigan.access.preservica.com/ — searched from the family\u2019s own connection in December 2026, the site being closed to this one.',
535:'United States Social Security applications and claims index, as abstracted in the published indexes, for Ann Jule Davis, born in Missouri, died 2001.',
536:'Evening Star (Washington, D.C.), 12 June 1951, page 33, marriage licences: \u201cLawrence Stern, 22. 1323 E st. s.e., and Joan Davis. 23. St. Louis.\u201d Chronicling America, Library of Congress.',
};
Object.assign(NOTES,N);

/* ---------- new family lines ---------- */
const LINES={dv:['Davis','#6E4B2A','#EFE0CE','#DCC0A0'],
             sm:['Sommers','#39507A','#DBE2EF','#B4C1DC'],
             sp:['Speas and Shore','#5F8A3A','#DEEBD2','#BFD9A8'],
             hb:['Halbert, Hill and Winston','#7B3F6B','#EFDCEA','#DDBAD3']};

/* ---------- people ---------- */
const P=(k,o)=>{PEOPLE[k]=o};
const T=532, lk=1;

/* Joan's father, now placed in a descent */
PEOPLE.TraymondDavis.n='Raymond S. Davis';
PEOPLE.TraymondDavis.dates='c. 1894–?';
PEOPLE.TraymondDavis.line='dv';
PEOPLE.TraymondDavis.par=['TleviDavis','TmarthaJDavis'];
PEOPLE.TraymondDavis.bio='Joan\u2019s father, and until December 2026 only a name. The family\u2019s Ancestry tree now places him: born about 1894 in Missouri, a son of Levi J. Davis and his wife Martha, and dying in Washington County, Missouri. That is a different man from the Raymond Davis of Battle Creek in Michigan who had been the best candidate until now, and it moves this whole family out of Michigan and into Missouri, which is where every record-based source had been pointing all along. He is one of six children of Levi and Martha recorded in that tree, and the tree gives him the middle initial S. One caution on his dates: a relative\u2019s WikiTree profile had given him as born about 1898 and dead about 1972, and the Ancestry tree says about 1894 with no death year, so the two family accounts of him do not quite agree and neither rests on a document. {532,533}';
PEOPLE.TraymondDavis.lk=1;

PEOPLE.TjuleDavis.n='Jule Sommers';
PEOPLE.TjuleDavis.aka='recorded in this tree for a year as simply \u201cJule Davis\u201d';
PEOPLE.TjuleDavis.dates='c. 1896–?';
PEOPLE.TjuleDavis.line='sm';
PEOPLE.TjuleDavis.lk=1;
PEOPLE.TjuleDavis.bio='Joan\u2019s mother, and the answer to the longest-running question on this side of the family. Her daughter was christened Joan Jule Davis, and that middle name was for a year the only handle anyone had. It was searched as a maiden surname and it is not one: a sweep of St. Louis found sixty-three people called Jule and every one bore it as a forename, and Michigan said the same, ninety-six Jules and not a Davis among them. Jule is a German-American given name, and Joan was simply named for her mother. What was still missing was the mother\u2019s own surname, and the family\u2019s Ancestry tree supplies it: Sommers, born about 1896 in Kansas. That single word settles something else that had been read the wrong way round for a year. Joan died as Ann Sommers, and this session had taken Sommers for a second husband\u2019s name after her divorce from Laurence Stern. Sommers was her mother\u2019s maiden name. The likelier reading now is that she took her mother\u2019s name rather than a new husband\u2019s, which also explains why no second marriage could be found for her. It is the likelier reading and not a proved one, since a woman can marry a man who happens to share her mother\u2019s surname, but a remarriage that leaves no trace and lands on exactly that name is the harder story to believe. Her own parents are not yet known. A Sommers family in Kansas with a daughter Jule born about 1896 is the thing to look for, and a Kansas census would name them. {532,533,534,535}';

P('TleviDavis',{n:'Levi J. Davis',rel:'Your 3rd great-grandfather',dates:'1845–1915',line:'dv',lk,
 par:['TthomasDavis','TannaSpeas'],sp:['TmarthaJDavis'],
 bio:'Born on 24 October 1845 in North Carolina and dead on 5 August 1915 in Missouri \u2014 so he is the man who carried this family out of the South and into the state where Joan was born. The family\u2019s tree gives him six children by his wife Martha: Ella M., Gertrude R., Dalton, William, Raymond S. and Archabald S. Davis, born between about 1883 and about 1894, all in Missouri. Raymond S. is Joan\u2019s father. Nothing here rests on a document yet; a Missouri death certificate for 1915 would confirm the date and name his parents, and the 1900 census would confirm the whole sibling list at once, since that census asked a mother how many children she had borne and how many were still living. {532}'});

P('TmarthaJDavis',{n:'Martha J. Davis',rel:'Your 3rd great-grandmother',dates:'c. 1855–1923',line:'dv',lk,
 sp:['TleviDavis'],
 bio:'Levi\u2019s wife, born about 1855 in Missouri and dead on 23 May 1923. Davis is her married name and the tree gives her no other, so her own family is unknown \u2014 which makes her one of the two women on this side, with Jule Sommers, whose maiden names are the open questions. She was a Missourian by birth while her husband was a North Carolinian, which is itself a small clue about where and when the two families met. {532}'});

P('TthomasDavis',{n:'Thomas Davis',rel:'Your 4th great-grandfather',dates:'c. 1820–1898',line:'dv',lk,
 par:['TthomasLDavis','TannHill'],sp:['TannaSpeas'],
 bio:'Born about 1820 in North Carolina and dead on 23 September 1898 at East Bend in Yadkin County, North Carolina \u2014 the one place name in this whole line precise enough to work from. East Bend is in the old Moravian country of the Yadkin valley, which fits the family he married into. {532}'});

P('TannaSpeas',{n:'Anna M. Speas',rel:'Your 4th great-grandmother',dates:'1820–1900',line:'sp',lk,
 par:['TjohnHSpeas','TannaShore'],sp:['TthomasDavis'],
 bio:'Born on 25 April 1820 and dead on 7 March 1900. Speas is a Moravian surname of the Wachovia settlement in the North Carolina piedmont, and so are the names above her \u2014 Shore and Boeckel. That matters more than it looks: the Moravians kept fuller registers than almost any other community in colonial and early America, including memoirs of the dead read aloud at their funerals, and much of it is published and out of copyright. If any part of this Ancestry line can be proved from records, it is this part. {532}'});

P('TthomasLDavis',{n:'Thomas L. Davis',rel:'Your 5th great-grandfather',dates:'1789–1862',line:'dv',lk,
 par:['TwilliamDavisVA','TelizHuff'],sp:['TannHill'],
 bio:'Born on 2 September 1789 and dead on 6 February 1862 in Polk County, Tennessee \u2014 so the family reached east Tennessee for a generation before the line returns to North Carolina in his son. {532}'});
P('TannHill',{n:'Ann Francis Hill',rel:'Your 5th great-grandmother',dates:'1787–1830',line:'hb',lk,
 par:['TrobertHill','TmarthaHalbert'],sp:['TthomasLDavis'],bio:'Born in 1787 and dead in 1830. {532}'});

P('TjohnHSpeas',{n:'John H. Speas',rel:'Your 5th great-grandfather',dates:'?',line:'sp',lk,
 sp:['TannaShore'],
 bio:'Named in the family\u2019s tree as Anna M. Speas\u2019s father, with no dates. The same tree separately carries a John Speas born 3 February 1789 and dead 8 July 1862, and it is not clear whether that is this man under a fuller entry or his father; a man born in 1789 could be the father of a daughter born in 1820, so either reading works on the arithmetic alone. Untangling the two is a job for the Moravian registers. {532}'});
P('TannaShore',{n:'Anna Shore',rel:'Your 5th great-grandmother',dates:'?',line:'sp',lk,
 par:['TjohannesShore','TelizBoeckel'],sp:['TjohnHSpeas'],bio:'Daughter of Johannes Shore and Elizabeth Boeckel, by the family\u2019s tree. {532}'});

P('TwilliamDavisVA',{n:'William Davis',rel:'Your 6th great-grandfather',dates:'1737–1815',line:'dv',lk,
 par:['TisaacDavis','TsarahWinston'],sp:['TelizHuff'],
 bio:'Born in 1737 in Albemarle County, Virginia, and dead on 3 June 1815 in Stokes County, North Carolina \u2014 the generation that made the move south out of Virginia. From here upward the tree enters colonial Virginia, where compiled pedigrees are least reliable and where the county records that would test them were in many cases destroyed. {532}'});
P('TelizHuff',{n:'Elizabeth Huff',rel:'Your 6th great-grandmother',dates:'c. 1750–bef. 1840',line:'dv',lk,
 sp:['TwilliamDavisVA'],bio:'Born about 1750 in Virginia and dead before 1840 in Stokes County, North Carolina. The family\u2019s tree marks her surname with an asterisk, which in that tree seems to flag it as uncertain. {532}'});

P('TrobertHill',{n:'Robert Hill',rel:'Your 6th great-grandfather',dates:'1752–1835',line:'hb',lk,
 par:['TwilliamHill','TsusSmithers'],sp:['TmarthaHalbert'],bio:'Born in 1752, dead in 1835. {532}'});
P('TmarthaHalbert',{n:'Martha Halbert',rel:'Your 6th great-grandmother',dates:'1749–1833',line:'hb',lk,
 par:['TjoelHalbert','TelizJones'],sp:['TrobertHill'],bio:'Born in 1749, dead in 1833. {532}'});

P('TjohannesShore',{n:'Johannes Shore',rel:'Your 6th great-grandfather',dates:'1764–1844',line:'sp',lk,
 sp:['TelizBoeckel'],
 bio:'Born in 1764 and dead in 1844. Johannes rather than John, and a wife named Boeckel: these are German Moravian forms, and they place the family in the Wachovia tract around Salem and Bethania in North Carolina. {532}'});
P('TelizBoeckel',{n:'Elizabeth Boeckel',rel:'Your 6th great-grandmother',dates:'?',line:'sp',lk,
 sp:['TjohannesShore'],bio:'Wife of Johannes Shore. Boeckel is a Moravian surname of the same settlement. {532}'});

P('TisaacDavis',{n:'Isaac Oliver Davis',rel:'Your 7th great-grandfather',dates:'?',line:'dv',lk,
 sp:['TsarahWinston'],bio:'Given in the family\u2019s tree with no dates at all, which is itself a warning: a name with no birth, no death and no place is usually a link someone needed rather than one they found. {532}'});
P('TsarahWinston',{n:'Sarah E. Winston',rel:'Your 7th great-grandmother',dates:'?',line:'hb',lk,
 par:['TwmJWinston','TbarbOverton'],sp:['TisaacDavis'],
 bio:'Given with no dates. The Winstons and Overtons of Hanover County are a real and much-written-about Virginia family \u2014 Patrick Henry\u2019s mother was a Sarah Winston \u2014 and well-documented families of that kind attract spurious attachments, because a compiler who needs a parent reaches for the famous household nearby. This link needs a record before it means anything. {532}'});

P('TwilliamHill',{n:'William Hill',rel:'Your 7th great-grandfather',dates:'1712–1787',line:'hb',lk,
 sp:['TsusSmithers'],bio:'Born in 1712 in Virginia and dead in 1787 in Stokes County, North Carolina. {532}'});
P('TsusSmithers',{n:'Susanna Smithers',rel:'Your 7th great-grandmother',dates:'1715–1763',line:'hb',lk,
 sp:['TwilliamHill'],bio:'Born in 1715 in Caroline County, Virginia, and dead in 1763 in North Carolina. {532}'});
P('TjoelHalbert',{n:'Joel Halbert',rel:'Your 7th great-grandfather',dates:'1712–1762',line:'hb',lk,
 par:['TwmHalbert','TmaryCook'],sp:['TelizJones'],bio:'Born in 1712 in Virginia, dead in 1762. {532}'});
P('TelizJones',{n:'Elizabeth F. Jones',rel:'Your 7th great-grandmother',dates:'b. 1718',line:'hb',lk,
 sp:['TjoelHalbert'],bio:'Born in 1718 in Essex County, Virginia. {532}'});

P('TwmJWinston',{n:'William J. Winston',rel:'Your 8th great-grandfather',dates:'1690–1757',line:'hb',lk,
 sp:['TbarbOverton'],
 bio:'Given as born on 5 February 1690 in New Kent County, Virginia, and dead on 13 October 1757 at Hanover. His wife is given the identical birth date, 5 February 1690, in the same county \u2014 and a husband and wife sharing a birth day, month and year is one of the oldest signatures of a compiled-tree error, where one person\u2019s dates were copied into the other\u2019s record. There is a second problem behind it: New Kent County\u2019s records were almost wholly destroyed, and much of Hanover\u2019s with them, so it is worth asking where a precise 1690 birth date for either of them could have come from. {532}'});
P('TbarbOverton',{n:'Barbara Overton',rel:'Your 8th great-grandmother',dates:'1690–1766',line:'hb',lk,
 sp:['TwmJWinston'],
 bio:'Given as born on 5 February 1690 in New Kent County \u2014 the same day as her husband, which is the problem set out under his name \u2014 and dead on 30 October 1766 in St Martin\u2019s Parish, Hanover County. {532}'});

P('TwmHalbert',{n:'William Halbert',rel:'Your 8th great-grandfather',dates:'1681–1733',line:'hb',lk,
 par:['TwmHulbert'],sp:['TmaryCook'],
 bio:'Given as born in 1681 in Wales and dead in 1733. His father in this tree is a William Hulbert of Corsham in Wiltshire \u2014 England, not Wales, and Hulbert, not Halbert. A surname that changes shape and a homeland that changes country in the space of one generation are exactly what it looks like when two unrelated families have been joined on a loose match of names. {532}'});
P('TmaryCook',{n:'Mary Cook',rel:'Your 8th great-grandmother',dates:'1690–1737',line:'hb',lk,
 sp:['TwmHalbert'],bio:'Given as born in 1690 at Christchurch in Middlesex County, Virginia, and dead on 9 April 1737 in Essex County. {532}'});

P('TwmHulbert',{n:'William T. Hulbert',rel:'Your 9th great-grandfather',dates:'1635–1718',line:'hb',lk,
 bio:'The top of this line as the family\u2019s tree has it: born in 1635 at Corsham in Wiltshire and dead on 18 October 1718 in St Anne\u2019s Parish, Albemarle County, in the Virginia colony. Two things are wrong with the shape of it before any record is consulted. St Anne\u2019s Parish in Albemarle County was not created until the 1740s, a quarter of a century after he is said to have died in it, so the place as written cannot be right for 1718. And his son in this tree is a Halbert born in Wales. He is recorded here because the family has him, and he should not be relied on. {532}'});

/* ---------- events ---------- */
const E=[
[1950.313,'24 Apr 1950','Joan Davis is written down at Columbia, Missouri',
 'The sheet is now readable in full. George A. Rush began it on 24 April 1950 and Marvie T. Wright checked it four days later. At 402 Conley Avenue, a block from the University of Missouri, the head of house is Syblia B. Condras, a widow of 51, with her son Harold W., 27, an assistant business manager at the State University. The other eleven people in the house are all young women lodging there, and on line 13 is \u201cDavis, Joan, J.\u201d \u2014 white, female, 22, never married, born in Missouri, not working and not looking for work, which in a university town in April means a student. Her birthplace is in the enumerator\u2019s own hand: Mo. She falls on line 13, and the sample lines on this sheet are 4, 9, 14, 19, 24 and 29 \u2014 so she missed by one the extra questions that would have given her parents\u2019 birthplaces.',
 ['joan'],null,['531'],null],
[1894.5,'c. 1894','Raymond S. Davis is born in Missouri',
 'The fifth of Levi and Martha Davis\u2019s six children, by the family\u2019s tree. His birth in Missouri, and his death in Washington County in the same state, are what move this family off the Michigan trail for good.',
 ['TraymondDavis'],null,['532'],null],
[1896.5,'c. 1896','Jule Sommers is born in Kansas',
 'Her surname had been missing for a year, and her daughter\u2019s middle name was the only sign of her. Kansas is a new state for this family and the place to look for her parents.',
 ['TjuleDavis'],null,['532'],null],
[1915.59,'5 Aug 1915','Levi J. Davis dies in Missouri',
 'Born in North Carolina in 1845 and dead in Missouri seventy years later. A Missouri death certificate for 1915 would name his parents and test the North Carolina descent above him in one stroke.',
 ['TleviDavis'],null,['532','533'],null],
[1898.72,'23 Sep 1898','Thomas Davis dies at East Bend, North Carolina',
 'In Yadkin County, in the old Moravian country of the Yadkin valley \u2014 the most precise place name this line offers, and the one to search from.',
 ['TthomasDavis'],null,['532'],null],
];
E.forEach(e=>EV.push(e));

/* ---------- Joan and Laurence rewritten ---------- */
PEOPLE.joan.n='Joan Jule Davis';
PEOPLE.joan.dates='c. 1927–c. 2001';
PEOPLE.joan.bio='Laurence Stern\u2019s wife, and for a year the one real gap in this tree. She is now found twice over. The 1950 census put her where nobody had been looking: not St. Louis but Columbia, Missouri, where on 24 April 1950 the enumerator wrote \u201cDavis, Joan, J.\u201d at 402 Conley Avenue, a lodging house full of young women a block from the University of Missouri. She was 22, never married, born in Missouri in his own hand, and neither working nor looking for work \u2014 a student, in a university town. Laurence Stern was at the University of Missouri in those same years, which answers the question of how a Washington newspaperman met a woman from the middle of the country: they met at college. They married in Washington fourteen months later, and the Evening Star printed the licence among the day\u2019s list \u2014 \u201cLawrence Stern, 22. 1323 E st. s.e., and Joan Davis. 23. St. Louis\u201d \u2014 the address being his parents\u2019 house. Then, in December 2026, the family produced an Ancestry tree, and her parents came with it: Raymond S. Davis, born about 1894 in Missouri and dead in Washington County in that state, and Jule Sommers, born about 1896 in Kansas. Two things fall into place at once. Her middle name was her mother\u2019s given name, not a vanished maiden surname \u2014 a conclusion a sweep of two states\u2019 records had already reached the hard way. And Sommers, the name she died under, was her mother\u2019s maiden name, not a second husband\u2019s, which this session had wrongly assumed and which explains why no remarriage could ever be found for her. The Michigan story can now be set down: a relative\u2019s tree had placed her birth at Battle Creek in 1929, and a Raymond Davis really was raising a family there \u2014 but his wife was Muriel Morey, and the whole Davis family in the Ancestry tree is a Missouri family, as the 1950 enumerator and the Social Security index had both said all along. She and Laurence divorced, and she died as Ann Sommers about 2001, the family placing it at La Jolla in California. One further thing is known about her life and it is the kind that turns a name into a person: in 1959 and 1960 a reporter signing herself Joan Stern wrote nineteen front-page stories for the Montgomery County Sentinel, the weekly in Rockville, Maryland, on annexations, zoning fights and school budgets. Nothing in the paper identifies her further, so it is a strong circumstantial fit rather than a proved one \u2014 but it means she was not only married to the trade but in it. {531,532,535,536}';

PEOPLE.laurence.bio=String(PEOPLE.laurence.bio).replace(
 'Either way, how a Washington newspaperman met a woman from St. Louis is still unexplained.',
 'Either way, the Missouri years are what explain the marriage: Joan Davis was enumerated in April 1950 as a lodger a block from the University of Missouri campus, and they married fourteen months later. {531}');

/* ---------- proof rows ---------- */
const PR=[
['joan','TraymondDavis','likely','Her parents, from the family\u2019s own tree',
 'Raymond S. Davis and Jule Sommers are named as Joan\u2019s parents in an Ancestry tree compiled by the family and supplied in December 2026. It is a compiled tree and cites nothing, so this is family knowledge rather than proof. It is marked likely rather than confirmed for that reason, but two independent things support it: the mother\u2019s given name is Jule, which matches Joan\u2019s own middle name and the middle initial J. the 1950 enumerator wrote; and the mother\u2019s maiden name is Sommers, which is the name Joan died under. A Missouri birth or death certificate naming her parents would settle it.',['532','531','535']],
['TjuleDavis','TjuleDavis','likely','Sommers was her mother\u2019s name, not a husband\u2019s',
 'This tree recorded for a year that Joan \u201cremarried and died as Ann Sommers\u201d. That was an inference and it now looks wrong. Sommers is her mother\u2019s maiden name, so the likelier reading is that Joan took her mother\u2019s name after the divorce rather than a new husband\u2019s \u2014 which also accounts for the complete absence of any second marriage record. It is not proved: a woman can marry a man who happens to bear her mother\u2019s surname. But between a remarriage that left no trace and landed on exactly that name, and a woman resuming a family name, the second is much the easier to believe.',['532']],
['joan','joan','no','The Battle Creek, Michigan birth is now against the weight of the evidence',
 'A relative\u2019s WikiTree profile placed Joan\u2019s birth at Battle Creek in Calhoun County, Michigan, in 1929, and a search of Michigan\u2019s death records did find a Raymond Davis raising a family there \u2014 but his wife was Muriel Morey and two of their infants died in the city in 1939 and 1943. Set against that: the 1950 enumerator wrote Missouri for her birthplace in his own hand, the Social Security applications index gives Missouri for the Ann Jule Davis who matches her in every other respect, and the family\u2019s Ancestry tree now makes her father a Missourian born about 1894 who died in Washington County, Missouri, with no Michigan in the family at all. Three independent sources say Missouri. The Michigan reading is recorded here because it was held in good faith by the family, but it should not be relied on.',['531','532','534','535']],
['TwmHalbert','TwmHulbert','no','Hulbert of Wiltshire and Halbert of Wales are probably two families',
 'The family\u2019s tree runs a William Hulbert, born 1635 at Corsham in Wiltshire, straight into a William Halbert born 1681 in Wales. The surname changes shape and the homeland changes country across a single generation, which is the usual look of two unrelated families joined on a loose name match. There is a second fault in the elder man\u2019s entry: he is said to have died in 1718 in St Anne\u2019s Parish, Albemarle County, Virginia, but that parish and that county were not created until the 1740s. The people are recorded in this tree because the family has them; the link between them is not to be relied on.',['532']],
['TwmJWinston','TbarbOverton','no','Husband and wife are given the same birth date',
 'William J. Winston and Barbara Overton are both given as born on 5 February 1690 in New Kent County, Virginia. An identical day, month and year for a married couple is one of the standard signatures of a compiled-tree error, in which one person\u2019s dates have been copied into the other\u2019s record. The deeper difficulty is that New Kent County\u2019s records were almost entirely destroyed and much of Hanover\u2019s with them, so there is no obvious source from which a precise 1690 date for either of them could come. The Winstons and Overtons of Hanover are a real and well-documented family, which is exactly why unrelated lines get attached to them.',['532']],
];
PR.forEach(x=>PROOF.push(x));

/* ---------- leads ---------- */
[['Find the Sommers family of Kansas',
  'Jule Sommers was born in Kansas about 1896. A Kansas state or federal census would name her parents and open a line that is at present one person deep. This is now the single highest-value lookup on the Davis side.',''],
 ['Missouri death certificate for Levi J. Davis, 1915',
  'He died in Missouri on 5 August 1915, inside the free, image-served Missouri death certificate collection for 1910 to 1975. The certificate would name his parents and so test the whole North Carolina descent above him at a stroke.',''],
 ['The Moravian records of the Yadkin valley',
  'Speas, Shore and Boeckel are Moravian surnames of the Wachovia settlement. The Records of the Moravians in North Carolina run to eleven volumes, are largely out of copyright, and include memoirs read at funerals. If any part of the Ancestry line above Anna M. Speas can be proved, it is this part.',''],
 ['The 1900 census for Levi and Martha Davis in Missouri',
  'The 1900 census asked each mother how many children she had borne and how many were still living, and gave month and year of birth for everyone. One sheet would confirm or break the six-child sibling list, Martha\u2019s birth year, and Raymond\u2019s age all together.','']
].forEach(x=>NEXT.push(x));

/* ---------- validate ---------- */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
console.log('BAD',bad.length);bad.slice(0,20).forEach(x=>console.log('  ',x));
if(bad.length)process.exit(1);

/* ---------- write ---------- */
const S=o=>JSON.stringify(o);
let js='';
js+='const NOTES='+S(NOTES)+';\n';
js+='const OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\n';
js+='const EV='+S(EV)+';\n';
js+='const VOY='+S(VOY)+';\n';
js+='const REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\n';
js+='const CONF='+S(CONF)+';\n';
js+='const NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\n';
js+='const ORIG='+S(ORIG)+';\n';
js+='const DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);

/* ---------- register the new lines in shared.js ---------- */
let sh=fs.readFileSync('shared.js','utf8');
Object.entries(LINES).forEach(([k,[name,a,b,c]])=>{
  if(!sh.includes(k+':[\''+a)){
    sh=sh.replace('const LC={','const LC={'+k+':[\''+a+'\',\''+b+'\',\''+c+'\'],');
    sh=sh.replace('const LN={','const LN={'+k+':\''+name+'\',');
  }});
fs.writeFileSync('shared.js',sh);
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'proof',PROOF.length,'leads',NEXT.length);
console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB; shared.js lines registered');
