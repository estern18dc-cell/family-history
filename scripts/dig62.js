const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};
const G='gq';

const nStan=note('Herbert Standing, <i>Delaware Quaker Records: Early Members of Wilmington Meeting</i>, an abstract of the Wilmington Monthly Meeting minutes and registers, <b>p. 244</b>, under POOLE — read here from the page image itself, not from OCR: “<b>Hannah — b 10-10-1798 in Wilmington, Del, dt Wm &amp; Sarah (Sharpless); m 5-23-1833, Wilmington, W St, William Edward George, s of Amos &amp; Rebecca George, b 4-18-1788 &amp; d 12-22-1863 in Lower Marion Twp, Montgomery Co, PA. Ch: Sarah P b 5-8-1834 d 5-14-1837; Rebeccah b 3-17-1837 m William Thompson, M.D. of Philadelphia (6 ch).</b>” One card answers both sides of the marriage, which is what Quaker record-keeping is for. It also agrees with this tree independently on his birth day, his death day, his death place, and on the daughter’s birth of 17 March 1837 and her marriage to Dr William Thomson. The dates are written month first throughout the book — “b 4-28-1792”, “d 12-21-1759”, “b 9-25-1769” — so <b>5-23-1833 is 23 May</b>. <a href="https://archive.org/details/delawarequakerre00stan">Standing, Delaware Quaker Records</a>');
const nPoole=note('Standing, <i>Delaware Quaker Records</i>, <b>p. 247</b>, also read from the page image. The elder William Poole: “b 1728 d 4-6-1779. Cert to Wilmington fr Middletown (Bucks Co) 11-1-1753.” First wife Martha Roberts, married at Wilmington 27 June 1754, died 26 February 1760, with three children. Then: “<b>2nd w Elizabeth Shipley Canby, dt Wm &amp; Mary Ann (Tatnall) Shipley, b 1722 d 11-16-1789, m 12-3-1761, Wilmington MM. Ch: William b 8-4-1764 d 5-25-1829 m 5-5-1791, Sarah Sharpless.</b>” So the son is named outright as a child of the second marriage — no inference needed. His own entry repeats it: “<b>William b 8-4-1764, Wilmington, s Wm &amp; Elizabeth (Shipley) Canby Poole, d 5-25-1829, bur in Mtg Yd</b>… <b>Sarah Sharpless b 9-25-1769 at Middletown, dt Benjamin &amp; Martha (Mendenhall) Sharpless.</b>” A trap worth naming: William Shipley’s <b>second</b> wife was the famous Quaker minister Elizabeth Levis, and she is not an ancestor here; the Elizabeth in this line is his daughter by Mary Ann Tatnall.');
const nAck=note('From the same page, and too good to leave out. The elder William Poole acknowledged to his meeting on 15 April 1778: “<b>wehreas I have been deficient in not disuading my son fr associating with a military company &amp; doing military duties contrary to the principle &amp; practice of the Society I have always professed myself a mbr of and thereby given occasion of offense to my friends, for which I am sorry….</b>” A Quaker father apologising in the middle of the Revolution for not having talked his son out of the militia. The spelling is the clerk’s.');
const nGeo=note('The Wilmington clerk wrote only “Amos &amp; Rebecca George” — enough to name them, not to place them. The identification with the Blockley family rests on two printed accounts and is an inference, not a record. Thomas Allen Glenn, <i>Merion in the Welsh Tract</i> (1896), p. 91: “<b>Amos George died intestate, 1790, leaving children by the said Rebecca: Joseph, Richard, Ann, Hannah, Elizabeth, Jane, William and Amos.</b>” Charles Browning, <i>Welsh Settlement of Pennsylvania</i>, naming Rebecca’s own father: “<b>Joseph, father of Rebecca, m. Amos George</b>,” a grandson of William ap Edward, with a sister Sarah who married another George. An Amos and Rebecca George of the Welsh Quaker community with a son William, the father dying intestate in 1790 when a boy born in April 1788 would have been two, fits at every point — and the groom’s own name, William <i>Edward</i> George, echoes William ap Edward. Against over-confidence: the Wilmington card gives no residence for Amos at all, and the decisive document has not been read. That would be the Philadelphia County administration and Orphans’ Court partition of Amos George, intestate 1790, which would list the minor children by name.');

/* corrections */
set('ThannahPoole','par',['wmPoole1764','sarahSharp']);
set('ThannahPoole','bio','Born at Wilmington on 10 October 1798, the daughter of William Poole, a silversmith there, and Sarah Sharpless of Middletown. The note in this tree that she came of a well-recorded family of Delaware Quakers turns out to be an understatement: the Wilmington meeting’s register carries her, her parents, her grandparents and her great-grandparents, and her sisters married into the Bancroft, Sellers, Canby and Wilson families. She married William Edward George at the West Street meeting in Wilmington on <b>23 May</b> 1833 — this tree had March, from a misread of the American month-first dating in the printed abstract{'+nStan+'}.');
set('TwmEdGeorge','par',['amosGeorge','rebeccaWil']);
set('TwmEdGeorge','bio','Born 18 April 1788, the son of Amos and Rebecca George, and died 22 December 1863 in Lower Merion Township in Montgomery County, buried at Merion Station in the Friends’ ground there. A Welsh Quaker of the Welsh Tract; he married Hannah Poole at the West Street meeting in Wilmington on 23 May 1833. The Radnor Township birthplace this tree carried is doubtful and is left here only as a possibility: the family was seated in Blockley Township in Philadelphia County, and Merion’s births were recorded under <i>Radnor Monthly Meeting</i>, which is the likelier thing the word “Radnor” is pointing at{'+nStan+','+nGeo+'}.');

/* the Poole line, straight off the register */
P('wmPoole1764',{n:'William Poole',rel:'',dates:'1764–1829',line:G,par:['wmPoole1728','elizShipley'],sp:['sarahSharp'],lk:0,
 bio:'A silversmith of Wilmington, born there 4 August 1764 and buried in the meeting yard in May 1829. He took a certificate of clearness to Chester Monthly Meeting in April 1791 to marry Sarah Sharpless, and married her there the following month{'+nPoole+'}.'});
P('sarahSharp',{n:'Sarah Sharpless',rel:'',dates:'1769–1823',line:G,par:['benjSharp','marthaMend'],sp:['wmPoole1764'],lk:0,
 bio:'Born at Middletown on 25 September 1769, the daughter of Benjamin Sharpless and Martha Mendenhall, and married at Chester Monthly Meeting in May 1791{'+nPoole+'}.'});
P('wmPoole1728',{n:'William Poole',rel:'',dates:'1728–1779',line:G,sp:['elizShipley'],lk:0,
 bio:'He brought his certificate to Wilmington from Middletown Monthly Meeting in Bucks County in November 1753. His first wife Martha Roberts died in 1760 leaving three small children; he married again the next year. In April 1778, with the war on, he stood up in meeting and apologised for not having talked his son out of joining a military company{'+nPoole+','+nAck+'}.'});
P('elizShipley',{n:'Elizabeth Shipley',rel:'',dates:'1722–1789',line:G,par:['wmShipley','maryAnnTat'],sp:['wmPoole1728'],lk:0,
 bio:'A daughter of William Shipley, and a widow when she married: her first husband was Oliver Canby, who died in 1754 leaving her four children. She married William Poole at Wilmington in December 1761{'+nPoole+'}.'});
P('wmShipley',{n:'William Shipley',rel:'',dates:'',line:G,sp:['maryAnnTat'],lk:0,
 bio:'Founder of Wilmington. The Elizabeth in this line is his daughter by his first wife; his second wife was the Quaker minister Elizabeth Levis, whose fame has pulled many a compiled tree into putting her here, where she does not belong{'+nPoole+'}.'});
P('maryAnnTat',{n:'Mary Ann Tatnall',rel:'',dates:'',line:G,sp:['wmShipley'],lk:0,
 bio:'William Shipley’s first wife, and the mother of the Elizabeth this line runs through{'+nPoole+'}.'});
P('benjSharp',{n:'Benjamin Sharpless',rel:'',dates:'',line:G,sp:['marthaMend'],lk:0,bio:'Of Middletown{'+nPoole+'}.'});
P('marthaMend',{n:'Martha Mendenhall',rel:'',dates:'',line:G,sp:['benjSharp'],lk:0,bio:'Of Middletown{'+nPoole+'}.'});

/* the George parents, named by the register, placed by inference */
P('amosGeorge',{n:'Amos George',rel:'',dates:'d. 1790',line:G,sp:['rebeccaWil'],
 bio:'Named on his son’s marriage record and nowhere else that has been read here. If he is the Amos George of Blockley, as everything but a document suggests, he died intestate in 1790 leaving eight children, of whom William was one, and his widow and sons were still subscribing at Merion Meeting in 1804{'+nGeo+'}.'});
P('rebeccaWil',{n:'Rebecca Williams',rel:'',dates:'',line:G,sp:['amosGeorge'],
 bio:'The register gives her only as Rebecca George. Browning makes her a daughter of Joseph Williams, a great-granddaughter of William ap Edward of the Welsh Tract, with a sister who married another George. Her granddaughter was christened Rebecca W. George, and the W is very likely this{'+nGeo+'}.'});

PROOF.push(['TwmEdGeorge','TwmEdGeorge','ok','Hannah Poole and William Edward George, both sides from one card','The Wilmington meeting recorded the marriage of 23 May 1833 with both sets of parents, as Quaker meetings did: she the daughter of William and Sarah (Sharpless) Poole, he the son of Amos and Rebecca George. The card also carries his birth day, his death day, his death place and his daughter’s birth and marriage, and every one of them matches what this tree already held from other sources. The Poole side then runs back three more generations on the same register, each stated outright rather than inferred. The George side is different: the clerk gave the parents’ names and no residence, so placing them in the Blockley family is a strong inference from two printed Welsh Tract histories, not a record, and they are carried here as likely.',[nStan,nPoole,nGeo]]);

NEXT.push(['Amos George’s estate, Philadelphia County 1790','He died intestate, and the administration and Orphans’ Court partition would list the minor children by name. That single file would turn the George side of this marriage from a good inference into a proved line.','']);
NEXT.push(['Hannah Poole’s death','This tree gives 1873 and a middle initial A. Neither is in the Wilmington records, which carry her birth and marriage but not her death. Her burial is probably at Merion with her husband rather than at Wilmington.','']);
NEXT.push(['Henry Sheaff, still nothing','The Philadelphia wine merchant has no parents found. The one thing turned up is a second man of the name — “Henry Sheaff and H. W. Sheaff” witnessing Dr James Woodhouse’s will of 1808, Philadelphia Will Book K p. 248 — apparently a son. The editorial note on him in the Papers of Jefferson is the likeliest single identification and founders.archives.gov could not be reached from here. After that, his own will of 1820 and the Christ Church baptisms.','']);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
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
console.log('people',Object.keys(PEOPLE).length,'notes',N,'leads',NEXT.length,'|',(js.length/1024).toFixed(0)+'KB');
