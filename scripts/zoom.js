const{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1480,height:900},deviceScaleFactor:2});
await p.goto('file:///home/user/family-history/index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{setPZ(1);const bx=document.querySelector('.pedbox');const r=document.querySelector('.pbx.rt rect');
 bx.scrollTop=parseFloat(r.getAttribute('y'))-180;bx.scrollLeft=0;pinH()});
await p.waitForTimeout(400);await p.screenshot({path:'z_root.png',clip:{x:0,y:250,width:1100,height:430}});
// hover highlight
await p.hover('.pbx[data-p=TjohnTh]').catch(()=>{});
await p.evaluate(()=>{const g=document.querySelector('.pbx[data-p=TjohnTh]');g.dispatchEvent(new MouseEvent('mouseover',{bubbles:true}))});
await p.waitForTimeout(300);
await p.evaluate(()=>{setPZ(.5);const bx=document.querySelector('.pedbox');bx.scrollTop=0;pinH()});
await p.waitForTimeout(300);await p.screenshot({path:'z_hover.png',clip:{x:0,y:250,width:1480,height:600}});
await b.close()})().catch(e=>console.log('FATAL',e.message))
