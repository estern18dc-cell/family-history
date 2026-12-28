/* dig103 — Helen's side, Newark / New York / Boston / Lancaster cluster. Every quotation re-read in the source file. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;
let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const set = (k, f, v) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k][f] = v };
const P = (k, o) => { if (PEOPLE[k]) throw new Error('exists ' + k); PEOPLE[k] = Object.assign({ lk: 1, line: 'v' }, o) };
const add = (k, s) => set(k, 'bio', String(PEOPLE[k].bio || '').trim() + ' ' + s);
const wed = (a, b) => { PEOPLE[a].sp = [...new Set([...(PEOPLE[a].sp || []), b])]; PEOPLE[b].sp = [...new Set([...(PEOPLE[b].sp || []), a])] };
const gf = n => 'Your ' + n + 'th great-grandfather', gm = n => 'Your ' + n + 'th great-grandmother';


const CONG = note('S. H. Congar, \u201cGenealogical Notices of the First Settlers of Newark,\u201d in <i>Proceedings Commemorative of the Settlement of Newark</i> (New Jersey Historical Society, 1866), p. 117. <a href="https://archive.org/details/proceedingscomme00newa">archive.org</a>');
const WYM = note('T. B. Wyman, <i>The Genealogies and Estates of Charlestown</i>, vol. 2 (1879), p. 704, Newell nos. 32, 35 and 42. <a href="https://archive.org/details/genealogiesestat02wyma">archive.org</a>');
const BM30 = note('<i>Boston Marriages from 1752 to 1809</i> (Record Commissioners, 30th report), pp. 55, 374 and 443; and C. K. Bolton, <i>Marriage Notices, 1785\u20131794</i>, for the Smith\u2013Newell notice of January 1792. <a href="https://archive.org/details/volumeofrecordsr1903bost">archive.org</a>');
const BOND = note('Henry Bond, <i>Genealogies of the Families and Descendants of the Early Settlers of Watertown</i>, p. 795; and G. W. Gunnison, <i>A Genealogy of the Descendants of Hugh Gunnison</i> (1880), p. 35. <a href="https://archive.org/details/genealogiesoffam00bond">archive.org</a>');
const NJW = note('<i>Calendar of New Jersey Wills</i>, vol. 1, p. 255; and baptisms of the Reformed Dutch Church of New York, 1703\u20131718, in <i>New York Genealogical and Biographical Record</i> vols. 15 and 18. <a href="https://archive.org/details/calendarofnewjer00newj">archive.org</a>');
const LANC = note('Alexander Harris, <i>A Biographical History of Lancaster County</i> (1872), pp. 319\u2013320; and Ellis and Evans, <i>History of Lancaster County</i> (1883), Salisbury township. <a href="https://archive.org/details/biographicalhist00harr">archive.org</a>');
const DANC = note('<i>Journal of Jasper Danckaerts, 1679\u20131680</i> (1913 edition), p. 47. <a href="https://archive.org/details/journalofjasper00danc">archive.org</a>');
const VPL = note('W. G. Ver Planck, \u201cThe Ver Planck Family,\u201d <i>New York Genealogical and Biographical Record</i> 24 (1893), p. 39. <a href="https://archive.org/details/newyorkgenealog1893gree">archive.org</a>');
const EVJ = note('J. O. Evjen, <i>Scandinavian Immigrants in New York, 1630\u20131674</i> (1916), pp. 19 and 33\u201334. <a href="https://archive.org/details/scandinavianimmi00evje">archive.org</a>');
const NELS = note('William Nelson, <i>History of the City of Paterson and the County of Passaic</i> (1901), pp. 135\u2013136. <a href="https://archive.org/details/historyofcityofp00nels">archive.org</a>');

P('stephenDavis', { n: 'Stephen Davis', rel: gf(9), dates: 'd. c. 1691',
  bio: 'One of the first settlers of Newark, at Hartford in 1646 and a freeman of Connecticut in 1648. Newark\u2019s genealogist says he \u201chad Thomas, John, and Jonathan; the first two divided lands in 1692; and in 1694 took lands in right of their father, an old settler, he being dec.,\u201d and then gives that Thomas the death date, age and children of the man in this tree. The link rests on his reading of the town\u2019s land divisions, which have not been checked here. Thomas\u2019s mother is not named; the widow Ward was a second wife. {' + CONG + '}' });
set('thomasDa', 'par', ['stephenDavis']); set('thomasDa', 'dates', 'c. 1660\u20131738');
add('thomasDa', 'He died on 20 January 1738 aged seventy-eight, and was probably a son of Stephen Davis, an original settler of Newark. The same notice lists his children as \u201cThomas, eldest, Jonathan, Stephen, James, Apphia Vanderpool, Sarah Ball, and Mary Wolcott,\u201d where the will abstract calls the last one the wife of John Wilcock. {' + CONG + '}');

P('captJohnNewell', { n: 'Capt. John Newell', rel: gf(6), dates: 'of Boston', line: 'h',
  bio: 'Probably Martha\u2019s father. What is certain is her stepmother: Mary Newell, who died at Charlestown in 1830 aged 81, left a will that \u201cdevised to dau.-in-law Martha, wife of B. Homans\u201d \u2014 daughter-in-law then meaning stepdaughter \u2014 and gave plate marked I. (M.) N. Boston\u2019s intentions of 1779 have \u201cCapt. John Newell & Mary Welles,\u201d which fits the initials and the will\u2019s \u201csister-in-law Hannah Wells.\u201d Benjamin Homans administered the estate of Mary\u2019s son Andrew in 1808. Martha\u2019s own mother would be an earlier wife; a John Newell married Prudence Harris in 1765, and Martha had a probable sister Prudence who married Isaac Smith junior in 1792, but Boston had more than one John Newell and that step is not entered. {' + WYM + ',' + BM30 + '}' });
set('martha', 'par', ['captJohnNewell']);
add('martha', 'A lead to her family at last: she is named as stepdaughter in the 1818 will of Mary Newell of Boston, widow, apparently of Capt. John Newell. Her son Isaac Smith Homans was very likely named for the Isaac Smith who married Miss Prudence Newell in 1792. {' + WYM + ',' + BM30 + '}');
add('thomas', 'Watertown\u2019s historian adds that his first wife died there on 8 August 1740, that he and Mary Gunnison were published at Kittery five weeks later, on 13 September, and that he was constable of Watertown in 1744\u20135. The Gunnison genealogy calls him \u201can Englishman\u201d and records that \u201ctradition mourns over the fact that her husband treated her unkindly.\u201d No place of origin is given anywhere. {' + BOND + '}');

P('jacobYsel', { n: 'Jacob Yselsteyn', rel: gf(7), dates: 'd. 1725', line: 't',
  bio: 'A bricklayer, in New York until at least 1718 and at Perth Amboy by 1722, where administration on his estate went to \u201chis widow Catherin Islestein\u201d on 21 December 1725. Four children were baptised in the Dutch church at New York between 1703 and 1718, among them the Marytje and Matheus who reappear as Islestines at Perth Amboy. Deborah is not in that register and was presumably born after the move. No record names her parents; she is placed here because this is the only Islestine household there was. {' + NJW + '}' });
P('catlyntjeVD', { n: 'Catlyntje Van Deursen', rel: gm(7), dates: 'living 1725', line: 't', bio: 'Wife of Jacob Yselsteyn, named with him at four New York baptisms, and his administratrix at Perth Amboy in 1725. {' + NJW + '}' });
wed('jacobYsel', 'catlyntjeVD'); set('TdeborahIsle', 'par', ['jacobYsel', 'catlyntjeVD']);
add('TdeborahIsle', 'She was probably one of the last children of Jacob Yselsteyn, bricklayer, and Catlyntje Van Deursen, born at Perth Amboy about 1720\u201325. The Matthias taken here for her father was their son, baptised in 1715, and so her brother. {' + NJW + '}');

add('maryHop', 'The authority for her name is a county history: Samuel Houston \u201cmarried Sarah, daughter of John and Mary Hopkins, in the year 1787.\u201d Her surname is unknown. {' + LANC + '}');
add('johnHop', 'A John Hopkins kept the White Horse in Salisbury township during the Revolution and sat in the Pennsylvania legislature from 1787; he may be this man or his son, and the county histories seem to have run two Johns together. A Lancaster County will would separate them. {' + LANC + '}');
add('samHou1', 'One small fact favours the early arrival: \u201cA mill was erected near the Leacock line by John Houston in the year 1752 or 1753,\u201d in Salisbury township, which puts a John Houston on the ground sixteen years before the 1769 crossing one account gives the family. {' + LANC + '}');
add('guillaumeV', 'Valenciennes comes from his son. Two Labadist travellers at New York in September 1679 \u201cconversed with the first male born of Europeans in New Netherland, named Jean Vigne. His parents were from Valenciennes and he was now about sixty-five years of age.\u201d That is the whole evidence: hearsay, but from the first generation. {' + DANC + '}');
add('adrienne', 'A father named Jean Cuvellier has been proposed for her in print, on the strength of a man called \u201cbrother\u201d in her second husband\u2019s will; the proposal was challenged when it was made and is not entered here. {' + DANC + '}');
add('abrahamVp', 'His own descendants, writing the family up in 1893, could give him no parents and only \u201cborn prior to 1610.\u201d They add that Maria Vigne \u201cis said to have been a widow, her married name being Roos\u201d when he married her. {' + VPL + '}');
add('albertB', 'He had a brother Arent Andriessen, also from Fredrikstad and also a tobacco planter, who seems to have come in the same ship and became one of the first proprietors of Schenectady. Their father was an Andries and nothing more is known; of any link to the noble Bratts of Norway the best study says it \u201ccan not be ascertained.\u201d {' + EVJ + '}');
set('TadriaenPost', 'dates', 'd. 1677');
add('TadriaenPost', 'He came in 1650 as superintendent of Baron van der Capellen\u2019s colony on Staten Island, was carried off by the Indians in the attack of 1655 with \u201chis wife, five children and a servant girl,\u201d and ended as lieutenant of the militia at Bergen, where he died on 28 February 1677. Margarita was baptised at New Amsterdam on 6 June 1657. His wife\u2019s name is not on record \u2014 \u201cThe records do not give us the name of Madam Post\u201d \u2014 and the name some trees give her has no support. She was at Zutphen in Gelderland in November 1657, which is the only hint of where they came from. {' + NELS + '}');

PROOF.push(['martha', 'captJohnNewell', 'likely', 'Martha Newell\u2019s family', 'Mary Newell\u2019s will of 1818 names Martha, wife of B. Homans, as her stepdaughter; Mary appears to be the Mary Welles who was published to Capt. John Newell in 1779. That Capt. John was Martha\u2019s father follows from the will but is not stated in it.', [WYM, BM30]]);
PROOF.push(['TdeborahIsle', 'jacobYsel', 'likely', 'Deborah Islestine\u2019s parents', 'Jacob Yselsteyn moved from New York to Perth Amboy about 1720 and died there in 1725; his known children reappear there. Deborah, married in 1752, fits as a last child. No record names her parents.', [NJW]]);
NEXT.push(['Suffolk probate: Mary Newell, 1831', 'The full will of Mary Newell of Boston (dated 8 October 1818, proved 11 January 1831), and any probate of Capt. John Newell, would name Martha Homans\u2019s father outright. New North Church baptisms of 1765\u201370 would give her mother.', '']);
NEXT.push(['Newark town records, 1692 and 1694', 'The land divisions in which Thomas and John Davis took up land \u201cin right of their father\u201d Stephen are the proof of that link, and are in the printed Records of the Town of Newark.', '']);
const guard = [];
if (PEOPLE.martha.par[0] !== 'captJohnNewell') guard.push('GUARD: Newell');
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
