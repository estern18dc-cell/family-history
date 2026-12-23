const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;

NOTES['365']='Hew Scott, Fasti Ecclesiae Scoticanae, new edition, vol. 3 (Synod of Glasgow and Ayr), Kilsyth, pp. 478–479, on Alexander and William Livingston. https://archive.org/details/fastiecclesiaesc0003scot';

Object.assign(PL,{
 kilsyth:['Kilsyth, Stirlingshire',55.979,-4.058],
 lanark:['Lanark, Lanarkshire',55.675,-3.776],
 pinkie:['Pinkie, Musselburgh',55.941,-3.045]});

// ---- two generations further back on the Livingston line
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({line:'l',par:[],sp:[],lk:0},o)};
add('TalexLiv',{n:'Alexander Livingston',dates:'d. c. 1597',rel:'Your 10th great-grandfather',sp:['TbarbLiv'],
 bio:'Rector of Monyabroch, the parish that became Kilsyth, from before March 1561. By the family’s own tradition he was a grandson of Lord Livingston, and his father was killed at the battle of Pinkie in 1547. The Privy Council named him in 1589 to see that the Protestant religion was kept up in Stirlingshire, but by 1596 it was reported that “neither exercise or discipline is keepit” by him, and in July 1597 he was deposed for “inability in his person of spiritual graces to teach the kirk.” He died soon afterwards, and his son William took the parish.{365}',bc:['365']});
add('TbarbLiv',{n:'Barbara Livingston',rel:'Your 10th great-grandmother',sp:['TalexLiv'],
 bio:'Of the Kilsyth family of Livingstons, so a Livingston before she married one. Her son William followed his father into the parish.{365}',bc:['365']});
PEOPLE.TwmLiv.par=['TalexLiv','TbarbLiv'];
PEOPLE.TwmLiv.dates='d. after 1613';
PEOPLE.TwmLiv.bio='Alexander’s son, and his successor at Kilsyth. Licensed in January and ordained on 13 July 1596, he was presented to the parish by Alexander, Lord Livingston, and installed on 15 July 1599 — he was himself a considerable landholder there. In October 1607 the King wrote to the Privy Council and had him confined to his own parish for what was called his unquiet and turbulent disposition. He was deposed in 1613 for opposing the return of bishops to the Scottish church, and went that year to Lanark.{123,365}';
PEOPLE.TwmLiv.bc=['123','365'];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1547.7,'10 Sep 1547','A Livingston is killed at Pinkie','Alexander’s father fell at the battle, the last pitched battle between the Scottish and English kingdoms.',['TalexLiv'],'pinkie',['365']);
E(1561,'before Mar 1561','Alexander Livingston becomes rector of Monyabroch','Presented by William, sixth Lord Livingston, in the first years of the Scottish Reformation.',['TalexLiv'],'kilsyth',['365']);
E(1589.2,'6 Mar 1589','Named by the Privy Council','One of the men appointed to oversee the keeping of the Protestant religion in Stirlingshire.',['TalexLiv'],'kilsyth',['365']);
E(1596.5,'13 Jul 1596','William Livingston is ordained','He had been licensed in January.',['TwmLiv'],'kilsyth',['365']);
E(1597.5,'4 Jul 1597','Alexander Livingston is deposed','For “inability in his person of spiritual graces to teach the kirk, and for inability to use discipline in said kirk.” He died soon after.',['TalexLiv'],'kilsyth',['365']);
E(1599.54,'15 Jul 1599','William Livingston is installed at Kilsyth','Presented by Alexander, Lord Livingston, in his father’s old parish.',['TwmLiv'],'kilsyth',['365']);
E(1607.8,'18 Oct 1607','Confined to his parish by the King','James VI wrote to the Privy Council about his “unquiet and turbulent disposition.” He was not to leave Kilsyth.',['TwmLiv'],'kilsyth',['365']);
E(1613.5,'1613','Deposed, and moves to Lanark','He lost the parish for opposing the restoration of bishops, and took the charge at Lanark the same year.',['TwmLiv'],'lanark',['365']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['TwmLiv','TalexLiv','ok','William Livingston’s father: Alexander','The Fasti gives Kilsyth’s ministers in order. Alexander Livingston, rector from before 1561, “had issue—William, his successor in the parish,” and the next entry reads “William Livingston, M.A., son of the above,” with the deposition of 1613 and the move to Lanark that match our man.',['365']]);

// ---- fuller lives for the people who have one
const B={
 gene:['Golfer and insurance man. Educated at Choate, he took the New Jersey junior title five years running. In September 1930 he reached the final of the United States Amateur at Merion against Bobby Jones, who needed only that match to complete the Grand Slam — the only time anyone has won all four of the year’s major championships. Gene lost, and a New Jersey paper judged afterwards that a win would have made him “one of the most unpopular heroes in the nation.” He went into his father’s insurance firm, Prosser & Homans, and settled at Englewood.',['257','187','100','229']],
 marian:['A golf champion in her own right. In June 1924 the New York Times reported that “a 15-year-old girl whose chances in the tournament were given but slight consideration” had taken the semi-final of the Connecticut women’s championship; she later played for an American women’s team in England. Her father was president of the Stanley Works, now Stanley Black & Decker, and she grew up in New Britain and went to the Masters School and Smith College. Her engagement to Gene made the front page of the Pittsburgh Post-Gazette, and they married before 500 guests in February 1932 — the day after a lorry hit Gene’s car on the way to the wedding and put his chauffeur in hospital.',['101','258','186','231']],
 sheppard:['Astronomer, explorer and actuary. He went to Harvard to read chemistry and geology, lodging in Divinity Hall, then turned to engineering and astronomy, and as a student joined an expedition to England in 1851 to observe an eclipse. By 1856 he was working as an actuary in New York, and that June he married Sally Houston in Washington. His American Experience Table of 1868, the first mortality table built on the lives of Americans actually insured, set life insurance prices in the United States for some eighty years and made him rich. He was president of the Provident Savings Life Assurance Society for twenty years and the first president of the Actuarial Society of America.',['156','237','80','81','260']],
 ben2:['Sea captain, bookseller, Secretary of State of Massachusetts, and chief clerk of the Navy. In August 1814, with the British marching on Washington, he got the Navy’s records out of the city; by several accounts Dolley Madison also entrusted him with a Charles Willson Peale portrait of Washington — not the famous Gilbert Stuart that was prised off the wall, but another. His grandson Sheppard told the story with some pride in Bankers’ Magazine in 1896. He stayed chief clerk until days before his death in 1823, and was buried in the Presbyterian Burying Ground in Georgetown; when developers destroyed his tomb in 1895 it made the national papers, and the story of 1814 was told all over again.',['264','141','69','70','71','152','153']],
 ismith:['Banker, editor and publisher, known as I. Smith. He learned the trade at Josiah Lee & Co. of Baltimore — “it was there that he acquired his intimate knowledge of the principles of banking and finance and his fondness for statistical research,” his son wrote. By 1838 he was in St. Louis as cashier of the St. Louis Perpetual Insurance Company, the equivalent of a chief financial officer. He founded Bankers’ Magazine at Baltimore in 1846, and it stayed in the family.',['149','238','261','76','170','151']],
 hugh:['Born in Sweden by family tradition, and in Boston by 1634 as a servant to Richard Bellingham, a future governor of Massachusetts. Three years later he was among the men ordered to hand in their weapons for siding with Anne Hutchinson. He kept the King’s Arms tavern in Boston, sold it in 1651 for £600 — a great sum — and moved north to Kittery, where he became a judge and a deputy.',['59','60','274']],
 thomas:['Sea captain, probably born in England, and the first of the Homans line in America. In 1739 an explosion of gunpowder in his Boston house killed his baby son; the accident was reported as far away as Virginia.',['269','270','271','62','272']],
};
for(const [k,[bio,bc]] of Object.entries(B)){PEOPLE[k].bio=bio;PEOPLE[k].bc=bc}

// ---- checks
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'BAD',bad.length);
bad.slice(0,12).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);

let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
