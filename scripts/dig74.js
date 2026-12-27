const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

/* ===============================================================
   1. ROBERT SALLOWS gets his father. The 1646 will is explicit.
   =============================================================== */
const nWill=note('<i>The Probate Records of Essex County, Massachusetts</i>, vol. I (1635\u20131664), pp. 58\u20139, printing the will from the Salem Quarterly Court Files: '+
 '\u201cThe last will and testam\u1d57 of michall Sallowes of Salem bearing date the 14th day of the nienth month Anno : 1646\u2026 '+
 'Itm for the remainder of my estate my will is it be equallie divided amongst the rest of my Children viz. <b>Thomas Sallowes, Robert Sallowes &amp; John Sallowes &amp; Samuell Sallowes my sonnes</b> '+
 'and to Edward wilsone my Sonne in law, by equall porcons And for the better pformance of this my will &amp; testam\u1d57 I doe apoint for my executor Edward wilson my said sonne in law '+
 '&amp; <b>Robt Sallowes my sonne</b>\u2026\u201d Earlier it gives \u201cmicha Sallowes my youngest sonne\u201d eight pounds towards his education and \u201cMartha Sallowes my daughter\u201d six pounds, '+
 '\u201ctwoo pillow beeres a morter &amp; a Jug pott\u201d. Signed with his mark; proved 31 December 1646. The same will is printed again in <i>Records and Files of the Quarterly Courts of Essex County</i>, vol. I, p. 105. '+
 '<a href="https://archive.org/details/probaterecordsof01dowg">archive.org</a>');

const nDeath=note('<i>Vital Records of Salem, Massachusetts</i>, vol. VI (Deaths), p. 205: \u201cSALLOWS (see also Sallos, Solas, Sollis), <b>Robert, drowned, 8:2m: 1663</b>. ct. r.\u201d '+
 'In the Old Style calendar the second month is April, so 8 April 1663. Standing immediately above it on the page, under the variant spelling, are \u201cGrace, w. Tho[mas]\u201d, '+
 '\u201cHana, d. Tho[mas] and Grace\u201d and \u201c<b>Tho[mas], drowned, 2 m: 1663</b>\u201d \u2014 Thomas Sallows\u2019s wife was Grace, so that is his brother, drowned in the same month. '+
 '<a href="https://archive.org/details/vitalrecordsofsa06sale">archive.org</a>');

const nProb=note('Robert\u2019s own probate, in the same Essex volume at p. 403: \u201cRobt. Sollas, dying intestate, the widow, <b>Freeborn Sollas</b> brought in an inventory of his estate and 30: 4: 1663, '+
 'was appointed administratrix. She was ordered to pay the children had by her late husband, <b>Hanna, Mary, Sara and Robert Sollas</b>, 10li. each at age\u2026\u201d The inventory came to \u00a3143 9s 6d. '+
 'Savage gives these same four children to Robert\u2019s brother Thomas instead, and dates Robert\u2019s death to June; the court record and the death register are against him on both counts, '+
 'so Savage should not be cited for this family\u2019s issue.');

P('michaelSall',{n:'Michael Sallows',dates:'d. 1646',line:'k',lk:0,
 bio:'Of Salem in Massachusetts, where the town granted him land on 6 April 1635 \u2014 his first appearance anywhere, already a man with five children. '+
 'He made his will on the 14th of the ninth month 1646, \u201csicke in bodie but in pfect memorie\u201d, signed it with his mark, and it was proved that 31 December{'+nWill+'}. '+
 'It names five sons \u2014 Thomas, Robert, John and Samuel to share the residue, and Michael the youngest given eight pounds towards his education \u2014 a daughter Martha, left six pounds, '+
 'two pillow-beres, a mortar and a jug pot, and a son-in-law Edward Wilson, whom he made executor along with his son Robert{'+nWill+'}. Both named executors declined to serve. '+
 'No wife is mentioned, and she had presumably died before him; the name Ann sometimes given her is Perley\u2019s own guess, hedged with \u201cprobably\u201d, and is not in any record found. '+
 'Nothing has been found of where in England he came from, or on what ship \u2014 Savage, Perley, Felt\u2019s <i>Annals of Salem</i> and the printed Essex probate and court records all give none.'});

set('TrobertSall','par',['michaelSall']);
set('TrobertSall','lk',0);
set('TrobertSall','bio','Of Salem, drowned on the 8th of the second month 1663 \u2014 8 April \u2014 the death register saying it in one word, \u201cdrowned\u201d{'+nDeath+'}. '+
 'His brother Thomas drowned in the same month, and the two entries stand together on the page{'+nDeath+'}. '+
 'He was a son of Michael Sallows of Salem, whose will of 1646 names him among five sons and makes him one of its two executors \u2014 which also shows he was of age by then{'+nWill+'}. '+
 'He died intestate; his widow Freeborn brought in an inventory of \u00a3143 9s 6d that June and was made administratrix, ordered to pay their four children, Hanna, Mary, Sara and Robert, ten pounds each at age{'+nProb+'}.');

PROOF.push(['TrobertSall','michaelSall','ok','Robert Sallows\u2019s father: Michael Sallows of Salem',
 'The will says it. Michael Sallows of Salem, making his will on 14 November 1646, divides the residue of his estate \u201camongst the rest of my Children viz. Thomas Sallowes, Robert Sallowes '+
 '&amp; John Sallowes &amp; Samuell Sallowes my sonnes\u201d, and appoints \u201cRobt Sallowes my sonne\u201d one of his two executors. '+
 'The one step that is inference rather than record is that this Robert is the Robert who drowned in 1663: no document says so in those words. But he is named an executor in 1646, so he was already grown, '+
 'he appears steadily in the Salem court records afterwards, and only one adult Robert Sallows can be traced in the town. '+
 'Savage and Perley both make the same identification; Perley, following the probate record rather than Savage, has him right.',[nWill,nDeath,nProb]]);

/* ===============================================================
   2. DEA. GEORGE CLARK. The tree had the wrong father, from
      Savage -- whose entry would also have wiped out our own
      descent. Jacobus's 1949 study exists to overturn it.
   =============================================================== */
const nJac=note('Bryant, <i>Deacon George Clark(e) of Milford, Connecticut, and Some of His Descendants</i>, prepared for publication by Donald Lines Jacobus (1949). '+
 'Its opening chapter is written to settle exactly this question. p. 3: \u201cTwo George Clarks were settlers in Milford, Connecticut, in 1639. Both had wives named Sarah, and both died in 1690. '+
 'The opportunity for confusing them and their families is apparent. <b>At the outset it should be said that no relationship between the two men has been discovered.</b> '+
 'The present undertaking is to demonstrate that <b>one of these men was called \u2018Deacon,\u2019 \u2018Senior\u2019 and \u2018carpenter\u2019: and that the other was called \u2018Farmer,\u2019 \u2018Junior,\u2019 \u2018husbandman\u2019 and \u2018yeoman.\u2019</b>\u201d '+
 'The 1643 Milford tax list has them as \u201cGeorge Clark husbandman\u201d and \u201cGeorge Clark Carpenter\u201d. '+
 '<a href="https://archive.org/details/deacongeorgeclar00brya">archive.org</a>');

const nFarmWill=note('The will of George Clark the farmer, 25 April 1690, printed in full from New Haven Probate Records vol. 2, pp. 73\u20134. He leaves the house, barn and all his land to \u201c<b>my Son John Clarke</b>\u201d, '+
 'and divides a legacy among \u201c<b>my Seaven Children namely to my Son John Clark, to my daughter Platt, to my daughter M\u02b3\u02e2 Abigaile Peirson, to my daughter Plum, to my daughter Cill, to my daughter Browne '+
 '&amp; to my daughter Clark</b>\u201d \u2014 one son and six daughters, and no son George. The New Haven County Court confirmed it three years later: \u201cAn Inventory of y\u1d49 estate of '+
 '<b>John Clark of Milford deced intestat y\u1d49 only son heire &amp; Executor of M\u02b3 George Clark</b> of s\u1d48 Milford Deced was Exhibited in Court\u201d, 13 December 1693.');

const nSav=note('Savage, <i>A Genealogical Dictionary of the First Settlers of New England</i>, vol. I, p. 393, which is where this tree\u2019s error came from: '+
 '\u201cGEORGE, Milford, a contempo. of the preced. was call. carpenter for distinct., and this is all I kn. of him. '+
 'GEORGE, Milford, s. of George, the husbandman, was deac. often rep. d. soon after, if not even (as is prob.) bef. his f. <b>leav. no ch.</b>\u201d '+
 'Three things in that are wrong, each on the record: the husbandman\u2019s only son was John; the carpenter was not a third man but the deacon himself; '+
 'and the deacon left four children, not none \u2014 so Savage\u2019s entry, taken at its word, would wipe out this family\u2019s own descent.');

const nLot=note('The Milford home lots of 1646, as Richard Bryan copied them into the land records in 1700 and as Lambert prints the list. Under Deacon George: '+
 '\u201cGeorge Clarke Sen\u02b3 hath four acres and a halfe\u2026 bounded with a highway to the East with <b>George Hubbards on the South</b> with the Comon on the west, and with <b>Andrew Bentons on the North</b>\u201d. '+
 'Lambert\u2019s numbered list runs 64 Andrew Benton, <b>65 George Clark, Senr., 4 2</b> (four acres two roods), 66 George Hubbard \u2014 the bounds matching exactly. '+
 'So lot 65 is the deacon, and lot 43, \u201cGeorge Clark, Junr.\u201d, is the farmer. After the deacon died in June 1690 the farmer became \u201cSenior\u201d in his turn, which is very likely how the two were run together in the first place. '+
 '<a href="https://archive.org/details/histcolnewhaven00lambrich">archive.org</a>');

set('TdeaGeorgeCl','par',[]);
set('TdeaGeorgeCl','dates','d. 1690');
set('TdeaGeorgeCl','bio','Deacon of the church at Milford and often the town\u2019s representative, and the same man the records call \u201cSenior\u201d and \u201ccarpenter\u201d. '+
 'He died on 10 June 1690; his wife Sarah had died the September before{'+nJac+'}. His own will, made in 1678 with a codicil of 1688, styles him '+
 '\u201cone of y\u1d49 Deacons of y\u1d49 Church of Christ at Milford\u2026 Planter\u201d and names his sons Thomas, Samuel and George and his daughter Sarah, who married Jonathan Law{'+nJac+'}. '+
 'The George of that will, baptised on 30 April 1648, is the Ensign George Clark through whom this family descends.\n\n'+
 'This entry used to call him a son of George Clark the husbandman. He was not, and the correction matters, because the two George Clarks of Milford have been confused for three centuries. '+
 'They settled in the same year, both married women named Sarah, and both died in 1690; one was \u201cDeacon\u201d, \u201cSenior\u201d and \u201ccarpenter\u201d, the other \u201cFarmer\u201d, \u201cJunior\u201d, \u201chusbandman\u201d and \u201cyeoman\u201d, '+
 'and the study that sorts them out says plainly that no relationship between them has ever been found{'+nJac+'}. '+
 'The farmer\u2019s own will settles it from the other side: he left his house, barn and land to \u201cmy Son John Clarke\u201d and shared a legacy among seven children, one son and six daughters, with no son George at all; '+
 'and when John died three years later the court called him \u201cthe only son heire &amp; Executor of M\u02b3 George Clark\u201d{'+nFarmWill+'}. '+
 'A man with one son named John cannot be the father of this deacon.\n\n'+
 'The error came from Savage, who has the deacon as \u201cs. of George, the husbandman\u201d and adds that he died \u201cleav. no ch.\u201d{'+nSav+'} \u2014 a sentence which, if it were true, would end this line here, '+
 'since it runs through his son. The only tie anyone has found between the two families is a marriage: the deacon\u2019s son Samuel married the farmer\u2019s daughter Mary in December 1673{'+nJac+'}. '+
 'As for the Hertfordshire parishes attached to these men online, one of them turns out to be real and to belong to the other family: the farmer\u2019s will disposes of '+
 '\u201ca small P\u02b3cell of Coppy hould land in old England lyeing in <b>Mush Mundon in Hertfordshire</b>\u201d \u2014 Much, or Great, Munden \u2014 and names brothers Daniel, John and Edward{'+nFarmWill+'}. '+
 'That is a genuine record-based tie to Great Munden, but to the farmer and not to our deacon, and it shows land and family there rather than a baptism. '+
 'Watton-at-Stone, the parish usually given to the deacon, has nothing behind it at all: the fullest study of the family gives him no English origin whatever, and no wife\u2019s maiden name either.');

PROOF.push(['TdeaGeorgeCl','TdeaGeorgeCl','no','Dea. George Clark was NOT a son of George Clark the husbandman',
 'This tree carried the link for some time, on Savage\u2019s authority. It is wrong. The husbandman\u2019s will of April 1690 leaves everything to \u201cmy Son John Clarke\u201d and divides a legacy among seven children \u2014 '+
 'one son and six daughters \u2014 with no son George; and in December 1693 the New Haven court described John as \u201cthe only son heire &amp; Executor of M\u02b3 George Clark\u201d. '+
 'Jacobus\u2019s study of the two Milford George Clarks states at the outset that no relationship between them has been discovered, and shows that the deacon was the one the records call '+
 '\u201cSenior\u201d and \u201ccarpenter\u201d \u2014 not a separate third man, as Savage supposed, and not the junior husbandman. '+
 'Savage\u2019s entry is doubly unsafe: it also says the deacon died \u201cleav. no ch.\u201d, which would cut this family off from its own ancestor. '+
 'The deacon\u2019s parentage is now simply unknown, which is the honest answer.',[nJac,nFarmWill,nSav,nLot]]);

NEXT.push(['Dea. George Clark\u2019s English origin','Now genuinely open, the Savage descent having been removed. The fullest study of the family gives him no origin at all, '+
 'and Watton-at-Stone, the parish usually attached to him online, has no record behind it. Worth noting that the OTHER Milford George Clark, the farmer, held copyhold land at Great Munden in Hertfordshire '+
 'by his own will and had brothers Daniel, John and Edward \u2014 so Hertfordshire searches will keep turning up that family, not this one.','']);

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
console.log('people',Object.keys(PEOPLE).length,'| ancestors',anc.size,'| notes',Object.keys(NOTES).length,'| leads',NEXT.length,'|',(js.length/1024).toFixed(0)+'KB');
