const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const BURT1='Henry M. Burt, <i>The First Century of the History of Springfield: The Official Records from 1636 to 1736</i>, vol. 1 (Springfield, 1898). <a href="https://archive.org/details/firstcenturyofhi01spri">archive.org</a>';
const BURT2='Burt, <i>The First Century of the History of Springfield</i>, vol. 2 (Springfield, 1899). <a href="https://archive.org/details/firstcenturyofhi021899spri">archive.org</a>';
const MGEN='<i>Genealogy of the Merrick\u2013Mirick\u2013Myrick Family of Massachusetts, 1636\u20131902</i> (Cambridge, 1902). <a href="https://archive.org/details/genealogyofmerri00merr">archive.org</a>';
const BVR='<i>Vital Records of Brimfield, Massachusetts, to the Year 1850</i> (Boston, 1931). <a href="https://archive.org/details/vitalrecordsofbr00newe_0">archive.org</a>';
const LARNED='Ellen D. Larned, <i>History of Windham County, Connecticut</i>, vol. 1 (Worcester, 1874). <a href="https://archive.org/details/historyofwindham01larn">archive.org</a>';
const LOCKW='<i>Descendants of Robert Lockwood</i> (Philadelphia, 1889). <a href="https://archive.org/details/descendantsofrob00inhold">archive.org</a>';
const NEHGR='Robert Battle, \u201cAncestors of James Beard, Husband of Widow Martha Beard of Milford, Connecticut\u201d, <i>The New England Historical and Genealogical Register</i> 179 (Winter 2025), pp. 47\u201372.';

/* ---------- CAPT. JOHN MERRICK ---------- */
const nCJ=note('The 1902 Merrick genealogy, printed page 269: \u201c2. Captain John, son of (Thomas) and Elizabeth (Tilley) Merrick, born Nov. 9, 1658, at Springfield, Mass. '+
 'Married 1st, Feb. 11, 1687, Mary Day, daughter of Thomas and Sarah Day. She died April 29, 1723, and Captain John married, 2nd, Widow Rebekah Stebbins, Jan. 14, 1725. She died July 14, 1747. '+
 'Captain John was a man of some means, and influential in the settlement; <b>was chosen selectman eight times between 1699 and 1722</b>, and held many other minor offices in the community. '+
 'His name appears many times in the early records of the town. As his title indicates he was captain of the local military company. '+
 '<b>He died April 10th, 1748, and was buried in the Old Agawam cemetery.</b>\u201d '+
 'Burt adds that he died \u201cin his 90th year\u201d, and Savage that \u201cJohn had 13 ch. of wh. nine liv.\u201d '+MGEN+'; '+BURT2);

const nSel=note('The eight years can be counted. Burt\u2019s first volume prints the selectmen chosen every year, and he is in the list for 1699, 1705, 1707, 1709, 1712, 1714, 1717 and 1722 \u2014 eight exactly, as the genealogy says. '+
 'The 1699 entry reads \u201c1699.\u2014 Isaac Colton. John Hitchcock. Samuel Bli.ss. Sr.. Joseph Stebbins. <b>John Alyrick</b>.\u201d \u2014 the scanner\u2019s \u201cAlyrick\u201d for Myrick, which is why a search for Merrick in that year finds nothing. '+
 'Burt\u2019s index for the second volume gives him eight selectman references and eight as town treasurer besides. '+BURT1+'; '+BURT2);

const nRank=note('The town records date his commissions to the year. At the annual meeting of 11 March 1712 he is plain \u201cJohn Mirrick\u201d, chosen town treasurer. '+
 'A year later, at the meeting of 10 March 1712/13: \u201cthe Town Treasurer Chosen was <b>Lent</b> John Mirrick\u201d \u2014 \u201cLent\u201d is the scanner reading \u201cLeut\u201d, and the volume renders the word as Lent, Leint, Leiut, Liut and Leutt in turn. '+
 'He is still Lieutenant in the spring of 1722, and first appears as \u201cCapt John Mirick\u201d on the court-house committee. '+
 'So: a lieutenancy granted in the last year of Queen Anne\u2019s War, between March 1711/12 and March 1712/13, and a captaincy in 1722. '+
 'No muster roll, commission or campaign record for him has been found in any source reachable from here, and neither title attaches to King William\u2019s War. '+BURT2);

const nWolf=note('His earliest appearance in the records, at twenty-three. Burt vol. 1, printed pages 439\u2013440: \u201cFeb: 3 1681: The Constable Joseph Stebbein Informes of a wolfe killed by mr Samuel Glover &amp; Samll Bliss the Third: '+
 'as also of <b>Two wolves killed by Benjamin Sebbein &amp; In\u00b0 Mirrick</b>\u2026 Febr. 7: [16]81: also one wolfe more was killed by Ben. Stebbein &amp; Jn\u00b0 Mirrick: also one wolfe by Edward Stebbein: '+
 'Feb. 10. march 28 82. one wolf more killed by Benj. Stebins &amp; Jn\u00b0 Mirricke: 81.\u201d Four wolves in two months, and the bounty paid out of the town rate. '+BURT1);

set('captJohn','bio','Born at Springfield on 9 November 1658, the eighth child of Thomas Merrick and his second wife Elizabeth Tilley, and died there on 10 April 1748 in his ninetieth year, buried in the old Agawam burying-ground{'+nCJ+'}. '+
 'He married Mary Day on 11 February 1687 and, two years after her death, the widow Rebecca Stebbins in January 1725 \u2014 a Colton by birth, the daughter of Isaac Colton and Mary Cooper, and so a cousin by marriage{'+note('Burt vol. 2, printed page 549, among the children of Isaac Colton and Mary (Cooper) Colton: \u201cRebecca, b. June 20, 1681, m. Joseph Stebbins, and second, Capt. John Merrick.\u201d '+
 'The Merrick genealogy and Burt both call her simply \u201cWidow Rebekah Stebbins\u201d; her maiden name has to be got from the Colton family. '+BURT2)+'}.\n\n'+
 'Eight times a selectman between 1699 and 1722, and the years can be counted off in the town\u2019s own lists: 1699, 1705, 1707, 1709, 1712, 1714, 1717, 1722{'+nSel+'}. '+
 'He was also town treasurer eight years, an overseer of the poor, and a trustee of the Springfield town bank into the 1720s{'+nSel+'}. '+
 'His military titles can be dated almost to the month \u2014 lieutenant by March 1712/13, captain by 1722 \u2014 though no muster roll has been found to say what, if anything, he did with either{'+nRank+'}.\n\n'+
 'He first appears in the records at twenty-three, collecting wolf bounties: four wolves killed with Benjamin Stebbins between February and March 1681/2, each one informed of by the constable and paid for out of the town rate{'+nWolf+'}. '+
 'In 1685 he walked the town bounds to mark the line at the pine tree \u201cto be marked O. O. North &amp; South\u201d, and as overseer of the poor in 1713 he was reimbursed \u201cTwelve Shillings for Two Sherts for James Osborn: &amp; for paper Twenty pence\u201d{'+note('Burt vol. 2, pages 176 and 397. The bounds entry: \u201cWhen Samll Marshfeild Rolland Thomas Samll Terrey &amp; Joseph Stebbins In Jn\u00b0 Hitchcocks Roome, &amp; John Merricke In Josiah Leonards Roome went out to o[u]r East Bounds, to take the Line at the Pine Tree last named to be marked O. O. North &amp; South\u201d. '+BURT2)+'}. '+
 'He appears on the 1738 tax list at seventy-nine, on the east-side constable\u2019s list and not on the Longmeadow one, so in spite of what has been said here he did not live at Longmeadow \u2014 his daughter married into it{'+note('Mason A. Green, <i>Springfield, 1636\u20131886</i> (Springfield, 1888), printed page 219, Constable John Munn\u2019s list: \u201cWidow Ruth Ingersoll, Samuel Marshfield, <b>Capt. John Mirrick</b>, Thomas Mirrick, Jr., Thomas Mirrick, David Mirrick, Moses Mirrick.\u201d '+
 'Longmeadow is Constable Colton\u2019s separate list at page 221, where his son-in-law William Colton appears and he does not. '+
 'Green also prints the roll of those in full communion with the first parish between 1736 and 1738, and it has \u201cMirrick, Mrs. Capt.\u201d and no Capt. Mirrick \u2014 his wife was a member and, on this evidence, he was not. '+
 '<a href="https://archive.org/details/springfield1636100ingree">archive.org</a>')+'}.\n\n'+
 'No will or inventory survives for him that can be reached: Springfield lay in Hampshire County until 1812, and no Hampshire probate volume is online.');

/* ---------- MARY DAY ---------- */
set('maryDay','dates','1666\u20131723');
set('maryDay','bio','Born at Springfield on 15 December 1666, married Capt. John Merrick on 11 February 1687, and died on 29 April 1723{'+nCJ+'}. '+
 'Burt\u2019s list of the children of Thomas Day and Sarah Cooper has her plainly \u2014 \u201cMary, b. December 15, 1666, m. John Merrick\u201d \u2014 and Savage gives the same birth independently{'+note('Burt vol. 2, printed page 558 (children of Thomas Day and Sarah Cooper): \u201cMary, b. December 15, 1666, m. John Merrick.\u201d '+
 'James Savage, <i>A Genealogical Dictionary of the First Settlers of New England</i>, vol. 2, page 27, under DAY: \u201cMary, 15 Dec. 1666\u201d. '+
 'And Burt vol. 2, page 605: \u201cJohn Merrick, son of Thomas and Elizabeth, married Mary Day, daughter of Thomas and Sarah, February 11, 1687.\u201d '+BURT2+'; <a href="https://archive.org/details/genealogicaldic02savarich">archive.org</a>')+'}.\n\n'+
 'All thirteen of her husband\u2019s children were hers; he married again two years after her death and had none by the second wife. '+
 'Burt introduces the list \u201cHis children, all by his first wife, were:\u2014\u201d and the Merrick genealogy \u201cChildren, all by first wife\u2014\u201d, and Savage counts thirteen of whom nine lived{'+nCJ+'}. '+
 'One of them drowned in the great river on 19 September 1699, and the two books cannot agree which: the genealogy says a daughter Mary born in 1694, Burt a son Thomas born in 1690. '+
 'Burt is to be preferred, because the genealogy lists <i>two</i> daughters named Mary both born on 24 July 1694, one drowned in 1699 and the other married in 1717, and omits the son Thomas altogether{'+note('<i>Genealogy of the Merrick\u2013Mirick\u2013Myrick Family</i>, page 269, children of John and Mary: \u201cii. Mary, b. Julv 24, 1694; drowned in the \u2018great river\u2019, Sept. 19, 1699\u2026 iv. Mary, b. July 24, 1694; m. Jan. 1717, William Colton.\u201d '+
 'Against Burt vol. 2, page 605: \u201cThomas, b. June 9, 1690, drowned September 19, 1699\u2026 Mary, b. July 24, 1694, m. William Colton.\u201d '+
 'The genealogy\u2019s reading needs two daughters of the same name born on the same day; Burt\u2019s needs none. '+
 'They also differ on Samuel (3 March 1695 against 21 March 1696) and Elizabeth (1 November 1697 against 1 November 1698). '+MGEN+'; '+BURT2)+'}.\n\n'+
 'Nothing of her own survives \u2014 no land, no office, no court appearance, no church admission.');

/* ---------- SARAH COOPER ---------- */
set('sarahDay','dates','1726');
set('sarahDay','bio','Married Thomas Day at Springfield on 27 October 1659 and outlived him by fifteen years less five weeks \u2014 he died on 27 December 1711 and she on 21 November 1726{'+note('Burt vol. 2, printed page 558: \u201cThomas Day, son of Robert Day of Hartford, married Sarah Cooper, daughter of Lieut. Thomas Cooper, who was born before her father came to Springfield. '+
 'He died December 27, 1711, and his widow died November 21, 1726.\u201d '+
 'Page 555, among the children of Lieut. Thomas Cooper: \u201cSarah, b. before coming here, m. Thomas Day, October 27, 1659.\u201d '+
 'Savage vol. 2, page 27, independently: \u201cTHOMAS, Springfield 1658, s. of Robert of Hartford, m. 27 Oct. 1659, Sarah, d. of Lieut. Thomas Cooper\u2026 He was freem. 1668, and d. 27 Dec. 1711, and the wid. surv. to 21 Nov. 1726.\u201d '+BURT2)+'}. '+
 'She has no birth record because she was born before her father reached Springfield in 1643, and Burt says as much.\n\n'+
 'Her father was Lt. Thomas Cooper, killed by the Indians on 5 October 1675, the day Springfield was burned. '+
 'Her mother is a problem: Burt names her \u201cSarah \u2014\u2014\u201d and then, on the same page, raises the possibility that she was a Slye, on the strength of a Maryland will leaving land to \u201cmy nephews Timothy and Thomas Cooper, both of Springfield in New England\u201d{'+note('Burt vol. 2, printed page 553, contradicting himself within a few lines: \u201cThomas Cooper, frequently mentioned in the records as Ensign or Lieut. Thomas, married before he came here Sarah \u2014\u2014.\u201d '+
 'Then: \u201cIt has been inferred that Thomas Cooper\u2019s wife was before marriage Mary Slye. In the 50th volume, page 355, of the Historical and Genealogical Register, is the will of Capt. Robert Slye of Bushwood, St. Mary\u2019s County, Md., in which under certain contingencies he deeded lands to \u2018my nephews Timothy and Thomas Cooper, both of Springfield in New England.\u2019 '+
 'Captain Slye may have married a sister of Lieut. Thomas Cooper. If not, then Thomas\u2019s wife was a Slye.\u201d '+
 'Burt\u2019s own \u201cif not\u2026 then\u201d is the whole of the argument. '+BURT2)+'}. '+
 'He offers it as a guess and it should be left as one.\n\n'+
 'That she was Thomas Cooper\u2019s daughter rests on Burt and Savage agreeing independently, not on a document: Cooper died intestate and his estate papers are in the Hampshire County probate records, which are not online.');

/* ---------- MARY MANN ---------- */
set('maryMann','bio','First wife of Benjamin Merrick of Brimfield and the mother of Reuel; she has no dates, no parents and no marriage record anywhere that can be reached{'+note('<i>Genealogy of the Merrick\u2013Mirick\u2013Myrick Family</i>, printed page 277: \u201c23. Benjamin, son of (Benjamin, John, Thomas) and Mercy (Hoar) Merrick, born Feb. 3, 1754, at Brimfield, Mass. '+
 '<b>Married, 1st, Mary Mann; she died, and Benjamin married, 2nd, Lovina Ewing, from Wales.</b>\u201d No date, no place, no parents. '+
 'Page 287 confirms the descent: \u201c50. Reuel, son of (Benjamin, Benjamin, John, Thomas) and <b>Mary (Mann) Merrick</b>, born March 21, 1780, at Brimfield, Mass.\u201d '+MGEN)+'}.\n\n'+
 'She is not in the printed Brimfield vital records at all. The Merrick marriages there run from \u201cBenja[min] and Marcy Hoar, Nov. 9, 1748\u201d to 1799 with no Benjamin and Mary between them, '+
 'and the only Mann in the whole volume is a stillborn child of 1824{'+note('<i>Vital Records of Brimfield</i>, marriages pages 216\u2013217 (MERRICK) and the births, marriages and deaths under MANN. '+
 'Note that the index merges surnames: \u201cMAN (see Mun)\u201d and \u201cMUNN (see Mun)\u201d, so a Brimfield Mann is a Mun or Munn. '+
 'There is a Mary Mun of Brimfield, daughter of Benjamin and Rebekah, born 1 October 1749, and Reuel named his eldest son Eli Munn Merrick \u2014 both consistent with a Munn grandmother and neither evidence of one. '+
 'She would also have been five years older than her husband. '+BVR)+'}.\n\n'+
 'What can be fixed is when she died. Her youngest recorded child was born in November 1782, and her husband\u2019s second wife bore him a son on 13 March 1793, so she died between late 1782 and 1792{'+note('<i>Genealogy of the Merrick\u2013Mirick\u2013Myrick Family</i>, page 287: \u201c51. Benjamin, son of (Benjamin, Benjamin, John, Thomas) and <b>Lovina (Ewing)</b> Merrick, born March 13, 1793.\u201d '+
 'Her husband and his second wife are both in the Brimfield deaths, page 307: \u201cBenjamin (Merick), Oct. 25, 1811, in 59th y., [on stone beside that of Levina]\u201d and \u201c\u2014\u2014, wid. Benj[amin], June 6, 1837, a. 77. [Levina\u2026]\u201d. '+MGEN+'; '+BVR)+'}. '+
 'Her identity is not established, and the surname alone is what the genealogy gives.');

/* ---------- SUSANNA LOCKWOOD ---------- */
const nSusL=note('Three books and three answers. Donald Lines Jacobus, <i>History and Genealogy of the Families of Old Fairfield</i>, printed page 380: \u201cMarried Susannah, <b>prob. dau. of Richard Norman of Salem</b>, Mass. She m. (2) Jeffrey Ferris.\u201d '+
 'Savage, vol. 3, page 105, gives no maiden name at all: \u201cby w. Susanna had Jonathan, b. 10 Sept. 1634\u2026 His wid. Susanna m. Jeffry Ferris, and was d. May 1661.\u201d '+
 '<i>Descendants of Robert Lockwood</i> prints empty parentheses on page after page: \u201cSon of Robert and Susannah ( ) Lockwood\u201d. '+
 'Jacobus\u2019s guess is unsupported \u2014 Savage\u2019s own entry for Richard Norman of Salem names no Susanna. '+
 'The books also disagree about when she died: Savage says May 1661, the Lockwood genealogy \u201cdied at \u2018Grinwich\u2019 Dec. 23d, 1660\u201d, and Jacobus gives no date. '+
 '<a href="https://archive.org/details/isbn_0806312971_1">archive.org</a>; <a href="https://archive.org/details/genealogicaldic03savarich">archive.org</a>; '+LOCKW);

const nWitch=note('<i>Descendants of Robert Lockwood</i>, printed page 6: \u201c<b>Deposition of Susan Lockwood.</b> Susan Lockwood, wife of Robert Lockwood, May 13th, 1654, gave evidense in a witch case, at a court held at New Haven, Connecticut, '+
 'and stated that <b>she was present when goodwife Knapp was hanged for a witch</b>. (New Haven Colonial Records.) '+
 'Elizabeth Brewster, goodwife Staples and goodwife Odill were also present, and examined the body of goodwife Knapp after she was executed, and stated that goodwife Lockwood was with them on that occasion.\u201d '+
 '(The scan prints \u201cSusax\u201d for Susan and \u201cXew Haven\u201d for New Haven \u2014 the volume reads capital N as X throughout.) '+LOCKW);

set('TsusannaLockwood','bio','Her maiden name is genuinely not recorded, and the blank is in the books themselves: the Lockwood genealogy prints empty parentheses, Savage prints nothing, and only Jacobus offers a guess \u2014 \u201cprob. dau. of Richard Norman of Salem\u201d \u2014 which his own source does not support{'+nSusL+'}. '+
 'She married Sergt. Robert Lockwood of Watertown and Fairfield, and after his death in 1658 married Jeffrey Ferris of Greenwich. '+
 'Even her death is disputed, between May 1661 and 23 December 1660{'+nSusL+'}.\n\n'+
 'The one thing recorded of her in her own voice is a deposition. On 13 May 1654 she gave evidence in a witchcraft case at New Haven and said that she had been present when goodwife Knapp was hanged for a witch; '+
 'three other women deposed that she had been with them when they examined the body afterwards{'+nWitch+'}. '+
 'Goodwife Knapp was hanged at Fairfield in 1653, and what the women were looking for on the body were witch-marks.\n\n'+
 'She administered her husband\u2019s estate herself. The Fairfield court of 20 October 1658 \u201cadmits the widow, Susannah Lockwood, to be administratrix, the deceased having left no will\u201d, gave her a third of the estate, '+
 'and divided the rest among \u201cthe children, being nine in number\u201d \u2014 Jonathan, Joseph, Daniel, Ephraim, Gershom, John, Abigail, Sarah and Mary. '+
 'The inventory came to \u00a3467 3s. 0d., and she swore to it{'+note('<i>Descendants of Robert Lockwood</i>, pages 3\u20134, from the Fairfield records: \u201cThe Court admits the widow, Susannah Lockwood, to be administratrix, the deceased having left no will, the Courte orders as followeth, '+
 'That the widow shall have a third part of the estate and the rest of the children, <b>being nine in number</b>, their names are\u2014 Jonathan, Joseph, Daniel, Ephraim, Gershom, John, Abigail, Sarah and Mary, shall have the rest of the estate divided among them\u2026\u201d '+
 'and \u201cThe Widdow Lockwood takes oath the inventory of her husband\u2019s Estate taken by Anthony Wilson and John Banks, hath all of her husbands estate included in it to the best of her knowledge.\u201d '+LOCKW)+'}. '+
 'Abigail is the fourth name on that list, and a receipt of 28 December 1681 from her husband John Barlow for \u201cthe portion of his wife Abigail in Est. of father-in-law Robert Lockwood and <b>mother-in-law Susannah Ferris</b>\u201d names her as Abigail\u2019s mother in a document{'+note('Jacobus, <i>Old Fairfield</i>, page 381: \u201cAbigail, m. John Barlow, Jr. He receipted, 28 Dec. 1681, for the portion of his wife Abigail in Est. of father-in-law Robert Lockwood and mother-in-law Susannah Ferris.\u201d '+
 'A caution for anyone reading the 1658 inventory: it lists a daughter Sarah, and Jacobus\u2019s own child list has a Sarah who died 1 March 1650/1 \u2014 he resolves it by adding a second Sarah born 27 February 1651/2. There were two. '+
 '<a href="https://archive.org/details/isbn_0806312971_1">archive.org</a>')+'}.');

/* ---------- CLEMENCE BEARD ---------- */
const nClem=note('Robert Battle\u2019s article of 2025, working from the Essex parish registers and wills directly, printed page 56: '+
 '\u201c4. John Beard (John Beard and Agnes Bevis, George Bevis), born say 1521; buried in Netteswell 14 February 1600/1; <b>married Clemence _____</b> (buried in Great Parndon 13 September 1608). '+
 'John Beard was named in the 1561 will of his grandmother Agnes (_____) Bevis.\u201d '+
 'The blank is the author\u2019s, printed, after work in the register of St Andrew, Netteswell (Essex Record Office D/P 33/1/1) and the Essex wills. '+
 'So the surname is not merely unfound here: a specialist went to the primary records for it and came away with nothing. '+NEHGR);

const nClemWill=note('Two wills. Her husband\u2019s, dated 1 March 1599/1600 and proved 16 February 1600/1 \u2014 \u201cJohn Beard of the p[ar]ishe of Neteswell\u2026 Yeoman\u201d \u2014 leaves money to the church and the poor, '+
 '\u00a350 to son John, \u00a360 to son William, 5s. to \u201cdaughter Agnes late the wife of Richard Fuller\u201d, \u00a320 each to daughters Clement, Mary and Bennet, and \u00a310 to a grandson Basill. '+
 '<b>It does not name his wife at all.</b> '+
 'The will that does is their son\u2019s, dated 14 April 1602: \u201cto eldest son Bassell Bearde my legacy of \u00a350 given to me in my father\u2019s will and testament, <b>to be paid by Clemence my mother, plus \u00a310 which is also in my mother Clemence\u2019s hands</b>\u201d. '+
 'Her burial follows in the register of St Mary the Virgin, Great Parndon (ERO D/P 184/1/1): \u201c1608 Sept. 13 \u2026 <b>Clemence Beard</b>\u201d. Two names and nothing else. '+NEHGR);

set('TclemenceB','dates','d. 1608');
set('TclemenceB','bio','Wife of John Beard of Netteswell in Essex, and her surname really is unrecorded \u2014 not merely unfound. '+
 'The specialist who went through the Netteswell parish register and the Essex wills for this family in 2025 printed it as a blank: \u201cmarried Clemence _____\u201d{'+nClem+'}.\n\n'+
 'What there is instead is three documents. Her husband\u2019s will of 1 March 1599/1600, proved the February after his burial, portions out \u00a3130 among his children and does not mention her once. '+
 'Her son\u2019s will of 14 April 1602 does: his \u00a350 legacy from his father is \u201cto be paid by Clemence my mother, plus \u00a310 which is also in my mother Clemence\u2019s hands\u201d \u2014 '+
 'which is how we know she survived her husband and held the estate\u2019s money{'+nClemWill+'}. '+
 'And her burial, at Great Parndon on 13 September 1608, is entered as two words: \u201cClemence Beard\u201d{'+nClemWill+'}.\n\n'+
 'Her daughter was also called Clemence, buried at Sawbridgeworth in May 1604 as \u201cClemens ye wyfe of John Horewood\u201d, and the two are easy to confuse{'+note('Battle, page 56: \u201cv. Clemence Beard, bur. Sawbridgeworth 19 May 1604; m. Netteswell 6 Oct. 1580 John Horwood (bur. Sawbridgeworth 19 Feb. 1640/1).\u201d '+NEHGR)+'}. '+
 'The Netteswell register itself is not digitised anywhere reachable, and the Milford Beard genealogies contain no Netteswell and no Clemence at all.');

/* ---------- MARCIA FENTON ---------- */
const nMF=note('<i>Genealogy of the Merrick\u2013Mirick\u2013Myrick Family</i>, printed page 287: \u201c50. Reuel, son of (Benjamin, Benjamin, John, Thomas) and Mary (Mann) Merrick, born March 21, 1780, at Brimfield, Mass. '+
 '<b>Married, May 29, 1816, Marcia Fenton, of Brimfield. He died May 24, 1832.</b>\u201d Seven children follow. '+
 'The marriage is <i>not</i> in the printed Brimfield vital records: neither the Merrick marriages (pages 216\u2013217) nor the Fenton marriages (page 189) have it, so it was either solemnised elsewhere or never returned. '+MGEN+'; '+BVR);

const nMFwid=note('The town\u2019s own death records name her as the mother again and again. <i>Vital Records of Brimfield</i>, deaths, printed pages 307 and 311: '+
 '\u201cEli M., farmer, b. B., <b>s. Ruel and Marcia</b>, brain fever, Mar. 9, 1848, a. 31, in B.\u201d; \u201cHenry F., farmer, b. B., <b>s. Ruel and Marcia</b>, June 7, 1849, a. 30, in B.\u201d; '+
 '\u201cReuel, May 25, 1832, a. 52. [\u2018Father,\u2019 May 24\u2026]\u201d; and the baby \u201c\u2014\u2014, d. Ruel, Dec. 10, 1823. [Caroline, a. 6 m.\u2026]\u201d. '+
 'The Merrick genealogy\u2019s sketch of her youngest son, page 314: \u201cAmbrose N. was the son of Reuel Merrick and Marcia Fenton, both of Brimfield, Mass.; he was the youngest of seven children. '+
 '<b>His father died when he was about three years old, and the boy was cared for by the surviving mother and an elder brother\u2026 From 1850 to 1854 he managed the home farm for his mother</b>, studying law as he had time.\u201d '+BVR+'; '+MGEN);

set('marcia','bio','Married Reuel Merrick on 29 May 1816, and was widowed on 24 May 1832 with seven children, the youngest three years old{'+nMF+'}. '+
 'The marriage is not in the Brimfield register on either side, so it was made somewhere else or the return was never filed{'+nMF+'}.\n\n'+
 'She kept the Brimfield homestead for the rest of her life. Her son\u2019s sketch says the boy \u201cwas cared for by the surviving mother and an elder brother\u201d, '+
 'and that from 1850 to 1854 he \u201cmanaged the home farm <b>for his mother</b>\u201d while reading law \u2014 so she still owned it twenty-two years after her husband died{'+nMFwid+'}. '+
 'She buried two grown sons in sixteen months, Eli of brain fever in March 1848 at thirty-one and Henry in June 1849 at thirty, both entered in the town book as sons of \u201cRuel and Marcia\u201d{'+nMFwid+'}. '+
 'A third, William Francis, is \u201csupposed to have d. in Mexico, in 1849\u201d{'+nMF+'}.\n\n'+
 'Her death in 1876 cannot be documented from here: the printed Brimfield vital records stop at 1850, the post-1850 index on archive.org is a scan of handwriting whose text is pure noise, and the Merrick genealogy gives her no death date. '+
 'It needs the Massachusetts state death registers.');

/* ---------- ROBERT MOULTON OF BRIMFIELD ---------- */
const nRM=note('Sidney Perley, <i>The History of Salem, Massachusetts</i>, vol. 1, footnote on printed pages 117\u2013118: \u201cRobert Moulton; husbandman; <b>removed to Windham, Conn., in 1709, and about 1725 to Brimfield, Mass.</b>; '+
 'married Hannah Groves of Beverly April 12, 1698; died Aug. 25, 1756; she survived him\u201d, with thirteen children following, the last six marked \u201cin Windham\u201d. '+
 'His own birth is in the same footnote under his father: \u201cRobert, born Sept. 3, 1675\u201d. '+
 'Perley contradicts himself there: child no. 2 is \u201cRobert, born Dec. 18, 1700\u201d and child no. 7 \u201cEbenezer, born Dec. 25, 1700, in Windham\u201d \u2014 two sons a week apart, one of them born in Windham nine years before the family moved there. '+
 'No. 7 is almost certainly 1710. '+
 'The death is independently in the town book: \u201cRobert Sr., Aug. 25, 1756, in B.\u201d '+
 '<a href="https://archive.org/details/historyofsalemma01perl">archive.org</a>; '+BVR);

const nRMwind=note('Three records from Windham, all in Larned\u2019s county history, volume 1. '+
 'Land, page 91: \u201cIn January, 1709, David Canada, William Shaw, <b>Robert Moulton</b> and Edward Colburn, all of Salem, purchased one hundred acres of land on both sides of Little River, of William More, for \u00a323, '+
 'and began the settlement of a remote section \u2014 now included in the township of Hampton.\u201d '+
 'Office, page 95: \u201cThomas Fuller was appointed to keep a tavern in the northeast part, and \u2018<b>Robert Moulton, brander for same, himself to find branding-iron</b>.\u2019\u201d '+
 'Church, pages 95\u201396: he is among the subscribers to the April 1717 petition that made the northeast part a parish \u2014 \u201cWe also hope, by the blessing of Providence, that we shall be able to support and bear the charge of the public worship, '+
 'being already between twenty and thirty families\u2026\u201d '+LARNED);

set('robertMo4','dates','1675\u20131756');
set('robertMo4','bio','Born at Salem on 3 September 1675, a husbandman; married Hannah Groves of Beverly on 12 April 1698, moved to Windham in Connecticut in 1709 and on to Brimfield about 1725, and died on 25 August 1756{'+nRM+'}. '+
 'Thirteen children, the last six of them born in Windham{'+nRM+'}.\n\n'+
 'Windham has him in land, office and church in turn. In January 1709 he and three other Salem men bought a hundred acres on both sides of Little River for \u00a323 and began the settlement of what is now Hampton. '+
 'He was the brander for the north-east part of the town \u2014 appointed to mark the cattle, and to find the branding-iron himself. '+
 'And in April 1717 he signed the petition to the General Assembly that made the north-east part a parish, the subscribers already \u201cbetween twenty and thirty families\u201d{'+nRMwind+'}.\n\n'+
 'Brimfield is thinner. His son\u2019s marriage is there, a son\u2019s death in 1735, a son John\u2019s birth entered retrospectively, and his own death as \u201cRobert Sr.\u201d{'+note('<i>Vital Records of Brimfield</i>: births page 104, \u201cJohn, s. Robert and Hannah, Feb. i, 1721\u201d (entered after the fact, since the family was still in Windham); deaths page 311, \u201cJoseph, s. Robert and Hannah, Sept. 13, 1735, in B.\u201d and \u201cRobert Sr., Aug. 25, 1756, in B.\u201d; marriages page 159, \u201cElizabeth [Baker] of Marlboro[ugh] and Robert Moulton of B., Dec. 14, 1733 [in Marlborough]\u201d. '+
 'The \u201cSr.\u201d matters: his son Robert, a weaver, was an adult in Brimfield from 1733 to his death in 1741, and the town book separates them as \u201cRobert and Hannah\u201d against \u201cRobert Jr. and Elisabeth\u201d. '+BVR)+'}. '+
 'There is no usable Brimfield town history and no land, office or church record for him there: the manuscript town book has been scanned, but its text is unreadable.');

PROOF.push(['marcia','marciaMo','likely','Marcia Fenton\u2019s mother, and the \u201cMarsha\u201d trap',
 'The chain from Robert Moulton of Brimfield down to Marcia Fenton is documented at every link but the last two marriages. '+
 'Marcia Moulton\u2019s birth is in the Brimfield book \u2014 \u201cMarsha, d. John and Ruth, Apr. 24, 1762\u201d \u2014 and her parents\u2019 marriage is there twice, under both surnames, on 20 May 1742. '+
 'Her death as Mrs. John Fenton is there too: \u201cMartha, w. John, Mar. 30, 1809, in B. [Marsha, in 47th y.]\u201d \u2014 the same woman spelled Martha and Marsha in one entry, with an age that gives a birth of 1762\u201363 and so matches the baptismal record exactly. '+
 'Her husband\u2019s remarriage the year after her death is also on record. '+
 'What is not on record is her daughter Marcia\u2019s own birth, which is absent from the Brimfield Fenton births, so the descent rests on the Fenton genealogy\u2019s assertion that John Fenton married Marcia Moulton, plus a consistent chain of town entries. '+
 'A decoy to avoid: a different Martha Fenton of Brimfield married Augustus Alexander in 1838.',
 [note('<i>Vital Records of Brimfield</i>: births page 104, \u201cMarsha, d. John and Ruth, Apr. 24, 1762\u201d; marriages pages 167 and 222, \u201cBOUND, Ruth and John Moulton, May 20, 1742\u201d and \u201cJohn and Ruth Bound, May 20, 1742\u201d; '+
 'deaths page 285, \u201cJohn, Sept. 7, 1826, a. 66. [On stone beside that of Marsha]\u201d, \u201cMartha, w. John, Mar. 30, 1809, in B. [Marsha, in 47th y.\u2026 Martha, a. 47\u2026]\u201d and \u201cEphraim, s. John, Nov. 4, 1803, in B. [s. John and Marsha, in 22d y.]\u201d; '+
 'marriages page 189, \u201cJohn and Anna Guthrie, wid., Apr. 26, 1810\u201d and the decoy \u201cMartha [int. Marsha] and Augustus Alexander of Homer, N. Y., int. Sept. 2, 1838\u201d. '+BVR),
  note('<i>The Fenton Family of America</i>, printed page 43: \u201cWilliam and Anne had only two children, John and Timothy. <b>John married Marcia Moulton</b>; they had a large family and have many descendants in central Massachusetts. '+
 'Mr. William B. Fenton of Brimfield, corresponded, at the age of eighty years, with the writer, furnishing full lines of John\u2019s children, grand and great grandchildren.\u201d '+
 'So the assertion comes from an eighty-year-old Brimfield Fenton writing to a genealogist, which is family memory, not a record. '+
 '<a href="https://archive.org/details/fentonfamilyofam00atki">archive.org</a>')]]);

NEXT.push(['Marcia Fenton\u2019s death, 1876','The printed Brimfield vital records stop at 1850 and the town\u2019s own post-1850 index is a scan of handwriting that no software can read. Her death needs the Massachusetts state death registers, which are not online from here.','']);
NEXT.push(['Capt. John Merrick\u2019s will','Springfield lay in Hampshire County until 1812 and no Hampshire County probate volume has been digitised. Neither Burt nor the Merrick genealogy abstracts a will for him. This needs the Hampshire registry at Northampton.','']);
NEXT.push(['Who Mary Mann was','The Brimfield index merges Mann with Mun and Munn, and there is a Mary Mun of Brimfield born 1 October 1749 \u2014 five years older than Benjamin Merrick. Reuel named a son Eli Munn Merrick. Suggestive and no more; it needs the Brimfield land or probate records.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(/^Married Reuel in May 1816\.$/.test(PEOPLE.marcia.bio))bad.push('GUARD: old Marcia one-liner still present');
if(/^His first wife\.$/.test(PEOPLE.maryMann.bio))bad.push('GUARD: old Mary Mann one-liner still present');
if(/^Mother of all his thirteen children\.$/.test(PEOPLE.maryDay.bio))bad.push('GUARD: old Mary Day one-liner still present');
if(!/not merely unfound/.test(PEOPLE.TclemenceB.bio))bad.push('GUARD: Clemence not rewritten');
if(PEOPLE.robertMo4.dates!=='1675\u20131756')bad.push('GUARD: Robert Moulton death not added');
['captJohn','maryDay','sarahDay','maryMann','TsusannaLockwood','TclemenceB','marcia','robertMo4'].forEach(k=>{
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
