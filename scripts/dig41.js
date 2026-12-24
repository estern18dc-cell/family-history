const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,REC,PROOF,CONF,NEXT,STORY,ORIG,VOY,OTHER,DEPTH}=D;

/* Note 430 restated to exactly what the profiles say */
NOTES['430']='WikiTree profiles Davis-84907 (Joan (Davis) Sommers) and Davis-84908 (Raymond Davis), last modified 7 April 2021, managed by a member of the family. Both were read in full on 24 December 2026. Davis-84907 reads in its entirety: \u201cJoan was born in 1929. She passed away about 2001,\u201d source \u201cMy mother, my memory,\u201d naming her father as Raymond Davis and her mother as unknown. Davis-84908 reads: \u201cRaymond was born about 1898. He passed away about 1972,\u201d source \u201cTo the best of my knowledge,\u201d with no parents, spouse or places. First-hand family recollection, not a record \u2014 and it does not mention Battle Creek or La Jolla. https://www.wikitree.com/wiki/Davis-84907';
Object.assign(NOTES,{
556:'Family report of unknown origin. Battle Creek and La Jolla were held in this tree for a year on a citation to WikiTree, and a reading of both profiles in full on 24 December 2026 found neither place on either page. The places came from somewhere else \u2014 most plausibly the private MyHeritage tree the DNA line on each profile points to \u2014 and until that source is identified they are unsourced family report.',
557:'Find a Grave, searched 24 December 2026 for Sommers deaths in California about 2001, for Ann and for Joan Sommers born about 1927, and for Joan Davis born about 1927 and dead in 2001 \u2014 133 records across five searches, none of them hers. A negative result, not a gap: she is not on Find a Grave under Davis, Stern or Sommers with anything like the expected dates.',
558:'Searched without result on 24 December 2026: legacy.com for a Joan or Ann Sommers of La Jolla in 2001, and the CAGenWeb San Diego County miscellaneous obituaries for the 1950s to 2001, which contain no occurrence of the string \u201cSommer\u201d at all. The San Diego Union-Tribune\u2019s own archive and the La Jolla Light are not free and were not searched.',
});

/* Joan: the two places demoted to what they are */
PEOPLE.joan.bio=String(PEOPLE.joan.bio)
 .replace('She and Laurence divorced, and she died as Ann Sommers about 2001, the family placing it at La Jolla in California.',
  'She and Laurence divorced, and she died as Ann Sommers about 2001. Two places long attached to her have to be set down carefully, because this tree cited them wrongly for a year: Battle Creek for her birth and La Jolla for her death were both credited here to the family\u2019s WikiTree profiles, and a reading of those profiles in full finds neither place on either page. All they say is that she was born in 1929 and died about 2001, with her father named Raymond. The two places are family report of unknown origin \u2014 most likely from a private tree the profiles link to \u2014 and are kept here on that footing and no other. Nor has either end of her life been found in a record: five searches of Find a Grave under Davis, Stern and Sommers turned up no memorial, and no obituary came back from legacy.com or the San Diego county obituary files, though her own son was a San Diego journalist at the time and a local notice would be expected to name him. A cremation or a private burial would account for both absences.')
 .replace('{531,532,535,536}','{531,532,535,536,430,556,557,558}');

/* the proof rows that rested on it */
const fix=(frag,verdict,title,text,cites)=>{
  const i=PROOF.findIndex(x=>x[3]===frag);
  if(i<0)throw new Error('row not found: '+frag);
  PROOF[i]=[PROOF[i][0],PROOF[i][1],verdict,title,text,cites];
};
fix('Where Joan was born','no','Battle Creek and La Jolla rest on no identified source',
 'This tree carried Joan\u2019s birth at Battle Creek in Michigan and her death at La Jolla in California for a year, both cited to the family\u2019s WikiTree profiles. Those profiles were read in full on 24 December 2026 and neither place appears on either of them. What they actually say is the whole of it: \u201cJoan was born in 1929. She passed away about 2001,\u201d her father named Raymond, her mother unknown. So the citation did not contain the claim, and the error was this tree\u2019s. The places are family report of unknown origin, most plausibly from the private tree the profiles link to, and that is now what they are recorded as. The correction matters beyond tidiness: Battle Creek was the entire reason for searching Michigan at all, and the Michigan search cost a great deal and found a Raymond Davis who was somebody else\u2019s husband.',
 ['430','556','531']);

/* events */
[[2001.5,'c. 2001','Joan dies as Ann Sommers \u2014 and leaves no trace yet found',
 'Five searches of Find a Grave under Davis, Stern and Sommers, covering California deaths about 2001 and births about 1927, returned 133 records and not one of them hers. No obituary came back from legacy.com or from the San Diego county obituary files, which contain no occurrence of \u201cSommer\u201d at all for the whole period. This is a real negative rather than an untried search: she is not on Find a Grave under any of her three surnames with anything like the right dates, and a cremation or a private interment would explain it. The San Diego Union-Tribune\u2019s own archive and the La Jolla Light are paywalled and remain the obvious next place.',
 ['joan'],null,['557','558'],null]].forEach(e=>EV.push(e));

/* leads */
[['Ask the family where Battle Creek and La Jolla came from',
  'Cheaper than any record and it settles the citation problem outright. The WikiTree profiles are kept by her own son, and the two places are not on them; whatever he was working from is the source this tree needs to name. A date of death would also unlock her Social Security application, which names both parents.',''],
 ['The San Diego Union-Tribune archive and the La Jolla Light for 2001',
  'Both paywalled and both unsearched. Her son was a journalist at the Union-Tribune at the time, so a death notice would be expected to name him \u2014 which would also give her exact date of death and very likely her surviving siblings.',''],
 ['A warning for anyone searching Find a Grave',
  'Its location filter is silently ignored unless a verified locationId is supplied: a search for Davis in \u201cBattle Creek, Calhoun County, Michigan\u201d returned 2,241 results from South Carolina, New York and Georgia, and a guessed county id returned a Louisiana burial. Given-name matching is also fuzzy \u2014 a search for Jule returns Jules, Julee, Julene, Juleen and Julelia. Any county search in these notes run without a verified locationId should be treated as unfiltered and run again.','']
].forEach(x=>NEXT.push(x));

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
console.log('BAD',bad.length);bad.slice(0,20).forEach(x=>console.log('  ',x));
if(bad.length)process.exit(1);
const S=o=>JSON.stringify(o);
let js='const NOTES='+S(NOTES)+';\nconst OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\nconst EV='+S(EV)+';\nconst VOY='+S(VOY)+';\nconst REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\nconst CONF='+S(CONF)+';\nconst NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\nconst ORIG='+S(ORIG)+';\nconst DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);
console.log('notes',Object.keys(NOTES).length,'proof',PROOF.length,'events',EV.length,'leads',NEXT.length);
