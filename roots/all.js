const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:1360,height:860}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
 p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,140))});
 await p.goto('file:///home/user/roots/index.html',{waitUntil:'networkidle'});
 const keys=await p.evaluate(()=>Object.keys(FAM));
 for(const k of keys){await p.evaluate(x=>{FAMKEY=x;document.querySelector('#famname').textContent=FAM[x].label;drawTree()},k);
  await p.waitForTimeout(500);
  const n=await p.$$eval('.pc',e=>e.length), pl=await p.$$eval('.pc .play',e=>e.length);
  console.log(k.padEnd(10),'cards',n,'films',pl);}
 await p.click('#seg button[data-v="stories"]');await p.waitForTimeout(500);
 console.log('story cards',await p.$$eval('.sc',e=>e.length));
 for(let i=5;i<8;i++){await p.evaluate(j=>openFilm(j),i);await p.waitForTimeout(3800);
  await p.screenshot({path:`n${i}.png`});
  console.log('film',i,await p.$eval('#ptitle',e=>e.textContent),'|',await p.$eval('#cap',e=>e.textContent));}
 console.log('ERRORS',errs.length);errs.slice(0,6).forEach(e=>console.log(' ',e));
 await b.close();})().catch(e=>console.log('FATAL',e.message));
