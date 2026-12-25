import sys,re
f=sys.argv[1]; w=int(sys.argv[2])
t=' '.join(open(f,errors='replace').read().split())
for pat in sys.argv[3:]:
    print('\n########## '+pat)
    hits=[m.start() for m in re.finditer(re.escape(pat),t)]
    print('   (%d hits)'%len(hits))
    for h in hits[:3]:
        print('   ...'+t[h:h+w]+'\n')
