const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:950},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text().slice(0,160))});
await p.goto('file:///home/user/family-history/index.html',{waitUntil:'networkidle'});
await p.waitForTimeout(900);
for(const v of ['tree','rows','fan']){
  await p.click(`#vw button[data-vw="${v}"]`).catch(e=>errs.push('click '+v+' '+e.message));
  await p.waitForTimeout(800);
  const info=await p.evaluate(()=>{const sv=document.querySelector('.pedbox svg');
    return {svg:!!sv,cls:sv?sv.getAttribute('class'):null,boxes:document.querySelectorAll('.pedbox .pbx').length,
      vb:sv?sv.getAttribute('viewBox'):null,depth:document.querySelector('#dp').hidden?'(hidden)':document.querySelector('#dp').textContent}});
  console.log(v.toUpperCase(),JSON.stringify(info));
  await p.screenshot({path:'/tmp/claude-0/s/325153247784/scratchpad/anc/v-'+v+'.png'});
}
// click a fan segment to confirm it opens a person
await p.click('#vw button[data-vw="fan"]');await p.waitForTimeout(600);
await p.evaluate(()=>{const g=[...document.querySelectorAll('.pedbox .pbx')].find(x=>x.dataset.p!=='laurence');g&&g.dispatchEvent(new MouseEvent('click',{bubbles:true}))});
await p.waitForTimeout(700);
console.log('fan click opened panel:',await p.evaluate(()=>document.querySelector('#pop')?.classList.contains('on')));
// deepen the fan
await p.evaluate(()=>{document.querySelector('#pop')?.classList.remove('on')});
await p.click('#dp button[data-dp="10"]').catch(()=>{});await p.waitForTimeout(900);
console.log('fan@10 segments:',await p.evaluate(()=>document.querySelectorAll('.pedbox .pbx').length));
await p.screenshot({path:'/tmp/claude-0/s/325153247784/scratchpad/anc/v-fan10.png'});
// rows at depth 6 on a different grandparent
await p.click('#vw button[data-vw="rows"]');await p.waitForTimeout(500);
await p.click('#dp button[data-dp="6"]').catch(()=>{});await p.waitForTimeout(900);
console.log('rows@6 boxes:',await p.evaluate(()=>document.querySelectorAll('.pedbox .pbx').length));
await p.screenshot({path:'/tmp/claude-0/s/325153247784/scratchpad/anc/v-rows6.png'});
console.log('ERRORS',errs.length);errs.slice(0,8).forEach(e=>console.log('  '+e));
await b.close()})().catch(e=>{console.log('FATAL',e.message);process.exit(1)})
