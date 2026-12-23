const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
const N=k=>{NOTES[k[0]]=k[1]};
N(['363','Caldwell, History of Belmont and Jefferson Counties, Ohio (1880), sketch of Major Thomas Thompson, pp. 239–240. https://archive.org/details/historyofbelmont00cald']);
N(['364','Atkinson and Gibbens, Prominent Men of West Virginia (1890), “George W. Thompson,” pp. 781–782, and “George Western Thompson,” p. 791. https://archive.org/details/prominentmenofwe00atki']);

Object.assign(PL,{
 newcastle:['New Castle, Delaware',39.662,-75.566],
 canonsburg:['Canonsburg, Pennsylvania',40.263,-80.187],
 stclairsville:['St. Clairsville, Ohio',40.081,-80.900],
 armagh:['County Armagh, Ireland',54.35,-6.65],
 richmondva:['Richmond, Virginia',37.541,-77.436],
 dutchess:['Dutchess County, New York',41.75,-73.75]});

PEOPLE.TjohnTh.bio='From County Armagh. He married Sarah Talbott in 1789, sailed the next year, and landed at New Castle, Delaware with a few cents in his pocket — all of which he spent on food. After some years there and at Chartiers Creek near Canonsburg, he reached St. Clairsville in 1800, became one of its first merchants and made one of the largest fortunes in that part of Ohio. His house stood on the National Road, and he was known the length of it for taking travellers in. He and Sarah raised twelve children. He died in 1852, aged 85.{363,364}';
PEOPLE.TjohnTh.dates='c. 1767–1852';
PEOPLE.TjohnTh.bc=['113','363','364'];
PEOPLE.TsarahTa.bio='Of the parish of Langhall in County Armagh, and said to descend from the English Talbots. She married John in 1789, crossed with him in 1790 and died in 1839, thirteen years before him.{363,364}';
PEOPLE.TsarahTa.dates='d. 1839';
PEOPLE.TsarahTa.bc=['113','363','364'];
PEOPLE.TdanielSt.bio='Of Dutchess County, New York before he came to Wheeling. He kept a tavern on the National Road, built and repaired its bridges, and made a fortune.{364}';
PEOPLE.TdanielSt.bc=['113','253','364'];
PEOPLE.TjudgeGW.bio='Lawyer, congressman and judge in Wheeling. He took his degree at Jefferson College in Canonsburg in 1824, read law at St. Clairsville, and spent two years in Richmond with his uncle William P. Thompson before returning home in 1828. Postmaster of Wheeling from 1838. He thought secession illegal, but refused the wartime loyalty oath and was arrested many times. He retired to write philosophy.{113,364}';
PEOPLE.TjudgeGW.bc=['113','253','364'];
PEOPLE.TelizSt.bio=(PEOPLE.TelizSt.bio||'')+' The second daughter of Daniel Steenrod.{364}';

const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({line:'w',par:[],sp:[],lk:0},o)};
add('TwmPRich',{n:'William P. Thompson of Richmond',rel:'Brother of John Thompson',bio:'A man of wealth and standing in Richmond, Virginia. He took his nephew George in to finish his law reading about 1826. Col. William Payne Thompson was very likely named for him.{364}',bc:['364'],lk:1});
add('TthomasTh',{n:'Major Thomas Thompson',dates:'b. 1800',rel:'Brother of Judge George Western Thompson',par:['TjohnTh','TsarahTa'],bio:'The fifth of the twelve children, born on 8 April 1800 fourteen miles east of Wheeling and carried to St. Clairsville the next month, when the place was still woods. A merchant, then a farmer and miller. He went blind by degrees and recovered a little sight after an operation in 1878. He liked to say that John Wesley had preached twice in his grandfather’s barn in Ireland.{363}',bc:['363']});
const kidsGW=[['TannieTh','Annie Thompson','','She married J. N. Camden of Parkersburg, later a United States senator for West Virginia.'],
 ['TlewisKia','Lewis Steenrod Thompson','d. 1861','The Judge’s second son, killed leading his command at the battle of Allegheny Mountain on 13 December 1861. Our Lewis Steenrod Thompson, born four years later, carried his name.'],
 ['TgeoWJr','George Western Thompson','b. 1848','Born in Wheeling on 23 June 1848. A wholesale grocer at Parkersburg, then president of the Ohio River Railroad.'],
 ['TsallieTh','Sallie Thompson','','She married S. B. Bushfield and moved to Colorado.'],
 ['TdsTh','D. S. Thompson','','He settled in Marion County, West Virginia.']];
kidsGW.forEach(([id,n,dt,bio])=>add(id,{n,dates:dt,rel:'Brother or sister of Col. William Payne Thompson',par:['TjudgeGW','TelizSt'],bio:bio+'{364}',bc:['364']}));
PEOPLE.TjohnTh.sp=['TsarahTa'];

const E=(sort,date,title,text,who,place,cites)=>EV.push([sort,date,title,text,who,place,cites,null]);
E(1789,'1789','John Thompson marries Sarah Talbott','In County Armagh. She came from the parish of Langhall.',['TjohnTh','TsarahTa'],'armagh',['363']);
E(1790,'1790','The Thompsons land at New Castle','They crossed the year after they married and came ashore in Delaware with a few cents between them.',['TjohnTh','TsarahTa'],'newcastle',['363']);
E(1800.35,'May 1800','The family reaches St. Clairsville','Thomas had been born the month before, fourteen miles east of Wheeling. St. Clairsville was still woods.',['TjohnTh','TsarahTa','TthomasTh'],'stclairsville',['363']);
E(1824.7,'1824','George Western Thompson graduates from Jefferson College','At Canonsburg, under the presidency of Dr. Matthew Brown. He was admitted to the bar two years later.',['TjudgeGW'],'canonsburg',['364']);
E(1826.5,'c. 1826','Two years in Richmond','His uncle William P. Thompson invited him to Richmond to finish his law reading. He heard the Virginia debates of those years and said afterwards that they formed his politics.',['TjudgeGW','TwmPRich'],'richmondva',['364']);
E(1832,'1832','George Western Thompson marries Elizabeth Steenrod','She was the second daughter of Daniel Steenrod of Ohio County, Virginia, formerly of Dutchess County, New York.',['TjudgeGW','TelizSt','TdanielSt'],'wheeling',['364']);
E(1838.5,'1838','Postmaster of Wheeling','Appointed by President Van Buren. On his recommendation the distributing agencies at Washington, Pennsylvania and Zanesville were combined, which made Wheeling the most important post station in the West.',['TjudgeGW'],'wheeling',['364']);
E(1839,'1839','Sarah Talbott dies','Thirteen years before her husband.',['TsarahTa'],'stclairsville',['363']);
E(1852,'1852','John Thompson dies','Aged 85, at St. Clairsville, having come over with nothing sixty-two years before.',['TjohnTh'],'stclairsville',['363','364']);
E(1861.95,'13 Dec 1861','Lewis Steenrod Thompson is killed','At the battle of Allegheny Mountain, leading his command. He was the Judge’s second son.',['TlewisKia','TjudgeGW'],null,['364']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['TjudgeGW','TjohnTh','ok','Judge Thompson’s father: John Thompson','Two books say it independently. Prominent Men of West Virginia gives the Judge’s father as a native of Armagh and his mother as Sarah Talbot of the same county; the Belmont County history names John Thompson of Armagh, who married Sarah Talbott in 1789 and settled at St. Clairsville. The Judge was born in 1806, within the twelve children that book counts.',['363','364']]);
PROOF.push(['TjohnTh','TwmPRich','likely','John Thompson’s brother: William P. Thompson of Richmond','Prominent Men calls him the Judge’s uncle, which makes him a brother of either John or Sarah. The surname points to John. Col. William Payne Thompson, born 1837, was probably named for him.',['364']]);

// ---- checks
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim()))));
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
console.log('people',Object.keys(PEOPLE).length,'events',EV.length,'notes',Object.keys(NOTES).length,'BAD',bad.length);bad.slice(0,12).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);

let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
