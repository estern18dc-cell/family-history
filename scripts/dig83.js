const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const R=(k,o)=>{if(REC[k])throw new Error('record exists '+k);REC[k]=Object.assign({h:[]},o)};

/* the printed edition reads "Tiffiny" -- correct the note that called it an OCR fault */
const before=Object.entries(NOTES).find(([n,v])=>/Tiffiuy/.test(v));
if(!before)throw new Error('could not find the note to correct');
NOTES[before[0]]=before[1].replace(
 '(\u201cStounded\u201d is stunned. The scan prints the surname as \u201cTiffiuy\u201d, so a search for Tiffany in this volume finds nothing.)',
 '(\u201cStounded\u201d is stunned. The printed edition spells the surname <b>Tiffiny</b>, following Sewall\u2019s own hand, and the scan of it reads \u201cTiffiuy\u201d \u2014 so a search for Tiffany in this volume finds nothing at all.)');

const nRec=note('Samuel Sewall, <i>Diary</i>, vol. I, printed page 88, under 1685, in the <i>Collections of the Massachusetts Historical Society</i>, fifth series, vol. V. '+
 '<a href="https://archive.org/details/diaryofsamuelsew01sewaiala">archive.org</a>');

R('sewall1685',{
 t:'\u201cOne Humphry Tiffiny\u2026 slain with the Lightening and Thunder\u201d',
 d:'15 July 1685',
 y:1685,
 ty:'Printed book',
 k:'The page of Samuel Sewall\u2019s diary recording the death of this family\u2019s immigrant ancestor',
 p:['humphrey'],
 c:[nRec],
 s:'Diary of Samuel Sewall, vol. I, p. 88',
 tx:'\u201cWednesday, P. M., July 15. Very dark, and great Thunder and Lightening.\n\n'+
   'One Humphry Tiffiny and Frances Low, Daughter of Antony Low, are slain with the Lightening and Thunder about a mile or half a mile beyond Billinges Farm, '+
   'the Horse also slain, that they rode on, and another Horse in Company slain, and his Rider who held the Garment on the Maid to steady it at the time of the Stroke, a coat or cloak, stounded, but not killed. '+
   'Were coming to Boston. Antony Low being in Town the sad Bill was put up with [regard] of that Solemn judgment of God; Fast-day Forenoon. July 15, 1685. 2 Persons, 2 Horses.\u201d',
 h:[]
});

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(!/Tiffiny/.test(NOTES[before[0]]))bad.push('GUARD: Tiffiny correction not applied');
if(/scan prints the surname as \u201cTiffiuy\u201d, so a search/.test(NOTES[before[0]]))bad.push('GUARD: old Tiffiuy wording still present');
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
console.log('people',Object.keys(PEOPLE).length,'| records',Object.keys(REC).length,'| notes',Object.keys(NOTES).length,'|',(js.length/1024).toFixed(0)+'KB');
