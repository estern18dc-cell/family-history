const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:950},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/family-history/index.html',{waitUntil:'networkidle'});await p.waitForTimeout(800);
const shot=async(root,view,dep,name)=>{
  await p.click(`#sd button[data-root="${root}"]`);await p.waitForTimeout(400);
  await p.click(`#vw button[data-vw="${view}"]`);await p.waitForTimeout(500);
  if(dep)await p.click(`#dp button[data-dp="${dep}"]`).catch(()=>{});
  await p.waitForTimeout(900);
  const n=await p.evaluate(()=>document.querySelectorAll('.pedbox .pbx').length);
  const vb=await p.evaluate(()=>document.querySelector('.pedbox svg').getAttribute('viewBox'));
  console.log(name,'people',n,'viewBox',vb);
  await p.screenshot({path:'/tmp/claude-0/s/325153247784/scratchpad/anc/'+name+'.png'});
};
await shot('laurence','fan',null,'f-stern');
await shot('helen','fan',8,'f-homans');
await shot('helen','rows',4,'r-homans');
await shot('Twalter','fan',10,'f-thompson');
console.log('ERRORS',errs.length,errs.slice(0,5));
await b.close()})().catch(e=>console.log('FATAL',e.message))
