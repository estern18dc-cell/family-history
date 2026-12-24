const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2});
 const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160))});
 p.on('pageerror',e=>errs.push('PAGEERR '+e.message.slice(0,160)));
 await p.goto('file:///home/user/roots/index.html',{waitUntil:'networkidle'});
 await p.waitForTimeout(1200);
 await p.screenshot({path:'s_tree.png'});
 const cards=await p.$$eval('.pc',n=>n.length);
 const plays=await p.$$eval('.pc .play',n=>n.length);
 const wire=await p.$eval('#wires path',n=>n.getAttribute('d').length);
 console.log('homans cards',cards,'play badges',plays,'wire len',wire);
 // other families
 for(const k of ['lewis','stern']){
  await p.click('#famsel'); await p.waitForTimeout(250);
  await p.click(`#fammenu button[data-k="${k}"]`); await p.waitForTimeout(700);
  await p.screenshot({path:`s_${k}.png`});
  console.log(k,'cards',await p.$$eval('.pc',n=>n.length));
 }
 // stories
 await p.click('#seg button[data-v="stories"]'); await p.waitForTimeout(900);
 await p.screenshot({path:'s_stories.png'});
 console.log('story cards',await p.$$eval('.sc',n=>n.length));
 // map
 await p.click('#seg button[data-v="map"]'); await p.waitForTimeout(600);
 await p.screenshot({path:'s_map.png'});
 // a film, mid-way
 await p.click('#seg button[data-v="stories"]'); await p.waitForTimeout(400);
 await p.click('.sc[data-i="0"]'); await p.waitForTimeout(3400);
 await p.screenshot({path:'s_film1.png'});
 console.log('caption@3.4s:',await p.$eval('#cap',n=>n.textContent));
 await p.click('#pnext'); await p.waitForTimeout(3400);
 await p.screenshot({path:'s_film2.png'});
 await p.click('#pnext'); await p.waitForTimeout(4200);
 await p.screenshot({path:'s_film3.png'});
 await p.click('#pnext'); await p.waitForTimeout(3000);
 await p.screenshot({path:'s_film4.png'});
 await p.click('#pnext'); await p.waitForTimeout(4600);
 await p.screenshot({path:'s_film5.png'});
 console.log('ERRORS',errs.length);errs.slice(0,8).forEach(e=>console.log('  '+e));
 await b.close();
})().catch(e=>console.log('FATAL',e.message));
