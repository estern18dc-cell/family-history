const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['468']='The Scots Peerage, ed. Sir James Balfour Paul, vol. v (Edinburgh, 1908), “Livingston, Earl of Linlithgow,” pp. 425–426, citing Exchequer Rolls iii. 539, 559; Acta Parl. Scot. i. 572; the Cartulary of Cambuskenneth, 259. https://archive.org/details/scotspeeragefoun05pauluoft';
NOTES['469']='The Scots Peerage, vol. v, “Livingston, Viscount Kilsyth,” pp. 183–185, citing Fraser’s The Lennox i. 401; Robertson’s Index 38, 25; Reg. Mag. Sig., fol. vol. 22, 12; the Kilsyth Charters; Exch. Rolls v. 180–181, 313.';
if(!PL.homildon)PL.homildon=['Homildon Hill, Northumberland',55.549,-2.038];
if(!PL.kilsyth)PL.kilsyth=['Kilsyth, Stirlingshire',55.979,-4.057];
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const L=PEOPLE.TsirAlexCall.line;

add('TsirJohnCall',{n:'Sir John Livingston of Callendar',dates:'d. 1402',line:L,
 bio:'Killed at the battle of Homildon Hill on 14 September 1402. He had come into the family estates before his second marriage in 1381 and was knighted between that year and February 1390, when he appears with the title arbitrating a dispute between the Abbot of Cambuskenneth and William Fentoun. In January 1399 Parliament named him to the council of the Duke of Rothesay, the King’s Lieutenant, and he was one of the barons whose loyalty the Crown kept up by annuities out of the royal exchequer. In the first fortnight of July 1402 — two months before he was killed — he audited the accounts of the customars and bailies, and then those of the Duke of Albany as Chamberlain of Scotland. His own parentage is the weak joint in this pedigree: the older peerage writers made him son of the preceding Laird of Callendar, but the Scots Peerage judges it more probable that he was a younger brother, and leaves it there.',bc:['468']});
add('TmenteithDau',{n:'A daughter of John Menteith of Kerse',line:L,
 bio:'Sir John Livingston’s first wife, and the mother of the Keeper of James II. Her given name is not recorded anywhere — she is known only as a daughter of John Menteith of Kerse, which is how the Scots Peerage has her. Four sons came of the marriage: Sir Alexander who succeeded, Robert who founded the Livingstons of Westquarter and Kinnaird, John who founded those of Barnton, and James, who turns up in 1416 dodging the customs of Linlithgow on an export of wool.',bc:['468']});
add('TjohnMent',{n:'John Menteith of Kerse',line:L,bio:'Of Kerse, in Stirlingshire. His daughter’s name has not survived, but her sons founded three branches of the Livingston family.',bc:['468']});
PEOPLE.TmenteithDau.par=['TjohnMent'];
PEOPLE.TmenteithDau.sp=['TsirJohnCall'];
PEOPLE.TsirJohnCall.sp=['TmenteithDau'];
PEOPLE.TsirAlexCall.par=['TsirJohnCall','TmenteithDau'];
PEOPLE.TsirAlexCall.bio=String(PEOPLE.TsirAlexCall.bio||'').replace('Above him the house runs back to Sir William Livingston, who married the heiress of Callendar and so brought that name and those arms into the family — but the generations between the two are not set out in this source, and are not guessed at here.','His father was Sir John Livingston of Callendar, killed at Homildon Hill in 1402, and his mother a daughter of John Menteith of Kerse whose given name is lost. Above his father the descent becomes uncertain, and the Scots Peerage says so plainly rather than papering over it.');
PEOPLE.TsirAlexCall.bc=[...new Set([...(PEOPLE.TsirAlexCall.bc||[]),'468'])];

add('TchristianCall',{n:'Christian de Callendar',line:L,rel:'The heiress who brought in the name',sp:['TsirWmLiv'],
 bio:'Daughter and heiress of Sir Patrick Callendar, and the reason this family is called of Callendar at all. Her father had forfeited the lands for adhering to the cause of Baliol; she married Sir William Livingston, who had a grant of Callendar from David II, and then — at the instance of Sir Robert Erskine, the King “remembering the connection of the Callendars with Kilsyth, and considering that it would be only an act of justice to restore the lands of Christian de Callendar and her husband as the representatives of that family” — a charter of Kilsyth too, dated 13 October 1362. Her paternal arms, a bend between six billets, were quartered with the Livingston cinquefoils from then on.',bc:['469']});
add('TsirPatCall',{n:'Sir Patrick Callendar',line:L,rel:'Father of the heiress',
 bio:'He forfeited the lands of Kilsyth for taking Baliol’s side, and they passed out of the family to Robert de Vail, whose daughter and heiress died unmarried in England, so that they fell to the Crown — from which his own daughter and her husband recovered them in 1362.',bc:['469']});
PEOPLE.TchristianCall.par=['TsirPatCall'];
PEOPLE.TsirWmLiv.sp=['TchristianCall'];
PEOPLE.TsirWmLiv.bio=String(PEOPLE.TsirWmLiv.bio||'').replace('He married the heiress of the Callendar estates, which is why his descendants quartered her father’s arms — a bend between six billets — with the three cinquefoils of Livingston.','He married Christian, daughter and heiress of Sir Patrick Callendar, which is why his descendants quartered her father’s arms — a bend between six billets — with the three cinquefoils of Livingston, and he had from David II a grant of Callendar and, by a charter of 13 October 1362, of Kilsyth.');
PEOPLE.TsirWmLiv.rel='Ancestor, one or two generations above Sir John';
PEOPLE.TsirWmLiv.bc=[...new Set([...(PEOPLE.TsirWmLiv.bc||[]),'469'])];

add('TwmKilsyth1',{n:'William Livingston, first Laird of Kilsyth',dates:'d. 1459',line:L,rel:'Founder of the Kilsyth branch',
 bio:'Founder of the Livingstons of Kilsyth, and a half-brother of the Keeper of James II — a younger son of Sir John Livingston of Callendar by his second wife Agnes, daughter of Sir James Douglas of Dalkeith. He took Wester Kilsyth as his patrimony and some land near Dalkeith from his maternal grandfather, and in his son’s writs he is styled “of Balcastell.” He married Elizabeth, daughter and co-heiress of William de Caldcotis, bringing in the lands of Graden in Berwickshire; a papal dispensation was needed, granted 10 November 1421, the pair being within the third degree of consanguinity. In 1447 the exchequer gave him £4 8s 11d towards the expense of his son’s studies at Paris. He left three sons, Edward, William and Alexander.',bc:['469']});
PEOPLE.TwmKilsyth1.par=['TsirJohnCall'];
PEOPLE.TwmKilsyth.par=['TwmKilsyth1'];
PEOPLE.TbarbLiv.bio=String(PEOPLE.TbarbLiv.bio||'')+' And the branch itself is now traced: the Kilsyth Livingstons descend from William, first Laird of Kilsyth, who was a half-brother of the Keeper of James II — a younger son of Sir John Livingston of Callendar by Agnes Douglas of Dalkeith. So her family and her husband’s converge on the same man two centuries earlier, which is one reason a Livingston marrying a Livingston was unremarkable.';
PEOPLE.TbarbLiv.bc=[...new Set([...(PEOPLE.TbarbLiv.bc||[]),'469'])];
PEOPLE.TalexLiv.bio=String(PEOPLE.TalexLiv.bio||'')+' There is a long symmetry in his holding this particular parish. A carucate and a half of the lands of Kilsyth, together with the patronage of the church of Moniabrochd, formed part of the dowry of Eva, sister of Maldouen Earl of Lennox, on her marriage to Malcolm son of Duncan; through her son Alwin, Thane of Callendar, they passed to the Callendars, and through Christian de Callendar’s marriage into this family. The right to appoint a rector of Monyabroch travelled four centuries and two surnames before it was used to appoint him.';
PEOPLE.TalexLiv.bc=[...new Set([...(PEOPLE.TalexLiv.bc||[]),'469'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1362.78,'13 Oct 1362','Christian de Callendar recovers Kilsyth','Her father had forfeited it for Baliol’s cause. The King restored it to her and her husband “as the representatives of that family,” and her arms were quartered with theirs from then on.',['TchristianCall','TsirWmLiv','TsirPatCall'],'kilsyth',['469']);
E(1381.62,'15 Aug 1381','Sir John Livingston contracts his second marriage','To Agnes, daughter of Sir James Douglas of Dalkeith. Their son William founded the Livingstons of Kilsyth — which is how the two Livingston families that met at Monyabroch in 1561 are both descended from this one man.',['TsirJohnCall','TwmKilsyth1'],null,['468','469']);
E(1402.7,'14 Sep 1402','Sir John Livingston is killed at Homildon Hill','Two months after auditing the accounts of the Duke of Albany as Chamberlain of Scotland.',['TsirJohnCall'],'homildon',['468']);
E(1421.86,'10 Nov 1421','A papal dispensation for the first Laird of Kilsyth','He and Elizabeth de Caldcotis stood within the third degree of consanguinity, so Rome had to be asked.',['TwmKilsyth1'],'kilsyth',['469']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['TsirAlexCall','TsirJohnCall','ok','The Keeper of James II’s father','Sir John Livingston of Callendar, killed at Homildon Hill on 14 September 1402. The Scots Peerage sets out his issue directly: by his first wife, a daughter of John Menteith of Kerse, he had four sons of whom the first is “SIR ALEXANDER, who succeeded,” the others founding the Livingstons of Westquarter and Kinnaird, of Barnton, and the James who evaded the Linlithgow wool customs in 1416. This is a succession recorded in the peerage from charter and exchequer evidence, not an inference.',['468']]);
PROOF.push(['TsirJohnCall','TsirJohnCall','likely','Sir John Livingston’s own parentage is unsettled','Here the descent genuinely stops being certain, and the Scots Peerage is the authority for saying so: the older peerage writers made Sir John the son of the preceding Laird of Callendar, but the Peerage holds “it is more probable that he was a younger brother.” A difficulty is noted either way — a William of Livingston is named as uncle of Sir John’s son Archibald in a letter of curatory of 1400, which the editor explains by two brothers bearing the same Christian name, not unusual then. Sir William Livingston and Christian de Callendar are therefore placed one or two generations above Sir John rather than joined to him, and the exact step is left open.',['468','469']]);
PROOF.push(['TbarbLiv','TwmKilsyth1','likely','Barbara Livingston’s branch','The Kilsyth Livingstons, which the family history says she came from, are now traced to their founder: William, first Laird of Kilsyth, who died in 1459, a younger son of Sir John Livingston of Callendar by his second wife Agnes Douglas of Dalkeith, and so a half-brother of the Keeper of James II. That places her branch and her husband’s on the same stem two centuries before they married. Her own position within the branch is still not shown by any record, so the branch is likely and the particular generation unknown.',['469']]);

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
