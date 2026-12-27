const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const SIB='John Langdon Sibley, <i>Biographical Sketches of Graduates of Harvard University</i>, vol. 1 (Cambridge, 1873), pp. 384\u2013388. <a href="https://archive.org/details/biographicalsket01sibluoft">archive.org</a>';
const RVR='<i>Vital Records of Rowley, Massachusetts, to the End of the Year 1849</i> (Salem, 1928). <a href="https://archive.org/details/vitalrecordsofro00rowl">archive.org</a>';
const STICK='<i>The Stickney Family: A Genealogical Memoir of the Descendants of William and Elizabeth Stickney</i> (Salem, 1869). <a href="https://archive.org/details/stickneyfamilyge00stic">archive.org</a>';
const TEN91='<i>The Tenney Family, or the Descendants of Thomas Tenney of Rowley</i> (Boston, 1891). <a href="https://archive.org/details/tenneyfamilyorde00intenn">archive.org</a>';
const BODGE='George M. Bodge, <i>Soldiers in King Philip\u2019s War</i> (Boston, 1906). <a href="https://archive.org/details/soldiersinkingph00bodg_0">archive.org</a>';
const TEMPLE='J. H. Temple, <i>History of the Town of Palmer, Massachusetts</i> (Palmer, 1889). <a href="https://archive.org/details/historyoftownofp00temp">archive.org</a>';
const BOND='Henry Bond, <i>Genealogies of the Families and Descendants of the Early Settlers of Watertown</i> (Boston, 1855). <a href="https://archive.org/details/genealogiesoffam00bond">archive.org</a>';
const WR3='<i>Watertown Records</i>, third book of town proceedings and of births, marriages and deaths (Watertown, 1903). <a href="https://archive.org/details/watertownrecords1903wate">archive.org</a>';
const SUTVR='<i>Vital Records of Sutton, Massachusetts, to the End of the Year 1849</i> (Worcester, 1907). <a href="https://archive.org/details/vitalrecordsofsu00sutto">archive.org</a>';
const BENE='William A. Benedict and Hiram A. Tracy, <i>History of the Town of Sutton, Massachusetts</i> (Worcester, 1878). <a href="https://archive.org/details/historyoftownofs00bene">archive.org</a>';
const DANIELS='George F. Daniels, <i>History of the Town of Oxford, Massachusetts</i> (Oxford, 1892). <a href="https://archive.org/details/historyoftownofo00dani">archive.org</a>';

/* ---------- PHILIP NELSON ---------- */
const nPNcomm=note('Sibley, printed page 386: \u201c<b>October 15, 1673, Nelson was appointed by the General Court \u2018leiftennant . . . to the military company at Rowley,\u2019 Samuel Brocklebank, who was killed at Sudbury in April, 1676, being at the same time appointed Captain.</b> '+
 'May 5, 1676, \u2018in answer to the motion of Phillip Nelson, relating to the strengthening of Bradford garrison,\u2019 the General Court \u2018ordered, that the major generall send them out of Rouley twelve men, according to their owne proposition, to be at the chardg thereof themselues.\u2019\u201d '+
 'The title Captain is real but comes from the Rowley church records, which the printed vital records carry as interpolations from 1686: \u201cJemimah (Nellson), d. [<b>Capt.</b> c. r. 1.] Phillip, sr. and Elizabeth, Oct. 22, 1686\u201d, and again for Lucy in 1689. '+
 'He presumably succeeded to the captaincy after Brocklebank was killed; no commission for it has been found. '+SIB+'; '+RVR);

const nPNqueb=note('Sibley, page 387: \u201cIn Sir William Phips\u2019s unsuccessful expedition against Quebec in 1690, Nelson commanded the thirty non-commissioned officers and soldiers furnished by Rowley. '+
 '<b>On his return he was blown off the coast to Barbadoes.</b> In anticipation of this expedition, he made his will 9 April, 1690, appointing his wife Elizabeth his \u2018exequtrix,\u2019 and his \u2018Louinge brother Nehemiah Jewet of Ipswitch exequitor, ioint with he[r].\u2019 '+
 'According to the inventory he died 20, but Gage says 19, August, 1691.\u201d '+
 'The Rowley death register sides with Gage: \u201cPhilip, Capt., Aug. 19, 1691.\u201d '+
 'Page 387 also: \u201cOf more than one hundred and thirty parties in Rowley assessed for taxes, according to an order, 9 June, 1691, there were but five whose estates paid more than his.\u201d '+SIB+'; '+RVR);

const nEpph=note('Sibley, page 386, quoting the Rowley church records through Gage\u2019s history: \u201cMr. Philip Nelson had been the occasion of other difficulties in the church '+
 '<b>by pretending to cure a deaf and dumb boy in imitation of our Saviour, by saying Epphatha</b>. '+
 'The ministers of the neighbouring churches were called together, and the boy was brought before them, to see whether he could speak or not. '+
 'He was interrogated, but \u2018<b>there he stood</b>,\u2019 says the church records, \u2018<b>like a deaf and dumb boy as he was</b>.\u2019\u201d '+
 '(\u201cEphphatha\u201d is the word in Mark 7:34, Aramaic for \u201cbe opened\u201d, which Jesus says over a deaf man.) '+SIB);

const nPNcoll=note('Sibley, pages 384\u2013385, from the college steward\u2019s books: \u201cIn addition to the ordinary college expenses, the graduate is charged in his Freshman year [1]s. 4d. for \u2018a knife att m[r] Angeirs payd for by y[e] Steward\u2019; '+
 'in his Sophomore year, \u2018<b>Puneshd by the Psidente</b>\u2019 \u00a31 [1]s. 6d., and \u2018Payd to frances mor for shooe mendinge\u2019 [1]s. 2d.; and in the Junior year, for \u2018Tuition study rent beed\u2019 and \u2018mending glasse windowes,\u2019 [1]1s. 6d.; '+
 'and, what is noticeable, <b>the only omission of a quarter-bill during his connection with the College occurs immediately after the date of the last item</b>.\u201d '+
 'At the end: \u201cThe wholl sume sence his Entrunce Into the Colledge is 55-17-07.\u201d '+
 'The bills were paid in kind \u2014 in \u201cvvheatt,\u201d Indian corn, rye, \u201cmalte,\u201d \u201cbeaffe,\u201d \u201ca Calfe,\u201d 12s. 6d., \u201ca fatt Cow,\u201d \u00a35 15s., \u201ca old Cow,\u201d \u00a34 5s. '+SIB);

set('philipN','bio','Born in England about 1633 and brought to New England in 1638 with his father in Ezekiel Rogers\u2019s company, which founded Rowley. '+
 'He was the sole graduate of the Harvard class of 1654, and the first person from Rowley to have a college education{'+note('Sibley, printed page 384: \u201cPHILLIP NELSON. Born about 1633, died 1691, aged about 58\u2026 Phillip Nelson, B. A., of Rowley, Massachusetts, born in England about 1633, <b>was the only graduate in 1654</b>. '+
 'He probably came to New England in 1638 with his father, Thomas Nelson, in the company of the Reverend Ezekiel Rogers and others, who settled at Rowley, and was the first person from that place who received a collegiate education.\u201d '+
 'Harvard\u2019s own <i>Quinquennial Catalogue</i> prints a single name under 1654, \u201cPhilip Nelson\u201d, with the tally \u201c*1\u201d beneath it. '+
 'Note Sibley gives his birth as about 1633, not 1635. '+SIB)+'}. '+
 'His father\u2019s will of December 1645 gave \u201chis oldest son Phillip a double portion\u201d besides \u201cten pound w[hi]ch was giuen him by my Aunt Katherine Witham &amp; his plate marked with his own name P. N.\u201d, and directed that Bellingham and Richard Dummer \u201cshall haue the education of my son Phillip Nelson &amp; Thomas Nelson\u201d{'+note('Sibley, page 384, quoting Thomas Nelson\u2019s will of 24 December 1645, made before \u201ca voyadge into Ould England\u201d. '+
 'This is the document that proves the parentage. '+SIB)+'}. '+
 'His own college bills survive and include a shilling and fourpence for a knife, one and twopence to Frances Mor for shoe mending, and a pound and eighteenpence in his second year for being \u201cPuneshd by the Psidente\u201d \u2014 after which, Sibley notices, comes the only quarter he missed{'+nPNcoll+'}.\n\n'+
 'This entry used to call him a militia captain, which needs a correction. The General Court made him <b>lieutenant</b> of the Rowley company on 15 October 1673, with Samuel Brocklebank captain over him; '+
 'Brocklebank was killed at Sudbury in April 1676, and from 1686 the Rowley church records style Nelson captain, but no commission for the higher rank has been found{'+nPNcomm+'}. '+
 'In 1676 he successfully petitioned the Court to strengthen the Bradford garrison with twelve Rowley men at Bradford\u2019s own charge. '+
 'In 1690 he commanded Rowley\u2019s thirty men in Sir William Phips\u2019s failed expedition against Quebec, made his will before sailing, and on the way home was blown off the coast to Barbados{'+nPNqueb+'}. '+
 'He died on 19 August 1691 \u2014 the date in Gage and in the Rowley death register; the inventory says the 20th{'+nPNqueb+'}. '+
 'Only five estates in Rowley paid more tax than his in June 1691.\n\n'+
 'He was also the only man in Rowley who submitted to Andros. When the governor declared all land titles void after the charter was vacated, Nelson petitioned for a patent on a quit-rent for his house, barn, orchard, fourteen acres of upland, two arable tracts, fourteen acres of salt marsh, five of fresh meadow, sixty-six of woodland and a mill with forty-six acres{'+note('Sibley, pages 386\u2013387. As a justice of the peace he had already informed Andros on 16 September 1687 that Rowley had declined to elect a tax commissioner, after which \u201cthe selectmen were called upon to recognize in the sum of \u00a3100 to appear before the Governor and Council\u201d. '+
 'Then: \u201cAndros declared titles to estates invalidated by the vacating of the charter, and required new titles to be taken out, at great expense. <b>Nelson appears to have been the only person in Rowley who submitted.</b>\u201d '+SIB)+'}. '+
 'And for eighteen years he carried on a lawsuit on behalf of the Rev. Ezekiel Rogers\u2019s widow against Samuel Phillips over \u00a35 of ministry money \u2014 although the selectmen had all agreed to the reduction, and the rate list she was disputing was in Nelson\u2019s own hand. Phillips won{'+note('Sibley, pages 385\u2013386. After Rogers died in January 1660\u20131 the selectmen cut the \u00a360 salary assessment to \u00a350, \u00a345 to the widow and \u00a35 to Samuel Phillips \u201cin consideration of his having carried on the work of the ministry alone, during Mr. Rogers\u2019s sickness\u201d. '+
 'Mrs. Rogers \u201caccused Phillips of receiving and retaining \u00a35, which of right belonged to her\u201d, and Nelson, \u201calthough \u2018all the selectmen were well agreed in reducing the tax list,\u2019 and the new list was written by himself, undertook to assist her in enforcing her claim. '+
 'The controversy\u2026 was continued nearly eighteen years, and finally resulted in Phillips\u2019s favor.\u201d '+SIB)+'}.\n\n'+
 'The strangest thing recorded of him is the Epphatha affair. He undertook to cure a deaf and dumb boy as Christ had done, by saying the word over him; '+
 'the ministers of the neighbouring churches were convened, the boy was produced and questioned, and the church records note that \u201cthere he stood\u2026 like a deaf and dumb boy as he was\u201d{'+nEpph+'}.');

/* ---------- RUTH NELSON ---------- */
set('ruthN','bio','Born at Rowley on 20 August 1680, the daughter of Philip and Elizabeth, and married Samuel Dickinson there on 6 April 1704 \u2014 so the two halves of this corner of the tree are in-laws: '+
 'her husband was the son of James Dickinson, who is also an ancestor here{'+note('<i>Vital Records of Rowley</i>, births printed page 144: \u201cRuth [Nellson. c. r.], d. Philip and Elizabeth, Aug. 20, 1680.\u201d '+
 'Marriages, page 355, under NELSON: \u201cRuth, and Samuell Dickinson, Apr. 6, 1704.\u201d '+
 'And births page 61: \u201cSamuel, s. James and Rebekah, Feb. 4, 1680.\u201d '+RVR)+'}.\n\n'+
 'Her father\u2019s biographer did not know she existed. Sibley, who wrote five pages on Philip Nelson, says only that by Elizabeth Lowell he \u201chad John, born in 1668, and <b>perhaps other children</b>\u201d \u2014 '+
 'the Rowley register supplies at least six more, Ruth among them{'+note('Sibley, page 388: \u201cJanuary [1], 1666-7, he married Elizabeth, born 16 February, 1646, daughter of John Lowell, of Newbury, by his second wife, Elizabeth Goodale, and had John, born in 1668, <b>and perhaps other children</b>.\u201d '+
 'The Rowley births give Jeremiah 1674, Martha 1677, Ruth 1680, Joseph 1682, Jemimah 1686 and Lucy 1689, all \u201cd. Philip and Elizabeth\u201d or \u201cs. Philip\u201d. '+
 'Anyone checking Sibley alone will think the link unsupported; the town register is the answer. '+SIB+'; '+RVR)+'}. '+
 'Her mother\u2019s own marriage date needs a correction too: the printed Rowley register reads \u201c1: 10m: 1666\u201d, but the Essex court returns for the same year print \u201cMr. Philip Nelson and Elizabeth Lowell, 1:11\u201d, '+
 'and Sibley dates it 1 January 1666/7 \u2014 so the printed register has misread 11m as 10m. The first wife\u2019s burial on 17 February 1665/6 fits the later date and not the earlier{'+note('<i>Records and Files of the Quarterly Courts of Essex County</i>, vol. 3, printed page 384, under \u201cMarriages in Rowley, 1666:\u201d \u2014 \u201cMr. Philip Nelson and Elizabeth Lowell, 1:11.\u201d '+
 'Against the printed <i>Vital Records of Rowley</i>, marriages page 354: \u201cPhilip, and Elizabeth Lowel, d. John of Newbury, 1: 10m: 1666.\u201d '+
 'The Rowley deaths have his first wife \u201cSarah (Nellson), w. Philip, bur. 17: 12m: 1665\u201d, that is 17 February 1665/6 \u2014 ten and a half months before 1 January 1666/7, and only eight before 1 December 1666. '+
 '<a href="https://archive.org/details/recordsfilesofqu03esse">archive.org</a>; '+RVR)+'}.');

/* ---------- DANIEL TENNEY OF ROWLEY ---------- */
const nDT=note('The Rowley birth register, printed page 213: \u201cDaniell (Tenny), s. Thomas and Ann, 16: 1m: 1653.\u201d '+
 'In Old Style the first month is March, so the town record says <b>16 March 1653/4</b>, while both editions of the Tenney genealogy say 16 July 1653, which would be \u201c5m\u201d. '+
 'The compositor could set 5m when he meant it \u2014 the brother above reads \u201cThomas (Tenny), s. Thomas and Ann, 16: 5m: 1648\u201d \u2014 and the second scan of the register reads the entry the same way. '+
 'There is no third witness: the Essex quarterly-court volumes do not begin returning Rowley births until 1659. The discrepancy is left standing. '+RVR+'; '+TEN91);

const nDTwar=note('Bodge, printed page 310, under the heading \u201cCredited under Major Walderne\u201d: \u201cMarch 24[,] 1675-6 \u2026 <b>Daniel Tenney 01 19 04</b>\u201d \u2014 one pound nineteen shillings and fourpence. '+
 'Bodge explains the list: \u201cThe following list of credits is all that appears in Hull\u2019s Treasury accounts; and these men were those who served under him personally.\u201d '+
 'The Tenney genealogy cites the same roll and spells the major Waldon; Bodge spells him Walderne; others Waldron \u2014 three books, three spellings of Richard Waldron of Dover. '+BODGE+'; '+TEN91);

const nNarr=note('Bodge, page 416, in the table of \u201cGRANTEES AND CLAIMANTS OF NARRAGANSET TOWNSHIP NO. 1, NOW THE TOWN OF BUXTON, ME.\u201d, pairs each soldier with the heir who claimed on his service: \u201cTenny, Daniel \u2026 <b>Daniel Tenney, son</b>.\u201d '+
 'The son\u2019s own entry in the Tenney genealogy: \u201cIn 1735 he received <b>on the right of his father</b>, from the Narragansett land grant, lot No. 7. (Vol. 22, p. 277, Archives.)\u201d '+
 'Not to be confused with a second such grant in the same books \u2014 Samuel Tenney claiming lot No. 2 on the right of his father Thomas. '+BODGE+'; '+TEN91);

set('danielT0','dates','1653/4\u2013c. 1747');
set('danielT0','bio','Born at Rowley, though the day is disputed: the town register says 16 March 1653/4 and the Tenney genealogy 16 July 1653, and there is no third record to decide between them{'+nDT+'}. '+
 'He married Elizabeth Stickney on 21 July 1680 \u2014 at Bradford, not Rowley, which is why the marriage is absent from the Rowley register{'+note('<i>The Tenney Family</i>, 1891 edition, printed page 18: \u201cDANIEL TENNEY, born in Rowley, Mass., 16 July, 1653, son of Thomas and Ann (\u2014\u2014) Tenney; married, 21 July, 1680, Elizabeth Stickney, daughter of Lieutenant Samuel and Julia (Swan) Stickney.\u201d '+
 'Savage, vol. 4 page 192, confirms the place: \u201can Eliz. S. m. 21 July 1680, also <b>at B.</b> Daniel Tenny.\u201d '+TEN91)+'}, '+
 'and married twice more after her death.\n\n'+
 'He was in King Philip\u2019s War. The Treasury roll of 24 March 1675/6, credited under Major Richard Waldron of Dover, pays \u201cDaniel Tenney 01 19 04\u201d{'+nDTwar+'}. '+
 'Sixty years later that service was still worth something: when the Narragansett townships were granted to the soldiers and their heirs in 1735, his son drew lot no. 7 at what is now Buxton in Maine \u201con the right of his father\u201d, and Bodge\u2019s table of grantees pairs them by name{'+nNarr+'}.\n\n'+
 'In old age he made the bargain that was the pension of its day: he gave his son Daniel all his estate, on condition the son \u201csupport myself and wife\u201d, and his wife Elizabeth signed it on 14 January 1714/15{'+note('<i>The Tenney Family</i>, 1891 edition, page 19: \u201cHe gives to son Daniel, who is to \u2018support myself and wife,\u2019 all his estate. Wife Elizabeth signs 14 Jan., 1714-15. (Essex Deeds, 36: 110.)\u201d '+
 'He had earlier sold land in Rowley to Joshua Woodman, cordwainer, for \u00a38 10s. on 3 February 1703/4 (Essex Deeds, 22: 118) \u2014 and afterwards married Woodman\u2019s daughter. '+TEN91)+'}. '+
 'This entry\u2019s one line, \u201che died in his ninety-fifth year\u201d, is the whole of what the books give, and its only authority is a family manuscript \u2014 Deacon William Tenney\u2019s \u2014 cited for it by both editions. '+
 'No death date is printed anywhere and there is none in the Rowley register, because by then he was in Byfield parish. The ninety-fifth year from 1653 puts it about 1747{'+note('<i>The Tenney Family</i>, 1891 edition, page 19, and 1904 edition page 21, word for word: \u201cMr. Tenney died in his ninety-fifth year. (Deacon William Tenney VI., MSS.)\u201d \u2014 no date, and no source but the manuscript. '+TEN91)+'}.\n\n'+
 'Savage makes a mess of this family and should not be followed on it: he splits Daniel into two men, gives Elizabeth Stickney\u2019s eldest son to the second wife, invents a son Daniel born 1694, and guesses Elizabeth was a daughter of William Stickney rather than Samuel{'+note('Savage, <i>Genealogical Dictionary</i>, vol. 4 page 267: \u201cTENNEY or TENNY, DANIEL, Bradford, m. 21 July, 1680, Eliz. Stickney, perhaps d. of William. DANIEL, Rowley, youngest s. of Thomas, by w. Mary had Thomas, b. 1681; Daniel 1694; John 1696; William 1698; Richard 1701; and Ebenezer 1703; beside two ds.\u201d '+
 'Two entries, one man. Thomas born 1681 was Elizabeth\u2019s son, not Mary\u2019s; there was no Daniel born 1694; and the Rowley birth record names Elizabeth\u2019s parents as Samuel and Julian. '+
 '<a href="https://archive.org/details/genealogicaldic04savarich">archive.org</a>')+'}.');

/* ---------- ELIZABETH STICKNEY ---------- */
set('elizSt','bio','Born at Rowley on 9 May 1661 to Samuel Stickney and his first wife Julian Swan, married Daniel Tenney on 21 July 1680, and died on 28 April 1694, eleven days short of thirty-three{'+note('<i>Vital Records of Rowley</i>, births printed page 208: \u201cElizabeth, d. Samuel and Julian, May 9, 1661.\u201d Deaths page 527: \u201cElizabeth (Tenne), w. Daniell, Apr. 28, 1694.\u201d '+
 'The Stickney genealogy agrees, child 11 of Lt. Samuel: \u201cElizabeth, b. May 9, 1661; m. Daniel Tenny.\u201d '+
 'The Tenney books say she was born at Bradford, which is impossible: the record is in the Rowley register, and the town was not called Bradford until January 1672/3. '+RVR+'; '+STICK)+'}.\n\n'+
 'She bore the first four of her husband\u2019s children, the last of them twins, Daniel and Sarah, on 2 March 1689/90. '+
 'And there is a detail in the register worth noticing: the twins and their sister were not baptised until 29 April 1694 \u2014 the day after she was buried{'+note('<i>Vital Records of Rowley</i>, births page 213: \u201cDaniel, s. Daniel, bp. Apr. 29, 1694, c. R. 1.\u201d Her death is entered on 28 April. '+
 'Three of her children christened the day after their mother\u2019s burial reads like a household putting its affairs in order. '+RVR)+'}. '+
 'Savage\u2019s guess that she was a daughter of William Stickney rather than Samuel comes of his having filed the marriage under the wrong paragraph; the Rowley birth record names both her parents.');

/* ---------- LT. SAMUEL STICKNEY ---------- */
const nSSwill=note('The Stickney genealogy prints William Stickney\u2019s will from the original, \u201cstill preserved (folded and filed) in the Essex Probate Office at Salem\u201d: '+
 '\u201cAs for my son Samuell Stickney, <b>I having bene at certain cost toward his settling</b>, therefor I will and give unto him but ten pounds more out of my estate, and that to be his full portion, and I will him to be satisfied therewith.\u201d '+
 'The will separately names \u201cmy other sixe childeren, John, Andrew, Thomas, Mary, Faith and Mercy\u201d. William was buried on 25 January 1664/5. '+
 'The will is not in the printed Essex probate volume I, which stops at 1664, so this attested copy is the available text. '+STICK);

const nSS33=note('His birth year is an inference from a deposition, not a record. The Stickney genealogy, page 12: \u201cSAMUEL STICKNEY, eldest son of William and Elizabeth, was born in England in 1633 [See Dep. p. 11.]\u201d '+
 'The deposition, sworn at Ipswich on 24 September 1678, is \u201cThe deposition of Elizabeth Stickney aged about 70 and <b>Samuell Stickney aged about 45 yeares</b>\u201d, about a marriage portion James Barker senior had promised and not performed. '+
 '\u201cAbout 45\u201d in September 1678 gives about 1633. Savage says only \u201celdest s. of William, b. in Eng.\u201d with no year, and the Rowley register has the other children\u2019s births and not his \u2014 consistent with an English birth. '+STICK);

set('samuelSt','dates','c. 1633\u20131709');
set('samuelSt','bio','Born in England about 1633 \u2014 an estimate from his own deposition of September 1678, where he gave his age as about forty-five; there is no record of his birth, and the Rowley register has his younger brothers and sisters but not him{'+nSS33+'}. '+
 'His father\u2019s will names him and, unusually, explains why his portion was small: \u201cI having bene at certain cost toward his settling, therefor I will and give unto him but ten pounds more\u2026 and I will him to be satisfied therewith\u201d{'+nSSwill+'}.\n\n'+
 'He married Julian Swan, daughter of Richard Swan of Rowley, about 1653 or 1654 \u2014 the Stickney book\u2019s notation gives 18 April 1653 and Savage 18 February 1653/4, and Savage fits the narrative better, since the book says Samuel lived with his father \u201ctill he was twenty-one\u201d and then married{'+note('Stickney genealogy, page 12: \u201cm. 1st in Rowley, 2, 18, 1653, Julian Swan\u201d \u2014 the book\u2019s own notation is month, day, year, so 18 April 1653. '+
 'Savage, vol. 4 page 192: \u201cm. 18 Feb. 1654\u201d, that is twelfth month, day 18, 1653. A slip between 2m and 12m. '+
 'Her name is printed four ways: Tenney calls her Julia, the Stickney book Julian, Savage \u201cJulian, or Susan\u201d, and the Rowley register Julian \u2014 which is the form used here. '+STICK)+'}. '+
 'After her death he married Prudence, who outlived him.\n\n'+
 'He bought two gates of Rowley in March 1671 \u201che being then of Bradford\u201d, having moved to the Merrimack lands when his Rowley lease expired, and was a selectman of Bradford in 1671, 1681, 1682, 1689, 1691 and 1693\u20135{'+note('Stickney genealogy, page 14: \u201cMarch, 1671. He purchased of Rowley two gates, <b>he being then of Bradford</b>. He was Selectman of Bradford 1671, \u201981, \u201982, \u201989, \u201991, \u201993, \u201994 and \u201995.\u201d '+
 'And: \u201c<b>He is styled Lieutenant, on the Bradford records in 1691.</b>\u201d The style then recurs in his own deeds \u2014 \u201cLieut. Samuel Stickney, Sr. personally appeared In Bradford this 7th of February 1703, &amp; owned this above written Instrument to be his act &amp; deed before me. Thomas Noyes, Justice of Peace.\u201d '+
 'Lesser offices: poundkeeper 1662\u201367, constable 1676, oath of fidelity at Bradford 16 December 1678, freeman\u2019s oath 11 October 1682, grand juryman 1697, jury of trials 1701\u20138, tythingman 1704. '+STICK)+'}. '+
 'He represented Bradford in the General Court in 1689 and 1689/90, and the Bradford records style him Lieutenant from 1691{'+nSSwill+'}. '+
 'He gave his homestead away in two deeds of gift in his last years \u2014 sixscore acres to his eldest son in January 1703/4 \u201cfor &amp; in Consideration of ye love I bear to my eldest Sonne Samuel Stickney, Jun\u2019r, for his dutifullness to me\u201d, and fourscore more with the house and barn to his son William in May 1704{'+note('Stickney genealogy, pages 15\u201316. He had earlier bought 200 acres of Merrimack land from his father-in-law Richard Swan on 23 April 1668 for \u201cthree score and ten pounds\u201d, and sold his Rowley freehold on Holmes Street in March 1669/70 for \u00a340. '+STICK)+'}.\n\n'+
 'He is also a witness to how people came over. In a deposition filed in Jane Grant\u2019s will he says: \u201cI came over from England to New-England <b>in the same ship</b> w\u2019th Thomas Grant &amp; Jane Grant his wife, who brought over w\u2019th them, Four children by name: John, Hannah, Frances, &amp; Ann, whome I was well acquainted with, &amp; next or near neighbor unto in Rowley\u201d{'+note('Stickney genealogy, page 15. A shipmate\u2019s testimony, given fifty-odd years after the voyage. '+STICK)+'}.\n\n'+
 'His death year is disputed. The Stickney genealogy says 1709, Savage says 1716; 1709 is the better reading, because his widow was administering her son\u2019s estate as a widow in September 1714, and she herself died in October 1716. No death record has been found{'+note('Stickney genealogy, page 16: \u201cLieut. Samuel Stickney died in Bradford in the year 1709.\u201d Against Savage, vol. 4 page 192: \u201cHe was freem. 1682, and <b>d. 1716</b>, leav. wid. Prudence.\u201d '+
 'The genealogy also records at page 17 that \u201cPrudence Stickney after the death of her husband, administered on the estate of her son Jonathan Stickney, Sept. 6, 1714. She died in Bradford, Oct. 26, 1716, \u00e6 72 as appears by her gravestone\u2026 She left a Will dated August 30, 1716\u201d \u2014 '+
 'which makes Savage\u2019s 1716 for Samuel impossible. '+STICK)+'}.');

/* ---------- JAMES DICKINSON ---------- */
set('TjamesDick','bio','Born at Rowley on 6 September 1640, the son of Thomas, and made a freeman in 1684{'+note('<i>Vital Records of Rowley</i>, births printed page 61: \u201cJames (Dicanson), s. Thomas, 6: 7m: 1640.\u201d Old Style, the seventh month is September. '+
 'Savage, vol. 2 page 47: \u201cJAMES, Rowley, s. of Thomas, freem. 1684, by w. Rebecca had Thomas, b. 1666; John, 1672; James, 1678; Samuel, 1681; Ivory, 1684; beside four ds.\u201d '+
 'His eldest son is independently in the Essex court returns \u2014 \u201cBirths in Rowley, 1666: Thomas, son of James Dickinson, Nov. 21.\u201d '+
 'Savage\u2019s \u201cSamuel, 1681\u201d and the register\u2019s \u201cFeb. 4, 1680\u201d are the same child, Old Style against New. '+RVR+'; <a href="https://archive.org/details/genealogicaldic02savarich">archive.org</a>')+'}. '+
 'His father appears in the earliest Rowley land grants \u2014 \u201cTo Thomas Dickinson, one lott containinge an acree\u201d \u2014 which fits the 1640 birth better than Savage\u2019s \u201cRowley 1643\u201d.\n\n'+
 'He was probably the James Dickinson who represented Rowley in the General Court in 1696, though the printed list of representatives does not distinguish father from son; '+
 'the son of that name was eighteen in 1696, so the father, then fifty-six, is much the likelier{'+note('Thomas Gage, <i>The History of Rowley</i> (Boston, 1840), in the list of representatives to the General Court: \u201cJames Dickinson, 1696.\u201d '+
 'The list gives no patronymic, and his son James was born 30 June 1678. Called probable, not certain. '+
 '<a href="https://archive.org/details/historyofrowleya00gaget">archive.org</a>')+'}. '+
 'He also appears in the Essex quarterly courts as a deponent and a surety. No death record, will or inventory has been found for him.');

/* ---------- REBECCA LOWLE ---------- */
set('TrebeccaL','bio','Died at Newbury on 28 December 1645, the wife of Percival Lowle, the Bristol merchant who came out in 1639 and was among the first settlers of the town{'+note('Joshua Coffin, <i>A Sketch of the History of Newbury, Newburyport, and West Newbury</i> (Boston, 1845), appendix page 308: \u201cLOWLE, MR. PERCIVAL d. 8 Jan. 166[-]5. <b>His wife, Rebecca, died 164[-]5, Dec. 28.</b>\u201d '+
 'Savage, vol. 3 page 126, independently: \u201cPERCIVAL, Newbury, merch. came from Bristol, 1639, bring, s. John and Richard; <b>his w. Rebecca d. 28 Dec. 1645</b>, and he d. 8 Jan. 1665.\u201d '+
 '<a href="https://archive.org/details/sketchofhistoryo01coff">archive.org</a>; <a href="https://archive.org/details/genealogicaldic03savarich">archive.org</a>')+'}.\n\n'+
 'Whether she was the mother of the sons he brought with him is not established, and is not asserted here. '+
 'Savage says only that Percival came \u201cbring[ing] s. John and Richard\u201d; neither he nor Coffin says Rebecca bore them, and no record has been found that does. '+
 'She matters to this tree through the elder of those sons: John Lowle, Newbury\u2019s town clerk, whose daughter Elizabeth, born 16 February 1646 of his second wife Elizabeth Goodale, married Capt. Philip Nelson and was Ruth Nelson\u2019s mother{'+note('Coffin, appendix page 308: \u201cLOWLE, MR. JOHN brother to Richard, and came with him to Newbury\u2026 His second wife was Elizabeth Goodale, who d. April 1651. He d. 29 June, 1647. His other children were Benjamin, 12 Sept. 1642, Thomas, 4 June, 1644, <b>Elizabeth, 16 Feb. 1646</b>.\u201d '+
 'Which is exactly Sibley\u2019s \u201cElizabeth, born 16 February, 1646, daughter of John Lowell, of Newbury, by his second wife, Elizabeth Goodale\u201d. '+
 'Coffin also has John Lowle as Newbury\u2019s town clerk, and the town appointing a successor \u201cto record births, deaths and marriages in the place of John Lowle\u201d. '+
 'Every step of the chain Percival \u2192 John \u2192 Elizabeth \u2192 Ruth is in two sources; the one step not documented is Rebecca to John. '+
 '<a href="https://archive.org/details/sketchofhistoryo01coff">archive.org</a>; '+SIB)+'}.');

/* ---------- MAJ. JOHN BREWER BLANCHARD ---------- */
const nJBB=note('Temple, <i>History of Palmer</i>, printed page 360: \u201cThomas Blanchard lived in Millbury, and in travelling to and from Springfield, while superintending the introduction of his invention, '+
 'he observed the water-power in the Quabaug river, above the present Depot Village; and knowing that his brother, John B., <b>who was then making scythes on a small scale in Dudley</b>, wanted to secure a larger privilege, informed him of the chance. '+
 'The result was that Maj. John B. Blanchard purchased the said privilege, built a factory, and <b>removed to Palmer in 1824</b>\u2026 He was a good mechanic, and fully versed in the art of scythe-making. His tools bore a high reputation for excellence of make and temper, and the business prospered.\u201d '+
 'And: \u201cHe continued the manufacture till 1840, when age and infirmity induced him to retire. <b>He died in October, 1850.</b>\u201d '+TEMPLE);

const nNotFirst=note('The correction. Temple\u2019s own chapter on Palmer\u2019s mill-seats, on the Blanchardville privilege: '+
 '\u201cThe privilege at Blanchardville [w]as <b>occupied as early as 1800, perhaps earlier</b>. In 1805 Captain [\u2014\u2014] Hyde had mills here. In 1818 Elisha Converse\u2019s mills are named in the records. In 1830 Bugbee had a saw and grist mill here. '+
 'In 1824 the Blanchards built their scythe factory on this fall, <b>a little below the grist mill</b>, and established what proved to be <b>one of the most important of the early industries of Palmer</b>.\u201d '+
 'So there was water-power in use on that fall a generation before he arrived, and a grist mill standing above his own site. '+
 'Temple\u2019s claim for the works is the modest one quoted here, and the page introducing them goes no further: \u201cThis deserves a place among the early industrial enterprises of modern Palmer, because of its success.\u201d '+TEMPLE);

set('majJohn','dates','1780\u20131850');
set('majJohn','bio','Born on 2 March 1780 and recorded at Sutton, though the family farm straddled the line and he was probably born on Oxford Gore; Sutton\u2019s claim rests on his father having paid taxes and registered most of his children there{'+note('<i>Vital Records of Sutton</i>, births printed page 21: \u201cJohn Brewer, s. Samuell and Susanna, March 2, 1780.\u201d '+
 'Benedict and Tracy, <i>History of Sutton</i>, page 592: \u201cSamuel Blanchard (ancestry unknown), m. Susanna Tenney, Mar. 17, 1775. Ch.\u2014 1, Stephen\u2026 2, John Brewer, b. Mar. 2, 1780; m. Silence Barton, Feb. 17, 1805\u2026 6, Thomas, b. June 24, 1788.\u201d '+
 'On the birthplace, page 758, discussing his brother the inventor: \u201cThat he was born on a strip of land lying between Sutton township and Oxford proper, called \u2018Oxford Gore,\u2019 all agree.\u201d '+SUTVR+'; '+BENE)+'}. '+
 'His youngest brother was Thomas Blanchard, who invented the lathe that copies irregular shapes.\n\n'+
 'He was making scythes on a small scale at Dudley when his brother, travelling between Millbury and Springfield on the Armory business, noticed the water-power on the Quabaug above Depot Village and told him of it. '+
 'He bought the privilege, built his factory and moved to Palmer in 1824, and his edge-tools \u201cbore a high reputation for excellence of make and temper\u201d. '+
 'He kept at it until 1840, when age and infirmity made him retire, and died in October 1850{'+nJBB+'}. '+
 'He was a selectman of Palmer in 1827, and his sons carried the firm on as Blanchard Brothers, selling in good years two thousand dozen scythes.\n\n'+
 'This entry used to say the works of 1824 were the first factory in Palmer. They were not. '+
 'Temple\u2019s own account of that fall has the privilege \u201coccupied as early as 1800, perhaps earlier\u201d, mills there under a Captain Hyde in 1805 and Elisha Converse in 1818, and says the Blanchards built \u201ca little below the grist mill\u201d. '+
 'What Temple does claim for them is that they established \u201cone of the most important of the early industries of Palmer\u201d, and that is the claim this entry now makes{'+nNotFirst+'}.\n\n'+
 'The title Major has no source. Temple styles him so once and never explains it; Palmer\u2019s town lists give other men Capt., Col. and Esq. and him nothing, and the Sutton history carries no militia title for any Blanchard. '+
 'It should probably be looked for in a Dudley history or the Massachusetts militia commission rolls{'+note('The style \u201cMaj. John B. Blanchard\u201d appears once in Temple\u2019s <i>Palmer</i>, page 360, unexplained. '+
 'Every militia reference in that volume is Revolutionary- or French-War-era, decades before his time. '+
 'One thing to keep in mind about Temple\u2019s whole account of him: page 361 says his son \u201cA. V. [Blanchard] has furnished the material for the foregoing sketch, and many reminiscenses, which add to the value of this book\u201d \u2014 '+
 'so it is detailed because it came from his son, and uncorroborated for the same reason. '+TEMPLE)+'}.');

/* ---------- SILENCE BARTON ---------- */
const nSilence=note('The two entries stand nine lines apart on the same page of the printed Sutton vital records, births page 16: '+
 '\u201cSilane, d. Reuben and Olive, <b>Dec. 24, 1781</b>.\u201d and \u201cSilence, d. Reuben and Olive, <b>bap. Dec. 31, 1780</b>. c.r.2.\u201d '+
 'The first is the town record, the second the Second Church\u2019s. A baptism on 31 December 1780 cannot follow a birth on 24 December 1781. '+
 'The natural reading is that she was born on 24 December 1780 and baptised a week later and that the town record\u2019s year is one too high, but the volume prints both and chooses neither. '+
 'Benedict and Tracy follow the town record. '+SUTVR+'; '+BENE);

const nTwoSil=note('A trap. There were two Silence Bartons in Sutton of the same generation, and each married into the other\u2019s family. '+
 'Benedict and Tracy, page 587: \u201cJedediah (Edmund), m. Lydia Pierce, Mar. 23, 1774\u2026 Ch.\u2014 3, <b>Silence, b. Apr. 22, 1778; m. Jennison Barton, Nov. 27, 1800</b>\u201d \u2014 and Jennison, born 14 March 1774, was the brother of the Silence in this tree. '+
 'The Sutton marriages print them next to each other: \u201cSilence and John B. Blanchard, Feb. 17, 1805\u201d and \u201cSiley [Silence, p.r.] and Jennison Barton, Nov. 27, 1800\u201d. '+
 'There was a third, Silence daughter of Abel, born 8 December 1785. Anyone searching for \u201cSilence Barton\u201d in Sutton will meet the wrong one first. '+SUTVR+'; '+BENE);

set('silence','bio','Baptised at Sutton on 31 December 1780 and married John Brewer Blanchard there on 17 February 1805{'+note('<i>Vital Records of Sutton</i>, marriages printed page 207, under BARTON: \u201cSilence and John B. Blanchard, Feb. 17, 1805.\u201d '+
 'Benedict and Tracy give the same date twice, at pages 587 and 592. '+SUTVR+'; '+BENE)+'}. '+
 'The reason her birth has always been given here as 1780 or 1781 is that the Sutton records contradict each other on the same page: the town book enters her birth on 24 December 1781, the Second Church her baptism on 31 December 1780. '+
 'A child cannot be christened a year before she is born, so one of the two is wrong, and the likelier reading is a birth on 24 December 1780 with a baptism a week after{'+nSilence+'}.\n'+
 'Three of her children were baptised at Sutton before the family left for Palmer, and the eldest was called <b>William Jennison</b> Blanchard \u2014 her mother\u2019s maiden surname used as a forename, which is the usual way a family of that time signed a marriage into the record{'+note('<i>Vital Records of Sutton</i>, births page 21: \u201cWilliam Jenison, s. John B. and Silence, bap. July 22, 1810\u201d; \u201cAlonzo Virgil, s. John B. and Silence, bap. July 22, 1810\u201d; \u201cEmily, d. John B. and Silence, bap. Aug. 9, 1812.\u201d '+
 'Alonzo Virgil is the A. V. Blanchard who ran the Palmer works and supplied Temple with the family\u2019s history. '+SUTVR)+'}. '+
 'Her parents are named in both her birth entries, so the parentage itself is not in doubt{'+nTwoSil+'}.');

/* ---------- REUBEN BARTON ---------- */
set('reuben','bio','Of Sutton, where he married Olive Jennison on 1 June 1770 and had ten children. The marriage is entered twice in the town book, once under each surname{'+note('<i>Vital Records of Sutton</i>, marriages printed page 207, under BARTON and again under JENNISON: \u201cReuben and Olive Jennison, June 1, 1770\u201d and \u201cJennison, Olive and Reuben Barton, June 1, 1770.\u201d '+
 'Benedict and Tracy, page 587, agree. Nine of the ten children are independently in the Sutton births; the town book and the history differ by ten days on Sally\u2019s birthday and call the seventh child John Flavel against John F. '+SUTVR+'; '+BENE)+'}.\n\n'+
 'Whose son he was is not established, and the two standard town histories flatly contradict each other. '+
 'The Sutton history says \u201cReuben, <b>son of Caleb</b>, who was the brother of Edmund, m. Olive Jennison, June 1, 1770\u201d \u2014 and that Caleb is identifiable, since Daniels\u2019s Oxford makes Caleb and Edmund both sons of Samuel Barton. '+
 'But Daniels prints Caleb\u2019s children in full and his only Reuben is \u201cReuben, b. 1731, <b>d. 1733</b>\u201d \u2014 so the Oxford genealogy leaves no surviving Reuben for the Sutton genealogy to mean{'+note('Benedict and Tracy, <i>History of Sutton</i>, printed page 587: \u201cReuben, son of Caleb, who was the brother of Edmund, m. Olive Jennison, June 1, 1770.\u201d '+
 'Against Daniels, <i>History of Oxford</i>, page 390: \u201c4. CALEB, son of Samuel (1)\u2026 Children: John, b. 12 Oct., 1726; Hannah, b. 1728\u2026; <b>Reuben, b. 1731, d. 1733</b>; Azubah, b. 1733, d. 1747; Caleb, b. 11 Aug., 1736, d. 1756, in the French war; ch. by second m. March, b. 1 Jan., 1749; Abraham, b. 16 Oct., 1750; Jacob, b. 2 Nov., 1752; Bathsheba, b. 15 Oct., 1754\u2026\u201d '+
 'The other Reuben Barton of about the right age in Daniels \u2014 born 28 March 1738, son of Joshua \u2014 is ruled out at page 397: he married Catherine Learned in 1761 and removed to Belchertown, where both he and she died. Wrong wife, wrong town. '+
 'Two readings are left and neither can be proved: either Caleb had a second Reuben, named again after the 1731 child died, whom Daniels missed, or the Sutton historian guessed. '+
 'Daniels\u2019s Caleb entry is also the worst-printed passage in that book, with the second marriage\u2019s children running out of order, so a name may have been lost from it. '+
 'There is no Reuben Barton birth in the Sutton register, which fits a birth at Oxford or Leicester. '+BENE+'; '+DANIELS)+'}.');

/* ---------- CALEB BARTON ---------- */
set('calebBa','bio','Born at Framingham on 9 February 1705 \u2014 not at Oxford, where the family did not arrive until 1716 \u2014 and the devisee of his father\u2019s whole estate{'+note('Daniels, <i>History of Oxford</i>, printed page 389, on his father: \u201cHe bought 1716 the Eliott grist-mill in Ox., dismissed from Framingham church to Ox. 15 Jan., 1724. He d. 12 Sept., 1732, she d. 13 March, 1727. '+
 '<b>He gave in his will all his lands and movable estate to his son Caleb.</b>\u2026 Children: \u2026 <b>Caleb, b. 9 Feb., 1705, at Framingham</b>.\u201d '+
 'So \u201che inherited all his father\u2019s land\u201d is Daniels\u2019s own sentence. The will itself has not been read, only his summary of it; a quotation would need the Worcester County probate. '+DANIELS)+'}. '+
 'He lived on Prospect Hill in Oxford, was constable there, and was executor of the will he benefited by \u2014 so he both took the estate and administered it. '+
 'He married Mary Shumway in December 1725 and, after her death in 1747, Susanna March of Sutton; he moved to Charlton about 1763 and died there{'+note('Daniels, page 390: \u201c4. CALEB, son of Samuel (1), residence on Prospect Hill, constable, <b>executor of his father\u2019s will</b>, removed about 1763 to Charlton, where he d., he m. 6 Dec., 1725, Mary, dau. of Peter Shumway, b. at Topsfield, she d. 29 Aug., 1747, m. (2) 3 Jan., 1748, Susanna March of Sutton, who d. very aged at Plainfield.\u201d '+
 'Note the \u201cwhere he d.\u201d without a year: no death date for him has been found, and no Charlton town history or register is reachable. '+DANIELS)+'}. '+
 'No year is given for his death, and none can be got: there is no usable Charlton town history or register online.');

/* ---------- ROBERT JENNISON ---------- */
set('robertJ3','bio','Born, the books say, on 24 July 1684 at Watertown, though no birth entry for him has been found in the Watertown books; Bond and Temple both make him the ninth child of Ensign Samuel, independently of each other{'+note('Bond, <i>Genealogies\u2026 of Watertown</i>, printed page 307, child 9 of Ensign Samuel: \u201c9. Robert, b. July 24, 1684; by wife Dorothy, had, 1. Joseph, b. in Camb., Dec. 6, 1720. 2. Mary, b. in Fram., Oct. 16, 1722. 3. Elias, b. in Fram., Sept. 23, 1724; settled in Sud., and m., 1748, Hannah Twist.\u201d '+
 'Temple, <i>History of Framingham</i>, genealogical register page 608: \u201c3. Robert, s. of Samuel 2, sett. at Camb\u2026 He m. Dorothy (Thomas) Whittemore, wid. of Thomas, Jr., of Wat.\u201d '+
 'The Watertown third book has a full birth register for his brother Samuel\u2019s children and nothing for Robert\u2019s own birth, so the parentage is asserted by two genealogies and not documented. '+BOND+'; <a href="https://archive.org/details/cu31924028820434">archive.org</a>')+'}. '+
 'He married Dorothy Thomas, widow of Thomas Whittemore junior of Watertown.\n\n'+
 'The move from Watertown through Framingham to Sutton can be dated from his deeds, and the three town histories fit together better than any one of them shows. '+
 'He bought fifty-five acres in Framingham with house and barn from Thompson Wood on 26 March 1722 and sold them to Benjamin Winchester on 1 March 1726/7; the Sutton history says he \u201ccame from Watertown and settled in Sutton about 1727\u201d. '+
 'The dates dovetail exactly, and Sutton supplies the leg the other two books leave out{'+note('Temple, <i>Framingham</i>, page 608, for the two deeds. Benedict and Tracy, <i>History of Sutton</i>, page 668: \u201cRobert Jennison came from Watertown and settled in Sutton about 1727\u2026 He m. Mrs. Dorothy Whittemore. Ch.\u2014 1, Joseph, b. in Framingham about 1719; 2, Elias, b. in Framingham; 3, Molly\u2026 4, Samuel, b. Jan. 16, 1729; 5, Lydia, b. June 9, 1731.\u201d '+
 'The three books disagree about the children: Bond and Temple put Joseph\u2019s birth at Cambridge on 6 December 1720, Sutton at Framingham about 1719; Sutton adds two children born after the removal that the other two lack; and Sutton calls Temple\u2019s Mary by the name Molly. '+BENE)+'}.\n\n'+
 'On his son Elias the books contradict themselves rather than each other. Bond says at page 307 that Elias \u201csettled in Sud.\u201d \u2014 Sudbury \u2014 and then prints, three pages later, '+
 '\u201cElias Jennison, <b>of Sutton</b>. Inventory of his estate Mar. 4, 1760\u201d, which is the same man and the same year of death. Temple and the Sutton history are right and Bond\u2019s first page is wrong{'+note('Bond, page 307 against page 310, on the same man: \u201csettled in Sud.\u201d and \u201cElias Jennison, of Sutton. Inventory of his estate Mar. 4, 1760, by Isaac Barnard, Esq., Lemuel Chase, and Amos Dunell.\u201d '+
 'Temple, page 608, has Elias \u201csett. in Sutton; d. 1760\u201d, which matches the inventory\u2019s date. '+
 'And the appraiser \u201cAmos Dunell\u201d is the Amos Dwinnel who married Elias\u2019s sister Lydia \u2014 the inventory was appraised in part by the family. '+BOND)+'}.');

/* ---------- ENSIGN SAMUEL JENNISON ---------- */
const nSJdeath=note('The town\u2019s own register of deaths, in the third book of Watertown records, entered between two births: '+
 '\u201c<b>Ensign Samuel Jenison Diceaced oclober : the fiftenth : 1701.</b>\u201d '+
 'So he died on 15 October 1701, and the title Ensign is the town\u2019s own. Bond and Temple both say only \u201cd. Oct., 1701\u201d. '+
 'This also convicts Bond of a misprint: he dates the inventory \u201cOct. 31, 1700, \u00a3383. 1\u201d twelve lines after dating the death to October 1701. '+
 'An inventory cannot precede a death by a year; the final digit has been lost, and the inventory was taken on 31 October 1701, sixteen days after he died. '+WR3+'; '+BOND);

const nSJclerk=note('The correction, and it is a negative that can be demonstrated. This entry called him town clerk of Watertown. '+
 'The third book of Watertown records covers 1686 to 1712, which is his whole adult life there, and prints every clerk\u2019s election. The men chosen are <b>Nathaniel Barsham</b>, <b>Muning Sawin</b> and <b>Ebenezer Prout</b> \u2014 '+
 'for instance \u201cChofen Towne Clarke M[r] Ebenezer Prout\u201d, and later \u201cMunings Sawin chosen town clerk\u201d. '+
 'Samuel Jennison appears in that book only in ordinary capacities: \u201cChofen Cunftabls Samuell Jenefon and Abraham Gale\u201d, and as a surveyor of highways. '+
 'Neither Bond nor Temple calls him town clerk. '+
 'The other claim here, that his estate \u201cwould have made him a rich man\u201d, is also unsupported: the phrase does not occur anywhere in Bond\u2019s <i>Watertown</i>, the Watertown records, Temple\u2019s <i>Framingham</i>, the Sutton history or Savage. '+
 'What the books give is a figure and no comment on it. '+WR3+'; '+BOND);

set('samuelJ2','bio','Of Watertown, born in 1645, the third son of Robert Jennison. He married Judith Macomber on 30 October 1666 and had ten children{'+note('Bond, printed page 307: \u201c(II.) Ensign SAMUEL JENISON, m., Oct 30, 1666, JUDITH MACOMBER, who d. Mar. 1, 1722-3.\u201d '+
 'Temple, page 608, prints the year as 1656, which is impossible \u2014 he was eleven \u2014 and is a misprint for 1666. '+
 'His parentage is documented by his father\u2019s will, dated 15 September 1688 with a codicil of April 1689 and proved 7 October 1690, which \u201cmentions dr. Micael Warren, son-in-law George Reed, <b>son Samuel, whom he calls his third son</b>, and grandsons William and Robert Jenison\u201d. '+
 'Bond adds the puzzle himself: \u201cAlthough he mentions Samuel as his third son, it is not probable that his first and second son survived him or left chil.\u201d '+
 'The two grandsons named are Samuel\u2019s own sons, so the will corroborates the next generation at one remove. '+BOND)+'}. '+
 'He was admitted a freeman on 11 October 1682, and died on 15 October 1701{'+nSJdeath+'}. '+
 'His estate was inventoried at \u00a3383 1s., a substantial Watertown estate for its date, and the inventory was taken sixteen days after his death{'+nSJdeath+'}.\n\n'+
 'Two things this entry used to say have had to come out. It called him town clerk of Watertown, and he was not: the town book for his whole adult life names Nathaniel Barsham, Muning Sawin and Ebenezer Prout as the clerks, '+
 'and enters Jennison as a constable and a surveyor of highways. And it quoted a phrase about his estate making him \u201ca rich man\u201d, which does not appear in Bond, in the Watertown records, in Temple, in the Sutton history or in Savage{'+nSJclerk+'}. '+
 'What is real, and is the town\u2019s own word rather than a genealogist\u2019s, is the title in his death entry: Ensign.');

PROOF.push(['reuben','calebBa','likely','Reuben Barton\u2019s father: two town histories, two answers',
 'The Sutton history says plainly that Reuben Barton who married Olive Jennison in 1770 was \u201cson of Caleb, who was the brother of Edmund\u201d, and that Caleb can be identified, since the Oxford history makes Caleb and Edmund both sons of Samuel Barton the witchcraft deponent. '+
 'But the Oxford history prints Caleb\u2019s children in full and his only Reuben was born in 1731 and died in 1733. The other Reuben Barton of about the right age in that book married Catherine Learned and moved to Belchertown, so he is ruled out. '+
 'Either Caleb had a second Reuben, named again after the first died \u2014 a common enough habit, and Daniels\u2019s Caleb entry is the worst-printed passage in his book, with children listed out of order, so a name may genuinely be missing \u2014 or the Sutton historian guessed. '+
 'The wiring here follows Sutton, because Sutton is where Reuben lived and married and where all his children were born, but it is marked as likely rather than proved. '+
 'There is no Reuben Barton birth in the Sutton register at all, which is consistent with a birth at Oxford or Leicester.',
 []]);
PROOF[PROOF.length-1][5]=[Object.keys(NOTES).filter(k=>/son of Caleb, who was the brother of Edmund/.test(NOTES[k]))[0]];

NEXT.push(['Blodgette\u2019s <i>Early Settlers of Rowley</i>','The authority that would settle Daniel Tenney\u2019s March-or-July birth date and the Stickney questions. Every copy on archive.org is lending-restricted or missing \u2014 four identifiers tried, all stubs. It needs institutional access.','']);
NEXT.push(['Where John B. Blanchard\u2019s \u201cMajor\u201d came from','Temple styles him so once and never explains it; Palmer\u2019s own town lists give him no title at all, and the Sutton history gives no Blanchard one. He was making scythes at Dudley before 1824, so a Worcester County militia commission of the 1810s or 1820s is the likely answer. It needs a Dudley or Webster history, or the Massachusetts militia commission rolls.','']);
NEXT.push(['Caleb Barton\u2019s death at Charlton','Daniels says only \u201cremoved about 1763 to Charlton, where he d.\u201d, with no year, and there is no Charlton town history or register findable on archive.org at all.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(/His works of 1824 were the first factory in Palmer/.test(JSON.stringify(PEOPLE)))bad.push('GUARD: first-factory claim still present');
if(/Town clerk of Watertown\./.test(PEOPLE.samuelJ2.bio))bad.push('GUARD: town clerk claim still present');
if(/would have made him/.test(PEOPLE.samuelJ2.bio)&&!/does not appear/.test(PEOPLE.samuelJ2.bio))bad.push('GUARD: rich man quote unqualified');
if(/A Harvard graduate and militia captain of Rowley\./.test(PEOPLE.philipN.bio))bad.push('GUARD: old Nelson one-liner still present');
if(!/leiftennant|<b>lieutenant<\/b>/.test(PEOPLE.philipN.bio))bad.push('GUARD: Nelson lieutenant correction missing');
['philipN','ruthN','danielT0','elizSt','samuelSt','TjamesDick','TrebeccaL','majJohn','silence','reuben','calebBa','robertJ3','samuelJ2'].forEach(k=>{
 if(String(PEOPLE[k].bio||'').replace(/\{[^}]+\}/g,'').trim().length<400)bad.push('GUARD: '+k+' still thin')});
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
