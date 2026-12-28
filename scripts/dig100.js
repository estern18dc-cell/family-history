/* dig100 — Helen's side, Springfield / Hartford / Brimfield cluster. Every quotation re-read in the source file. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;
let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const set = (k, f, v) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k][f] = v };
const P = (k, o) => { if (PEOPLE[k]) throw new Error('exists ' + k); PEOPLE[k] = Object.assign({ lk: 1, line: 'k' }, o) };
const add = (k, s) => set(k, 'bio', String(PEOPLE[k].bio || '').trim() + ' ' + s);
const wed = (a, b) => { PEOPLE[a].sp = [...new Set([...(PEOPLE[a].sp || []), b])]; PEOPLE[b].sp = [...new Set([...(PEOPLE[b].sp || []), a])] };
const gf = n => 'Your ' + n + 'th great-grandfather', gm = n => 'Your ' + n + 'th great-grandmother';


const BURT = note('H. M. Burt, <i>The First Century of the History of Springfield</i>, vol. 2 (1899), p. 610, under David Morgan. <a href="https://archive.org/details/firstcenturyofhi021899spri">archive.org</a>');
const HYDE = note('C. M. Hyde, <i>Historical Celebration of the Town of Brimfield</i> (1879), genealogies: Morgan p. 434, Merrick p. 433, Shaw p. 449. <a href="https://archive.org/details/cu31924028819435">archive.org</a>');
const LORD = note('<i>McCormick-Hamilton, Lord-Day Ancestral Lines</i> (1957), pp. 663\u2013672, printing the will of Richard Lord of Towcester from Lothrop Withington\u2019s transcript (Archdeaconry of Northampton, Reg. XYZ, f. 74). <a href="https://archive.org/details/mccormickhamilto00unkn">archive.org</a>');
const JOF = note('D. L. Jacobus, <i>History and Genealogy of the Families of Old Fairfield</i>, vol. 1, pp. 220 and 387. <a href="https://archive.org/details/isbn_0806312971_1">archive.org</a>');
const GMB = note('R. C. Anderson, <i>The Great Migration Begins</i>, vol. 3, pp. 1750\u20131753, sketch of Edward Stebbins. <a href="https://archive.org/details/greatmigrationbe0003ande">archive.org</a>');
const BVR = note('<i>Vital Records of Brimfield, Massachusetts, to the Year 1850</i>: Shaw births pp. 123\u2013124 and deaths p. 323; Mun births p. 105 and marriages pp. 216, 223; Moulton births pp. 104\u2013105. <a href="https://archive.org/details/vitalrecordsofbr00newe_0">archive.org</a>');
const SVR = note('<i>Vital Records of Sutton, Massachusetts, to the End of the Year 1849</i>, births p. 22. <a href="https://archive.org/details/vitalrecordsofsu00sutto">archive.org</a>');
const HH = note('D. L. Jacobus and E. F. Waterman, <i>Hale, House and Related Families</i> (1952): Cooper pp. 497\u2013498, Day pp. 509\u2013510. <a href="https://archive.org/details/halehouserelated00jaco">archive.org</a>');
const COLT = note('G. W. Colton, <i>A Genealogical Record of the Descendants of Quartermaster George Colton</i> (1912), pp. 1\u20132. <a href="https://archive.org/details/genealogicalreco00colt">archive.org</a>');

/* Morgan */
P('davidMorgSr', { n: 'David Morgan', rel: gf(9), dates: '1648\u20131731', par: ['milesMorgan', 'prudenceMorg'], lk: 0,
  bio: 'Third child of Miles Morgan of Springfield, born 23 September 1648 and dead on 30 May 1731. The town\u2019s historian prints him whole: \u201cDavid Morgan, son of Miles and Prudence, married Mary Clark, daughter of John and Mary, January 16, 1672,\u201d with a son \u201cDavid, b. February 18, 1679, m. Deborah Colton.\u201d He, and not his son the deacon, is the David Morgan who sat on the General Court\u2019s committee of 1701 to lay out Brimfield: a report of 1731 lists that committee\u2019s members as \u201call deceased,\u201d and he had died that May. {' + BURT + ',' + HYDE + '}' });
P('maryClarkM', { n: 'Mary Clark', rel: gm(9), dates: 'd. 1755', par: ['johnClarkSp', 'maryClarkSr'], lk: 0, bio: 'Daughter of John and Mary Clark, married to David Morgan at Springfield on 16 January 1672 and dead on 22 April 1755, eighty-three years after her wedding. {' + BURT + '}' });
P('johnClarkSp', { n: 'John Clark', rel: gf(10), dates: 'of Springfield', bio: 'Named in the Springfield record only as the father of Mary. Not traced further. {' + BURT + '}' });
P('maryClarkSr', { n: 'Mary Clark', rel: gm(10), dates: '?', bio: 'Wife of John Clark and mother of the Mary who married David Morgan. {' + BURT + '}' });
P('milesMorgan', { n: 'Capt. Miles Morgan', rel: gf(10), dates: 'd. 1699', lk: 0,
  bio: 'One of the founders of Springfield, who came up the Connecticut with William Pynchon in 1636 and held his fortified house against the burning of the town in 1675. A bronze statue of him has stood in Court Square at Springfield since 1882. The financier J. Pierpont Morgan descended from his son Nathaniel; this family descends from his son David. {' + BURT + '}' });
P('prudenceMorg', { n: 'Prudence Gilbert', rel: gm(10), dates: '?', bio: 'First wife of Miles Morgan and mother of David. The Springfield record calls her only Prudence; the surname Gilbert, and the story that he sent to Beverly for her, come from the family genealogy. {' + BURT + '}' });
wed('davidMorgSr', 'maryClarkM'); wed('johnClarkSp', 'maryClarkSr'); wed('milesMorgan', 'prudenceMorg');
set('TdavidMorg', 'par', ['davidMorgSr', 'maryClarkM']);
add('TdavidMorg', 'The \u201csaid to be\u201d can go. He was the son of David Morgan and Mary Clark of Springfield, and so a grandson of Miles: the Springfield record gives the couple a son David born 18 February 1679 who married Deborah Colton, and the Brimfield genealogy gives the deacon the same birthday to the day. One thing to watch lower down: Brimfield\u2019s historian lists his daughters \u201cMary; m. Leonard Hoar, Jr., May 6, 1736\u201d and \u201cMercy\u201d as two separate children, where this tree has treated them as one. {' + BURT + ',' + HYDE + '}');

/* Lord */
P('richLordTow', { n: 'Richard Lord', rel: gf(12), dates: 'will 1610', lk: 0,
  bio: 'A husbandman of Towcester in Northamptonshire. His will, made on 30 May 1610, begins \u201cI Richard Lorde of Towcester in Co of Northton, husbandman,\u201d asks to be buried in the churchyard there, leaves half his goods to his wife Joan, and gives \u201cto Thomas my sonne and to his heires and assignes for eu\u2019r all my Lande ten\u2019ts & hereditaments whatsoeu\u2019r in Towcester.\u201d Three daughters are named with him: Elizabeth, Ellen and Alice. {' + LORD + '}' });
P('joanLordTow', { n: 'Joan Lord', rel: gm(12), dates: 'living 1610', lk: 0, bio: 'Wife of Richard Lord of Towcester, left half his goods by his will of 1610 on condition she claim no dower in his land. {' + LORD + '}' });
P('robtBirdTow', { n: 'Robert Bird', rel: gf(12), dates: 'of Towcester', bio: 'Said to be Dorothy\u2019s father. The statement is made without a baptism or a will behind it, and the book that makes it also wonders whether an \u201cAmye Byrde an old widdowe\u201d buried at Towcester in 1625 was her mother or grandmother, because Dorothy named a daughter Amy \u2014 which is a guess and is offered as one. {' + LORD + '}' });
wed('richLordTow', 'joanLordTow');
set('thomasLordHart', 'par', ['richLordTow', 'joanLordTow']);
add('thomasLordHart', 'His English home is Towcester in Northamptonshire, and his father was Richard Lord, husbandman, whose will of 1610 makes \u201cThomas my sonne\u201d heir to all his land there. Thomas married Dorothy Bird at Towcester on 23 February 1610/11 and eight children were baptised there between 1612 and 1629. Jacobus, working separately, says the same: \u201cThomas and Dorothy (Bird) Lord who came from Towcester, co. Northampton, Eng., 1635.\u201d His own baptism is not quoted anywhere; the 1585 is reckoned back from his age when he sailed. {' + LORD + ',' + JOF + '}');
set('dorothyLord', 'n', 'Dorothy Bird'); set('dorothyLord', 'aka', 'Dorothy, wife of Thomas Lord'); set('dorothyLord', 'par', ['robtBirdTow']);
add('dorothyLord', 'Her maiden name was Bird. She married Thomas Lord at Towcester in Northamptonshire on 23 February 1610/11, and two compilers working apart, one of them Jacobus, print her as Dorothy Bird. That her father was a Robert Bird of Towcester is less secure and is marked so. {' + LORD + ',' + JOF + '}');
add('TannaLord', 'Her age needs a caution. The Towcester register is printed as baptising \u201cAnn\u201d on 18 September 1614, which would make her twenty when she sailed, not the fourteen the passenger list gives and this tree has followed. Her brothers\u2019 and sisters\u2019 list ages are also a year or more adrift from their baptisms, so the list was rough; the two dates are left side by side here. {' + LORD + '}');

/* Stebbins */
P('wmStebbing', { n: 'William Stebbing', rel: gf(11), dates: 'of Black Notley',
  bio: 'Of Black Notley in Essex, where an Edward Stebbing was baptised on 24 February 1594/5 as his son. The standard modern account says that Edward is \u201cprobably\u201d the Hartford deacon, and that Editha \u201cwas a younger sister of Edward Stebbins.\u201d Both steps are probable rather than proved, and no baptism for Editha herself is quoted. {' + GMB + '}' });
set('TedithaSteb', 'par', ['wmStebbing']);
add('TedithaSteb', 'Her father was probably William Stebbing of Black Notley in Essex, by way of her brother: Edward is \u201cprobably the Edward Stebbing baptized at Black Notley, Essex, 24 February 1594/5, son of William Stebbing,\u201d and she is called his younger sister. {' + GMB + '}');

/* Shaw */
P('annShawSr', { n: 'Ann Shaw', rel: gm(8), dates: 'living 1745', lk: 0, bio: 'Wife of Joshua Shaw of Brimfield, named as the mother of six children entered in the town births between 1726 and 1745. Her maiden name is not given. {' + BVR + '}' });
wed('joshuaShaw', 'annShawSr'); set('joshuaShaw', 'dates', 'c. 1687\u20131776'); set('TanneShaw', 'par', ['joshuaShaw', 'annShawSr']);
set('joshuaShaw', 'bio', 'Of Brimfield, and one of its original proprietors. This tree had said he could not be found in any record, and that was wrong: the town\u2019s printed vital records enter six children to \u201cJoshua and Ann\u201d between 1726 and 1745, beginning with \u201cAnn, d. Joshua and Ann, Aug. 30, 1726,\u201d and bury him on \u201cMar. 2, 1776, a. 89.\u201d His own parents are a real dead end. Brimfield\u2019s historian found four Shaws among the first proprietors \u2014 David, Samuel, Joshua and Seth \u2014 \u201cevidently members of the same family, but whose precise relationship the records do not enable us to give.\u201d {' + BVR + ',' + HYDE + '}');
add('TanneShaw', 'The town record gives her birth as 30 August 1726, a year later than the date carried here. {' + BVR + '}');

/* Munn */
add('maryMann', 'The surname is almost certainly Munn. The Brimfield vital records index the two together \u2014 \u201cMAN (see Mun)\u201d \u2014 which the earlier search here missed, and her own grandson was christened Eli Munn Merrick in 1817. Her husband\u2019s brother Jose Merrick married a Rebecca Munn about 1766. The likeliest candidate is the \u201cMary, ch. Benjamin and Rebekah\u201d Mun born 1 October 1749, daughter of Benjamin Mun and Rebekah Russell; but she would be four years older than her husband, other Munn households of the right date had children whose records are not printed, and so she is not wired to parents yet. {' + BVR + ',' + HYDE + '}');
set('maryMann', 'aka', 'Mary Munn');

/* Bound */
P('johnBounds', { n: 'John Bounds', rel: gf(8), dates: 'of Sutton', line: 'k', bio: 'Of Sutton in Massachusetts, where he was a selectman in 1732. Entered here as Ruth\u2019s father on the strength of a birth record and a pair of names, not of any document that says so. {' + SVR + '}' });
P('euniceBounds', { n: 'Eunice Bounds', rel: gm(8), dates: 'living 1726', bio: 'Wife of John Bounds of Sutton and mother of the Ruth born there in 1726. {' + SVR + '}' });
wed('johnBounds', 'euniceBounds'); set('dorothyMo', 'par', ['johnBounds', 'euniceBounds']);
add('dorothyMo', 'A probable birth has been found for her: \u201cBOUNDS, Ruth, d. John and Eunice, Sept. 21, 1726,\u201d at Sutton. What recommends it is her own children \u2014 her first son was entered at Brimfield as \u201cJohn Bound, s. John and Ruth,\u201d with her maiden name for a middle name, and a daughter was Eunice \u2014 and the Brimfield Moultons were marrying at Sutton in those very years. What counts against it is that she would have been fifteen years and eight months old at her wedding in May 1742. It is entered as likely, with that difficulty stated. {' + SVR + ',' + BVR + '}');

/* Cooper, Day, Colton, Gardner */
P('sarahCoopW', { n: 'Sarah, wife of Thomas Cooper', rel: gm(10), dates: 'd. 1688', aka: 'Sarah Slye?',
  bio: 'Born in England and dead at Northampton on 8 May 1688. Jacobus prints her as \u201cSarah [Slye?],\u201d and the reason is a will made in Maryland: Robert Slye, in January 1670, left \u201cmy plantation called Lapworth to my nephew Timothy Cooper, and Norwood, Lapworth Lodge and Clear Doubt to my nephew Thomas Cooper, both of Springfield in New England.\u201d Her sons were his nephews, so she was very probably his sister. {' + HH + '}' });
wed('TthomasCoop', 'sarahCoopW'); set('sarahDay', 'par', ['TthomasCoop', 'sarahCoopW']); set('TmaryCooper', 'par', ['TthomasCoop', 'sarahCoopW']);
add('TthomasCoop', 'His parents are not known to anyone. He came in 1635 as an apprentice of Francis Stiles, a carpenter who had been settled in London, \u201chence Cooper was probably from London\u201d \u2014 and that is as far as the best study of him goes. His wife is a better lead than he is: two of their sons were left Maryland plantations by an uncle, Robert Slye. {' + HH + '}');
add('TrobertDay', 'One false trail can be closed. Two Robert Days of about thirty crossed within a year of each other, and an older authority made the Hartford man the one from Stanstead Abbotts in Hertfordshire who came in the Hopewell in 1635. Jacobus rejected it: \u201cThe deciding factor is that the Cambridge records show Robert Day to have received 3 acres in Westend Field, 4 Aug. 1634, hence he must have been the immigrant of 1634 with wife Mary.\u201d Any pedigree that starts him at Stanstead Abbotts is therefore the wrong man\u2019s, and Ipswich was only the port he sailed from. {' + HH + '}');
add('georgeColton', 'The Sutton Coldfield origin has been tested, not just doubted. His descendants\u2019 genealogist reported that the parish registers there, \u201cwhich seem to be full and complete from 1603 down, have been examined at different times for facts relating to our ancestor, and again, lately, for this work, but without result.\u201d {' + COLT + '}');
add('deborahGardner', 'Even her surname hangs by one thread: the Colton genealogy admits it rests on a single family manuscript whose authority \u201ccannot be traced.\u201d That book adds that no Gardner was among the early settlers, which is mistaken \u2014 a Samuel Gardner was at Wethersfield and Hartford from 1641, and by her age she could be his sister. Nothing says she was. {' + COLT + '}');

PROOF.push(['TdavidMorg', 'davidMorgSr', 'ok', 'Deacon David Morgan was Miles Morgan\u2019s grandson', 'The Springfield record gives David and Mary (Clark) Morgan a son David born 18 February 1679 who married Deborah Colton; the Brimfield genealogy gives Deacon David Morgan that same birthday and that same wife. Two towns\u2019 records, one man.', [BURT, HYDE]]);
PROOF.push(['thomasLordHart', 'richLordTow', 'ok', 'Thomas Lord of Hartford came from Towcester', 'Richard Lord\u2019s will of 1610 names his son Thomas heir to his land at Towcester; the baptisms of eight children there match, in name and order, the family that sailed in 1635; and Jacobus independently gives the same origin and the same wife, Dorothy Bird.', [LORD, JOF]]);
PROOF.push(['dorothyMo', 'johnBounds', 'likely', 'Ruth Bound of Sutton', 'A Sutton birth of 1726 to John and Eunice Bounds, and Ruth\u2019s own children named John Bound and Eunice, point to this family. No record links them, and she would have married at fifteen.', [SVR, BVR]]);
NEXT.push(['Monson records for Mary Munn', 'Benjamin Merrick\u2019s first wife was a Munn of Brimfield or Monson. The Monson town vital records are unpublished, and the printed minister\u2019s list stops in 1774; either those or a Hampshire County probate for Benjamin Munn would say which Mary she was.', '']);
NEXT.push(['The Stebbing article', 'Whether a baptism exists for Editha Stebbins at Black Notley, and who William Stebbing\u2019s wife was, is in <i>The American Genealogist</i>, vol. 31, pp. 193\u2013201, which is not online.', '']);

const guard = [];
if (PEOPLE.dorothyLord.n !== 'Dorothy Bird') guard.push('GUARD: Bird rename');
if (!/fifteen/.test(PEOPLE.dorothyMo.bio)) guard.push('GUARD: Bound caveat');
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
