/* Cousins: everyone descended from the sixteen 2nd great-grandparents. */
const DX = DESC.people, DTAG = DESC.tags || {};
const DREF = k => (DX[k] && DX[k].ref) || k;

const DN = {};
for (const k in PEOPLE) DN[k] = { n: PEOPLE[k].n, dt: PEOPLE[k].dates || '', main: 1 };
for (const k in DX) {
  if (DX[k].ref) continue;
  const p = DX[k];
  DN[k] = { n: p.n, dt: p.hide ? '' : [p.b, p.d].filter(Boolean).join(' – '), x: p };
}
const DKID = {};
const dlink = (par, kid) => { if (DN[par] && DN[kid]) (DKID[par] = DKID[par] || []).push(kid) };
for (const k in PEOPLE) (PEOPLE[k].par || []).forEach(p => dlink(p, k));
for (const k in DX) { if (!DX[k].ref && DX[k].par) dlink(DREF(DX[k].par), k) }

const dyear = k => { const m = String(DN[k] && DN[k].dt || (DN[k] && DN[k].x ? DN[k].x.b : '')).match(/\d{4}/); return m ? +m[0] : 9999 };
const dkids = k => [...new Set(DKID[k] || [])].sort((a, b) => dyear(a) - dyear(b) || DN[a].n.localeCompare(DN[b].n));
const dpair = (a, b) => [...new Set([...(DKID[a] || []), ...(DKID[b] || [])])].sort((x, y) => dyear(x) - dyear(y) || DN[x].n.localeCompare(DN[y].n));
const dsize = ks => { let n = 0; const st = [...ks]; while (st.length) { n++; st.push(...dkids(st.pop())) } return n };
const dmarr = k => {
  const p = PEOPLE[k];
  if (p) return (p.sp || []).map(s => PEOPLE[s] ? PEOPLE[s].n : '').filter(Boolean).map(n => 'm. ' + n).join('  ·  ');
  const x = DN[k] && DN[k].x;
  return x && x.sp ? x.sp.map(s => 'm. ' + s.n + (s.m ? ', ' + s.m : '')).join('  ·  ') : '';
};

function makeDesc(mount) {
  const L = DESC.lines;
  let line = L[0].k;
  const open = new Set();
  const cur = () => L.find(x => x.k === line);
  function seed() {
    open.clear();
    cur().couples.forEach(([a, b]) => dpair(a, b).forEach(c => open.add(c)));
  }
  function row(k, last) {
    const d = DN[k], ch = dkids(k), isOpen = open.has(k), mt = dmarr(k), tag = DTAG[k];
    return `<li class="dn${last ? ' dlast' : ''}">`
      + `<div class="dr">`
      + (ch.length
        ? `<button class="dk" data-dk="${k}" aria-expanded="${isOpen}" aria-label="${isOpen ? 'Hide' : 'Show'} the ${ch.length} below ${esc(d.n)}">${isOpen ? '−' : '+'}</button>`
        : `<span class="dk nk"></span>`)
      + `<span class="dbody">`
      + `<span class="dline"><button class="dnm" data-dd="${k}">${esc(d.n)}</button>`
      + (d.dt ? `<span class="dy">${esc(d.dt)}</span>` : '')
      + (ch.length && !isOpen ? `<button class="dmore" data-dk="${k}">${dsize([k]) - 1} below</button>` : '')
      + `</span>`
      + (tag ? `<span class="dtag">${esc(tag)}</span>` : '')
      + (mt ? `<span class="dsp">${esc(mt)}</span>` : '')
      + `</span></div>`
      + (ch.length && isOpen ? `<ul>${ch.map((c, i, a) => row(c, i === a.length - 1)).join('')}</ul>` : '')
      + `</li>`;
  }
  function block([a, b]) {
    const ch = dpair(a, b), n = dsize(ch);
    const ttl = DN[a].n + ' and ' + DN[b].n;
    const yrs = [DN[a].dt, DN[b].dt].filter(Boolean).join(' · ');
    return `<section class="dblk"><h3 class="dbt">${esc(ttl)}</h3>`
      + `<p class="dbs">${yrs ? esc(yrs) + ' — ' : ''}${n} descendant${n === 1 ? '' : 's'} recorded</p>`
      + [a, b].filter(x => DTAG[x]).map(x => `<p class="dtag dbtag">${esc(DN[x].n.split(' ')[0])}: ${esc(DTAG[x])}</p>`).join('')
      + (ch.length ? `<ul class="dt">${ch.map((c, i) => row(c, i === ch.length - 1)).join('')}</ul>`
        : `<p class="dbs">No children of theirs are recorded here beyond the direct line.</p>`)
      + `</section>`;
  }
  function allOpen() { return cur().couples.every(([a, b]) => { const st = dpair(a, b); while (st.length) { const x = st.pop(); if (dkids(x).length && !open.has(x)) return false; st.push(...dkids(x)) } return true }) }
  function draw() {
    if (!mount) return;
    const c = cur(), everything = allOpen();
    mount.innerHTML = `<div class="dtop">`
      + `<div class="seg dpicks" role="group" aria-label="Which side of the family">`
      + L.map(x => `<button class="dpick${x.k === line ? ' on' : ''}" data-dline="${x.k}">${esc(x.t)}</button>`).join('')
      + `</div>`
      + `<h2 class="dh2">The ${esc(c.t)} cousins</h2>`
      + `<p class="lede">Everyone descended from ${esc(PEOPLE[c.of].n)}’s four grandparents. Living people are named and nothing more: no dates. Click any name for the places, the sources and the doubts.</p>`
      + `<button class="dall" data-dall="${line}"${everything ? ' data-shut' : ''}>${everything ? 'Show less' : 'Show everyone'}</button>`
      + `</div>` + c.couples.map(block).join('');
  }
  seed();
  return {
    draw,
    toggle(k) { open.has(k) ? open.delete(k) : open.add(k); draw() },
    all(on) { if (on) { for (const k in DN) open.add(k) } else seed(); draw() },
    setLine(k) { line = k; seed(); draw(); mount.scrollIntoView({ block: 'start' }) },
    reveal(k) { let x = k; while (x) { open.add(x); x = PEOPLE[x] ? (PEOPLE[x].par || [])[0] : (DN[x] && DN[x].x ? DREF(DN[x].x.par) : null) } draw() }
  };
}
