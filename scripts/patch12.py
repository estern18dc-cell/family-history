import re
s=open('shared.js').read()

# srcOne: a plain hyperlink labelled by where it goes; nothing when there is no link
old=re.search(r"const srcOne=k=>\{.*?\n [^\n]*\};", s, re.S)
assert old, 'srcOne not found'
new="""const srcHost=u=>u.replace(/^https?:\\/\\//,'').replace(/^www\\./,'').split('/')[0];
const srcOne=k=>{const u=srcURL(k);return u?`<a class="fn" href="${u}" target="_blank" rel="noopener">${esc(srcHost(u))}</a>`:''};"""
s=s[:old.start()]+new+s[old.end():]

# cites: one link per distinct URL, and nothing at all when none of them link anywhere
old2=re.search(r"const cites=c=>\{.*?\n [^\n]*\};", s, re.S)
assert old2, 'cites not found'
new2="""const cites=c=>{if(!(c||[]).length)return '';const seen=new Set(),out=[];
 [...new Set(c.map(String))].forEach(k=>{const u=srcURL(k);if(!u||seen.has(u))return;seen.add(u);out.push(srcOne(k))});
 return out.length?`<span class="cites">${out.join(' · ')}</span>`:''};"""
s=s[:old2.start()]+new2+s[old2.end():]
open('shared.js','w').write(s)
print('patched')
