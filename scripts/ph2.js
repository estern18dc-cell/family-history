const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
 const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 await p.goto('file:///home/user/family-history/index.html',{waitUntil:'networkidle'});
 await p.waitForTimeout(1400);
 console.log('PZ tree',await p.evaluate(()=>PZ.toFixed(2)));
 await p.screenshot({path:'m1.png'});
 for(const v of ['rows','fan']){
  await p.click(`#vw button[data-vw="${v}"]`);await p.waitForTimeout(900);
  console.log('PZ',v,await p.evaluate(()=>PZ.toFixed(2)));
  await p.screenshot({path:'m_'+v+'.png'});}
 await p.click('#vw button[data-vw="tree"]');await p.waitForTimeout(700);
 const o=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}));
 console.log('overflow',o.sw>o.cw+4?'YES '+o.sw+'/'+o.cw:'none');
 console.log('ERRORS',errs.length);errs.slice(0,4).forEach(e=>console.log(' ',e));
 await b.close();})().catch(e=>console.log('FATAL',e.message));
