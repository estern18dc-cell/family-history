const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;

/* ---------------------------------------------------------------
   Line tags that belonged to nobody around them.

   Every person carries a "line" -- the family group they are shown
   under, which drives the fan chart's colours, the legend, and the
   grandparent label on each record. Fifteen people had a tag that
   matched neither a parent nor a child: fourteen of them sat at the
   top of a branch with the catch-all Merrick tag, and Anne Waters,
   a London widow in the Virginia Winston branch, was filed under
   Gordon and Cox -- a Georgia line she has nothing to do with, which
   is why the Gordons appeared to reach into Joan Davis's ancestry.

   Each now takes the line of the child it connects through.
----------------------------------------------------------------*/
const fix={
 TanneWaters:'hb',      // mother of Elizabeth Waters
 TagnesAdams:'b',       // mother of James Beard
 TmaryStracy:'b',       // mother of Martha Wood
 TjamesPrudden:'b',     // father of Ann Prudden
 TjanePinkney:'m',      // mother of Ebenezer Dimon
 TjoannaGard:'f',       // mother of Anna Stanton
 TjohnJamesSr:'f',      // father of Dea. John James
 TlydiaTurner:'f',      // mother of Dea. John James
 TpeterBrown:'f',       // father of Martha Brown
 TwmFundran:'t',        // father of Mary Fundran
 TdeborahIsle:'t',      // mother of Mary Fundran
 TadriaenPost:'v',      // father of Margarita Post
 ThendrikDeBoog:'l',    // father of Catalina de Boogh
 TslagboomW:'l',        // mother of Catalina de Boogh
 TjohnGoodale:'b'       // son of Thomas and Em Goodale, both b
};
const kids={};Object.entries(PEOPLE).forEach(([k,p])=>(p.par||[]).forEach(x=>{(kids[x]=kids[x]||[]).push(k)}));
let n=0;
Object.entries(fix).forEach(([k,ln])=>{
 if(!PEOPLE[k])throw new Error('missing '+k);
 const nb=[...(PEOPLE[k].par||[]),...(kids[k]||[])].filter(x=>PEOPLE[x]).map(x=>PEOPLE[x].line);
 if(!nb.includes(ln))throw new Error(k+': '+ln+' matches no neighbour ('+nb.join(',')+')');
 console.log('  '+k.padEnd(16)+PEOPLE[k].n.padEnd(28)+PEOPLE[k].line+' -> '+ln);
 PEOPLE[k].line=ln;n++;
});
console.log('retagged',n);

// re-run the same check: nothing but the one legitimate single-member line should remain
const odd=[];
Object.entries(PEOPLE).forEach(([k,p])=>{
 if(p.line==='o')return;
 const nb=[...(p.par||[]),...(kids[k]||[])].filter(x=>PEOPLE[x]).map(x=>PEOPLE[x].line);
 if(nb.length&&!nb.includes(p.line))odd.push(k+' ('+p.n+', '+p.line+')');
});
console.log('still odd:',odd.length?odd.join('; '):'none but chaja, who is the only Szlengel');

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
console.log('BAD',bad.length);bad.slice(0,12).forEach(b=>console.log('  '+b));
if(bad.length)process.exit(1);

const S=o=>JSON.stringify(o);
let js='const NOTES='+S(NOTES)+';\nconst OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\nconst EV='+S(EV)+';\nconst VOY='+S(VOY)+';\nconst REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\nconst CONF='+S(CONF)+';\nconst NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\nconst ORIG='+S(ORIG)+';\nconst DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);
console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
