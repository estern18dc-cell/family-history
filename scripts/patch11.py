s=open('shared.js').read()
old="""const srcName=k=>{let t=String(note(k)||'').replace(/<[^>]*>/g,' ').replace(/\\s*\\(https?:\\/\\/[^)]*\\)?/g,'').replace(/https?:\\/\\/\\S+/g,'').trim();
 const q=t.match(/[“"]([^”"]{4,})[”"]/);if(q)t=q[1];
 else{const parts=t.split(/,\\s*/);t=parts[0]||t;if(t.length<24&&parts[1])t+=', '+parts[1]}
 t=t.split(' (')[0].replace(/[.,;:\\s]+$/,'');return t.length>58?t.slice(0,57)+'…':t};"""
assert s.count(old)==1, 'srcName block not found'
new="""const cparts=t=>{const o=[];let b='',q=false;
 for(const c of t){if(c==='“'||c==='”'||c==='"')q=!q;
  if(c===','&&!q){o.push(b.trim());b=''}else b+=c}
 if(b.trim())o.push(b.trim());return o};
const srcName=k=>{let t=String(note(k)||'').replace(/<[^>]*>/g,' ').replace(/\\s*\\(https?:\\/\\/[^)]*\\)?/g,'').replace(/https?:\\/\\/\\S+/g,'').replace(/\\s+/g,' ').trim();
 const m=t.match(/^[“"]([^”"]{4,})[”"]/);
 if(m)t=m[1];
 else{const p=cparts(t);t=p[0]||t;let i=1;while(t.length<34&&p[i]){t+=', '+p[i];i++}}
 t=t.split(' (')[0].replace(/[.,;:\\s]+$/,'');
 if(t.length>58)t=t.slice(0,57)+'…';
 if((t.match(/[“”"]/g)||[]).length%2)t=t.replace(/[“”"]/g,'');
 return t.replace(/\\s+([,…])/g,'$1').trim()};"""
open('shared.js','w').write(s.replace(old,new))
print('srcName replaced')
