const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:1360,height:860}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,150))});
 await p.goto('file:///home/user/roots/index.html',{waitUntil:'networkidle'});
 const keys=await p.evaluate(()=>Object.keys(FAM));
 for(const k of keys){await p.evaluate(x=>{FAMKEY=x;document.querySelector('#famname').textContent=FAM[x].label;drawTree()},k);
  await p.waitForTimeout(400);
  console.log(k.padEnd(9),'cards',await p.$$eval('.pc',e=>e.length),'films',await p.$$eval('.pc .play',e=>e.length));}
 await p.click('#seg button[data-v="map"]');await p.waitForTimeout(500);
 console.log('crossings rows',await p.$$eval('.cr',e=>e.length),'| strip',await p.$$eval('.cstrip span',e=>e.length));
 await p.screenshot({path:'c_cross.png'});
 // search
 await p.click('#sbtn');await p.waitForTimeout(350);
 await p.fill('#sinput','ellison');await p.waitForTimeout(350);
 console.log('search "ellison" hits',await p.$$eval('.sres .hit',e=>e.length));
 await p.screenshot({path:'c_search.png'});
 await p.press('#sinput','Enter');await p.waitForTimeout(900);
 console.log('jumped to',await p.$eval('#famname',e=>e.textContent),'| flashed',await p.$$eval('.pc.flash',e=>e.length));
 await p.screenshot({path:'c_jump.png'});
 // the new film
 await p.click('#seg button[data-v="stories"]');await p.waitForTimeout(400);
 console.log('story cards',await p.$$eval('.sc',e=>e.length));
 await p.evaluate(()=>openFilm(8));await p.waitForTimeout(4200);
 await p.screenshot({path:'c_joan.png'});
 console.log('film 9:',await p.$eval('#ptitle',e=>e.textContent),'|',await p.$eval('#cap',e=>e.textContent));
 console.log('ERRORS',errs.length);errs.slice(0,6).forEach(e=>console.log('  '+e));
 await b.close();})().catch(e=>console.log('FATAL',e.message));
