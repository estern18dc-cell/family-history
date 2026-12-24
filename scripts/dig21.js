const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['462']='Edwin Brockholst Livingston, The Livingstons of Livingston Manor (New York, 1910), preface pp. v–viii, quoting W. B. Cook of Stirling in The Scots Peerage, ed. Sir James Balfour Paul, vol. v, p. 435 and note 4, and the Stirling Town Council records: “13 October 1547, arrestment of goods of deceased Mr. James Livingston, brother to Alexander, Lord Livingston, for behoof of his creditors.” https://archive.org/details/livingstonsofliv00newy';
NOTES['463']='E. B. Livingston, The Livingstons of Livingston Manor (1910), p. 230, listing the children of Judge Robert R. Livingston.';
NOTES['464']='E. B. Livingston, The Livingstons of Livingston Manor (1910), on the Articles of Agreement of 10 October 1695 between Lord Bellomont, Robert Livingston and Captain William Kidd for the fitting out of the Adventure Galley.';
if(!PL.callendar)PL.callendar=['Callendar, Falkirk, Stirlingshire',56.000,-3.771];
if(!PL.pinkie)PL.pinkie=['Pinkie Cleuch, Musselburgh, Midlothian',55.939,-3.040];
if(!PL.quebec)PL.quebec=['Quebec City, Canada',46.813,-71.208];
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const L=PEOPLE.TalexLiv.line;

// --- Two generations above Monyabroch
add('TmagJames',{n:'Magister James Livingston',dates:'d. 1547',line:L,lk:1,
 bio:'Killed at Pinkie on 10 September 1547 — the “Black Saturday” of Scottish annals, where Thomas the Rhymer had prophesied that “much gentil bluid” would be spilt. He was a younger son of the fourth Lord Livingston of Callendar, and for three centuries he was a blank in this pedigree: genealogists knew a son had fallen at Pinkie but not his name, and some queried it as “Robert?” The Scots Peerage of 1908 supplied it from the Stirling burgh records, which carry an arrestment dated 13 October 1547 “of goods of deceased Mr. James Livingston, brother to Alexander, Lord Livingston, for behoof of his creditors.” The date is the month after the battle, when the English army had withdrawn and the defeated Scots had leisure to settle their dead men’s affairs. And the inventory of the seized goods is what makes it more than a coincidence of timing: among them were a camp-bed and quarrels — crossbow bolts — which is the estate of a man who had gone to war.',
 bc:['462']});
add('Twm4Lord',{n:'William, fourth Lord Livingston of Callendar',line:L,lk:1,
 bio:'Head of the Scottish house of Callendar, and the point at which this line joins a family already four centuries old — a Livingston held a safe conduct from Edward III of England in 1347, and Sir Alexander Livingston of Callendar had custody of the boy James II. He had three sons: Alexander, who succeeded as fifth lord and fathered the sixth; James, who fell at Pinkie; and a second William. The two younger were unknown to any genealogist until 1908. The link down to the rectory at Monyabroch is not a guess about social plausibility but about patronage: the living was in the family’s gift, it had been held before the Reformation by a son of the fourth Lord Erskine, and it was William the sixth Lord — grandson of this man, and son of the guardian of the infant Mary, Queen of Scots — who presented Alexander Livingston to it, having succeeded to the barony “cum advocatione et donatione ecclesie de Monyabro” in 1551.',
 bc:['462']});
PEOPLE.TmagJames.par=['Twm4Lord'];
PEOPLE.TalexLiv.par=['TmagJames'];
PEOPLE.TalexLiv.bio=String(PEOPLE.TalexLiv.bio||'').replace('By the family’s own tradition he was a grandson of Lord Livingston, and his father was killed at the battle of Pinkie in 1547.','The family tradition — that he was a grandson of Lord Livingston and that his father fell at Pinkie in 1547 — turns out to be right, and his father now has a name. Rev. John Livingston wrote in his autobiography that his own great-grandfather had been killed at Pinkie; the Scots Peerage of 1908 then found in the Stirling burgh records an arrestment, a month after the battle, of the goods of “deceased Mr. James Livingston, brother to Alexander, Lord Livingston,” whose inventory included a camp-bed and crossbow bolts. That is the father: Magister James Livingston, a younger son of the fourth Lord Livingston of Callendar. The patronage fits too — the living of Monyabroch was in the family’s gift, and it was William the sixth Lord who presented him to it.');
PEOPLE.TalexLiv.bc=[...new Set([...(PEOPLE.TalexLiv.bc||[]),'462'])];

// --- Gertrude's siblings: the famous generation
const sib=(id,n,dates,rel,bio)=>add(id,{n,dates,line:L,rel,par:['TjudgeRRL','TmargBeek'],bio,bc:['463']});
sib('TchancellorRRL','Chancellor Robert R. Livingston','1746–1813','Gertrude’s brother',
 'Gertrude’s eldest brother, and the most consequential man this family produced. He sat on the committee of five that drafted the Declaration of Independence, though he was recalled to New York before he could sign it. As Chancellor of the State of New York he administered the oath of office to George Washington at the first inauguration in 1789. He was Secretary for Foreign Affairs from 1781 to 1783 and a member of the New York ratifying convention of 1788. As Minister to France from 1801 to 1803 he negotiated the Louisiana Purchase, which doubled the territory of the United States, and it was in Paris that he met Robert Fulton — the two went into partnership, and the steamboat that made the first commercial run up the Hudson in 1807 was named Clermont after this family’s estate. He could not take a field commission in 1775, which is why his cousin Henry was promoted in his place.');
sib('ThenryBeekL','Col. Henry Beekman Livingston','1750–1831','Gertrude’s brother',
 'Colonel of the Fourth New York Line, who fought at Saratoga.');
sib('TjohnRL','John R. Livingston','1755–1851','Gertrude’s brother',
 'Major of militia and an army agent during the Revolution.');
sib('TjanetMont','Janet Livingston','1743–1828','Gertrude’s sister',
 'Married General Richard Montgomery, who was killed leading the assault on Quebec on 31 December 1775 — the first American general to die in the Revolution, and mourned as a martyr on both sides of the Atlantic. She was widowed within two years of her wedding and never remarried, living another fifty-three years.');
sib('TmargTill','Margaret Livingston','1749–1823','Gertrude’s sister',
 'Married Dr. Thomas Tillotson of the American army, afterwards Secretary of State of New York.');
sib('TalidaArm','Alida Livingston','1761–1822','Gertrude’s sister',
 'Married General John Armstrong, who served as Minister to France and as Secretary of War during the War of 1812 — in office when the British burned Washington.');
PEOPLE.TgertrudeL.bio='One of seven, and the company she kept at family dinners is worth setting out. Her eldest brother was Chancellor Robert R. Livingston, who helped draft the Declaration of Independence her father-in-law signed, swore in George Washington, and bought Louisiana. Her sister Janet married General Richard Montgomery, killed at Quebec on the last day of 1775. Her sister Alida married General John Armstrong, Secretary of War when the British burned Washington; her sister Margaret married Dr. Thomas Tillotson, Secretary of State of New York. Her brother Henry Beekman Livingston was a colonel at Saratoga. She herself married General Morgan Lewis, who became Governor of New York, and their only child Margaret married a distant Livingston cousin, which is how the two branches of this family come back together in your own line.';
PEOPLE.TgertrudeL.bc=[...new Set([...(PEOPLE.TgertrudeL.bc||[]),'463'])];
PEOPLE.TrobElder.bio=String(PEOPLE.TrobElder.bio||'')+' He also had a hand in creating the most famous pirate in the English-speaking world, which the family’s own genealogy sets out without embarrassment. It was Livingston who recommended William Kidd to Lord Bellomont as “a responsible person, and one to be trusted in such a command” — a man of fair means with a wife and child in New York, and, decisively, a brother Scot. On 10 October 1695 Livingston drew up the Articles of Agreement with his own hand, by which Bellomont on behalf of himself and his fellow subscribers, and Livingston and Kidd on the other side, settled the terms for fitting out the Adventure Galley. Bellomont was to take four fifths of any profit; Livingston and Kidd were to divide the remaining fifth between them. Livingston and Kidd were also bound jointly and severally to refund Bellomont’s advances by 25 March 1697 if the voyage took nothing — “the danger of the seas and enemy, and mortality of the said Captain Kidd always excepted.”';
PEOPLE.TrobElder.bc=[...new Set([...(PEOPLE.TrobElder.bc||[]),'464'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1547.69,'10 Sep 1547','Magister James Livingston falls at Pinkie','“At Pinkie Cleuch there shall be spilt / Much gentil bluid that day.” His creditors arrested his goods a month later, and the inventory — a camp-bed, crossbow bolts — is what identifies him three and a half centuries on.',['TmagJames'],'pinkie',['462']);
E(1551,'1551','The sixth Lord succeeds to Callendar','“Cum advocatione et donatione ecclesie de Monyabro” — with the right to present a rector to Monyabroch, which he gave to his kinsman Alexander Livingston.',['Twm4Lord','TalexLiv'],'callendar',['462']);
E(1695.77,'10 Oct 1695','Robert Livingston draws up Captain Kidd’s contract','In his own hand: the Articles of Agreement for the Adventure Galley, Bellomont taking four fifths of any profit and Livingston and Kidd splitting the rest.',['TrobElder'],null,['464']);
E(1775.99,'31 Dec 1775','Richard Montgomery is killed at Quebec','Gertrude’s brother-in-law, and the first American general to fall in the Revolution. Her sister Janet was widowed within two years of the wedding and never remarried.',['TjanetMont'],'quebec',['463']);
E(1789.3,'30 Apr 1789','The Chancellor swears in Washington','Gertrude’s eldest brother administered the oath of office at the first presidential inauguration.',['TchancellorRRL'],null,['463']);
E(1803.3,'1803','The Chancellor buys Louisiana','As Minister to France he negotiated the purchase that doubled the size of the United States. In Paris he also met Robert Fulton; their steamboat was named for this family’s estate at Clermont.',['TchancellorRRL'],null,['463']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['TalexLiv','TmagJames','likely','The rector of Monyabroch’s father','Magister James Livingston, a younger son of the fourth Lord Livingston of Callendar, killed at Pinkie in 1547. Three strands meet. Rev. John Livingston wrote in his own autobiography that his great-grandfather fell at Pinkie. The Scots Peerage of 1908, working from records an earlier generation of genealogists had not seen, found that the fourth Lord had two younger sons previously unknown, one of them a Mr. James, and produced the Stirling burgh arrestment of 13 October 1547 — a month after the battle — against the goods of “deceased Mr. James Livingston, brother to Alexander, Lord Livingston,” whose inventory held a camp-bed and crossbow bolts. And the patronage of Monyabroch lay with this family: it had been held before the Reformation by a son of the fourth Lord Erskine, and William the sixth Lord presented Alexander Livingston to it after succeeding to the barony with the right of presentation in 1551. Marked likely rather than confirmed because no document says in terms that Alexander was James’s son; the case is cumulative, but it is built from records rather than from tradition, and it was constructed before the confirming evidence was found.',['462']]);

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
