const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

/* The printed source, and the catch about it */
const nPierce=note('Frederick Clifton Pierce, <i>Fiske and Fisk Family</i> (Chicago, 1896), and Albert Augustus Fiske, <i>The Fiske Family</i> (1867), both read in full. <b>A caution that matters more than anything in them:</b> the paragraph on Phineas Fiske is word for word the same in both books — Pierce reprinted the 1867 text without saying so. So these are not two sources agreeing; they are one source printed twice, and the agreement proves nothing. Where they differ they do so only by slips: the 1867 book has his estate settled “in 1678” where Pierce has 1673, and the 1673 is right because both agree his will was made in March and proved in June of 1673. The Wenham town lists in the 1867 book put him in the General Court in 1658, where Pierce’s own text says 1653. <a href="https://archive.org/details/fiskefiskfamilyb00pier">Pierce, 1896</a>');
const nWill=note('Quoted from the 1867 text, which Pierce reprints: “Phineas Fiske, a freeman in Wenham, 1642, one of the first settlers, and until his death a leading citizen of that town, was the youngest son of Thomas Fiske, of England, and a grandson of Robert and Sybil (Gold) Fiske, of Laxfield, county of Suffolk. He was a Captain of the militia in Wenham, and constable, in 1644; Representative to the General Court, in 1653; appointed ‘Commissioner to end small causes’ — probably a Justice — in 1654… His first wife, Sarah, and mother of his children, died in 1659; and in 1660 he married Elizabeth Easterick. <b>His will — the first of the Fiskes found on the records — was made in March and proved in June of 1673, in which mention is made of sons James, John and Thomas Fiske</b>,” but of no wife and no daughters. Among the legatees were “nephews Samuel, who was to have his great Bible, and Mark Fiske.” The will is a real record and can be checked at Salem, where the Essex County records are; the descent above him has not been checked against anything.');
const nRobert=note('Pierce on the generation above, and this part is a compiled claim, not a record: Robert Fiske, born at Stadhaugh about 1525, married Mrs Sybil (Gould) Barber, a widow, and “for some time he was of the parish of St. James, South Elmham.” “Sybil, the wife of Robert, was in great danger in the time of the religious persecution, 1553–58, as was her sister Isabella, originally Gould, who was confined in the castle of Norwich, and escaped death only by the power of her brothers, who were men of great influence in the county. <b>Robert fled for religion’s sake in the days of Queen Mary to Geneva</b>, but returned later, and died at St. James.” His will is given as dated 10 April 1590 and proved 28 July 1600, and his sons as William, Jeffrey, Thomas and Eleazer, Eleazer leaving no issue. Two reasons to hold it loosely: none of it is quoted from a document, and the book contradicts itself immediately above, giving Robert’s father Simon a will dated 1505 and a death in 1505, twenty years before Robert was born.');

set('phineasFi','n','Capt. Phineas Fiske');
set('phineasFi','dates','d. 1673');
set('phineasFi','par',['thomasFi']);
set('phineasFi','bio','Of Wenham, which was part of Salem until 1643 and whose records are still kept at Salem. He was a freeman there in 1642 and one of the first settlers, captain of the militia, constable in 1644, representative to the General Court, and in 1654 a commissioner to end small causes, which is to say a justice. His children were all born in England and came over with him. His first wife Sarah, their mother, died in 1659, and in 1660 he married Elizabeth Easterick. His will, made in March 1673 and proved that June, is the earliest Fiske will on the New England records; it names his sons James, John and Thomas, and no wife and no daughters{'+nWill+','+nPierce+'}.');

P('thomasFi',{n:'Thomas Fiske',rel:'',dates:'',line:'b',par:['robertFi'],
 bio:'Named as Phineas’s father in a printed genealogy of 1867 that Pierce reprinted in 1896, and nowhere else that has been checked here. He stayed in England{'+nWill+'}.'});
P('robertFi',{n:'Robert Fiske',rel:'',dates:'c. 1525–1600',line:'b',sp:['sybilGould'],
 bio:'Of Stadhaugh and then of the parish of St James, South Elmham in Suffolk. By the account in the Fiske genealogy he fled to Geneva for religion’s sake under Queen Mary, came back, and died at St James; his will is given as dated 10 April 1590 and proved 28 July 1600. If that is right he was a Marian exile, one of the few hundred English Protestants who got out and sat out the reign abroad. It is a good story and it may well be true, but it comes from a compiled genealogy rather than from a document, and the same book puts his father’s death twenty years before his own birth{'+nRobert+'}.'});
P('sybilGould',{n:'Sybil Gould',rel:'',dates:'',line:'b',sp:['robertFi'],
 bio:'A widow when Robert married her — the book calls her Mrs Sybil (Gould) Barber. The same account says she was in great danger in the persecution of 1553 to 1558, and that her sister Isabella was shut up in the castle at Norwich and escaped death only through the influence of their brothers, who were powerful men in the county{'+nRobert+'}.'});
set('thomasFi','lk',1);

set('johnFiske2','bio',String(PEOPLE.johnFiske2.bio||'').replace(/\s*$/,'')+' The Fiske genealogy calls him “John, the Constable,” to tell him from another of the name, and gives a sixth child, a daughter Waite, in the division of his estate{'+nPierce+'}.');

PROOF.push(['phineasFi','phineasFi','likely','Phineas Fiske’s parents, and why this stops where it does','The line above Phineas rests on a single sentence — that he was “the youngest son of Thomas Fiske, of England, and a grandson of Robert and Sybil (Gold) Fiske, of Laxfield” — printed in 1867 and reprinted word for word by Pierce in 1896. Two books, one source. Nothing has been checked against an English record here, and the book’s own internal dates do not hold together in that stretch. Phineas himself is solid: his 1673 will is a real document at Salem and it names the son this line runs through. So the tree carries Thomas, Robert and Sybil as likely rather than confirmed, and does not carry the medieval descent from Symond Fiske of Stadhaugh at all.',[nWill,nRobert,nPierce]]);

NEXT.push(['Robert Fiske’s will, 1590','Pierce dates it 10 April 1590 and has it proved 28 July 1600 — a ten-year gap that is itself odd. Suffolk wills of that period are at the Suffolk Record Office and in the Prerogative Court of Canterbury series at Kew. The will would settle whether Thomas was his son, and would be the first document anyone has actually looked at in this part of the line.','']);
NEXT.push(['The Stadhaugh descent, deliberately not carried','Pierce’s book is subtitled “the descendants of Symond Fiske, Lord of the Manor of Stadhaugh… from the time of Henry IV,” and runs the line Robert, Simon, Simon, William, Symond. None of it is in this tree, because the book gives Simon a will and a death in 1505 and a son born about 1525. Anyone wanting to add it should start from the Suffolk wills, not from the book.','']);
NEXT.push(['Phineas Fiske’s will at Salem','Made March 1673, proved June 1673, Essex County. The printed genealogy quotes it only in part. The full text would name the legatees properly and might give his wife’s family.','']);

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
