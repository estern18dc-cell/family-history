const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH,OTHER}=D;

let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const fg=(id,who)=>note(`Find a Grave memorial ${id}, ${who}. Family links there are supplied by contributors, not by records. https://www.findagrave.com/memorial/${id}`);

// ---- citations ----
const cCert75 = note('Missouri death certificate 203167 of 1975, Raymond S. Davis Sr., state file 75 203167. Read from the certificate image. https://www.sos.mo.gov/images/archives/deathcerts/1975/1975_00203167.PDF');
const cMattie = fg('64446190','Mattie Jane Mahon Davis');
const cTJMahon= fg('106056347','Thomas Jefferson Mahon');
const cRebecca= fg('136104048','Rebecca Brown Baker Mahon');
const cWPMahon= fg('41899418','William Pope Mahon');
const cTDMahon= fg('30369978','Thomas Delaware Mahon, whose stone reads PVT 2 VA REGMT / REVOLUTIONARY WAR');
const cMilly  = fg('16084726','Permealla “Milly” Goodman Mahon');
const cTHBaker= fg('54282035','Thomas Hickman Baker');
const cPolly  = fg('53504779','Mary “Polly” Little Baker');
const cRobBak = fg('173352746','Rev Robert Baker, with an approved Sons of the American Revolution application and a Y-DNA note');
const cHumph  = fg('152840009','Humphrey Baker of Worcestershire');
const cChrisS = fg('66645797','Christopher Charles Sommers');
const cJuliaO = fg('66645816','Julia A. O’Sullivan Sommers');
const cHughC  = fg('67870340','Hugh Cook');
const cMaryE  = fg('67870354','Mary R. Ellison Cook, carrying her obituary from the Independence (Kansas) Daily Reporter, 10 May 1918');
const cMosesE = fg('37595439','Moses Ellison');
const cMaryL  = fg('37595512','Mary A. Loughridge Ellison');
const cRobEll = fg('8524390','Robert Ellison of County Tyrone');
const cRebLock= fg('8524393','Rebekah Lockhart Ellison');
const cJohnEll= fg('7998044','John Ellison, linen merchant of Sixmilecross, County Tyrone');
const cWmLough= fg('53247201','William Loughridge of County Tyrone');
const cBerger = note('Saint Johns Cemetery, Berger, Franklin County, Missouri: eleven Davis memorials, seven of them this family. https://www.findagrave.com/cemetery/31318/memorial-search?lastName=Davis');

const P=(k,o)=>{PEOPLE[k]=Object.assign({lk:1},o)};

// ======== 1. Raymond, resolved ========
PEOPLE.TraymondDavis.n='Raymond Speed Davis Sr.';
PEOPLE.TraymondDavis.dates='1892–1975';
delete PEOPLE.TraymondDavis.lk;
PEOPLE.TraymondDavis.bio=`Joan's father, and the man the Berger stone belongs to. Born 18 September 1892 in Missouri and died 13 April 1975, aged 82, at Barnes Hospital Medical Center in St. Louis; his own death certificate gives his usual residence as 435 Cedar Street, Washington, Missouri, in Franklin County, his occupation as a self-employed attorney, his marital status as divorced with no surviving spouse named, and his father as Levi Davis with his mother's maiden name left as unknown. The informant was Raymond S. Davis Jr. of St. Louis, and he was cremated at Memorial Park Crematory. {${cCert75}} That certificate settles a question this tree carried for a year. There were two candidate Raymonds: this one, born 1892 and buried at Berger, and a Raymond Davis of about 1898 who died about 1972 on the family's online profile. The certificate matches the Berger stone to the day, which means the Davis ascent above him does belong to Joan. {${cBerger}} The S stood for Speed, carried from his great-grandmother Anna Spies; his brother was Archibald Speece Davis, and two grandsons carrying that surname as a middle name is quiet corroboration of a name that otherwise rested on one line of handwriting.`;
PEOPLE.TraymondDavis.bc=[cCert75,cBerger];

// ======== 2. Mattie Jane Mahon ========
Object.assign(PEOPLE.TmarthaJDavis,{n:'Mattie Jane Mahon',dates:'1855–1923',par:['TtjMahon','TrebeccaBaker'],line:'mh',
 bio:`Levi Davis's wife and Joan's great-grandmother. Born 29 March 1855 and died 23 May 1923, buried beside him at Saint Johns, Berger; the two married on 14 September 1880 in Osage County, Missouri. {${cMattie}} Her surname is spelled Mahan on her daughter Gertrude's death certificate, Mahon on her son Joseph's and on her gravestone. She is not findable in the Missouri death index for 1923, so the stone is the record for her.`,bc:[cMattie]});

// ======== 3. Jule Sommers ========
Object.assign(PEOPLE.TjuleDavis,{n:'Jule Sommers',dates:'1894–1983',par:['TjmSommers','TleotaCook'],line:'sm',
 bio:`Joan's mother, and the reason Joan was Ann Sommers later in life: Sommers was her mother's maiden name, not a second husband's. Born 2 October 1894 at Coffeyville, Montgomery County, Kansas, daughter of Joseph Michael Sommers and Leota Cook; she remarried a Lyon in 1947 and died in Florida in June 1983. {${cChrisS}} Her parents are buried at Battle Creek, Michigan, which explains the one family memory that never fitted: Battle Creek belongs to Joan's maternal grandparents, not to Joan's own birth. The name Jule itself is Irish, not German — her grandmother was Julia O'Sullivan of County Cork.`,bc:[cChrisS]});

// ======== 4. The Mahon line ========
P('TtjMahon',{n:'Thomas Jefferson Mahon',dates:'1814–1907',sp:['TrebeccaBaker'],par:['TwpMahon','TmillyGoodman'],line:'mh',
 bio:`Born 22 January 1814, died 20 August 1907 aged 93, buried at Chamois City Cemetery in Osage County, Missouri. {${cTJMahon}}`,bc:[cTJMahon]});
P('TrebeccaBaker',{n:'Rebecca Brown Baker',dates:'1823–1886',sp:['TtjMahon'],par:['TthBaker','TpollyLittle'],line:'bk',
 bio:`Born 26 September 1823 in Franklin County, Missouri, died 16 November 1886 at Chamois and buried at Oakland Cemetery there, row 4 stone 10, with her husband at stone 11. Her birth in Franklin County in 1823 puts her family in the Davises' own county two generations before the Davises reached it. {${cRebecca}}`,bc:[cRebecca]});
P('TwpMahon',{n:'William Pope Mahon',dates:'1796–1871',sp:['TmillyGoodman'],par:['TtdMahon','TelizJohnson'],line:'mh',
 bio:`Born 22 March 1796, died 1871, buried at Clark-Mahan Cemetery, Linn, Osage County, Missouri. {${cWPMahon}}`,bc:[cWPMahon]});
P('TmillyGoodman',{n:'Permealla “Milly” Goodman',dates:'1790–1855',sp:['TwpMahon'],line:'mh',
 bio:`Born 20 May 1790, died 27 August 1855, buried at Clark-Mahan Cemetery in Osage County. No parents are recorded for her. {${cMilly}}`,bc:[cMilly]});
P('TtdMahon',{n:'Thomas Delaware Mahon',dates:'1759–1840',sp:['TelizJohnson'],par:['TjohnMahon','TjaneByrd'],line:'mh',
 bio:`A soldier of the Revolution, and the oldest American line on Joan's side. Born 1759 in Pittsylvania County, Virginia, died 1840 in Fayette County, Illinois, buried at Mahon-Stephens Cemetery there under a stone that reads PVT 2 VA REGMT / REVOLUTIONARY WAR. He married Elizabeth Susan Johnson on 18 February 1795 in Virginia. {${cTDMahon}} The line runs Virginia to Illinois to Osage County, Missouri, and arrives in Franklin County when his great-granddaughter Mattie Jane married Levi Davis in 1880. A 2nd Virginia Regiment pension file would be the record to chase.`,bc:[cTDMahon]});
P('TelizJohnson',{n:'Elizabeth Susan Johnson',dates:'m. 1795',sp:['TtdMahon'],line:'mh',
 bio:`Married Thomas Delaware Mahon on 18 February 1795 in Virginia. Named only in prose on his memorial. {${cTDMahon}}`,bc:[cTDMahon]});
P('TjohnMahon',{n:'John Mahon',dates:'?',sp:['TjaneByrd'],line:'mh',
 bio:`Named only in prose on his son's memorial, with no memorial of his own linked. {${cTDMahon}}`,bc:[cTDMahon]});
P('TjaneByrd',{n:'Jane Byrd (or Dial)',dates:'?',sp:['TjohnMahon'],line:'mh',
 bio:`Named only in prose on her son's memorial, where her surname is given as Byrd or Dial. {${cTDMahon}}`,bc:[cTDMahon]});

// ======== 5. The Baker line, back to Worcestershire ========
P('TthBaker',{n:'Thomas Hickman Baker',dates:'1800–1890',sp:['TpollyLittle'],par:['TrobertBaker','TrebeccaLNU'],line:'bk',
 bio:`Born 22 December 1800 in Virginia, died 11 March 1890, buried at Seaton Cemetery in Maries County, Missouri. His memorial quotes the 1880 census for Union, Pulaski County, Missouri, where “Hickman Baker, 80, father, wd, VA” is living with his son George, a blacksmith; a third great-granddaughter corrected the death year on the stone itself from 1899 to 1890 out of a son's family bible. {${cTHBaker}}`,bc:[cTHBaker]});
P('TpollyLittle',{n:'Mary “Polly” Little',dates:'1799–1875',sp:['TthBaker'],line:'bk',
 bio:`Born 22 January 1799, died 31 October 1875, buried with her husband. Her stone reads “Age 76 yr 9 mo 8 da, wife of Thos. H.” {${cPolly}}`,bc:[cPolly]});
P('TrobertBaker',{n:'Rev. Robert Baker',dates:'1754–1834',sp:['TrebeccaLNU'],par:['ThumphreyBaker','TannaBaker'],line:'bk',
 bio:`The second soldier of the Revolution on this side. Born 17 January 1754 in Augusta County, Virginia, died 6 August 1834 in Montgomery County, Missouri, burial place unknown. His memorial says he and his brother Ensign John Baker fought at the Battle of Kings Mountain, notes an approved Sons of the American Revolution application, and records that his sons have been connected to him by Y-DNA. It also warns in terms against two attachments that circulate in online trees — a wife Elizabeth Blount, and two sons who are not his — which makes it a more careful memorial than most. {${cRobBak}}`,bc:[cRobBak]});
P('TrebeccaLNU',{n:'Rebecca',dates:'b. 1755',sp:['TrobertBaker'],line:'bk',
 bio:`Rev. Robert Baker's wife, recorded with no surname. {${cRobBak}}`,bc:[cRobBak]});
P('ThumphreyBaker',{n:'Humphrey Baker',dates:'1713–1793',sp:['TannaBaker'],line:'bk',
 bio:`The deepest and the most vivid thing on Joan's side, and the one most worth testing. Born 4 May 1713 in Worcestershire, England, baptised at St Mary's, and died 1793 in Madison County, Kentucky. His memorial says he left England in 1729 at sixteen as an indentured servant to William Burge, lived in Prince George's County, Maryland, and after his term removed to Virginia, where it calls him the first permanent settler of what is now Washington County. It adds that he appears in Virginia Colonial Militia, 1751–1776 as a captain from Augusta County, and that in December 1742 he was in Captain McDowell's company at the first major clash between settlers and the Iroquois near Balcony Falls of the James. {${cHumph}} An indentured servant who becomes a militia captain is exactly the kind of story that accretes to a name, and the militia list is published and checkable. The descent runs Humphrey to Rev. Robert to Thomas Hickman to Rebecca to Mattie Jane to Raymond to Joan: seven generations from an English indentured servant.`,bc:[cHumph]});
P('TannaBaker',{n:'Anna',dates:'?',sp:['ThumphreyBaker'],line:'bk',
 bio:`Humphrey Baker's wife, recorded with no surname. {${cHumph}}`,bc:[cHumph]});

// ======== 6. The Sommers line, out of County Cork ========
P('TjmSommers',{n:'Joseph Michael Sommers',dates:'d. 1932',sp:['TleotaCook'],par:['TccSommers','TjuliaOSull'],line:'sm',
 bio:`Jule's father, buried at Battle Creek, Michigan. He appears in his mother-in-law's 1918 obituary as “Mrs. J. M. Summers of Nevada, Mo.”, which places the family at Nevada in Vernon County, Missouri that year, between Kansas and Battle Creek. {${cMaryE}} He is not in the Calhoun County death results, so his 1932 Michigan record wants a statewide search.`,bc:[cMaryE]});
P('TleotaCook',{n:'Leota Cook',dates:'?',sp:['TjmSommers'],par:['ThughCook','TmaryEllison'],line:'el',
 bio:`Jule's mother, buried at Battle Creek with her husband. Named as a surviving daughter in her own mother's 1918 obituary. {${cMaryE}}`,bc:[cMaryE]});
P('TccSommers',{n:'Christopher Charles Sommers',dates:'1832–1902',sp:['TjuliaOSull'],line:'sm',
 bio:`Born 1832 in Ireland, died 1902 in Bourbon County, Kansas, buried at Saint Marys Cemetery, Fort Scott. A descendant's note on his memorial reads: “My great great grandfather who came over from Ireland.” He married Julia O'Sullivan in 1858. {${cChrisS}} The family's own tree is headed for him.`,bc:[cChrisS]});
P('TjuliaOSull',{n:'Julia A. O’Sullivan',dates:'1833–1911',sp:['TccSommers'],line:'sm',
 bio:`Born 25 January 1833 in County Cork, died 18 October 1911 in Bourbon County, Kansas, buried beside her husband in a Catholic cemetery at Fort Scott. {${cJuliaO}} She is where the name Jule comes from, and it is Irish: this tree had been reading Jule as a German-American given name, which is what sent the search into Missouri's German parishes. That reading should go.`,bc:[cJuliaO]});

// ======== 7. The Cook and Ellison lines, out of Ulster ========
P('ThughCook',{n:'Hugh Cook',dates:'1830–1915',sp:['TmaryEllison'],line:'el',
 bio:`Born 7 May 1830, died 11 May 1915, buried at Mount Hope Cemetery, Independence, Montgomery County, Kansas — the county where Jule was born at Coffeyville in 1894. He married Mary R. Ellison in 1868. {${cHughC}}`,bc:[cHughC]});
P('TmaryEllison',{n:'Mary R. Ellison',dates:'1841–1918',sp:['ThughCook'],par:['TmosesEllison','TmaryLoughridge'],line:'el',
 bio:`Born 19 August 1841, died 9 May 1918. Her memorial carries her obituary from the Independence (Kansas) Daily Reporter of 10 May 1918, which names her surviving daughters — among them “Mrs. J. M. Summers of Nevada, Mo.” — and says the family came to Independence from the Farm Ridge neighbourhood about sixteen years earlier. {${cMaryE}}`,bc:[cMaryE]});
P('TmosesEllison',{n:'Moses Ellison',dates:'1808–1889',sp:['TmaryLoughridge'],par:['TrobEllison','TrebLockhart'],line:'el',
 bio:`Born 31 January 1808, died 2 April 1889 in Coles County, Illinois, buried at Pleasant Grove Cemetery, North Okaw Township. {${cMosesE}}`,bc:[cMosesE]});
P('TmaryLoughridge',{n:'Mary A. Loughridge',dates:'1809–1869',sp:['TmosesEllison'],par:['TwmLoughridge','TmargAnderson'],line:'el',
 bio:`Born 16 April 1809 in Adams County, Ohio, died 11 May 1869 in Coles County, Illinois. {${cMaryL}}`,bc:[cMaryL]});
P('TrobEllison',{n:'Robert Ellison',dates:'1770–1839',sp:['TrebLockhart'],par:['TjohnEllison'],line:'el',
 bio:`Born 23 January 1770 in County Tyrone, died 15 May 1839 at Manchester, Adams County, Ohio, buried at Nixon Chapel Cemetery. {${cRobEll}}`,bc:[cRobEll]});
P('TrebLockhart',{n:'Rebekah Lockhart',dates:'1781–1829',sp:['TrobEllison'],line:'el',
 bio:`Born 7 September 1781 in Philadelphia, died 7 June 1829, buried at Nixon Chapel in Ohio. No parents are listed for her. {${cRebLock}}`,bc:[cRebLock]});
P('TjohnEllison',{n:'John Ellison',dates:'1730–1806',line:'el',
 bio:`The deepest point reached on Joan's side, and the only one with a named townland, a trade and a year of emigration. Born 1730 at Sixmilecross, County Tyrone, died 8 February 1806, buried at Nixon Chapel Cemetery in Adams County, Ohio. His memorial reads: “The Ellisons were Ulstermen, from Sixmilecross, County Tyrone, Ireland. He was a linen merchant. He emigrated in 1785.” {${cJohnEll}}`,bc:[cJohnEll]});
P('TwmLoughridge',{n:'William Loughridge',dates:'1771–1851',sp:['TmargAnderson'],line:'el',
 bio:`Born 3 August 1771 in County Tyrone, died 18 January 1851, buried in Loughridge Cemetery at Manchester, Adams County, Ohio, with no marker found. {${cWmLough}} The Loughridges came from the same county as the Ellisons and settled in the same Ohio township — Robert Ellison at Nixon Chapel in Tiffin, William Loughridge at Manchester — and their children married. That is chain migration, and it means the two families probably knew each other in Ulster.`,bc:[cWmLough]});
P('TmargAnderson',{n:'Margaret Anderson',dates:'1774–1853',sp:['TwmLoughridge'],line:'el',
 bio:`William Loughridge's wife. No parents are recorded for her. {${cWmLough}}`,bc:[cWmLough]});

// ======== events ========
EV.push([17130504,'4 May 1713','Humphrey Baker is born in Worcestershire','Baptised at St Mary\u2019s. He left England at sixteen, in 1729, indentured to William Burge, and died in Madison County, Kentucky in 1793.',['ThumphreyBaker'],null,[cHumph],null]);
EV.push([17850000,'1785','John Ellison leaves Sixmilecross','A linen merchant of County Tyrone, he emigrated in 1785 and is buried at Nixon Chapel Cemetery in Adams County, Ohio.',['TjohnEllison'],null,[cJohnEll],null]);
EV.push([17950218,'18 Feb 1795','Thomas Delaware Mahon marries Elizabeth Susan Johnson','In Virginia. He had served as a private in the 2nd Virginia Regiment.',['TtdMahon','TelizJohnson'],null,[cTDMahon],null]);
EV.push([18800914,'14 Sep 1880','Levi Davis marries Mattie Jane Mahon','In Osage County, Missouri. The Mahons and Bakers were already in Franklin and Osage counties; Levi had come from North Carolina about 1870.',['TleviDavis','TmarthaJDavis'],null,[cMattie],null]);
EV.push([18941002,'2 Oct 1894','Jule Sommers is born at Coffeyville, Kansas','Daughter of Joseph Michael Sommers and Leota Cook. She married Raymond Speed Davis, remarried a Lyon in 1947, and died in Florida in June 1983.',['TjuleDavis'],null,[cChrisS],null]);
EV.push([19180510,'10 May 1918','An obituary places the Sommerses at Nevada, Missouri','Mary R. Ellison Cook\u2019s obituary in the Independence (Kansas) Daily Reporter names her surviving daughters, among them \u201cMrs. J. M. Summers of Nevada, Mo.\u201d',['TmaryEllison','TjmSommers','TleotaCook'],null,[cMaryE],null]);
EV.push([19750413,'13 Apr 1975','Raymond Speed Davis Sr. dies at St. Louis','Aged 82, at Barnes Hospital Medical Center. A self-employed attorney of 435 Cedar Street, Washington, in Franklin County. His certificate names his father as Levi Davis and leaves his mother\u2019s maiden name unknown.',['TraymondDavis'],null,[cCert75],null]);

// ======== proof ========
PROOF.push(['TraymondDavis','TraymondDavis','ok','Which Raymond was Joan\u2019s father',
 'Settled. Two candidates had to be told apart: Raymond Speed Davis Sr., born 1892 and buried at Berger with Levi, and a Raymond Davis of about 1898 who died about 1972 on the family\u2019s online profile. The 1975 Missouri death certificate gives 18 September 1892 and an age of 82, names his father as Levi Davis, and matches the Berger stone to the day. The Davis ascent above him therefore belongs to Joan.',[cCert75,cBerger]]);
PROOF.push(['TjuleDavis','TjuleDavis','ok','Where Battle Creek came from',
 'Explained, and a claim this tree once made wrongly is withdrawn. Joan was not born at Battle Creek. Her mother Jule\u2019s parents, Joseph Michael Sommers and Leota Cook, are buried there, which is what the family memory attaches to.',[cChrisS]]);
PROOF.push(['TmarthaJDavis','TmarthaJDavis','ok','Mattie Jane Mahon\u2019s dates',
 'The gravestone at Berger reads 29 March 1855 to 23 May 1923, exactly as the family tree had it. An earlier search of the Missouri death index for 1923 found only a Georgia-born widow in Taney County and wrongly inferred that the tree was wrong; that woman was a stranger, and Mattie Jane simply is not in that index.',[cMattie]]);
PROOF.push(['ThumphreyBaker','ThumphreyBaker','likely','The Worcestershire descent',
 'Humphrey Baker to Rev. Robert to Thomas Hickman to Rebecca Brown Baker to Mattie Jane Mahon to Raymond to Joan rests on Find a Grave family links, which contributors supply rather than records. Robert Baker\u2019s memorial is unusually careful \u2014 an approved SAR application, a Y-DNA note, and explicit warnings against two wrong attachments \u2014 but the chain is unproved until the militia list and the Virginia records are read.',[cHumph,cRobBak,cTHBaker,cRebecca]]);
PROOF.push(['TjuliaOSull','TjuliaOSull','likely','Jule is an Irish name, not a German one',
 'This tree had reasoned that Jule was German-American, which sent the search into Missouri\u2019s German parishes and found nothing. Julia O\u2019Sullivan of County Cork, buried in a Catholic cemetery at Fort Scott, is Jule Sommers\u2019s grandmother and Joan\u2019s great-great-grandmother.',[cJuliaO,cChrisS]]);

// ======== leads ========
NEXT.push(['A pension file for Thomas Delaware Mahon','His stone reads PVT 2 VA REGMT. The regiment is specific enough to find a Revolutionary War pension file, which would put a record under the oldest American line on Joan\u2019s side.','']);
NEXT.push(['Humphrey Baker against the militia list','Virginia Colonial Militia, 1751\u20131776 is published. His memorial calls him a captain from Augusta County and the first permanent settler of what is now Washington County, Virginia. Both claims are checkable, and an indentured servant who becomes a militia captain is the kind of story that accretes to a name.','']);
NEXT.push(['Joseph Michael Sommers\u2019s Michigan death record, 1932','He is not in the Calhoun County results, so he died outside the county. A statewide Michigan search would confirm the Battle Creek burial.','']);
NEXT.push(['The Sommers line above Christopher Charles','It stops at the ocean in about 1858. An Irish Catholic baptism at Cork needs parish registers, not Find a Grave.','']);
NEXT.push(['Collateral kin on Joan\u2019s side','About fifty brothers and sisters across the Mahon, Baker, Cook, Ellison, Loughridge and Sommers families are recorded on the same memorials and are not in this tree, which keeps to the direct line and to relatives with a story. They are one page each if they are ever wanted.','']);

// ======== validate ========
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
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
console.log('people',Object.keys(PEOPLE).length,'notes',Object.keys(NOTES).length,'EV',EV.length,'proof',PROOF.length,'leads',NEXT.length);
