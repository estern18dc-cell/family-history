// The family data lives in data/ as small files a person can read and edit:
//   data/people/<branch>/<name>--<id>.md   one person each
//   data/sources.txt                       one numbered source per line
//   data/other/*.json                      events, places, records, proof, leads
// join()  reads data/ and returns the data set (and can write src/data.js for the site)
// split() does the reverse, from an existing src/data.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), DATA = path.join(ROOT, 'data'), PEOPLE_DIR = path.join(DATA, 'people');
const OTHER_KEYS = ['OTHER', 'DESC', 'PL', 'EV', 'VOY', 'REC', 'PROOF', 'CONF', 'NEXT', 'STORY', 'ORIG', 'DEPTH'];
const FIELD = { n: 'name', rel: 'relation', dates: 'dates', aka: 'also known as', line: 'branch', photo: 'photo' };
const BACK = Object.fromEntries(Object.entries(FIELD).map(([k, v]) => [v, k]));
const slug = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'unnamed';

function branchNames() {
  const m = fs.readFileSync(path.join(ROOT, 'src', 'shared.js'), 'utf8').match(/LN=\{([^}]*)\}/);
  const out = {}; if (m) m[1].replace(/(\w+):'([^']*)'/g, (_, k, v) => { out[k] = v }); return out;
}

function personToText(p) {
  const L = ['---'];
  for (const k of ['n', 'aka', 'rel', 'dates']) if (p[k] !== undefined) L.push(FIELD[k] + ': ' + p[k]);
  if (p.par) L.push('parents: ' + p.par.join(', '));
  if (p.sp) L.push('spouses: ' + p.sp.join(', '));
  L.push('branch: ' + p.line);
  if (p.lk !== undefined) L.push('link to child: ' + (p.lk ? 'likely' : 'proved'));
  if (p.living) L.push('living: yes');
  if (p.photo !== undefined) L.push('photo: ' + p.photo);
  for (const k of Object.keys(p)) if (!['n', 'aka', 'rel', 'dates', 'par', 'sp', 'line', 'lk', 'living', 'photo', 'bio'].includes(k)) L.push('x-' + k + ': ' + JSON.stringify(p[k]));
  L.push('---', '', String(p.bio || '').trim(), '');
  return L.join('\n');
}

function textToPerson(text, file) {
  const fail = msg => { throw new Error(file + ': ' + msg) };
  const t = text.replace(/\r\n/g, '\n');
  if (!t.startsWith('---\n')) fail('must start with a line of three dashes');
  const end = t.indexOf('\n---', 4); if (end < 0) fail('no closing line of three dashes');
  const p = {};
  for (const line of t.slice(4, end).split('\n')) {
    if (!line.trim()) continue;
    const i = line.indexOf(':'); if (i < 0) fail('cannot read the line "' + line + '" (expected  name: value)');
    const key = line.slice(0, i).trim().toLowerCase(), val = line.slice(i + 1).trim();
    const list = () => val ? val.split(',').map(s => s.trim()).filter(Boolean) : [];
    if (BACK[key]) p[BACK[key]] = val;
    else if (key === 'parents') p.par = list();
    else if (key === 'spouses') p.sp = list();
    else if (key === 'link to child') { if (!['likely', 'proved'].includes(val)) fail('"link to child" must be likely or proved'); p.lk = val === 'likely' ? 1 : 0 }
    else if (key === 'living') { if (val === 'yes') p.living = 1 }
    else if (key.startsWith('x-')) { try { p[line.slice(2, i).trim()] = JSON.parse(val) } catch (e) { fail('bad value for ' + key) } }
    else fail('unknown field "' + key + '"');
  }
  if (!p.n) fail('no name'); if (!p.line) fail('no branch');
  p.bio = t.slice(end + 4).replace(/^[^\n]*\n?/, '').trim();
  return p;
}

function walk(dir) { return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : []) }

function join() {
  const d = {}, found = {};
  for (const f of walk(PEOPLE_DIR)) {
    const rel = path.relative(ROOT, f), id = path.basename(f, '.md').split('--').pop();
    if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(id)) throw new Error(rel + ': the file name must end in --<id>.md, where the id is letters and digits only');
    if (found[id]) throw new Error(rel + ': the id "' + id + '" is already used by ' + found[id].file);
    found[id] = { file: rel, p: textToPerson(fs.readFileSync(f, 'utf8'), rel) };
  }
  const order = JSON.parse(fs.readFileSync(path.join(DATA, 'other', 'people-order.json'), 'utf8'));
  d.PEOPLE = {};
  for (const id of order) if (found[id]) d.PEOPLE[id] = found[id].p;
  for (const id of Object.keys(found).sort()) if (!d.PEOPLE[id]) d.PEOPLE[id] = found[id].p;
  d.NOTES = {};
  fs.readFileSync(path.join(DATA, 'sources.txt'), 'utf8').split('\n').forEach((line, n) => {
    if (!line.trim()) return;
    const m = line.match(/^(\d+): (.*)$/); if (!m) throw new Error('data/sources.txt line ' + (n + 1) + ': expected "number: text"');
    if (d.NOTES[m[1]]) throw new Error('data/sources.txt: source ' + m[1] + ' appears twice');
    d.NOTES[m[1]] = m[2].replace(/\\n/g, '\n');
  });
  for (const k of OTHER_KEYS) {
    const f = path.join(DATA, 'other', k.toLowerCase() + '.json');
    try { d[k] = JSON.parse(fs.readFileSync(f, 'utf8')) } catch (e) { throw new Error(path.relative(ROOT, f) + ': ' + e.message) }
  }
  return d;
}

function serialise(d) {
  const S = o => JSON.stringify(o);
  let js = 'const NOTES=' + S(d.NOTES) + ';\nconst OTHER=' + S(d.OTHER) + ';\n';
  js += 'const PEOPLE={\n' + Object.entries(d.PEOPLE).map(([k, v]) => ' ' + k + ':' + S(v)).join(',\n') + '};\n';
  js += 'const PL=' + S(d.PL) + ';\nconst EV=' + S(d.EV) + ';\nconst VOY=' + S(d.VOY) + ';\nconst REC=' + S(d.REC) + ';\n';
  js += 'const PROOF=' + S(d.PROOF) + ';\nconst CONF=' + S(d.CONF) + ';\nconst NEXT=' + S(d.NEXT) + ';\n';
  js += 'const STORY=' + S(d.STORY) + ';\nconst ORIG=' + S(d.ORIG) + ';\nconst DEPTH=' + S(d.DEPTH) + ';\n';
  js += 'const DESC=' + S(d.DESC) + ';\n';
  js += 'if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH,DESC};\n';
  return js;
}

// one item per line, so a change shows up as one changed line
function pretty(v) {
  if (Array.isArray(v)) return v.length ? '[\n' + v.map(x => JSON.stringify(x)).join(',\n') + '\n]\n' : '[]\n';
  const e = Object.entries(v); return e.length ? '{\n' + e.map(([k, x]) => JSON.stringify(k) + ': ' + JSON.stringify(x)).join(',\n') + '\n}\n' : '{}\n';
}

function split(d) {
  const names = branchNames();
  fs.rmSync(PEOPLE_DIR, { recursive: true, force: true });
  for (const [id, p] of Object.entries(d.PEOPLE)) {
    const dir = path.join(PEOPLE_DIR, slug(names[p.line] || p.line));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, slug(p.n) + '--' + id + '.md'), personToText(p));
  }
  fs.mkdirSync(path.join(DATA, 'other'), { recursive: true });
  fs.writeFileSync(path.join(DATA, 'other', 'people-order.json'), JSON.stringify(Object.keys(d.PEOPLE)).replace(/,/g, ',\n') + '\n');
  fs.writeFileSync(path.join(DATA, 'sources.txt'), Object.entries(d.NOTES).map(([k, v]) => k + ': ' + String(v).replace(/\n/g, '\\n')).join('\n') + '\n');
  for (const k of OTHER_KEYS) fs.writeFileSync(path.join(DATA, 'other', k.toLowerCase() + '.json'), pretty(d[k]));
}

module.exports = { join, split, serialise, ROOT };
if (require.main === module) {
  const cmd = process.argv[2];
  if (cmd === 'split') { split(require(path.join(ROOT, 'src', 'data.js'))); console.log('wrote data/ from src/data.js') }
  else if (cmd === 'join') { try { const d = join(); fs.writeFileSync(path.join(ROOT, 'src', 'data.js'), serialise(d)); console.log('wrote src/data.js from data/ (' + Object.keys(d.PEOPLE).length + ' people)') } catch (e) { console.error('PROBLEM: ' + e.message); process.exit(1) } }
  else { console.log('usage: node scripts/datafiles.js join|split'); process.exit(1) }
}
