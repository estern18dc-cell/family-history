const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

const SP='<i>The Scots Peerage</i>, ed. Sir James Balfour Paul, vol. V, the article \u201cLivingston, Viscount Kilsyth\u201d, pp. 183\u20137. '+
 '<a href="https://archive.org/details/scotspeeragefoun05pauluoft">archive.org</a>';

const nFirst=note('On the first laird: \u201cThe founder of the family of Livingston of Kilsyth was WILLIAM LIVINGSTON, <b>a younger son of Sir John Livingston of Callendar, who fell at Homildon Hill</b>\u2026 <b>by his second wife, Agnes, daughter of Sir James Douglas of Dalkeith</b>. '+
 'He got as his patrimony the lands of Wester Kilsyth, and from his maternal grandfather, Sir James Douglas, some lands near Dalkeith. He is also in his son\u2019s infeftment and other writs described as \u2018of Balcastell.\u2019 '+
 'He married <b>Elizabeth, daughter and co-heiress of William de Caldcotis</b>, with whom he got the lands of Graden in Berwickshire. For this marriage a papal dispensation was obtained 10 November 1421, the parties being within the third degree of consanguinity.\u201d '+
 'The exchequer rolls catch him twice: a payment of \u00a313 6s 8d towards repairing Dalkeith Castle in 1444\u20135, and in 1447\u20138 \u201ca gift of \u00a34, 8s. 11d. towards <b>the expense of his son\u2019s studies at Paris</b>.\u201d He died in 1459. '+SP);

const nEdw=note('On the second laird: \u201cEDWARD LIVINGSTON was infeft in lands in Dumfriesshire in 1456, and <b>in half of the lordship of Kilsyth on the west side of the bank of the Garvald, 20 April 1460, as son and heir of the deceased William Livingston of Balcastell</b>\u2026 '+
 'He died between 6 April 1482, when his name appears as a witness, and 1 October of the same year, when he is mentioned as the deceased Edward Livingston of Balcastell.\u201d '+
 'A manuscript pedigree in the Lyon Office marries him to a daughter of Thomas, Lord Erskine, but the Peerage will not have it: \u201c<b>proof is wanting</b>, and as his eldest son married a daughter of Lord Erskine\u2019s sister, there may be some confusion between them.\u201d '+SP);

const nFlod=note('On the third laird: \u201c<b>This Laird of Kilsyth fell at Flodden, 9 September 1513.</b> A service of his son and heir in the lands above-mentioned, dated 15 March 1513-14, bears that Alexander, Master of Livingston, gave seisin to his cousin William Livingston of Kilsyth, as son and heir of the late William Livingston of Kilsyth, '+
 '\u2018<b>qui obiit sub vexillo Regis in campo bellico apud Northumberland</b>\u2019\u201d \u2014 who died under the King\u2019s banner on the field of battle in Northumberland. '+
 'On his wife the Peerage sets three printed answers against each other and then settles it from the record: \u201cThere is great diversity of statement as to the wife of this William Livingston the elder. '+
 'Crawfurd\u2026 gives his wife as Janet, daughter of \u2026 Bruce of Airth. Douglas makes her Mary, daughter of Thomas, Lord Erskine, while the manuscript pedigree in the Lyon Office has Margaret Graham of the House of Montrose. '+
 '<b>Two entries in the Stirling MS. Protocols seem to settle the question</b>\u201d \u2014 a marriage agreement of 19 December 1480 between Thomas, Lord Erskine, and Christina, Lady Graham, on one side and Edward Livingston on the other, '+
 'for the marriage of Edward\u2019s heir William to <b>Elizabeth Graham</b>, Christina\u2019s daughter; and a lawsuit of 1 October 1482 in which William\u2019s procurator objected to Lord Erskine sitting as judge \u201cbecause he was suspect, <b>the said William having espoused the daughter of his sister</b>.\u201d '+SP);

const nHenry=note('A correction the Peerage makes to the older printed pedigrees, worth keeping because both of them are still quoted: \u201cBoth Douglas and Crawfurd give Sir Henry Livingston, Preceptor of Torphichen, as the second son of the first Laird of Kilsyth, '+
 'but <b>a tack of Temple lands by Sir Henry to his nephews William and Alexander, sons of his deceased \u2018dearest brother\u2019 William of Livingston of Balcastell</b>, dated 20 September 1461, makes it clear that <b>he was a brother of the first laird</b>.\u201d '+SP);

const nNoBarb=note('A negative from the fullest printed pedigree of the family. The Scots Peerage\u2019s Kilsyth article runs to some forty pages and names the daughters of each generation as it goes \u2014 '+
 '\u201cElizabeth, married to Gabriel Cunningham of Craigends\u201d, \u201cIsabel, married to John Campbell of Achinone\u201d, \u201cMargaret, married, first, to Ninian Bruce of Kinnaird\u201d, and so on. '+
 '<b>There is no Barbara anywhere in it in the right generation.</b> The only two Barbaras in the whole article belong to the eighteenth century: the second wife of the third Viscount and their daughter, both long after. '+SP);

/* --- the second laird, who was missing from this tree entirely --- */
P('edwardKilsyth',{n:'Edward Livingston, second Laird of Kilsyth',dates:'d. 1482',line:'l',lk:0,
 par:['TwmKilsyth1'],
 bio:'Second of the Kilsyth Livingstons, and the generation this tree used to leave out. He was infeft in lands in Dumfriesshire in 1456 and, on 20 April 1460, '+
 '\u201cin half of the lordship of Kilsyth on the west side of the bank of the Garvald\u2026 as son and heir of the deceased William Livingston of Balcastell\u201d{'+nEdw+'}. '+
 'Like his father he is styled of Balcastell as often as of Kilsyth, and in one deed of 1480 the clerk wrote Kilsithe, struck it out, and put Balcastell above it{'+nEdw+'}. '+
 'He died in the second half of 1482 \u2014 he witnessed a deed on 6 April and was called deceased on 1 October{'+nEdw+'}. '+
 'A manuscript pedigree in the Lyon Office gives him a daughter of Lord Erskine for a wife, but the Scots Peerage declines it: proof is wanting, and his son married a daughter of Lord Erskine\u2019s sister, '+
 'which is the likelier source of the story{'+nEdw+'}.'});

set('TwmKilsyth','par',['edwardKilsyth']);
set('TwmKilsyth','lk',0);
set('TwmKilsyth','bio','Killed at Flodden on 9 September 1513. The service of his heir the following March describes him as the man \u201cqui obiit sub vexillo Regis in campo bellico apud Northumberland\u201d \u2014 '+
 'who died under the King\u2019s banner on the field of battle in Northumberland, which is where the fiercest of the fighting was, around James IV{'+nFlod+'}. '+
 'He had been infeft in Kilsyth in 1483 and served heir to his father in Graden in Berwickshire in 1486, and spent part of the 1490s in a suit with James, third Lord Livingston, over Castleton and Balmalloch, '+
 'settled by letting Lord James hold them in heritage and William in feu-farm under him{'+nEdw+'}.\n\n'+
 'His wife took some sorting out, and the way it was done is worth repeating. Three printed pedigrees give three different women \u2014 Crawfurd a Janet Bruce of Airth, Douglas a Mary Erskine, '+
 'the Lyon Office manuscript a Margaret Graham of Montrose. Two entries in the Stirling protocol books settle it against all three: a marriage agreement of December 1480 betrothing him to '+
 '<b>Elizabeth Graham</b>, daughter of Christina, Lady Graham, and then a lawsuit of 1482 in which his own procurator objected to Lord Erskine judging the case \u201cbecause he was suspect, '+
 'the said William having espoused the daughter of his sister\u201d{'+nFlod+'}. A procedural objection, made for quite another reason, is what proves the marriage.\n\n'+
 'He was the third laird, and this tree used to attach him directly to the first. Edward, the second laird, stood between them{'+nEdw+'}.');

set('TwmKilsyth1','lk',0);
set('TwmKilsyth1','bio','Founder of the Livingstons of Kilsyth, a younger son of Sir John Livingston of Callendar \u2014 who fell at Homildon Hill \u2014 by his second wife Agnes, daughter of Sir James Douglas of Dalkeith{'+nFirst+'}. '+
 'He took Wester Kilsyth as his patrimony and some land near Dalkeith from his maternal grandfather, and in the writs he is as often \u201cof Balcastell\u201d as of Kilsyth{'+nFirst+'}. '+
 'He married Elizabeth, daughter and co-heiress of William de Caldcotis, and got the lands of Graden in Berwickshire with her; they were within the third degree of consanguinity and had a papal dispensation for it on 10 November 1421{'+nFirst+'}. '+
 'The exchequer rolls catch him twice in the 1440s, once taking \u00a313 6s 8d towards repairing the castle at Dalkeith, and once, in 1447\u20138, a gift of \u00a34 8s 11d \u201ctowards the expense of his son\u2019s studies at Paris\u201d{'+nFirst+'} \u2014 '+
 'which is a long way from the battlefield his father died on. He died in 1459, leaving three sons, Edward, William and Alexander{'+nFirst+'}.\n\n'+
 'Douglas and Crawfurd both make Sir Henry Livingston, Preceptor of Torphichen, his second son. He was not: a tack of Temple lands in 1461 has Sir Henry granting to his nephews William and Alexander, '+
 '\u201csons of his deceased dearest brother William of Livingston of Balcastell\u201d, so he was the first laird\u2019s brother{'+nHenry+'}.');

set('TbarbLiv','bio','Of the Kilsyth family of Livingstons \u2014 so a Livingston before she married one. Her son William followed his father into the parish of Monyabroch, which became Kilsyth.\n\n'+
 'The branch itself is real and well recorded: it begins with a younger son of Sir John Livingston of Callendar in the early fifteenth century and runs down through Edward, '+
 'through the William who was killed at Flodden under the King\u2019s banner, and on to the Viscounts of Kilsyth{'+nFirst+','+nFlod+'}. '+
 'What has not been found is any record placing her in it. The Scots Peerage\u2019s account of the family runs to some forty pages and names the daughters of each generation as it goes \u2014 '+
 'Elizabeth who married a Cunningham of Craigends, Isabel who married a Campbell, Margaret who married a Bruce of Kinnaird \u2014 and there is no Barbara in it in her generation at all{'+nNoBarb+'}. '+
 'The two Barbaras it does carry belong to the eighteenth century, long after her{'+nNoBarb+'}. '+
 'That is not proof against her \u2014 printed pedigrees drop daughters all the time, and she may have come from one of the cadet branches rather than the main line \u2014 but it does mean the connection rests on the family\u2019s own tradition and on nothing else that has been read here.');

PROOF.push(['TwmKilsyth','edwardKilsyth','ok','The Kilsyth succession: a generation this tree had left out',
 'This tree ran the William Livingston who fell at Flodden in 1513 straight up to the first Laird of Kilsyth, who died in 1459, while calling him the third laird \u2014 which cannot both be right. '+
 'The Scots Peerage gives the succession plainly: William the founder, died 1459; then Edward, infeft in half the lordship of Kilsyth in April 1460 \u201cas son and heir of the deceased William Livingston of Balcastell\u201d, dead by October 1482; '+
 'then William, who fell at Flodden. Edward has been inserted where he belongs.',[nFirst,nEdw,nFlod]]);

NEXT.push(['Barbara Livingston\u2019s own place in the Kilsyth family','The Scots Peerage\u2019s forty-page Kilsyth article names the daughters generation by generation and contains no Barbara in her generation. '+
 'If the tradition is right she most likely belonged to a cadet branch \u2014 Balcastell, Baldoran, Inchmahane or Jerviswood all throw off from this stem \u2014 rather than to the main line. '+
 'E. B. Livingston\u2019s <i>The Livingstons of Callendar and their Principal Cadets</i> (1887), which the Peerage cites, is the book to try next.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if((PEOPLE.TwmKilsyth.par||[])[0]==='TwmKilsyth1')bad.push('GUARD: Flodden laird still wired to the first laird');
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
console.log('people',Object.keys(PEOPLE).length,'| notes',Object.keys(NOTES).length,'| leads',NEXT.length,'|',(js.length/1024).toFixed(0)+'KB');
