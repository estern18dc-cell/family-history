/* dig101 — Helen's side, Scituate / Hingham / Stonington / Greenwich cluster. Every quotation re-read in the source file. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;
let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const set = (k, f, v) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k][f] = v };
const P = (k, o) => { if (PEOPLE[k]) throw new Error('exists ' + k); PEOPLE[k] = Object.assign({ lk: 1, line: 'f' }, o) };
const add = (k, s) => set(k, 'bio', String(PEOPLE[k].bio || '').trim() + ' ' + s);
const wed = (a, b) => { PEOPLE[a].sp = [...new Set([...(PEOPLE[a].sp || []), b])]; PEOPLE[b].sp = [...new Set([...(PEOPLE[b].sp || []), a])] };
const gf = n => 'Your ' + n + 'th great-grandfather', gm = n => 'Your ' + n + 'th great-grandmother';


const DEANE = note('Samuel Deane, <i>History of Scituate, Massachusetts</i> (Boston, 1831): James p. 293, Turner pp. 360\u2013361. <a href="https://archive.org/details/historyofscituat00dean">archive.org</a>');
const TURN = note('Jacob Turner, <i>Genealogy of the Descendants of Humphrey Turner</i> (Boston, 1852), Part I chart and Part II, First and Sixth Series. <a href="https://archive.org/details/genealogyofdesce1852thur">archive.org</a>');
const SCVR = note('<i>Vital Records of Scituate, Massachusetts, to the Year 1850</i>, vol. 1 (births) pp. 220, 331, 375 and vol. 2 (marriages and deaths) pp. 183\u2013184, 267, 456. <a href="https://archive.org/details/vitalrecordsofsc01newe">archive.org</a>');
const HING = note('<i>History of the Town of Hingham, Massachusetts</i> (1893), vol. 2 p. 294 (Hawke) and vol. 3 p. 16 (Lincoln). <a href="https://archive.org/details/historyoftownofh03hing">archive.org</a>');
const BARRY = note('John S. Barry, <i>A Genealogical and Biographical Sketch of the Name and Family of Stetson</i> (Boston, 1847), pp. 15\u201316 and 49. <a href="https://archive.org/details/genealogicalbiog1847barr">archive.org</a>');
const SAV2 = note('James Savage, <i>A Genealogical Dictionary of the First Settlers of New England</i>, vol. 2, p. 231, under Gardner of Roxbury. <a href="https://archive.org/details/genealogicaldic02savarich">archive.org</a>');
const WHEEL = note('R. A. Wheeler, <i>History of the Town of Stonington</i> (1900), pp. 578 and 592. <a href="https://archive.org/details/historyoftownofs00whee_1">archive.org</a>');
const MEAD2 = note('Spencer P. Mead, <i>Ye Historie of ye Town of Greenwich</i> (New York, 1911), Brown family, pp. 504\u2013505. <a href="https://archive.org/details/yehistorieofyeto00mea">archive.org</a>');
const NYW = note('<i>Abstracts of Wills on File in the Surrogate\u2019s Office, City of New York</i>, New-York Historical Society Collections, Liber 12, p. 111: will of Peter Brown of Rye, proved 28 November 1733. <a href="https://archive.org/details/abstractswillso01kellgoog">archive.org</a>');
const WALES = note('Absalom Gardner, <i>An Address Delivered in Wales, October 5, 1862</i> (Springfield, 1866), about p. 27. <a href="https://archive.org/details/addressdelivered00gard">archive.org</a>');
const NORT = note('<i>Vital Records of Norton, Massachusetts, to the Year 1850</i>, pp. 321\u2013322. <a href="https://archive.org/details/vitalrecordsofno00nort">archive.org</a>');

/* Turner, both branches */
P('humphreyTu', { n: 'Humphrey Turner', rel: gf(10), dates: 'd. 1673', lk: 0,
  bio: 'A tanner, who \u201carrived, with his family, in Plymouth 1628,\u201d had a house lot there in 1629 and was one of the first settlers of Scituate. He died in 1673 leaving a will that names two living sons both called John \u2014 \u201cJohn\u201d and \u201cyoung son John\u201d \u2014 and this family descends from both of them: from the elder through Lydia Turner and the Jameses, and from the younger through Israel Turner. No English origin is given for him in any source read. {' + DEANE + '}' });
P('lydiaGamer', { n: 'Lydia Gamer', rel: gm(10), dates: 'd. before 1673', bio: 'Wife of Humphrey Turner, who died before him. Her surname rests on Deane\u2019s history alone, which cites no record for it. {' + DEANE + '}' });
P('johnTurnerSr', { n: 'John Turner senior', rel: gf(10), dates: 'living 1683', par: ['humphreyTu', 'lydiaGamer'], lk: 0,
  bio: 'Eldest son of Humphrey, a tanner like his father, settled \u201c30 rods north-west of Union bridge\u201d at Scituate. He \u201cmarried Mary Brewster, daughter of Jonathan, eldest son of Elder Brewster,\u201d on 12 November 1645, and had thirteen children, Lydia in 1652 among them. {' + DEANE + ',' + TURN + '}' });
P('maryBrewster', { n: 'Mary Brewster', rel: gm(10), dates: 'm. 1645', par: ['jonBrewster'], lk: 0,
  bio: 'Daughter of Jonathan Brewster and granddaughter of the Elder, married to John Turner senior at Scituate in 1645. Through her this family descends from a passenger in the Mayflower. {' + DEANE + '}' });
P('jonBrewster', { n: 'Jonathan Brewster', rel: gf(11), dates: '1593\u20131659', par: ['elderBrewster', 'maryBrewsterSr'], lk: 0,
  bio: 'Eldest son of Elder William Brewster. He did not come in the Mayflower with his parents but followed a year later in the Fortune, in 1621, and ended his life keeping a trading house on the Thames river in Connecticut. {' + DEANE + '}' });
P('elderBrewster', { n: 'Elder William Brewster', rel: gf(12), dates: 'c. 1566\u20131644', lk: 0,
  bio: 'The ruling elder of the Pilgrim church at Scrooby, at Leiden and at Plymouth, and a passenger in the Mayflower in 1620. Until a minister arrived in 1629 he was the colony\u2019s only preacher. The descent to this family runs through his eldest son Jonathan, Jonathan\u2019s daughter Mary, and the Turners and Jameses of Scituate; it is stated in print as far back as 1831. {' + DEANE + '}' });
P('maryBrewsterSr', { n: 'Mary Brewster', rel: gm(12), dates: 'd. 1627', lk: 0, bio: 'Wife of Elder William Brewster and a Mayflower passenger herself; she died at Plymouth in 1627. Her maiden name has never been established. {' + DEANE + '}' });
wed('humphreyTu', 'lydiaGamer'); wed('johnTurnerSr', 'maryBrewster'); wed('elderBrewster', 'maryBrewsterSr');
set('TlydiaTurner', 'par', ['johnTurnerSr', 'maryBrewster']); set('TlydiaTurner', 'dates', 'b. 1652');
add('TlydiaTurner', 'Her parents are now wired: John Turner senior and Mary Brewster, which makes her a great-granddaughter of Elder William Brewster of the Mayflower. She was born in 1652, and after John James died she married William Barrell in 1680. {' + DEANE + '}');

P('johnTurnerYg', { n: '\u201cYoung son\u201d John Turner', rel: gf(9), dates: 'd. 1687', par: ['humphreyTu', 'lydiaGamer'], lk: 0,
  bio: 'The second of Humphrey Turner\u2019s two sons named John \u2014 \u201cso named probably at request of a godfather,\u201d Deane guessed \u2014 and called \u201cyoung son John\u201d in his father\u2019s will to tell them apart. He married Ann James on 25 April 1649 and had, among others, Philip in 1673. {' + DEANE + ',' + TURN + '}' });
P('annJamesT', { n: 'Ann James', rel: gm(9), dates: 'm. 1649', lk: 0, bio: 'Married \u201cyoung son\u201d John Turner at Scituate on 25 April 1649. Deane refers her to the family of William James. {' + DEANE + '}' });
P('philipTu', { n: 'Philip Turner', rel: gf(8), dates: 'b. 1673', par: ['johnTurnerYg', 'annJamesT'], lk: 0,
  bio: 'Born at Scituate on 18 August 1673 and married to Elizabeth Nash. The town entered \u201cIsrael, s. Philip and Elizabeth, Feb. 17, 1707.\u201d {' + TURN + ',' + SCVR + '}' });
P('elizNash', { n: 'Elizabeth Nash', rel: gm(8), dates: '?', bio: 'Wife of Philip Turner. No marriage is recorded at Scituate and neither Deane nor Savage has an Elizabeth Nash of the right age, so her parents are unknown. {' + TURN + '}' });
wed('johnTurnerYg', 'annJamesT'); wed('philipTu', 'elizNash');
set('israelTu', 'par', ['philipTu', 'elizNash']); set('israelTu', 'dates', '1707\u20131762'); set('israelTu', 'lk', 0);
add('israelTu', 'His parents were Philip Turner and Elizabeth Nash, and the family\u2019s own genealogy of 1852 \u2014 compiled by his descendants, who chose \u201cIsrael Turner and Deborah Lincoln\u201d as the worked example in their preface \u2014 carries him back through \u201cyoung son\u201d John to Humphrey. One thing does not fit and is left standing: the town has him born in February 1707, yet the gravestone reading gives \u201cin 62d y.\u201d in June 1762, which would put his birth about 1700. No other Israel Turner fits, so either the stone or its transcriber is wrong. {' + TURN + ',' + SCVR + '}');

/* Lincoln, Hobart, Stetson */
P('solomonLin', { n: 'Solomon Lincoln', rel: gf(8), dates: 'b. 1682', par: ['joshuaLin', 'deborahHobart'],
  bio: 'Born at Hingham on 25 November 1682 and settled at Scituate, where he married Hannah Stetson on 25 April 1705 and, as an old man in 1742, a Boston widow. His daughter \u201cDeborah, d. Solomon, Feb. 29, 1716\u201d \u2014 a leap-day child \u2014 is the only Deborah Lincoln of the right age in the Scituate births, and she was married in the same church that baptised her. No document calls Israel Turner\u2019s wife Solomon\u2019s daughter, so the link is entered as likely. These are the Lincolns of Thomas \u201cthe husbandman,\u201d not the President\u2019s family. {' + SCVR + ',' + HING + '}' });
P('hannahStetL', { n: 'Hannah Stetson', rel: gm(8), dates: 'b. 1682', par: ['josephStet', 'prudenceStet'],
  bio: 'Married Solomon Lincoln at Scituate on 25 April 1705. The Stetson genealogist found a Hannah born in June 1682 to Joseph Stetson, \u201ccalled Hannah Lincoln, in her father\u2019s will,\u201d and added, \u201cProbably she is the one who m. Solomon Lincoln.\u201d The probably is his. {' + BARRY + ',' + SCVR + '}' });
P('joshuaLin', { n: 'Joshua Lincoln', rel: gf(9), dates: 'bp. 1645\u20131694', par: ['thomasLinHus', 'margLanger'], lk: 0, bio: 'A carpenter of Hingham, baptised 3 May 1645, constable and twice selectman, dead on 21 April 1694. He married Deborah Hobart on 20 April 1666. {' + HING + '}' });
P('deborahHobart', { n: 'Deborah Hobart', rel: gm(9), dates: 'bp. 1647\u20131684', par: ['captJoshHobart', 'ellenIbrook'], lk: 0, bio: 'Baptised at Hingham on 12 September 1647, daughter of Capt. Joshua and Ellen (Ibrook) Hobart, and dead on 29 November 1684 aged thirty-seven. Her granddaughter was named for her. {' + HING + '}' });
P('captJoshHobart', { n: 'Capt. Joshua Hobart', rel: gf(10), dates: 'of Hingham', lk: 0, bio: 'Of Hingham, and a brother of its first minister, the Rev. Peter Hobart. He was Speaker of the Massachusetts House of Deputies in 1674. {' + HING + '}' });
P('ellenIbrook', { n: 'Ellen Ibrook', rel: gm(10), dates: '?', lk: 0, bio: 'Wife of Capt. Joshua Hobart of Hingham. {' + HING + '}' });
P('thomasLinHus', { n: 'Thomas Lincoln \u201cthe husbandman\u201d', rel: gf(10), dates: 'of Hingham', lk: 0, bio: 'One of four Thomas Lincolns among the first settlers of Hingham, told apart by their trades. The family historians found the town\u2019s eight Lincoln settlers \u201cnot interrelated\u201d so far as could be learned, so this is not the line of Samuel the weaver, from whom the President came. {' + HING + '}' });
P('margLanger', { n: 'Margaret Langer', rel: gm(10), dates: '?', par: ['richLanger'], lk: 0, bio: 'Wife of Thomas Lincoln the husbandman: \u201cHis w. was Margaret, dau. of Richard Langer.\u201d {' + HING + '}' });
P('richLanger', { n: 'Richard Langer', rel: gf(11), dates: 'of Hingham', lk: 0, bio: 'Named in the Hingham history as the father of Margaret, wife of Thomas Lincoln the husbandman. {' + HING + '}' });
P('cornetStet', { n: 'Cornet Robert Stetson', rel: gf(10), dates: '1613\u20131703', lk: 0,
  bio: 'Cornet of the first troop of horse raised in Plymouth Colony, a sawmill owner on the North River at Scituate, and for years the colony\u2019s commissioner on its boundary with Massachusetts. He was born in 1613 and died on 1 February 1702/3 at ninety. This family descends from two of his sons: from Joseph through Hannah Stetson and the Lincolns, and from Benjamin through Eunice Stetson and the Jameses. {' + BARRY + '}' });
P('josephStet', { n: 'Joseph Stetson', rel: gf(9), dates: 'b. 1639', par: ['cornetStet'], lk: 0, bio: 'Eldest son of the Cornet, born in June 1639. His will of 4 April 1722 calls a daughter Hannah Lincoln. {' + BARRY + '}' });
P('prudenceStet', { n: 'Prudence Stetson', rel: gm(9), dates: '?', lk: 0, bio: 'Wife of Joseph Stetson; the genealogy gives her no surname. {' + BARRY + '}' });
P('benjStet', { n: 'Capt. Benjamin Stetson', rel: gf(9), dates: '1641\u20131711', par: ['cornetStet'], lk: 0, bio: 'Third son of the Cornet, born in August 1641, a deputy for Scituate, dead on 4 May 1711. Among his children the genealogy lists \u201cEunice. Mar. 1683. m. Dea. John James, a man of great business note in Scituate, in 1700.\u201d {' + BARRY + '}' });
P('bethiaHawke', { n: 'Bethia Hawke', rel: gm(9), dates: 'b. 1644', par: ['matthewHawke'],
  bio: 'She married Benjamin Stetson at Hingham on 15 August 1665, and the printed sources disagree about who she was. The Scituate record calls the bride \u201cBethia Lincoln\u201d; the Hingham history, twice, makes her Bethia Hawke, born 21 January 1643/4, daughter of Matthew Hawke. The date is the same in both. Hawke is preferred here because it places her in a named family with a birth date, and no Bethia Lincoln of that age has turned up \u2014 but it is a choice between two printed readings, and her father\u2019s will of 1684 would decide it. {' + HING + ',' + SCVR + '}' });
P('matthewHawke', { n: 'Matthew Hawke', rel: gf(10), dates: 'of Hingham', bio: 'Came from Cambridge in England in the ship Diligent in 1638 and was town clerk of Hingham. Entered here on the reading that makes Benjamin Stetson\u2019s wife his daughter. {' + HING + '}' });
wed('solomonLin', 'hannahStetL'); wed('joshuaLin', 'deborahHobart'); wed('captJoshHobart', 'ellenIbrook'); wed('thomasLinHus', 'margLanger'); wed('josephStet', 'prudenceStet'); wed('benjStet', 'bethiaHawke');
set('deborahLi', 'par', ['solomonLin', 'hannahStetL']); set('deborahLi', 'dates', 'b. 1716');
add('deborahLi', 'She was very probably the Deborah born at Scituate on 29 February 1716 to Solomon and Hannah (Stetson) Lincoln: the only girl of that name and age in the town, baptised and married in the same Second Church, with a grandmother Deborah Hobart behind her and a son Joshua named after her grandfather. {' + SCVR + ',' + HING + '}');
set('TeuniceSt', 'par', ['benjStet', 'bethiaHawke']); set('TeuniceSt', 'dates', 'b. 1683');
add('TeuniceSt', 'Her father was Capt. Benjamin Stetson, son of the Cornet. The town has her born in March 1683/4 and the church has her baptised on 27 May 1683, which cannot both be right; the birth was presumably March 1682/3. {' + BARRY + ',' + SCVR + '}');
add('TjohnJamesSr', 'His parentage is a guess and should be kept as one. Deane wrote that he \u201cappears to have been of a different family from William\u201d James of Scituate \u201cand probably was the son of Thomas James of Dedham, 1640,\u201d and Savage repeats that only as what \u201cDeane suppos.\u201d Neither cites a record. {' + DEANE + '}');

/* Gardner of Roxbury */
P('thomasGardRox', { n: 'Thomas Gardner', rel: gf(10), dates: 'd. 1689', line: 'f', lk: 0,
  bio: 'Of Roxbury, living in the part called Muddy River, now Brookline. He married Lucy Smith on 4 July 1641, was a freeman in 1646, and died on 15 July 1689. His will, made three days before, provides for his daughters \u201cMary, wh. m. 13 Dec. 1665, Thomas Boylston; Abigail, w. of Rev. John Wise; Joanna Stanton; and Lucy Monk.\u201d The daughter who married Thomas Boylston was the grandmother of President John Adams\u2019s mother. He was not of the Gardiners of Gardiner\u2019s Island. {' + SAV2 + '}' });
P('lucySmithG', { n: 'Lucy Smith', rel: gm(10), dates: 'd. 1687', lk: 0, bio: 'Married Thomas Gardner at Roxbury in 1641 and died on 4 November 1687. Her daughter Joanna, born 25 January 1657, named a child Lucy. {' + SAV2 + '}' });
wed('thomasGardRox', 'lucySmithG');
set('TjoannaGard', 'par', ['thomasGardRox', 'lucySmithG']); set('TjoannaGard', 'dates', 'b. 1657');
add('TjoannaGard', 'She was born on 25 January 1657, the daughter of Thomas and Lucy (Smith) Gardner of Roxbury, and her father\u2019s will of 1689 names her as \u201cJoanna Stanton.\u201d The month of her wedding is printed two ways in the same book \u2014 12 November 1677 on one page of the Stonington history and 12 September on another \u2014 and only the town record can say which. {' + SAV2 + ',' + WHEEL + '}');

/* Brown of Rye */
P('nehemiahBr', { n: 'Nehemiah Brown', rel: gf(8), dates: 'd. 1775', par: ['TpeterBrown', 'marthaDisbrow'],
  bio: 'Of Rye and Greenwich, a minor when his father made his will in 1733 and dead in 1775. The historian of Greenwich, correcting his own earlier book, lists Nehemiah\u2019s children as \u201cMartha, m. Nathaniel Mead, b. March 7, 1746\u201d and Elizabeth. Martha named her first son Nehemiah. {' + MEAD2 + ',' + NYW + '}' });
P('elizBrownN', { n: 'Elizabeth Brown', rel: gm(8), dates: '?', bio: 'Wife of Nehemiah Brown; her surname is a blank in the Greenwich history. {' + MEAD2 + '}' });
P('marthaDisbrow', { n: 'Martha Disbrow', rel: gm(9), dates: 'living 1733', bio: 'Daughter of Peter Disbrow of Rye and wife of Peter Brown, who made her an executor of his will and left a legacy to \u201cthe child that my wife goes with now.\u201d {' + MEAD2 + ',' + NYW + '}' });
wed('nehemiahBr', 'elizBrownN'); wed('TpeterBrown', 'marthaDisbrow');
set('TmarthaBr', 'par', ['nehemiahBr', 'elizBrownN']);
set('TpeterBrown', 'rel', gf(9)); set('TpeterBrown', 'dates', 'c. 1670\u20131733');
set('TpeterBrown', 'bio', 'Of Rye in Westchester County, and Martha Brown\u2019s grandfather, not her father as the Mead genealogy of 1901 has it. He made his will \u201cbeing very sick\u201d in February 1733 and it was proved that November, sixteen years before Martha was born. The same author put it right in his history of Greenwich ten years later, making Martha the daughter of Peter\u2019s son Nehemiah. The will leaves \u201cto my son Nehemiah, when of age, one lot of land\u201d on Hog Pen Ridge. Above Peter the printed accounts part company \u2014 one derives the Rye Browns from Peter Brown of New Haven and Stamford, two others from Thomas Brown of Concord \u2014 and nothing is entered above him. {' + NYW + ',' + MEAD2 + '}');

/* Tiffany / Howe notes */
add('maryHowe', 'The place of her marriage is wrong here. A local address given at Wales in 1862 says that James Tiffany junior \u201ccame here with his father\u201d from Douglas about 1780 and \u201cwas here married in 1781, to Mary Howe\u201d \u2014 at South Brimfield, that is, not Attleborough. Her birth year of 1750 also deserves suspicion, since it would make her ten years older than her husband. {' + WALES + '}');
add('keziah', 'She was of Norton, not Attleborough: the Norton record reads \u201cJames of Attleborough, and Kezia Tiffeney, Nov. 15, 1753,\u201d and only the groom is given another town. A Joseph Tiffany, eldest son of the second James and so the groom\u2019s uncle, had moved from Attleborough to Norton by 1736, and a run of Tiffany marriages at Norton in the 1740s and 1750s look like his children. If Keziah was one of them she was her husband\u2019s first cousin, which is what the genealogy says. No record states it. {' + NORT + '}');

PROOF.push(['TlydiaTurner', 'maryBrewster', 'ok', 'A Mayflower line through Elder Brewster', 'Deane\u2019s history of Scituate, citing Humphrey Turner\u2019s will, states that John Turner senior married Mary Brewster, daughter of Jonathan, eldest son of Elder Brewster, and lists their daughter Lydia, born 1652; on another page it says John James married \u201cLydia, daughter of John Turner, sen. in 1675.\u201d The Turner genealogy of 1852 gives the marriage date, 12 November 1645. The line then runs down through Deacon John James to Eunice James, Joshua Turner\u2019s wife.', [DEANE, TURN]]);
PROOF.push(['deborahLi', 'solomonLin', 'likely', 'Deborah Lincoln\u2019s parents', 'She is the only Deborah Lincoln of marriageable age in the Scituate births and was baptised and married in the same church. The names of her children fit. No will or deed has been found that names her as Solomon\u2019s daughter.', [SCVR, HING]]);
PROOF.push(['TmarthaBr', 'nehemiahBr', 'likely', 'Martha Brown was Nehemiah\u2019s daughter, not Peter\u2019s', 'Peter Brown of Rye died in 1733 and Martha was born in 1749, so the 1901 statement cannot stand. The same author\u2019s 1911 book gives her to Peter\u2019s son Nehemiah, and Peter\u2019s will names Nehemiah as a minor son. No document for Nehemiah\u2019s own family is quoted.', [MEAD2, NYW]]);
NEXT.push(['Matthew Hawke\u2019s will, 1684', 'Whether Benjamin Stetson\u2019s wife was Bethia Hawke or Bethia Lincoln turns on whether Matthew Hawke of Hingham, in his will of 24 September 1684, names a daughter Stetson.', '']);
NEXT.push(['Wales and Douglas records for Mary Howe', 'Mary Howe married James Tiffany at South Brimfield, now Wales, in 1781. Wales has no printed vital records. The town and church books there, and the Douglas records for the years the Tiffanys spent in that town, are where her parents would be.', '']);

const guard = [];
if (!/Fortune/.test(PEOPLE.jonBrewster.bio)) guard.push('GUARD: Fortune');
if (PEOPLE.TmarthaBr.par[0] !== 'nehemiahBr') guard.push('GUARD: Brown rewire');
/* ---- standard validator ---- */
const bad = guard.slice();
const has = k => Object.prototype.hasOwnProperty.call(PEOPLE, k);
for (const [k, p] of Object.entries(PEOPLE)) (p.par || []).concat(p.sp || []).forEach(q => { if (!has(q)) bad.push('person ' + k + ' -> ' + q) });
EV.forEach(e => { e[4].forEach(q => { if (!has(q)) bad.push('EV ' + e[2] + ' -> ' + q) }); (e[6] || []).forEach(c => { if (!NOTES[c]) bad.push('EV cite ' + e[2] + ' -> ' + c) }); if (e[5] && !PL[e[5]]) bad.push('EV place ' + e[2] + ' -> ' + e[5]) });
PROOF.forEach(x => { [x[0], x[1]].forEach(q => { if (!has(q) && x[2] !== 'no') bad.push('PROOF -> ' + q) }); x[5].forEach(c => { if (!NOTES[c]) bad.push('PROOF cite -> ' + c) }) });
Object.entries(REC).forEach(([k, r]) => { (r.p || []).forEach(q => { if (!has(q)) bad.push('REC ' + k + ' -> ' + q) }); (r.c || []).forEach(c => { if (!NOTES[c]) bad.push('REC cite ' + k + ' -> ' + c) }); if (!r.y || !r.ty) bad.push('REC missing y/ty ' + k) });
const m = new Set(); Object.values(PEOPLE).forEach(p => { String(p.bio || '').replace(/\{([^}]+)\}/g, (_, c) => c.split(',').forEach(x => m.add(x.trim()))); (p.bc || []).forEach(x => m.add(x)) });
m.forEach(x => { if (/^\d+$/.test(x) && !NOTES[x]) bad.push('bio cite -> ' + x) });
Object.entries(PEOPLE).forEach(([k, p]) => { if (!p.line) bad.push('no line ' + k) });
console.log('BAD', bad.length); bad.slice(0, 12).forEach(b => console.log('  ' + b));
if (bad.length) process.exit(1);

/* ---- serialise ---- */
const S = o => JSON.stringify(o);
let js = 'const NOTES=' + S(NOTES) + ';\nconst OTHER=' + S(OTHER) + ';\n';
js += 'const PEOPLE={\n' + Object.entries(PEOPLE).map(([k, v]) => ' ' + k + ':' + S(v)).join(',\n') + '};\n';
js += 'const PL=' + S(PL) + ';\nconst EV=' + S(EV) + ';\nconst VOY=' + S(VOY) + ';\nconst REC=' + S(REC) + ';\n';
js += 'const PROOF=' + S(PROOF) + ';\nconst CONF=' + S(CONF) + ';\nconst NEXT=' + S(NEXT) + ';\n';
js += 'const STORY=' + S(STORY) + ';\nconst ORIG=' + S(ORIG) + ';\nconst DEPTH=' + S(DEPTH) + ';\n';
js += 'if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js', js);
console.log('wrote data.js', (js.length / 1024).toFixed(0) + 'KB',
  '| people', Object.keys(PEOPLE).length, '| notes', N, '| proof', PROOF.length, '| leads', NEXT.length);
