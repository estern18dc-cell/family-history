const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1480,height:940},deviceScaleFactor:1});
p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,180))});
p.on('pageerror',e=>errs.push('PAGEERROR '+e.message.slice(0,180)));
await p.goto('file:///home/user/family-history/index.html');await p.waitForTimeout(1200);
const tabs=await p.$$eval('#sd button',b=>b.map(x=>[x.dataset.root,x.textContent]));
console.log('TABS',JSON.stringify(tabs));
for(const [root,label] of tabs){
  await p.click(`#sd [data-root="${root}"]`);await p.waitForTimeout(650);
  const i=await p.evaluate(()=>{const s=document.querySelector('.ped');return{boxes:document.querySelectorAll('.pbx').length,vb:s.getAttribute('viewBox'),gens:document.querySelectorAll('.ped .gh').length}});
  console.log(label.padEnd(22),JSON.stringify(i));
  await p.screenshot({path:'tab_'+root+'.png'});
}
console.log('ERRORS',JSON.stringify([...new Set(errs)].slice(0,6)));
await b.close()})().catch(e=>{console.log('FATAL',e.message);process.exit(1)})
