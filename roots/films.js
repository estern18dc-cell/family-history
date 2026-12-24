const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
 await p.goto('file:///home/user/roots/index.html',{waitUntil:'networkidle'});
 await p.click('#seg button[data-v="stories"]');await p.waitForTimeout(500);
 for(let i=0;i<5;i++){await p.evaluate(j=>openFilm(j),i);await p.waitForTimeout(3600);
  await p.screenshot({path:`f${i}.png`});}
 await b.close();})().catch(e=>console.log('FATAL',e.message));
