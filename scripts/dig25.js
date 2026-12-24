const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['473']='The Scots Peerage, vol. v, “Livingston, Earl of Linlithgow,” pp. 424–426, citing Exchequer Rolls i. 581, ii. 128; Reg. Mag. Sig. i. no. 371; Fraser, The Lennox i. 243; and the Livingston Book, 12. https://archive.org/details/scotspeeragefoun05pauluoft';
NOTES['474']='Rev. John Livingston’s own Memoirs, as quoted in E. B. Livingston, The Livingstons of Livingston Manor (1910), pp. 27–28, with the family record in Appendix B, p. 539.';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const L=PEOPLE.TsirJohnCall.line;
if(!PL.rotterdam)PL.rotterdam=['Rotterdam, Holland',51.922,4.479];
if(!PL.edinburgh)PL.edinburgh=['Edinburgh, Midlothian',55.953,-3.189];

// --- Close the Callendar gap: Sir John as a younger son of the senior Sir William
add('TwmLairdCall',{n:'William Livingston of Callendar',dates:'d. by 1390?',line:L,rel:'Brother of the line’s ancestor',
 bio:'The eldest surviving son, and the Laird of Callendar between his father and his brother. He is identifiable from a single entry: the customars of Edinburgh, accounting on 30 November 1364, recorded £3 6s 8d paid by the King’s gift to “William of Levyngistoun de Kalenter” towards his father’s funeral — and it is the territorial designation in that entry, “de Kalenter,” that shows he had already succeeded. He probably died unmarried; when is not known, and Douglas’s claim that it was at the end of Robert II’s reign cites no proof. There is no evidence he was ever knighted.',bc:['473']});
PEOPLE.TwmLairdCall.par=['TsirWmLiv','TchristianCall'];
PEOPLE.TsirJohnCall.par=['TsirWmLiv','TchristianCall'];
PEOPLE.TsirJohnCall.lk=1;
PEOPLE.TsirJohnCall.bio=String(PEOPLE.TsirJohnCall.bio||'').replace('His own parentage is the weak joint in this pedigree: the older peerage writers made him son of the preceding Laird of Callendar, but the Scots Peerage judges it more probable that he was a younger brother, and leaves it there.','His own parentage was long the weak joint in this pedigree, and the Scots Peerage resolves it the other way from the older writers: they made him son of the preceding Laird, but the Peerage judges “it is more probable that he was a younger brother” — which makes him a younger son of the senior Sir William and Christian de Callendar, and closes what had looked like a ninety-year gap. One difficulty is noted and explained: a William of Livingston appears as uncle of Sir John’s son Archibald in a letter of curatory of 1400, after Sir John’s death, which the editor puts down to two brothers bearing the same Christian name — not unusual at the period.');
PEOPLE.TsirWmLiv.rel='';
PEOPLE.TsirWmLiv.dates='d. 1364';
PEOPLE.TsirWmLiv.bio=String(PEOPLE.TsirWmLiv.bio||'').replace('He stands at the head of this house, but the chain of descent from him to Sir Alexander, roughly ninety years later, is not given in the family history, so he is recorded here without a link rather than joined to it on a guess.','His death is datable from a small thing: on 30 November 1364 the customars of Edinburgh accounted for £3 6s 8d given by the King towards his funeral, paid to his son William. That son succeeded him and died unmarried; the Scots Peerage holds that Sir John, who succeeded next, was more probably a younger brother of that son than his heir — which makes Sir William the father of the line rather than a remote progenitor, and closes the gap that the family’s own history had left open.');
PEOPLE.TsirWmLiv.bc=[...new Set([...(PEOPLE.TsirWmLiv.bc||[]),'473'])];
PEOPLE.TchristianCall.rel='';
PROOF.push(['TsirJohnCall','TsirWmLiv','likely','Sir John Livingston’s father','Resolved, as far as the Scots Peerage will resolve it, in favour of the senior Sir William Livingston and Christian de Callendar. The older peerage writers made Sir John the son of the William who was Laird between them; the Peerage holds “it is more probable that he was a younger brother” of that William, which makes him Sir William’s son. The evidence behind the reconstruction is the Edinburgh customars’ payment of 30 November 1364 towards the senior Sir William’s funeral, made to a son styled “de Kalenter” and therefore already in possession, and the fact that that son probably died unmarried. The one awkward fact — a William of Livingston called uncle of Sir John’s son Archibald in 1400 — is explained by two brothers of the same name. Marked likely, not confirmed: it is the best reading of charter and exchequer evidence rather than a statement in a record.',['473']]);

// --- The Fleming family of Edinburgh
PEOPLE.TbarthF.n='Bartholomew Fleming';
PEOPLE.TbarthF.dates='d. 1624';
PEOPLE.TbarthF.bio='A merchant in Edinburgh, “of most worthy memory,” as his son-in-law wrote of him. His brothers were John Fleming, also a merchant in Edinburgh, and the Rev. James Fleming, minister at Bathans. He died at London in 1624, and the manner of his burial is the point: he was laid “hard by Mr. John Welsh,” and these two alone, for a long time, “had been solemnly buried without the Service Book.” To be buried without the Book of Common Prayer in London in 1624 was a last act of Presbyterian refusal, and it was done for him deliberately. The head of his family at that time was the Earl of Wigton, who came to his daughter’s wedding with his eldest son Lord Fleming.';
PEOPLE.TbarthF.bc=[...new Set([...(PEOPLE.TbarthF.bc||[]),'474'])];
PEOPLE.TmarionH.n='Marion Hamilton';
PEOPLE.TmarionH.bio='“A rare godly woman,” in her son-in-law’s words, and one of four sisters who all married into the same world: Elizabeth to the Rev. Richard Dickson, minister at the West Church of Edinburgh and then at Kinneil; Barbara to John Mein, merchant in Edinburgh; and Beatrix to the Rev. Robert Blair, minister of Bangor. That last marriage is why this family exists at all in America — Blair was John Livingston’s close friend, and it was his introduction that brought about the match with Marion’s daughter.';
PEOPLE.TmarionH.bc=[...new Set([...(PEOPLE.TmarionH.bc||[]),'474'])];
PEOPLE.TjanetF.dates='1613–1694';
PEOPLE.TjanetF.bio=String(PEOPLE.TjanetF.bio||'')+' Born at Edinburgh on 16 November 1613, the eldest daughter of Bartholomew Fleming. Her husband’s account of the courtship is one of the oddest things in this archive: he never once names her in his memoirs, and it took him “nine months seeking a direction from God anent that business” before he could make up his mind. Even after the wedding it was above a month before the cautious minister could honestly admit he had attained “the proper marriage affection” for her — though he conceded that “she was for personal endowments beyond many of her equals,” and that once he had the affection he had “the greater difficulty to moderate it.” They married at the West Church, Edinburgh, on 23 June 1635, his own father officiating, with the Earl of Wigton and Lord Fleming present — and with reports going about that the Chancellor had ordered the bridegroom’s arrest and that the macers were out looking for him. She outlived him by twenty-one years, dying at Rotterdam on 13 February 1693/4, and was buried in the French Church there. Of their fourteen children, ten died before their parents.';
PEOPLE.TjanetF.bc=[...new Set([...(PEOPLE.TjanetF.bc||[]),'474'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1364.91,'30 Nov 1364','The King pays for Sir William Livingston’s funeral','£3 6s 8d, accounted by the customars of Edinburgh and paid to his son William “de Kalenter” — the designation that shows the son had already succeeded, and the entry that dates the father’s death.',['TsirWmLiv','TwmLairdCall'],'edinburgh',['473']);
E(1624,'1624','Bartholomew Fleming is buried in London without the Service Book','Laid beside Mr John Welsh. These two alone, for a long time, had been “solemnly buried without the Service Book” — a last Presbyterian refusal, carried out for him.',['TbarthF'],null,['474']);
E(1635.48,'23 Jun 1635','John Livingston marries Janet Fleming','At the West Church, Edinburgh, his own father officiating, the Earl of Wigton and Lord Fleming present — and the Chancellor’s macers reportedly out looking for the bridegroom. It had taken him nine months of seeking direction from God to propose.',['TrevJohn','TjanetF','TbarthF'],'edinburgh',['474']);
E(1694.12,'13 Feb 1694','Janet Fleming dies at Rotterdam','Buried in the French Church. She had outlived her husband by twenty-one years and ten of her fourteen children.',['TjanetF'],'rotterdam',['474']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['TalexFalkirk','TalexFalkirk','likely','Alexander Livingston, portioner of Falkirk','Not found. Neither the Scots Peerage’s Linlithgow and Kilsyth articles nor E. B. Livingston’s Livingstons of Livingston Manor mentions a portioner of Falkirk of that name — the phrase does not occur in either book. A portioner held a share of a divided feu, so he was a small landholder rather than a laird, and men at that level appear in sasines, testaments and kirk session records rather than in peerages. The Register of Sasines for Stirlingshire and the Edinburgh and Stirling commissary testaments are where he would be, and neither is reachable from here.',['473']]);
PROOF.push(['TbarbLiv','TbarbLiv','likely','Barbara Livingston’s own generation','Still not placed. Her branch is traced — the Kilsyth Livingstons, from William the first laird — but neither the Scots Peerage’s account of the Kilsyth lairds nor the Livingston Manor history names her among their children, and searching both books for her forename turns up only other Barbaras of later generations. The Kilsyth Charters, which the Peerage cites, and the Stirling commissary testaments would be the places to look.',['469']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
let md=0;(function w(i,d){md=Math.max(md,d);(PEOPLE[i].par||[]).forEach(q=>w(q,d+1))})('emmett',0);
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'depth',md,'openends',[...anc].filter(k=>!(PEOPLE[k].par||[]).length).length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
