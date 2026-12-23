const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['425']='Find a Grave memorial 52978823 for Ichabod Cox, Beulah Baptist Church cemetery, Stewart County, Georgia, transcribed from the memorial text. https://www.findagrave.com/memorial/52978823/ichabod-cox';
NOTES['426']='Dixon, Clark and Clark, History of Stewart County, Georgia, vol. 2, p. 740.';
if(!PL.talbotGA)PL.talbotGA=['Talbot County, Georgia',32.700,-84.533];
if(!PL.halifaxNC)PL.halifaxNC=['Halifax County, North Carolina',36.257,-77.650];
if(!PL.stewartGA)PL.stewartGA=['Stewart County, Georgia',32.078,-84.835];
if(!PL.albanyGA)PL.albanyGA=['Albany, Dougherty County, Georgia',31.578,-84.156];
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};

Object.assign(PEOPLE.TichabodC,{dates:'1769–1861',par:['TcaryCox','TmaryHorne'],
 bio:'Born in Halifax County, North Carolina, and dead at ninety-two in Georgia, having moved south and west by stages across four decades — Edgefield County in South Carolina, then Warren County, then Jones County, and finally Talbot County in Georgia. He married Mary Rowan in 1792 and they had eleven children. The county history calls him “a wealthy, prosperous planter, owning a large plantation, many slaves and other property,” and “one of the organizers of Beulah Baptist Church, coming as a deacon from his former home.” That sentence is worth reading twice: the plantation and the deaconry are recorded in the same breath, and the people he held are counted among the property. Widowed in 1846, he married Mrs Nancy D. Fuller in Talbot County on 15 August 1850.',
 bc:['425','426']});
Object.assign(PEOPLE.TmaryRo,{n:'Mary “Polly” Rowan',dates:'c. 1773–1846',
 bio:'Married Ichabod Cox in 1792, probably in Halifax County, North Carolina, and bore him eleven children — Nancy, Cynthia, Mary, James Rowan, Lemuel, Malinda, William M., Temperance, Cary S., Tabitha and Mariah. Her son James Rowan Cox carried her surname as a forename, which is how the family remembered it. She died in Talbot County, Georgia in 1846. The memorial calls her “of Scotland”; given Halifax County in 1792 that is far more likely to mean Scotch-Irish descent, or Scotland County, than Scotland itself, and it is recorded here without endorsing it.',
 bc:['425']});
add('TcaryCox',{n:'Cary Cox Sr.',dates:'c. 1736–1814',line:PEOPLE.TichabodC.line,rel:'Your 5th great-grandfather',sp:['TmaryHorne'],
 bio:'Of Halifax County, North Carolina. His grandson Cary S. Cox was named for him.',bc:['425']});
add('TmaryHorne',{n:'Mary Horne',dates:'d. 1823',line:PEOPLE.TichabodC.line,rel:'Your 5th great-grandmother',sp:['TcaryCox'],
 bio:'Of Halifax County, North Carolina; she outlived her husband by nine years.',bc:['425']});
PEOPLE.TmalindaC.bio='One of the eleven children of Ichabod Cox and Mary Rowan, born in 1802, and the one through whom this line runs. She married Zachariah Herndon Gordon in Talbot County in April 1826 and was the mother of General John Brown Gordon. She is buried at Linwood Cemetery in Columbus.';
PEOPLE.TmalindaC.bc=[...new Set([...(PEOPLE.TmalindaC.bc||[]),'425'])];

Object.assign(PEOPLE.Tloulie,{
 bio:'Born in Philadelphia on 7 March 1906, the daughter of Walter Smith Thomson, then thirty-three, and Loulie Randolph Gordon, then twenty-four — the second of the three Loulies in a row that run through this family. She married Lewis Steenrod Thompson Jr. in Pennsylvania on 13 May 1933 and they had two sons. Her mother’s people were Georgia Gordons, and the family’s place was Gillionville Plantation outside Albany, bought in 1880; she spent her last years there, and died in Dougherty County on 21 December 1976, aged seventy. Her life therefore ran from Philadelphia at the top of the Pennsylvania Railroad world her grandfather served, to south Georgia cotton country — the two halves of this tree meeting in one person.'});

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1792.5,'1792','Ichabod Cox marries Mary Rowan','Probably in Halifax County, North Carolina. Eleven children followed, and the family moved south and west by stages for the next forty years.',['TichabodC','TmaryRo'],'halifaxNC',['425']);
E(1850.62,'15 Aug 1850','Ichabod Cox marries again at eighty-one','To Mrs Nancy D. Fuller, in Talbot County, Georgia, four years after Mary Rowan died.',['TichabodC'],'talbotGA',['425']);
E(1906.18,'7 Mar 1906','Loulie Josephine Thomson is born in Philadelphia','The second of three Loulies in as many generations. She would end her life on a Georgia plantation seven hundred miles south.',['Tloulie','TwalterSmT','TloulieG'],null,['425']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['TichabodC','TcaryCox','likely','Ichabod Cox’s parents','Cary Cox Sr. (c. 1736–1814) and Mary Horne (d. 1823), of Halifax County, North Carolina. The naming evidence inside the family supports it: Ichabod and Mary named a son Cary S. Cox. The source is a Find a Grave memorial, which carries transcribed stone inscriptions and contributors’ assertions side by side without distinguishing them, so the dates are better evidence than the relationship. A Halifax County deed or will would settle it.',['425']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
let md=0;(function w(i,d){if(d>md)md=d;(PEOPLE[i].par||[]).forEach(q=>w(q,d+1))})('emmett',0);
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'depth',md,'BAD',bad.length);
bad.slice(0,12).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
