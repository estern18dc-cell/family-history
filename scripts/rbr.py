import sys,re,html,urllib.parse,subprocess,time
BASE='https://www.digifind-it.com/redbank/search/search_1878-1969/search.cgi'
def fetch(u):
    return subprocess.run(['curl','-sS','-m','90','-A','family-history-script/1.0',u],
                          capture_output=True,text=True).stdout
def search(q,n=100,page=1):
    u=BASE+'?'+urllib.parse.urlencode({'zoom_query':q,'zoom_per_page':n,'zoom_and':1,'zoom_page':page})
    t=fetch(u)
    m=re.search(r'([\d,]+) results found',t)
    total=m.group(1) if m else '?'
    out=[];chunks=re.split(r'<br\s*/?>\s*<b>\s*\d+\.',t)
    for blk in chunks[1:]:
        d=re.search(r'(\d{4}-\d{2}-\d{2})\.pdf',blk)
        snip=' '.join(html.unescape(re.sub(r'<[^>]+>',' ',blk)).split())
        if d: out.append((d.group(1),snip))
    if not out:
        for d in re.finditer(r'(\d{4}-\d{2}-\d{2})\.pdf',t): out.append((d.group(1),''))
    return total,out
if __name__=='__main__':
    q=sys.argv[1]; pages=int(sys.argv[2]) if len(sys.argv)>2 else 1
    seen=set()
    for p in range(1,pages+1):
        tot,res=search(q,100,p)
        if p==1: print('QUERY:',q,'| TOTAL:',tot)
        for d,s in res:
            if d in seen: continue
            seen.add(d); print(' ',d,'|',s[:230])
        time.sleep(1)
    print('  -- distinct issues:',len(seen))
