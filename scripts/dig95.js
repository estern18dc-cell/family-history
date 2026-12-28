/* dig95 — Joan's side: Loughridge, Ellison and Baker.
   Every quotation below was re-read in the source file by this session, not taken on report. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;

let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const set = (k, f, v) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k][f] = v };
const P = (k, o) => { if (PEOPLE[k]) throw new Error('exists ' + k); PEOPLE[k] = Object.assign({ lk: 1 }, o) };
const add = (k, s) => set(k, 'bio', String(PEOPLE[k].bio || '').trim() + ' ' + s);

const CALD = note('<i>Caldwell\u2019s Illustrated Historical Atlas of Adams County, Ohio, 1797\u20131880</i> '
  + '(1880), printed p. 35, sketch of J. A. Loughridge. The scanned text renders the surname '
  + '\u201cLougiiiiidge,\u201d so the page was read as an image. '
  + '<a href="https://archive.org/details/caldwellsillustr00arms">archive.org</a>');
const STIV2 = note('Evans and Stivers, <i>A History of Adams County, Ohio</i> (1900), pp. 277\u2013279, the '
  + 'sketch of Andrew Ellison. Note that the usable scan is not the one the catalogue offers first: '
  + '<i>ahistoryadamsco00stivgoog</i> carries no searchable text at all, while '
  + '<a href="https://archive.org/details/bub_gb_8HwUAAAAYAAJ">bub_gb_8HwUAAAAYAAJ</a> is the same book '
  + 'fully readable.');
const STIV3 = note('Evans and Stivers, <i>A History of Adams County, Ohio</i> (1900), printed p. 557, in the '
  + 'sketch of William Ellison of Manchester. '
  + '<a href="https://archive.org/details/bub_gb_8HwUAAAAYAAJ">archive.org</a>');
const BRYAN = note('William S. Bryan and Robert Rose, <i>A History of the Pioneer Families of Missouri</i> '
  + '(St Louis, 1876), p. 240, under Montgomery County. '
  + '<a href="https://archive.org/details/historyofpioneer00bryauoft">archive.org</a>');
const STCH = note('<i>History of St. Charles, Montgomery, and Warren Counties, Missouri</i> (National '
  + 'Historical Co., 1885), pp. 765\u2013766. '
  + '<a href="https://archive.org/details/historyofstcharl00nati">archive.org</a>');
const DUNC = note('R. S. Duncan, <i>A History of the Baptists in Missouri</i> (1882), searched in full: '
  + 'twenty-five Bakers, not one of them Robert. '
  + '<a href="https://archive.org/details/historyofbaptist00dunc">archive.org</a>');

/* ---- 1. William Loughridge: the doubt about Tyrone answered, and four years in Pennsylvania ---- */
add('TwmLoughridge',
  'That doubt can now be answered, because a printed sketch of his own son says it outright. '
  + 'Caldwell\u2019s atlas of Adams County, published in 1880 while two of William\u2019s children were '
  + 'still alive to be asked, opens the sketch of J. A. Loughridge: \u201cThe father of our subject, '
  + 'William Loughridge, was born in Tyrone county, Ireland, in 1771, and emigrated to America in 1803, '
  + 'and settled in Carlisle, Pa., where he remained until 1807, when he removed to Adams county, and '
  + 'settled in Monroe township, on the head waters of Island creek, on the farm now owned by M. F. Wade, '
  + 'where he lived and died, in 1851. He reared a family of nine children, five sons and four daughters. '
  + 'Only two of these children now survive, W. B. Loughridge, who lives in Indiana, and J. A. Loughridge, '
  + 'who lives in Manchester.\u201d The birth year and the death year match what is on record here, which '
  + 'is some warrant for the rest. Two things in it are new: he did not come straight to Ohio but spent '
  + 'four years at Carlisle in Pennsylvania, from 1803 to 1807, and his farm was in Monroe township on the '
  + 'head waters of Island creek rather than in Manchester itself. The Tyrone statement still has to be '
  + 'set against the Irish evidence, where every Loughridge in the will calendars is of Antrim; but it is '
  + 'now a statement in print from the family\u2019s own generation, not an inference from the neighbours. '
  + '{' + CALD + '}');

/* ---- 2. Andrew Ellison's captivity, as the county history corrected it ---- */
add('TandrewEll',
  'The capture is told at length in the county history, and told there specifically to correct the version '
  + 'that had been in print since 1838. Howe\u2019s <i>Historical Collections of Ohio</i> had copied it '
  + 'bodily out of McDonald\u2019s <i>Sketches</i>; the 1900 account came instead from a granddaughter, who '
  + 'had it from her mother Anne Barr, who had it from her husband John Ellison junior, who had it from '
  + 'Andrew himself. He was walking to his farm two miles east of Manchester with his dinner in a basket '
  + 'when \u201cthe first intimation he had of their presence was the rattling of their shot pouches.\u201d '
  + 'They ran him half a mile up a steep hill, tied him to a tree with buffalo thongs while they scouted, '
  + 'then took his hat and his basket, made him march in moccasins and carry a heavy load, and tied him to '
  + 'a tree again at night. His wife raised the alarm when he did not come home. The rescue party under '
  + 'Major Beasley \u2014 not General Massie, as the printed versions had it \u2014 found the hat, the shoes '
  + 'and the cut thongs next morning and then deliberately turned back, reasoning that pursuit would get '
  + 'him killed and that he stood a better chance of escaping alive. He was taken to the Chillicothe towns '
  + 'and made to run the gauntlet, \u201cin which ordeal he was severely beaten,\u201d then on to Detroit, '
  + 'where an Englishman named Brent heard his story and bought him from the Indian who claimed him '
  + '\u2014 \u201cfor a blanket, and not for $100 as stated by Howe\u201d \u2014 clothed him and paid his '
  + 'way home. He came by water to Cleveland and walked the rest, reaching Manchester in September 1793 '
  + 'and surprising his family, who had heard nothing of him since the day he left. About 1797 he took up '
  + 'land on Lick Fork of Brush Creek and built a stone house modelled on the houses he had known in '
  + 'Ireland; it is said that he and his wife climbed the hill opposite when it was finished and agreed '
  + 'they had the grandest house in the country. {' + STIV2 + '}');

/* ---- 3. John Ellison: a third witness for Tyrone, and an unresolved emigration date ---- */
add('TjohnEllison',
  'The Tyrone origin now has a third witness independent of the gravestone: the same county history says '
  + 'of this man\u2019s son that \u201cAndrew Ellison and his wife, Mary, were both born in County Tyrone, '
  + 'Ireland,\u201d and elsewhere places the birth of a grandson at Almah in County Tyrone in 1779. The '
  + 'year of the crossing, though, is not settled, and the same book gives two answers. In the sketch of '
  + 'Cyrus Ellison it says John \u201cemigrated from Ireland in 1785\u201d; but it also has Andrew reaching '
  + 'Manchester from Kentucky in the winter of 1790, and has Andrew\u2019s son John, born at Almah in 1779, '
  + 'coming \u201cwith his father and mother when he was eleven years of age,\u201d which is 1790 again. '
  + 'The two need not contradict \u2014 a family can land in 1785 and take five years to reach the Ohio '
  + 'frontier by way of Kentucky \u2014 but 1785 is a date for the Atlantic crossing and 1790 a date for '
  + 'the arrival in Adams County, and the memorial\u2019s bare \u201che emigrated in 1785\u201d should not '
  + 'be read as settling where they were in between. {' + STIV2 + '}');

/* ---- 4. a second brother ---- */
P('TjohnEllisonJr', {
  n: 'John Ellison', rel: 'Brother of your 4th great-grandfather', line: 'el', lk: 1,
  dates: '1752\u20131826', par: ['TjohnEllison'],
  bio: 'An elder brother of Robert, and until now not in this tree at all. The county history names him in '
    + 'passing while describing his son: \u201cWilliam Ellison was born in Manchester, Ohio, June 19, 1796. '
    + 'His father, John Ellison, was born in Ireland in 1752, the son of John Ellison, born in Ireland in '
    + '1730.\u201d That one sentence is the only printed statement found anywhere that puts the elder John '
    + 'Ellison in an explicit parent-and-child relationship with a named person, which makes it unexpectedly '
    + 'valuable for a line otherwise held together by gravestones. He \u201clocated at Manchester and '
    + 'purchased land extensively,\u201d married Mary Bratton in Ireland, and died on 21 February 1826 at '
    + 'the age of seventy-four. {' + STIV3 + '}'
});
P('TmaryBratton', {
  n: 'Mary Bratton', rel: 'Wife of your 4th great-grandfather\u2019s brother', line: 'el', lk: 1,
  dates: '1767\u20131866?', sp: ['TjohnEllisonJr'],
  bio: 'Born in Ireland on 28 September 1767 and married there to John Ellison; the county history says she '
    + '\u201cdied in Manchester in her one hundreth year,\u201d spelling and all, which would put her death '
    + 'about 1866. She and her husband \u201chad eight children who grew to maturity and eight who died in '
    + 'infancy.\u201d {' + STIV3 + '}'
});
PEOPLE.TjohnEllisonJr.sp = ['TmaryBratton'];

/* ---- 5. Rev. Robert Baker was a Methodist, and a caution about his children ---- */
add('TrobertBaker',
  'He was a Methodist, not a Baptist, and this is the one printed sketch of him. Bryan and Rose\u2019s '
  + '<i>Pioneer Families of Missouri</i> has it whole: \u201cRev. Robert Baker came from Tennessee to '
  + 'Missouri at a very early date, and was one of the first Methodist preachers in Montgomery county. He '
  + 'organized the first church of that denomination in this county, at the house of Rev. Drury Clanton, '
  + 'who was also a Methodist preacher\u2026 and the church was organized in 1819. Baker was an old '
  + 'revolutionary soldier and drew a pension from the government, all of which he gave to his church and '
  + 'the Sunday-school cause.\u201d The county history of 1885 says the same thing from the Clanton side, '
  + 'naming him and Clanton together as the two men who organised that first congregation on the branch '
  + 'called Pinch, five miles from Danville. The denomination was tested rather than assumed: R. S. '
  + 'Duncan\u2019s history of the Missouri Baptists, searched entire, has twenty-five Bakers in it and not '
  + 'one Robert. One line of the sketch needs flagging rather than quoting: it says \u201che had two sons, '
  + 'Jacob and Esau\u201d \u2014 and then spends the rest of the paragraph on how comically unalike the two '
  + 'were in height, which is plainly an anecdote and not a list of his children. '
  + '{' + BRYAN + ',' + STCH + ',' + DUNC + '}');

add('TthBaker',
  'One caution belongs on this link. The only printed sketch of his father names two sons, Jacob and Esau, '
  + 'and does not name Thomas. That is weak evidence against him \u2014 the sentence exists to set up a '
  + 'joke about the two brothers\u2019 heights, not to enumerate a family, and such sketches routinely name '
  + 'one or two children out of ten. His own birth in Virginia in 1800 sits well enough with a father born '
  + 'in Augusta County, Virginia, who only afterwards went by way of Tennessee to Missouri. But the '
  + 'parentage rests on compiled descent rather than on a record naming him as Robert\u2019s son, and it is '
  + 'marked likely here for that reason. {' + BRYAN + '}');

/* ---- 6. the 1788 deeds are one conveyance, not two ---- */
add('TannaBaker',
  'A small correction to how those deeds are counted: they are not two sales but one. The first, on 5 '
  + 'February 1788, passes 430 acres on Stalnakers Creek for five shillings; the second, the next day, to '
  + 'the same John Hatton senior, passes the same land for four hundred pounds. That is a lease and release, '
  + 'the ordinary eighteenth-century way of conveying land in two instruments on consecutive days, so her '
  + 'name appears twice in one transaction rather than in two. It makes her no less certainly his wife, '
  + 'since the dower release is the whole point of naming her, but it is one record and should be counted '
  + 'as one.');

/* ---- 7. proof rows ---- */
PROOF.push(['TwmLoughridge', 'TwmLoughridge', 'likely',
  'Tyrone, stated in print by his son\u2019s generation',
  'This tree had treated William Loughridge\u2019s County Tyrone birth as an inference from the Ellisons '
  + 'next door, and had set against it the fact that every Loughridge in the Northern Irish will calendars '
  + 'is of Antrim. Caldwell\u2019s atlas of 1880 now supplies a direct statement, in a sketch of his son '
  + 'taken while two of his children were living: born in Tyrone county, Ireland, in 1771. The birth and '
  + 'death years in the same sentence match the gravestone evidence. This raises Tyrone from a guess to a '
  + 'printed family statement, without quite settling it against the Antrim pattern.', [CALD]]);
PROOF.push(['TjohnEllison', 'TjohnEllisonJr', 'likely',
  'The only printed statement of this man\u2019s fatherhood',
  'The Ellison line above Robert rests almost entirely on gravestones. One sentence in the 1900 county '
  + 'history does better, naming three generations in a row: William Ellison of Manchester, born 1796; his '
  + 'father John, born in Ireland in 1752; and his grandfather John, born in Ireland in 1730. It is a single '
  + 'source and a recollection at two removes, so the new brother is entered as likely.', [STIV3]]);
PROOF.push(['TrobertBaker', 'TrobertBaker', 'ok',
  'Methodist, not Baptist',
  'Two independent printed sources make Rev. Robert Baker one of the first Methodist preachers in '
  + 'Montgomery County, Missouri, and the organiser with Drury Clanton of its first Methodist congregation '
  + 'in 1819. The contrary possibility was tested directly rather than left open: R. S. Duncan\u2019s '
  + 'history of the Baptists in Missouri, searched in full, contains no Robert Baker at all.',
  [BRYAN, STCH, DUNC]]);

/* ---- 8. leads ---- */
NEXT.push(['Cumberland County, Pennsylvania, 1803 to 1807',
  'William Loughridge is now known to have spent four years at Carlisle in Pennsylvania between landing in '
  + '1803 and reaching Ohio in 1807. That is a narrow window in a single county, and it is where his '
  + 'marriage to Margaret Anderson may well be recorded \u2014 she is otherwise a complete blank. '
  + 'Cumberland County deeds and tax lists for those four years, and the registers of the Carlisle First '
  + 'Presbyterian and Big Spring congregations, are the places to look.', '']);
NEXT.push(['Rev. Robert Baker\u2019s pension file',
  'Bryan and Rose say plainly that he drew a Revolutionary pension, and he appears in none of the printed '
  + 'state compilations for Kentucky, Tennessee or Missouri, which means the file is federal. A widow\u2019s '
  + 'application under the acts of 1836 and 1838 had to prove the marriage, so if Rebecca outlived him she '
  + 'would have had to give her maiden name and the date and place of the wedding. It is the single record '
  + 'most likely to end the search for her surname.', '']);
NEXT.push(['Franklin County, Missouri marriages, about 1820 to 1822',
  'Polly Little\u2019s first recorded child was born in Franklin County in September 1823 and the county '
  + 'was organised in 1818, so a Baker\u2013Little marriage should stand in its earliest marriage volume. '
  + 'No Franklin County marriage abstract is online and no Little family of the right date appears in any '
  + 'printed history of these counties, so her parentage waits on that register.', '']);

/* ---- guards ---- */
const guard = [];
if (!/Carlisle/.test(PEOPLE.TwmLoughridge.bio)) guard.push('GUARD: Loughridge Carlisle detail missing');
if (!/Methodist/.test(PEOPLE.TrobertBaker.bio)) guard.push('GUARD: Baker denomination missing');
if (!/for a blanket/.test(PEOPLE.TandrewEll.bio)) guard.push('GUARD: Ellison captivity detail missing');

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
