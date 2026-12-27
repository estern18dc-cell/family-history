const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
['samuelHowe','davidHowe','hepD','ebenezer','eliphalet4','hepM','josephH','hepzibah','maryPe','jonM'].forEach(k=>{if(!PEOPLE[k])throw new Error('missing key '+k)});

const HOWE='<i>Howe Genealogies</i>, revised and enlarged by Gilman Bigelow Howe (Boston, 1929), the descendants of John Howe of Sudbury and Marlborough. <a href="https://archive.org/details/howegenealogiesb01howe">archive.org</a>';
const HUDS='Alfred S. Hudson, <i>The History of Sudbury, Massachusetts</i> (Sudbury, 1889). <a href="https://archive.org/details/historyofsudbury00huds">archive.org</a>';

/* ---------- DAVID HOWE AND THE WAYSIDE INN ---------- */
const nDavid=note('The <i>Howe Genealogies</i> entry in full: \u201cDavid Howe (Samuel, John), born in Sudbury, Mass., 2 Nov. 1674; married 25 Dec. 1700, Hepzibah Death, daughter of John and Mary (Peabody) Death, '+
 'born in Framingham, Mass., 5 June 1680, died in Sudbury 15 April 1769. He died there 3 Aug. 1759. '+
 '<b>His father gave him one hundred and thirty acres of land of the \u201cNew Grant Land\u201d 4 June 1702. Here he built the now famous tavern in Sudbury, first known as the \u201cHowe Tavern,\u201d and afterwards, from its sign-board, as the \u201cRed Horse Tavern.\u201d</b> '+
 'Some accounts have said that it was built over two centuries ago, but other and more accurate accounts state that it was built by the above David, about 1701 or 1702\u2026 '+
 'At any rate it was kept by David Howe and his descendants for about one hundred and sixty years.\u201d '+HOWE);

const nDeed=note('How long it stayed in the family can be measured by the paperwork. The <i>Howe Genealogies</i>, quoting an article in the <i>Ladies\u2019 Home Journal</i> for September 1899: after the death of Squire Lyman Howe, David\u2019s great-grandson, '+
 '\u201cthe property then went by inheritance to a female relative, who sold the property in 1897 to Mr. Edward R. Lemon, <b>when the first deed of the estate in over two hundred years was drawn and passed</b>.\u201d '+
 'And then the genealogist\u2019s own sentence: \u201cThe only previous deed was the Indian deed signed in 1684.\u201d '+
 'Two centuries of the same house passing from father to son without a conveyance being written. '+HOWE);

const nArms=note('A small piece of family forgery, caught and recorded by the family\u2019s own genealogist. '+
 'On the back of a painting of the Howe arms was written that it was \u201ccopied from the original which was brought from England to America in the year 1684 by <b>David How, son of John Howe of Hodinhull</b>,\u201d with a further line \u201ctoo obliterated to be copied\u201d. '+
 'The genealogist\u2019s comment: \u201cWhoever wrote what was written on the back of this painting was in error in stating that David was the son of John. He was the son of Samuel, son of John of Sudbury and Marlborough. '+
 '<b>It may be that the discovery of this error was the reason why the writing was erased.</b>\u201d '+
 'The painting itself is the one Longfellow describes, and it hung in the inn. '+HOWE);

set('davidHowe','bio','Born at Sudbury on 2 November 1674 and died there on 3 August 1759. On 4 June 1702 his father gave him a hundred and thirty acres of the New Grant Land, and on it he built the house that became the Howe Tavern, '+
 'known later from its sign-board as the Red Horse and later still, from Longfellow\u2019s poem, as the Wayside Inn{'+nDavid+'}. '+
 'He married Hepzibah Death on Christmas Day 1700.\n\n'+
 'Hudson calls it \u201cthe fifth tavern on the Boston road through Sudbury, or the last toward Marlboro\u201d, and thought Longfellow had probably visited only twice, and briefly{'+note('Hudson, <i>History of Sudbury</i>, printed page 591: \u201cTHE WAYSIDE INN. The scroll reads by the name of Howe. \u2014 Longfellow. '+
 'The fifth tavern on the Boston road through Sudbury, or the last toward Marlboro, is the old \u2018Howe Tavern,\u2019 or the famous \u2018Wayside Inn\u2019 of Longfellow. '+
 'This well-known hostelry scarcely needs any description by us\u2026 It is supposed that he never visited the spot more than twice, and that then his visits were short.\u201d '+
 'Hudson is also dry about the trade in general, quoting a writer on the old taverns: they \u201cwere licensed for the \u2018public good,\u2019 kept by respectable people, afforded good accommodations for man and beast at moderate rates, '+
 'but the profits came from the sale of liquors at the bar which was open seven days in the week day and night\u201d. '+HUDS)+'}. '+
 'His descendants kept it about a hundred and sixty years \u2014 so long that when it was finally sold in 1897 it needed the first deed drawn on the place in over two hundred years, the only earlier one being the Indian deed of 1684{'+nDeed+'}.\n\n'+
 'A footnote about the family arms belongs here too, because it shows how such things are made. '+
 'The painting that hung in the inn, the one Longfellow describes, carried on its back a claim that the arms were brought from England in 1684 by \u201cDavid How, son of John Howe of Hodinhull\u201d. '+
 'David was not John\u2019s son but Samuel\u2019s, as his own family\u2019s genealogist points out \u2014 adding that the discovery of the error may be why the inscription was afterwards erased{'+nArms+'}.');

/* ---------- SAMUEL HOWE ---------- */
set('samuelHowe','bio','Born at Sudbury on 20 October 1642 and admitted a freeman on 31 May 1671{'+note('<i>Howe Genealogies</i>: \u201c3. Samuel Howe (John), was born in Sudbury, Mass., 20 Oct. 1642, and was admitted freeman 31 May 1671. He lived in Sudbury, and built the bridge in the north east corner of Fra[mingham]\u2026\u201d '+HOWE)+'}. '+
 'He built the bridge in the north-east corner of what became Framingham, bought seventeen hundred acres from the Natick Indians with a partner, served in King Philip\u2019s War, '+
 'and was recommended as the most suitable man in Sudbury to keep an inn \u2014 which is the beginning of the family\u2019s trade, since it was his son David who actually built the tavern on land Samuel gave him in 1702{'+nDavid+'}.\n\n'+
 'One story attaches to this household that should be given as the tradition it is. His father\u2019s children are not all recorded, and the family\u2019s account is that in July 1692 the Indians attacked the house of Peter Joslin at Lancaster while he was at work in a distant field. '+
 'His wife was baking bread and her sister Elizabeth, visiting, \u201cwas singing while she was spinning flax\u201d. Mrs. Joslin met them at the door with an oven shovel and was killed by a thrown tomahawk; three children were murdered and a fourth taken and killed. '+
 'Elizabeth they spared, \u201cit is said\u2026 because she was a beautiful singer and whom they compelled frequently to sing for them\u201d, and carried to Canada, where she stayed about three years before she was redeemed. '+
 'Her intended, Thomas Keyes, had given her up for lost and resolved never to marry, \u201cbut on her return wisely repented of his folly\u201d{'+note('<i>Howe Genealogies</i>, in a note to John Howe\u2019s children: \u201cThere were probably other children of John and Elizabeth whose births are not recorded. '+
 '<b>The family tradition is</b> that the Indians attacked the house of Peter Joslin, July 18, 1692, while he was at work in a distant field\u2026 '+
 'they were met by Mrs. Joslin, who with an oven shovel tried to prevent their entrance, when one of them threw his tomahawk, which struck her in the head killing her instantly. '+
 'The Indians then rushed in and murdered three of the children, taking captive another child, which they afterwards killed, and also Elizabeth, <b>whom it is said they spared because she was a beautiful singer</b> and whom they compelled frequently to sing for them. '+
 'They carried her to Canada, where she remained for about three years, when she was redeemed and returned to her home. '+
 'When she was captured her intended, Thomas Keyes, considering her lost to him forever, resolved never to marry; but <b>on her return wisely repented of his folly</b>. '+
 'It is said that Elizabeth never fully recovered from the fright of her capture. (History of Leominster\u2026)\u201d '+
 'Note the framing: the two women are presented as daughters of John Howe only because \u201cthere were probably other children\u2026 whose births are not recorded\u201d. '+
 'So the kinship is a supposition, the source is a town history at second hand, and the whole thing is labelled tradition in the book that prints it. '+HOWE)+'}. '+
 'Whether the two women were his sisters is itself a supposition \u2014 the genealogy attaches them to John Howe only because some of his children went unrecorded.');

/* ---------- HEPZIBAH DEATH ---------- */
set('hepD','bio','Born at Framingham on 5 June 1680, the daughter of John Death and Mary Peabody, married David Howe at Sudbury on Christmas Day 1700, and died at Sudbury on 15 April 1769 at eighty-eight{'+nDavid+'}. '+
 'So she kept the Wayside Inn with her husband from the year it was built until nine years before her own death, and outlived him by ten.\n\n'+
 'The surname is really Death, not a corruption of anything: it appears so in the Framingham records, in her father\u2019s probate and in her children\u2019s birth entries, '+
 'and later generations who found it uncomfortable spelled it D\u2019Aeth or Deeth without any authority for either.');

/* ---------- EBENEZER HOWE ---------- */
set('ebenezer','dates','c. 1697\u20131753');
set('ebenezer','bio','Born at Sudbury about 1697 and the one who moved the family west: on 18 June 1719, at twenty-two, he bought a sixty-acre home lot at Brookfield from Capt. Henry Dwight{'+note('<i>Howe Genealogies</i>: \u201c16. Ebenezer Howe (Samuel, John), born in Sudbury, Mass., about 1697; married 23 April 1724, Lydia Woolcott, daughter of John and Joanna (Emerson) Woolcott. '+
 '<b>On 18 June 1719, he bought land in Brookfield, of Capt. Henry Dwight, a home lot of sixty acres.</b> '+
 'His wife Lydia died about 1750, and he married second, Mary Deland, daughter of Paul and Phebe (Green) Deland, born in Brookfield, 16 July 1730.\u201d '+HOWE)+'}. '+
 'He married Lydia Woolcott on 23 April 1724, and after her death about 1750 married Mary Deland, who was thirty-three years younger than he was and survived to marry again.\n\n'+
 'He made his will on 30 June 1753 and it was proved four days later, naming sons Samuel, Charles, Joseph and Benjamin, daughters Lucy Henshaw, Lydia, Sarah and Mary, and then sons Nehemiah and Ebenezer{'+note('<i>Howe Genealogies</i>: \u201cHe died 31 June 1753. His will, dated 30 June 1753, and proved 4 July 1753, mentioned sons Samuel, Charles, Joseph, and Benjamin, daughters Lucy Henshaw, Lydia, Sarah and Mary, and sons Nehemiah and Ebenezer. His widow married second, 27 F[eb\u2026]\u201d '+
 'The printed death date, \u201c31 June 1753\u201d, is impossible \u2014 June has thirty days. The will dated the 30th and proved on 4 July puts his death within those four days. '+HOWE)+'}. '+
 'The book gives his death as 31 June 1753, which is a day that does not exist; the will of the 30th and the probate of 4 July put it between those two dates.');

/* ---------- ELIPHALET HOWE AND HEPZIBAH MORSE ---------- */
const nEliph=note('<i>Howe Genealogies</i>: \u201cEliphalet Howe (David, Samuel, John), born in Sudbury, Mass., 3 June 1710; married Hephzibah Morse, daughter of Jonathan and Mary (Stow) Morse, born 16 Aug. 1714. '+
 '<b>They moved to Rutland, Mass., where their children were born, and about 1765 they moved to Princeton.</b> '+
 'She died prior to 1765, and he married second, (int. 9 Nov. 1765), Widow Sarah Nichols. '+
 'He died in Princeton about 1785. The Worcester Co. records show a deed given by Sarah Howe, widow of Eliphalet, to the heirs, dated 7 Feb. 1792.\u201d '+HOWE);

set('eliphalet4','dates','1710\u2013c. 1785');
set('eliphalet4','bio','Born at Sudbury on 3 June 1710, a son of the man who built the Wayside Inn, and the one who left it: he moved out to Rutland, where all his children were born, and about 1765 on to Princeton, where he died about 1785{'+nEliph+'}. '+
 'He married Hepzibah Morse, and after her death married the widow Sarah Nichols, the intention entered on 9 November 1765{'+nEliph+'}.\n\n'+
 'The date of his own death is fixed only at one end. He was alive for the second marriage in 1765 and dead before 7 February 1792, when the Worcester County records show a deed from \u201cSarah Howe, widow of Eliphalet, to the heirs\u201d; '+
 '\u201cabout 1785\u201d is the genealogy\u2019s estimate between those two points, not a record{'+nEliph+'}.');

set('hepM','dates','1714\u2013before 1765');
set('hepM','bio','Born on 16 August 1714, the daughter of Jonathan Morse and Mary Stow, and married Eliphalet Howe; their children were all born at Rutland{'+nEliph+'}. '+
 'Her death is dated only by her husband\u2019s remarriage: the genealogy says she \u201cdied prior to 1765\u201d, and the intention for his second marriage was entered on 9 November of that year. No death record has been found{'+nEliph+'}. '+
 'Her daughter Hepzibah, who married a Howe cousin, carried the name on.');

set('jonM','bio','Named in the Howe genealogy only as the father of Hepzibah Morse, born 16 August 1714, by his wife Mary Stow \u2014 \u201cHephzibah Morse, daughter of Jonathan and Mary (Stow) Morse\u201d{'+nEliph+'}. '+
 'No dates, no residence and no parents of his own are given there, and nothing further about him has been found. '+
 'One caution for anyone who tries: the Marlborough vital records cross-index Stow with How, so a Morse\u2013Stow marriage in that town can appear under either name.');

/* ---------- JOSEPH HOWE AND HEPZIBAH HOWE ---------- */
const nJos=note('<i>Howe Genealogies</i>: \u201c51. Joseph Howe (Ebenezer, Samuel, John), born in Brookfield, Mass., 26 May 1743; '+
 '<b>married in Princeton, Mass., 24 Jan. 1765, Hepzibah Howe, daughter of Eliphalet and Hepzibah (Morse) Howe, born in Rutland, Mass., 22 Aug. 1742.</b> '+
 'They lived in Princeton, where their first child was born, and then moved to Brookfield, where the rest of their children were born.\u201d '+
 'Both were great-grandchildren of Samuel Howe of Sudbury \u2014 Joseph through Ebenezer, Hepzibah through David of the tavern \u2014 so the marriage brought the two halves of one family back together in the third generation. '+HOWE);

set('josephH','dates','b. 1743');
set('josephH','bio','Born at Brookfield on 26 May 1743 and married at Princeton on 24 January 1765 to Hepzibah Howe, who was his second cousin: they were both great-grandchildren of Samuel Howe of Sudbury, '+
 'he through Ebenezer and she through David who built the tavern{'+nJos+'}. '+
 'Their first child was born at Princeton and the rest at Brookfield, so they went back to his father\u2019s town within a year or two of the wedding{'+nJos+'}. '+
 'His father\u2019s will of 1753 had named him among the sons when he was ten.');

set('hepzibah','dates','b. 1742');
set('hepzibah','bio','Born at Rutland on 22 August 1742, the daughter of Eliphalet Howe and Hepzibah Morse, and named for her mother. '+
 'She married Joseph Howe at Princeton on 24 January 1765, five months before her mother\u2019s death is last datable and in the year her parents moved to that town{'+nJos+'}. '+
 'He was her second cousin \u2014 both of them great-grandchildren of Samuel Howe of Sudbury \u2014 which is why she was a Howe by birth as well as by marriage{'+nJos+'}. '+
 'Her own daughter and granddaughter carried the name Hepzibah on through two more generations.');

/* ---------- MARY PEABODY ---------- */
set('maryPe','bio','Married John Death of Framingham and was the mother of Hepzibah, who married David Howe and kept the Wayside Inn for sixty-nine years{'+nDavid+'}. '+
 'Her father was Lt. Francis Peabody, and his will left her five pounds \u2014 which is the document that fixes the relationship, and about all there is of her: '+
 'no birth record, no death record, no will of her own. She was born about 1656.');

NEXT.push(['Eliphalet Howe of Warren, 1767\u20131848','Born at Brookfield and lived at Warren, and the <i>Howe Genealogies</i> run out before the detail does. His own entry, his wife Susanna\u2019s surname and his children need the Warren and Brookfield vital records read page by page rather than searched.','']);
NEXT.push(['Martha Winter Howe\u2019s husband','She died at ninety-two, the oldest person in Warren and the oldest member of its church, and her husband\u2019s first name is still not proved. A Warren church record or her death return would settle it.','']);
NEXT.push(['Jonathan Morse of Rutland','The Howe genealogy names him only as Hepzibah\u2019s father by Mary Stow and gives him nothing else. The Morse genealogy and the Marlborough vital records are both cached here and neither has yielded him \u2014 note that Marlborough cross-indexes STOW with HOW, so the marriage may be filed under either surname.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(/^Built the Howe Tavern in Sudbury about 1702\./.test(PEOPLE.davidHowe.bio))bad.push('GUARD: old David one-liner still present');
if(/^Father of Hepzibah\.$/.test(PEOPLE.jonM.bio))bad.push('GUARD: old Jonathan one-liner still present');
if(!/first deed of the estate in over two hundred years/.test(JSON.stringify(NOTES)))bad.push('GUARD: deed fact missing');
['davidHowe','samuelHowe','hepD','ebenezer','eliphalet4','hepM','jonM','josephH','hepzibah','maryPe'].forEach(k=>{
 if(String(PEOPLE[k].bio||'').replace(/\{[^}]+\}/g,'').trim().length<300)bad.push('GUARD: '+k+' still thin')});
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
