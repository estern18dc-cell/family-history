const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

/* ===============================================================
   TWO WELSH QUAKER FAMILIES, each on two independent records.
   Every quotation below was read in the downloaded text, not taken
   on trust.
   =============================================================== */

/* --- 1. LYDIA LEWIS, wife of Joseph Sharpless --------------- */
const nCope=note('Gilbert Cope, <i>Genealogy of the Sharpless Family</i> (1887), p. 120, quoting the minute of Chester Monthly Meeting: '+
 '\u201cAt Chester Monthly Meeting, 1 mo. 27, 1704, Joseph Sharpies proposed his intention to marry Lydia Lewis, <b>daughter to Ralph Lewis of Haverford Monthly Meeting</b>. '+
 'Thomas Minshall and Randall Malin were appointed to make inquiry concerning him.\u201d The same pages print the marriage certificate from the Haverford register, '+
 'witnessed by Ralph, Abraham, Samuel, Evan, William and David Lewis. Cope\u2019s narrative dates the wedding 3 mo. 31, 1704 while the certificate he prints reads the 30th of the 3d month; he does not reconcile the two. '+
 '<a href="https://archive.org/details/genealogysharp00cope">archive.org</a>');

const nSmith=note('George Smith, <i>History of Delaware County, Pennsylvania</i> (1862), p. 478: '+
 '\u201cLewis, Ralph, with his wife Mary and family, emigrated from the parish of Ulan, in Glamorganshire, and came over in company with John Bevan in 1683 or 1684, and settled in Haverford. '+
 'He was a member of the Society of Friends by convincement\u2026 His children who survived him were Mary, who intermarried with James, and Lydia, who intermarried with Joseph Sharpless, both sons of the immigrant John Sharpless, '+
 'Abraham\u2026 Thomas\u2026 Sarah\u2026 and Samuel\u2026 Ralph Lewis died about 1710, and his wife six years earlier.\u201d '+
 'Smith wrote with no sight of Cope\u2019s meeting minutes, so the two are independent of each other. '+
 '<a href="https://archive.org/details/historyofdelaw00smit">archive.org</a>');

const nGlenn=note('Thomas Allen Glenn, <i>Merion in the Welsh Tract</i>, p. 171: \u201cRalph Lewis, with his wife Mary and their children, came with John Bevan from the parish of Eglwysilan. '+
 'This is close to Llantrisant. Their certificate of removal bears the same date\u201d \u2014 the date given just above for Bevan\u2019s own certificate, \u201cTreverigg, Glamorganshire, 10th of 7th mo., 1683\u201d. '+
 'Eglwysilan is also what Smith\u2019s \u201cUlan\u201d is, with the first syllables lost. '+
 '<a href="https://archive.org/details/cu31924010481723">archive.org</a>');

P('ralphLewis',{n:'Ralph Lewis',dates:'d. c. 1710',line:'gq',lk:0,sp:['maryLewis'],
 bio:'Of the parish of Eglwysilan in Glamorganshire, close to Llantrisant, and afterwards of Haverford in the Welsh Tract. '+
 'He came over with John Bevan\u2019s company, his family\u2019s certificate of removal bearing the same date as Bevan\u2019s own \u2014 Treverigg, Glamorganshire, the 10th of the 7th month 1683{'+nGlenn+'}. '+
 'He was a Friend by convincement rather than by birth, which is to say he came to it himself{'+nSmith+'}. He bought a hundred and fifty acres in 1692 out of a tract surveyed to John Bowne, '+
 'and died about 1710, his wife Mary six years before him{'+nSmith+'}. Of his surviving children two daughters married two Sharpless brothers \u2014 Mary to James, Lydia to Joseph \u2014 and the others were Abraham, Thomas, Sarah and Samuel{'+nSmith+'}. '+
 'His brother William followed him from the same parish about 1686{'+nSmith+'}. Nothing has been found of his own parents, and no source consulted names the ship: '+
 'Glenn names vessels for several other Welsh parties and pointedly not for this one, so any ship attached to him elsewhere should be treated as invented.'});

P('maryLewis',{n:'Mary, wife of Ralph Lewis',dates:'d. c. 1704',line:'gq',lk:0,sp:['ralphLewis'],
 bio:'Named in the removal certificate from Eglwysilan and in the Delaware County account of the family, and nowhere given a maiden name{'+nGlenn+','+nSmith+'}. '+
 'She crossed with her husband and children in 1683 and died about 1704, six years before him.'});

set('lydiaLewis','par',['ralphLewis','maryLewis']);
set('lydiaLewis','lk',0);
set('lydiaLewis','bio','Born in Glamorganshire in 1683 \u2014 the year her family crossed \u2014 and brought to Haverford as an infant. '+
 'At Chester Monthly Meeting on the 27th of the 1st month 1704 Joseph Sharpless declared his intention to marry her, and the minute names her plainly as \u201cdaughter to Ralph Lewis of Haverford Monthly Meeting\u201d{'+nCope+'}. '+
 'They married at Haverford meeting house that 3rd month, six of her Lewis kinsmen signing the certificate{'+nCope+'}. Her sister Mary had married his brother James five years earlier, '+
 'so two Sharpless brothers married two Lewis sisters{'+nSmith+'}. She died in 1763, outliving her husband by six years.');

PROOF.push(['lydiaLewis','ralphLewis','ok','Lydia Lewis\u2019s father: Ralph Lewis of Haverford',
 'A Quaker meeting minute names him outright. Chester Monthly Meeting, 1st month 1704, recording Joseph Sharpless\u2019s declaration of intent, calls her \u201cdaughter to Ralph Lewis of Haverford Monthly Meeting\u201d. '+
 'Ralph, with five other Lewis men, then witnessed the marriage certificate at Haverford. Quite separately, and forty years before Cope worked on the meeting books, '+
 'Smith\u2019s county history lists Ralph Lewis\u2019s surviving children and has \u201cLydia, who intermarried with Joseph Sharpless\u201d among them. '+
 'Two sources that cannot have copied one another, one of them the meeting\u2019s own record.',[nCope,nSmith]]);

/* --- 2. LYDIA ROBERTS, wife of Benjamin Mendenhall ---------- */
const nJenkReg=note('Howard M. Jenkins, <i>Historical Collections of Gwynedd</i>, printing the Gwynedd Monthly Meeting marriage register '+
 '(1st ed. 1884, p. 113; 2nd ed. 1897, p. 115, identical in both): \u201cBenj. Mendinhall, son of Benj., of Chester Co., yeoman, and <b>Lidia Robert, dau. of Owen</b>, of Gwynedd, yeoman, at Gwyn. m. h., 3d mo. 9, 1717.\u201d '+
 'The form is worth noting: she is \u201cLidia Robert, dau. of Owen\u201d, so Roberts is already a fixed surname here and not a live patronymic \u2014 under patronymics a daughter of Owen would have been Lydia Owen. '+
 '<a href="https://archive.org/details/historicalcollec00jenk">archive.org</a>');

const nJenkLet=note('The letter of consent, printed by Jenkins (1884 ed., p. 342; 1897 ed., pp. 387\u20138): \u201cConcord, y\u1d49 20 of y\u1d49 6 Mo., 1716. '+
 'Beloved Friends, <b>Owen Roberts and Mary his wife.</b> Our Love is unto you, and to your son and daughter. Now this is to let you understand that our son Benjamin had made us acquainted that '+
 '<b>he has a kindness for your daughter Lydia</b>, and desired our consent thereon\u2026 your Loving friends, Benjamin and Ann Mendenhall.\u201d '+
 'Jenkins\u2019s own note above the letter says \u201csoliciting the latter\u2019s daughter Mary\u201d, which is a slip he caught himself: the errata leaf of the 1884 edition reads '+
 '\u201cPage 342, eighteenth line from top, for Mary read Lydia.\u201d The 1897 reprint carries the slip uncorrected.');

const nJenkErr=note('A printed error worth knowing about, because it will be met elsewhere. In Jenkins\u2019s \u201cEarly Families\u201d chapter the 1884 edition reads '+
 '\u201c<b>Ellis</b> Roberts, tailor, whose daughter Lydia m. Benjamin Mendenhall, lived below Penllyn, having bought in 1714 the lower William John tract\u201d; '+
 'the 1897 edition prints the same sentence word for word except that it now reads \u201c<b>Owen</b> Roberts, tailor\u201d. '+
 'Jenkins corrected the name silently, bringing his narrative into line with the register and the letter, but left the next sentence reading \u201cEllis Roberts had also two brothers, John and William\u201d, which now has no antecedent. '+
 'The 1897 reading is the corrected one and agrees with both records; the 1884 \u201cEllis\u201d is an error in print, not a rival candidate, though derivative trees repeat it. '+
 '<a href="https://archive.org/details/cu31924028862393">archive.org</a>');

P('owenRoberts',{n:'Owen Roberts',dates:'?',line:'gq',lk:0,sp:['maryRoberts'],
 bio:'Of Gwynedd in Pennsylvania, entered in the meeting\u2019s marriage register as a yeoman{'+nJenkReg+'} and described in Jenkins\u2019s account of the township as a tailor '+
 'who lived below Penllyn and bought the lower William John tract in 1714 from John\u2019s daughters Gaynor, Ellen and Catharine{'+nJenkErr+'}. '+
 'Jenkins sets this family expressly apart from the Roberts family of his fourteenth chapter \u2014 \u201cthere were several others living in Gwynedd, named Roberts, but of a different family\u201d. '+
 'That the register\u2019s yeoman, the letter\u2019s correspondent and the tailor below Penllyn are one man is Jenkins\u2019s identification rather than anything a record states, '+
 'and there was at least one other Owen Roberts about Gwynedd in those years, so it is set down here as his and not as proved. '+
 'Of his own origin in Wales, and of his parents, nothing has been found.'});

P('maryRoberts',{n:'Mary, wife of Owen Roberts',dates:'?',line:'gq',lk:0,sp:['owenRoberts'],
 bio:'Addressed by name in the Mendenhalls\u2019 letter of 1716 \u2014 \u201cBeloved Friends, Owen Roberts and Mary his wife\u201d \u2014 and given no maiden name there or anywhere else found{'+nJenkLet+'}.'});

set('lydiaRoberts','par',['owenRoberts','maryRoberts']);
set('lydiaRoberts','lk',0);
set('lydiaRoberts','bio','Born in Wales about 1694. Her marriage is recorded twice over, and the second record is the pleasanter of the two. '+
 'The Gwynedd meeting register enters it flatly \u2014 \u201cBenj. Mendinhall, son of Benj., of Chester Co., yeoman, and Lidia Robert, dau. of Owen, of Gwynedd, yeoman, at Gwyn. m. h., 3d mo. 9, 1717\u201d{'+nJenkReg+'}. '+
 'But the year before, Benjamin\u2019s parents had written to hers: \u201cBeloved Friends, Owen Roberts and Mary his wife\u2026 our son Benjamin had made us acquainted that he has a kindness for your daughter Lydia, '+
 'and desired our consent thereon\u201d{'+nJenkLet+'}. So both her parents are named, in their own generation\u2019s hand, a year before the wedding. '+
 'She was afterwards widowed \u2014 Benjamin died in Perquimans County in North Carolina in 1743, on a ministering journey \u2014 and is said to have married William Hammans and died in 1752 as his wife; '+
 'that second marriage and death have not been verified here, the North Carolina Quaker abstracts being out of reach from this machine.');

PROOF.push(['lydiaRoberts','owenRoberts','ok','Lydia Roberts\u2019s parents: Owen and Mary Roberts of Gwynedd',
 'Two records, one of them private correspondence. The Gwynedd Monthly Meeting marriage register of 1717 calls her \u201cLidia Robert, dau. of Owen, of Gwynedd, yeoman\u201d. '+
 'A letter of the 6th month 1716 from the bridegroom\u2019s parents is addressed \u201cBeloved Friends, Owen Roberts and Mary his wife\u201d and asks consent for \u201cyour daughter Lydia\u201d \u2014 which names her mother too, '+
 'something the register does not. Jenkins\u2019s own gloss above that letter says \u201cdaughter Mary\u201d, but his errata leaf corrects it: \u201cfor Mary read Lydia\u201d. '+
 'One caution, on the father and not on the parentage: the 1884 edition of Jenkins calls the tailor below Penllyn \u201cEllis\u201d Roberts and the 1897 edition silently changes him to \u201cOwen\u201d. '+
 'The later reading agrees with both records, but the earlier is in print and is repeated in trees built from it.',[nJenkReg,nJenkLet,nJenkErr]]);

NEXT.push(['Lydia Roberts in North Carolina','Her second marriage to William Hammans and her death in 1752 are carried here on report alone. '+
 'The Perquimans and Pasquotank Quaker records would settle both, but Hinshaw\u2019s Encyclopedia of American Quaker Genealogy is behind a lending wall on archive.org \u2014 '+
 'its scans return 172-byte authorisation stubs \u2014 so this needs a library copy or a different edition.','']);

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
