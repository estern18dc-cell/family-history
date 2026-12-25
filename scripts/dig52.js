const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const P=(k,o)=>{PEOPLE[k]=Object.assign({lk:1},o)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

PL.middletownNJ=['Middletown Township, Monmouth County, New Jersey',40.397,-74.113];

const n1905=note('New Jersey State Census, 1905, Schedule No. 1 — Population. County Monmouth, Township Middletown, Supervisor’s District 2d, Enumeration District 1st, sheet 19, enumerated 28th and 29th June 1905 by Henry C. Taylor. Dwelling 378, family 386: “Thompson, Louis S, W M Apr 1875, 30, M, West Virginia / West Virginia / West Virginia, Civil Engineer”; “Thompson, Geraldine A, W F Mch 1877, 28, M, New York / New York / New York”; “Thompson, William P, W M Apr 1897, 8”; “Thompson, Elizabeth S, W F Sept 1899, 5”; “Thompson, Geraldine L, W F Oct 1901, 3”; “Thompson, Louis S, W M Mch 1904, 1” — then four servants from England, Ireland, Scotland and Ireland. The dwelling is entered as owned, and as a farm. The children’s birth months all agree with the dates otherwise recorded, and the two eldest agree on the year as well; both parents, however, are entered some years younger than they were, he by about ten and she by about five, which is common enough in a state census taken from whoever answered the door. The surname of the head is written Louis, not Lewis.');
const nWV=note('The same 1905 return gives the head’s birthplace, and both his parents’ birthplaces, as West Virginia — independent support for the family’s descent from the Wheeling Thompsons, since the New Jersey household is otherwise documented only in New Jersey and New York.');
const nFSsib=note('FamilySearch’s public tree gives Geraldine and Lewis Thompson four children — William Payne (1897–1948), Elizabeth Steenrod (1900–1985), Geraldine Livingston (1902–1949) and Lewis Steenrod junior (1904–1965) — and the same four, in the same order, are enumerated together in the 1905 New Jersey state census. The marriages recorded for the three elder children come from that tree and from New York City and county marriage indexes attached to it, and are carried here as likely rather than proved.');

P('TwmPayne2',{n:'William Payne Thompson',dates:'1897–1948',line:'w',par:['TlewisSr','Tgeraldine'],rel:'eldest brother of Lewis Steenrod Thompson Jr.',
 bio:'The eldest of the four, born at Tuxedo Park in April 1897 and named for his grandfather the colonel. He was eight, and at home at Middletown in Monmouth County, when the state census came round in June 1905{'+n1905+'}. He married twice, and died in 1948 at Lewisboro in Westchester County, New York, aged fifty-one{'+nFSsib+'}.'});
P('TelizSteen',{n:'Elizabeth Steenrod Thompson',dates:'1900–1985',line:'w',par:['TlewisSr','Tgeraldine'],rel:'sister of Lewis Steenrod Thompson Jr.',
 bio:'Born in Manhattan in September 1900, the only daughter of the four to live a long life. She was five at Middletown in 1905{'+n1905+'}. She married Richard Franklin Babcock in Manhattan in February 1920, at nineteen, and outlived him by eighteen years, dying in 1985{'+nFSsib+'}.'});
P('TgeraldineL',{n:'Geraldine Livingston Thompson',dates:'1902–1949',line:'w',par:['TlewisSr','Tgeraldine'],rel:'sister of Lewis Steenrod Thompson Jr.',
 bio:'Born in Manhattan in October 1902 and named for her mother. She was three at Middletown in 1905{'+n1905+'}. She married Howell Van Gerbig in New York in October 1926 and later John Rowan Boone, and died in New Jersey on 31 July 1949, aged forty-six — the first of the four to go, and eighteen years before her mother{'+nFSsib+'}.'});

set('TlewisJr','bio','The youngest of Geraldine’s four children, born in Manhattan on 15 March 1904 and a year old when the family was enumerated at Middletown in Monmouth County in June 1905{'+n1905+'}. He married Loulie Josephine Thomson in Pennsylvania in 1933 — his second marriage — and died at Albany in Dougherty County, Georgia, in June 1965, where the family kept its Georgia place. He is buried with his parents at Hyde Park, New York.');

set('TlewisSr','bio','Heir to an oil and lead fortune, the son of Col. William Payne Thompson of Wheeling. He married Geraldine Livingston Morgan at Staatsburg-on-the-Hudson on 16 June 1896, four months after his father died, and they raised four children at Brookdale Farm in Middletown Township, Monmouth County, New Jersey — where the state census of 1905 found the six of them with four servants, in a house they owned, on a farm, and where he gave his occupation, in his own county and at forty, as civil engineer{'+n1905+'}. The same return enters him and both his parents as born in West Virginia{'+nWV+'}. He spent much of each year hunting and fishing at Sunny Hill, his plantation in Georgia.');

EV.push([1905.49,'28 Jun 1905','The whole family at Middletown','The New Jersey state census found the Thompsons at Middletown in Monmouth County: Lewis and Geraldine, their four children aged eight, five, three and one, and four servants from England, Ireland, Scotland and Ireland. The house was theirs and it was a farm. He gave his occupation as civil engineer.',['TlewisSr','Tgeraldine','TwmPayne2','TelizSteen','TgeraldineL','TlewisJr'],'middletownNJ',[n1905]]);

PROOF.push(['TlewisJr','TlewisSr','ok','Geraldine’s four children',
 'The tree carried Lewis junior as “youngest of Geraldine’s four children” while holding only him. The other three are now here, and all four rest on one record rather than on a compiled tree: the New Jersey state census of 1905 enumerates them together at Middletown in Monmouth County — William P aged eight, Elizabeth S five, Geraldine L three and Louis S one — in a household owned by their parents and entered as a farm. Their birth months each agree with the dates otherwise recorded for them, and the two eldest agree on the year. The parents are both entered younger than they were, he by about ten years and she by about five, which is worth noting but does not unsettle the identification: four children of those names, in that order, in that county, in a house with four servants, headed by a man born in West Virginia, is this family and no other.',
 [n1905,nFSsib]]);

NEXT.push(['Lewis Thompson junior’s first marriage','FamilySearch records a marriage for him in November 1928 at New Orleans, before the Pennsylvania marriage of 1933, and a daughter born in 1929 who died in 2020 — a half-sister to Walter. None of it is sourced to a record yet. A Louisiana marriage record and the daughter’s obituary would settle both the first wife’s name and the connection.','']);
NEXT.push(['The neighbours at Middletown, 1905','On the same census sheet as the Thompsons, a few households along, a man gives his occupation as “Race Horses,” and the enumerator himself was a Taylor. Brookdale was a breeding and training establishment as well as a home, and the sheet is in effect a staff list for it: the names around the Thompsons are worth reading as such.','']);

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
