s=open('app.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90])
    s=s.replace(a,b)
# root box reads white on dark
r('.ped .pnm{font:600 12px/1 "Instrument Sans",sans-serif;fill:var(--ink)}',
  '.ped .pnm{font:600 12px/1 "Instrument Sans",sans-serif;fill:var(--ink)}'
  '.pbx.rt .pnm{fill:#fff}.pbx.rt .pdt{fill:#C3CCD4}.pedbox.lit .pbx.rt{opacity:1}')
# tighter legend
r('.pedlede{margin:0 18px 8px;','.key{max-height:46px;overflow:auto}.key span{font-size:12px}.pedlede{margin:0 18px 8px;')
# Fit = whole chart; first paint = fit width, root centred
r("function fitPed(){const b=pedb(),sv=b.querySelector('svg');if(!sv)return;setPZ(Math.min(1,(b.clientWidth-38)/sv.viewBox.baseVal.width))}",
  "function fitPed(){const b=pedb(),sv=b.querySelector('svg');if(!sv)return;const v=sv.viewBox.baseVal;setPZ(Math.min((b.clientWidth-38)/v.width,(b.clientHeight-24)/v.height));toRoot()}\n"
  "function fitWide(){const b=pedb(),sv=b.querySelector('svg');if(!sv)return;setPZ(Math.min(1,(b.clientWidth-38)/sv.viewBox.baseVal.width));toRoot()}\n"
  "function toRoot(){const b=pedb(),g=b.querySelector('.pbx.rt rect');if(!g)return;const y=parseFloat(g.getAttribute('y'))*PZ;b.scrollTop=Math.max(0,y-b.clientHeight/2);b.scrollLeft=0}")
r("$('.pedlede').textContent=h[1];fitPed();b.scrollTop=0;b.scrollLeft=0;","$('.pedlede').textContent=h[1];fitWide();")
open('app.html','w').write(s); print('patched')
