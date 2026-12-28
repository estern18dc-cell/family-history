/* dig96 — Mahon and Goodman: turning "nothing found" into a bounded negative.
   The scope below was re-verified in this session against the source files. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;

let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const set = (k, f, v) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k][f] = v };
const add = (k, s) => set(k, 'bio', String(PEOPLE[k].bio || '').trim() + ' ' + s);

const VAM = note('Searched in full: the published marriage-bond and minister\u2019s-return abstracts for '
  + 'Pittsylvania (1767\u20131805), Charlotte (1764\u20131815), Prince Edward (1754\u20131810), Brunswick '
  + '(two separate compilations), Sussex (1754\u20131810), Bedford (1800\u20131853), Southampton '
  + '(1751\u20131853), Mecklenburg (1765\u20131810), Henrico (1680\u20131808), Louisa (1766\u20131815) and '
  + 'Orange (1747\u20131810) counties, Virginia, together with Crozier\u2019s <i>Early Virginia '
  + 'Marriages</i> \u2014 fourteen volumes, searched for every spelling of the surname and separately for '
  + 'every February 1795 entry in all of them.');
const BYRDG = note('Hollis Byrd, <i>History and Genealogy of the Byrd Family\u2026 to A.D. 1907</i>, '
  + 'searched in full. <a href="https://archive.org/details/historygenealogy00byrd">archive.org</a>');

/* ---- 1. Thomas Delaware Mahon: the scope of the negative ---- */
add('TtdMahon',
  'That last negative can now be stated with its edges. The 1795 marriage is absent not from one abstract '
  + 'but from fourteen: every published Virginia county marriage volume that covers the date and could be '
  + 'obtained \u2014 Pittsylvania and all its neighbours, plus Charlotte, Prince Edward, Brunswick twice '
  + 'over, Sussex, Bedford, Southampton, Mecklenburg, Henrico, Louisa, Orange and Crozier\u2019s statewide '
  + 'collection. No Thomas of any spelling of this surname is a groom in any of them, and no '
  + 'Mahon\u2013Johnson marriage appears on or near 18 February 1795 in any of them. One small refinement '
  + 'to what was said above: the forename Delaware does occur in those volumes, exactly once, as a Bedford '
  + 'County groom called Delaware Lockhard \u2014 so it was a real Virginia given name, merely a rare one, '
  + 'and its presence here is not by itself a mark against the record. There is also no published Mahon or '
  + 'Mahan family genealogy on archive.org at all, so no compiler\u2019s account exists to be checked '
  + 'against. {' + VAM + '}');

/* ---- 2. Jane Byrd: the Byrd genealogy itself now searched ---- */
add('TjaneByrd',
  'The Byrd family\u2019s own printed genealogy has now been searched too, and it does not help her. The '
  + '1907 <i>History and Genealogy of the Byrd Family</i> contains exactly one Jane Byrd, and she is '
  + '\u201cElizabeth Jane Byrd, youngest daughter of Colmore E. Byrd and Mary Byrd\u2026 born February '
  + '26th, 1849. She is unmarried and lives with her brother in Baltimore\u201d \u2014 a century too late '
  + 'and plainly not this woman. The surname Dial appears nowhere in any of the fourteen Virginia marriage '
  + 'volumes either. The alternation itself is the strongest thing against her: two unrelated surnames '
  + 'offered for one woman is what a guess looks like, not what a record looks like. '
  + '{' + BYRDG + ',' + VAM + '}');

/* ---- 3. Milly Goodman ---- */
add('TmillyGoodman',
  'Her parents were looked for and are not in print. No Permealla, Permelia or Pamelia Goodman appears in '
  + 'any of the fourteen published Virginia marriage volumes searched for this family; the only Goodman '
  + 'marriage in Pittsylvania\u2019s whole run to 1805 is Susanna Goodman\u2019s in 1804, with Edmund and '
  + 'Samuel Goodman standing as sureties on other bonds. She would have married about 1806 to 1812, just '
  + 'after that volume stops, which is the likeliest reason she is missing rather than absent. The record '
  + 'that would settle her is an Osage County, Missouri probate or guardianship following her death in '
  + '1855, or a Virginia marriage bond carrying a father\u2019s consent. {' + VAM + '}');

/* ---- 4. proof row ---- */
PROOF.push(['TtdMahon', 'TjohnMahon', 'no',
  'John Mahon and Jane Byrd are not supported by any record',
  'The top of the Mahon line comes from prose on a memorial and from nothing else. John Mahon has no '
  + 'record of his own anywhere that could be found; his wife is offered under two unrelated surnames, '
  + 'Byrd and Dial, and the Byrd family\u2019s own 1907 genealogy has no Jane Byrd of this period; and the '
  + 'one fact that would anchor the generation below them, Thomas Delaware Mahon\u2019s Virginia marriage '
  + 'of 18 February 1795, is absent from all fourteen published Virginia county marriage abstracts that '
  + 'cover the date. On top of that, the Revolutionary index entry most often cited as confirming John '
  + 'Mahon of Pittsylvania actually reads \u201cPitts.\u201d for Pittsburg \u2014 a militia payroll at '
  + 'Fort Pitt, as that volume\u2019s own key states. They are kept in the tree because the memorial names '
  + 'them, and marked here as unsupported rather than quietly deleted, so that the next person does not '
  + 'rediscover them and think they are new.', [VAM, BYRDG]]);

/* ---- 5. leads ---- */
NEXT.push(['A possible Johnson Mahon in the 1860 Osage County slave schedule',
  'The Missouri State Archives census index carries three entries for Osage County in 1860 filed under '
  + '\u201cMahon, Johnson\u201d. That index files enslaved people under the name of the person who held '
  + 'them, so the holder appears to have been a man with the forename Johnson. If that reading is right it '
  + 'would be the first trace of the Johnson surname inside this family in a federal record rather than on '
  + 'a memorial, and so the first independent support for Elizabeth Susan Johnson. The schedule image '
  + 'itself has to be read to confirm the holder\u2019s name.', '']);
NEXT.push(['Osage County, Missouri probate',
  'Three women on this line \u2014 Milly Goodman, Elizabeth Susan Johnson and Polly Little \u2014 are all '
  + 'open ends whose husbands died in Missouri with land. Osage County probate and guardianship files are '
  + 'not online in any form, but they are the single body of record most likely to name all three '
  + 'families, since a widow\u2019s dower and an heirs\u2019 division both require the kin to be set out '
  + 'by name.', '']);

/* ---- guards ---- */
const guard = [];
if (!/fourteen/.test(PEOPLE.TtdMahon.bio)) guard.push('GUARD: Mahon scope missing');
if (!/Colmore/.test(PEOPLE.TjaneByrd.bio)) guard.push('GUARD: Byrd genealogy quote missing');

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
