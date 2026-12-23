const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewportSize:{width:1480,height:1050},deviceScaleFactor:2});
await p.goto('file:///home/user/family-history/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>person('TjudgeGW'));await p.waitForTimeout(700);
await p.screenshot({path:'s_gw.png',fullPage:false});
console.log('ok');await b.close()})().catch(e=>console.log('ERR',e.message))
