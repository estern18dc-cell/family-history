const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;

NOTES['388']='Appletons’ Cyclopædia of American Biography, ed. Wilson and Fiske (1889), vol. VI, p. 96, for Alexander Thomson, his father Archibald, his apprenticeship to his uncle Andrew the sickle-maker, and — in the same entry — his son William the surgeon. https://archive.org/details/appletonscyclo06wilsrich';
NOTES['389']='Howard A. Kelly and Walter L. Burrage, American Medical Biographies (1920), pp. 1144–45: “William Thomson was born in Chambersburg, Pennsylvania, January 28, 1833, one of the three sons of Alexander Thomson, judge of the Sixteenth Judicial District of the State, and Jane Graham.” The same pages carry his war service and his bibliography.';
NOTES['390']='History of Bedford, Somerset and Fulton Counties, Pennsylvania (1884), p. 210, in the chapter on the Bedford bar: Alexander Thomson’s two marriages, the division of his children between them, and his nephew and law pupil Thomas A. Hendricks. https://archive.org/details/historyofbedford00hist';
NOTES['391']='Biographical Directory of the United States Congress, entry T000227, and the Pennsylvania House of Representatives official member biography, ID 9975, for Alexander Thomson’s terms and his judicial commission. https://bioguide.congress.gov/search/bio/T000227';
NOTES['392']='Samuel P. Bates, History of Franklin County, Pennsylvania (1887), pp. 598–99 and the Covenanter chapter: Alexander Thomson the elder sailing from Greenock in July 1771, landing at Boston that September, buying 500 acres in 1773 on the site of the village of Scotland, which is named for him, and hosting the general meeting of 1795. https://archive.org/details/historyoffrankli00bate';
NOTES['393']='FamilySearch public pages for William Edward George (KCL4-YMV) and Hannah A. Poole (K6QS-H1L), with the Swarthmore Friends Historical Library finding aid for the George family papers, RG5/170, describing Welsh Quakers of the Welsh Tract who came from Wales in 1708. Kelly and Burrage independently call Rebecca’s people “a well-known family of Friends then living on the original grant of land from William Penn to their ancestor.” https://ancestors.familysearch.org/en/KCL4-YMV/x';

const addPL=(k,v)=>{if(!PL[k])PL[k]=v};
addPL('scotlandpa',['Scotland, Franklin County, Pennsylvania',39.986,-77.586]);
addPL('chambersburg',['Chambersburg, Pennsylvania',39.938,-77.661]);
addPL('greenock',['Greenock, Renfrewshire',55.948,-4.761]);
addPL('merion',['Merion, Pennsylvania',40.003,-75.254]);

const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[],lk:0,line:'tm'},o)};

add('TarchTh',{n:'Archibald Thomson',dates:'of Scotland, Pennsylvania',rel:'Your 6th great-grandfather',
 par:['TimmAlexTh'],sp:[],lk:1,
 bio:'A soldier of the Revolution, and the builder of the Scotland Mill in Franklin County. Appletons’ names him as Alexander’s father outright. He and his wife both died while their son was still a child, which is how the boy came to be apprenticed to an uncle. His own father is given here as the immigrant Alexander, which fits the generations and the place but is not stated in any document I have seen.',
 bc:['388','392']});
add('TimmAlexTh',{n:'Alexander Thomson',dates:'the immigrant, 1771',rel:'Your 7th great-grandfather',lk:1,
 bio:'He sailed from Greenock in July 1771 with his family and landed at Boston on 10 September. The plan had been to join a Scots colony in Caledonia County, Vermont; he chose the Kittatinny valley in Pennsylvania instead, and in 1773 bought five hundred acres taking in the site of the village now called Scotland, which is named for him. He was a leading Reformed Presbyterian — a Covenanter — and his house became the religious centre of a wide district; the general meeting of September 1795 that organised eight Covenanter societies across the valley was held there. One son was the sickle-smith who taught the trade in the village, another built the mill.',
 bc:['392']});
PEOPLE.TalexT.par=['TarchTh'];
PEOPLE.TalexT.n='Hon. Alexander Thomson';
PEOPLE.TalexT.dates='1788–1848';
PEOPLE.TalexT.lk=0;
PEOPLE.TalexT.bio='Born at the village of Scotland in Franklin County on 12 January 1788, and orphaned young. At fifteen he was apprenticed to his uncle Andrew Thomson, a sickle-maker, and taught himself Latin, Greek and English literature in the intervals of the trade — well enough that the Rev. Mr Grier, whose son became a justice of the Supreme Court, took him on as a tutor. He went to Bedford to teach and read law, sat in the Pennsylvania House in 1823–24, and then in the United States House of Representatives from December 1824 until he resigned on 1 May 1826. On 25 June 1827 he was commissioned president judge of the Sixteenth Judicial District — Franklin, Bedford and Somerset — and he held a professorship in the law school attached to Marshall College at Chambersburg, which he had much to do with founding. He married twice: Abigail Blythe of Bedford in 1817, and after her death Jane Graham of Stoystown. His nephew and law pupil Thomas A. Hendricks became Vice-President of the United States. He died suddenly of a stroke at Chambersburg on 2 August 1848 and lies in the Falling Spring Presbyterian churchyard there.';
PEOPLE.TalexT.bc=['388','390','391','392','367'];
PEOPLE.TjaneGr.dates='c. 1804–1883';
PEOPLE.TjaneGr.lk=0;
PEOPLE.TjaneGr.bio='Of Stoystown in Somerset County, and Alexander’s second wife — three separate printed sources name her as William’s mother, so the link is firm even though the marriage record has not been found. Her own father is another matter. She is called a daughter of “General Graham of Stoystown,” but no Graham of that rank appears in the county history, and the only Graham recorded at Stoystown is George Graham, who kept its first tavern. Her eldest son was named George Graham Thomson, and a grandson Archibald Graham Thomson; under Scots naming custom that points at a George, but it is a pointer, not a proof.';
PEOPLE.TjaneGr.bc=['388','389','390'];
PEOPLE.TdrWmT.dates='1833–1907';
PEOPLE.TdrWmT.lk=0;
PEOPLE.TdrWmT.bio='Born at Chambersburg on 28 January 1833 — FamilySearch says 1832 and puts it in the wrong county, but Appletons’, published while he was alive, and his medical biography both give 1833 and Chambersburg. He took his degree at Jefferson Medical College in 1855 and settled as a country doctor at Merion, where he met his wife. He went into the regular army as an assistant surgeon in 1861, served through the Peninsula campaign, and was at Antietam as chief of staff to Jonathan Letterman, the medical director who reorganised army medicine; he received the thanks of President Lincoln for his work after South Mountain, devised the brigade-supply and division-hospital systems that the War Department then extended to every army, and by 1864 was medical inspector of the Department of Washington with more than twenty-three thousand hospital beds under him. Afterwards he and William Norris were the first to make wet-collodion negatives through a microscope, and that photography drew him into optics and then into eyes. He published with S. Weir Mitchell on reading brain tumours off the retina with an ophthalmoscope — the first such diagnosis in Philadelphia was his — served Wills Eye Hospital from 1868 and Jefferson from 1873, and was made full professor of ophthalmology in 1895. His “colour stick,” forty numbered worsteds on hooks, was the basis of the system the Pennsylvania Railroad adopted in 1880 to test its men for colour blindness; it found 4.2 per cent of them colour-blind, and a foreman could work it in three minutes.';
PEOPLE.TdrWmT.bc=['388','389','366'];
PEOPLE.TrebeccaG.par=['TwmEdGeorge','ThannahPoole'];
PEOPLE.TrebeccaG.bio='Born in Philadelphia on 17 March 1837 into a family of Friends, and married to William Thomson there on 5 November 1857. Her people were Welsh Quakers of the Welsh Tract — Kelly and Burrage say they were still living on the original grant of land from William Penn to their ancestor, and the Swarthmore archives describe a George family that came from Wales in 1708 and settled in Blockley. Her father’s recorded places line up with that family at every point, which is why her parents are given here as likely rather than guessed.';
PEOPLE.TrebeccaG.bc=['393','389','366'];
add('TwmEdGeorge',{n:'William Edward George',dates:'1788–1863',rel:'Your 5th great-grandfather',lk:1,line:'gq',sp:['ThannahPoole'],
 bio:'Born in Radnor Township in Chester County and died in Merion Township, buried at Merion Station. A Welsh Quaker of the Welsh Tract; he married Hannah Poole at Wilmington in March 1833.',bc:['393']});
add('ThannahPoole',{n:'Hannah A. Poole',dates:'1798–1873',rel:'Your 5th great-grandmother',lk:1,line:'gq',sp:['TwmEdGeorge'],
 bio:'Of Wilmington in Delaware, from a well-recorded family of Delaware Quakers, and married to William Edward George there on 23 March 1833.',bc:['393']});
add('TfrankTh',{n:'Frank Thomson',dates:'1841–1899',rel:'Brother of your 4th great-grandfather',line:'tm',
 par:['TalexT','TjaneGr'],
 bio:'Dr William’s younger brother, and sixth president of the Pennsylvania Railroad — in its day the largest business corporation in the world. It was his road that adopted his brother’s colour-blindness test in 1880.',bc:['388','390']});

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1771.69,'10 Sep 1771','The Thomsons land at Boston','Alexander Thomson had sailed from Greenock that July. He passed over the planned Scots colony in Vermont for the Kittatinny valley, and in 1773 bought the five hundred acres that became the village of Scotland.',['TimmAlexTh'],'greenock',['392']);
E(1803.5,'c. 1803','Apprenticed to a sickle-maker','Orphaned, Alexander was bound at fifteen to his uncle Andrew Thomson, and taught himself Latin and Greek between shifts at the forge.',['TalexT'],'scotlandpa',['388']);
E(1824.92,'Dec 1824','Alexander Thomson enters Congress','He sat for Pennsylvania’s thirteenth district until he resigned on 1 May 1826, and was commissioned president judge of the Sixteenth District the next year.',['TalexT'],null,['391']);
E(1862.72,'17 Sep 1862','At Antietam with Letterman','William Thomson was chief of staff to the army’s medical director at the bloodiest single day in American history, and received the thanks of President Lincoln for his work after South Mountain.',['TdrWmT'],null,['388','389']);
E(1880.5,'1880','The colour stick','The Pennsylvania Railroad adopted William Thomson’s numbered-worsted test for colour blindness. It found 4.2 per cent of its men colour-blind, and any foreman could work it in three minutes.',['TdrWmT','TfrankTh'],null,['389']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['TalexT','TalexT','ok','Alexander Thomson the congressman','The Alexander Thomson in this tree is the United States Representative of that name. Four independent authorities agree on the birth at Scotland village in Franklin County on 12 January 1788 and the death at Chambersburg on 2 August 1848, and two of them — Appletons’ and the 1884 Bedford history — go further and name both of his wives and name Dr William Thomson the Philadelphia eye surgeon as his son. That closes the circle between the congressman and this family.',['388','390','391']]);
PROOF.push(['TalexT','TarchTh','ok','Alexander’s father','Appletons’ Cyclopædia, published in 1889 from material gathered while the family was still living in Franklin County, names Archibald Thomson, a soldier of the Revolution, as his father outright.',['388']]);
PROOF.push(['TarchTh','TimmAlexTh','likely','Archibald’s father, the 1771 immigrant','The county history records Alexander Thomson arriving from Greenock in 1771 and buying the land that became the village of Scotland, and records an Archibald Thomson building the mill in that same village. The generations fit and the place is the same, but no document says in so many words that Archibald was his son.',['392']]);
PROOF.push(['TrebeccaG','TwmEdGeorge','likely','Rebecca George’s parents','No record I have seen names Rebecca as their daughter. What makes it likely is that two independent descriptions converge: her husband’s medical biography says her family were Friends still living on their ancestor’s grant from William Penn, and the Swarthmore archives describe a George family of the Welsh Tract, from Wales in 1708, at Radnor, Blockley and Merion — which is exactly where her father was born, lived and was buried. The Quaker meeting registers would settle it.',['393','389']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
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
