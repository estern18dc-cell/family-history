const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const nDeath=note('Red Bank <i>Register</i>, Thursday 26 March 1936, front page, read directly from the issue. Headline: “L. S. Thompson Dies Of Heart Trouble In South — Millionaire Sportsman and Big Game Hunter Succumbs in His 71st Year After Long Illness — Funeral Tomorrow at Hyde Park.” The article: “Lewis Steenrod Thompson, Sr., of Brookdale farm, Lincroft, <b>died yesterday morning about 8 o’clock</b> of heart trouble <b>on his plantation at Thomasville, Georgia</b>. He had been in poor health for more than a year…” and “<b>He was born on October 2, 1865</b>, and was in his 71st year. He was <b>the last surviving member of Colonel William Payne Thompson’s immediate family</b>.” This settles a date this tree carried as disputed: the paper of Thursday the 26th says he died “yesterday morning,” so the death was <b>Wednesday 25 March 1936</b>, and <i>A Triangle of Land</i>’s 26 March is the day the news was printed rather than the day he died. It also confirms Thomasville a third time, from a third kind of source. <a href="https://www.digifind-it.com/redbank/data/newspapers/register/reg-1878-1969/1936/1936-03-26.pdf">Red Bank Register, 26 March 1936</a>');

set('TlewisSr','bio',String(PEOPLE.TlewisSr.bio||'').replace(/He died on 26 March 1936, though the Red Bank paper gives the day as the 25th\.?/,'He was born on 2 October 1865 and died at eight in the morning on 25 March 1936, of heart trouble, at the Georgia plantation, after more than a year of poor health; he was buried at Hyde Park, where his wife would be laid beside him thirty-one years later. He was the last of Colonel William Payne Thompson’s immediate family left alive{'+nDeath+'}.'));
if(!/2 October 1865/.test(PEOPLE.TlewisSr.bio))throw new Error('death sentence not replaced');

EV.push([1936.23,'25 March 1936','Lewis Thompson dies at Thomasville','At eight in the morning, of heart trouble, on the Georgia plantation, after more than a year of failing health. He was seventy. The funeral was at Hyde Park two days later.',['TlewisSr'],'',[nDeath]]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)})});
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
console.log('people',Object.keys(PEOPLE).length,'notes',N,'leads',NEXT.length,'|',(js.length/1024).toFixed(0)+'KB');
