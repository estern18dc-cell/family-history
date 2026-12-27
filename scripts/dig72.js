const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

/* ---------------------------------------------------------------
   JACOBUS KIERSTEDE.

   The tree asserted he was a son of Dr Hans Kierstede and Sara
   Roelofs, and ended with a sentence saying the 1703 licence
   marriage "is in fact there" in the printed Dutch Church register.
   Both printed registers have now been read in full.

   The 1704 baptism is real. The 1703 marriage is NOT in the
   register -- the bio's own earlier, careful negative was right and
   a later edit wrongly overturned it. And the parentage does not
   stand up: a son of a man dead by 1667 would be 36 at this
   marriage, and there were several Jacobus Kierstedes in New York
   at once. The link is left unmade.
----------------------------------------------------------------*/
const nBap=note('Read in the printed baptism register: <i>Baptisms from 1639 to 1730 in the Reformed Dutch Church, New York</i>. '+
 'The entry is set in columns \u2014 parents, child, witnesses \u2014 and reads \u201cJacobus Kierstede, Marretie, Elisabeth Louwerens, Geb: den 2 Ap\u201d. '+
 'The volume\u2019s scan serialises those columns one after another rather than across, so a parent cannot safely be matched to a child '+
 'anywhere in it by searching the text; that is why this man\u2019s own baptism could not be settled here. '+
 '<a href="https://archive.org/details/baptismsfrom163921evan">archive.org</a>');

const nMar=note('Read in the printed marriage register: <i>Records of the Reformed Dutch Church in New Amsterdam and New York: Marriages from 1639</i>. '+
 'The surgeon\u2019s own marriage is entered \u201cMr. Hans Kierstede, Chirurgyn, j. m. Van Maegdenburg, en Sara Roelofs, j. d. Van Amsterdam, beyde wonende tot N. Amsterdam\u201d '+
 '(j. m. and j. d. mean bachelor and spinster). The same volume has Sara remarrying as \u201cSara Roelofs, Wed. Van M\u1d63. Kierstede\u201d to Cornelis Van Borsum, '+
 'their son Hans marrying Jannetje Loockermans on 12 February 1667, and the daughters marrying \u2014 Blandina to Petrus Bayard, Catharina to Johannis Kip, Rachel to Willem Teller the younger, Ariaentje to Dirck Adolfszen. '+
 'Every Kierstede entry in the volume was read: there is no marriage of a Kierstede to a Louwerens, in 1703 or in any other year. '+
 'The only Jacobus Kierstede marriage in it is of 1737, to Elisabeth Saybrant, and there is a Jacobis Kiersted marrying Sarah Norbury about 1717. '+
 '<a href="https://archive.org/details/recordsofreforme01coll">archive.org</a>');

const nAnn=note('Two books on the Anneke Jans estate, read for the family rather than the lawsuit: Nash, <i>Anneke Jans Bogardus; her farm, and how it became the property of Trinity Church</i>, '+
 'and Wikoff, <i>Anneke Jans Bogardus and her New Amsterdam estate</i>. Anneke\u2019s will names among her heirs \u201cSarah Roeloffse, wife of Hans Kierstead\u201d, '+
 'and leaves \u201cRoelof Kiersted, the child of her daughter Sarah, a silver mug\u201d. A deed of July 1667 describes her as \u201cSarah Roeloffse, widow of the late Mr. Hans Kiersted, in his lifetime chirurgeon\u201d. '+
 'Wikoff lists the ten children of the marriage as \u201cJan, Roeloff, Anna, Blandina, Joachim, Lucas, Catherine, Jacob 1st, Jacob 2nd, and Rachel\u201d. '+
 'These books exist because of the Trinity Church land claim, which drew fabricated descents for two centuries, so they are used here only where they quote a will or a deed. '+
 '<a href="https://archive.org/details/annekejansbogard00nash">archive.org</a>');

set('TjacobusK','bio','Of New York. He married Elisabeth Louwerens, and their daughter Marretie was born on 2 April 1704 and baptised at '+
 'the Reformed Dutch Church, the entry naming both parents{'+nBap+'}. Past that the man himself will not come into focus, and this tree has had him wrong twice.\n\n'+
 'He was recorded here as a son of Dr Hans Kierstede, the first surgeon of New Amsterdam, and Sara Roelofs, daughter of Anneke Jans. '+
 'That couple is real and about as well recorded as anyone of their generation: the marriage register enters them as a bachelor from Magdeburg and a spinster from Amsterdam, both living at New Amsterdam{'+nMar+'}; '+
 'Anneke Jans\u2019s will names \u201cSarah Roeloffse, wife of Hans Kierstead\u201d among her children, and a deed of July 1667 calls her the widow of \u201cthe late Mr. Hans Kiersted, in his lifetime chirurgeon\u201d{'+nAnn+'}; '+
 'she married Cornelis Van Borsum in 1670{'+nMar+'}. Their ten children are listed as Jan, Roeloff, Anna, Blandina, Joachim, Lucas, Catherine, Jacob the first, Jacob the second and Rachel{'+nAnn+'} \u2014 '+
 'so a son of the name did exist, twice over, the name being given again after a child died, as Dutch families did.\n\n'+
 'The arithmetic is what spoils it. A son of a man dead by 1667 would be at least thirty-six at this marriage in 1703 and thirty-seven at his first child, which is possible but late; a grandson fits more easily. '+
 'And there was certainly more than one Jacobus Kierstede in New York at the time \u2014 another was fathering children by Anna Hoorns in these same years{'+nBap+'}, '+
 'a Jacobis Kiersted married Sarah Norbury about 1717, and a Jacobus Kierstede married Elisabeth Saybrant in 1737{'+nMar+'}. '+
 'So the parents are left unattached here rather than guessed at. What would settle it is his own baptism, and the register will not give it up: its entries are set in columns, and the scan reads them down instead of across, '+
 'so no search of the text can tie a child to a parent. Page images would answer it.\n\n'+
 'One correction to this tree\u2019s own record. It used to end by saying that the 1703 licence marriage, once reported here as absent from the printed Dutch Church register, \u201cis in fact there\u201d. '+
 'It is not. Every Kierstede entry in that register has now been read and there is no marriage of a Kierstede to a Louwerens in it, in 1703 or any other year{'+nMar+'}. '+
 'The earlier, careful negative was right and the later correction was wrong. That does not break the couple apart \u2014 the 1704 baptism names them together \u2014 but it does mean the marriage rests on the licence series alone, '+
 'a separate record kept by the colonial government, in which a couple marrying outside the Dutch church would appear and in the consistory\u2019s book would not.');

if(/as not found in the printed Dutch Church register, is in fact there/.test(PEOPLE.TjacobusK.bio))throw new Error('false sentence still present');

/* a lead worth keeping */
NEXT.push(['Jacobus Kierstede\u2019s own baptism','The printed New York Dutch Church baptism register almost certainly holds it, but its columns are serialised in the scan, '+
 'so parent and child cannot be matched by searching the text. Rendering the pages for the 1660s and 1670s and reading them would settle whether he was a son of Dr Hans Kierstede '+
 'or, as the dates suggest, a grandson through Hans the younger and Jannetje Loockermans.','']);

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
console.log('notes',Object.keys(NOTES).length,'| leads',NEXT.length,'|',(js.length/1024).toFixed(0)+'KB');
