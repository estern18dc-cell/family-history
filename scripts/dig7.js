const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;

NOTES['384']='FamilySearch public tree, Alexander Thompson (K1W2-KLJ) of Shankill parish, Dromore diocese, County Armagh, with six children christened in that parish between 1763 and 1774, John among them on 1 September 1770. The entries are Legacy NFS submissions rather than cited records, but their shape — exact days at two-year intervals in one named parish — suggests they were taken from the Shankill register. https://ancestors.familysearch.org/en/K1W2-KLJ/x';
NOTES['385']='PRONI Freeholders’ Records, free and searchable at apps.proni.gov.uk/freeholders. “Talbott, Western — Annaghmore — Co. Armagh — 1753,” PRONI D/1928/F/1B: the only Talbott recorded in the whole of Ulster. Annaghmore lies in the civil parish of Loughgall. The same database holds Alexander Thompson of Lurgan in the 1753 county poll book, T/808/14936.';
NOTES['386']='Charles H. Crookshank, History of Methodism in Ireland, and Nehemiah Curnock’s annotated edition of John Wesley’s Journal, vols 5–6, searched in full for the Lurgan, Loughgall and Armagh preaching places. Wesley’s hosts there are named — the market house, Isaac Bullock’s, Mrs Gayer’s, Mr M’Geough’s avenue, a malt kiln at Loughgall — and no Thompson appears among them. https://archive.org/details/historymethodis01croogoog';
NOTES['387']='Shankill (Lurgan) Church of Ireland parish register, PRONI CR1/135, combined baptisms, marriages, burials and vestry 1672–1858, which survived the 1922 destruction of the Public Record Office in Dublin. It is digitised but not online; it can be read free on PRONI’s terminals in Belfast, and is indexed on the subscription site RootsIreland. This is the record that would settle Alexander Thompson.';

if(!PL.lurgan)PL.lurgan=['Lurgan, County Armagh',54.465,-6.333];
if(!PL.loughgall)PL.loughgall=['Loughgall, County Armagh',54.408,-6.598];

PEOPLE.TalexTh={n:'Alexander Thompson',dates:'b. c. 1739',line:'w',lk:1,
 rel:'Your 6th great-grandfather',par:[],sp:[],
 bio:'Of Shankill parish — the parish of Lurgan — in County Armagh, born about 1739 and married about 1762. Six children were christened to him there between 1763 and 1774, John among them on 1 September 1770. His wife’s name is not recorded anywhere, and is the point at which this line stops. He is almost certainly the man in whose barn the family said John Wesley preached, since the story was told by his grandson about his own grandfather. The evidence for him is a submitted tree rather than a cited record, but it is testable: the Shankill register survived the fire of 1922 and sits in Belfast.',
 bc:['384','387']};
PEOPLE.TjohnTh.par=['TalexTh'];
PEOPLE.TjohnTh.bio='From Shankill parish, the parish of Lurgan, in County Armagh, where he was christened on 1 September 1770 — the county history makes him three years older and has him dying at eighty-five, so one of the two is wrong. He married Sarah Talbott in 1789, sailed the next year, and landed at New Castle, Delaware with a few cents in his pocket, all of which he spent on food. After some years there and at Chartiers Creek near Canonsburg, he reached St. Clairsville in 1800, became one of its first merchants and made one of the largest fortunes in that part of Ohio. His house stood on the National Road, and he was known the length of it for taking travellers in. He and Sarah raised twelve children. He died in 1852.';
PEOPLE.TjohnTh.bc=['113','363','364','384'];
PEOPLE.TsarahTa.bio='Of the parish the 1880 county history spells “Langhall,” which is Loughgall in County Armagh — and that reading now has a record behind it. The PRONI freeholders’ books hold exactly one Talbott in all of Ulster: Western Talbott of Annaghmore, in Loughgall parish, in 1753. Sarah and John then named a son George Western Thompson. A rare forename carried out of the mother’s family into the next generation is not proof, but it is the kind of evidence that rarely means nothing. She married John in 1789, crossed with him in 1790 and died in 1839, thirteen years before him. Her own parents have not been found, and will not be found online.';
PEOPLE.TsarahTa.bc=['113','363','364','385'];
PEOPLE.TthomasTh.bio=String(PEOPLE.TthomasTh.bio).replace(
 'He liked to say that John Wesley had preached twice in his grandfather’s barn in Ireland.',
 'He liked to say that John Wesley had preached twice in his grandfather’s barn in Ireland — which would be Alexander Thompson’s barn in Lurgan. It is a good story and it may well be true, but it cannot be checked: Wesley’s own journal and the standard history of Irish Methodism both name his hosts around Lurgan and Armagh, and no Thompson is among them, and there are no eighteenth-century Methodist registers for that part of Ireland at all.');
PEOPLE.TthomasTh.bc=[...new Set([...(PEOPLE.TthomasTh.bc||[]),'386'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1770.67,'1 Sep 1770','John Thompson is christened at Shankill','In the parish of Lurgan, County Armagh, the fourth of Alexander’s six recorded children.',['TjohnTh','TalexTh'],'lurgan',['384']);
E(1753.5,'1753','A Talbott freeholder at Annaghmore','Western Talbott appears in the County Armagh freeholders’ records at Annaghmore, in Loughgall parish — the only Talbott in Ulster. An Alexander Thompson of Lurgan is in the same county’s poll book that year.',['TsarahTa'],'loughgall',['385']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['TsarahTa','TsarahTa','likely','“Langhall” is Loughgall','The 1880 county history says Sarah Talbott came from “the parish of Langhall” in County Armagh. No such parish exists. Loughgall does, and the PRONI freeholders’ records contain exactly one Talbott in the whole province: Western Talbott of Annaghmore, a townland in Loughgall parish, in 1753. Sarah’s son was named George Western Thompson. The parish identification is firm; Sarah’s membership of that particular Talbott family rests on the forename and is an inference.',['385','363']]);
PROOF.push(['TjohnTh','TalexTh','likely','John Thompson’s father','Alexander Thompson of Shankill parish comes from the FamilySearch tree, where the evidence is pre-2012 submissions rather than citations — so he is not proved. What argues for him is that the six christenings are given to the exact day, two years apart, in one named parish and diocese, which is what an extract from a register looks like and not what invention looks like. The Shankill register itself survived 1922 and is readable in Belfast, so this can be settled by anyone who goes.',['384','387']]);
PROOF.push(['TthomasTh','wesley','no','Wesley in the Thompson barn','Major Thomas Thompson told the 1880 county history that John Wesley preached twice in his grandfather’s barn in Ireland. He was about eighty, speaking of a man two generations above him. Crookshank’s history of Irish Methodism and Curnock’s annotated Wesley journal both name the preaching places around Lurgan, Loughgall and Armagh city, and no Thompson is among them. No eighteenth-century Methodist registers survive for the area, so the story can never be confirmed or refuted. It is kept here as family tradition, labelled as such.',['386','363']]);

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
