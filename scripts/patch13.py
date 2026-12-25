import re

# ---------- 1. fanrows.js: bigger rings, bigger type, readable defaults ----------
f=open('fanrows.js').read()

old_rw="  const RW=[52,74,66,58,52,47,43,39,35,32,29,27,25,23];\n  const FS=[13,12.5,11.5,10.5,10,9.5,9,8.5,8,7.5,7,6.5,6,6];"
assert f.count(old_rw)==1
new_rw="""  /* wider rings than the type strictly needs: the slack is what makes a
     two-line name legible once the whole chart is scaled to the page */
  const RW=[66,104,96,88,82,76,70,64,58,52,47,43,39,35];
  const FS=[17,16.5,15.5,14.5,13.5,12.5,11.5,10.5,9.5,9,8.5,8,7.5,7];"""
f=f.replace(old_rw,new_rw)

# default depth inside fanSVG
old_d="  MAXD=MAXD||8;"
assert f.count(old_d)==1
f=f.replace(old_d,"  MAXD=MAXD||6;")

# the root circle's label: scale with the bigger hub
old_root="""      const L=ln.slice(0,3),y0=cy-(L.length-1)*6.5;
      L.forEach((t,j)=>{lab+=`<text class="fnm inv" x="${cx}" y="${(y0+j*13+4).toFixed(1)}" text-anchor="middle" font-size="11.5">${esc(fit(t,94,11.5))}</text>`});"""
assert f.count(old_root)==1
new_root="""      const L=ln.slice(0,3),y0=cy-(L.length-1)*8.5;
      L.forEach((t,j)=>{lab+=`<text class="fnm inv" x="${cx}" y="${(y0+j*17+5).toFixed(1)}" text-anchor="middle" font-size="15">${esc(fit(t,118,15))}</text>`});"""
f=f.replace(old_root,new_root)

# read names along the ring for more generations, and let more of them through
old_arc="    if(arc>=38&&d<=3){                      /* wide enough to read along the ring */"
assert f.count(old_arc)==1
f=f.replace(old_arc,"    if(arc>=44&&d<=4){                      /* wide enough to read along the ring */")

# radial labels: drop far fewer of them
old_sz="""      const sz=Math.min(fs,arc*.94);
      if(sz<5.4)return;"""
assert f.count(old_sz)==1
new_sz="""      const sz=Math.min(fs,arc*1.02);
      if(sz<4.6)return;"""
f=f.replace(old_sz,new_sz)

# two-line radial labels a little more often
old_two="      const two=p.dates&&radial>=46&&arc>=2.2*sz;"
assert f.count(old_two)==1
f=f.replace(old_two,"      const two=p.dates&&radial>=52&&arc>=2.0*sz;")

# the SVG itself: no fixed width/height, so it scales to whatever box it is given
old_svg='''  return `<svg class="ped fanch" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`'''
assert f.count(old_svg)==1
new_svg='''  return `<svg class="ped fanch" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">`'''
f=f.replace(old_svg,new_svg)

open('fanrows.js','w').write(f)
print('fanrows.js patched')

# ---------- 2. app.html ----------
s=open('app.html').read()

# default fan depth 8 -> 6, and offer shallower options
old_let="let TROOT='laurence',PZ=1,VIEW='tree',FDEP=8,RDEP=5;"
assert s.count(old_let)==1
s=s.replace(old_let,"let TROOT='laurence',PZ=1,VIEW='tree',FDEP=6,RDEP=5;")

old_dopt="const DOPT={fan:[5,6,7,8,9,10],rows:[3,4,5,6]};"
assert s.count(old_dopt)==1
s=s.replace(old_dopt,"const DOPT={fan:[4,5,6,7,8,9,10],rows:[3,4,5,6]};")

# full-bleed: in fan view the lede and the colour key give up their space
old_vw="""$('#vw').onclick=e=>{const b=e.target.closest('[data-vw]');if(!b||b.dataset.vw===VIEW)return;VIEW=b.dataset.vw;$$('#vw button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.vw===VIEW));drawPed()};"""
assert s.count(old_vw)==1
new_vw="""$('#vw').onclick=e=>{const b=e.target.closest('[data-vw]');if(!b||b.dataset.vw===VIEW)return;VIEW=b.dataset.vw;$$('#vw button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.vw===VIEW));drawPed()};"""
s=s.replace(old_vw,new_vw)

# mark the page so CSS can clear everything but the chart
old_draw="function drawPed(){const b=pedb(),h=ROOTN[TROOT],lim=h[3];"
assert s.count(old_draw)==1
s=s.replace(old_draw,"function drawPed(){document.getElementById('tree').classList.toggle('fanfull',VIEW==='fan');const b=pedb(),h=ROOTN[TROOT],lim=h[3];")

# fitPed: in fan view use nearly the whole box, and allow it to grow past 1:1
old_fit="""function fitPed(){const b=pedb(),sv=b.querySelector('svg');if(!sv)return;const v=sv.viewBox.baseVal;const f=Math.min((b.clientWidth-38)/v.width,(b.clientHeight-24)/v.height);setPZ(narrow()&&VIEW!=='fan'?Math.max(f,.86):f);toRoot()}"""
assert s.count(old_fit)==1
new_fit="""function fitPed(){const b=pedb(),sv=b.querySelector('svg');if(!sv)return;const v=sv.viewBox.baseVal;
 if(VIEW==='fan'){const f=Math.min((b.clientWidth-10)/v.width,(b.clientHeight-10)/v.height);setPZ(f);toRoot();return}
 const f=Math.min((b.clientWidth-38)/v.width,(b.clientHeight-24)/v.height);setPZ(narrow()?Math.max(f,.86):f);toRoot()}"""
s=s.replace(old_fit,new_fit)

# setPZ caps at 2.5 which is fine, but the fan needs to be allowed to fill a tall screen
old_setpz="PZ=Math.max(.10,Math.min(2.5,z));"
assert s.count(old_setpz)==1
s=s.replace(old_setpz,"PZ=Math.max(.10,Math.min(VIEW==='fan'?4:2.5,z));")

# in fan view the chart is centred, not scrolled to a corner
old_toroot="""function toRoot(){const b=pedb();if(VIEW==='fan'){b.scrollLeft=(b.scrollWidth-b.clientWidth)/2;b.scrollTop=b.scrollHeight;pinH();return}"""
assert s.count(old_toroot)==1
new_toroot="""function toRoot(){const b=pedb();if(VIEW==='fan'){b.scrollLeft=(b.scrollWidth-b.clientWidth)/2;b.scrollTop=(b.scrollHeight-b.clientHeight)/2;pinH();return}"""
s=s.replace(old_toroot,new_toroot)

# CSS, appended last so nothing later can win on equal specificity
i=s.rindex('</style>')
css=""".fanfull .pedlede{display:none}
.fanfull .key{display:none}
.fanfull .tools{padding-bottom:6px;border-bottom:1px solid var(--rule,#E4E7EA)}
.fanfull .pedwrap{padding:0}
.fanfull .pedbox{padding:0;display:flex;align-items:center;justify-content:center}
.fanfull .pedbox>svg{margin:auto}
@media (max-width:760px){.fanfull .pedbox{min-height:calc(100dvh - 148px)}}
"""
s=s[:i]+css+s[i:]
open('app.html','w').write(s)
print('app.html patched')
