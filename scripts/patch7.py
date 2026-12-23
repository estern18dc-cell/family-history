s=open('shared.js').read()

def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70])
    s=s.replace(a,b)

# markers in prose simply go
r("const prose=t=>esc(t).replace(/\\{([^}]+)\\}/g,(_,c)=>`<sup>${c.split(',').map(k=>`<a class=\"fn\" href=\"#n${k}\" data-n=\"${k}\">${k}</a>`).join(',')}</sup>`);",
  "const prose=t=>esc(t).replace(/\\s*\\{[^}]+\\}/g,'');")

# a short readable name for a source, and its link
r("const cites=c=>(c||[]).length?`<span class=\"cites\">${c.map(k=>`<a class=\"fn\" href=\"#n${k}\" data-n=\"${k}\">${k}</a>`).join(' ')}</span>`:'';",
  """const srcURL=k=>{const m=String(note(k)||'').match(/https?:\\/\\/[^\\s)]+/);return m?m[0].replace(/[.,;?]+$/,''):''};
const srcName=k=>{let t=String(note(k)||'').replace(/\\s*\\(https?:\\/\\/[^)]*\\)?/g,'').replace(/https?:\\/\\/\\S+/g,'').trim();
 const q=t.match(/[“"]([^”"]{4,})[”"]/);if(q)t=q[1];
 else{const parts=t.split(/,\\s*/);t=parts[0]||t;if(t.length<24&&parts[1])t+=', '+parts[1]}
 t=t.replace(/[.,;:\\s]+$/,'');return t.length>62?t.slice(0,61)+'…':t};
const srcOne=k=>{const n=esc(srcName(k)),u=srcURL(k),f=esc(String(note(k)||''));
 return u?`<a class="fn" href="${u}" target="_blank" rel="noopener" title="${f}">${n}</a>`:`<span class="fn nolink" title="${f}">${n}</span>`};
const cites=c=>(c||[]).length?`<span class="cites">Source${c.length>1?'s':''}: ${[...new Set(c.map(String))].map(srcOne).join(' · ')}</span>`:'';""")

open('shared.js','w').write(s)

a=open('app.html').read()

def ra(x,y,n=1):
    global a
    assert a.count(x)==n,(a.count(x),x[:70])
    a=a.replace(x,y)

# the story tab showed the raw braces
ra("${esc(p.bio)} ${cites(p.bc)}","${prose(p.bio)} ${cites(p.bc)}")

# sources tab: name first, number gone
ra("""${c.map(k=>`<li><b>${k}</b> ${link(note(k))}</li>`).join('')}""",
   """${c.map(k=>`<li>${srcOne(k)}<div class="mut" style="font-size:12.5px;margin:2px 0 10px">${link(note(k))}</div></li>`).join('')}""")

# notes list in the originals section
ra("""Object.entries(NOTES).filter(([k,v])=>v.includes('archive.org')).map(([k,v])=>`<div class="ev"><b>${k}</b> ${link(v)}</div>`)""",
   """Object.entries(NOTES).filter(([k,v])=>v.includes('archive.org')).map(([k,v])=>`<div class="ev">${link(v)}</div>`)""")

# a source name needs to read as a link, not a footnote digit
ra(".fn{color:#2B6C73;text-decoration:none;p",".fn.nolink{color:var(--mut);border-bottom:1px dotted var(--ln);cursor:help}.fn{color:#2B6C73;text-decoration:none;p")

open('app.html','w').write(a)
print('footnote numbers replaced by named source links')
