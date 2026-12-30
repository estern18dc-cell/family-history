// Descendant trees: one ancestor at the top, everyone found below him.
// The data is data/other/desc.json; people also in the main tree carry a "ref" to their id there.
const DP = DESC.people;
const DKID = (() => { const m = {}; for (const k in DP) { const p = DP[k].par; if (p) (m[p] = m[p] || []).push(k) } return m })();
const dyear = p => { const m = String(p.b || p.d || '').match(/\d{4}/); return m ? +m[0] : 9999 };
const dkids = k => (DKID[k] || []).slice().sort((a, b) => dyear(DP[a]) - dyear(DP[b]) || DP[a].n.localeCompare(DP[b].n));
const dsize = k => { let n = 0; const st = [k]; while (st.length) { const x = st.pop(); n++; st.push(...(DKID[x] || [])) } return n };
const ddeep = k => { let d = 1; for (const c of DKID[k] || []) d = Math.max(d, 1 + ddeep(c)); return d };
const ddates = p => { if (p.hide) return ''; const b = p.b || '', d = p.d || ''; return b && d ? b + ' – ' + d : b ? 'b. ' + b : d ? 'd. ' + d : '' };
const dspouse = p => (p.sp || []).map(s => 'm. ' + s.n + (s.m ? ', ' + s.m : '')).join(' · ');

function makeDesc(root) {
  let el = null, open = new Set();
  const seed = (k, d) => { if (d < 3 && (DKID[k] || []).length) { open.add(k); dkids(k).forEach(c => seed(c, d + 1)) } };
  seed(root, 0);
  function row(k) {
    const p = DP[k], ch = dkids(k), isOpen = open.has(k), dt = ddates(p), sp = dspouse(p);
    return `<li class="dn">`
      + `<div class="dr">`
      + (ch.length ? `<button class="dk" data-dk="${k}" aria-expanded="${isOpen}" aria-label="${isOpen ? 'Hide' : 'Show'} the ${ch.length} below ${esc(p.n)}">${isOpen ? '–' : '+'}</button>` : `<span class="dk nk"></span>`)
      + `<button class="dnm" data-dd="${k}">${esc(p.n)}</button>`
      + (dt ? `<span class="dy">${esc(dt)}</span>` : '')
      + (sp ? `<span class="dsp">${esc(sp)}</span>` : '')
      + (p.lk ? `<span class="dlk" title="The link to the parent above is a strong inference, not a statement in a record">likely</span>` : '')
      + (ch.length && !isOpen ? `<button class="dmore" data-dk="${k}">${dsize(k) - 1} below</button>` : '')
      + `</div>`
      + (ch.length && isOpen ? `<ul>${ch.map(row).join('')}</ul>` : '')
      + `</li>`;
  }
  function draw() {
    if (!el) return;
    const p = DP[root];
    el.innerHTML = `<div class="dhead"><p class="lede">${dsize(root) - 1} people descended from ${esc(p.n)}, over ${ddeep(root) - 1} generations after him. Living people are named and nothing more: no dates. Click any name for the places, the sources and the doubts.</p>`
      + `<div class="seg dctl" role="group" aria-label="How much to show"><button data-dall="${root}">Open all</button><button data-dall="${root}" data-shut="1">Back to three generations</button></div></div>`
      + `<ul class="dt">${row(root)}</ul>`;
  }
  return {
    root,
    mount(e) { el = e; draw() },
    toggle(k) { open.has(k) ? open.delete(k) : open.add(k); draw() },
    all(on) { open = new Set(); if (on) { for (const k in DP) if ((DKID[k] || []).length) open.add(k) } else seed(root, 0); draw() },
    reveal(k) { let x = k; while (x) { open.add(x); x = DP[x] && DP[x].par } draw() }
  }
}
