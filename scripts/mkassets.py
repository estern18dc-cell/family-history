import re,base64,os,sys,subprocess
OUT=sys.argv[1]; IMGD=os.path.join(OUT,'img'); os.makedirs(IMGD,exist_ok=True)
def imgs(p):
    t=open(p).read(); i=t.index('const IMG=')
    j=t.index('};',i)+1
    body=t[i+10:j]
    out={}
    for m in re.finditer(r'["\']?([A-Za-z_][A-Za-z0-9_]*)["\']?\s*:\s*(["\'])data:image/([a-z+]+);base64,', body):
        q=m.group(2); st=m.end(); e=body.index(q,st)
        out[m.group(1)]=(m.group(3), body[st:e])
    return out
A=imgs('../build/assets.js'); B=imgs('../buildH/assets.js')
dup=set(A)&set(B)
assert not dup, dup
ALL={**B,**A}
EXT={'jpeg':'jpg','jpg':'jpg','png':'png','webp':'webp','svg+xml':'svg'}
man={}; tot=0
for k,(kind,b64) in ALL.items():
    ext=EXT.get(kind,'jpg'); fn=k+'.'+ext; p=os.path.join(IMGD,fn)
    raw=base64.b64decode(b64)
    open(p,'wb').write(raw); tot+=len(raw); man[k]='img/'+fn
print('wrote',len(man),'images',round(tot/1048576,1),'MB')
mp=open('../buildH/assets.js').read()
i=mp.index('const MAP='); j=mp.index('};',i)+2
open('assets.js','w').write(mp[i:j]+'\nconst IMG='+repr(man).replace("'",'"')+';\n')
print('assets.js',os.path.getsize('assets.js')//1024,'KB')
