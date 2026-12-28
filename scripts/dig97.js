/* dig97 — the Fort Scott Sanborn sheet of 1884, the first map record in the tree. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;

let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const R = (k, o) => { if (REC[k]) throw new Error('record exists ' + k); REC[k] = Object.assign({ h: [] }, o) };
const add = (k, s) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k].bio = String(PEOPLE[k].bio || '').trim() + ' ' + s };

const SANB = note('Sanborn Fire Insurance Map from Fort Scott, Bourbon County, Kansas, sheet 1 of 8, '
  + 'November 1884. Sanborn Map and Publishing Co., 117 Broadway, New York. Library of Congress, '
  + 'Geography and Map Division, item sanborn02960_001, taken from the Library\u2019s own open data '
  + 'release. <a href="https://www.loc.gov/item/sanborn02960_001/">loc.gov</a>');

R('fortscott1884', {
  t: 'Fort Scott, Kansas, drawn street by street in 1884',
  d: 'November 1884',
  k: 'Fire insurance map, sheet 1 of 8. Library of Congress, Geography and Map Division.',
  p: ['TccSommers', 'TjuliaOSull'],
  c: [SANB],
  y: 1884,
  ty: 'Map',
  s: 'The town the Sommerses lived in, surveyed building by building while they were in it.',
  tx: 'Population 9,500. Prevailing Winds S.W. \u2014 Water Facilities, very good. Works on Marmaton '
    + 'River, foot of Orange Str\u2026 56 hydrants. Fire Department, no steam or hand engines, 3 '
    + 'independent hose carts drawn by hand, kept in different parts of the city, 500 ft. hose to each '
    + 'cart, 1 hook & ladder truck.'
});

add('TccSommers',
  'The town he lived in can be seen as he saw it. Fire insurance surveyors went through Fort Scott in '
  + 'November 1884, when he was fifty-two, and drew every building in it \u2014 each one coloured for what '
  + 'it was built of, yellow for frame, pink for brick, blue for stone \u2014 with the population set down '
  + 'at the top as 9,500 and the fire department described as having no engines at all, only three hose '
  + 'carts pulled by hand and one hook and ladder truck. The index to that sheet lists Mary Queen of '
  + 'Angels Church, and a Catholic church is drawn in on the key map at the south-west corner of the '
  + 'grid. That is almost certainly the parish he and Julia belonged to and were buried from. '
  + '{' + SANB + '}');

NEXT.push(['The registers of Mary Queen of Angels, Fort Scott',
  'The 1884 fire insurance map of Fort Scott names a Mary Queen of Angels Church, and Christopher '
  + 'Sommers and Julia O\u2019Sullivan were buried from a Catholic cemetery in the town. American '
  + 'Catholic parish registers of the nineteenth century frequently record the Irish parish a couple came '
  + 'from, which is the one thing most needed on this line: both were born in Ireland in the early 1830s '
  + 'and neither has a known townland. The registers are held by the Diocese of Wichita and are not '
  + 'online.', '']);

/* ---- guards ---- */
const guard = [];
if (!REC.fortscott1884) guard.push('GUARD: record not added');
if (!/Mary Queen of Angels/.test(PEOPLE.TccSommers.bio)) guard.push('GUARD: parish detail missing');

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
  '| people', Object.keys(PEOPLE).length, '| records', Object.keys(REC).length, '| leads', NEXT.length);
