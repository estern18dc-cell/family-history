s=open('app.html').read()

def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90])
    s=s.replace(a,b)

# the site is just "Family Tree" for now
r('<title>Stern & Homans: a family history</title>','<title>Family Tree</title>')
r('<div class="brand">Stern &amp; Homans</div>','<div class="brand">Family Tree</div>')

# the tree opens on the first grandparent; the close-family view goes
r("let TROOT='emmett',PZ=1;","let TROOT='laurence',PZ=1;")
r("""const ROOTS=[['emmett','Your family','You, August and Finn, with your parents and your four grandparents. Each grandparent’s own line is a tab of its own.',3],
 ['laurence','Laurence Stern'""","""const ROOTS=[['laurence','Laurence Stern'""")
r("""$('#sd').innerHTML=ROOTS.map(r=>`<button data-root="${r[0]}" aria-pressed="${r[0]==='emmett'}">""",
  """$('#sd').innerHTML=ROOTS.map((r,i)=>`<button data-root="${r[0]}" aria-pressed="${i===0}">""")
r("""${esc(r[0]==='emmett'?r[1]:PEOPLE[r[0]].n.split(' ')[0]+' '+(PEOPLE[r[0]].n.split(' ').slice(-1)))}""",
  """${esc(PEOPLE[r[0]].n.split(' ')[0]+' '+PEOPLE[r[0]].n.split(' ').slice(-1))}""")

open('app.html','w').write(s)
print('renamed, and the close-family tab removed;', len(s)//1024, 'KB')
