import os
r=lambda p:open(p).read()
O='/home/user/family-history'; os.makedirs(O,exist_ok=True)
data=r('data.js').split("if(typeof module")[0]
h=(r('app.html').replace('/*FONTS*/',r('fonts.css'))
   .replace('/*ASSETS*/',r('assets.js').replace('</','<\\/'))
   .replace('/*DATA*/',data).replace('/*SHARED*/',r('shared.js')+'\n'+r('fanrows.js')))
h=h.replace('<img src="${IMG[k]}" alt="${esc(r.t)}">','<img src="${IMG[k]}" alt="${esc(r.t)}" loading="lazy">')
open(O+'/index.html','w').write(h); print('index.html',len(h)//1024,'KB')
