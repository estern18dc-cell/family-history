const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1480,height:1000},deviceScaleFactor:1});
p.on('pageerror',e=>errs.push('PAGEERROR '+e.message.slice(0,160)));
await p.goto('file:///home/user/family-history/index.html');await p.waitForTimeout(900);
await p.evaluate(()=>person('yetta'));await p.waitForTimeout(500);
await p.screenshot({path:'s_person.png'});
const braces=await p.evaluate(()=>(document.body.innerText.match(/\{\d+[\d,]*\}/g)||[]).length);
await p.evaluate(()=>{person('TwmLiv')});await p.waitForTimeout(400);
await p.screenshot({path:'s_liv.png'});
console.log('literal brace markers on page:',braces,'ERRORS',JSON.stringify(errs));
await b.close()})().catch(e=>{console.log('FATAL',e.message);process.exit(1)})
