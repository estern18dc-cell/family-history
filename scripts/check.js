// Checks the files in data/ for broken links between people, sources, places and records.
// Usage: node scripts/check.js      Exits 1 and lists the problems if anything is wrong.
const path = require('path');
let D; try { D = require('./datafiles.js').join() } catch (e) { console.log('1 PROBLEMS\n  ' + e.message); process.exit(1) }
const { PEOPLE, EV, PL, REC, PROOF, NOTES } = D;
const bad = [];
const has = k => Object.prototype.hasOwnProperty.call(PEOPLE, k);
for (const [k, p] of Object.entries(PEOPLE)) {
  if (!p.n) bad.push(k + ': no name');
  if (!p.line) bad.push(k + ': no line');
  (p.par || []).forEach(q => { if (!has(q)) bad.push(k + ': parent "' + q + '" does not exist') });
  (p.sp || []).forEach(q => {
    if (!has(q)) bad.push(k + ': spouse "' + q + '" does not exist');
    else if (!(PEOPLE[q].sp || []).includes(k)) bad.push(k + ': spouse "' + q + '" does not list ' + k + ' back');
  });
  if ((p.par || []).includes(k)) bad.push(k + ': is their own parent');
  String(p.bio || '').replace(/\{([^}]+)\}/g, (_, c) => c.split(',').forEach(x => {
    x = x.trim(); if (/^\d+$/.test(x) && !NOTES[x]) bad.push(k + ': bio cites source ' + x + ', which does not exist');
  }));
}
// no one may be their own ancestor
const seen = {};
const loop = (k, trail) => { if (trail.includes(k)) { bad.push('loop: ' + trail.concat(k).join(' > ')); return } if (seen[k]) return; (PEOPLE[k].par || []).filter(has).forEach(q => loop(q, trail.concat(k))); seen[k] = 1 };
Object.keys(PEOPLE).forEach(k => loop(k, []));
EV.forEach(e => {
  e[4].forEach(q => { if (!has(q)) bad.push('event "' + e[2] + '": person "' + q + '" does not exist') });
  (e[6] || []).forEach(c => { if (!NOTES[c]) bad.push('event "' + e[2] + '": source ' + c + ' does not exist') });
  if (e[5] && !PL[e[5]]) bad.push('event "' + e[2] + '": place "' + e[5] + '" does not exist');
});
PROOF.forEach(x => {
  [x[0], x[1]].forEach(q => { if (!has(q) && x[2] !== 'no') bad.push('proof "' + x[3] + '": person "' + q + '" does not exist') });
  x[5].forEach(c => { if (!NOTES[c]) bad.push('proof "' + x[3] + '": source ' + c + ' does not exist') });
});
Object.entries(REC).forEach(([k, r]) => {
  (r.p || []).forEach(q => { if (!has(q)) bad.push('record ' + k + ': person "' + q + '" does not exist') });
  (r.c || []).forEach(c => { if (!NOTES[c]) bad.push('record ' + k + ': source ' + c + ' does not exist') });
  if (!r.y || !r.ty) bad.push('record ' + k + ': missing year or type');
});
console.log(Object.keys(PEOPLE).length + ' people, ' + Object.keys(NOTES).length + ' sources, ' + Object.keys(REC).length + ' records');
if (bad.length) { console.log(bad.length + ' PROBLEMS'); bad.slice(0, 40).forEach(b => console.log('  ' + b)); process.exit(1) }
console.log('OK');
