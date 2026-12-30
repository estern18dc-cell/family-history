const DP = DESC.people;
const DKID = (() => { const m = {}; for (const k in DP) { const p = DP[k].par; if (p) (m[p] = m[p] || []).push(k) } return m })();
const dyear = p => { const m = String(p.b || p.d || '').match(/\d{4}/); return m ? +m[0] : 9999 };
const dkids = k => (DKID[k] || []).slice().sort((a, b) => dyear(DP[a]) - dyear(DP[b]) || DP[a].n.localeCompare(DP[b].n));
const dsize = k => { let n = 0; const st = [k]; while (st.length) { const x = st.pop(); n++; st.push(...(DKID[x] || [])) } return n };
const ddeep = k => { let d = 0; for (const c of DKID[k] || []) d = Math.max(d, 1 + ddeep(c)); return d };
const ddates = p => { if (p.hide) return ''; const b = p.b || '', d = p.d || ''; return b && d ? b + ' – ' + d : b ? 'b. ' + b : d ? 'd. ' + d : '' };
const dmeta = p => (p.sp || []).map(s => 'm. ' + s.n + (s.m ? ', ' + s.m : '')).join('  ·  ');

function makeDesc(mount) {
  let root = DESC.roots[0].id;
  const open = new Set();
  function seed() {
    open.clear();
    let lv = [root];
    for (let i = 0; i < 2 && lv.length; i++) { lv.forEach(k => open.add(k)); lv = lv.flatMap(dkids) }
  }
  function row(k, last) {
    const p = DP[k], ch = dkids(k), isOpen = open.has(k), dt = ddates(p), mt = dmeta(p);
    return `<li class="dn${last ? ' dlast' : ''}">`
      + `<div class="dr">`
      + (ch.length
        ? `<button class="dk" data-dk="${k}" aria-expanded="${isOpen}" aria-label="${isOpen ? 'Hide' : 'Show'} the ${ch.length} below ${esc(p.n)}">${isOpen ? '−' : '+'}</button>`
        : `<span class="dk nk"></span>`)
      + `<span class="dbody">`
      + `<span class="dline"><button class="dnm" data-dd="${k}">${esc(p.n)}</button>`
      + (dt ? `<span class="dy">${esc(dt)}</span>` : '')
      + (p.lk ? `<span class="dlk" title="The link to the parent above is a strong inference, not a statement in a record">likely</span>` : '')
      + (ch.length && !isOpen ? `<button class="dmore" data-dk="${k}">${dsize(k) - 1} below</button>` : '')
      + `</span>`
      + (mt ? `<span class="dsp">${esc(mt)}</span>` : '')
      + `</span></div>`
      + (ch.length && isOpen ? `<ul>${ch.map((c, i, a) => row(c, i === a.length - 1)).join('')}</ul>` : '')
      + `</li>`;
  }
  function draw() {
    if (!mount) return;
    const p = DP[root], n = dsize(root) - 1, g = ddeep(root);
    const pick = DESC.roots.map(r => `<button class="dpick${r.id === root ? ' on' : ''}" data-droot="${r.id}">${esc(r.s)}</button>`).join('');
    mount.innerHTML = `<div class="dtop">`
      + `<div class="seg dpicks" role="group" aria-label="Which family">${pick}</div>`
      + `<h2 class="dh2">Descendants of ${esc(p.n)}</h2>`
      + `<p class="lede">${n} people descended from ${esc(p.n.split(',')[0])}, over ${g} generations after him. Living people are named and nothing more: no dates. Click any name for the places, the sources and the doubts.</p>`
      + `<div class="seg dctl" role="group" aria-label="How much to show">`
      + `<button data-dall="${root}">Open all</button>`
      + `<button data-dall="${root}" data-shut>Three generations</button></div>`
      + `</div><ul class="dt">${row(root, true)}</ul>`;
  }
  seed();
  return {
    get root() { return root },
    draw,
    toggle(k) { open.has(k) ? open.delete(k) : open.add(k); draw() },
    all(on) { if (on) { for (const k in DP) open.add(k) } else seed(); draw() },
    setRoot(r) { root = r; seed(); draw(); mount.scrollIntoView({ block: 'start' }) },
    reveal(k) { let x = k; while (x) { open.add(x); x = DP[x] && DP[x].par } draw() }
  };
}
