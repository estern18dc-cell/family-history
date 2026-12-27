const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const TIFF='<i>The Tiffanys of America: History and Genealogy</i> (1903). <a href="https://archive.org/details/tiffanysofameric00tiff">archive.org</a>';

/* ---------- SEWALL, FROM SEWALL ---------- */
const nSewall=note('Samuel Sewall\u2019s diary for 15 July 1685, read from the <i>Collections of the Massachusetts Historical Society</i> printing of it rather than at second hand: '+
 '\u201c<b>Wednesday, P. M., July 15. Very dark, and great Thunder and Lightening. One Humphry Tiff[an]y and Frances Low, Daughter of Antony Low, are slain with the Lightening and Thunder about a mile or half a mile beyond Billinges Farm, '+
 'the Horse also slain, that they rode on, and another Horse in Company slain, and his Rider who held the Garment on the Maid to steady it at the time of the Stroke, a coat or cloak, stounded, but not killed. Were coming to Boston. '+
 'Antony Low being in Town the sad Bill was put up with [regard] of that Solemn judgment of God; Fast-day Forenoon. July 15, 1685. 2 Persons, 2 Horses.</b>\u201d '+
 '(\u201cStounded\u201d is stunned. The scan prints the surname as \u201cTiffiuy\u201d, so a search for Tiffany in this volume finds nothing.) '+
 '<i>Diary of Samuel Sewall, 1674\u20131729</i>, vol. I. <a href="https://archive.org/details/diaryofsamuelsew01sewaiala">archive.org</a>');

const nTablet=note('The 1903 family history, on the aftermath: \u201cAnother record states that Humphrey Tiffany was killed by lightning between Swansea and Boston, and that for a long time a metal tablet was affixed to a large tree, beneath which he sought shelter during the storm and was killed. '+
 'The word tree was used to rhyme with Tiffany in the inscription on the tablet\u2026 The inscription concluded with the following: '+
 '<b>Squire Humphrey Tiffany / And Mistress Low, / By a stroke of lightning / Into Eternity did go.</b>\u201d '+
 'The tablet is reported, not seen, and the book gives no source for it. '+TIFF);

const nMisquote=note('A caution about that same book. It prints Sewall\u2019s diary entry as evidence, but misquotes him twice: where Sewall wrote \u201cabout a mile or <b>half a mile</b> beyond Billinges Farm\u201d it gives \u201ca mile or <b>a mile and a half</b>\u201d, '+
 'and where Sewall totted up \u201c<b>2 Persons, 2 Horses</b>\u201d it gives \u201c2 persons <b>3</b> horses\u201d \u2014 though Sewall\u2019s own sentence names exactly two horses, the one they rode and \u201canother Horse in Company\u201d. '+
 'Neither error matters to the story; both are a reminder to go to the diary rather than to a book quoting it. '+
 'Its dates need the same care: the scan confuses the digits 2 and 9 throughout, printing days like \u201cMarch 39\u201d and \u201cOctober 98\u201d, so only dates from clean passages are used here.');

set('humphrey','bio',String(PEOPLE.humphrey.bio||'').replace(
 '\u2014 Samuel Sewall noted it in his diary \u2014',
 '\u2014 Samuel Sewall, who was in Boston that day, set down what happened{'+nSewall+'} \u2014')
 +'\n\nSewall\u2019s entry is worth having whole, because it is the only eyewitness account of the day. '+
 'He records \u201cvery dark, and great Thunder and Lightening\u201d, and that Humphrey and Frances Low, a daughter of Antony Low, were \u201cslain with the Lightening and Thunder about a mile or half a mile beyond Billinges Farm\u201d, on the road to Boston. '+
 'The horse they rode was killed under them, and so was another horse in the party; its rider, who at that moment was holding a coat or cloak over the young woman to steady it, was \u201cstounded, but not killed\u201d \u2014 stunned. '+
 'Her father was in town, so \u201cthe sad Bill was put up\u201d in the meeting-house that fast-day morning: \u201c2 Persons, 2 Horses\u201d{'+nSewall+'}. '+
 'A later tradition, reported in the family history of 1903 without a source, says a metal tablet was fixed for years to the tree he had sheltered under, carrying a verse that rhymed on his name: '+
 '\u201cSquire Humphrey Tiffany / And Mistress Low, / By a stroke of lightning / Into Eternity did go\u201d{'+nTablet+'}. '+
 'That book quotes Sewall itself, and misquotes him twice over, which is why the diary is cited here directly{'+nMisquote+'}.');

/* ---------- JAMES, SON OF HUMPHREY ---------- */
const nJames1=note('\u201c2 JAMES (1 Humphrey). Son of Squire Humphrey and Elizabeth Tiffany; m., first, Bethiah \u2014 she d. Attleboro, Mass., February 27, 1711; m., second, Elizabeth \u2014 she survived him and was the executor of his will; March 16, 1734, she was m. to Andrew Grover of Norton, Mass. '+
 'For a short time after his first marriage, James lived in Swansea, Mass.; but, about 1690, he moved into Attleboro, and there secured the farm on which <b>he built the old house that stood until within a few years, in which many generations of Tiffanys were born and died</b>. '+
 '<b>The exact date of James Tiffany\u2019s death is not known; but it was between June 28, 1732, when he made his will, and July 26th of the same year, when it was probated.</b>\u201d '+
 'The house itself is dated elsewhere in the same book, under his son Ebenezer, who \u201cremained on the Attleboro homestead, where he was born and where he died. <b>The homestead was burned to the ground on January 24, 1875.</b>\u201d '+TIFF);

set('james1','dates','d. 1732');
set('james1','bio','Son of the immigrant, and the one who put the family down in one place. He lived at Swansea for a short while after his first marriage and moved into Attleborough about 1690, '+
 'where he took up the farm and built the house \u201cin which many generations of Tiffanys were born and died\u201d \u2014 it stood until the 1890s, and the homestead burned on 24 January 1875{'+nJames1+'}. '+
 'His first wife Bethiah died at Attleborough on 27 February 1711; his second, also Elizabeth, outlived him, was executor of his will, and married Andrew Grover of Norton on 16 March 1734{'+nJames1+'}. '+
 'His own death is not recorded, but it is pinned between two dates: he made his will on 28 June 1732 and it was proved on 26 July, so he died within those four weeks{'+nJames1+'}.');

/* ---------- JAMES AND ELIZABETH ALLEN ---------- */
const nJames2=note('\u201c5. JAMES TIFFANY (2 James, 1 Humphrey). Son of James and Elizabeth Tiffany of Attleboro, Mass.; <b>m., in Attleboro, November 11, 1725, Elizabeth Allen (b. Attleboro, 1704; d. there, August 1, 1796)</b>.\u201d '+
 'Their children, all born at Attleborough, were Bithiah, Elizabeth, James (b. 24 January 1732), Ebenezer (b. 26 June 1734, d. Attleborough 3 October 1817), Gideon (b. 19 September 1737, d. Ancaster, Ontario), Daniel (b. 28 February 1739) and Benjamin (b. 9 April 1741, d. Randolph, Vermont). '+TIFF);

set('james2','dates','m. 1725');
set('james2','bio','Of Attleborough, a son of James Tiffany and his second wife Elizabeth. He married Elizabeth Allen at Attleborough on 11 November 1725 and had seven children there{'+nJames2+'}. '+
 'The family scattered in the next generation about as widely as a Massachusetts family could \u2014 one son died at Attleborough on the homestead, one at Ancaster in Ontario, one at Randolph in Vermont{'+nJames2+'}.');

set('elizA','dates','1704\u20131796');
set('elizA','bio','Born at Attleborough in 1704 and married there to James Tiffany on 11 November 1725{'+nJames2+'}. '+
 'She died at Attleborough on 1 August 1796, in her ninety-third year and some sixty-four years after her husband{'+nJames2+'}. '+
 'Her parents are not named in anything found; the surname Allen is the register\u2019s.');

/* ---------- JAMES AND KEZIAH, THE COUSINS ---------- */
const nJames3=note('\u201c22. JAMES TIFFANY (5 James, 2 James, 1 Humphrey). Son of James Tiffany and Elizabeth Allen; <b>m., in Norton, Mass., November 15, 1753, Keziah Tiffany. They were cousins.</b> '+
 '<b>This family lived at Swansea, Cheshire County, N. H., at the time of the announcement of the revolutionary war. This would be 1775-1776.</b>\u201d '+
 '(There is no Swansea in Cheshire County; the town meant is Swanzey, just south of Keene.) '+
 'Their children, all born at Attleborough: Loaes b. 24 May 1754, Joel b. 7 February 1757, Chloe b. 21 January 1759, \u201cJames, b. November 10, 1760; d. South Brimfield, Mass., March 25, 1823\u201d, and Samuel b. 1 September 1762. '+TIFF);

set('james3','dates','1732\u2013after 1776');
set('james3','bio','Born at Attleborough on 24 January 1732, and married at Norton on 15 November 1753 to Keziah Tiffany, who was his cousin{'+nJames2+','+nJames3+'}. '+
 'Their five children were all born at Attleborough between 1754 and 1762, but by the outbreak of the Revolution the family had moved north into New Hampshire \u2014 the genealogy places them at \u201cSwansea, Cheshire County\u201d, '+
 'by which it means Swanzey, below Keene, \u201cat the time of the announcement of the revolutionary war\u201d{'+nJames3+'}. '+
 'Their son Joel went further still, to the Charlotte River in Schoharie County in New York, and is said to have married a cousin too{'+nJames3+'}.');

set('keziah','bio','A Tiffany by birth as well as by marriage, and her husband\u2019s cousin \u2014 the genealogy says so in as many words, \u201cThey were cousins\u201d, and the marriage was at Norton on 15 November 1753{'+nJames3+'}. '+
 'Which Tiffany was her father is not stated there, and no entry for her has been found among the numbered descendants, so the cousinship cannot be traced to a common grandparent from this book alone. '+
 'Cousin marriage runs right through this family: her son Joel is said to have married his cousin as well{'+nJames3+'}.');

/* ---------- JAMES AND MARY HOWE ---------- */
const nJames4=note('\u201c30. JAMES TIFFANY (22 James, 5 James, 2 James, 1 Humphrey). <b>Married, in Attleboro, Mass., Mary Howe (b. 1750; d. South Brimfield, Mass., March 18, 1823). '+
 'James Tiffany went first into New Hampshire, finally married and settled in South Brimfield, Mass., now called Wales. He was a farmer.</b>\u201d '+
 'His own death is given under his father\u2019s children: \u201cJames, b. November 10, 1760; d. South Brimfield, Mass., March 25, 1823.\u201d '+
 'The list of his own children is in the worst-scanned passage of the book, with the 2s and 9s interchanged, so no dates are taken from it here beyond the places \u2014 the elder children born at Attleborough, the younger at South Brimfield. '+TIFF);

set('james4','bio','Born at Attleborough on 10 November 1760, the fourth child of James Tiffany and his cousin Keziah{'+nJames3+'}. '+
 'He \u201cwent first into New Hampshire\u201d with his parents, who were at Swanzey when the Revolution broke out, and came back to Massachusetts to marry; he settled at South Brimfield, now Wales, and farmed there{'+nJames4+','+nJames3+'}. '+
 'The move shows in his own children: the elder were born at Attleborough and the younger at South Brimfield{'+nJames4+'}.\n\n'+
 'He and his wife died a week apart in March 1823 \u2014 Mary on the eighteenth, James on the twenty-fifth, both at South Brimfield{'+nJames4+'}.');

set('maryHowe','dates','1750\u20131823');
set('maryHowe','bio','Born in 1750 and married to James Tiffany at Attleborough; she died at South Brimfield on 18 March 1823, seven days before her husband{'+nJames4+'}. '+
 'No link to the Howes of Sudbury who come into this tree on another line has been found, and the genealogy gives her no parents \u2014 only the name, the birth year and the two Massachusetts towns{'+nJames4+'}.');

PROOF.push(['humphrey','humphrey','ok','The lightning, from the man who wrote it down',
 'The family story that the immigrant Humphrey Tiffany was killed by lightning is true, and it does not rest on family tradition. '+
 'Samuel Sewall was in Boston on 15 July 1685 and wrote the day up in his diary: \u201cVery dark, and great Thunder and Lightening. One Humphry Tiff[an]y and Frances Low, Daughter of Antony Low, are slain with the Lightening and Thunder '+
 'about a mile or half a mile beyond Billinges Farm, the Horse also slain, that they rode on, and another Horse in Company slain\u2026 Were coming to Boston.\u201d '+
 'A rider in the same party, holding a cloak over the young woman against the rain, was \u201cstounded, but not killed\u201d. The fast-day bill put up in the meeting-house read \u201c2 Persons, 2 Horses\u201d. '+
 'The 1903 family history quotes this same entry but garbles it twice, turning half a mile into a mile and a half and two horses into three, so the diary is cited here instead of the book that quotes it. '+
 'The scan of the diary prints the surname as \u201cTiffiuy\u201d, which is why searching it for Tiffany returns nothing at all.',
 [nSewall,nMisquote]]);

NEXT.push(['Keziah Tiffany\u2019s parents, and how she and James were cousins','The 1903 genealogy says flatly that James and Keziah \u201cwere cousins\u201d but gives her no entry of her own among the numbered descendants, so the common ancestor cannot be found from it. '+
 'The Norton and Attleborough vital records, or a Bristol County probate naming her father, would settle both questions at once.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(!/stounded/.test(PEOPLE.humphrey.bio))bad.push('GUARD: Sewall detail missing from Humphrey');
if(/Samuel Sewall noted it in his diary/.test(PEOPLE.humphrey.bio))bad.push('GUARD: old Sewall phrasing not replaced');
['james1','james2','james3','james4','elizA','keziah','maryHowe'].forEach(k=>{
 if(String(PEOPLE[k].bio||'').replace(/\{[^}]+\}/g,'').trim().length<200)bad.push('GUARD: '+k+' still a one-liner')});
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
