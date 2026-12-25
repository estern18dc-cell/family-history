const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/family-history/index.html',{waitUntil:'networkidle'});
await p.waitForTimeout(900);
await p.evaluate(()=>{show('tree')});await p.waitForTimeout(300);
await p.evaluate(()=>{document.querySelector('[data-vw="fan"]').click()});await p.waitForTimeout(900);
const roots=await p.evaluate(()=>[...document.querySelectorAll('#sd button')].map(b=>b.dataset.root));
for(const r of roots){
 await p.evaluate(r=>{document.querySelector('[data-root="'+r+'"]').click()},r);
 await p.waitForTimeout(800);
 const m=await p.evaluate(()=>{const sv=document.querySelector('.pedbox svg');
  const s=[...sv.querySelectorAll('text.fnm')].map(t=>parseFloat(t.getAttribute('font-size')||12)*PZ);
  const cut=[...sv.querySelectorAll('text.fnm')].filter(t=>t.textContent.includes('\u2026')).length;
  return {PZ:+PZ.toFixed(2),n:s.length,min:+Math.min(...s).toFixed(1),truncated:cut};});
 console.log(r.padEnd(12),JSON.stringify(m));
 await p.screenshot({path:'/home/user/fan-'+r+'.png'});}
console.log('ERRORS',errs.length);errs.slice(0,3).forEach(e=>console.log('  '+e));
await b.close()})().catch(e=>console.log('FATAL',e.message))
