s=open('app.html').read()

# On a phone a six-ring semicircle scales to about a third, which puts the
# names at under 4px. Shrinking to fit is the wrong trade there: better to hold
# the type at a readable size and let the chart be panned.
old="""function fitPed(){const b=pedb(),sv=b.querySelector('svg');if(!sv)return;const v=sv.viewBox.baseVal;
 if(VIEW==='fan'){const f=Math.min((b.clientWidth-10)/v.width,(b.clientHeight-10)/v.height);setPZ(f);toRoot();return}"""
assert s.count(old)==1
new="""function fitPed(){const b=pedb(),sv=b.querySelector('svg');if(!sv)return;const v=sv.viewBox.baseVal;
 if(VIEW==='fan'){const f=Math.min((b.clientWidth-10)/v.width,(b.clientHeight-10)/v.height);
  setPZ(narrow()?Math.max(f,.78):f);toRoot();return}"""
s=s.replace(old,new)

# and start a phone on four rings rather than six
old="let TROOT='laurence',PZ=1,VIEW='tree',FDEP=6,RDEP=5;"
assert s.count(old)==1
new="let TROOT='laurence',PZ=1,VIEW='tree',FDEP=innerWidth<760?4:6,RDEP=5;"
s=s.replace(old,new)

# when the fan is panned rather than fitted, start it at the hub, not centred
old="""function toRoot(){const b=pedb();if(VIEW==='fan'){b.scrollLeft=(b.scrollWidth-b.clientWidth)/2;b.scrollTop=(b.scrollHeight-b.clientHeight)/2;pinH();return}"""
assert s.count(old)==1
new="""function toRoot(){const b=pedb();if(VIEW==='fan'){b.scrollLeft=(b.scrollWidth-b.clientWidth)/2;b.scrollTop=b.scrollHeight;pinH();return}"""
s=s.replace(old,new)

open('app.html','w').write(s)
print('app.html: mobile fan floor + shallower default')
