/* CHARTS — the fan and the family tree.
   One engine draws both. The shapes live in a "world" that is moved and scaled;
   the fan's names are laid out again at every zoom in real screen pixels, so a
   name is either comfortable to read or not drawn at all, never tiny. */
const Chart=(()=>{
const NS='http://www.w3.org/2000/svg',FF='"Instrument Sans",system-ui,sans-serif';
const D2R=Math.PI/180,GREY=['#6B7785','#E1E6EA','#C3CCD4'];
const has=q=>Object.prototype.hasOwnProperty.call(PEOPLE,q);
const parents=id=>(PEOPLE[id].par||[]).filter(has);
const colour=p=>LC[p.line]||GREY;
const S={view:'fan',base:'laurence',trail:['laurence'],fanDepth:6,fanAuto:true,treeDepth:4,upright:false,open:new Set(),sel:null};
const V={k:1,x:0,y:0};
let el,svg,world,labels,over,tip,mini,crumbs,live,nodes=[],byPath={},box=[0,0,1,1],kFit=1,frame=0,tween=0,hooks={},cursor=null;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const narrow=()=>innerWidth<760;

/* ---- text ---- */
const mctx=document.createElement('canvas').getContext('2d'),mcache={};
const tw=(s,fs,wt=600)=>{const k=wt+s;if(mcache[k]===undefined){mctx.font=wt+' 100px '+FF;mcache[k]=mctx.measureText(s).width/100}return mcache[k]*fs};
function wrap(s,fs,max,rows,wt){const o=[];let c='';for(const w of s.split(' ')){if(tw(w,fs,wt)>max)return null;const t=c?c+' '+w:w;if(c&&tw(t,fs,wt)>max){o.push(c);c=w}else c=t}o.push(c);return o.length<=rows?o:null}
/* "Rev. John B. Smith Jr." can be shortened to "John Smith Jr." but never cut mid-word */
const shortName=n=>{if(n==='Emmett, August and Finn')return n;const c=n.split(',')[0].replace(/\s+the (elder|younger|immigrant)\b.*/i,'').replace(/\s*[“"(][^”")]*[”")]\s*/g,' ').trim();let w=c.split(' ').filter(x=>!/^(Rev|Capt|Col|Lt|Dea|Deacon|Hon|Maj|Dr|Sir|Gen|Judge|Elder|Ens|Commodore|Mrs?)\.?$/i.test(x));if(!w.length)w=c.split(' ');
  if(/\b(of|son|daughter|wife)\b/i.test(c)||w.length<3)return w.join(' ');const suf=/^(Jr|Sr)\.?$|^[IVX]+$/.test(w[w.length-1])?w.pop():'';const last=/^(van|von|de|der|den|ten|van)$/i.test(w[w.length-2]||'')?w.slice(-2).join(' '):w[w.length-1];return [w[0],last,suf].filter(Boolean).join(' ')};

/* ---- who descends from whom ---- */
const cnt={};
const ancCount=id=>{if(cnt[id]===undefined){const s=new Set();(function w(i){parents(i).forEach(q=>{if(!s.has(q)){s.add(q);w(q)}})})(id);cnt[id]=s.size}return cnt[id]};
function pathTo(base,id){const from={[base]:null},q=[base];while(q.length){const c=q.shift();if(c===id){const o=[];for(let x=id;x;x=from[x])o.unshift(x);return o}parents(c).forEach(p=>{if(!(p in from)){from[p]=c;q.push(p)}})}return null}

/* A node per place in the chart. The nearest appearance of a person is the
   real one; any later one is marked as a repeat and not followed again. */
function build(root,stop){
  /* the fan of everyone starts from all three, not from one of them */
  const T={id:root,p:root==='emmett'&&S.view==='fan'?{...PEOPLE.emmett,n:'Emmett, August and Finn',rel:'',all3:1}:PEOPLE[root],d:0,path:root,k:[],up:null},seen=new Set([root]),q=[T],all=[T];
  while(q.length){const n=q.shift(),ps=parents(n.id);
    if(n.rep||!ps.length)continue;
    if(stop(n)){n.more=ancCount(n.id);continue}
    ps.forEach(id=>{const c={id,p:PEOPLE[id],d:n.d+1,path:n.path+' '+id,k:[],up:n,rep:seen.has(id)};seen.add(id);n.k.push(c);q.push(c);all.push(c)})}
  return [T,all];
}

/* ================= FAN ================= */
const R0=64,ringW=d=>d<=3?92:120,radii=n=>{const r=[0,R0+4];for(let d=1;d<=n;d++)r.push(r[d]+ringW(d));return r};
/* The largest comfortable setting of a name in a slice at scale k, or null if
   nothing of at least `floor` pixels fits. */
const splits={};
function linesOf(t){ /* every way to break a name between words, fewest lines first */
  if(splits[t])return splits[t];const w=t.split(' '),o=[];
  for(let b=0;b<1<<Math.min(w.length-1,5);b++){const L=[w[0]];for(let i=1;i<w.length;i++)if(b>>(i-1)&1)L.push(w[i]);else L[L.length-1]+=' '+w[i];if(L.length<5)o.push(L)}
  return splits[t]=o.sort((a,b)=>a.length-b.length||Math.max(...a.map(x=>tw(x,1)))-Math.max(...b.map(x=>tw(x,1))))}
/* Does a block of level lines sit wholly inside the slice when centred `u` of the way out? */
function sits(c,k,ws,lh,u){
  const a=(c.a0+c.a1)/2*D2R,half=(c.a1-c.a0)/2*D2R,r0=c.r0*k+2,r1=c.r1*k-3,r=r0+(r1-r0)*u,x=r*Math.cos(a),y=r*Math.sin(a),m=ws.length,g=2.5;
  for(let i=0;i<m;i++){const h=ws[i]/2,yc=y+(i-(m-1)/2)*lh,q=lh*.42;
    const nx=Math.max(x-h,Math.min(0,x+h)),ny=Math.max(yc-q,Math.min(0,yc+q));if(Math.hypot(nx,ny)<r0)return null;
    for(const X of [x-h,x+h])for(const Y of [yc-q,yc+q]){const R=Math.hypot(X,Y);if(R>r1)return null;
      let d=Math.atan2(Y,X)-a;d=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));if(d>half||(half-d<1.5&&R*Math.sin(half-d)<g))return null}}
  return [x,y]}
const OUT=[.5,.42,.58,.34,.66,.74];
function level(n,c,k,floor,zoomed=1){
  const name=n.p.n,brief=shortName(name),ini=brief.replace(/^(\p{L})\S+ (?=\p{Lu})/u,'$1. '),top=Math.round((n.d<=2?16:n.d<=4?14.5:13)*zoomed);
  for(const t of [...new Set([name,brief,ini])])for(let fs=top;fs>=(t===name&&name!==brief?Math.max(floor,11):floor);fs-=.5)
    for(const L of linesOf(t)){const ws=L.map(x=>tw(x,fs)),lh=fs*1.14;for(const u of OUT){const at=sits(c,k,ws,lh,u);if(at)return {lv:1,L,fs,lh,at,ws}}}
  return null}
/* the quick question while laying out: would the shortest form of this name sit level at the smallest size? */
const fitsLevel=(n,c,k)=>{const b=shortName(n.p.n),i=b.replace(/^(\p{L})\S+ (?=\p{Lu})/u,'$1. ');return [b,i].some(t=>linesOf(t).some(L=>{const ws=L.map(x=>tw(x,FLOOR));return OUT.some(u=>sits(c,k,ws,FLOOR*1.14,u))}))};
function setName(n,c,k,floor,side,zoomed=1){
  const lv=floor>=FLOOR&&level(n,c,k,floor,zoomed);if(lv)return lv;
  const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),a=(c.a0+c.a1)/2,rm=(c.r0+c.r1)/2*k,span=(c.a1-c.a0)*D2R,arc=span*rm,arcIn=span*(c.r0*k+Math.min(12,(c.r1-c.r0)*k*.2)),rad=(c.r1-c.r0)*k-cl(k*20-9,3,12),pad=cl(k*20-5,5,14);
  const name=n.p.n,brief=shortName(name),top=Math.round((n.d<=2?16:n.d<=4?14.5:13)*zoomed);
  /* two ways to set a name: bent along the ring, or straight out from the centre */
  const curved=(w,lh)=>w.every((x,i)=>Math.min(...[1,-1].map(q=>span*(rm+q*(i-(w.length-1)/2)*lh)))>=x+pad*.6);
  const along=(t,fs)=>{if(arc<fs*3)return null;const L=wrap(t,fs,arc-pad,Math.floor((rad+2)/(fs*1.18)));
    /* the line nearest the centre has the shortest arc */
    return L&&curved(L.map(x=>tw(x,fs)),fs*1.18)?{a:1,L}:null};
  const out=(t,fs)=>{const L=wrap(t,fs,rad,Math.max(arcIn>=fs*.95?1:0,Math.floor((arcIn-2)/(fs*1.12))));return L&&{a:0,L}};
  const pref=(side&&n.d>=2)||arc<rad*1.25?[out,along]:[along,out],roomy=(name!==brief);
  for(const t of [...new Set([name,brief,brief.replace(/^(\p{L})\S+ (?=\p{Lu})/u,'$1. ')])])for(let fs=top;fs>=(t===name&&roomy?Math.max(floor,11.5):floor);fs-=.5)for(const f of pref){const h=f(t,fs);if(h){h.fs=fs;h.arc=arc;h.arcIn=arcIn;h.rad=rad;h.pad=pad;h.curved=curved;return h}}
  return null;
}
let kRead=0;
/* a phone is too short for half a circle: a quarter, opening from the corner, gives every ring far more room */
const quarter=()=>el.clientWidth<600&&el.clientWidth<el.clientHeight;
const FLOOR=9.5;
function layFan(){
  const side=el.clientWidth<el.clientHeight;let R;
  /* until someone picks a number, show as many generations as can be read whole */
  if(S.fanAuto)for(let d=6;d>=3;d--){R=tryFan(d,side);S.fanDepth=d;if(R.kr<=R.kf*1.04&&!R.tilt)break}
  else R=tryFan(S.fanDepth,side);
  kRead=R.kr;return [R.all,R.b];
}
function tryFan(depth,side){
  const root=S.trail[S.trail.length-1],[T,all]=build(root,n=>n.d>=depth);
  const deep=all.reduce((m,n)=>Math.max(m,n.d),0),r=radii(Math.max(deep,1)),mid=d=>(r[d]+r[d+1])/2,a0=side?-90:180,sweep=quarter()?90:180,rm=room();
  all.forEach(n=>n.own=n.d?Math.min(4,mid(deep)/mid(n.d)):1);
  const place=()=>{
    /* a slice is as wide as the people in it need, not half of the slice before */
    (function weigh(n){n.k.forEach(weigh);n.w=Math.max(n.own,n.k.reduce((a,c)=>a+c.w,0))})(T);
    (function put(n,a,b){n.to={a0:a,a1:b,r0:n.d?r[n.d]:0,r1:n.d?r[n.d+1]:R0};const t=n.k.reduce((q,c)=>q+c.w,0);let x=a;n.k.forEach(c=>{const w=(b-a)*c.w/t;put(c,x,x+w);x+=w})})(T,a0,a0+sweep);
    let X0=-R0,X1=R0,Y0=-R0,Y1=R0;
    all.forEach(n=>{if(!n.d)return;const o=n.to,R=o.r1+(n.more?14:0);for(let i=0;i<=6;i++){const a=(o.a0+(o.a1-o.a0)*i/6)*D2R,x=R*Math.cos(a),y=R*Math.sin(a);X0=Math.min(X0,x);X1=Math.max(X1,x);Y0=Math.min(Y0,y);Y1=Math.max(Y1,y)}});
    return [X0,Y0,X1,Y1]};
  const scale=b=>Math.min(1.7,rm.w/(b[2]-b[0]),rm.h/(b[3]-b[1])),fails=k=>all.filter(n=>n.d&&!fitsLevel(n,n.to,k)&&!setName(n,n.to,k,FLOOR,side));
  /* lay out, see whose name will not sit level, give those people more room, repeat */
  let b,kf,best=null;
  for(let i=0;i<30;i++){b=place();kf=scale(b);const T=all.filter(n=>n.d&&!fitsLevel(n,n.to,kf)),F=T.filter(n=>!setName(n,n.to,kf,FLOOR,side)),sc=F.length*100+T.length;if(!best||sc<best.n)best={n:sc,own:all.map(n=>n.own)};if(!T.length)break;T.forEach(n=>{n.own=Math.max(n.own,n.w)*(F.includes(n)?1.16:1.08)})}
  if(best.n){all.forEach((n,i)=>{n.own=best.own[i]});b=place();kf=scale(b)}
  let kr=kf;while(kr<Math.max(kf*5,1.6)&&fails(kr).length)kr*=1.04;
  return {all,b,kf,kr,tilt:all.filter(n=>n.d&&!fitsLevel(n,n.to,kf)).length};
}
const pol=(a,r)=>(r*Math.cos(a*D2R)).toFixed(2)+' '+(r*Math.sin(a*D2R)).toFixed(2);
const slice=(a0,a1,r0,r1)=>{const b=+(a1-a0>180);return `M${pol(a0,r0)}A${r0} ${r0} 0 ${b} 1 ${pol(a1,r0)}L${pol(a1,r1)}A${r1} ${r1} 0 ${b} 0 ${pol(a0,r1)}Z`};
const fanShape=n=>{const o=n.cur;return n.d?slice(o.a0,o.a1,o.r0,o.r1):`M${-R0} 0A${R0} ${R0} 0 1 1 ${R0} 0A${R0} ${R0} 0 1 1 ${-R0} 0Z`};
const moreShape=n=>slice(n.cur.a0,n.cur.a1,n.cur.r1+3,n.cur.r1+13);

function fanLabels(){
  const W=el.clientWidth,H=el.clientHeight,k=V.k,side=W<H;let o='',defs='',id=0;
  const zoomed=Math.max(1,Math.min(1.35,Math.sqrt(k/kFit)));
  nodes.forEach(n=>{
    const c=n.to,a=(c.a0+c.a1)/2,rm=(c.r0+c.r1)/2*k,cx=V.x+(n.d?rm*Math.cos(a*D2R):0),cy=V.y+(n.d?rm*Math.sin(a*D2R):0);
    n.shown=true;
    if(cx<-160||cy<-160||cx>W+160||cy>H+160)return;
    const cls='fl'+(n.d?'':' inv'),name=n.p.n,brief=shortName(name),dates=n.rep?'also elsewhere':(n.p.dates||'');
    if(!n.d){const w=R0*k*1.62;for(const s of [name,brief])for(const fs of [17,15,14,13,12,11,10,9,8,7,6,5]){const L=wrap(s,fs,w,3);if(L&&L.length*fs*1.2<R0*k*1.5){const dt=dates&&(L.length+1)*fs*1.2<R0*k*1.5&&tw(dates,fs-2,400)<w;const m=L.length+(dt?1:0);L.concat(dt?[dates]:[]).forEach((t,i)=>{const isD=dt&&i===m-1;o+=`<text class="${cls}${isD?' d':''}" x="${cx.toFixed(1)}" y="${(cy+(i-(m-1)/2)*fs*1.2+fs*.35).toFixed(1)}" text-anchor="middle" font-size="${isD?Math.max(Math.min(10,fs),fs-2):fs}">${esc(t)}</text>`});return}}n.shown=false;return}
    /* never leave a slice blank: below the comfortable size, shrink to what fits */
    const hit=setName(n,c,k,FLOOR,side,zoomed)||setName(n,c,k,4,side,zoomed);
    if(!hit){n.shown=false;return}
    n.lv=!!hit.lv;
    if(hit.lv){const {L,fs,lh}=hit,dfs=Math.max(9.5,fs-2);n.fs=fs;let at=hit.at,T=L;
      if(dates)for(const u of OUT){const q=sits(c,k,hit.ws.concat(tw(dates,dfs,400)),lh,u);if(q){at=q;T=L.concat([dates]);break}}
      T.forEach((t,i)=>{const isD=i>=L.length,f=isD?dfs:fs;o+=`<text class="${cls}${isD?' d':''}" font-size="${f}" text-anchor="middle" x="${(V.x+at[0]).toFixed(1)}" y="${(V.y+at[1]+(i-(T.length-1)/2)*lh+f*.35).toFixed(1)}">${esc(t)}</text>`});return}
    const {L,fs,arc,arcIn,rad,pad}=hit,lh=fs*(hit.a?1.18:1.12),dfs=Math.max(10,fs-2);n.fs=fs;n.shown=fs>=FLOOR;
    const room=hit.a?(rad+2)>=(L.length+1)*lh&&hit.curved(L.map(t=>tw(t,fs)).concat(tw(dates,dfs,400)),lh):arcIn>=(L.length+1)*lh&&tw(dates,dfs,400)<rad;
    const T=dates&&room?L.concat([dates]):L,m=T.length,inv=((a%360)+360)%360;
    T.forEach((t,i)=>{const isD=m>L.length&&i===m-1,f=isD?dfs:fs,tc=cls+(isD?' d':'');
      if(hit.a){const flip=inv>2&&inv<178,off=((m-1)/2-i)*lh,r=flip?rm-off+f*.35:rm+off-f*.35,key='fp'+(id++);
        const p0=flip?c.a1:c.a0,p1=flip?c.a0:c.a1,P=g=>(V.x+r*Math.cos(g*D2R)).toFixed(1)+' '+(V.y+r*Math.sin(g*D2R)).toFixed(1);
        defs+=`<path id="${key}" d="M${P(p0)}A${r.toFixed(1)} ${r.toFixed(1)} 0 ${+(c.a1-c.a0>180)} ${flip?0:1} ${P(p1)}"/>`;
        o+=`<text class="${tc}" font-size="${f}" text-anchor="middle"><textPath href="#${key}" startOffset="50%">${esc(t)}</textPath></text>`}
      else{const rot=Math.cos(a*D2R)<-1e-6?a-180:a;o+=`<text class="${tc}" font-size="${f}" text-anchor="middle" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${rot.toFixed(2)})" y="${((i-(m-1)/2)*lh+f*.35).toFixed(1)}">${esc(t)}</text>`}});
  });
  labels.innerHTML=`<defs>${defs}</defs>${o}`;
}

/* ================= TREE ================= */
const CW=216,CH=68;
const step=()=>S.upright?[CW+14,CH+58]:[CH+12,CW+58];   /* [between neighbours, between generations] */
function layTree(){
  const root=S.trail[S.trail.length-1],[T,all]=build(root,n=>!S.open.has(n.path)),[A,G]=step();
  /* pack the branches: each slides in until it would touch its neighbour, so
     short lines do not leave the great empty gaps of an ordinary pedigree */
  (function pack(n){
    n.k.forEach(pack);n.o=0;
    if(!n.k.length){n.con=[[0,0]];return}
    let con=n.k[0].con.map(c=>c.slice());n.k[0].o=0;
    n.k.slice(1).forEach(c=>{let s=A;c.con.forEach(([lo],i)=>{if(con[i])s=Math.max(s,con[i][1]-lo+A+(i>0?6:0))});c.o=s;c.con.forEach(([lo,hi],i)=>{con[i]=con[i]?[Math.min(con[i][0],lo+s),Math.max(con[i][1],hi+s)]:[lo+s,hi+s]})});
    const m=(n.k[0].o+n.k[n.k.length-1].o)/2;n.k.forEach(c=>c.o-=m);n.con=[[0,0]].concat(con.map(([l,h])=>[l-m,h-m]));
  })(T);
  let X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9;
  const put=(n,c)=>{const g=n.d*G;n.to=S.upright?{x:c-CW/2,y:-g}:{x:g,y:c-CH/2};X0=Math.min(X0,n.to.x);X1=Math.max(X1,n.to.x+CW);Y0=Math.min(Y0,n.to.y);Y1=Math.max(Y1,n.to.y+CH)};
  (function place(n,c){put(n,c);n.k.forEach(x=>place(x,c+x.o))})(T,0);
  /* brothers and sisters of the person the tree starts from */
  const rp=parents(root);
  if(rp.length)Object.keys(PEOPLE).filter(k=>k!==root&&parents(k).length===rp.length&&parents(k).every(q=>rp.includes(q))).slice(0,8).forEach((k,i)=>{const n={id:k,p:PEOPLE[k],d:0,path:'~'+k,k:[],up:null,sib:T};put(n,(i+1)*A);all.push(n)});
  return [all,[X0,Y0,X1,Y1]];
}
function wire(n){ /* from the child's card to this parent's */
  const c=(n.up||n.sib),a=c.cur,b=n.cur;
  if(n.sib)return S.upright?`M${a.x+CW/2} ${a.y}V${a.y-15}H${b.x+CW/2}V${b.y}`:`M${a.x+CW} ${a.y+CH/2}H${a.x+CW+15}V${b.y+CH/2}H${b.x+CW}`;
  if(S.upright){const x0=a.x+CW/2,y0=a.y,x1=b.x+CW/2,y1=b.y+CH,m=y0-(CH+58-CH)/2,s=Math.sign(x1-x0),r=Math.min(9,Math.abs(x1-x0)/2);return r<1?`M${x0} ${y0}V${y1}`:`M${x0} ${y0}V${m+r}Q${x0} ${m} ${x0+s*r} ${m}H${x1-s*r}Q${x1} ${m} ${x1} ${m-r}V${y1}`}
  const x0=a.x+CW,y0=a.y+CH/2,x1=b.x,y1=b.y+CH/2,m=x0+29,s=Math.sign(y1-y0),r=Math.min(9,Math.abs(y1-y0)/2);
  return r<1?`M${x0} ${y0}H${x1}`:`M${x0} ${y0}H${m-r}Q${m} ${y0} ${m} ${y0+s*r}V${y1-s*r}Q${m} ${y1} ${m+r} ${y1}H${x1}`;
}
function card(n){
  const p=n.p,c=colour(p),ph=p.photo&&IMG[p.photo],x0=ph?66:16,max=CW-x0-(12),t=[];
  let L,fs;for(fs of [14.5,13.5,12.5,11.5]){L=wrap(p.n,fs,max,2);if(L)break}if(!L){fs=12;L=wrap(shortName(p.n),fs,max,2)||[shortName(p.n)]}
  const dt=n.rep?'shown elsewhere in this tree':(p.dates||p.rel||''),lines=L.map(s=>[s,fs,'cn']);if(dt){let d=dt;while(tw(d,12,400)>max&&d.includes(' '))d=d.slice(0,d.lastIndexOf(' '));lines.push([d,12,'cd'])}
  const h=lines.reduce((a,l)=>a+l[1]*1.25,0);let y=(CH-h)/2;
  lines.forEach(([s,f,k])=>{y+=f*1.25;t.push(`<text class="${k}" x="${x0}" y="${(y-f*.3).toFixed(1)}" font-size="${f}">${esc(s)}</text>`)});
  /* further out: a bigger, shorter name; further still: the surname alone */
  const b=shortName(p.n);let M,mf;for(mf of [23,21,19,17]){M=wrap(b,mf,CW-26,2);if(M)break}M=M||[b];
  const mid=M.map((s,i)=>`<text class="cn" x="16" y="${(CH/2+(i-(M.length-1)/2)*mf*1.12+mf*.35).toFixed(1)}" font-size="${mf}">${esc(s)}</text>`).join('');
  const bw=b.replace(/\s(Jr|Sr)\.?$|\s[IVX]+$/,'').split(' '),sn=bw[bw.length-1],sf=Math.min(42,(CW-28)/tw(sn,1));
  return `<rect class="cb" width="${CW}" height="${CH}" rx="7" fill="${n.d||n.sib?(p.lk?c[1]:'#fff'):'#1D2B36'}" stroke="${n.d||n.sib?c[0]:'#1D2B36'}"${p.lk&&n.d?' stroke-dasharray="4 3"':''}/><path d="M7 0H6A6 6 0 0 0 0 6V${CH-6}A6 6 0 0 0 6 ${CH}H7Z" fill="${c[0]}"/>`
    +`<g class="z1">${ph?`<clipPath id="cp-${n.i}"><rect x="13" y="10" width="44" height="48" rx="5"/></clipPath><image href="${IMG[p.photo]}" x="13" y="10" width="44" height="48" preserveAspectRatio="xMidYMin slice" clip-path="url(#cp-${n.i})"/>`:''}${t.join('')}</g><g class="z2">${mid}</g><g class="z3"><text class="cn" x="16" y="${(CH/2+sf*.35).toFixed(1)}" font-size="${sf.toFixed(1)}">${esc(sn)}</text></g>`;
}
function knob(n){ /* opens or closes the branch above this person */
  if(!n.more&&!n.k.length||!n.up&&!n.more)return '';
  const t=n.more?'+'+n.more:'−',w=n.more?Math.max(30,tw(t,12.5)+16):24,[x,y]=S.upright?[CW/2,-1]:[CW+1,CH/2];
  return `<g class="kn${n.more?' plus':''}" data-k="${n.i}"><rect x="${S.upright?x-w/2-6:x-12}" y="${y-18}" width="${w+12}" height="36" fill="transparent"/><rect class="kb" x="${S.upright?x-w/2:x-6}" y="${y-12}" width="${w}" height="24" rx="12"/><text x="${S.upright?x:x-6+w/2}" y="${y+4.3}" text-anchor="middle" font-size="12.5">${t}</text></g>`;
}
function pinnedHeads(){ /* generation names stay at the edge while the tree moves */
  const off=genOffset(),seen=[...new Set(nodes.map(n=>n.d))],[,G]=step();let o='';
  if(S.upright){o='';seen.forEach(d=>{const y=V.y+(-d*G+CH)*V.k+Math.min(15,(G-CH)*V.k/2);if(G*V.k<34)return;if(y<60||y>el.clientHeight-10)return;const t=genName(d+off);o+=`<g transform="translate(10,${y.toFixed(1)})"><rect x="0" y="-11" width="${tw(t,11.5)+16}" height="22" rx="11" fill="#EDF1F3" fill-opacity=".92"/><text class="gh" x="8" y="4">${esc(t)}</text></g>`})}
  else{o=`<rect class="ghb" width="${el.clientWidth}" height="34"/>`;let end=-1e9;seen.sort((a,b)=>a-b).forEach(d=>{const x=V.x+d*G*V.k+2,room=G*V.k-12;let t=genName(d+off);if(tw(t,11.5)>room)t=genBrief(d+off);if(x<end+8||x<-60||x>el.clientWidth)return;end=x+tw(t,11.5);o+=`<text class="gh" x="${x.toFixed(1)}" y="22">${esc(t)}</text>`})}
  labels.innerHTML=o;
}
const ord=n=>n+(n%10===1&&n%100!==11?'st':n%10===2&&n%100!==12?'nd':n%10===3&&n%100!==13?'rd':'th');
const genName=g=>['Emmett, August and Finn','Parents','Grandparents','Great-grandparents'][g]||ord(g-2)+' great-grandparents';
const genBrief=g=>['Start','Parents','Grand','Great'][g]||ord(g-2);
const genOffset=()=>(S.base==='emmett'?0:2)+S.trail.length-1;

/* ================= DRAW, MOVE, ANIMATE ================= */
function draw(opt={}){
  cancelAnimationFrame(tween);
  const old={};nodes.forEach(n=>{if(!n.rep&&n.cur)old[n.id]=n.cur});
  const same=el.dataset.mode===S.view+S.upright;el.dataset.mode=S.view+S.upright;el.classList.toggle('isfan',S.view==='fan');
  [nodes,box]=S.view==='fan'?layFan():layTree();byPath={};
  nodes.forEach((n,i)=>{n.i=i;byPath[n.path]=n;const f=same&&(old[n.id]||(n.up&&n.up.cur&&n.up.from));n.from=f?{...f}:(n.up?{...n.up.from}:{...n.to});
    if(S.view==='fan'&&!old[n.id]&&n.up){const u=n.up.from,m=(u.a0+u.a1)/2;n.from={a0:m,a1:m+.01,r0:u.r1,r1:u.r1+1}}n.cur={...n.from}});
  if(S.view==='fan')world.innerHTML=nodes.map(n=>{const c=colour(n.p),lk=n.d&&n.p.lk;return `<g class="nd${lk?' lk':''}" data-i="${n.i}"><path class="sg" fill="${n.d?c[1]:'#1D2B36'}" stroke="${n.d?c[0]:'#1D2B36'}"/>${n.more&&n.d?`<path class="mr" data-m="${n.i}" fill="${c[0]}"/>`:''}</g>`}).join('');
  else world.innerHTML='<g>'+nodes.filter(n=>n.up||n.sib).map(n=>`<path class="wr${n.p.lk&&n.up?' lk':''}" data-w="${n.i}"/>`).join('')+'</g>'+nodes.map(n=>`<g class="nd${n.d||n.sib?'':' rt'}" data-i="${n.i}">${card(n)}${knob(n)}</g>`).join('');
  nodes.forEach(n=>{n.g=world.querySelector(`.nd[data-i="${n.i}"]`);n.w=world.querySelector(`[data-w="${n.i}"]`)});
  if(opt.fit!==false)fit(!!opt.glide);else if(opt.hold&&old[opt.hold]){/* keep the card that was clicked under the pointer */
    const n=nodes.find(m=>m.id===opt.hold&&!m.rep),b=old[opt.hold];V.x+=(b.x-n.to.x)*V.k;V.y+=(b.y-n.to.y)*V.k;nodes.forEach(m=>{m.from.x+=n.to.x-b.x;m.from.y+=n.to.y-b.y})}
  light();crumb();
  const t0=performance.now(),ms=calm()||!same||opt.snap?0:380;
  labels.style.opacity=ms&&S.view==='fan'?0:1;
  (function tick(now){const u=ms?Math.min(1,Math.max(0,(now-t0)/ms)):1,e=1-Math.pow(1-u,3);
    nodes.forEach(n=>{for(const q in n.to)n.cur[q]=n.from[q]+(n.to[q]-n.from[q])*e});pose();
    if(u<1)tween=requestAnimationFrame(tick);else{labels.style.opacity=1;paint()}})(t0);
}
function pose(){
  if(S.view==='fan')nodes.forEach(n=>{n.g.firstChild.setAttribute('d',fanShape(n));if(n.more&&n.d)n.g.lastChild.setAttribute('d',moreShape(n))});
  else nodes.forEach(n=>{n.g.setAttribute('transform',`translate(${n.cur.x.toFixed(1)},${n.cur.y.toFixed(1)})`);if(n.w)n.w.setAttribute('d',wire(n))});
}
const paint=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;
  world.setAttribute('transform',`translate(${V.x.toFixed(2)},${V.y.toFixed(2)}) scale(${V.k.toFixed(4)})`);
  if(S.view==='fan')fanLabels();else{world.setAttribute('class',V.k>=.66?'l1':V.k>=.36?'l2':'l3');pinnedHeads()}
  drawMini()})};
/* the part of the chart not hidden behind the open person panel */
function room(){const W=el.clientWidth,H=el.clientHeight,p=document.getElementById('panel');let r=0,b=0;if(p&&p.classList.contains('on')){if(narrow())b=p.offsetHeight;else if(W>820)r=p.offsetWidth}
  const top=S.view==='fan'?(S.trail.length>1?54:14):S.upright?48:84;return {x:14,y:top,w:Math.max(120,W-r-28),h:Math.max(120,H-b-top-14)}}
let gliding=0;
function moveTo(k,x,y,glide){cancelAnimationFrame(gliding);const a={...V},t0=performance.now();if(!glide||calm()){V.k=k;V.x=x;V.y=y;paint();return}
  /* hold the screen centre steady while the scale changes */
  (function go(now){const u=Math.min(1,Math.max(0,(now-t0)/420)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;V.k=a.k*Math.pow(k/a.k,e);const m=Math.abs(k-a.k)<1e-6?e:(V.k-a.k)/(k-a.k);V.x=a.x+(x-a.x)*m;V.y=a.y+(y-a.y)*m;paint();if(u<1)gliding=requestAnimationFrame(go)})(t0)}
function fit(glide,all){const r=room(),w=box[2]-box[0],h=box[3]-box[1];let k=Math.min(r.w/w,r.h/h);kFit=k;
  if(S.view==='fan'){k=Math.min(k,1.7);kFit=k;if(!all&&kRead>k*1.04){k=kRead;const sd=el.clientWidth<el.clientHeight;moveTo(k,sd?r.x+(R0+4)*k:r.x+r.w/2,sd&&!quarter()?r.y+r.h/2:r.y+r.h-(R0+4)*k,glide);return}moveTo(k,r.x+(r.w-w*k)/2-box[0]*k,r.y+(r.h-h*k)/2-box[1]*k,glide);return}
  k=Math.min(k,1.1);
  if(!all&&k<.7){ /* too big to read whole: open at a readable size on the person it starts from */
    k=narrow()?.82:.86;const c=nodes[0].to;
    if(S.upright)moveTo(k,r.x+r.w/2-(c.x+CW/2)*k,Math.min(r.y+r.h-(c.y+CH)*k,r.y+r.h),glide);
    else moveTo(k,r.x+6-c.x*k,h*k<r.h?r.y+(r.h-h*k)/2-box[1]*k:r.y+r.h/2-(c.y+CH/2)*k,glide);return}
  moveTo(k,r.x+(S.upright||all?(r.w-w*k)/2:Math.min(40,(r.w-w*k)/2))-box[0]*k,r.y+(r.h-h*k)/2-box[1]*k,glide)}
function zoom(f,cx,cy,glide){const r=room();cx??=r.x+r.w/2;cy??=r.y+r.h/2;const k=Math.max(Math.min(kFit*.7,.5),Math.min(S.view==='fan'?Math.max(6,kFit*12):2.2,V.k*f));moveTo(k,cx-(cx-V.x)*k/V.k,cy-(cy-V.y)*k/V.k,glide)}
const centre=n=>{const c=n.to;if(S.view!=='fan')return [c.x+CW/2,c.y+CH/2];if(!n.d)return [0,0];const a=(c.a0+c.a1)/2*D2R,r=(c.r0+c.r1)/2;return [r*Math.cos(a),r*Math.sin(a)]};
function flyTo(n,force){const r=room(),[wx,wy]=centre(n);let k=V.k;
  if(S.view==='fan'){const c=n.to,arc=(c.a1-c.a0)*D2R*(c.r0+8);if(n.d&&!n.shown)k=Math.max(k,Math.min(24/arc,Math.max(6,kFit*12)),130/(c.r1-c.r0))}else k=Math.max(k,.86);
  const sx=V.x+wx*k,sy=V.y+wy*k,pad=S.view==='fan'?70:120;
  if((!force||S.view==='fan')&&k===V.k&&sx>r.x+pad&&sx<r.x+r.w-pad&&sy>r.y+30&&sy<r.y+r.h-30)return;
  moveTo(k,r.x+r.w/2-wx*k,r.y+r.h/2-wy*k,true)}

/* the chosen person's whole line, lit from the start of the chart */
function light(path){const t=path===undefined?S.sel:path,on=n=>t&&(t===n.path||t.startsWith(n.path+' '));el.classList.toggle('lit',!!t&&!!byPath[t]);
  nodes.forEach(n=>{const o=!!on(n);n.g.classList.toggle('on',o);if(n.w)n.w.classList.toggle('on',o);n.g.classList.toggle('sel',S.sel===n.path)});
  if(S.view==='fan'&&t&&byPath[t])nodes.filter(on).forEach(n=>world.appendChild(n.g))}
function pick(n,quiet){if(n.p.all3)return;S.sel=n.path;cursor=n;light();if(!quiet)hooks.open(n.id);flyTo(n)}

/* start the chart from someone else, and find the way back */
const defaultOpen=(root,depth)=>{const s=new Set(),[,all]=build(root,n=>n.d>=depth-1);all.forEach(n=>{if(n.k.length)s.add(n.path)});return s};
function refocus(trail,o={}){S.trail=trail;S.base=trail[0];S.sel=null;cursor=null;S.open=defaultOpen(trail[trail.length-1],S.treeDepth);if(!o.lazy)draw({glide:true});hooks.change(o.silent)}
function startFrom(id){const cur=S.trail,rel=pathTo(cur[cur.length-1],id);let t=rel?cur.concat(rel.slice(1)):null;if(!t)for(const b of [S.base,'laurence','joan','Twalter','helen','emmett']){t=pathTo(b,id);if(t)break}if(t)refocus(t)}
function reveal(id){ /* find someone, wherever they are */
  let t=pathTo(S.base,id);if(!t)for(const b of ['laurence','joan','Twalter','helen','emmett']){t=pathTo(b,id);if(t)break}if(!t)return false;
  let n;const seek=()=>{draw({snap:true});n=nodes.find(m=>m.id===id&&!m.rep)};
  if(S.view==='fan'){S.base=t[0];for(let back=S.fanDepth;back>=0&&!n;back--){S.trail=t.slice(0,Math.max(0,t.length-1-back)+1);seek()}}
  else{S.trail=[t[0]];S.base=t[0];S.open=defaultOpen(t[0],Math.min(3,S.treeDepth));for(let i=1;i<t.length;i++)S.open.add(t.slice(0,i).join(' '));seek()}
  hooks.change();if(n){S.sel=n.path;cursor=n;light();if(S.view==='fan')requestAnimationFrame(()=>requestAnimationFrame(()=>flyTo(n,true)));else flyTo(n,true)}return true}
function crumb(){const t=S.trail;crumbs.hidden=t.length<2;if(t.length<2)return;
  crumbs.innerHTML=`<button class="bk" data-c="${t.length-2}" aria-label="Back to ${esc(PEOPLE[t[t.length-2]].n)}">←</button>`+t.map((id,i)=>i===t.length-1?`<b>${esc(shortName(PEOPLE[id].n))}</b>`:`<button data-c="${i}">${esc(i||id!=='emmett'?shortName(PEOPLE[id].n):'Everyone')}</button><i>›</i>`).join('');crumbs.scrollLeft=1e6}
function setDepth(n){if(S.view==='fan'){S.fanDepth=n;S.fanAuto=false}else{S.treeDepth=n;S.open=defaultOpen(S.trail[S.trail.length-1],n)}S.sel=null;draw({glide:true});hooks.change()}
const maxDepth=()=>{const r=S.trail[S.trail.length-1];const [,a]=build(r,()=>false);return a.reduce((m,n)=>Math.max(m,n.d),0)};
function toggle(n){const add=!!n.more;if(add)S.open.add(n.path);else[...S.open].forEach(p=>{if(p===n.path||p.startsWith(n.path+' '))S.open.delete(p)});
  draw({fit:false,hold:n.id});
  if(add){const m=byPath[n.path],r=room();if(m&&m.k.length){let dx=0,dy=0;m.k.forEach(c=>{const x=V.x+c.to.x*V.k,y=V.y+c.to.y*V.k;dx=Math.min(dx,r.x+r.w-x-CW*V.k-46);dy=y<r.y?Math.max(dy,r.y-y):y+CH*V.k>r.y+r.h?Math.min(dy,r.y+r.h-y-CH*V.k):dy});if(dx||dy)moveTo(V.k,V.x+(S.upright?0:dx),V.y+dy,true)}}}

/* ---- the small overview ---- */
let mk=1,mx=0,my=0;
function drawMini(){const W=el.clientWidth,H=el.clientHeight,w=box[2]-box[0],h=box[3]-box[1];
  const all=V.x+box[0]*V.k>=-20&&V.y+box[1]*V.k>=-20&&V.x+box[2]*V.k<=W+20&&V.y+box[3]*V.k<=H+20;mini.hidden=all||narrow()||room().w<W-60;if(mini.hidden)return;
  const mw=180,mh=Math.max(54,Math.min(130,mw*h/w)),dpr=devicePixelRatio||1;mk=Math.min((mw-10)/w,(mh-10)/h);mx=(mw-w*mk)/2-box[0]*mk;my=(mh-h*mk)/2-box[1]*mk;
  mini.style.width=mw+'px';mini.style.height=mh+'px';mini.width=mw*dpr;mini.height=mh*dpr;const c=mini.getContext('2d');c.setTransform(dpr*mk,0,0,dpr*mk,dpr*mx,dpr*my);
  nodes.forEach(n=>{c.fillStyle=n.d?colour(n.p)[S.view==='fan'?2:0]:'#1D2B36';if(S.view==='fan')c.fill(new Path2D(n.d?slice(n.to.a0,n.to.a1,n.to.r0,n.to.r1):fanShape(n)));else c.fillRect(n.to.x,n.to.y,CW,CH)});
  c.setTransform(dpr,0,0,dpr,0,0);const a=[mx+(-V.x/V.k)*mk,my+(-V.y/V.k)*mk,W/V.k*mk,H/V.k*mk];c.fillStyle='rgba(29,43,54,.08)';c.fillRect(...a);c.strokeStyle='#1D2B36';c.lineWidth=1.5;c.strokeRect(...a)}

/* ---- hover card ---- */
function showTip(n,x,y,more){const p=n.p,c=ancCount(n.id);tip.innerHTML=more?`<b>${n.more} more ${n.more===1?'ancestor':'ancestors'}</b><span>Click to start the fan from ${esc(shortName(p.n))}</span>`:`<b>${esc(p.n)}</b><span>${esc([p.dates,p.rel].filter(Boolean).join(' · '))}</span>${p.lk?'<span class="tl1">Likely, not proven</span>':''}${n.rep?'<span>Also appears elsewhere in this chart</span>':''}${c?`<span class="mut2">${c} known ${c===1?'ancestor':'ancestors'}${n.d?' · double-click to start from here':''}</span>`:''}`;
  tip.hidden=false;tip.classList.toggle('dock',S.view==='fan');if(S.view==='fan'){tip.style.left=tip.style.top='';return}const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(8,Math.min(el.clientWidth-w-8,x+16))+'px';tip.style.top=(y+20+h>el.clientHeight?y-h-14:y+20)+'px'}

/* ---- keyboard: arrows walk the family ---- */
function key(e){const n=cursor&&byPath[cursor.path]||nodes[0];let to=null;const row=()=>nodes.filter(m=>m.d===n.d&&!m.sib),nb=s=>{const r=row();return r[r.indexOf(n)+s]};
  const up=S.view==='fan'||S.upright,K=e.key,P=up?'ArrowUp':'ArrowRight',C=up?'ArrowDown':'ArrowLeft',B=up?'ArrowLeft':'ArrowUp',F=up?'ArrowRight':'ArrowDown';
  if(K===P){if(n.more&&S.view==='tree'){toggle(n);to=byPath[n.path]?.k[0]}else to=n.k[0]}else if(K===C)to=n.up;else if(K===B)to=nb(-1);else if(K===F)to=nb(1);
  else if(K==='Enter'||K===' '){e.preventDefault();pick(n);return}else if(K==='+'||K==='='){zoom(1.35);return}else if(K==='-'){zoom(.74);return}else if(K==='0'){fit(true,true);return}else return;
  e.preventDefault();if(to){cursor=to;S.sel=to.path;light();flyTo(to);live.textContent=`${to.p.n}${to.p.dates?', '+to.p.dates:''}${to.p.rel?', '+to.p.rel:''}`}}

function mount(root,h){
  hooks=h;el=root;el.innerHTML=`<svg class="cv" tabindex="0" role="application" aria-label="Family chart. Arrow keys move between relatives, Enter opens a person, plus and minus zoom."><g class="world"></g><g class="labels"></g></svg><div class="crumbs" hidden></div><div class="zoomer" role="group" aria-label="Zoom"><button data-zz="i" aria-label="Zoom in">+</button><button data-zz="o" aria-label="Zoom out">−</button><button data-zz="f" aria-label="Show the whole chart">Fit</button></div><canvas class="mini" hidden aria-hidden="true"></canvas><div class="ctip" hidden></div><div class="sr" aria-live="polite"></div>`;
  const q=s=>el.querySelector(s);svg=q('.cv');world=q('.world');labels=q('.labels');tip=q('.ctip');mini=q('.mini');crumbs=q('.crumbs');live=q('.sr');
  const at=e=>{const g=e.target.closest('.nd');return g&&nodes[+g.dataset.i]},pts=new Map();let moved=0,gap=0,down=null,lastTap=0,lastN=null,wait=0;
  svg.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(gliding);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1){moved=0;down=e.target}else moved=99;tip.hidden=true});
  addEventListener('pointermove',e=>{const a=pts.get(e.pointerId);if(!a)return;const b=svg.getBoundingClientRect();
    if(pts.size===1){moved+=Math.hypot(e.clientX-a[0],e.clientY-a[1]);pts.set(e.pointerId,[e.clientX,e.clientY]);if(moved>5){el.classList.add('drag');V.x+=e.clientX-a[0];V.y+=e.clientY-a[1];hold();paint()}}
    else{const o=[...pts.values()],m0=[(o[0][0]+o[1][0])/2,(o[0][1]+o[1][1])/2];pts.set(e.pointerId,[e.clientX,e.clientY]);const [p,r]=[...pts.values()],d=Math.hypot(p[0]-r[0],p[1]-r[1]),m=[(p[0]+r[0])/2,(p[1]+r[1])/2];if(gap){V.x+=m[0]-m0[0];V.y+=m[1]-m0[1];zoom(d/gap,m[0]-b.left,m[1]-b.top)}gap=d}});
  const end=e=>{if(!pts.delete(e.pointerId))return;gap=0;el.classList.remove('drag');if(e.type!=='pointerup'||pts.size||moved>5||!down)return;
    const k=down.closest('.kn'),m=down.closest('[data-m]'),g=down.closest('.nd'),n=g&&nodes[+g.dataset.i];down=null;
    if(k){toggle(nodes[+k.dataset.k]);return}if(m){startFrom(nodes[+m.dataset.m].id);return}
    if(!n){S.sel=null;light();hooks.close();return}
    const now=performance.now();if(lastN===n.id&&now-lastTap<380&&parents(n.id).length&&n.d){lastTap=0;clearTimeout(wait);hooks.close();startFrom(n.id);return}lastTap=now;lastN=n.id;tip.hidden=true;clearTimeout(wait);
    /* light the line at once; hold the panel a moment in case a second tap is coming */
    if(n.p.all3){S.sel=null;light();hooks.close();return}
    S.sel=n.path;light();if(n.d&&parents(n.id).length)wait=setTimeout(()=>{if(S.sel===n.path)pick(n)},280);else pick(n)};
  addEventListener('pointerup',end);addEventListener('pointercancel',end);
  function hold(){const W=el.clientWidth,H=el.clientHeight,m=90;V.x=Math.max(m-box[2]*V.k,Math.min(W-m-box[0]*V.k,V.x));V.y=Math.max(m-box[3]*V.k,Math.min(H-m-box[1]*V.k,V.y))}
  svg.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(gliding);const b=svg.getBoundingClientRect();tip.hidden=true;zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaMode?e.deltaY*30:e.deltaY))*(e.ctrlKey?.009:.0022)),e.clientX-b.left,e.clientY-b.top);hold()},{passive:false});
  svg.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||pts.size)return;const n=at(e),b=svg.getBoundingClientRect();if(!n||e.target.closest('.kn')){tip.hidden=true;light();return}showTip(n,e.clientX-b.left,e.clientY-b.top,!!e.target.closest('[data-m]'));if(el.dataset.hov!==n.path){el.dataset.hov=n.path;light(n.sib?undefined:n.path)}});
  svg.addEventListener('pointerleave',()=>{tip.hidden=true;delete el.dataset.hov;if(!pts.size)light()});
  svg.addEventListener('keydown',key);
  el.addEventListener('click',e=>{const z=e.target.closest('[data-zz]'),c=e.target.closest('[data-c]');if(z){z.dataset.zz==='f'?fit(true,true):zoom(z.dataset.zz==='i'?1.5:.667,undefined,undefined,true)}if(c){hooks.close();refocus(S.trail.slice(0,+c.dataset.c+1))}});
  const jump=e=>{const b=mini.getBoundingClientRect(),x=(e.clientX-b.left-mx)/mk,y=(e.clientY-b.top-my)/mk;V.x=el.clientWidth/2-x*V.k;V.y=el.clientHeight/2-y*V.k;paint()};
  mini.addEventListener('pointerdown',e=>{mini.setPointerCapture(e.pointerId);jump(e)});mini.addEventListener('pointermove',e=>{if(e.buttons)jump(e)});
  S.open=defaultOpen(S.trail[S.trail.length-1],S.treeDepth);
  let size='';new ResizeObserver(()=>{const s=el.clientWidth+'x'+el.clientHeight;if(s===size||!el.clientWidth)return;size=s;draw({snap:true});hooks.change()}).observe(el);
  document.fonts&&document.fonts.ready.then(()=>{for(const k in mcache)delete mcache[k];if(el.clientWidth)draw({snap:true})});
}
return {S,mount,draw,fit,refocus,startFrom,reveal,setDepth,maxDepth,ancCount,pathTo,parents,clear(){S.sel=null;if(el&&nodes.length)light()},setView(v){if(S.view===v)return;S.view=v;S.sel=null;cursor=null;if(v==='tree')S.open=defaultOpen(S.trail[S.trail.length-1],S.treeDepth);if(el.clientWidth)draw({snap:true})},setUpright(b){S.upright=b;S.sel=null;draw({snap:true})},nodes:()=>nodes,V};
})();
