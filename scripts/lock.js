/* Encrypts the built site so that only someone with the family password can read it.
   SITE_PASSWORD=... node scripts/lock.js <built folder> <site folder> [--images]
   Writes index.html (the password page), tree.bin (the whole site) and, with --images, p/ (the pictures).
   AES-256-GCM; key from PBKDF2-SHA256. A password that does not open the existing site is refused. */
const fs = require('fs'), path = require('path'), c = require('crypto'), zlib = require('zlib')
const [built, site, flag] = process.argv.slice(2), ITER = 600000
const pw = (process.env.SITE_PASSWORD || '').trim().toLowerCase().replace(/[\s-]+/g, '-')
if (!built || !site) throw Error('usage: lock.js <built folder> <site folder> [--images]')
if (pw.length < 16) throw Error('SITE_PASSWORD is missing or too short')
const saltFile = path.join(site, 'salt.txt'), bin = path.join(site, 'tree.bin')
if (!fs.existsSync(saltFile)) fs.writeFileSync(saltFile, c.randomBytes(16).toString('hex'))
const salt = fs.readFileSync(saltFile, 'utf8').trim()
const bits = c.pbkdf2Sync(pw, Buffer.from(salt, 'hex'), ITER, 64, 'sha256'), key = bits.subarray(0, 32), nameKey = bits.subarray(32)
/* layout: 12-byte iv, ciphertext, 16-byte tag */
const enc = b => { const iv = c.randomBytes(12), x = c.createCipheriv('aes-256-gcm', key, iv); return Buffer.concat([iv, x.update(b), x.final(), x.getAuthTag()]) }
const dec = b => { const x = c.createDecipheriv('aes-256-gcm', key, b.subarray(0, 12)); x.setAuthTag(b.subarray(-16)); return Buffer.concat([x.update(b.subarray(12, -16)), x.final()]) }
if (fs.existsSync(bin)) try { dec(fs.readFileSync(bin)) } catch (e) { console.error('SITE_PASSWORD is not the password this site is locked with. Nothing was changed.'); process.exit(1) }
const secretName = f => c.createHmac('sha256', nameKey).update(f).digest('hex').slice(0, 32)
const GIF = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
let html = fs.readFileSync(path.join(built, 'index.html'), 'utf8')
const used = new Set()
html = html.replace(/"img\/([^"]+)"/g, (m, f) => { used.add(f); return `"${GIF}#${secretName(f)}"` })
/* pictures are fetched and decrypted as they come into view */
const loader = `<script>(()=>{const G='${GIF}#',S='img[src^="'+G+'"],image[href^="'+G+'"]',M={};const load=async e=>{const a=e.localName==='img'?'src':'href',v=e.getAttribute(a);if(!v||!v.startsWith(G))return;const n=v.slice(G.length);try{const u=await(M[n]=M[n]||window.__img(n));if(e.getAttribute(a)===v)e.setAttribute(a,u)}catch(x){delete M[n]}};const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);load(x.target)}}),{rootMargin:'600px'});const see=e=>e.loading==='lazy'?io.observe(e):load(e);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.matches(S))see(n);n.querySelectorAll(S).forEach(see)}))).observe(document.documentElement,{childList:true,subtree:true})})()</script>`
if (!html.includes('</head>')) html = html.replace('<body>', loader + '<body>'); else html = html.replace('</head>', () => loader + '</head>')
if (!html.includes(loader)) throw Error('could not add the picture loader')
fs.writeFileSync(bin, enc(zlib.gzipSync(Buffer.from(html), { level: 9 })))
fs.writeFileSync(path.join(site, 'index.html'), fs.readFileSync(path.join(__dirname, '../src/lock.html'), 'utf8').replace('/*SALT*/', salt).replace('/*ITER*/0', ITER))
if (flag === '--images') { const d = path.join(site, 'p'); fs.mkdirSync(d, { recursive: true }); let n = 0
  for (const f of used) { const src = path.join(built, 'img', f), to = path.join(d, secretName(f)); if (!fs.existsSync(src)) { console.log('no picture file for', f); continue }
    const b = fs.readFileSync(src); if (fs.existsSync(to)) try { if (dec(fs.readFileSync(to)).equals(b)) continue } catch (e) { } fs.writeFileSync(to, enc(b)); n++ }
  console.log(n, 'pictures encrypted') }
const missing = [...used].filter(f => !fs.existsSync(path.join(site, 'p', secretName(f)))).length
console.log('locked:', used.size, 'pictures used,', missing, 'not uploaded yet')
