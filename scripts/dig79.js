const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const PROB='<i>The Probate Records of Essex County, Massachusetts</i>, vol. I. <a href="https://archive.org/details/probaterecordsof01dowg">archive.org</a>';
const QC3='<i>Records and Files of the Quarterly Courts of Essex County</i>, vol. III. <a href="https://archive.org/details/recordsfilesofqu03esse">archive.org</a>';
const PERL='Sidney Perley, <i>The History of Salem, Massachusetts</i>, vol. I. <a href="https://archive.org/details/historyofsalemma01perl">archive.org</a>';

/* ---------- ROBERT MOULTON THE ELDER: his will ---------- */
const nMoWill=note('The will of Robert Moulton the shipwright, made at Salem on 20 February 1654-5 and proved on 26 June 1655: '+
 '\u201cI Robert Moulton Senior being by Gods hand one my sicke bed of pfect memory Doe ordaine &amp; Appoint <b>my sonne Robert Moulton, whole Executor</b> of this my Last will &amp; Testament. '+
 'I Giue my Daughter Dorothy Edwards twenty marke, Allsoe Two pillow bers marked with R D M. Item My farme I Leaue with my sonne, <b>till my Grandsonne Robert Moulton be twenty one yeares old</b> &amp; then he to Enjoy the one halfe with the Apple trees, '+
 '&amp; After his father &amp; mothers death to Enjoy the farme wholly\u2026\u201d (the scan renders every capital R in this volume as K or E). '+
 'His inventory came to \u00a3106 5s, with the tools of his trade still in it \u2014 \u201ca whipsaw, 8s.; 4 axes, 12s.; 2 adses, 5s.; halfe a dozen augurs, 6s.\u201d \u2014 and, unusually for the time, \u201cseven Books, 16s.; other small books, 14s.\u201d besides the bible. '+PROB);

const nAntin=note('Perley, on the disarming of the Antinomians at Salem: \u201cThere were seven of her followers in Salem who were disarmed for their faith in her doctrines. '+
 'These were Mr. Scruggs, Mr. Alfoot, Mr. Commins, <b>Robert Moulton</b> and Goodman King; and they were ordered to deliver their arms to Lieutenant Damfort.\u201d '+
 'The same book has him a freeman in 1631, Salem\u2019s deputy to the General Court in May 1634, May 1635 and April 1637, one of the twelve chosen in 1637 \u201cfor manadging the affairs of the Towne\u201d, '+
 'foreman of the Salem jury that December, and the grantee of a hundred acres in what is now Peabody. '+PERL);

/* ---------- ROBERT MOULTON THE YOUNGER ---------- */
const nMo2Will=note('His own will, made on 5 September 1665 and proved at the Salem court that November: he makes his wife \u201cmy whole execut\u02b3x\u201d and goes through the children \u2014 '+
 '\u201cI giue and bequeath to my son Robert fiue pounds at my decease and to my daugh\u02b3 Abigaile fiue pound sterlinge also my son Samuell to inioy all my lands within Readinge bounds buttinge on Ipswich riuer by estimation sixscore akers more or less; '+
 'also I giue to my daught\u02b3 Hannah twentie pownds in neate Cattle to be pd at her day of marriage also I giue vnto my two yonger sons John and Joseph my now dwellinge house\u2026 after the decease of my wife they payinge as a legasie to my two yong\u02b3 daught\u02b3\u02b3 Meriam and Mary to each of them twentie pounds\u2026\u201d '+
 'He signs himself <b>Robert Moulton senior</b> \u2014 his own father being dead and his son Robert now the junior, which is a real trap in the Essex records of these years. '+
 'The inventory taken a month later runs to \u00a3294 10s and is all farm: six cows, four oxen, horse, mare and colt, thirteen swine, \u201cye farme and housing, 120li.\u201d A shipwright\u2019s son, but a farmer himself. '+QC3);

const nSamErr=note('A demonstrable error in Savage, worth recording because it is still copied. He has Robert Moulton\u2019s son \u201cSamuel, d. in aut. of 1665\u201d \u2014 confusing the son with the father, who did die that autumn. '+
 'The court records put Samuel\u2019s death three years later: administration on \u201cthe estate of Samuell Moulton, deceased, <b>that was left him by will of his father, Robt. Moulton</b>\u201d was granted in June 1668, '+
 'and that November the administrators brought in an inventory and the court \u201cordered them to sell the land, 120 acres\u201d \u2014 which is exactly the Reading land the 1665 will had given him. '+
 '<i>Quarterly Courts of Essex County</i>, vol. IV. <a href="https://archive.org/details/recordsfilesofqu04esse">archive.org</a>');

set('robertMo2','lk',0);
set('robertMo2','bio','Son of the shipwright, and the one who turned the family into farmers. His father\u2019s will of 1655 made him sole executor and left him the farm, to be shared with his own son Robert when that boy turned twenty-one{'+nMoWill+'}. '+
 'He was received into Salem\u2019s first church in 1640 and had a house lot in the town that year{'+nAntin+'}. '+
 'He made his own will on 5 September 1665 and was dead by November, leaving his wife Abigail executrix and portioning out eight children \u2014 Robert, Abigail, Samuel, Hannah, John, Joseph, Miriam and Mary{'+nMo2Will+'}. '+
 'The inventory shows what he had become: six cows, four oxen, thirteen swine, a horse, mare and colt, and \u201cye farme and housing\u201d at a hundred and twenty pounds \u2014 \u00a3294 10s in all, with no shipwright\u2019s tools in it{'+nMo2Will+'}. '+
 'He signed that will \u201cRobert Moulton senior\u201d, his father being gone and his own son now the junior.\n\n'+
 'Neighbours trusted him with their affairs. Thomas Flint asked \u201cmy Two freinds Mr William Browne Senio\u02b3 &amp; <b>Goodman Moulton</b>\u201d to be overseers of his will in 1663, and Moulton proved it and appraised the estate \u2014 '+
 'three years before Flint\u2019s son married Moulton\u2019s daughter Hannah{'+nMo2Will+'}. '+
 'His wife\u2019s surname is given as Goode by Perley alone, and by nobody else; Savage gives him no wife at all, so it is not established{'+nAntin+'}.');

set('robertMo1','bio',String(PEOPLE.robertMo1.bio||'').trim()+' His will, made on his sick bed in February 1654-5 and proved that June, appointed \u201cmy sonne Robert Moulton, whole Executor\u201d and left the farm to him '+
 'until \u201cmy Grandsonne Robert Moulton be twenty one yeares old\u201d \u2014 three generations named in a single sentence{'+nMoWill+'}. '+
 'Among the goods appraised were \u201cseven Books, 16s.; other small books, 14s.\u201d, which was a library for a Salem tradesman{'+nMoWill+'}. '+
 'He was also one of the seven in Salem disarmed in 1637 for following Anne Hutchinson, ordered \u201cto deliver their arms to Lieutenant Damfort\u201d{'+nAntin+'} \u2014 '+
 'the same year he sat as the town\u2019s deputy to the General Court and as foreman of its jury.');

/* ---------- ROBERT MOULTON THE THIRD ---------- */
const nMo3=note('Salem\u2019s own registers: baptism, \u201cRob[er]t, s. Rob[er]t, bp. 23 : 4 m : 1644\u201d \u2014 the fourth month being June, Old Style; marriage, \u201cRobert, and <b>Mary Cooke, July 17, 1672</b>\u201d; '+
 'and four children to \u201cRobert and Mary (Cooke)\u201d \u2014 Mary on 2 June 1673, Robert on 3 September 1675, Ebenezer on 28 April 1678 and Abigail in February 1681-2. '+
 'Perley calls him a husbandman and says he \u201cdied in 1730; she was his widow in 1732\u201d. The Salem land records have him bounding Samuel Gardner\u2019s nine acres in 1680 and doing his day of statute labour on the highway. '+PERL);

const nHampton=note('A guess of Savage\u2019s that should not be followed: of this Robert he writes \u201cm. 1672, Mary Cook, had Mary; Robert, 1675; Ebenezer, 1678; and Abigail, 1682; <b>may have liv. at Hampton 1678</b>, was prob. s. of the preced.\u201d '+
 'He cannot have been at Hampton in 1678: his children were born at Salem in 1678 and 1681-2, and he is a named abutter in a Salem land layout of 1680.');

set('robertMo3','dates','1644\u20131730');
set('robertMo3','lk',0);
set('robertMo3','bio','Baptised at Salem on 23 June 1644 \u2014 the grandson whose twenty-first birthday his grandfather\u2019s will of 1655 had used to time the division of the farm{'+nMoWill+','+nMo3+'}. '+
 'He was a husbandman, married Mary Cooke at Salem on 17 July 1672, and had four children entered in the town register between 1673 and 1682{'+nMo3+'}. '+
 'He appears in the Salem land records in 1680 as a bound of Samuel Gardner\u2019s land, next to Zachariah Marsh \u2014 who later married his daughter Abigail \u2014 and once, more humbly, doing his day of statute labour on the highway{'+nMo3+'}. '+
 'Perley puts his death in 1730, with his widow still living in 1732; this tree had said about 1731, and 1730 is the better figure, though no death entry for him survives in the printed Salem registers{'+nMo3+'}. '+
 'Savage guessed he \u201cmay have liv. at Hampton 1678\u201d, which his own children\u2019s Salem births and the 1680 land bound rule out{'+nHampton+'}.');

set('maryCk','bio','Married Robert Moulton at Salem on 17 July 1672, the register entering her as Mary Cooke{'+nMo3+'}. '+
 'She was his widow in 1732{'+nMo3+'}.\n\n'+
 'She is given here as a daughter of Henry Cook of Salem, and the fit is good \u2014 Henry\u2019s probate of 1662 lists a daughter Mary aged twelve, which would make her about twenty-three at this marriage, in the right town and the right year. '+
 'But no document found names her father. Perley writes only \u201cmarried Mary Cook\u201d. The link is likely and no more. '+
 'What would settle it is a probate receipt or deed from the 1662 order, which gave each of Henry\u2019s younger children twelve pounds \u201cat age or time of marriage\u201d \u2014 a receipt signed by a husband would name him.');

/* ---------- HENRY COOK ---------- */
const nCook=note('The probate file of Henry Cook of Salem, who died in January 1661-2 intestate. Administration was granted on 24 June 1662 \u201cto Judeth, his wife, and Isaack, his eldest son\u201d, '+
 'and the record lists the family with their ages: \u201cHenery Cooke\u2019s children were Isacke, aged twenty-two years, Samuel, twenty, John, fourteen, Henery, eight, Judith, eighteen, Rachel, sixteen, <b>Mary and Martha, twelve</b>, and Hanna, four years.\u201d '+
 'His estate came to \u00a3255 against debts of \u00a392, and the inventory runs through eight parcels of land, an orchard, and \u201c2 muskets, a rapier, a sword &amp; bandeliers\u201d. '+PROB);

const nCookDeath=note('Two neighbours certified on 10 January 1661 that they had been \u201cwth Henery Cooke about 3 or 4 houers before his decease perceiuinge he was in perfect memory\u201d and had spoken to him '+
 '\u201cabout the settinge of his house in order, for the peace of his famely after his dicease: and that if he had done it when he had had more strenght, It would haue ben more comfortable for himselfe, his answer was, that he had some reason for it '+
 'and that he would leaue al to his wiues disposinge, then after some tyme of respite he sayd that his wil was that his son Isacke should haue his Dwellinge house with the land thereunto belonginge, then beinge demanded when, he sayd after the decease of his wife, '+
 '&amp; then he sayd that his daughter Judith should haue the Cowpen land and <b>more he would haue spoken concerninge the rest of his children but was not able</b>.\u201d '+PROB);

const nCookCourt=note('He is one of the most frequently sued men in the Salem files. A sample: fined in November 1648 \u201cfor abusing the watch, calling them proud saucy boys, proud mallapart boys, and rascally and jackanapes boys\u201d, '+
 'and George Ropes fined with him for taking his side; sued over fourteen goats in 1647 and suing for defamation in the same session; ordered in 1649 to pay Mary Oliver four shillings for a pick axe he could not prove he had returned; '+
 'fined in 1652 for striking Henry Keny; sued for calling Philip Crumwell \u201ca base fellow\u201d; and in 1656 presented with his son Isaac \u201cfor beating and kicking Sam Abourn and Moses Aborne\u2026 on the Lord\u2019s day\u201d \u2014 and discharged. '+
 '<i>Records and Files of the Quarterly Courts of Essex County</i>, vols. I\u2013II. <a href="https://archive.org/details/recordsfilesofqu01mass">archive.org</a>');

set('ThenryCook','dates','d. 1661');
set('ThenryCook','lk',0);
set('ThenryCook','bio','At Salem by 1638, where Perley\u2019s map of the house lots puts him at number 68. He died in January 1661-2 without making a will, leaving \u00a3255 of land \u2014 a dwelling house, a cow-pen lot, nine acres at the great cove, '+
 'a bought farm of twenty-one acres, a forty-acre lot near Mr Downing\u2019s, two parcels of meadow and an acre in the town \u2014 and nine children, the eldest twenty-two and the youngest four{'+nCook+'}.\n\n'+
 'What survives of his last hours is unusually direct. Two neighbours deposed that they came to him three or four hours before he died and urged him to set his house in order, '+
 'telling him it would have been more comfortable had he done it while he had strength; he answered that he had his reasons and would leave everything to his wife\u2019s disposing. '+
 'Pressed, he said his son Isaac should have the dwelling house after his wife\u2019s death, and his daughter Judith the cow-pen land, and then \u2014 the deposition ends \u2014 \u201cmore he would haue spoken concerninge the rest of his children but was not able\u201d{'+nCookDeath+'}.\n\n'+
 'He had been a combative neighbour. The Salem files have him fined for abusing the night watch as \u201cproud saucy boys\u2026 and jackanapes boys\u201d, fined for striking Henry Keny, '+
 'suing and being sued for defamation, and once ordered to pay Mary Oliver four shillings for a pick axe he could not prove he had brought back{'+nCookCourt+'}. '+
 'His own parents are not named anywhere found; he simply appears at Salem in 1638.');

/* ---------- NICHOLAS GROVES ---------- */
const nGrove=note('The reason this family is hard to find: the Beverly clerks entered them under <b>La Grove, La Groves, Lagro and Lagroe</b> as often as Groves, and the printed vital records follow the manuscript. '+
 'The children, all to Nicholas and Hannah: \u201cLa GROVES (see also Groves), Nickolas, s. Nickolas and Hanah, bp. Apr. 19, 1674\u201d; \u201cLa GROVE (see also Groves), <b>Hanah, d. Nickolas and Hannah, bp. 10 : 7 m : 1676</b>\u201d; '+
 '\u201cPeter, s. Nickolas and Hanah, bp. Sept. 14, 1679\u201d; \u201cLAGRO (see also Groves), John [Groves, c. r. i.], s. Nicholas and Hannah, Sept. 24, 1681\u201d; \u201cLAGROE\u2026 Freeborn [Groves, c. r. i.], s. Nicholas and Hannah, Feb. 11, 1683\u201d; '+
 'and a daughter Susanna born 8 May 1672. The town\u2019s own book has two of them in the original spelling \u2014 \u201cSufanna the Daughter of Nicholas Groue was borne the 8th of may 1672\u201d and \u201cJohn Lagro the fonn of Nicholas and Hannah Lagro\u201d. '+
 '<i>Vital Records of Beverly</i>, vol. I, and <i>Early Records of the Town of Beverly</i>. <a href="https://archive.org/details/vitalrecordsofbe01beve">archive.org</a>');

const nGroveNeg=note('What is <b>not</b> there. The Beverly registers were read right through for this family, under every spelling. '+
 'There is no marriage record for Nicholas and Hannah and no death record for either; the earliest Groves death in the town is \u201cHannah, w. Peter, Nov. 20, 1707\u201d. '+
 'He does not appear in the Essex quarterly court records for 1636\u201368, nor in the printed Essex probate. Savage has no entry for him at all \u2014 his only Groves is a John of Kittery. '+
 'So he can be given no dates, no trade, no land, no office and no military service: he exists in the record as a father and nothing else.');

const nBevMarr=note('The marriage, in the Beverly town book in the clerk\u2019s own spelling: \u201c<b>Robert Moulton of falem village and Hanah Groue of this Towne Ware Marriad by ye Revernd Mr John Hale</b> minifter of the Gofpele in this place '+
 'on ye Twelfth day of Aprill in ye year of our Lord God 1698\u201d. The printed Beverly records give it as \u201cGROVE, Hanah, and Robert Moulton of Salem [Salem Village. int.], Apr. 12, 1698\u201d, '+
 'and the Salem register carries both the intention of 11 April and the marriage \u201cat Beverly\u201d the day after. '+
 '<a href="https://archive.org/details/earlyrecordsofto00beve">archive.org</a>');

set('TnichGroves','lk',0);
set('TnichGroves','bio','Of Beverly in Essex County, where six of his children were entered in the register between 1672 and 1683 \u2014 Susanna, Nicholas, Hannah, Peter, John and Freeborn, all to Nicholas and Hannah{'+nGrove+'}. '+
 'The family is hard to trace because the Beverly clerks wrote the name as often La Grove, La Groves, Lagro or Lagroe as Groves, and the printed records keep every spelling{'+nGrove+'}.\n\n'+
 'Beyond that he cannot be reached. There is no marriage record for him and Hannah, no death record for either, nothing in the Essex court files or the printed probate, and no entry in Savage at all{'+nGroveNeg+'}. '+
 'He survives in the record purely as a father, which for a man of his generation in a well-recorded county is unusual enough to be worth saying.');

set('hannahGr','bio','Baptised at Beverly on 10 September 1676, a daughter of Nicholas and Hannah \u2014 the register entering the family that year as La Grove{'+nGrove+'}. '+
 'She married Robert Moulton on 12 April 1698, the Beverly clerk recording that \u201cRobert Moulton of falem village and Hanah Groue of this Towne Ware Marriad by ye Revernd Mr John Hale minifter of the Gofpele in this place\u201d{'+nBevMarr+'}; '+
 'Salem entered the intention the day before and the marriage \u201cat Beverly\u201d the day after{'+nBevMarr+'}. '+
 'The couple carried this line out of Essex County \u2014 to Windham in Connecticut about 1705, and to Brimfield about 1725.\n\n'+
 'She is the only Hannah Groves of Beverly of her generation in the register, and her age fits a 1698 marriage exactly, so Nicholas is almost certainly her father; but no document found says so in words, and the link is set down as likely{'+nGroveNeg+'}.');

/* ---------- EDMUND BRIDGES SR ---------- */
const nBridge=note('Lewis and Newhall, <i>History of Lynn</i>, under the settlers of 1635. Lewis\u2019s original text made him a shoemaker; Newhall\u2019s bracketed correction, printed under it, gives the reason for changing it: '+
 '\u201c<b>He appears to have been a blacksmith, not a shoemaker</b>, unless the shoemakers of those days were expected to shoe horses as well as men. Possibly, however, he may have filled a double calling. '+
 'In May, 1647, the Court ordered that \u2018Edm\u00b0 Bridges <b>for his neglect in shooing M\u02b3 Symonds horse</b>, (when he was to come to Co\u02b3te,) should be required by warrant from this Co\u02b3te to answere this complaint, &amp; his neglect to furth\u02b3 publike service\u2026\u2019 '+
 'Mr. Bridges came over at the age of 23, in the James, from London. He had three wives. The first was named Alice\u2026\u201d '+
 'Lewis\u2019s superseded reading survives elsewhere in the same book \u2014 \u201cThe first shoemakers known at Lynn, were Philip Kertland and Edmund Bridges\u201d \u2014 which is why the shoemaker story still circulates. '+
 '<a href="https://archive.org/details/historyoflynness00inlewi">archive.org</a>');

const nBridgeAge=note('His age from his own mouth: \u201cEdmond Bridges, aged about forty-six years, deposed\u2026 Sworn in Ipswich court, Sept. 28, 1658\u201d, which puts his birth about 1612 and agrees with his coming over at twenty-three in 1635. '+
 'The Essex files follow him up-county afterwards \u2014 \u201cEdmund Bridges of Rowley\u201d in 1648, deputy constable of Topsfield in 1664, grand juror at Salem in 1660, '+
 'and in 1661 \u201creleased from training, except twice a [year]\u201d. A 1664 summons distinguishes \u201cEdmond Bridges, sr., John Bridges and Edmond Bridges, jr.\u201d, which is the identification trap in this family. '+
 '<a href="https://archive.org/details/recordsfilesofqu02esse">archive.org</a>');

const nFaith=note('From the Ipswich court of September 1660: \u201cDaniell Blake fined 5li. for making love to the daughter of Edmond Bridges, without consent of her parents\u2026 '+
 'The examination of Daniel Black and <b>Faith Bridges</b>, concerning his notorious evil carriage: First, said Black confessed that contrary to the mind of her father, he stayed with her in her father\u2019s house late upon the last day of June, 1660, '+
 'when the family were in bed, it being about ten o\u2019clock\u2026 Second, that having taken William Danford from his master Pritchett\u2019s work, to go with him to Rowly, they carried a bottle of wine to the house of Edmund Deere in Ipswich; '+
 'and being there, he employed the said William as his messenger and instrument <b>to draw the said young wench to him</b> at Deere\u2019s house, from her father\u2019s house, her father and mother being absent from home\u2026\u201d '+
 'and at the end, \u201c<b>Edmund Bridges bound for his daughter\u2019s appearance.</b>\u201d');

set('edmundBr1','dates','c. 1612\u20131686');
set('edmundBr1','lk',0);
set('edmundBr1','bio','Came over in the <i>James</i> from London in July 1635, aged twenty-three, and settled at Lynn, where he had a grant of ten acres; he deposed in 1658 as \u201caged about forty-six years\u201d, which fits exactly{'+nBridge+','+nBridgeAge+'}. '+
 'He was a blacksmith \u2014 though that needs a word of explanation, because the standard history of Lynn says both things. '+
 'Lewis called him the town\u2019s second shoemaker; Newhall corrected it in brackets under the same entry, on the strength of a General Court order of May 1647 against \u201cEdm\u00b0 Bridges for his neglect in shooing M\u02b3 Symonds horse\u201d, '+
 'adding drily that a shoemaker would hardly be expected \u201cto shoe horses as well as men\u201d{'+nBridge+'}. The older reading is still in print in the same volume, which is why it keeps circulating.\n\n'+
 'He moved up the county, appearing as of Rowley in 1648 and of Topsfield from the 1660s, where he was deputy constable; he served on the Salem grand jury in 1660 and was excused from training in 1661{'+nBridgeAge+'}. '+
 'In September 1660 he had his daughter Faith before the Ipswich court with Daniel Blake, who was fined five pounds \u201cfor making love to the daughter of Edmond Bridges, without consent of her parents\u201d \u2014 '+
 'the examination describes Blake sending another man as his \u201cmessenger and instrument to draw the said young wench to him\u201d while her parents were from home, and ends with her father bound for her appearance{'+nFaith+'}. '+
 'His own parents are not named in anything found.');

/* ---------- DANIEL TENNEY THE TWIN ---------- */
const nTen=note('M. J. Tenney, <i>The Tenney Family, or, The Descendants of Thomas Tenney of Rowley, Massachusetts, 1638\u20131904</i>, entry 48: '+
 '\u201cDaniel Tenney, born in Rowley, Mass., <b>2 March, 1689-90</b>, son of Daniel and Elizabeth (Stickney); married <b>Priscilla Wood</b> at Newbury, Mass., 28 November, 1711\u2026 '+
 'Residence, Bradford, where they \u2018were admitted to full communion\u2019 of the First Church, 1 November, 1713\u2026 He married, 2 January, 1721-22, his second wife, Elizabeth Bailey of Newbury\u2026 '+
 '<b>He removed to Rowley</b>, and for \u00a336 purchased of Solomon Nelson of Rowley nine acres of land on the west side of Long Hill in Rowley, 12 December, 1724. (Essex Deeds, 44 : 247.) '+
 'In 1735 he received on the right of his father, from the <b>Narragansett land grant, lot No. 7</b>\u2026 Mr. Tenney died 21 March, 1756. His will was dated 22 April, 1752, and proved 12 April, 1756, viz.: '+
 '\u2018<b>Daniel Tenney, yeoman, being ill and weak of Body</b>\u2019\u2026\u201d '+
 'Under his father, entry 7, the twins: \u201c48 Daniel, twin, b. 2 Mch., 1689-90; bapt. 29 Apr., 1694. / 49 <b>Sarah, twin</b>, b. 2 Mch., 1689-90; bapt. 29 Apr., 1694.\u201d '+
 '<a href="https://archive.org/details/tenneyfamilyor1904intenn">archive.org</a>');

const nTenName=note('A trap in this family, from the same page. An elder brother is entered \u201c46 Daniel, b. 8 June, 1684; d. 2 Dec., 1689\u201d \u2014 and the name was given again to the twin born three months later, in March 1689-90. '+
 'There is also an elder Sarah, born 28 November 1687, besides the twin Sarah. Anyone searching for a Daniel Tenney born 1684 is looking at a child who died at five.');

set('danielT1','dates','1690\u20131756');
set('danielT1','lk',0);
set('danielT1','bio','Born at Rowley on 2 March 1689-90, one of twins \u2014 his sister Sarah was born the same day{'+nTen+'}. '+
 'The two of them were not baptised until 29 April 1694, which was the month their mother died, so the christening reads like a dying household putting its affairs in order{'+nTen+'}. '+
 'He married Priscilla Wood at Newbury on 28 November 1711 and they were admitted to full communion at the first church in Bradford two years later; after her death he married Elizabeth Bailey of Newbury in January 1721-2{'+nTen+'}. '+
 'He moved back to Rowley and in December 1724 paid Solomon Nelson thirty-six pounds for nine acres on the west side of Long Hill{'+nTen+'}. '+
 'In 1735 he drew lot number seven in the Narragansett land grant \u2014 not on his own account but \u201con the right of his father\u201d, who had served under Major Richard Waldron in King Philip\u2019s War sixty years before{'+nTen+'}. '+
 'He made his will in 1752, describing himself as \u201cyeoman, being ill and weak of Body\u201d, and died on 21 March 1756{'+nTen+'}.\n\n'+
 'An elder brother of the same name had been born in 1684 and died in December 1689, three months before the twins; the name was given again at once{'+nTenName+'}.');

PROOF.push(['robertMo3','robertMo2','ok','Three generations of Robert Moultons, fixed by one sentence',
 'The shipwright\u2019s will of February 1654-5 names all three in a single clause: he appoints \u201cmy sonne Robert Moulton, whole Executor\u201d, and leaves the farm with him '+
 '\u201ctill my Grandsonne Robert Moulton be twenty one yeares old\u201d. The grandson was baptised at Salem on 23 June 1644, so he turned twenty-one in June 1665 \u2014 '+
 'which is the summer his own father made his will and died. The second Robert\u2019s will then names the son again, \u201cmy son Robert\u201d, first among the children. '+
 'Three documents, three generations, and the ages agree.',[nMoWill,nMo2Will,nMo3]]);

NEXT.push(['Was Mary Cooke a daughter of Henry Cook?','The fit is good but no record says it. Henry\u2019s probate of 1662 lists a daughter Mary aged twelve, and the 1662 court order gave each of the younger children twelve pounds '+
 '\u201cat age or time of marriage\u201d. A receipt for that legacy, signed by or for a husband, would name him and settle the question. Essex probate files after 1681 are not in the printed series and would need the originals.','']);
NEXT.push(['Robert Moulton the third: 1730 or 1731?','Perley says he died in 1730 and that his widow was living in 1732. No death entry survives in the printed Salem vital records \u2014 the Moulton deaths there are all nineteenth-century. '+
 'Only the Essex probate docket will settle it, and the printed probate series stops at 1681.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
['robertMo2','robertMo3','ThenryCook','TnichGroves','edmundBr1','danielT1'].forEach(k=>{
 if(String(PEOPLE[k].bio||'').replace(/\{[^}]+\}/g,'').trim().length<200)bad.push('GUARD: '+k+' still a one-liner')});
console.log('BAD',bad.length);bad.slice(0,12).forEach(b=>console.log('  '+b));
if(bad.length)process.exit(1);

const S=o=>JSON.stringify(o);
let js='const NOTES='+S(NOTES)+';\nconst OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\nconst EV='+S(EV)+';\nconst VOY='+S(VOY)+';\nconst REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\nconst CONF='+S(CONF)+';\nconst NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\nconst ORIG='+S(ORIG)+';\nconst DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);
console.log('people',Object.keys(PEOPLE).length,'| notes',Object.keys(NOTES).length,'| leads',NEXT.length,'|',(js.length/1024).toFixed(0)+'KB');
