const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

const JAC='Donald Lines Jacobus, <i>Families of Ancient New Haven</i>. <a href="https://archive.org/details/familiesofancien00jaco">archive.org</a>';
const ORC='Samuel Orcutt, <i>History of the Towns of New Milford and Bridgewater, Connecticut, 1703\u20131882</i> (Hartford, 1882). <a href="https://archive.org/details/ldpd_11727486_000">archive.org</a>';
const CCB='C. C. Baldwin, <i>The Baldwin Genealogy from 1500 to 1881</i> (Cleveland, 1881). <a href="https://archive.org/details/baldwingenealogy00bald">archive.org</a>';

/* ================= THE CARRINGTON CORRECTION ================= */
const nCarr=note('Jacobus\u2019s Carrington family 1, printed page 381, which gives the whole chain in nine lines: '+
 '\u201cCARRINGTON, fam. 1. <b>Peter, of NH, d 1727; Dr.</b>; m Ann da. William &amp; Sarah (Thomas) Wilmot, wid. Benjamin Lines, b 26 Feb 1669/70 NHV, d after 1727. '+
 '1 <b>John, b 10 July 1692 NHV, d 1757; res. Wd</b>; m Deborah da. Joseph &amp; Abigail (Preston) Thomas, wid. Abraham Hotchkiss\u2026 '+
 'ii <b>Elizabeth, b c. 1729, bp 29 Mar 1730 NHCl, d 20 May 1755 \u00e6. 26 WdT2; m 26 Jan 1749 WdC \u2014 Stephen Hine.</b>\u201d '+
 '(NH = New Haven, Wd = Woodbridge, V = vital records, Cl = First Church, T2 = the second series of tombstone transcripts.) '+
 'Jacobus gives Dr. Peter no father, so the line stops with him. '+JAC);

const nHineM=note('The two authorities give the same day and month and years five years apart. Jacobus: \u201cm (1) <b>26 Jan 1749</b> WdC\u2014 Elizabeth da. John &amp; Deborah (Thomas) Carrington, bp 29 Mar 1730 NHCl, d 20 May 1755 \u00e6. 26 WdT2.\u201d '+
 'Orcutt: \u201cStephen, son of Ambrose Hine, m. Elizabeth Carrington, dau. of John, of Amity (afterwards Woodbridge), <b>Jan. 26, 1744</b>. He lived in Woodbridge, Conn., and died there Sept. 11, 1791, \u00e6. 70. His wife Elizabeth died May 20, 1755, aged 25.\u201d '+
 'Jacobus must be right: a woman baptized on 29 March 1730 was thirteen in January 1744, and both books\u2019 reading of her gravestone (\u00e6. 26, or 25) puts her birth in 1728\u201330 and so her marriage at about nineteen. '+JAC+' and '+ORC);

P('peterC',{n:'Dr. Peter Carrington',dates:'d. 1727',line:'b',lk:0,
 bio:'A physician of New Haven, and as far back as this family can be carried: Jacobus opens his Carrington family with him and gives him no father{'+nCarr+'}. '+
 'He married Ann Wilmot, daughter of William and Sarah (Thomas) Wilmot and widow of Benjamin Lines, who was born on 26 February 1669/70 and outlived him{'+nCarr+'}.'});

P('annWil',{n:'Ann Wilmot',dates:'1670\u2013after 1727',line:'b',lk:0,sp:['peterC'],
 bio:'Born at New Haven on 26 February 1669/70, daughter of William and Sarah (Thomas) Wilmot. She married first Benjamin Lines and second Dr. Peter Carrington, and was still living after his death in 1727{'+nCarr+'}.'});

P('johnC2',{n:'John Carrington',dates:'1692\u20131757',line:'b',lk:0,par:['peterC','annWil'],
 bio:'Born at New Haven on 10 July 1692, the doctor\u2019s eldest son, and settled at Woodbridge \u2014 the parish then called Amity \u2014 where he died in 1757{'+nCarr+'}. '+
 'He married Deborah Thomas, daughter of Joseph and Abigail (Preston) Thomas and widow of Abraham Hotchkiss, and had at least six children baptized at the New Haven First Church, of whom Elizabeth was the second{'+nCarr+'}.'});

P('deborahTh',{n:'Deborah Thomas',dates:'bapt. 1711\u20131790',line:'b',lk:0,sp:['johnC2'],
 bio:'Daughter of Joseph and Abigail (Preston) Thomas, and the widow of Abraham Hotchkiss when she married John Carrington{'+nCarr+'}. '+
 'She outlived her husband by thirty-three years and died on 5 January 1790; the record of it gives her age to the day as ninety-six years, six months and twenty-eight days, which Jacobus prints and marks <i>sic</i> because it does not square with her baptism{'+nCarr+'}.'});

/* rewire Elizabeth off the witchcraft line */
set('elizC','par',['johnC2','deborahTh']);
set('elizC','dates','bapt. 1730\u20131755');
set('elizC','lk',0);
set('elizC','bio','Baptized at the New Haven First Church on 29 March 1730 \u2014 she and her elder sister Katharine were baptized together that day, so she was born about 1729 \u2014 and married Stephen Hine at Woodbridge on 26 January 1749{'+nCarr+'}. '+
 'She died on 20 May 1755, six years into the marriage, and her gravestone at Woodbridge gives her age as twenty-six{'+nCarr+'}. '+
 'She had four children, the youngest the Stephen Hine who cleared Candlewood Mountain{'+nHineM+'}.\n\n'+
 'Two things said of her here before were wrong, and both are worth setting down plainly. The marriage was in <b>1749</b>, not 1744: Orcutt prints the earlier year, but a girl baptized in March 1730 would have been thirteen in January 1744, '+
 'and the age on her own gravestone puts the wedding at about nineteen{'+nHineM+'}. '+
 'And her father was <b>not</b> John Carrington the Wethersfield carpenter hanged for witchcraft \u2014 see the note on that under the proof below.');

/* the hanged carpenter is not related: remove him and his event */
const evBefore=EV.length;
const idx=EV.findIndex(e=>/John and Joan Carrington are hanged/.test(e[2]));
if(idx<0)throw new Error('could not find the hanging event');
const hangEV=EV[idx];
EV.splice(idx,1);
if(EV.length!==evBefore-1)throw new Error('event not removed');

const dead=['johnC'];
const refs=[];
Object.entries(PEOPLE).forEach(([k,p])=>{if(!dead.includes(k))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(dead.includes(q))refs.push('person '+k)})});
EV.forEach(e=>e[4].forEach(q=>{if(dead.includes(q))refs.push('EV '+e[2])}));
Object.entries(REC).forEach(([k,r])=>(r.p||[]).forEach(q=>{if(dead.includes(q))refs.push('REC '+k)}));
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(dead.includes(q))refs.push('PROOF '+x[3])})});
if(refs.length)throw new Error('still referenced: '+refs.join('; '));
delete PEOPLE.johnC;

PROOF.push(['elizC','elizC','no','The witchcraft case that is not ours',
 'This tree used to make Elizabeth Carrington, baptized at New Haven in March 1730, the daughter of John Carrington the Wethersfield carpenter who was hanged for witchcraft with his wife Joan in 1651. '+
 'That is impossible on its face \u2014 he was dead seventy-nine years before she was born \u2014 and the documented father is a different man of the same name. '+
 'Jacobus, working from the New Haven vital records, the First Church register and the Woodbridge gravestones, gives her as the daughter of John Carrington of Woodbridge, born at New Haven on 10 July 1692 and dead in 1757, '+
 'who was himself the son of Dr. Peter Carrington of New Haven. Jacobus begins the family with Dr. Peter and gives him no father, so nothing here reaches back to Wethersfield at all. '+
 'Whether the two Carrington families were connected further back is simply unknown; what was asserted here \u2014 that the hanged man was this woman\u2019s father \u2014 was not. '+
 'The hanging was real, and it was the second and third such execution in New England; it was not in this family, and the entry for it has been taken out.',
 [nCarr]]);

/* ================= THE NEW MILFORD BALDWINS ================= */
const nJerStone=note('Orcutt\u2019s transcript of the Northville burying ground at New Milford, printed page 327: \u201cIn memory of | Mr Jeremiah Baldwin | who departed this life | May 23d 1802 aged | 69 years\u201d, '+
 'followed by the verse \u201cFaith triumphs in the hour of death / With joy the Saint resigns his breath / But those who die in Black despair / Alas the horrors they must bear\u201d. '+
 'The same page carries his widow\u2019s stone: \u201cThis | monument is | erected to the | memory of | Wid Eunice Baldwin | consort of | Jeremiah Baldwin | who died April 3 1825 | aged 88 years\u201d, '+
 'and their son\u2019s: \u201cIn | memory of | David Baldwin | who died July 10 | 1816 | in the 48 year | of his age\u201d. '+ORC);

const nJerOrc=note('Orcutt\u2019s headnote to the fourth Baldwin family of New Milford, printed page 647: \u201cBALDWIN, Jeremiah, son of Jeremiah 1st, b. in Milford about 1735. '+
 'His father, Jeremiah 1st, was son of Daniel, who was son of Daniel, who was son of Nathaniel, one of the first settlers in Milford\u2026 '+
 'This Jeremiah 2d came to New Milford soon after his son Jeremiah 3d settled here in 1793, with his family \u2014 wife Eunice and six children. His will, dated May 21, 1802, was proved in New Milford, June 21, 1802.\u201d '+
 'C. C. Baldwin adds the one thing that matters about the evidence: \u201cHis grandchildren identify this Jeremiah, and say he m. a Miss Baldwin.\u201d '+ORC+'; '+CCB);

set('jeremBa5','dates','c. 1733\u20131802');
set('jeremBa5','bio','Of Milford, and came to New Milford in the 1790s, following his son Jeremiah who had settled there in 1793; he brought his wife Eunice and six children{'+nJerOrc+'}. '+
 'His will was dated 21 May 1802 and proved at New Milford on 21 June \u2014 and his gravestone in the Northville burying ground says he died on <b>23 May</b>, two days after signing it{'+nJerStone+'}. '+
 'It was a deathbed will.\n\n'+
 'Orcutt says he was born \u201cabout 1735\u201d, but Orcutt\u2019s own transcript of the stone gives his age at death as sixty-nine, which puts his birth between May 1732 and May 1733{'+nJerStone+','+nJerOrc+'}. '+
 'The earlier year also fits his father better, who was in Milford in 1732 and dead by 1734. '+
 'That he was the son of the elder Jeremiah is asserted by two genealogies and documented by neither; C. C. Baldwin rests it openly on family memory, writing that \u201chis grandchildren identify this Jeremiah\u201d{'+nJerOrc+'}.');

set('euniceBa','dates','c. 1737\u20131825');
set('euniceBa','bio','Her gravestone at Northville calls her \u201cWid Eunice Baldwin, consort of Jeremiah Baldwin\u201d and says she died on 3 April 1825 aged eighty-eight, so she was born about 1736 or 1737 and outlived her husband by twenty-three years{'+nJerStone+'}.\n\n'+
 'The one thing everyone repeats about her \u2014 that she was a Baldwin before she married one \u2014 rests on a single sentence of family testimony: C. C. Baldwin says the grandchildren \u201csay he m. a Miss Baldwin\u201d{'+nJerOrc+'}. '+
 'Orcutt never says it at all. No Eunice Baldwin of the right age in or near Milford has been found in either the 1881 genealogy or its 1889 supplement who could be she, so her parents are not established and no source even offers a guess.');

const nJer4=note('C. C. Baldwin, printed page 418, the whole entry: \u201c46. JEREMIAH, Daniel, Daniel, bapt. at Milford, Sept. 3, 1706; was in Milford, 1732, and d. there a few years afterward, '+
 'as his widow Hannah was, in January, 1734, guardian to his children, and Aug. 1, 1737, his estate was administrated upon. His children were bapt. June 24, 1741, as children of widow Hannah.\u201d '+
 'Two deeds on the neighbouring pages fix him. His brother Caleb, p. 418: \u201cApril 15, 1732, in consideration of one hundred and fifty pounds, in current bills of public credit, he conveys land, in Milford, to his brother Jeremiah.\u201d '+
 'His brother John, p. 417: \u201cJuly 5, 1739, he conveys land partly held with the heirs of his brother Jeremiah.\u201d '+CCB);

set('jeremBa4','bio','Baptized at Milford on 3 September 1706, and dead before he was thirty{'+nJer4+'}. '+
 'What is known of him is a land purchase and a probate. On 15 April 1732 his brother Caleb conveyed him land in Milford for a hundred and fifty pounds in current bills of public credit; '+
 'by January 1734 his widow Hannah was guardian to his children, and on 1 August 1737 his estate was administered{'+nJer4+'}. '+
 'A deed of 5 July 1739, in which another brother conveys land \u201cpartly held with the heirs of my brother Jeremiah\u201d, says the same thing from outside the family record{'+nJer4+'}.\n\n'+
 'His children were not baptized until 24 June 1741, four years after the administration, and the register enters them as the children of widow Hannah{'+nJer4+'}. '+
 'That he was Sergeant Daniel\u2019s son is on firm ground: the sergeant\u2019s will of 1719 names a son Jeremiah, and the 1739 deed calls him a brother of John.');

set('hannahBa','bio','Wife of the elder Jeremiah Baldwin, and a widow with small children by January 1734, when she was made their guardian; the estate was administered on 1 August 1737, '+
 'and on 24 June 1741 the children were baptized at Milford as the children of widow Hannah{'+nJer4+'}.\n\n'+
 'Her surname is not recorded anywhere that has been read \u2014 not in the Baldwin genealogy of 1881, not in its 1889 supplement, not in the manuscript notes to it, not in Hinman, not in Savage. '+
 'Abbott\u2019s <i>Families of Early Milford</i>, the obvious place to look, is locked for lending and cannot be opened here. '+
 'The document that would settle it is the New Haven district probate file \u2014 the guardianship of January 1733/4 and the administration of 1 August 1737 \u2014 and it is not in print.');

/* David Baldwin's death year, settled by his own stone */
set('davidBa','bio',String(PEOPLE.davidBa.bio||'').trim()+'\n\nHis gravestone at Northville reads \u201cwho died July 10 | 1816 | in the 48 year of his age\u201d, which settles a disagreement between the two books: '+
 'Orcutt gives his death as 10 July 1816 and the Baldwin genealogy as 10 July 1810. The stone agrees with Orcutt, and \u201cin the 48 year\u201d fits a birth in September 1768 exactly{'+nJerStone+'}.');

NEXT.push(['The New Haven probate of Jeremiah Baldwin, 1737','The guardianship granted to widow Hannah Baldwin in January 1733/4 and the administration of her husband\u2019s estate on 1 August 1737 are both in the New Haven probate district. '+
 'The file would give Hannah\u2019s surname, which no printed genealogy has, and would name the children four years before their baptism. Not in print; it would need the Connecticut State Library, which is blocked here.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(has('johnC'))bad.push('GUARD: hanged carpenter still present');
if((PEOPLE.elizC.par||[])[0]!=='johnC2')bad.push('GUARD: Elizabeth not rewired');
if(/Married Stephen in 1744\./.test(PEOPLE.elizC.bio))bad.push('GUARD: old 1744 one-liner still present');
if(JSON.stringify(EV).includes('Carrington are hanged'))bad.push('GUARD: hanging event still present');
['jeremBa5','euniceBa','jeremBa4','hannahBa','elizC'].forEach(k=>{
 if(String(PEOPLE[k].bio||'').replace(/\{[^}]+\}/g,'').trim().length<250)bad.push('GUARD: '+k+' still thin')});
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
console.log('people',Object.keys(PEOPLE).length,'| notes',Object.keys(NOTES).length,'| events',EV.length,'|',(js.length/1024).toFixed(0)+'KB');
