const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};
const add=(k,s)=>set(k,'bio',String(PEOPLE[k].bio||'').trim()+' '+s);

const COOL='John Hall Cooley, <i>Genealogy of Early Settlers in Trenton and Ewing, \u201cOld Hunterdon County,\u201d New Jersey</i> (Trenton, 1883). <a href="https://archive.org/details/genealogyearlys00coolgoog">archive.org</a>';
const HALL='John Hall, <i>History of the Presbyterian Church in Trenton, N.J.</i> (2nd ed., New York, 1912). <a href="https://archive.org/details/cu31924029477324">archive.org</a>';

/* ============ APPHIA DAVIS: her surname is in a probated will ============ */
const nDavisWill=note('The will of her father, abstracted in the <i>Calendar of New Jersey Wills</i>, vol. II (1730\u20131750), printed page 136: '+
 '\u201c1738, May 27. <b>Davis, Thomas, of Newark, Essex Co.; will of.</b> \u2018Being aged and infirm.\u2019 Son, Thomas, unmarried, house bought of Daniel Dod; son, Jonathan, land joining lands of Daniel Dod, Joseph Bruen, John Bruen, and Jonathan Sayer; '+
 'son, Stephen, land bought of Daniel Dod and Mathew Canfield, land joining lands of Nathaniel Ward and the Baldwin\u2019s meadow; son, James, land bounded by lands of Samuel Farrand and Indian purchase lands. '+
 '<b>Son-in-law, John Vanderpool, and daughter, Apphia, his wife, land on Raway River</b>, joining lands of widow Abigail Davis and Griffith Ginkens. Daughters \u2014 Sarah, wife of Thomas Ball, and Mary, wife of John Wilcock. '+
 'Executors \u2014 sons Jonathan and James. Witnesses \u2014 Eliphalet Johnson, Emanuel Cocker, Jonathan Sergeant. Proved Feb. 7, 1738. Lib. C, p. 258.\u201d '+
 'Then: \u201c1738-9, Feb. 13. Inventory (\u00a3280.09.09\u00bd) includes silver tankard and other plate, and 5 negroes, \u00a3120; made by Eliphalet Johnson and Thomas Longworth.\u201d '+
 '(\u201cRaway\u201d is the Rahway river.) <a href="https://archive.org/details/calendarofnewjer02newj">archive.org</a>');

const nAppWidow=note('<i>Calendar of New Jersey Wills</i>, vol. IV (1761\u20131770), printed page 446: \u201c1769, Nov. 5. Vander Pool, John, of Essex Co. Int. '+
 '<b>Adm\u2019x \u2014 Apphia Vander Pool, widow of said John.</b> Lib. K, p. 143.\u201d He died without a will and she took out the administration herself. '+
 'The surname is run together as \u201cVanderpool\u201d in the earlier volume and split as \u201cVander Pool\u201d in this one. <a href="https://archive.org/details/calendarofnewjer03newj">archive.org</a>');

P('thomasDa',{n:'Thomas Davis',dates:'d. 1738',line:'v',lk:0,
 bio:'Of Newark in Essex County, and the man who puts his daughter\u2019s maiden name beyond argument. He made his will on 27 May 1738, opening it \u201cbeing aged and infirm\u201d, and it was proved on 7 February following{'+nDavisWill+'}. '+
 'He left land to four sons \u2014 Thomas, then unmarried, Jonathan, Stephen and James \u2014 and to \u201cson-in-law, John Vanderpool, and daughter, Apphia, his wife\u201d he left land on the Rahway river{'+nDavisWill+'}. '+
 'Two more daughters are named, Sarah the wife of Thomas Ball and Mary the wife of John Wilcock.\n\n'+
 'His inventory, taken on 13 February 1738/9, came to \u00a3280 9s 9\u00bdd. It lists a silver tankard and other plate, and five enslaved people valued together at \u00a3120 \u2014 '+
 'rather more than two-fifths of everything he owned{'+nDavisWill+'}.'});

set('apphia','dates','m. 1732\u2013after 1769');
set('apphia','lk',0);
set('apphia','par',['thomasDa']);
set('apphia','bio','Married Johannes Vanderpool in 1732 and lived at Newark. Her father was Thomas Davis of Newark, and this is not a guess from a family tree: '+
 'his will of 27 May 1738 leaves land on the Rahway river to \u201cson-in-law, John Vanderpool, and daughter, Apphia, his wife\u201d, and it was proved the following February{'+nDavisWill+'}. '+
 'The same document gives her four brothers \u2014 Thomas, Jonathan, Stephen and James \u2014 and two sisters, Sarah Ball and Mary Wilcock{'+nDavisWill+'}.\n\n'+
 'She outlived her husband. He died without a will, and on 5 November 1769 the administration of his estate was granted to \u201cApphia Vander Pool, widow of said John\u201d{'+nAppWidow+'}. '+
 'This entry used to say her maiden name came from family trees. It does not; it comes from her father\u2019s probated will, and the earlier wording has been taken out.');

PROOF.push(['apphia','thomasDa','ok','A daughter named in her father\u2019s will',
 'Apphia\u2019s surname was marked here as resting on compiled online trees. It rests on a probated will. Thomas Davis of Newark made his on 27 May 1738 and it was proved on 7 February 1738/9, Liber C page 258, '+
 'and among the devises is \u201cson-in-law, John Vanderpool, and daughter, Apphia, his wife, land on Raway River\u201d. '+
 'The husband\u2019s identity holds from the other end too: the Vanderpoel lineage calls him Johannes of Newark, and the New Jersey administration of 5 November 1769 calls him John Vander Pool of Essex County, with Apphia his widow as administratrix. '+
 'One probated will and one administration, twenty-one years apart, naming the same couple.',
 [nDavisWill,nAppWidow]]);

/* ============ DANIEL CLARK ============ */
const nClarkWill=note('<i>Calendar of New Jersey Wills</i>, vol. XII (1810\u20131813), printed page 68: \u201c1807, Jan. 1. <b>Clark, Daniel, of Trenton Twsp., Hunterdon Co.; will of.</b> '+
 'Daughter, Abigail McNear, \u00a320. Mary Carle (daughter of my daughter, Nancy), \u00a340. Elizabeth Hutchinson and Charles Barber (children of my daughter, Sarah Barber, dec\u2019d), \u00a320 each. '+
 'Children of my daughter, Nancy Howell, dec\u2019d, namely, Theodosia, Samuel and Ann Howell, \u00a310 each. Grandson, Charles Clark, \u00a35. Son, Samuel, \u00a35. '+
 'Three daughters, Mary Ford, Ruth Chambers and Phebe Hutchinson, and my five grandchildren (children of my daughter, Elizabeth Barber, dec\u2019d), Sarah, Jemima, Abigail, Meriah and Susannah, all remainder of my property '+
 'with understanding that said five grandchildren are to allow my son, Samuel, his just account for what he has given the family since the death of their father, William Barber. '+
 'Executors \u2014 son, Samuel and son-in-law, David Chambers, of Cranberry\u2026 Proved May 8, 1812.\u201d Then: \u201c1811, Dec. 30. Inventory, $1,343.19; made by James Clark and Israel Fish. File 2522 J.\u201d '+
 '<a href="https://archive.org/details/calendarofnewjer00unse_6">archive.org</a>');

const nClarkTr=note('Hall\u2019s history of the Trenton church, printed page 94, in the account of the first board: \u201cCharles Clark came to Trenton from Long Island, and occupied a farm in the township near the country church. '+
 'He is recorded as present at every meeting of the Trustees from 1757 to 1775. On the night of the battle of Trenton, December 26, 1776, he met his death by falling into the fire of his own hearth. '+
 'In 1777 his son, Benjamin, was elected a Trustee in his place. <b>Another son, Daniel, was in the Board with his father from 1766 to 1788.</b>\u201d '+
 'The 1772 pew agreement, printed page 141, names the trustees of that year: \u201cCharles Clark, Alexander Chambers, Abraham Hunt, Joseph Reed, Jr., Samuel Tucker, Obadiah Howell, and Daniel Clark.\u201d '+
 '(Hall\u2019s small capitals defeat the scanner: Clark comes out \u201cCi,ark\u201d and Lott \u201cIvott\u201d, so searching this book for \u201cCharles Clark\u201d finds nothing.) '+HALL);

set('danielCl','dates','d. 1811 or 1812');
set('danielCl','lk',0);
set('danielCl','bio','A trustee of the First Presbyterian Church of Trenton for twenty-two years, from 1766 to 1788, sitting on the board alongside his father Charles until the old man\u2019s death on the night of the Battle of Trenton{'+nClarkTr+'}. '+
 'He is one of the seven named in the pew agreement of 1772{'+nClarkTr+'}.\n\n'+
 'His will, made on 1 January 1807 and proved on 8 May 1812, is the fullest record of him, and it shows how much the local genealogy left out. '+
 'It names three daughters living \u2014 Mary Ford, Ruth Chambers and Phebe Hutchinson \u2014 one more, Abigail McNear, with a legacy of \u00a320, and the children of three daughters already dead: Nancy, Sarah Barber and Nancy Howell{'+nClarkWill+'}. '+
 'Of his two sons only Samuel is alive to be named; the other, Daniel, has become a \u201cgrandson, Charles Clark\u201d with five pounds. '+
 'The bulk went to the three surviving daughters and to the five granddaughters left by Elizabeth Barber, on the understanding that they settle with their uncle Samuel \u201cfor what he has given the family since the death of their father, William Barber\u201d{'+nClarkWill+'}. '+
 'His inventory was taken on 30 December 1811 and came to $1,343.19, so he died about then{'+nClarkWill+'}.\n\n'+
 'No trade is given for him anywhere, and no Revolutionary service: the one Daniel Clark in Stryker\u2019s register of New Jersey soldiers is a militia private of Essex County, and no Daniel Clark of Hunterdon appears at all.');

set('elizLott','bio','The Lotts of Trenton were a Long Island Dutch family, and that much is documented: they are at Flatbush and Newtown before they are in New Jersey, '+
 'the Peter Lott who died at Trenton in 1755 asked in his will \u201cto be buried in Long Island, where my father and mother were buried\u201d, and the stone in the Ewing churchyard reads \u201cPeter Lott, late of Long Island\u201d{'+note('Hall, printed page 43, on the Trenton Lotts: \u201cIn 1755, Peter Lott, of Trenton, had (as appears by his will) a nephew, Peter, son of his brother, Hendrick, and a nephew, Peter Rappleje, and a third nephew, Peter Schanck. He had a brother, Mewrice, or Maurice. He desired \u2018to be buried in Long Island, where my father and mother were buried.\u2019\u201d '+HALL)+'}.\n\n'+
 'Her own place in that family is another matter, and the only genealogist who tried was frank about it. Cooley opens his Lott chapter \u201cMuch obscurity rests on the family of Lott\u2026 Who constituted his family it seems impossible now to determine with certainty\u201d, '+
 'and of her he writes only that she and a Jane \u201cwere <i>probably</i> daughters of his\u201d{'+note('Cooley, printed page 160, the opening of the Lott family: \u201cMuch obscurity rests on the family of Lott, difficult, in the absence of family records, to remove\u2026 '+
 'Who constituted his family it seems impossible now to determine with certainty. We know through the will of his brother Peter\u2026 that he had a son Peter; this is he, probably, who lies in the Ewing Church ground, whose tombstone says Peter Lott, late of Long Island, died April 14th, 1753, aged 30. '+
 '<b>Elizabeth, who married Daniel Clark, about 1760, and Jane, who married Timothy Smith, were probably daughters of his.</b>\u201d '+COOL)+'}. '+
 'The arithmetic makes the guess worse rather than better: the man Cooley proposes as her father died in April 1753 aged thirty, so if she married about 1760 at twenty he would have been about seven when she was born. '+
 'Bergen\u2019s register of the early settlers of Kings County, which would have caught her had she been baptized at Flatbush, does not have her. Her parents are not established.');

/* ============ CHAMBERS ============ */
const nRoseC=note('Cooley, printed page 35: \u201cAlexander (3), son of John (1), was born in Ireland in 1716, and died in Trenton September 16th, 1798\u2026 '+
 'He was one of the first trustees of the First Presbyterian Church of Trenton, <b>which office he held for forty-two years, and treasurer of the board for thirty years</b>\u2026 a liberal supporter of the church, to which he left, by bequest, \u00a330. '+
 'He married Rose Crage, who was born at Belentopen, in the parish of Clownish, within the mile of Monaghan, Ireland, in 1720, and died November 23d, 1780, and is buried in the yard of the First Presbyterian Church, Trenton. '+
 'Their children were: John (4); David (5); James\u2026 Alexander (6); <b>Rose, married Mr. Wright</b>; Margaret, married Mr. Snedeker; Elizabeth, died October 18th, 1770, aged 27; and Mary, died April 13th, 1757, in infancy.\u201d '+COOL);

add('alexCh','He was a trustee of that church for forty-two years and its treasurer for thirty, and left it \u00a330 by his will{'+nRoseC+'}.');

set('roseCh','bio','Born in 1780, the daughter of Col. David Chambers and Ruth Clark, and so a granddaughter on one side of Alexander Chambers and Rose Crage of Monaghan, and on the other of Daniel Clark and Elizabeth Lott{'+nRoseC+','+nClarkWill+'}. '+
 'She was named for the grandmother, who died on 23 November 1780 \u2014 the year the child was born{'+nRoseC+'}. '+
 'She married John Fisher and had two daughters, Emeline, who married George Baldwin of New York, and Susan, who married Beach Vanderpool of Newark{'+note('Cooley, printed page 36, among the children of Col. David Chambers: \u201cRose, born 1780, married John Fisher, and had two daughters: '+
 'Emeline, wife of George Baldwin, of New York, and Susan, wife of Beach Vanderpool, of Newark; they have five children; William, Beach, James, Eugene, and Wynant.\u201d '+COOL)+'}.\n\n'+
 'There are two Rose Chamberses a generation apart and it is easy to take one for the other: her own aunt, Alexander and Rose\u2019s daughter, was also Rose Chambers, and she married John Wright{'+nRoseC+'}. '+
 'Hall\u2019s history of the Trenton church documents the aunt and not her, so searching that book for the name produces the wrong woman.');

add('johnFi','Nothing else has been found of him \u2014 no dates, no residence, no trade, no land, no will. He is in Cooley as a husband and a father and nowhere else; '+
 'the marriage itself is asserted by that genealogy of 1883 and by no document seen here.');

/* ============ CLEAN NEGATIVES ============ */
const nNeg=note('Searched for these people without success: Hall\u2019s <i>History of the Presbyterian Church in Trenton</i>, Cooley\u2019s <i>Early Settlers in Trenton and Ewing</i>, '+
 'Raum\u2019s <i>History of the City of Trenton</i>, Snell\u2019s <i>History of Hunterdon and Somerset Counties</i>, Stryker\u2019s <i>Official Register</i> of New Jersey men in the Revolution, '+
 'the New Jersey Archives volume of marriage records, the newspaper extracts for 1704\u20131783, and sixteen volumes of the <i>Calendar of New Jersey Wills</i>.');

set('maryRy','bio','A widow in her early twenties, and beyond that nothing. She cannot be found at all{'+nNeg+'}. '+
 'Neither Hall\u2019s history of the Trenton church nor Cooley\u2019s genealogy of the Trenton and Ewing families contains the name Ryan even once \u2014 and Cooley set out to cover those families exhaustively. '+
 'There is no Ryan probate in Hunterdon County in any volume of the New Jersey wills; the handful in the state are of Burlington, Morris and Essex. '+
 'Nothing even settles whether Ryan was her own name or her first husband\u2019s. '+
 'The next place to look is the Hunterdon orphans\u2019 court and the Trenton newspapers for 1810, neither of which is readable here; and the name may yet turn out to be Ryall, Ryle or Rion.');

set('sarahEl','bio','Married James Vanderpool on 5 July 1802 and lived to 1833. Everything beyond that is unfound, and there is a plain reason why: '+
 'the printed New Jersey marriage series stops at 1800, two years before this wedding, and there is no comparable searchable index for 1802{'+nNeg+'}.\n\n'+
 'No Ellison family of Trenton, Ewing or Hunterdon County exists in any of the printed sources for the area. Hall has the name not once; '+
 'Cooley, who covers those families exhaustively, has a single Philadelphia Ellison unconnected with these; Raum has none. '+
 'The Ellison probates in the New Jersey wills cluster in Monmouth, Middlesex and Burlington, and not one is of Hunterdon.');

set('samuelEl','bio','Known only as Sarah\u2019s father, and not known even that: no document and no genealogy names the relationship{'+nNeg+'}. '+
 'The two Samuel Ellisons who can be found in the New Jersey records \u2014 a Perth Amboy man who married Sarah Barber in 1750, and a Middlesex man who married Mary Holmes in 1762 \u2014 '+
 'are offered here as neither of them hers, since nothing ties either to a daughter born in 1776.');

set('marySm','bio','Known only as Sarah\u2019s mother, and not documented even in that{'+nNeg+'}. '+
 'Smith is the hardest surname in this kind of search: even if a record for her surfaces, telling her apart from the rest will need a named father or a place, and neither has been found.');

NEXT.push(['Peter Lott\u2019s will of 1755','The will that holds the Trenton Lotts\u2019 Long Island origins \u2014 the nephews, the brother Hendrick, the wish to be buried beside his parents \u2014 is in volume III of the <i>Calendar of New Jersey Wills</i>, covering 1751\u20131760. '+
 'That volume could not be found on archive.org under any identifier; what the search returns for those years is a third scan of volume II. Only Hall\u2019s paraphrase of the will has been read, not the abstract itself.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(/Her maiden name comes from family trees/.test(PEOPLE.apphia.bio))bad.push('GUARD: old Apphia wording still present');
if((PEOPLE.apphia.par||[])[0]!=='thomasDa')bad.push('GUARD: Apphia not wired to her father');
if(!/Belentopen/.test(NOTES[nRoseC]))bad.push('GUARD: townland missing');
['danielCl','elizLott','roseCh','maryRy','sarahEl','apphia','thomasDa'].forEach(k=>{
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
console.log('people',Object.keys(PEOPLE).length,'| notes',Object.keys(NOTES).length,'| leads',NEXT.length,'|',(js.length/1024).toFixed(0)+'KB');
