/* dig94 — Virginia / Overton cluster on Joan's side (line hb).
   Source newly brought in: W. P. Anderson, "Anderson-Overton" (Cincinnati, 1945),
   whose Chapter I reprints a family tree prepared by the professional genealogist
   William Clayton Torrence, July-November 1912. Read from the rendered page image
   of printed p. 3, NOT from the OCR, which mangles the dates. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;

let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const set = (k, f, v) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k][f] = v };
const P = (k, o) => { if (PEOPLE[k]) throw new Error('exists ' + k); PEOPLE[k] = Object.assign({ lk: 1 }, o) };
const add = (k, s) => set(k, 'bio', String(PEOPLE[k].bio || '').trim() + ' ' + s);

/* ---- the new source ---- */
const TOR = note('W. P. Anderson, <i>Anderson-Overton: A Continuation of Anderson Family Records</i> '
  + '(Cincinnati, 1945), ch. I, printed p. 3, reprinting a family tree prepared by the Virginia '
  + 'genealogist William Clayton Torrence, July\u2013November 1912. Read from the page image; the '
  + 'scanned text of this book is badly corrupted and turns several of its dates to noise. '
  + '<a href="https://archive.org/details/andersonovertonc00ande">archive.org</a>');

/* ---- 1. William Overton: corroboration, new patent detail, and a date that survived a challenge ---- */
add('TwmOverton',
  'All of this is now confirmed a second time, from a source with no connection to the family register. '
  + 'A tree drawn up by the Virginia genealogist William Clayton Torrence in 1912, printed in 1945, has him '
  + '\u201cborn in England 3 December 1628, emigrated to Virginia, to whom, with Eben Jones a patent issued '
  + 'on 23 April 1681, for 4600 acres of land in New Kent County (later Hanover) on South side of Pamunkey '
  + 'River, on Falling Creek, for the transportation of ninety two persons and among the headrights were '
  + 'William and Elizabeth Overton.\u201d Three things follow from that sentence. The patent was not his '
  + 'alone but shared with one Eben Jones; the ninety-two headrights at the standard fifty acres a head come '
  + 'to four thousand six hundred acres exactly, so the two figures check against each other; and he counted '
  + 'himself and his wife among the ninety-two, which was ordinary practice and is also a third witness that '
  + 'her name was Elizabeth. The second patent is given in the same breath \u2014 \u201con 29 October 1690 '
  + 'William Overton and John Lyddall had a patent for 837 acres of land in St Peter\u2019s Parish, New Kent '
  + '(later Hanover) County above the main fork of Pamunkey next above land granted Jonathan Norwood and '
  + 'Ambrose Clare.\u201d His birth date was tested in the course of this and held: the index at the front of '
  + 'the same book prints 1638, ten years adrift, but the page itself reads 1628 and agrees with the register. {' + TOR + '}');

/* ---- 2. Anne Waters: the will corroborated from the second source ---- */
add('TanneWaters',
  'Torrence\u2019s 1912 tree sets out the same will independently, down to the dates \u2014 \u201cwill dated '
  + 'September 29, 1697; proved 4 July 1700\u201d \u2014 and names the same legatees: her son John Waters, '
  + '\u201cwho had long resided in Virginia,\u201d her sons Samuel and Thomas, her son-in-law William Goodwin, '
  + 'and her brother-in-law Caleb Millett. Two independent abstracts of a London will agreeing in every name '
  + 'and both dates is about as firm as a seventeenth-century document gets at this distance. Her own parents '
  + 'are named in neither, and she remains the top of this line. {' + TOR + '}');

/* ---- 3. two of Barbara's siblings, newly documented ---- */
P('TmaryOverton', {
  n: 'Mary Overton', rel: 'Sister of your 7th great-grandmother', line: 'hb', lk: 1,
  par: ['TwmOverton', 'TelizWaters'],
  bio: 'A daughter of William Overton and Elizabeth Waters, and the reason this family appears in print at '
    + 'all. She married Robert Anderson II of St Peter\u2019s and St Paul\u2019s parishes in New Kent, a '
    + 'justice of the peace and a vestryman of St Paul\u2019s from 1705 to 1715, and it is the Anderson '
    + 'descendants who commissioned the genealogy that preserves the Overton patents and the London will. '
    + 'Her sister Barbara is the ancestor in this tree; Mary is the reason we can read about her. {' + TOR + '}'
});
P('TjamesOverton', {
  n: 'Capt. James Overton', rel: 'Brother of your 7th great-grandmother', line: 'hb', lk: 1,
  par: ['TwmOverton', 'TelizWaters'],
  bio: 'Militia officer and vestryman of St Paul\u2019s Parish in Hanover, and the only one of William '
    + 'Overton\u2019s children given a title. Torrence prints his dates as 1638\u20131749, which cannot be '
    + 'right \u2014 that is a hundred and eleven years, and 1638 is the same stray figure the book\u2019s '
    + 'index gives for his father. The death year is probably sound and the birth year is probably a slip for '
    + 'the 1680s or 1690s, but since the book is demonstrably unreliable on exactly this digit, no dates are '
    + 'recorded for him here. {' + TOR + '}'
});

/* ---- 4. proof rows ---- */
PROOF.push(['TwmOverton', 'TwmOverton', 'ok',
  'The Overton patents and the London will, confirmed twice over',
  'Everything this tree says about William Overton rests on two documents: a Virginia land patent of 1681 and '
  + 'a London will of 1697. Both were first read here in the Virginia Magazine of History and Biography for '
  + '1903\u20134. Both have now been read again in a tree drawn up independently by the genealogist William '
  + 'Clayton Torrence in 1912 and printed in 1945, which agrees on the patent\u2019s date, acreage, river, '
  + 'creek and headright count, and on the will\u2019s date, probate date and every legatee. The headright '
  + 'figure also checks internally: ninety-two persons at fifty acres each is four thousand six hundred acres, '
  + 'the exact size of the grant.', [TOR]]);
PROOF.push(['TwmOverton', 'TmaryOverton', 'ok',
  'Two more children of William Overton',
  'Torrence names Mary Overton, who married Robert Anderson II, and Capt. James Overton, vestryman of St '
  + 'Paul\u2019s in Hanover, as children of William Overton in the same sentence that gives his birth and his '
  + 'patents. They are entered here as Barbara\u2019s brother and sister on that one source, which is why both '
  + 'are marked likely rather than proved.', [TOR]]);

/* ---- 5. leads ---- */
NEXT.push(['W. P. Anderson\u2019s companion volume on the Overtons',
  'The 1945 book repeatedly refers its Overton detail to a separate work by the same compiler, <i>The Early '
  + 'Descendants of Wm. Overton & Elizabeth Waters of Virginia, and Allied Families</i>, published 1938, under '
  + 'the symbol WO. That book carries the Overton descent itself, which the 1945 volume only summarises. It '
  + 'was not found on archive.org in this round and is the single most likely place to find William '
  + 'Overton\u2019s English parents and the rest of his children.', '']);
NEXT.push(['The 1681 and 1690 patents in the land office abstracts',
  'Nugent\u2019s <i>Cavaliers and Pioneers</i> abstracts the Virginia land patents directly from the land '
  + 'office books. The first volume, which was read in this round, stops at 1666 and so does not reach either '
  + 'Overton patent. The volume covering 1666\u20131695 would give both the 1681 and the 1690 grants at first '
  + 'hand, including the full list of ninety-two headrights \u2014 a list of ninety-two named people arriving '
  + 'in Virginia, which is worth having for its own sake.', '']);

/* ---- guards ---- */
const guard = [];
if (!/1628/.test(PEOPLE.TwmOverton.bio)) guard.push('GUARD: Overton birth year lost');
if (!/Eben Jones/.test(PEOPLE.TwmOverton.bio)) guard.push('GUARD: co-patentee missing');
if (!/Caleb Millett/.test(PEOPLE.TanneWaters.bio)) guard.push('GUARD: Waters will detail missing');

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
