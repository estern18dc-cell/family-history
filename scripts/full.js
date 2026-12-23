const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=[],errs=[];
for(const vp of [{width:1480,height:940},{width:390,height:844}]){
 const p=await b.newPage({viewport:vp});
 p.on('console',m=>{if(m.type()==='error')errs.push(vp.width+' '+m.text().slice(0,160))});
 p.on('pageerror',e=>errs.push(vp.width+' PAGEERROR '+e.message.slice(0,160)));
 await p.goto('file:///home/user/family-history/index.html');await p.waitForTimeout(1000);
 for(const v of ['tree','records','timeline','places','story','proof']){
   await p.click(`#nav [data-v=${v}]`);await p.waitForTimeout(450);
   const n=await p.evaluate(v=>document.querySelector('#'+v).textContent.trim().length,v);
   if(n<60)bad.push(vp.width+' view '+v+' nearly empty ('+n+')');
 }
 await p.click('#nav [data-v=tree]');await p.waitForTimeout(400);
 const ids=await p.evaluate(()=>Object.keys(PEOPLE));
 for(const id of ids){
   const r=await p.evaluate(i=>{try{person(i);const h=document.querySelector('.panel .ph h2');return h?h.textContent.length:0}catch(e){return 'ERR '+e.message}},id);
   if(typeof r!=='number'||r<1)bad.push(vp.width+' person '+id+' -> '+r);
 }
 for(const k of await p.evaluate(()=>Object.keys(REC))){
   const r=await p.evaluate(x=>{try{rec(x);return 1}catch(e){return 'ERR '+e.message}},k);
   if(r!==1)bad.push(vp.width+' rec '+k+' -> '+r);
 }
 await p.close();
}
console.log('BAD',bad.length);bad.slice(0,20).forEach(x=>console.log('  !',x));
console.log('ERRORS',errs.length);[...new Set(errs)].slice(0,10).forEach(x=>console.log('  e',x));
await b.close()})().catch(e=>{console.log('FATAL',e.message);process.exit(1)})
