const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['465']='E. B. Livingston, The Livingstons of Livingston Manor (1910), “A Short Sketch of the Scottish House of Callendar,” pp. xxiv–xxvii. https://archive.org/details/livingstonsofliv00newy';
NOTES['466']='Same work, “The Heraldry of Livingston,” pp. 493–497, citing Henry Laing, Descriptive Catalogue of Ancient Scottish Seals, nos. 534 (1445), 535 (1469), 536 (1499), 539 (1556), and the 1501 action of Alexander Hepburn of Whitsome against James, third Lord Livingston.';
NOTES['467']='Safe conduct granted by Edward III of England, 7 December 1347, styling him “Willelmus de Levingston bannerettus”; Rymer, Foedera, vol. v, p. 597.';
if(!PL.stirling)PL.stirling=['Stirling Castle, Stirlingshire',56.124,-3.948];
if(!PL.flodden)PL.flodden=['Flodden, Northumberland',55.627,-2.179];
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const L=PEOPLE.Twm4Lord.line;

add('TagnesHep',{n:'Agnes Hepburn',line:L,sp:['Twm4Lord'],
 bio:'Daughter of Alexander Hepburn of Whitsome. Her marriage is documented by the lawsuit that followed it: in 1501 her father sued her father-in-law, James the third Lord Livingston, for a thousand marks in damages for failing to make good his promise to settle “forty pound land” on the young couple. Hers was one of three Livingston–Hepburn matches in the same span — three Livingston sons married three Hepburn daughters.',bc:['466']});
add('TalexHepW',{n:'Alexander Hepburn of Whitsome',line:L,bio:'Who sued his daughter’s father-in-law in 1501 over the land settlement promised at her wedding, and in doing so left the record that proves the marriage.',bc:['466']});
PEOPLE.TagnesHep.par=['TalexHepW'];
add('Tjames3Lord',{n:'James, third Lord Livingston of Callendar',dates:'d. c. 1503',line:L,
 bio:'He succeeded his uncle rather than his father — the second lord was under tutorship, being, as the family history puts it without ceremony, an idiot. His own seal of 1499 is where the two naked savages first appear as supporters of the Livingston arms, and they are probably what led his descendants to drop the family’s ancient crest of two knotted serpents in favour of a demi-savage with a club. He married Agnes Houstoun, daughter of Sir John Houstoun of that ilk, and in 1501 found himself sued by the father of his son’s bride for a thousand marks over a broken promise of land.',bc:['465','466']});
add('TagnesHou',{n:'Agnes Houstoun',line:L,sp:['Tjames3Lord'],bio:'Daughter of Sir John Houstoun of that ilk — the Renfrewshire house, not to be confused with the Ulster Houstons who come into this tree three centuries later on the other side of the Atlantic. No connection between the two has been shown here.',bc:['465']});
add('TjohnHou',{n:'Sir John Houstoun of that ilk',line:L,bio:'Head of the Renfrewshire house of Houstoun.',bc:['465']});
PEOPLE.TagnesHou.par=['TjohnHou'];
add('TalexLiv2nd',{n:'Alexander Livingston',line:L,lk:1,
 bio:'Second son of the first Lord Livingston of Callendar, and the supposed father of the third lord. The family history says only “supposed,” which is honest: it is the explanation that makes the succession work — the third lord was nephew to the second — but it is not documented outright.',bc:['465']});
add('Tjames1Lord',{n:'James, first Lord Livingston of Callendar',dates:'d. 1467',line:L,
 bio:'Captain of Stirling Castle while his father held the King’s person, and afterwards custodian of the young James II himself. Great Chamberlain of Scotland from 1448. When the family was brought down in 1449 he was imprisoned, escaped to the Highlands, and was probably saved from his brother’s fate — beheading — only by the King’s affection for him. The Douglases fell in 1452 and he was restored: Great Chamberlain again, then Master of the Household, with the family estates returned and, in 1458, erected into the free Barony of Callendar. He had likely been made a Lord of Parliament three years before that. His seal of 1445 survives, and it is the earliest good specimen of the quartered arms of Livingston and Callendar — three cinquefoils within a double tressure, and a bend between six billets, under a crest of two serpents knotted.',bc:['465','466']});
add('TsirAlexCall',{n:'Sir Alexander Livingston of Callendar',dates:'d. c. 1451',line:L,
 bio:'He had the custody of the boy James II after the King’s father was murdered in the Dominican friary at Perth in February 1437, which put him at the centre of Scottish politics and in the way of everyone in it: he quarrelled with Crichton the chancellor, with the queen-mother, and with the Douglases. He rose to be Justice-General and Ambassador to England, and it was while he was out of the country in 1449 that his enemies brought the family down. His second son Alexander, ancestor of the Dunipace Livingstons, was beheaded, and so was Robert Livingston of Linlithgow, the Comptroller. Sir Alexander was thrown into prison on his return, the estates were confiscated and handed out among the King’s favourites, and though he was released soon afterwards he did not long survive the fall. Above him the house runs back to Sir William Livingston, who married the heiress of Callendar and so brought that name and those arms into the family — but the generations between the two are not set out in this source, and are not guessed at here.',bc:['465','467']});
add('TsirWmLiv',{n:'Sir William Livingston',dates:'fl. 1347',line:L,rel:'Ancestor, generations unnumbered',
 bio:'“Willelmus de Levingston bannerettus,” as Edward III of England styled him in the safe conduct granted on 7 December 1347. He married the heiress of the Callendar estates, which is why his descendants quartered her father’s arms — a bend between six billets — with the three cinquefoils of Livingston. He stands at the head of this house, but the chain of descent from him to Sir Alexander, roughly ninety years later, is not given in the family history, so he is recorded here without a link rather than joined to it on a guess.',bc:['466','467']});
add('Tjames2Lord',{n:'James, second Lord Livingston of Callendar',line:L,rel:'Brother of the line’s ancestor',
 bio:'Eldest son of the first lord, and under tutorship his whole life — the family history records flatly that he was an idiot. He was succeeded not by a son but by his nephew.',bc:['465']});
add('TwmKilsyth',{n:'William Livingston, third Laird of Kilsyth',dates:'d. 1513',line:L,rel:'Of the Kilsyth family',
 bio:'Killed at Flodden on 9 September 1513, “sub vexillo regis” — under the King’s banner — in the fierce fight around James IV. He belonged to the Kilsyth branch, which is where Barbara Livingston, wife of the rector of Monyabroch, is said to have come from, though the link from her to this family has not been traced.',bc:['466']});
PEOPLE.Tjames2Lord.par=['Tjames1Lord'];
PEOPLE.TalexLiv2nd.par=['Tjames1Lord'];
PEOPLE.Tjames3Lord.par=['TalexLiv2nd'];
PEOPLE.Tjames3Lord.sp=['TagnesHou'];
PEOPLE.Tjames1Lord.par=['TsirAlexCall'];
PEOPLE.Twm4Lord.par=['Tjames3Lord'];
PEOPLE.Twm4Lord.sp=['TagnesHep'];
PEOPLE.Twm4Lord.bio=String(PEOPLE.Twm4Lord.bio||'').replace('Head of the Scottish house of Callendar, and the point at which this line joins a family already four centuries old — a Livingston held a safe conduct from Edward III of England in 1347, and Sir Alexander Livingston of Callendar had custody of the boy James II.','Head of the Scottish house of Callendar. He married Agnes Hepburn of Whitsome, one of three Hepburn daughters who married three Livingston sons in the same span, and the marriage is documented by her father’s lawsuit of 1501 against his.');
PEOPLE.TbarbLiv.bio=String(PEOPLE.TbarbLiv.bio||'')+' The Kilsyth Livingstons were a real and traceable branch — William Livingston, their third laird, fell at Flodden in 1513 under the King’s banner — but no record has been found connecting her to a particular place in it.';
PEOPLE.TbarbLiv.bc=[...new Set([...(PEOPLE.TbarbLiv.bc||[]),'466'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1347.93,'7 Dec 1347','Edward III grants a safe conduct to “Willelmus de Levingston bannerettus”','The earliest fixed point in this family, and the man whose marriage to the heiress of Callendar gave it the name and the arms it carried for four centuries.',['TsirWmLiv'],null,['467']);
E(1437.14,'20 Feb 1437','James I is murdered at Perth, and Sir Alexander takes the boy king','The custody of James II put the house of Callendar at the centre of Scottish politics, and in the way of the chancellor, the queen-mother and the Douglases alike.',['TsirAlexCall','Tjames1Lord'],'stirling',['465']);
E(1449,'1449','The fall of the Livingstons','While Sir Alexander was in England, his enemies struck: his second son was beheaded along with the Comptroller, he was imprisoned on his return and the estates confiscated. His eldest son escaped to the Highlands. He was released but did not long survive it.',['TsirAlexCall','Tjames1Lord'],null,['465']);
E(1458,'1458','Callendar is erected into a free barony','The Douglases had fallen in 1452 and the first lord was restored — Great Chamberlain again, then Master of the Household, with the lands returned and raised into a barony.',['Tjames1Lord'],'callendar',['465']);
E(1501,'1501','A father-in-law sues over “forty pound land”','Alexander Hepburn of Whitsome took James, third Lord Livingston, to law for a thousand marks, the third lord having failed to settle on his son and Agnes Hepburn the land he had promised at their wedding. The suit is what proves the marriage.',['Tjames3Lord','TagnesHep','TalexHepW'],null,['466']);
E(1513.69,'9 Sep 1513','William Livingston of Kilsyth falls at Flodden','“Sub vexillo regis,” in the circle that fought around James IV. His branch is the one Barbara Livingston is said to have come from.',['TwmKilsyth'],'flodden',['466']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['Tjames3Lord','TalexLiv2nd','likely','The third Lord Livingston’s father','Alexander, second son of the first lord. The family history says “supposed to have been,” and that caution is kept here. What is certain is the shape of the succession: the second lord was an idiot under tutorship and left no heir, and the third lord was his nephew, so the third lord’s father was a brother of the second. Alexander is the brother named, but no document puts it beyond doubt.',['465']]);
PROOF.push(['TsirAlexCall','TsirWmLiv','no','Sir William Livingston as a direct link','Not a refutation of the man, who is solidly documented by Edward III’s safe conduct of 7 December 1347, but of any attempt to join him to the pedigree generation by generation. Roughly ninety years separate that safe conduct from Sir Alexander’s custody of James II in 1437, which is two or three generations, and the short sketch of the house of Callendar does not enumerate them. He is recorded here as the ancestor who brought the Callendar name and arms into the family, and deliberately left unlinked rather than attached by a guess. The Scots Peerage, which has already supplied one name this pedigree had left blank for three centuries, is where the intervening generations would be found.',['466','467']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
let md=0;(function w(i,d){md=Math.max(md,d);(PEOPLE[i].par||[]).forEach(q=>w(q,d+1))})('emmett',0);
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'depth',md,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
