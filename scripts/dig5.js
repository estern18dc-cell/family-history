const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;

NOTES['374']='“John B. Gordon (1832–1904),” New Georgia Encyclopedia. https://www.georgiaencyclopedia.org/articles/government-politics/john-b-gordon-1832-1904';
NOTES['375']='“John B. Gordon,” Wikipedia, for his Senate terms (1873–1880 and 1891–1897), the governorship (1886–1890) and his war record. https://en.wikipedia.org/wiki/John_B._Gordon';
NOTES['376']='John B. Gordon, Reminiscences of the Civil War (New York: Charles Scribner’s Sons, 1903), his own account of the war, written the year before he died. https://archive.org/details/reminiscencesofc00gord';

if(!PL.upson)PL.upson=['Upson County, Georgia',32.880,-84.299];
if(!PL.miami)PL.miami=['Miami, Florida',25.775,-80.194];

// A brother of a direct ancestor: he belongs in the family, not in the pedigree.
PEOPLE.TjohnBGordon={
 n:'Gen. John Brown Gordon',dates:'1832–1904',line:'gd',lk:1,
 rel:'Brother of your 3rd great-grandfather',
 par:['TzachG','TmalindaC'],sp:[],
 bio:'Zachariah and Malinda’s son, and Walter Scott Gordon’s elder brother — so your 3rd great-granduncle rather than a grandfather, which is why he stands beside the line rather than in it. He had no military training and was a lawyer and coal-mine manager when the war began, yet he rose from captain to lieutenant general in the Army of Northern Virginia. At Sharpsburg in 1862 he was hit five times in the sunken road, the last shot through the face, and was carried off for dead. By the end he commanded the Second Corps, led the last Confederate attack at Appomattox, and surrendered his troops there. Afterwards he was a United States Senator for Georgia from 1873 to 1880 and again from 1891 to 1897, Governor of Georgia from 1886 to 1890, and from 1890 until his death the first commander-in-chief of the United Confederate Veterans, whose reunions and monuments did much to shape how the South remembered the war. He wrote his Reminiscences of the Civil War in 1903. He was also an outspoken opponent of Reconstruction, and is generally named as the head of the Ku Klux Klan in Georgia: before a Congressional committee in 1871 he denied belonging to the Klan while admitting membership of a secret organisation he called a peace police. Historians have not settled how much he actually directed; the New Georgia Encyclopedia states the leadership as fact, while others note it was never conclusively proved and that he likely had little control over local klaverns. He is buried at Oakland Cemetery, Atlanta.',
 bc:['374','375','376','366']};

NOTES['377']='“Lewis Steenrod,” Biographical Directory of the United States Congress, and Wikipedia. https://bioguide.congress.gov/search/bio/S000825 https://en.wikipedia.org/wiki/Lewis_Steenrod';

PEOPLE.TlewisSteenrod={
 n:'Lewis Steenrod',dates:'1810–1862',line:'w',lk:1,
 rel:'Brother of your 4th great-grandmother',
 par:['TdanielSt','TnancyGater'],sp:[],
 bio:'Elizabeth’s elder brother, born at Wheeling and raised at his father’s tavern on the National Road. He read law, and sat in the United States House of Representatives for Virginia from 1839 to 1845. He died at Wheeling in 1862, in the second year of the war and the year his state split in two. The Lewis Steenrod who runs through four later generations of this family — a nephew killed at Allegheny Mountain in 1861, and three Lewis Steenrod Thompsons after him — carries his name.',
 bc:['377','253','373']};

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1832.1,'6 Feb 1832','John Brown Gordon is born','In Upson County, Georgia, one of Zachariah and Malinda’s large family.',['TjohnBGordon','TzachG','TmalindaC'],'upson',['374','375']);
E(1862.72,'17 Sep 1862','Shot five times at Sharpsburg','Holding the sunken road at Antietam, he was hit five times, the last through the face, and left for dead.',['TjohnBGordon'],null,['375','376']);
E(1865.28,'9 Apr 1865','The last attack at Appomattox','He commanded the Second Corps, led the final Confederate assault of the war that morning, and surrendered his men there.',['TjohnBGordon'],null,['375','376']);
E(1871.5,'1871','Questioned about the Klan in Congress','Before a Congressional committee he denied belonging to the Ku Klux Klan, while admitting he belonged to a secret body he described as a peace police. He is generally named as the Klan’s head in Georgia; it was never proved in his lifetime.',['TjohnBGordon'],null,['374','375']);
E(1886.5,'1886','Governor of Georgia','He served until 1890, between two spells in the United States Senate.',['TjohnBGordon'],'atlanta',['374','375']);
E(1904.03,'9 Jan 1904','John Brown Gordon dies','At Miami, in his seventy-second year. He is buried at Oakland Cemetery, Atlanta, where his sister-in-law’s family also lies.',['TjohnBGordon'],'miami',['374','375']);
E(1839.5,'1839','Lewis Steenrod enters Congress','He represented Virginia in the House until 1845.',['TlewisSteenrod'],null,['377']);
EV.sort((a,b)=>a[0]-b[0]);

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
