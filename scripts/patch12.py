s=open('app.html').read()
old="""$('#proof .wrap').innerHTML=`<h2>How sure is each link?</h2><p class="lede">Choose a link to see the evidence.</p>`+[['ok','Confirmed'],['likely','Likely'],['no','Unproven']].map(([v,t])=>{const a=PROOF.filter(p=>p[2]===v);return a.length?`<section class="pg"><h3><span class="vd ${v}">${t}</span></h3>${a.map(p=>`<button class="pl" data-tab="Family" data-id="${p[0]}">${esc(p[3])}</button>`).join('')}</section>`:''}).join('');"""
new="""$('#proof .wrap').innerHTML=`<h2>How sure is each link?</h2><p class="lede">Every connection in this tree is rated. Choose one to read the evidence behind it.</p>`+[
 ['ok','Confirmed','A record says so — a parish register, a will, a census, a certificate.'],
 ['likely','Likely','The weight of the evidence points this way, but no single document settles it.'],
 ['no','Disproved','Claims that were examined and do not hold. Kept here on purpose, because knowing what is false is worth as much as knowing what is true.']
].map(([v,t,d])=>{const a=PROOF.filter(p=>p[2]===v);if(!a.length)return '';
 return `<section class="pg"><h3><span class="vd ${v}">${t}</span> <span class="pct">${a.length}</span></h3><p class="pdesc">${d}</p>${a.map(p=>{
  const who=PEOPLE[p[0]]?PEOPLE[p[0]].n:'';
  return `<button class="pl" data-tab="Family" data-id="${p[0]}"><span class="plt">${esc(p[3])}</span><span class="plw">${esc(who)}</span></button>`}).join('')}</section>`}).join('');"""
assert s.count(old)==1
s=s.replace(old,new)
old2=".pl{display:block;width:100%;text-align:left;padding:12px 4px;min-height:44px;border-top:1px solid var(--ln);font-size:17px}.pl:hover{background:#fff}"
new2=".pl{display:flex;justify-content:space-between;align-items:baseline;gap:18px;width:100%;text-align:left;padding:12px 4px;min-height:44px;border-top:1px solid var(--ln);font-size:17px}.pl:hover{background:#fff}.plw{color:var(--mut);font-size:14px;flex:none;text-align:right}.pct{color:var(--mut);font:500 15px/1 Literata,serif}.pdesc{margin:2px 0 10px;color:var(--mut);font-size:14.5px;max-width:64ch}"
assert s.count(old2)==1
s=s.replace(old2,new2)
open('app.html','w').write(s);print('proof tab rebuilt')
