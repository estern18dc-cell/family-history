s=open('app.html').read()

def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80])
    s=s.replace(a,b)

def cut_line(start):
    """drop the single source line that begins with `start`"""
    global s
    i=s.index(start)
    j=s.index('\n',i)+1
    s=s[:i]+s[j:]

# the view switch had only two choices; the tree is now the whole section
r('<div class="seg" id="tv"><button data-t="ped" aria-pressed="true">Family tree</button><button data-t="hh" aria-pressed="false">Whole family</button></div>','')

# take out the houses pane itself
i=s.index('<div class="houses"')
j=s.index('</div>',i)+6
s=s[:i]+s[j:]

# take out just the three lines that built it, keeping the pan/zoom handlers below them
cut_line("const HH=Object.keys(LN)")
cut_line("const fam=(a,b)=>{")
cut_line("$('.houses').innerHTML=")

# mode() no longer switches anything
i=s.index("function mode(t){")
j=s.index("\n$('#sd').onclick=")
s=s[:i]+"function mode(t){drawPed()}"+s[j:]

r("show('tree');mode('ped');","show('tree');drawPed();",2)

open('app.html','w').write(s)
print('whole-family view taken out;', len(s)//1024, 'KB')
