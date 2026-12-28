/* dig98 — Fort Scott: the parish named from a second source, its priest, and a naming caution. */
const fs = require('fs');
const D = require('./data.js');
const { PEOPLE, EV, PL, NOTES, VOY, REC, PROOF, CONF, NEXT, STORY, ORIG, DEPTH, OTHER } = D;

let N = Math.max(...Object.keys(NOTES).map(Number).filter(n => !isNaN(n)));
const note = t => { N++; NOTES[String(N)] = t; return String(N) };
const add = (k, s) => { if (!PEOPLE[k]) throw new Error('missing ' + k); PEOPLE[k].bio = String(PEOPLE[k].bio || '').trim() + ' ' + s };

const ANDR = note('A. T. Andreas, <i>History of the State of Kansas</i> (Chicago, 1883), Bourbon County: '
  + 'the parish history at about p. 1074 and the sketch of Rev. F. J. Wattron in the Fort Scott '
  + 'biographies. Read directly in the page text. '
  + '<a href="https://archive.org/details/historyofstateof00andr">archive.org</a>');
const KSVR = note('Kansas began registering deaths statewide on 1 July 1911; the certificates are held by '
  + 'the Kansas Department of Health and Environment, Office of Vital Statistics, and on microfilm at the '
  + 'Kansas Historical Society. '
  + '<a href="https://www.kansashistory.gov/p/genealogy-vital-records-in-kansas/11313">kansashistory.gov</a>');
const CHRAM = note('Searched: the Library of Congress Chronicling America collection, filtered to Kansas. '
  + 'The only Fort Scott title digitised in it is the <i>Colored Citizen</i> for 1878 and 1879, so no Fort '
  + 'Scott paper of 1902 or 1911 is in the corpus at all. '
  + '<a href="https://www.loc.gov/collections/chronicling-america/">loc.gov</a>');

/* ---- 1. the parish, confirmed independently, with its priest and a caution ---- */
add('TccSommers',
  'That reading of the map turns out to be right, and it can be checked against prose. Andreas\u2019s state '
  + 'history of 1883, published the year before the surveyors came, describes \u201cthe Catholic Church '
  + '\u2018Mary, Queen of Angels,\u2019 Fort Scott\u201d and dates the congregation to 1860, founded by '
  + 'Jesuits out of the Osage Mission. So a commercial fire-insurance map and a county history, made a year '
  + 'apart and for completely different purposes, name the same parish. The history also names the man who '
  + 'would have kept its registers through the whole of this family\u2019s time there: Rev. Francis J. '
  + 'Wattron, born in France in 1834, who came to Fort Scott on 9 December 1874, had about fifty families '
  + 'in his charge and also served St. Patrick\u2019s at Fulton, and who stayed until he died in 1904. He '
  + 'is the priest who would have buried Christopher in 1902 and written the entry. The same page explains '
  + 'where the burying ground came from: the church held about thirteen acres, five given by the Town '
  + 'Company at the edge of the city limits and five more adjoining them but outside the limits, given by '
  + 'W. Gallagher, with three further acres bought cheaply \u2014 and land just outside the city limits is '
  + 'exactly where a Catholic cemetery of that date would be. One caution before anyone writes to a parish '
  + 'office: the cemetery is recorded here as St. Mary\u2019s and the parish is Mary, Queen of Angels. Those '
  + 'may well be the same foundation under two names, but nothing seen yet proves it, and they should not '
  + 'be treated as interchangeable. {' + ANDR + '}');

/* ---- 2. Julia: the certificate lead made exact ---- */
add('TjuliaOSull',
  'That lead can be made exact, and it is a near thing. Kansas began registering deaths statewide on 1 '
  + 'July 1911. She died on 18 October 1911 \u2014 three and a half months inside the new system, where her '
  + 'husband, dying in 1902, missed it by nine years. A certificate for her ought therefore to exist, and '
  + 'it is the cheapest document anywhere that could name her father and her mother\u2019s maiden name and '
  + 'give a birthplace in Cork more exact than the county. It is the single most valuable record left '
  + 'outstanding on this whole side of the family. Note also that no newspaper route can substitute: the '
  + 'only Fort Scott title digitised in the Library of Congress newspaper collection is the <i>Colored '
  + 'Citizen</i> of 1878 and 1879, so neither her 1911 obituary nor her husband\u2019s in 1902 can be found '
  + 'there, however carefully it is searched. {' + KSVR + ',' + CHRAM + '}');

/* ---- 3. Hugh Cook ---- */
add('ThughCook',
  'His certificate would be well inside the system \u2014 registration began on 1 July 1911 and he died in '
  + 'May 1915 \u2014 so that is the record to send for. The burial record is harder but not lost: the '
  + 'Montgomery County society\u2019s statement that the Independence cemeteries were left out \u201csince '
  + 'these cities have records\u201d means Mount Hope\u2019s register is held by the City of Independence '
  + 'itself rather than by any archive or website, though the society adds that some of those city records '
  + 'have been lost or destroyed by fire. A newspaper notice is a third route and also an offline one: no '
  + 'Independence paper of 1915 is in the Library of Congress collection, and the county\u2019s own 1903 '
  + 'history, searched in full, contains no Hugh Cook at all \u2014 its only Cook sketches are a James F. '
  + 'and a David S., neither of them his. {' + KSVR + ',' + CHRAM + '}');

/* ---- 4. proof row ---- */
PROOF.push(['TccSommers', 'TccSommers', 'likely',
  'The Fort Scott parish, named by two unrelated sources',
  'The November 1884 Sanborn fire insurance map of Fort Scott lists a Mary Queen of Angels Church in its '
  + 'index and draws a Catholic church on the key map. Andreas\u2019s state history of 1883, an entirely '
  + 'separate undertaking, names \u201cthe Catholic Church \u2018Mary, Queen of Angels,\u2019 Fort '
  + 'Scott\u201d and gives its priest, its founding in 1860 and its land. Two sources of different kinds '
  + 'agreeing makes the parish identification solid. What is not yet solid is that this parish is the same '
  + 'foundation as the St. Mary\u2019s cemetery where the couple are recorded as buried; that step is '
  + 'assumed and marked here as unproven.', [ANDR]]);

/* ---- 5. leads ---- */
NEXT.push(['Julia O\u2019Sullivan\u2019s Kansas death certificate, 18 October 1911',
  'The highest-value record outstanding anywhere in this tree. Kansas registration began on 1 July 1911 and '
  + 'she died on 18 October, so a certificate should exist. It would be the first document to name her '
  + 'parents, and Irish informants of that generation often gave a parish rather than just a county. '
  + 'Ordered from the Kansas Department of Health and Environment, Office of Vital Statistics, or read on '
  + 'microfilm at the Kansas Historical Society in Topeka. Hugh Cook\u2019s certificate of May 1915 is the '
  + 'same errand in the same office.', '']);
NEXT.push(['The registers of Fr. Wattron, 1874 to 1904',
  'One priest kept the registers of Mary, Queen of Angels through this family\u2019s whole time in Fort '
  + 'Scott, and would have written both the baptisms of their children and Christopher\u2019s burial entry '
  + 'in 1902 himself. Irish-American sacramental registers of that date frequently record the townland or '
  + 'home parish of the parents. Held by the parish or the Diocese of Wichita; not online, and best '
  + 'approached by letter naming the exact dates.', '']);

/* ---- guards ---- */
const guard = [];
if (!/Wattron/.test(PEOPLE.TccSommers.bio)) guard.push('GUARD: priest missing');
if (!/1 July 1911/.test(PEOPLE.TjuliaOSull.bio)) guard.push('GUARD: registration date missing');
if (!/should not\s+be treated as interchangeable/.test(PEOPLE.TccSommers.bio)) guard.push('GUARD: naming caution missing');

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
