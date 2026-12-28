/* dig102 — Helen's side, Essex County / Boston / Marlborough cluster. Every quotation re-read in the source file. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;
let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const set = (k, f, v) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k][f] = v };
const P = (k, o) => { if (PEOPLE[k]) throw new Error('exists ' + k); PEOPLE[k] = Object.assign({ lk: 1, line: 'a' }, o) };
const add = (k, s) => set(k, 'bio', String(PEOPLE[k].bio || '').trim() + ' ' + s);
const wed = (a, b) => { PEOPLE[a].sp = [...new Set([...(PEOPLE[a].sp || []), b])]; PEOPLE[b].sp = [...new Set([...(PEOPLE[b].sp || []), a])] };
const gf = n => 'Your ' + n + 'th great-grandfather', gm = n => 'Your ' + n + 'th great-grandmother';


const GRAY = note('M. D. Raymond, <i>Gray Genealogy</i> (Tarrytown, 1887), p. 142, printing the family record of Dr. Ebenezer Gray of Windham. <a href="https://archive.org/details/graygenealogybei1887raym">archive.org</a>');
const BOS9 = note('<i>Boston Births, Baptisms, Marriages and Deaths, 1630\u20131699</i> (Record Commissioners, 9th report), births of 1687 and marriages of 1695. <a href="https://archive.org/details/reportofrecordco09bost">archive.org</a>');
const COFF = note('Joshua Coffin, <i>A Sketch of the History of Newbury</i> (1845), appendix, p. 321. <a href="https://archive.org/details/sketchofhistoryo01coff">archive.org</a>');
const DOW1 = note('G. F. Dow, ed., <i>The Probate Records of Essex County, Massachusetts</i>, vol. 1, pp. 52\u201353 (Webster) and 60\u201361 (Satchwell). <a href="https://archive.org/details/probaterecordsof01dowg">archive.org</a>');
const EQC4 = note('<i>Records and Files of the Quarterly Courts of Essex County</i>, vol. 4, p. 226 (1670). <a href="https://archive.org/details/recordsfilesofqu04esse">archive.org</a>');
const VIS = note('F. W. Weaver, ed., <i>The Visitations of the County of Somerset, 1531 and 1573, with Additional Pedigrees</i> (Exeter, 1885), pp. 120\u2013121, from British Museum Harleian MS 1559. <a href="https://archive.org/details/visitationscoun00benogoog">archive.org</a>');
const LOW99 = note('D. R. Lowell, <i>The Historic Genealogy of the Lowells of America</i> (1899), pp. xvii\u2013xviii. <a href="https://archive.org/details/historicgenealo00lowegoog">archive.org</a>');
const CHES = note('Joseph L. Chester, \u201cThe Family of Dummer,\u201d <i>New England Historical and Genealogical Register</i> 35 (1881), pp. 254\u2013271. <a href="https://archive.org/details/newenglandhistor35wate">archive.org</a>');
const DAVIS = note('Walter Goodwin Davis, <i>The Ancestry of Sarah Johnson</i> (Portland, 1960), Towne pp. 31\u201332 and Blessing pp. 37\u201340. <a href="https://archive.org/details/ancestryofsarahj00davi_0">archive.org</a>');
const PERL = note('Sidney Perley, <i>The History of Salem, Massachusetts</i>, vol. 1 p. 391 (Lemon) and vol. 2 pp. 227 (Seers) and 304 (West). <a href="https://archive.org/details/historyofsalemma02perl">archive.org</a>');
const HUDS = note('Charles Hudson, <i>History of the Town of Marlborough</i> (1862), pp. 450\u2013451; and C. W. Manwaring, <i>Digest of the Early Connecticut Probate Records</i>, vol. 1, p. 369, for Thomas Stow\u2019s will. <a href="https://archive.org/details/historyoftownofm00huds">archive.org</a>');
const MVR = note('<i>Vital Records of Marlborough, Massachusetts</i>, pp. 132 and 287, with deaths. <a href="https://archive.org/details/vitalrecordsofma01marl">archive.org</a>');

/* Gray: wrong mother */
set('TsusannaBaster', 'n', 'Susannah Langdon'); set('TsusannaBaster', 'dates', 'b. Plymouth, Devon');
set('TsusannaBaster', 'bio', 'This tree had the wrong woman here. It took Joseph Gray\u2019s mother from a Boston marriage of 15 April 1695, \u201cSamuel Gray of Salem & Susanna Baster of Boston\u201d \u2014 but Joseph was born on 6 December 1687, eight years before that wedding, and \u201cSamuel & Susanna Gray\u201d had been having children in Boston since 1684. Her name comes from her own son. Dr. Ebenezer Gray of Windham, Joseph\u2019s brother, left a family record: \u201cMy mother\u2019s maiden name was Susannah Langdon; she was born in Plymouth, Devonshire, England,\u201d and she died a widow in Boston at a daughter\u2019s house. The record was printed in 1887 and the manuscript has not been seen. {' + GRAY + ',' + BOS9 + '}');
set('TsamuelGray', 'dates', 'c. 1657\u2013c. 1705');
set('TsamuelGray', 'bio', 'Born in Dorset about 1657, by his son\u2019s account: \u201cMy father\u2019s name was Samuel Gray. He was born in Dorsetshire, old England, about the year 1657 \u2026 My father died in Boston in the 48th year of his age.\u201d That makes him an immigrant and not the \u201cSamuel Gray of Salem\u201d who married Susanna Baster in 1695, who was a different man. The same record says his son Joseph \u201cmar. Capt. Sear\u2019s daughter of Boston, and died in about the 30th year of his age, leaving five or six children,\u201d which is this line exactly. His English parents are unknown. {' + GRAY + ',' + BOS9 + '}');

/* Webster */
P('johnWebIps', { n: 'John Webster of Ipswich', rel: gf(10), dates: 'd. c. 1646', line: 'h', lk: 0,
  bio: 'Of Ipswich in Massachusetts, dead by 1646, when his widow petitioned \u201cthat her eldest son, John, should have the land called the farm, of about 32 acres \u2026 when he is twenty-one years.\u201d Tradition, and nothing better, brings him from Ipswich in Suffolk. {' + DOW1 + '}' });
P('maryShatswell', { n: 'Mary Shatswell', rel: gm(10), dates: 'living 1650', line: 'h',
  bio: 'Widow of John Webster of Ipswich, who took her children to Newbury and married John Emery there on 29 October 1650. Her maiden name rests on the will of John Satchwell of Ipswich, who in 1646 left \u201cto my sister webster about seaven yards of stuff\u201d; sister could mean sister-in-law, so it is probable and no more. {' + DOW1 + ',' + COFF + '}' });
P('anneBatt', { n: 'Anne Batt', rel: gm(9), dates: 'm. 1653', line: 'h', lk: 0, bio: 'Married John Webster at Newbury on 13 June 1653. {' + COFF + '}' });
wed('johnWebIps', 'maryShatswell'); wed('TjohnWebster', 'anneBatt');
set('TjohnWebster', 'par', ['johnWebIps', 'maryShatswell']); set('TjohnWebster', 'dates', 'b. c. 1632'); set('TmaryWebster', 'par', ['TjohnWebster', 'anneBatt']);
add('TjohnWebster', 'He was the eldest son of John Webster of Ipswich, born about 1632, who \u201ccame to Newbury with his mother and brothers\u201d and married Anne Batt there on 13 June 1653. The proof is in his own mouth: in 1670 \u201cJohn Emery, aged forty-two years, and John Webster, aged thirty-eight years, deposed \u2018that our father Emerry hath Injoyed and made use of this meadow\u2019\u201d \u2014 the stepfather his mother had married in 1650. {' + COFF + ',' + EQC4 + ',' + DOW1 + '}');

/* Lowle */
P('richLowle', { n: 'Richard Lowle', rel: gf(12), dates: 'of Somerset', par: ['johnLowleP', 'apolynLev'],
  bio: 'Father of Percival, according to a pedigree in a seventeenth-century herald-painter\u2019s manuscript that ends \u201cPercivall Lowle 1591, in New England 1639.\u201d His wife is shown only as a daughter of a Percivall, and the family historians admit they \u201cdo not find upon what authority\u201d she has been made a daughter of Edmund Percival of Weston-in-Gordano. {' + VIS + ',' + LOW99 + '}' });
P('johnLowleP', { n: 'John Lowle', rel: gf(13), dates: 'of Portbury', bio: 'Of Portbury and Clevedon in Somerset. The pedigree marries him to \u201cApolyn, d. of Richard Leversedg,\u201d and his will is said to name her and their son Richard \u2014 said, because the wills are reported at second hand from the <i>Heraldic Journal</i> and no one quotes where they are recorded. {' + VIS + ',' + LOW99 + '}' });
P('apolynLev', { n: 'Apolyn Leversedge', rel: gm(13), dates: 'living 1547', par: ['richLeversedge'], bio: 'Daughter of Richard Leversedge and wife of John Lowle of Portbury. {' + VIS + ',' + LOW99 + '}' });
P('richLeversedge', { n: 'Richard Leversedge', rel: gf(14), dates: 'will 1547', bio: 'A Somerset gentleman whose will, proved 28 July 1547, is reported to name his daughter Apolyn. {' + LOW99 + '}' });
wed('johnLowleP', 'apolynLev');
set('TpercivalL', 'par', ['richLowle']);
add('TpercivalL', 'The near part of his English pedigree deserves more credit than it was given here. It is not an invention of 1899: it was printed in 1885 from Harleian MS 1559, Richard Mundy\u2019s compilation of the Somerset visitations, where the line runs John Lowle and Apolyn Leversedge, their son Richard, and \u201cPercivall Lowle 1591, in New England 1639.\u201d It is a herald-painter\u2019s copy and not a signed visitation entry, and the words about New England were added later, so his father and grandfather are entered as likely. The four generations the manuscript sets above them, and all the Norman matter in the family history, are left out. {' + VIS + ',' + LOW99 + '}');

/* Dummer */
P('thosPyldrim', { n: 'Thomas Pyldrim alias Dummer', rel: gf(12), dates: 'd. c. 1625', par: ['johnPyldryn', 'alicePyldryn'],
  bio: 'So he appears in the manor court rolls of Bishopstoke in Hampshire \u2014 the family used both surnames. He lived at Allington in South Stoneham and afterwards at Swaythling, was alive on 24 September 1625 and dead by the following March. Colonel Chester, who worked the rolls, made the Thomas of Chicknell his third son; he found no will, so that link rests on the rolls. The second son was Richard Dummer, who went to Newbury in New England and grew rich there. {' + CHES + '}' });
P('joanePyldrim', { n: 'Joane Dummer', rel: gm(12), dates: '?', bio: 'Wife of Thomas Pyldrim alias Dummer, who joined him in a settlement of land: \u201cwho she was, or when she died, I have been unable to ascertain.\u201d {' + CHES + '}' });
P('johnPyldryn', { n: 'John Pyldryn', rel: gf(13), dates: 'd. 1574', lk: 0, bio: 'A yeoman of Durley in Hampshire, whose will, dated 1 December and proved 11 December 1574, names \u201cmy son John and my son Thomas.\u201d {' + CHES + '}' });
P('alicePyldryn', { n: 'Alice Pyldryn', rel: gm(13), dates: 'living 1574', lk: 0, bio: 'Wife of John Pyldryn of Durley. Chester could not find who she was. {' + CHES + '}' });
wed('thosPyldrim', 'joanePyldrim'); wed('johnPyldryn', 'alicePyldryn');
set('TthomasDummer', 'par', ['thosPyldrim', 'joanePyldrim']);
add('TthomasDummer', 'He inherited Chicknell, sometimes called Dummer Park, from his father Thomas Pyldrim alias Dummer, and his will leaves \u201cTo my eldest daughter, Joane Nelson, widow, 20 shillings, and to her son and daughter, Samuel and Mercy Nelson, my grandchildren, each \u00a350.\u201d Chester did not believe he ever went to New England. {' + CHES + '}');

/* Towne, Blessing */
P('johnTowneY', { n: 'John Towne', rel: gf(11), dates: 'of Great Yarmouth', lk: 0,
  bio: 'Of Great Yarmouth in Norfolk, where the register of St. Nicholas has two sons baptised to him \u2014 \u201cArthur, bapt. Aug. 28, 1597\u201d and \u201cWilliam, bapt. March 18, 1598(9)\u201d \u2014 and his marriage to Margaret Walden on 1 September 1600. The first boy is entered as son of John and Alice and the second as son of John and Elizabeth, so either the clerk slipped or there were two wives, and William\u2019s mother is left blank. He was never a freeman of the town. {' + DAVIS + '}' });
set('williamTo', 'par', ['johnTowneY']); set('williamTo', 'dates', 'bp. 1599\u2013c. 1673');
add('williamTo', 'His baptism is found: 18 March 1598/9 at St. Nicholas, Great Yarmouth, son of John Towne. Two dates here differ from the best modern account, which has the marriage on 25 April 1620, not 25 March, and his death at Topsfield about 1673, with administration at the June court that year. {' + DAVIS + '}');
add('joannaTo', 'She was about seventy-five in 1670, so born near 1595, and she had three sisters at Great Yarmouth. One of them, Alice Firmage, died at Boston in 1656 leaving \u201cTo my sister Joan Towne, my old cloth gown.\u201d Their parents are not found. The one Blessing marriage in the whole Suffolk index is John Blyssynge and Joane Preaste at Somerleyton in 1569, and the sisters were \u201cmost likely\u201d that couple\u2019s granddaughters \u2014 a careful genealogist\u2019s inference, with no will to back it. {' + DAVIS + '}');

/* Sears */
P('alexSeersSr', { n: 'Alexander Seers', rel: gf(10), dates: 'd. 1667', line: 'h',
  bio: 'A ship\u2019s master of Salem, who died in the spring of 1667 leaving a widow Mary and two living sons, Robert and \u201cAlexander, born May 25, 1664.\u201d That boy would have been twenty-two when the Boston shipwright Alexander Sears had his first child in 1686; the name is rare, and both men lived by ships. No deed or guardianship has been found that says the Salem orphan became the Boston shipwright, so the link is likely and unproved. {' + PERL + '}' });
P('maryLemon', { n: 'Mary Lemon', rel: gm(10), dates: 'bp. 1639', line: 'h', par: ['robtLemon'], bio: 'Baptised at Salem in April 1639, daughter of Robert Lemon; she married Alexander Seers and, within months of his death, Stephen Searls. Her father\u2019s will leaves \u201cto my dafter seers\u201d half a crown. {' + PERL + '}' });
P('robtLemon', { n: 'Robert Lemon', rel: gf(11), dates: 'of Salem', line: 'h', bio: 'Of Salem, father of the Mary who married Alexander Seers. {' + PERL + '}' });
wed('alexSeersSr', 'maryLemon'); set('TalexSears', 'par', ['alexSeersSr', 'maryLemon']);
add('TalexSears', 'He was probably the Alexander born at Salem on 25 May 1664 to Alexander Seers, mariner, and Mary Lemon, and left fatherless at three. His son-in-law\u2019s brother remembered him as \u201cCapt. Sear.\u201d {' + PERL + ',' + GRAY + '}');

/* West, Stow, Morse, Woollcutt */
add('TthomasWest', 'A planter at Salem from 1658 with a brother Henry, a saddler. He married Phebe Waters on 11 October 1658; she died on 16 April 1674 and he married Mary Tenney that October, and was living in 1701. Savage brings him over in the Mary and John in 1634, but that looks like an older Thomas West merged with him. No parents are known. {' + PERL + '}');
if (PEOPLE.TphebeWest) { set('TphebeWest', 'n', 'Phebe Waters'); set('TphebeWest', 'dates', 'd. 1674'); add('TphebeWest', 'Her surname was Waters, and she died on 16 April 1674. Savage guessed she was a daughter of Richard Waters of Salem, but his will of 1676 names five daughters and she is not among them, nor is any West grandchild. {' + PERL + '}'); }
add('TsamuelStow', 'Print gives him two different fathers and proves neither. Savage: \u201cI guess he was s. of Nathaniel of Concord.\u201d Marlborough\u2019s historian makes him a son of Thomas Stow of Concord and Middletown, born 1645, and has him die on 9 February 1721 aged 76. But Thomas Stow\u2019s will of 1681 names sons John, Nathaniel and Thomas and no Samuel. On either theory he was a grandson of John Stow of Roxbury; which son was his father is not shown. {' + HUDS + '}');
set('jonM', 'dates', 'd. 1754');
add('jonM', 'He married Mary Stow at Marlborough on 13 June 1706 and their daughter was entered as \u201cHefziba, d. Jonathan and Mary, Aug. 16, 1714.\u201d Mary died on 20 February 1727, he married Mary Church in 1729, and he died on 8 January 1754. The town history gives him no parents. {' + MVR + '}');
add('joannaE', 'Her first name is in doubt three ways. The Newbury record of the marriage on 4 January 1684/5 calls the bride Hannah; Coffin\u2019s history prints her as Mary Emerson; this tree has Joanna. {' + COFF + '}');

PROOF.push(['TjosephGray1', 'TsusannaBaster', 'ok', 'Joseph Gray\u2019s mother was not Susanna Baster', 'The Baster marriage is dated 15 April 1695; Joseph was born to Samuel and Susanna Gray on 6 December 1687. His brother\u2019s family record names their mother as Susannah Langdon of Plymouth in Devon and their father as a Dorset man born about 1657.', [BOS9, GRAY]]);
PROOF.push(['TjohnWebster', 'johnWebIps', 'ok', 'John Webster of Newbury was the Ipswich man\u2019s eldest son', 'His mother\u2019s petition names her eldest son John; she married John Emery of Newbury in 1650; and in 1670 John Webster, aged thirty-eight, deposed about \u201cour father Emerry.\u201d', [DOW1, EQC4, COFF]]);
PROOF.push(['TpercivalL', 'richLowle', 'likely', 'Percival Lowle\u2019s father', 'A pedigree in Harleian MS 1559, printed in 1885, gives Percival as son of Richard and grandson of John Lowle and Apolyn Leversedge. It is a herald-painter\u2019s compilation, and the supporting wills are cited only at second hand.', [VIS, LOW99]]);
NEXT.push(['A deed for the Salem house lot of Alexander Seers', 'If Alexander Sears, shipwright of Boston, ever sold or released his father\u2019s land at Salem, the Essex deeds will say so and settle who he was.', '']);
NEXT.push(['Wills of John Lowle of Portbury and Richard Leversedge', 'Both are reported to exist, the second proved 28 July 1547. Found and read, they would turn Percival Lowle\u2019s grandfather from likely to proved.', '']);

const guard = [];
if (PEOPLE.TsusannaBaster.n !== 'Susannah Langdon') guard.push('GUARD: Langdon');
if (/Norman/.test(PEOPLE.richLowle.bio)) guard.push('GUARD: no Norman');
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
