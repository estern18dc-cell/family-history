import re
s = open('app.html').read()

# 1. markup: add a filter row, swap the bare grid for a container
old = '<h2>Records</h2><p class="lede">Fifty-seven documents and pictures. Twenty-five come from the family report, and thirty-two are ones we found. The ones that matter most are transcribed, and all are linked to the people they show or name.</p><div class="grid"></div>'
new = ('<h2>Records</h2><p class="lede">Eighty-eight documents and pictures, oldest first \u2014 censuses, parish and meeting registers, '
       'newspapers, wills, passports, gravestones and photographs. The ones that matter most are transcribed in full, and every one '
       'is linked to the people it shows or names.</p>'
       '<div class="seg" id="rf" role="group" aria-label="Kind of record" style="flex-wrap:wrap;margin:0 0 4px;width:fit-content;max-width:100%"></div>'
       '<div id="recs"></div>')
assert s.count(old) == 1, 'records markup not found'
s = s.replace(old, new)

# 2. renderer: sort by year, group by era, filter by kind
oldjs = ("$('.grid').innerHTML=Object.entries(REC).map(([k,r])=>`<button class=\"rc\" data-r=\"${k}\">"
         "<img src=\"${IMG[k]}\" alt=\"${esc(r.t)}\"><b>${esc(r.t)}</b><span class=\"mut\">${esc(r.d)}</span></button>`).join('');")
newjs = (
"const rEra=y=>y<1750?'Before 1750':y<1800?'1750 to 1799':y<1850?'1800 to 1849':y<1900?'1850 to 1899':y<1930?'1900 to 1929':y<1950?'1930 to 1949':'1950 and after';\n"
"const RTY=['All','Newspaper','Official record','Census','Printed book','Photograph','Portrait','Deed or will','Letter','Gravestone'];\n"
"$('#rf').innerHTML=RTY.map((t,i)=>{const n=i?Object.values(REC).filter(r=>r.ty===t).length:Object.keys(REC).length;"
"return n?`<button data-rf=\"${t}\" aria-pressed=\"${!i}\">${t} <span class=\"rn\">${n}</span></button>`:''}).join('');\n"
"function drawR(f){const rs=Object.entries(REC).filter(([k,r])=>f==='All'||r.ty===f)"
".sort((a,b)=>a[1].y-b[1].y||String(a[1].t).localeCompare(String(b[1].t)));\n"
" let h='',cur='';\n"
" rs.forEach(([k,r])=>{const e=rEra(r.y);if(e!==cur){if(cur)h+='</div>';"
"h+=`<h3 class=\"erah\"${cur?'':' style=\"margin-top:18px\"'}>${e}</h3><div class=\"grid\">`;cur=e}\n"
"  h+=`<button class=\"rc\" data-r=\"${k}\"><img src=\"${IMG[k]}\" alt=\"${esc(r.t)}\"><b>${esc(r.t)}</b>"
"<span class=\"mut\">${esc(r.d)}</span><span class=\"rty\">${esc(r.ty)}</span></button>`});\n"
" if(cur)h+='</div>';\n"
" $('#recs').innerHTML=h||'<p class=\"mut\">No records of that kind yet.</p>'}\n"
"$('#rf').onclick=e=>{const b=e.target.closest('[data-rf]');if(!b)return;"
"$$('#rf button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawR(b.dataset.rf);$('main').scrollTop=0};drawR('All');")
assert s.count(oldjs) == 1, 'grid renderer not found'
s = s.replace(oldjs, newjs)

# 3. styles for the era headings, the type pill and the counts
anchor = '.grid{columns:3 260px;column-gap:18px}'
assert s.count(anchor) == 1
s = s.replace(anchor, anchor +
    '.erah{font:600 13px/1 inherit;letter-spacing:.09em;text-transform:uppercase;color:var(--mut);'
    'margin:38px 0 16px;padding-bottom:9px;border-bottom:1px solid var(--ln)}'
    '.rty{display:inline-block;font-size:12px;color:var(--mut);border:1px solid var(--ln);'
    'border-radius:999px;padding:1px 9px;margin-top:6px}'
    '.rn{font-size:12px;color:var(--mut);font-variant-numeric:tabular-nums}'
    '[aria-pressed=true] .rn{color:inherit;opacity:.6}')

open('app.html', 'w').write(s)
print('patched ok')
