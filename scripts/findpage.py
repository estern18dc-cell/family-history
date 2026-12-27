import subprocess, sys, re, os

pdf = sys.argv[1]
out = sys.argv[2]
phrases = sys.argv[3:]

txt = out + '.layout.txt'
if not os.path.exists(txt):
    subprocess.run(['pdftotext', '-layout', pdf, txt], check=True)

raw = open(txt, errors='replace').read()
pages = raw.split('\f')
print('pages in pdf:', len(pages))

def norm(s):
    return re.sub(r'\s+', ' ', s).lower()

hits = []
for i, p in enumerate(pages, start=1):
    n = norm(p)
    for ph in phrases:
        if norm(ph) in n:
            hits.append((i, ph))
            break

if not hits:
    print('NO MATCH for', phrases)
    sys.exit(2)

for i, ph in hits[:6]:
    # printed page number, if the page prints one
    head = pages[i-1].strip().split('\n')
    label = ''
    for line in head[:2] + head[-2:]:
        m = re.search(r'\b(\d{1,4})\b', line)
        if m:
            label = m.group(1)
            break
    print('PDF page %d  (printed label ~%s)  matched: %s' % (i, label or '?', ph))
    ctx = norm(pages[i-1])
    j = ctx.find(norm(ph))
    print('   ...' + ctx[max(0, j-130):j+260] + '\n')

page = hits[0][0]
subprocess.run(['pdftoppm', '-r', '160', '-png', '-f', str(page), '-l', str(page),
                pdf, out], check=True)
print('rendered page', page, '->', out)
