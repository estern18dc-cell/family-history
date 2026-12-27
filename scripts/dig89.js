const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
['caleb','isaacB','jamesB2','joy','hannahW','stephen1','ambrose','stephen0','marthaIB','elizC'].forEach(k=>{if(!PEOPLE[k])throw new Error('missing key '+k)});

const JAC='Donald Lines Jacobus, <i>History and Genealogy of the Families of Old Fairfield</i>. <a href="https://archive.org/details/isbn_0806312971_1">archive.org</a>';
const JNH='Donald Lines Jacobus, <i>Families of Ancient New Haven</i>, the HINE family, printed pages 745\u2013748. <a href="https://archive.org/details/familiesofancien00jaco_0">archive.org</a>';
const ORCNM='Samuel Orcutt, <i>History of the Towns of New Milford and Bridgewater, Connecticut</i> (Hartford, 1882). <a href="https://archive.org/details/ldpd_11727486_000">archive.org</a>';
const ORCST='Samuel Orcutt, <i>A History of the Old Town of Stratford and the City of Bridgeport</i>, vol. 2. <a href="https://archive.org/details/ahistoryoldtown01conngoog">archive.org</a>';

/* ---------- HANNAH WHEELER ---------- */
const nHW=note('Jacobus, <i>Old Fairfield</i>, printed page 65: \u201cBennett, James. Freeman at Concord, Mass., 1639; rem. to Fairfield 1644, where he d. in 1659. '+
 '<b>Married Hannah Wheeler, dau. of Thomas. She m. (2) Joseph Middlebrook.</b> Inv. Aug. 1659. Widow Hannah; children, Thomas, James, John, Sarah, Hannah. '+
 'Will of Thomas Wheeler of Fairfield, 1654, mentioned son-in-law James Bennett, and Mary, James, Thomas, and John Bennett, children of dau. Hannah. '+
 'Will of Ann Wheeler, 1659, named dau. Hannah and grandchildren Sarah and Hannah Bennett.\u201d '+
 'Both her parents\u2019 wills name her as the mother of the Bennett children, which is as good as this period gets. '+JAC);

const nHWbp=note('Her baptism is a different matter, and Jacobus hedges it himself. Page 663: \u201c<i>The Wheeler Family in America</i>, <b>which we cannot follow implicitly</b> with regard to this Wheeler family, states that Thomas m. at Cranefield, co. Bedford, Eng., 5 May 1613, Ann Halsey; and the baptisms of their children at Cranefield, given below, are from the same source.\u201d '+
 'Then: \u201cAnna, bapt. 20 Feb. 1617; <b>she was, we suppose,</b> the dau. always called Hannah in Fairfield records, who m. (1) James Bennett, and (2) Joseph Middlebrook.\u201d '+
 'A secondary work its own user will not follow implicitly, and a supposition on top of it. '+JAC);

set('hannahW','bio','Married James Bennett of Concord and Fairfield, and after his death in 1659 married Joseph Middlebrook \u2014 and for once the relationship is not a genealogist\u2019s guess but a matter of record on both sides. '+
 'Her father\u2019s will of 1654 names \u201cson-in-law James Bennett\u201d and four Bennett grandchildren as \u201cchildren of dau. Hannah\u201d, and her mother\u2019s will of 1659 names \u201cdau. Hannah\u201d with the granddaughters Sarah and Hannah Bennett{'+nHW+'}.\n\n'+
 'Her second husband also paid out her first husband\u2019s estate to her grown children, and the receipts survive: John Osborn, having married her daughter Sarah, receipted to \u201cfather Joseph Middlebrook\u201d in January 1673; her eldest son Thomas in May 1674; her son James that December; and her daughter Hannah to her brother Thomas in 1677{'+note('Jacobus, <i>Old Fairfield</i>, page 65: \u201cJohn Osborn having married Sarah dau. of James Bennett dec\u2019d, gave receipt 9 Jan. 1673 to <b>father Joseph Middlebrook</b>; witnessed by Thomas Wilson and Hannah Bennett. '+
 'Thomas, eldest son of James dec\u2019d, receipted 15 May 1674 to father Joseph Middlebrook; witnessed by Wm. Hill and John Eggleston. James Bennett receipted to Joseph Middlebrook, 10 Dec. 1674. Hannah Bennett receipted to brother Thomas, 1677.\u201d '+
 '\u201cFather\u201d in these receipts means stepfather. '+JAC)+'}.\n\n'+
 'Her baptism at Cranfield in Bedfordshire on 20 February 1617 is only probable. Jacobus took it from a Wheeler family book he says in the same paragraph that he cannot follow implicitly, and even then wrote \u201cshe was, we suppose, the dau. always called Hannah in Fairfield records\u201d{'+nHWbp+'}. '+
 'Orcutt\u2019s version is weaker still and he was unsure of his own filiation, printing \u201cThomas, son of James <b>(?)</b> and Hannah (Wheeier) Beonit\u201d, and adding a daughter Jane who appears in no document{'+note('Orcutt, <i>Stratford</i>, vol. 2, printed page 1147: \u201cBENNIT, James, of Concord, Mass., and one of the first settlers in Fairfield, Conn., in 1644, m. Hannah, dau. of Thomas Wheeler, of Concord and Fairfield.\u201d '+
 'And page 1148: \u201cThoiinas^ son of James <b>(?)</b> and Hannah (Wheeier) Beonit\u201d \u2014 the question mark is Orcutt\u2019s own, and the mangling the scanner\u2019s. '+ORCST)+'}.');

/* ---------- MISS JOY ---------- */
set('joy','bio','Her first name is genuinely lost: no document names her at all, and Jacobus prints her as a dash \u2014 \u201cMarried (1) abt. 1667, \u2014\u2014\u2014 Joy, dau. of Walter\u201d{'+note('Jacobus, <i>Old Fairfield</i>, printed page 67, under Lt. James Bennett: \u201cBorn at Fairfield abt. 1645, d. there Oct. 1736. <b>Married (1) abt. 1667, \u2014\u2014\u2014 Joy, dau. of Walter.</b> '+
 'Their son Joseph was remembered in will of his uncle Joseph Joy; while their dau. Abigail named a son Joy Bishop.\u201d '+JAC)+'}.\n\n'+
 'Even that much is reached by inference rather than by record, and the argument is worth setting out because it is a good example of how this work is done when the documents are missing. '+
 'Jacobus worked from the 1675 probate of Isaac Joy, which showed a small estate at Milford and Guilford and named \u201cthree brothers and one sister related by the father and mother\u201d, and from Joseph Joy\u2019s will, which left something to a \u201ccousin\u201d \u2014 in that period\u2019s usage, nephew \u2014 named Joseph. '+
 'That Joseph was Lt. James Bennett\u2019s son; and James Bennett\u2019s daughter Abigail named a son Joy Bishop. From which: \u201cWe can therefore place the own sister as wife of James Bennett\u201d{'+note('Jacobus, <i>Old Fairfield</i>, pages 347\u2013348, under \u201cJoy, Walter\u201d: \u201cWalter Joy\u2019s wife at Milford was treated by Winthrop, 1657. We are unable to connect him with the Hingham family, and no relationship is known to Peter Joy of Salem. '+
 'He left little record of himself or family, but for reasons which will presently appear we believe that his wife was Deborah\u2026 '+
 'The first link in the chain of evidence is the too brief record of the estate of Isaac Joy, whose Inv. presented 9 June 1675 showed a small property at Milford and Guilford; he left a mother who lived at Guilford; three brothers and one sister related by the father and mother; and there were two children related by the mother only.\u201d '+
 'And the conclusion, page 348: \u201cLt. James Bennett was father of the Joseph named as cousin [nephew] in Joseph Joy\u2019s will, and Bennett\u2019s dau. Abigail m. and named a son Joy Bishop. <b>We can therefore place the own sister as wife of James Bennett.</b>\u201d '+JAC)+'}. '+
 'Her father\u2019s wife\u2019s name, Deborah, is a reconstruction of Jacobus\u2019s by the same method. So this is a woman identified by her brother\u2019s probate and by a grandson\u2019s forename, and by nothing else.');

/* ---------- LT. JAMES BENNETT ---------- */
set('jamesB2','bio','Born at Fairfield about 1645 and died there in October 1736, in his nineties \u2014 lieutenant, attorney, justice of the peace, and many times deputy for Fairfield{'+note('Jacobus, <i>Old Fairfield</i>, printed page 67: \u201cBorn at Fairfield abt. 1645, d. there Oct. 1736.\u201d '+JAC)+'}. '+
 'His will, made on 2 October 1736 and proved four days later, is the document that holds this part of the tree together: it names his wife Rebecca, his daughters Mary Osborn, Abigail Bishop and Sarah Burritt, the three children of his dead daughter Anna Hawley, a grandson James, '+
 'and his sons Thomas, Jeremiah and Isaac, with Joseph already dead{'+note('Jacobus, <i>Old Fairfield</i>, page 67: \u201cWill of James, Sr., 2 Oct. 1736, proved 6 Oct. 1736; wife Rebecca; daus. Mary Osborn, Abigail Bishop, Sarah Burritt; Sarah, Abiah, and Ann, children of dau. Anna Hawley dec\u2019d; grandson James Bennett; <b>sons Thomas, Jeremiah, Isaac</b>; son Joseph dec\u2019d. '+
 'Capt. James Bennett appealed, 12 Mar. 1736/7. Distribution 7 Apr. 1738; Sarah Bryant(?); heirs of Anna Hawley; Abigail Bishop; Mary Osborn; Capt. Thomas Bennett; heirs of Joseph Bennett; <b>Isaac Bennett</b>; Jeremiah Bennett.\u201d '+
 'One son appealed against it in March 1736/7, and the distribution was not made until April 1738. '+JAC)+'}. '+
 'One of his sons appealed against it, and the estate was not distributed until April 1738.');

/* ---------- ISAAC BENNETT ---------- */
const nIsaac=note('Jacobus, <i>Old Fairfield</i>, printed page 73, the entry in full: \u201cBennett, Isaac, <b>s. of Lt. James</b>. '+
 'Born [say 1685], living (at home of son Gideon) 1762; m. (1) at Stratfield, Mar. 1708, Martha \u2014\u2014\u2014 She was bapt. at Stratfield, 9 Mar. 1712. He m. (2) Sarah \u2014\u2014\u2014, who was living 1762. '+
 '<b>Of Stratfield, he conveyed 1739 to son Caleb, land that belonged to father James Bennett, Esq.; and Caleb, then of New Milford, sold the same property 1742.</b> '+
 'Of Stratford, he conveyed 1746 to sons William of Fairfield and Isaac of Stratford. '+
 'Benjamin of Stratfield conveyed 1738, land bounded east on meadow of father Isaac Bennett, and west on land set to my aunt Abigail wife of James Bishop.\u201d '+
 'Three separate strands of proof: the 1736 will names him a son, the 1738 distribution gives him a share, and his own 1739 deed conveys \u201cland that belonged to father James Bennett, Esq.\u201d '+JAC);

const nIsaacOrc=note('A correction to a book, not to this tree. Orcutt makes Isaac the son of a different and unrelated man: \u201cIsaac, 2d, son of Isaac Bennet, [1]st, m. Martha \u2014\u2014\u2014, May, 1708\u201d, '+
 'and in that other Isaac\u2019s child list prints the filiation with his own question mark \u2014 \u201ca. Isaac, <b>probably. (?)</b>\u201d '+
 'Jacobus heads the other family \u201cBennett, Isaac. <b>Not related, so far as records show, to the James Bennett family.</b> Born abt. 1650, d. 23 May 1720 ae. abt. 70 (g. s., Shelton)\u201d, '+
 'and abstracts his will: \u201cWill 11 Jan. 1714/5, proved 1 July 1720; son Nathan; daus. Sarah Wheeler, Mercy Davis, Elizabeth Price; daus. Mary and Hannah, bed and furniture and \u00a310 apiece; wife Elizabeth.\u201d '+
 '<b>There is no son Isaac in it.</b> Orcutt\u2019s question mark was well placed and his filiation should be discarded. '+
 'The two books also differ on the month of the marriage: Jacobus March 1708, Orcutt May. '+JAC+'; '+ORCST);

set('isaacB','bio','Of Stratfield, now part of Bridgeport, born about 1685 and still living in 1762, by then in the house of his son Gideon; his second wife Sarah was alive that year too{'+nIsaac+'}. '+
 'No death date is recorded for him anywhere. He married Martha at Stratfield in March 1708.\n\n'+
 'That he was Lt. James Bennett\u2019s son is proved three ways over: his father\u2019s will of 1736 names \u201cson\u2026 Isaac\u201d, the distribution of 1738 gives Isaac Bennett a share, and his own deed of 1739 conveys to his son Caleb \u201cland that belonged to father James Bennett, Esq.\u201d{'+nIsaac+'}. '+
 'This matters because Orcutt\u2019s history of Stratford makes him the son of an entirely different Isaac Bennett of Stratford, whom Jacobus heads \u201cNot related, so far as records show, to the James Bennett family\u201d, and whose will names a son Nathan and five daughters and no Isaac at all{'+nIsaacOrc+'}.\n\n'+
 'A warning for anyone working in these records: from 1731 there were at least three grown Isaac Bennetts about Stratford, Stratfield and Fairfield at once \u2014 this one, his own son Lt. Isaac baptised in 1711 and dead at Easton in 1791 in his eighty-second year, and the unrelated Stratford family\u2019s. '+
 'Any undated Isaac Bennett record between about 1735 and 1768 could belong to either of the first two.');

/* ---------- MARTHA ---------- */
set('marthaIB','bio','Married Isaac Bennett at Stratfield in March 1708, and her surname is not recorded \u2014 Jacobus prints a dash and Orcutt prints a dash{'+nIsaac+'}. '+
 'Nor is her death.\n\n'+
 'The one personal thing in the record is that she was baptised at Stratfield on 9 March 1712, four years after her wedding and after the birth of two children: '+
 'an adult baptism, which in a Connecticut parish of that date usually means she was owning the covenant in order to have her own children christened{'+nIsaac+'}. '+
 'Six children of hers are baptised at Stratfield between 1708 and 1717, and the youngest, Mercy, born about 1721, lived to ninety-eight and has a gravestone to prove it{'+note('Jacobus, <i>Old Fairfield</i>, pages 73\u201374, children of Isaac by his first wife, all baptised at Stratfield: William 26 December 1708, Isaac 4 March 1711, Benjamin 19 April 1713, <b>Caleb 9 February 1716</b>, Martha 24 November 1717, '+
 'and \u201cMercy, b. abt. 1721, d. at Stratfield, 5 Mar. 1819 ae. 98 (g. s.).\u201d '+JAC)+'}.');

/* ---------- CALEB BENNETT ---------- */
const nCaleb=note('Jacobus, <i>Old Fairfield</i>, printed page 73: \u201cCaleb, <b>bapt. 9 Feb. 1716</b>, d. at New Milford, 24 Mar. 1790 in 75 yr. (g. s.); '+
 'm (1) at New Milford, 13 June 1746, Abigail Fowler, b. abt. 1727, d. 24 Nov. 1771 in 45 yr. (g. s.); m. (2) Sarah \u2014\u2014\u2014.\u201d '+
 'Orcutt\u2019s New Milford, page 651: \u201cBENNETT, Caleb, b. 1715; m. Abigail Fowler, June 13, 1746, and <b>settled in N. M. about the same time</b>, east of and near \u201cWaraumaugs Meadow,\u201d where he was residing in Aug., 1751; this was in Lower Merryall.\u201d '+
 'The 1742 date used here comes from neither of those sentences but from a deed: Jacobus\u2019s \u201cCaleb, <b>then of New Milford</b>, sold the same property 1742\u201d. '+
 'A deed calling him of New Milford in 1742 is better evidence of when he got there than Orcutt\u2019s \u201cabout the same time\u201d as a 1746 wedding \u2014 but it is a Stratfield land record, not a New Milford one, and that is worth saying. '+JAC+'; '+ORCNM);

set('caleb','bio','Baptised at Stratfield on 9 February 1716 and died at New Milford on 24 March 1790 in his seventy-fifth year. '+
 'He married Abigail Fowler at New Milford on 13 June 1746 and settled east of Waramaug\u2019s Meadow in Lower Merryall, where he was living in August 1751{'+nCaleb+'}. '+
 'The date this entry gives for the move, 1742, is not from any New Milford record: it rests on a Stratfield land deed in which he is already \u201cof New Milford\u201d when he sold the property his father had conveyed to him three years before. '+
 'That is better evidence than the town history\u2019s vaguer \u201cabout the same time\u201d as his marriage, and it is a different kind of evidence, so it is worth knowing which is which{'+nCaleb+'}.\n\n'+
 'He held office in his adopted town. In December 1776 he was one of those appointed to New Milford\u2019s Committee of Inspection and Correspondence, with William Cogswell, Abel Hine and Capt. Sherman Boardman. '+
 'In April 1779 the church chose him one of a committee \u201cto assist the pastor in examining persons who are inclined to renew the covenant\u201d. '+
 'And in March 1780 the town put him on a committee to \u201cview the circumstances of the bridge in building across Still River near Capt. Ruggles\u2019 Iron Works\u201d{'+note('Orcutt, <i>New Milford</i>: page 217 for the Committee of Inspection and Correspondence \u201cappointed in December, 1776\u201d, which includes \u201cMr. Caleb Bennett\u201d; '+
 'page 187, quoting the church book, \u201cApril 1, 1779. At a church meeting duly notified, it was agreed that a committee should be chosen to assist the pastor in examining persons who are inclined to renew the covenant before their desire is proposed, when the Deacons, Capt. Nathaniel Batchford, Capt. Sherman Boardman, Mr. Reuben Booth, Capt. Elizur Warner, <b>Mr. Caleb Bennett</b>, and Mr. David Hitchcock were chosen for the above purpose\u201d; '+
 'and page 463, \u201cThe town voted, March 13, 1780, that a committee consisting of <b>Caleb Bennitt</b>, George Smith, and Amos Northrop, should \u2018view the circumstances of the bridge in building across Still River near Capt. Ruggles\u2019 Iron Works and make report of their opinion.\u2019\u201d '+
 'His son Caleb was born 21 October 1758 and came of age only in October 1779, so the 1776 and April 1779 entries must be the father\u2019s; the 1780 one is in principle ambiguous and almost certainly his too. '+ORCNM)+'}.\n\n'+
 'Twelve children are recorded, two of whom served in the Revolution \u2014 Samuel \u201csaid to have been Captain\u201d and James \u201ca Lieutenant\u201d. '+
 'Orcutt prints no gravestone for Caleb or Abigail; Jacobus cites one for each, presumably at Lower Merryall, which Orcutt did not transcribe.');

/* ---------- STEPHEN HINE THE SHOEMAKER ---------- */
set('stephen0','dates','b. 1663');
set('stephen0','bio','Born at Milford on 25 October 1663, the son of Thomas and Elizabeth, and married Sarah Bristol, daughter of Henry and Lydia (Brown) Bristol of New Haven{'+note('Jacobus, <i>Families of Ancient New Haven</i>, printed page 745, opening the HINE family: \u201cfam. 1. <b>Stephen, s. of Thomas &amp; Elizabeth of M, b 25 Oct 1663 MV</b>; m Sarah da. Henry &amp; Lydia (Brown) Bristol, b 1668 NHV.\u201d '+
 '(M = Milford, V = vital records, NH = New Haven.) '+JNH)+'}.\n\n'+
 'The trade this entry gives him comes from one book only. Jacobus records no trade for him at all; Orcutt\u2019s New Milford says \u201cStephen, son of Thomas Hine, lived in Milford\u2026 <b>He was a shoemaker</b>\u201d, and Savage\u2019s whole notice of the family is the sentence \u201cHINE, THOMAS, Milford 1646. There the name contin.\u201d \u2014 so there is no third opinion{'+note('Orcutt, <i>New Milford</i>, printed page 712: \u201c7. Stephen, son of Thomas Hine, lived in Milford; had a list in 1712 of [\u00a3]101.05. <b>He was a shoemaker.</b>\u201d '+
 'Two cautions about that sentence. The rate-list figure is mangled in the scan and cannot be checked from the text against the right man, so it is left out here rather than repeated. '+
 'And the child list that follows is set in two columns and badly garbled \u2014 \u201cAlexander, 10, 179S\u201d is a wrecked \u201cb. Feb. 10, 1698\u201d, which Jacobus gives correctly as \u201cAlexander, b 10 Feb 1698, d 6 Mar 1767\u201d. '+ORCNM+'; '+JNH)+'}. '+
 'That he was Thomas\u2019s son is as close to certain as an unquoted will gets: Orcutt says Thomas \u201cby will dated 1694, remembered, among several children, Stephen\u201d, and Jacobus says the same, but neither prints the abstract.');

/* ---------- AMBROSE HINE ---------- */
set('ambrose','bio','Of Woodbridge \u2014 then the parish of Amity \u2014 and he made his will in 1749; it was proved in 1750{'+note('Orcutt, <i>New Milford</i>, printed page 712: \u201c15. Ambrose, son of Stephen Hine, m. Sarah \u2014\u2014\u2014. <b>His will was dated 1749, and proved in 1750.</b>\u201d '+
 'Jacobus, page 745: \u201c1 Ambrose, d 1750; res. Wd\u201d. Neither prints the will itself, and since he lived at Woodbridge it is in the New Haven probate district, which is not available in print from here. '+ORCNM+'; '+JNH)+'}.\n\n'+
 'His wife was Sarah Raper, daughter of Thomas and Martha Raper, born at Boston on 30 September 1697 \u2014 a Boston match, which is unusual in this family and is the reason the marriage is doubly recorded and doubly dated. '+
 'Jacobus prints both dates without choosing between them: the Boston register says 6 February 1716, the Milford register 1717{'+note('Jacobus, <i>Families of Ancient New Haven</i>, page 745: \u201c1 Ambrose, d 1750; res. Wd; <b>m 6 Feb 1716 Boston[V], 1717 (at Boston) MV</b> \u2014 Sarah da. Thomas &amp; Martha Raper, b 30 Sep 1697 Boston[V].\u201d '+
 'Two record sets, two years, and Jacobus leaves the contradiction standing. Orcutt does not know her surname at all, printing only \u201cm. Sarah \u2014\u2014\u2014\u201d. '+JNH)+'}. '+
 'Orcutt did not know her surname at all.\n\n'+
 'Seven children are recorded, and the sibship contains two Ambroses and two Sarahs \u2014 the elder Ambrose died without issue and the younger married Sarah Terrill in 1749, so the names are a standing trap{'+note('Jacobus, page 745: Ambrose b. 30 January 1719 \u201cd s. p.\u201d (without issue); Stephen b. about 1721; Martha baptised 10 May 1724; Ambrose baptised 26 June 1726; Charles baptised 28 September 1729, died 18 December 1791 aged 62; Sarah baptised 31 October 1731, died without issue; and Sarah baptised 2 July 1738 at Derby, married Nathan Ford 18 October 1756. '+
 'Naming a later child after one who died, or after one who was expected to, is ordinary for the period and the reason so many colonial sibships appear to contain duplicates. '+JNH)+'}.');

/* ---------- STEPHEN HINE I ---------- */
set('stephen1','bio','Born about 1721 and died at Woodbridge on 11 September 1791 in his seventy-first year; the 1790 census gives his household as one man over sixteen, two under, and six females{'+note('Jacobus, <i>Families of Ancient New Haven</i>, printed page 745: \u201cStephen, b c. 1721, d 11 Sep 1791 \u00e6. 70 Wd[T2]; <b>Census (Wd) 1-2-6</b>; m (1) 26 Jan 1749 WdC\u2014 Elizabeth da. John &amp; Deborah (Thomas) Carrington, bp 29 Mar 1730 NHC[1], d 20 May 1755 \u00e6. 26 WdT2; '+
 'm (2) Patience da. John &amp; Obedience (Sperry) Horton, b 9 May 1728 NHV, d 24 Dec 1769 \u00e6. 41 WdT2; m (3) 19 May 1773 WdC \u2014 Susanna da. Peter &amp; Elizabeth (Hale) Smith, b 20 Sep 1736 NHV, d 22 Nov 1810 \u00e6. 74; she m (2) Phinehas Peck.\u201d '+
 '(Wd = Woodbridge, C = church record, T2 = the second series of tombstone transcripts.) '+JNH)+'}. '+
 'He married three times and buried two wives: Elizabeth Carrington, who died at twenty-six in 1755; Patience Horton, who died at forty-one in 1769; and Susanna Smith, who outlived him and married Deacon Phineas Peck.\n\n'+
 'What he did for a living survives only as tradition, and Orcutt labels it so: \u201cTradition says, while living in Milford <b>he built for John Treat the first frame house ever built in Bridgewater</b>, then a part of New Milford, '+
 'and received his pay in common land, which he afterwards gave to his son Stephen\u201d{'+note('Orcutt, <i>New Milford</i>, printed page 712. '+
 'If it is true he was a housewright, and the land he was paid in is how his son came to be clearing Candlewood Mountain a generation later. '+
 'Orcutt also garbles his own numbering four lines on, heading an entry \u201c21. Stephen, 2d, son of Stephen and Elizabeth Pline\u201d where 21 should be 24 and \u201cPline\u201d is Hine, and lists all nine children as if by Elizabeth \u2014 Jacobus divides them correctly between the three wives. '+ORCNM)+'}. '+
 'If so he was a housewright, and the land he took in payment is how his son came to be clearing Candlewood Mountain.');

/* ---------- ELIZABETH CARRINGTON: the six-month problem ---------- */
set('elizC','bio',String(PEOPLE.elizC.bio)+'\n\n'+
 'One more thing should be said about that wedding date, since this entry was corrected once already. '+
 'Orcutt gives the marriage as 26 January 1744 and Jacobus as 26 January 1749 \u2014 same day, same month, five years apart \u2014 and 1744 is impossible, because she was thirteen. '+
 'But 1749 is not clean either: her first child Philena was born on 30 July 1749, about six months after a January wedding. '+
 'That may simply be the fact, and often was; it may also mean one of the two dates is misread. It cannot be settled without the Woodbridge church book itself{'+note('Jacobus, <i>Families of Ancient New Haven</i>, page 745 for the marriage \u201c26 Jan 1749 WdC\u201d, and page 747 for the eldest child: \u201cfam. 2. Stephen &amp; Elizabeth (Carrington) Hine: 1 <b>Philena, b 30 July 1749</b>, bp 10 Sep 1749 WdC\u201d. '+
 'Against Orcutt, <i>New Milford</i>, page 712: \u201cm. Elizabeth Carrington, dau. of John, of Amity (afterwards Woodbridge), <b>Jan. 26, 1744</b>\u201d. '+
 'If the church book means 26 January 1748/9, as it probably does, the interval is the same six months. '+
 'The two books also disagree on her age at death, Jacobus reading \u00e6. 26 on the stone and Orcutt 25; either puts her birth in 1728\u201330 and makes 1744 impossible. '+JNH+'; '+ORCNM)+'}.');

PROOF.push(['isaacB','jamesB2','ok','Isaac Bennett\u2019s father, and a book to discard',
 'Orcutt\u2019s history of Stratford makes Isaac Bennett of Stratfield the son of a different Isaac Bennett, and marks his own filiation with a question mark. '+
 'Jacobus heads that other family \u201cNot related, so far as records show, to the James Bennett family\u201d, and prints its head\u2019s will of January 1714/15: it names a son Nathan, five daughters and a wife Elizabeth, and no Isaac. '+
 'The true descent is documented three times over. Lt. James Bennett\u2019s will of 2 October 1736 names \u201csons Thomas, Jeremiah, Isaac\u201d; the distribution of 7 April 1738 gives Isaac Bennett a share; '+
 'and Isaac\u2019s own deed of 1739, conveying land to his son Caleb, describes it as \u201cland that belonged to father James Bennett, Esq.\u201d \u2014 which is the same deed that puts Caleb in New Milford by 1742. '+
 'Orcutt\u2019s question mark was well placed and his answer should not be followed.',
 [nIsaac,nIsaacOrc]]);

NEXT.push(['The Woodbridge church book','It would settle the Hine\u2013Carrington marriage date, where Orcutt reads January 1744 and Jacobus January 1749 and the first child arrives six months after the later date. Jacobus cites it as \u201cWdC\u201d but does not quote it; it is not in print anywhere reachable from here.','']);
NEXT.push(['Ambrose Hine\u2019s will of 1749','Both Orcutt and Jacobus know it exists and neither prints a word of it. He lived at Woodbridge, so it is in the New Haven probate district, whose volumes are not online.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(/^Settled at Lower Merryall, New Milford, by 1742\.$/.test(PEOPLE.caleb.bio))bad.push('GUARD: old Caleb one-liner still present');
if(/^Shoemaker of Milford\.$/.test(PEOPLE.stephen0.bio))bad.push('GUARD: old Stephen one-liner still present');
if(/101\.05/.test(JSON.stringify(PEOPLE).replace(/cannot be checked[^"]*/g,'')))bad.push('GUARD: unverified rate figure used as fact');
if(!/six months/.test(PEOPLE.elizC.bio))bad.push('GUARD: Carrington interval note missing');
['hannahW','joy','jamesB2','isaacB','marthaIB','caleb','stephen0','ambrose','stephen1'].forEach(k=>{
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
