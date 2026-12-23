# ---------- originals: books (both reports) + the free NYC certificates
s=open('app.html').read()
def r2(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80])
    s=s.replace(a,b)
r2("$('#orig').innerHTML=Object.entries(OTHER).filter(([k,v])=>v.includes('archive.org')).map(([k,v])=>`<div class=\"ev\"><b>${k}</b> ${link(v)}</div>`).join('');",
   "$('#orig').innerHTML=Object.entries(NOTES).filter(([k,v])=>v.includes('archive.org')).map(([k,v])=>`<div class=\"ev\"><b>${k}</b> ${link(v)}</div>`).join('')"
   "+'<h3 style=\"margin:26px 0 8px\">New York City certificates, free from the Municipal Archives</h3>'"
   "+ORIG.map(o=>`<div class=\"ev\"><a href=\"https://a860-historicalvitalrecords.nyc.gov/view/${o[1]}\" target=\"_blank\" rel=\"noopener\">${esc(o[0])}</a></div>`).join('');")
r2('<section class="k"><h2>Read the books</h2><p class="lede">Most of the new ancestors come from town histories and genealogies that are free to read online.</p>',
   '<section class="k"><h2>Read the originals</h2><p class="lede">Most of the new ancestors come from town histories and genealogies that are free to read online. The New York City certificates below are also free, from the Municipal Archives.</p>')
open('app.html','w').write(s)
print('orig patched')
