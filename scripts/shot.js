const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1480,height:940},deviceScaleFactor:1});
p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
p.on('pageerror',e=>errs.push('PAGEERROR '+e.message.slice(0,200)));
await p.goto('file:///home/user/family-history/index.html');
await p.waitForTimeout(1400);
const info=await p.evaluate(()=>({boxes:document.querySelectorAll('.pbx').length,gens:document.querySelectorAll('.ped .gh').length,lede:document.querySelector('.pedlede').textContent.slice(0,60),key:document.querySelectorAll('#key span').length,svg:(()=>{const s=document.querySelector('.ped');return s?s.getAttribute('width')+'x'+s.getAttribute('height'):'none'})()}));
console.log(JSON.stringify(info));
await p.screenshot({path:'t_ped.png',fullPage:false});
for(const [sel,name] of [['#sd [data-root=christopher]','t_father'],['#sd [data-root=bettina]','t_mother'],['#sd [data-root=emmett]','t_all']]){await p.click(sel);await p.waitForTimeout(600);await p.screenshot({path:name+'.png'})}
await p.click('#zm [data-pz=i]');await p.waitForTimeout(300);await p.screenshot({path:'t_zoom.png'});
await p.click('#tv [data-t=fan]');await p.waitForTimeout(700);await p.screenshot({path:'t_fan.png'});
await p.click('#tv [data-t=hh]');await p.waitForTimeout(700);await p.screenshot({path:'t_hh.png'});
await p.click('#tv [data-t=ped]');await p.waitForTimeout(600);
console.log('ERRORS',JSON.stringify(errs.slice(0,8)));
await b.close()})().catch(e=>{console.log('FATAL',e.message);process.exit(1)})
