/* dig99 — Helen's side, Milford / New Haven cluster. Every quotation re-read in the source file. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;
let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const set = (k, f, v) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k][f] = v };
const P = (k, o) => { if (PEOPLE[k]) throw new Error('exists ' + k); PEOPLE[k] = Object.assign({ lk: 1, line: 'b' }, o) };
const add = (k, s) => set(k, 'bio', String(PEOPLE[k].bio || '').trim() + ' ' + s);
const wed = (a, b) => { PEOPLE[a].sp = [...new Set([...(PEOPLE[a].sp || []), b])]; PEOPLE[b].sp = [...new Set([...(PEOPLE[b].sp || []), a])] };
const gf = n => 'Your ' + n + 'th great-grandfather', gm = n => 'Your ' + n + 'th great-grandmother';

const BRY = note('C. C. Baldwin, <i>The Baldwin Genealogy Supplement</i> (Cleveland, 1889), \u201cThe Bryan Family of Milford, Conn., and Long Island,\u201d pp. 1316\u20131325; the same text was issued separately as <i>Alexander Bryan of Milford</i>. <a href="https://archive.org/details/alexanderbryanof00bald">archive.org</a>');
const MANW = note('C. W. Manwaring, <i>A Digest of the Early Connecticut Probate Records</i>, vol. 1, pp. 142\u2013143, the wills of William Pantry (inventory 1649) and Margaret Pantry (1651). <a href="https://archive.org/details/digestofearlycon01manw">archive.org</a>');
const JAC = note('D. L. Jacobus, <i>Families of Ancient New Haven</i>: Whiting family 1 (p. 1971), Thomas family 1 (pp. 1727\u20131729), Wilmot family 1 (pp. 1981\u20131982) and Preston family 1 (pp. 1478\u20131479). <a href="https://archive.org/details/familiesofancien00jaco_2">archive.org</a>');
const SAV = note('James Savage, <i>A Genealogical Dictionary of the First Settlers of New England</i>, vol. 4, pp. 521\u2013522, under Whiting. <a href="https://archive.org/details/genealogicaldict04sava">archive.org</a>');
const AUS = note('J. O. Austin, <i>The Genealogical Dictionary of Rhode Island</i> (Albany, 1887), pp. 265\u2013267, under Bull (Henry). The scanned text is unusable, so the page was read as an image. <a href="https://archive.org/details/genealogicaldict00aust">archive.org</a>');
const HBULL = note('Henry Bull, 4th, \u201cThe Bull Family of Newport,\u201d <i>Bulletin of the Newport Historical Society</i>, no. 81 (1931). <a href="https://archive.org/details/bullfamilyofnewp00bull">archive.org</a>');
const ABBE = note('Cleveland Abbe and Josephine Genung Nichols, <i>Abbe-Abbey Genealogy</i> (New Haven, 1916), families 1, 3, 16 and 50. <a href="https://archive.org/details/abbeabbeygenealo00abbe">archive.org</a>');
const MAR1 = note('D. W. Marsh, <i>Genealogy of the Marsh Family: Outline for Five Generations</i> (Amherst, 1886), pp. 32\u201334. <a href="https://archive.org/details/genealogyofmarsh00mars_0">archive.org</a>');
const MAR2 = note('D. W. Marsh, <i>Marsh Genealogy</i> (Amherst, 1895), the lineage of Riverius Marsh in the front matter. <a href="https://archive.org/details/marshgenealogygi00mars">archive.org</a>');

/* ===== Bryan ===== */
P('richBryan', { n: 'Richard Bryan', rel: gf(9), dates: 'of Milford', par: ['alexBryan', 'annBaldBr'], lk: 0,
  bio: 'A merchant of Milford like his father, and Samuel\u2019s father: the family\u2019s genealogist lists Samuel eleventh among his children, \u201cbapt. 1659; b. April, 1660, says Mr. Pond,\u201d printing both dates without choosing. His first wife, and Samuel\u2019s mother, was Mary Pantry of Hartford, and that rests on a record: when her father\u2019s estate was settled the court entered a memorandum \u201cthat whereas, Richard Bryan of Milford hath taken to wife Mary Pantry, the daughter of William Pantry of Hartford, Deceased, and doth now demand a portion with his wife.\u201d He married twice more, in 1679 and after, long after Samuel was born. {' + BRY + ',' + MANW + '}' });
P('maryPantry', { n: 'Mary Pantry', rel: gm(9), dates: 'm. by 1649', par: ['wmPantry', 'margPantry'], lk: 0,
  bio: 'Daughter of William and Margaret Pantry of Hartford and first wife of Richard Bryan. Her father\u2019s will left \u201cto daughter Mary, \u00a3150, wife of Richard Bryan of Milford,\u201d and her mother\u2019s, two years later, names \u201cmy daughter Mary Bryan.\u201d {' + MANW + '}' });
P('wmPantry', { n: 'William Pantry', rel: gf(10), dates: 'd. 1649', lk: 0,
  bio: 'Of Hartford, dead by November 1649, when his inventory was taken. He left \u00a3240 to his son John and \u00a3150 to his daughter Mary, the wife of Richard Bryan. {' + MANW + '}' });
P('margPantry', { n: 'Margaret Pantry', rel: gm(10), dates: 'd. c. 1651', lk: 0,
  bio: 'Widow of William Pantry of Hartford. Her own will of 12 September 1651 remembers \u201cmy daughter Mary Bryan\u201d and the two children of \u201cmy sister Brunson,\u201d which is the only clue to her own family. {' + MANW + '}' });
wed('richBryan', 'maryPantry'); wed('wmPantry', 'margPantry');
P('alexBryan', { n: 'Alexander Bryan', rel: gf(10), dates: 'bp. 1602', par: ['thosBryanAyl'], lk: 0,
  bio: 'The leading merchant of early Milford, whose credit was said to be good in Boston when the colony\u2019s was not. The town\u2019s first historian had him from Ireland; the family\u2019s genealogist went to Buckinghamshire and found otherwise \u2014 \u201cI believe there is no foundation whatever for the statement that he was from Ireland. The Baldwin wills, the Bryan deed, and the records at Aylesbury, identify him beyond all question.\u201d He was baptised at Aylesbury on 9 September 1602, married Ann Baldwin in England, and after she died at Milford on 20 February 1661 married Susannah, the widow of Samuel Fitch of Hartford and before that of William Whiting \u2014 who was the grandmother of his own grandson\u2019s wife. His will names \u201cgr. ch. Samuel Bryan.\u201d {' + BRY + '}' });
P('annBaldBr', { n: 'Ann Baldwin', rel: gm(10), dates: 'd. 1661', par: ['robtBaldNC'], lk: 0,
  bio: 'Daughter of Robert Baldwin of Northchurch in Hertfordshire, and so one of the Buckinghamshire Baldwins who came to Milford in a body. Before 1633 she had married Alexander Bryan; her uncle Richard Baldwin\u2019s will left her and her son Richard a freehold tenement at Wendover, and thirty years later Alexander and Richard Bryan sold it by a deed from Milford, which is what ties the two sides of the ocean together. She died at Milford on 20 February 1661. {' + BRY + '}' });
P('robtBaldNC', { n: 'Robert Baldwin', rel: gf(11), dates: 'd. c. 1606',
  bio: 'Of Northchurch in Hertfordshire, the youngest son of Henry and Alice Baldwin. His will left his estate \u201cto his wife Joane and his daughter Anne.\u201d The year of the will is damaged in the scan and is given here only approximately. {' + BRY + '}' });
P('thosBryanAyl', { n: 'Thomas Bryan', rel: gf(11), dates: 'of Aylesbury',
  bio: 'Of Aylesbury in Buckinghamshire, where four of his children were baptised between 1600 and 1606 \u2014 Elizabeth, Alexander on 9 September 1602, Frances and Mary. The genealogist who found the entries wrote \u201cI traced Thomas no further back.\u201d That Alexander of Aylesbury is Alexander of Milford rests on the name, the date and the Baldwin connection rather than on any record that says so, and no wife is named for him. {' + BRY + '}' });
wed('alexBryan', 'annBaldBr');
set('samuelBry', 'par', ['richBryan', 'maryPantry']);
add('samuelBry', 'His parents are now in the tree: Richard Bryan of Milford and Mary Pantry of Hartford, with his grandfather Alexander Bryan, the merchant, above them. He died in 1698 with an inventory taken in New York that calls him Captain. {' + BRY + '}');

/* ===== Whiting ===== */
P('revJohnWhiting', { n: 'Rev. John Whiting', rel: gf(9), dates: 'c. 1635\u20131689', par: ['wmWhiting', 'susWhiting'], lk: 0,
  bio: 'Minister at Hartford, where he died on 8 September 1689 aged fifty-four. He married first, about 1654, Sybil Collins, the mother of Martha and of the Sybil who married another Bryan; and second, in 1673, Phebe Gregson of New Haven. {' + JAC + '}' });
P('sybilCollins', { n: 'Sybil Collins', rel: gm(9), dates: 'd. 1672', par: ['edwCollins', 'marthaCollins'], lk: 0,
  bio: 'Daughter of Edward and Martha Collins, first wife of the Rev. John Whiting, and dead on 3 June 1672. A son was baptised at Cambridge in Massachusetts in 1659, which is where her own family lived. {' + JAC + '}' });
P('edwCollins', { n: 'Edward Collins', rel: gf(10), dates: 'of Cambridge', bio: 'Named by Jacobus as the father of Sybil. Not carried further here. {' + JAC + '}' });
P('marthaCollins', { n: 'Martha Collins', rel: gm(10), dates: '?', bio: 'Wife of Edward Collins and mother of Sybil; her maiden name is not given. {' + JAC + '}' });
P('wmWhiting', { n: 'William Whiting', rel: gf(10), dates: 'd. 1647', lk: 0,
  bio: 'One of the richest men in early Connecticut: \u201cHartford 1636, a wealthy merch. who had been engag. in a patent for lds. at Swamscot with Lord Say and Lord Brook.\u201d He was treasurer of the colony from 1643 until he died in 1647. An English origin at Boxford in Suffolk has been suggested and Savage reports it only as another man\u2019s thought, so it is not entered. {' + SAV + '}' });
P('susWhiting', { n: 'Susanna Whiting', rel: gm(10), dates: 'd. 1673', lk: 0,
  bio: 'Wife of William Whiting, and her maiden name is nowhere given. She was widowed three times \u2014 by Whiting in 1647, by Samuel Fitch of Hartford, and lastly as the second wife of Alexander Bryan of Milford \u2014 and was buried at Middletown on 8 July 1673 from her daughter\u2019s house. Her third marriage makes her, by a turn only these small colonies could produce, both the grandmother of Martha Whiting and the step-grandmother of Martha\u2019s husband. {' + SAV + '}' });
wed('revJohnWhiting', 'sybilCollins'); wed('edwCollins', 'marthaCollins'); wed('wmWhiting', 'susWhiting');
set('marthaWhi', 'par', ['revJohnWhiting', 'sybilCollins']);
add('marthaWhi', 'Her mother was Sybil Collins, the minister\u2019s first wife, and her grandfather William Whiting was treasurer of Connecticut. {' + JAC + '}');

/* ===== Thomas / Preston / Wilmot ===== */
P('josThomas', { n: 'Joseph Thomas', rel: gf(8), dates: 'bp. 1661\u20131739', par: ['johnThomasNH', 'tabithaTh'], lk: 0,
  bio: 'Baptised at New Haven on 9 November 1661 and dead on 10 April 1739 aged seventy-eight. He married Abigail Preston on 21 March 1687/8. {' + JAC + '}' });
P('abigPreston', { n: 'Abigail Preston', rel: gm(8), dates: 'b. 1664', par: ['edwPreston', 'margHurst'], lk: 0,
  bio: 'Born at New Haven in January 1664, daughter of Edward and Margaret (Hurst) Preston, and married to Joseph Thomas in 1688. {' + JAC + '}' });
P('johnThomasNH', { n: 'John Thomas', rel: gf(9), dates: 'd. 1671', lk: 0,
  bio: 'Of New Haven, dead on 15 December 1671. He is an ancestor twice over: his son Joseph was the father of Deborah Thomas, and his daughter Sarah was the mother of Ann Wilmot, whose son John Carrington then married Deborah. No English origin is known for him. {' + JAC + '}' });
P('tabithaTh', { n: 'Tabitha Thomas', rel: gm(9), dates: 'd. 1690', lk: 0, bio: 'Wife of John Thomas of New Haven, dead on 1 April 1690. Her maiden name is a dash in the standard account. {' + JAC + '}' });
P('edwPreston', { n: 'Edward Preston', rel: gf(9), dates: 'bp. 1619\u20131699', par: ['wmPreston', 'elizSale'], lk: 0,
  bio: 'Baptised at Chesham in Buckinghamshire on 14 November 1619, lived at New Haven and at Boston, and died in 1699. {' + JAC + '}' });
P('margHurst', { n: 'Margaret Hurst', rel: gm(9), dates: 'd. 1690', lk: 0, bio: 'Wife of Edward Preston, entered in the New Haven deaths on 28 December 1690 only as \u201cwife of Edward.\u201d Her parents are not given. {' + JAC + '}' });
P('wmPreston', { n: 'William Preston', rel: gf(10), dates: 'bp. 1591\u20131647', par: ['adamPreston', 'isabelBraith'], lk: 0,
  bio: 'A Yorkshireman who married in Buckinghamshire: baptised at Giggleswick on 23 January 1590/1, married at Chesham on 11 October 1613 to Elizabeth Sale, and dead at New Haven in 1647. The Chesham entries are records; the Giggleswick baptism and his parents stand in the genealogist\u2019s square brackets, meaning he accepted them from elsewhere. {' + JAC + '}' });
P('elizSale', { n: 'Elizabeth Sale', rel: gm(10), dates: 'bp. 1590\u20131634', lk: 0, bio: 'Baptised at Chesham on 8 June 1590, married there to William Preston in 1613, and buried there on 22 February 1634, before the family emigrated. {' + JAC + '}' });
P('adamPreston', { n: 'Adam Preston', rel: gf(11), dates: 'of Giggleswick', bio: 'Named in brackets by Jacobus as the father of William Preston, baptised at Giggleswick in Yorkshire in 1591. No record is shown for it. {' + JAC + '}' });
P('isabelBraith', { n: 'Isabel Braithwait', rel: gm(11), dates: '?', bio: 'Named in brackets by Jacobus as the wife of Adam Preston of Giggleswick. {' + JAC + '}' });
wed('josThomas', 'abigPreston'); wed('johnThomasNH', 'tabithaTh'); wed('edwPreston', 'margHurst'); wed('wmPreston', 'elizSale'); wed('adamPreston', 'isabelBraith');
set('deborahTh', 'par', ['josThomas', 'abigPreston']);
set('deborahTh', 'dates', 'bp. 1694\u20131790');
add('deborahTh', 'Her baptism was entered in this tree as 1711, and that was a misreading of a damaged line in the scan. Under her own family Jacobus prints her plainly: \u201cDeborah, b [June 1693], bp 27 May 1694 NHCl, d 5 Jan 1790 ae. 96-6-[28].\u201d A baptism in 1694 agrees with the age on her gravestone and with her place among her brothers and sisters; 1711 agrees with neither. {' + JAC + '}');

P('wmWilmot', { n: 'William Wilmot', rel: gf(9), dates: 'd. 1689', par: ['benjWilmot', 'annWilmotSr'], lk: 0,
  bio: 'Of New Haven, dead in 1689. He married Sarah Thomas on 14 October 1658. {' + JAC + '}' });
P('sarahThW', { n: 'Sarah Thomas', rel: gm(9), dates: 'c. 1640\u20131711', par: ['johnThomasNH', 'tabithaTh'], lk: 0,
  bio: 'Daughter of John and Tabitha Thomas, born about 1640, married to William Wilmot in 1658 and dead at the end of December 1711 aged seventy-two. Her brother Joseph\u2019s daughter Deborah later married her own grandson. {' + JAC + '}' });
P('benjWilmot', { n: 'Benjamin Wilmot', rel: gf(10), dates: 'c. 1590\u20131669', lk: 0, bio: 'Born about 1590 and dead at New Haven on 18 August 1669. No English origin is given for him. {' + JAC + '}' });
P('annWilmotSr', { n: 'Ann Wilmot', rel: gm(10), dates: 'd. 1668', lk: 0, bio: 'Wife of Benjamin Wilmot, dead at New Haven on 7 October 1668; her granddaughter was named for her. {' + JAC + '}' });
wed('wmWilmot', 'sarahThW'); wed('benjWilmot', 'annWilmotSr');
set('annWil', 'par', ['wmWilmot', 'sarahThW']);

/* ===== Bull of Newport ===== */
P('jirehBull2', { n: 'Jireh Bull', rel: gf(8), dates: '1659\u20131709', par: ['jirehBull1'],
  bio: 'A cordwainer of Newport, born in 1659 and dead on 16 July 1709; freeman in 1682, constable in 1687 and sheriff in 1698. He married Godsgift Arnold, and Austin lists their three sons as Jireh in 1682, Benjamin in 1685 and \u201cBenedict, 1687, May 1.\u201d When the eldest died at the Cape Verde Islands in 1709, administration went \u201cto Benjamin and Benedict Bull, brothers of deceased.\u201d That this Benedict is the one who came to Milford is an identification, not a record: it rests on the birth year matching, on Milford\u2019s own tradition that he came from Newport, and on his naming sons Jireh and Benjamin. {' + AUS + '}' });
P('godsgiftArn', { n: 'Godsgift Arnold', rel: gm(8), dates: '1658\u20131691', par: ['govBenArnold', 'damarisWest'],
  bio: 'Born 27 August 1658 and dead on 23 April 1691, daughter \u201cof Benedict & Damaris (Westcott) Arnold\u201d \u2014 the governor. Her youngest son was given her father\u2019s name. {' + AUS + '}' });
P('govBenArnold', { n: 'Gov. Benedict Arnold', rel: gf(9), dates: '1615\u20131678', lk: 0,
  bio: 'The first governor of Rhode Island under the royal charter of 1663, and for years the richest man in the colony. He was the great-grandfather of the Benedict Arnold who went over to the British. He enters this tree through his daughter Godsgift, on the strength of the identification of her son with Benedict Bull of Milford. {' + AUS + '}' });
P('damarisWest', { n: 'Damaris Westcott', rel: gm(9), dates: '?', lk: 0, bio: 'Wife of Governor Benedict Arnold and mother of Godsgift. {' + AUS + '}' });
P('jirehBull1', { n: 'Jireh Bull of Kings Town', rel: gf(9), dates: 'd. by 1685', par: ['govHenryBull'],
  bio: 'Of Kings Town in the Narragansett country, dead before 5 December 1685, when his eldest son made an agreement with his brothers Henry, Ephraim and Ezekiel over the land \u201cwhere their father had lived,\u201d reserving \u201cmy grandfather Bull\u2019s farm\u201d at Newport. The grandfather was the governor. {' + AUS + '}' });
P('govHenryBull', { n: 'Gov. Henry Bull', rel: gf(10), dates: 'd. 1694',
  bio: 'One of the founders of Portsmouth and of Newport, and twice governor of Rhode Island, in 1685 and again in 1690, when he was past eighty and nobody younger would take the office. He died on 22 January 1693/4. The descent to this family runs through his son Jireh of Kings Town and his grandson Jireh the cordwainer. {' + AUS + '}' });
wed('jirehBull2', 'godsgiftArn'); wed('govBenArnold', 'damarisWest');
set('benedictBl', 'par', ['jirehBull2', 'godsgiftArn']);
add('benedictBl', 'His parents can now be named with fair confidence. Austin\u2019s dictionary of Rhode Island gives Jireh Bull of Newport, cordwainer, and Godsgift Arnold a third son, \u201cBenedict, 1687, May 1\u201d \u2014 the very year on record for this man \u2014 and that makes him a great-grandson of Governor Henry Bull and, through his mother, a grandson of Governor Benedict Arnold, whose name he carried. A Newport antiquary of the family wrote that \u201cBenedict Bull came from Newport, and settled in Millford, Ct., about 1711 or 12.\u201d Two things are left open. That same note gives him brothers Joseph and John, where the records give Jireh and Benjamin; and the Bryan genealogy this tree cites for his marriage actually prints 11 December 1716, not 1718. A deed in which Benedict of Milford disposes of Newport land would close the first. {' + AUS + ',' + HBULL + ',' + BRY + '}');

/* ===== Abbe ===== */
P('ebenAbbe', { n: 'Ebenezer Abbe', rel: gf(7), dates: '1683\u20131758', par: ['samAbbe', 'maryKnowlton'], lk: 0,
  bio: 'Born 31 July 1683 in Salem Village, taken to Windham in Connecticut as a boy, and dead there on 5 December 1758. He married Mary Allen at Mansfield on 28 October 1707. His will of 1750 names ten children, among them \u201cZeruiah Marsh.\u201d {' + ABBE + '}' });
P('maryAllenAb', { n: 'Mary Allen', rel: gm(7), dates: 'd. 1766', par: ['joshAllen', 'maryAllenSr'], lk: 0, bio: 'Daughter of Joshua and Mary Allen, early settlers of Mansfield, married to Ebenezer Abbe in 1707 and dead in 1766. {' + ABBE + '}' });
P('joshAllen', { n: 'Joshua Allen', rel: gf(8), dates: 'of Mansfield', bio: 'An early settler of Mansfield in Connecticut, living near what became North Windham. {' + ABBE + '}' });
P('maryAllenSr', { n: 'Mary Allen', rel: gm(8), dates: '?', bio: 'Wife of Joshua Allen of Mansfield; the genealogy leaves her maiden name a blank. {' + ABBE + '}' });
P('samAbbe', { n: 'Samuel Abbe', rel: gf(8), dates: 'c. 1646\u20131698', par: ['johnAbbe'], lk: 0,
  bio: 'Born probably at Wenham about 1646 and dead at Windham in March 1697/8. The Wenham clerk wrote \u201cSamuel Abby and Mary Knowlton maryed the 12th October 1672.\u201d He lived in Salem Village in the years just before the witchcraft trials. {' + ABBE + '}' });
P('maryKnowlton', { n: 'Mary Knowlton', rel: gm(8), dates: 'm. 1672', lk: 0, bio: 'Married Samuel Abbe at Wenham on 12 October 1672. {' + ABBE + '}' });
P('johnAbbe', { n: 'John Abbe', rel: gf(9), dates: 'c. 1613\u2013c. 1690', lk: 0, bio: 'Born in England about 1613 and dead at Salem about 1689\u201390. The family\u2019s genealogists say outright that his birthplace \u201cis unknown.\u201d {' + ABBE + '}' });
wed('ebenAbbe', 'maryAllenAb'); wed('joshAllen', 'maryAllenSr'); wed('samAbbe', 'maryKnowlton');
set('sariahAbby', 'n', 'Zerviah Abbe'); set('sariahAbby', 'aka', 'Sarah Abby; Sariah; Savial Abbey'); set('sariahAbby', 'dates', 'b. 1721');
set('sariahAbby', 'par', ['ebenAbbe', 'maryAllenAb']); set('sariahAbby', 'lk', 0);
set('sariahAbby', 'bio', 'She has been in this tree as Sarah Abby, with no parents and no dates, and the name was the obstacle. She was Zerviah Abbe, born 17 March 1720/1, daughter of Ebenezer and Mary (Allen) Abbe, and she \u201cmarried in Windham, Conn., May 10, 1736, Elihu Marsh, son of Thomas Marsh of Mansfield.\u201d Her father\u2019s will names her as \u201cZeruiah Marsh.\u201d Sarah, Sariah and the Marsh family\u2019s own \u201cSavial Abbey\u201d are all the same unfamiliar Old Testament name going wrong in different hands. The Abbe genealogy follows her children down to \u201cAmos Marsh, b. Sept. 8, 1764; m. Abigail Sutton,\u201d which is this line. {' + ABBE + '}');

/* ===== Marsh ===== */
P('wmMarshSton', { n: 'William Marsh', rel: gf(8), dates: 'of Stonington and Plainfield',
  bio: 'Of Stonington and afterwards Plainfield in Connecticut. The Stonington church admitted \u201cElizabeth, wife Wm. Marsh\u201d on 24 August 1690 and him in 1693, and on 7 September 1690 baptised four of their children together: \u201cMary, William, Thomas, and James.\u201d The story that the family descends from a brother who fled when another was beheaded is repeated in the same book and is legend. {' + MAR1 + '}' });
P('elizYeomans', { n: 'Elizabeth Yeomans', rel: gm(8), dates: 'adm. 1690',
  bio: 'Wife of William Marsh, admitted to the church at Stonington on 24 August 1690. That she was a Yeomans of Stonington, married about 1682, is given by the family genealogist with a \u201cprob.\u201d and a question mark, and is entered here on the same terms. {' + MAR1 + ',' + MAR2 + '}' });
P('eunicePark', { n: 'Eunice Parkhurst', rel: gm(7), dates: 'm. 1712',
  bio: 'Of Plainfield, married to Thomas Marsh on 4 February 1712 according to a lineage printed in 1895. The same compiler nine years earlier had written only \u201che m. (?) Eliza\u201d. The later version is preferred here because it carries an exact date, falls eleven months before the first child, and accounts for a daughter named Eunice \u2014 but it is printed without a citation, and the Plainfield records should be read before it is relied on. {' + MAR1 + ',' + MAR2 + '}' });
wed('wmMarshSton', 'elizYeomans');
set('thomasMarsh', 'par', ['wmMarshSton', 'elizYeomans']); set('thomasMarsh', 'dates', '1687\u20131753'); wed('thomasMarsh', 'eunicePark');
set('elihuMarsh', 'par', ['thomasMarsh', 'eunicePark']); set('elihuMarsh', 'dates', 'b. 1717');
add('thomasMarsh', 'The phrase can be replaced with a parent. He was baptised at Stonington on 7 September 1690 with a sister and two brothers, the children of William and Elizabeth Marsh, and his gravestone says he died on 19 March 1753 \u201cin his 67th yr.\u201d He was a deacon at Windham and then pastor-elect of the Separate church at Mansfield, where he \u201cwas imprisoned Jan., 1746, for preaching without a license, but ordained there same year.\u201d His son Elihu, born 12 July 1717, became a Separate elder after him. {' + MAR1 + '}');
add('thomasHine', 'His wife\u2019s name, at least, is on record: a son Stephen was born on 25 October 1663 to \u201cThomas & Elizabeth\u201d of Milford. {' + JAC + '}');

PROOF.push(['benedictBl', 'jirehBull2', 'likely', 'Benedict Bull of Milford and the governors of Rhode Island',
  'Austin\u2019s Rhode Island dictionary, built from Newport records, gives Jireh Bull and Godsgift Arnold a son Benedict born 1 May 1687 and shows him alive in Newport in 1709. Milford\u2019s Benedict Bull was born in 1687, came from Newport about 1711, and named sons Jireh and Benjamin. No record states that they are the same man, and a family note gives the Milford man different brothers. It is entered as likely, and it carries with it two governors: Henry Bull and Benedict Arnold.', [AUS, HBULL]]);
PROOF.push(['elihuMarsh', 'sariahAbby', 'ok', '\u201cSarah Abby\u201d was Zerviah Abbe',
  'A Windham marriage of 10 May 1736, and her father Ebenezer Abbe\u2019s will naming \u201cZeruiah Marsh,\u201d identify the wife of Elder Elihu Marsh. The Marsh and Abbe genealogies were compiled separately and agree.', [ABBE, MAR1]]);
PROOF.push(['samuelBry', 'richBryan', 'ok', 'Samuel Bryan\u2019s parents',
  'Samuel stands in the printed list of Richard Bryan\u2019s children and is named as a grandchild in Alexander Bryan\u2019s will. His mother is fixed by the Hartford probate court\u2019s own memorandum that Richard Bryan of Milford had married Mary Pantry.', [BRY, MANW]]);
NEXT.push(['Benedict Bull\u2019s Newport land', 'A deed, in Newport or Milford, in which Benedict Bull of Milford sells or releases land that came from Jireh Bull of Newport would turn a likely descent from two Rhode Island governors into a proved one.', '']);
NEXT.push(['Plainfield marriages, 1712', 'Whether Thomas Marsh married Eunice Parkhurst on 4 February 1712 can be settled from the Plainfield, Connecticut vital records, which are in the Barbour Collection.', '']);

const guard = [];
if (PEOPLE.sariahAbby.n !== 'Zerviah Abbe') guard.push('GUARD: Abbe rename');
if (!/1716/.test(PEOPLE.benedictBl.bio)) guard.push('GUARD: Bull date conflict');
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
