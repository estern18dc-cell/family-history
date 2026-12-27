const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

/* ---------------------------------------------------------------
   ANNE SHAW's father. The tree already said Joshua Shaw of
   Brimfield in prose; this wires it, at the strength the evidence
   actually supports -- which is one published genealogy, with the
   town's own printed vital records searched and found NOT to hold
   either the marriage or a birth for her.
----------------------------------------------------------------*/
const nAtk=note('Walter G. Atkins, <i>The Fenton Family of America and Great Britain</i>, on William Fenton junior: '+
 '\u201cHaving married <b>Anne, daughter of Joshua Shaw, of Brimfield</b>, Mr. Finten removed to that place and took up a farm in that portion of the town known as Wales. '+
 'After this we find his name as Fenton.\u201d The same book gives the date: \u201cWilliam Fenton, Junior, married Anne Shaw, of Brimfield, Massachusetts, November 28th, 1748\u201d, '+
 'and notes that the Shaws and the Fentons had been neighbours before. '+
 '<a href="https://archive.org/details/fentonfamilyofam00atki">archive.org</a>');

const nNeg=note('A negative worth recording so that nobody searches it twice. <i>Vital Records of Brimfield, Massachusetts, to the Year 1850</i> was read through for this family. '+
 'It does <b>not</b> contain the marriage of William Fenton and Anne Shaw of 28 November 1748, and it holds no Anne or Anna Shaw of her generation \u2014 the two of that name in it married in 1791 and 1792, two generations later. '+
 'Its Fenton entries are all of the nineteenth century. Brimfield was not incorporated until 1731, six years after Anne was born, which accounts for the missing birth but not the missing marriage; '+
 'that was probably recorded at Rutland, where the Fentons were settled, or in a church book not gathered into the printed volume. '+
 'The town\u2019s manuscript records are on archive.org as well but are a scan of handwriting, with no usable text. '+
 '<a href="https://archive.org/details/vitalrecordsofbr00newe_0">archive.org</a>');

P('joshuaShaw',{n:'Joshua Shaw',dates:'?',line:'k',lk:1,
 bio:'Of Brimfield in Massachusetts, named as Anne\u2019s father by the Fenton family\u2019s genealogist and not so far found in any record{'+nAtk+'}. '+
 'The Shaws and the Fentons were neighbours before the marriage, which is how the match is explained{'+nAtk+'}. '+
 'Nothing else about him has been established: the printed Brimfield vital records, which would be the obvious place, do not carry this family at all in his generation{'+nNeg+'}.'});

set('TanneShaw','par',['joshuaShaw']);
set('TanneShaw','bio','Born about 1725 and married William Fenton junior on 28 November 1748, after which he left Rutland for Brimfield and took up a farm '+
 'in the part of the town called Wales{'+nAtk+'}. Her gravestone there reads \u201cMrs. Anne, Wife of Mr. William Fenton, died 20 FEB. 1812, \u00c6 87\u201d, which puts her birth in 1724 or 1725{403}. '+
 'Her father is given as Joshua Shaw of Brimfield by the Fenton genealogist{'+nAtk+'}, and that is the only authority for it: the town\u2019s own printed vital records hold neither her birth, '+
 'nor her marriage, nor any Shaw of her generation{'+nNeg+'}. So the link is set down here as likely rather than proved.');

PROOF.push(['TanneShaw','joshuaShaw','likely','Anne Shaw\u2019s father: Joshua Shaw of Brimfield',
 'One source says it and no record has been found to confirm it. Atkins\u2019s Fenton genealogy states that William Fenton junior married \u201cAnne, daughter of Joshua Shaw, of Brimfield\u201d, '+
 'and gives the date as 28 November 1748. Atkins is careful elsewhere \u2014 he marks his own guesses as guesses \u2014 which is some reason to trust him here. '+
 'But the printed <i>Vital Records of Brimfield</i> have been read through and contain neither the marriage nor any Anne Shaw of that generation, and the town\u2019s manuscript books survive only as unreadable handwriting. '+
 'Her age is firm from her gravestone at Wales; her father is not. Likely, not confirmed.',[nAtk,nNeg,'403']]);

NEXT.push(['The Fenton\u2013Shaw marriage of 1748','Not in the printed Brimfield vital records. Rutland, Massachusetts, is the place to look next \u2014 that is where William Fenton\u2019s family had settled, '+
 'in the quarter the town called Dublin \u2014 or the church records of either town. Finding it would also be the first record evidence for Joshua Shaw, who is at present a name in a genealogy and nothing more.','']);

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
const anc=new Set();(function w(i){if(anc.has(i)||!PEOPLE[i])return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'| ancestors',anc.size,'| notes',Object.keys(NOTES).length,'|',(js.length/1024).toFixed(0)+'KB');
