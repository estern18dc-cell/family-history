const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const BV='<i>Vital Records of Brimfield, Massachusetts, to the Year 1850</i> (1931). '+
 '<a href="https://archive.org/details/vitalrecordsofbr00newe_0">archive.org</a>';

/* =================================================================
   1. WHICH WIFE WAS MARCIA'S MOTHER. The tree has carried this as
      an open question -- Dorothy, or Ruth Bound. The town's own
      birth register answers it in six words.
   ================================================================= */
const nBirth=note('Brimfield births, under MOULTON: \u201c<b>Marsha, d. John and Ruth, Apr. 24, 1762.</b>\u201d '+
 'The same column gives the rest of the family \u2014 \u201cJohn Bound, s. John and Ruth, Mar. 29, 1744\u201d, \u201cEbenezer, s. John and Ruth, Jan. 28, 1746-7\u201d, '+
 '\u201cEunice, d. John and Ruth, June 4, 1749\u201d and \u201cMehitable, d. John and Ruth, June ii, 1756\u201d \u2014 every one of them to Ruth and none to any other wife. '+
 'The eldest son was christened <b>John Bound</b> Moulton, carrying his mother\u2019s maiden surname as a forename, which settles the point a second time. '+BV);

const nMarr=note('Brimfield marriages, under BOUND: \u201cRuth and John Moulton, May 20, 1742\u201d, and under MOULTON the same entry the other way about, \u201cJohn and Ruth Bound, May 20, 1742\u201d. '+BV);

const nJohnMoB=note('Brimfield births, under MOULTON: \u201cJohn, s. Robert and Hannah, Feb. i, 1721\u201d \u2014 the town\u2019s own record of John Moulton\u2019s birth, naming the parents this tree already had for him. '+BV);

set('dorothyMo','n','Ruth Bound');
set('dorothyMo','lk',0);
set('dorothyMo','bio','Married John Moulton at Brimfield on 20 May 1742{'+nMarr+'}, and was the mother of all five of his recorded children, Marcia among them{'+nBirth+'}. '+
 'This entry stood for a long time as \u201cDorothy Moulton, or Ruth Bound\u201d, because the printed Moulton genealogy lists John\u2019s children without saying which wife they belonged to, '+
 'and he is said to have married a Dorothy afterwards. The town\u2019s own birth register settles it: every child is entered as \u201cs.\u201d or \u201cd. John and Ruth\u201d, including Marcia in 1762, '+
 'and the eldest son was named John <b>Bound</b> Moulton \u2014 his mother\u2019s maiden surname used as a forename, which is how a family of that time signed a marriage into the record{'+nBirth+'}. '+
 'Nothing has been found of her own parents.');

set('johnMo','lk',0);
set('johnMo','bio','Born at Brimfield on 1 February 1721, son of Robert and Hannah Moulton{'+nJohnMoB+'} \u2014 the third generation of the family to move west, '+
 'his father having come from Salem by way of Windham in Connecticut. He married Ruth Bound at Brimfield on 20 May 1742{'+nMarr+'}, and their five recorded children were '+
 'John Bound (1744), Ebenezer (1746/7), Eunice (1749), Mehitable (1756) and Marcia (1762){'+nBirth+'}. '+
 'He is said to have married a second time, to a Dorothy, but no child of that marriage is in the Brimfield register.');

/* =================================================================
   2. JOHN, NOT JOSEPH. The tree flagged that the Moulton
      genealogy called Marcia's husband Joseph Fenton. Three
      separate Brimfield entries say John.
   ================================================================= */
const nEph=note('Brimfield deaths, under FENTON: \u201cEphraim, s. John, Nov. 4, 1803, in B. [<b>s. John and Marsha</b>, in 22d y., g.r.i.]\u201d \u2014 the bracketed reading is from the gravestone itself. '+
 'Two entries further on: \u201c<b>Martha, w. John, Mar. 30, 180[9], in B. [Marsha, in 47th y., G.R.I.</b> Martha, a. 47, p.R.19.]\u201d, and beside it '+
 '\u201cJohn, Sept. 7, 1826, a. 66. [<b>On stone beside that of Marsha</b>, G.R.I.]\u201d. '+
 'A woman in her forty-seventh year in March 1809 was born in 1762, which is the year of the Moulton birth entry exactly. '+BV);

const nRemar=note('Brimfield marriages, under FENTON: \u201cJohn and Anna Guthrie, wid., Apr. 26, 1810\u201d \u2014 thirteen months after Marcia died, which is the ordinary interval for a widower with a farm. '+
 'And under the same head, after his own death: \u201cAnne [int. Anna], wid., and John Perrin of Providence, R. I., July 2, 1827\u201d. '+BV);

set('marciaMo','dates','1762\u20131809');
set('marciaMo','lk',0);
set('marciaMo','bio','Born at Brimfield on 24 April 1762, daughter of John Moulton and Ruth Bound{'+nBirth+'}, and married John Fenton about 1780. '+
 'She died on 30 March 1809; the town entered her as \u201cMartha, w. John\u201d, and her gravestone says \u201cMarsha, in 47th y.\u201d, which puts her birth in 1762 and matches the register to the year{'+nEph+'}. '+
 'Her husband was buried beside her in 1826, aged sixty-six{'+nEph+'}, having remarried a widow, Anna Guthrie, in April 1810{'+nRemar+'}.\n\n'+
 'This entry used to carry a doubt: the printed Moulton genealogy has a Marsha of the right age and town who married a Fenton, but calls him <b>Joseph</b>. '+
 'Brimfield\u2019s own records name John three times over \u2014 on her gravestone, on her son Ephraim\u2019s, and on the stone laid beside hers \u2014 so the genealogy is simply wrong in the forename, and the doubt can go.');

PROOF.push(['marciaMo','dorothyMo','ok','Marcia Moulton\u2019s mother: Ruth Bound, not Dorothy',
 'An open question in this tree until the town register was read. The printed Moulton genealogy lists John Moulton\u2019s children without dividing them between his two wives, '+
 'so either Ruth Bound, whom he married in 1742, or the Dorothy he is said to have married later could have been Marcia\u2019s mother. '+
 'The Brimfield birth records settle it: \u201cMarsha, d. John and Ruth, Apr. 24, 1762\u201d, and every one of her four older brothers and sisters is entered the same way, to John and Ruth. '+
 'No child of a Dorothy is in the register at all. The eldest son was named John Bound Moulton, carrying the mother\u2019s maiden surname, which confirms it independently.',[nBirth,nMarr]]);

PROOF.push(['marciaMo','marciaMo','ok','Marcia Moulton\u2019s husband was John Fenton, not Joseph',
 'The printed Moulton genealogy calls him Joseph, and this tree recorded that disagreement rather than hiding it. Brimfield\u2019s records answer it three times. '+
 'Her own death entry reads \u201cMartha, w. John\u201d, with the gravestone reading \u201cMarsha, in 47th y.\u201d \u2014 an age that matches her 1762 birth exactly. '+
 'Her son\u2019s entry reads \u201cEphraim, s. John\u201d, and his stone \u201cs. John and Marsha\u201d. And the man buried next to her, dying in 1826 aged sixty-six, is entered as John, '+
 '\u201con stone beside that of Marsha\u201d. Three independent inscriptions against one genealogist\u2019s forename.',[nEph,nRemar]]);

/* =================================================================
   3. THREE MERRICK ONE-LINERS, filled from the same register.
   ================================================================= */
const nMerr=note('Brimfield marriages, under MERRICK: \u201cBenja[min] and Marcy Hoar, Nov. 9, 1748.* [Mercy, c.r.]\u201d \u2014 the asterisk means the intention was not recorded. '+
 'Brimfield deaths, same head: \u201cMercy (Mirick), w. Benjamin, June \u2014, 1771, in B.\u201d and \u201cBenjamin (Mirick), Aug. 18, 1775, in B.\u201d '+
 'Their daughter is in the births as \u201cMary, d. Benj[amin] and Marcy, Apr. 18, 1761\u201d. '+BV);

const nBenj2=note('Brimfield deaths, under MERRICK: \u201cBenjamin (Merick), Oct. 25, 1811, <b>in 59th year</b>, [on stone beside that of Levina] g.r.i. [Merrick, a. 59, p.R.19.]\u201d \u2014 '+
 'which puts his birth in 1752 or 1753. Lower in the same column: \u201c, wid. Benj[amin], June 6, 1837, a. 77. [<b>Levina</b>, June 5, G.R.I.]\u201d, so he had a second wife after Mary Mann, '+
 'who outlived him by twenty-six years. The Brimfield register holds no entry for Mary Mann at all \u2014 its only Mann is a stillborn child of 1824 \u2014 so she was married and buried elsewhere. '+BV);

const nReuel=note('Brimfield deaths, under MERRICK: \u201cReuel, May 25, 1832, a. 52. [\u201cFather,\u201d May 24, g.r.i.]\u201d, which gives a birth about 1780. '+
 'Two of his sons are in the same column: \u201cEli M., farmer, b. B., s. Ruel and Marcia, brain fever. Mar. 9, 1848, a. 31\u201d and \u201cHenry F., farmer, b. B., s. Ruel and Marcia, June 7, 1849, a. 30\u201d, '+
 'and an infant daughter, \u201c, d. Ruel, Dec. 10, 1823. [Caroline, a. 6 m., g.r.i.]\u201d. '+BV);

set('benjM1','bio','Farmer and landowner at Brimfield. He married Mercy, or Marcy, Hoar there on 9 November 1748{'+nMerr+'}. '+
 'She died in June 1771 and he on 18 August 1775, both entered in the town\u2019s book under the Mirick spelling the clerk preferred{'+nMerr+'}.');

set('benjM2','bio','Of Brimfield, born about 1753. His gravestone says he died on 25 October 1811 \u201cin his 59th year\u201d{'+nBenj2+'}. '+
 'Mary Mann was his first wife; a second, Levina, was buried beside him, dying on 6 June 1837 at seventy-seven{'+nBenj2+'}. '+
 'Nothing of the Mann marriage is in the Brimfield register, which has no Mann of that generation at all, so it was made in another town{'+nBenj2+'}.');

set('reuel','bio','Farmer of Brimfield, born about 1780 and dead on 25 May 1832 at fifty-two; his stone says simply \u201cFather\u201d{'+nReuel+'}. '+
 'He and his wife Marcia lost three of their children young enough for the town to record it \u2014 an infant Caroline in 1823, '+
 'and the two grown sons Eli and Henry within fifteen months of each other in 1848 and 1849, Eli of brain fever at thirty-one{'+nReuel+'}.');

NEXT.push(['Mary Mann, first wife of Benjamin Merrick','Not in the Brimfield vital records at all \u2014 the only Mann in the whole volume is a stillborn child of 1824 \u2014 so the marriage was made in another town. '+
 'The neighbouring Hampden and Worcester county towns, Monson, Palmer, Sturbridge and Western, are where to look. Her son Reuel was born about 1780, so the marriage was before that.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
// guards: the two resolved doubts must be gone from the live prose
if(/which of his two wives is unsettled/.test(PEOPLE.dorothyMo.bio))bad.push('GUARD: Moulton wife doubt still present');
if(/but it calls him Joseph/.test(PEOPLE.marciaMo.bio))bad.push('GUARD: Joseph doubt still phrased as open');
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
console.log('people',Object.keys(PEOPLE).length,'| notes',Object.keys(NOTES).length,'|',(js.length/1024).toFixed(0)+'KB');
