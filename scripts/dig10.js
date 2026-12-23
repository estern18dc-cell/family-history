const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
const N=(k,v)=>{NOTES[k]=v};

N('413','Stadsarchief Amsterdam, DTB doop (baptisms), toegang 5001; the entries are indexed and imaged free at https://archief.amsterdam/indexen and through the Open Archives aggregator at https://www.openarch.nl');
N('414','A. J. F. van Laer, ed. and trans., Van Rensselaer Bowier Manuscripts (Albany, 1908), pp. 676–77, printing the contract of 26 August 1636. https://archive.org/details/vanrensselaerbow00vanr');
N('415','Jonathan Pearson, Contributions for the Genealogies of the First Settlers of the Ancient County of Albany (Albany, 1872), p. 142 and following. https://archive.org/details/contributionsfor00pear');
N('416','Pension application of Chapman Gordon, National Archives file W356, transcribed in full with the original page images at https://revwarapps.org/w356.pdf');
N('417','Peter Anton, Kilsyth: A Parish History (Glasgow, 1893), on the first Protestant minister of Monyabroch; and Hew Scott, Fasti Ecclesiae Scoticanae, vol. 3. https://archive.org/details/fastiecclesiaesc0003scot');
N('418','Nijkerk, Gelderland, marriage register, 19 December 1613, indexed by Gelders Archief and searchable free at https://www.openarch.nl');
N('419','David W. Hoyt, A Genealogical History of the Hoyt, Haight and Hight Families (Boston, 1871), entries 2804, 3159 and 3867. https://archive.org/details/genealogicalhist00hoyt');
N('420','Robert Charles Anderson, The Great Migration Begins: Immigrants to New England 1620–1633 (1995), vol. 2, p. 1028, rejecting the Upwey origin and the identification of the first wife: “we reject here all the Upwey dates, and also the identification of the first wife of Simon Hoyt.”');
N('421','Gravestone inscriptions of the Ely Cemetery, Lyme, Connecticut, transcribed by the Lyme Public Hall Association.');
N('422','Stone Church (Elm Grove) Presbyterian cemetery, Ohio County, West Virginia, transcribed by Mary Freese Warell in The Echoer, vol. 1, no. 1 (1 August 1967).');
N('423','Richard Harwood, “Laurence Stern, Prize-Winning Post Editor, Dies at 50,” Washington Post, 12 August 1979, entered in full into the Congressional Record by Rep. John Brademas, 96th Cong., 1st sess., vol. 125 (17 September 1979), p. 24922. Free full text at https://archive.org/details/sim_congressional-record-proceedings-and-debates_september-13-20-1979_125-redacted');
N('424','Sons of the American Revolution Patriot Research System, patriot P-305804, and Daughters of the American Revolution ancestor A114490. The qualifying service recorded for John Tolleson is civil, not military — jury service in 1778 and 1779.');

const addPL=(k,v)=>{if(!PL[k])PL[k]=v};
addPL('amsterdamC',['Amsterdam',52.373,4.892]);
addPL('nijkerk',['Nijkerk, Gelderland',52.221,5.484]);
addPL('fredrikstad',['Fredrikstad, Norway',59.221,10.934]);
addPL('walkerGA',['Walker County, Georgia',34.735,-85.300]);
addPL('falkirk',['Falkirk, Stirlingshire',56.002,-3.784]);
addPL('lymeCT',['Lyme, Connecticut',41.361,-72.334]);
addPL('norwalk',['Norwalk, Connecticut',41.118,-73.408]);
addPL('columbiaMO',['Columbia, Missouri',38.952,-92.334]);

const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[],lk:0},o)};
const L=k=>PEOPLE[k].line;
const app=(k,s,c)=>{PEOPLE[k].bio=String(PEOPLE[k].bio||'')+' '+s;if(c)PEOPLE[k].bc=[...new Set([...(PEOPLE[k].bc||[]),...c])]};

// ===== DUTCH OF NEW AMSTERDAM =====
Object.assign(PEOPLE.tryntje,{n:'Tryntje Melchers Rochals',dates:'bapt. 1619',par:['TmelchiorR','TneeltjeC'],
 bio:'Baptised in Amsterdam on 16 June 1619 — the entry survives in the city’s own baptismal register and names both her parents, which is better evidence than almost anything else in this part of the tree. She married Wynant Gerritse Vanderpoel there about 1640, and the couple had five children baptised in Amsterdam between 1641 and 1649 before they sailed.',
 bc:['413']});
add('TmelchiorR',{n:'Melchior Rochals',line:L('tryntje'),rel:'Your 9th great-grandfather',sp:['TneeltjeC'],bio:'Of Amsterdam; named in his daughter’s baptismal entry of June 1619. The surname is also written Rocholt.',bc:['413']});
add('TneeltjeC',{n:'Neeltje Cornelis',line:L('tryntje'),rel:'Your 9th great-grandmother',sp:['TmelchiorR'],bio:'Of Amsterdam; named with her husband in the 1619 baptism.',bc:['413']});
Object.assign(PEOPLE.anthonyH,{dates:'1620–1655',par:['TjohannesH','TmariaTij'],
 bio:'Baptised in Amsterdam on 14 December 1620, which fixes his age exactly. He came out to Rensselaerswyck in 1641 as secretary of the colony and kept its memorandum book, one of the most important surviving records of the upper Hudson; he drowned in 1655.',
 bc:['413']});
add('TjohannesH',{n:'Johannes de Hooges',line:L('anthonyH'),rel:'Your 9th great-grandfather',sp:['TmariaTij'],bio:'Of Amsterdam, named in his son’s baptismal entry of December 1620.',bc:['413']});
add('TmariaTij',{n:'Maria Tijron',line:L('anthonyH'),rel:'Your 9th great-grandmother',sp:['TjohannesH'],bio:'Of Amsterdam, named with her husband in the 1620 baptism.',bc:['413']});
app('albertB','His origin is fixed by a contract he signed on 26 August 1636, which calls him “Albert Andriessen van Fredrickstadt” and gives his age as twenty-nine — so Fredrikstad in Norway, and a birth about 1607. The Norwegian parents often printed above him have no record behind them at all and are left out.',['414']);
app('abrahamVp','A warning for anyone following this line elsewhere: the parents attached to him on the large public family trees are his own son and daughter-in-law. Isaac Verplanck and Abigail Uytenbogart appear there with ages of 111 and 110, which is what a generational inversion looks like once the arithmetic is done. His real parentage is not known.',['415']);
app('wynantG','The family’s departure can be dated from the other end: a deed of 6 March 1653 in the Amsterdam notarial archive records him selling property there, and he is in New Netherland the following year.',['413']);

// ===== SCOTS AND DUTCH OF ALBANY =====
Object.assign(PEOPLE.TagnesL,{par:['TalexFalkirk'],
 bio:'Her father is named in her brother John Livingstone’s own autobiography, which is as good a source as this generation offers: Alexander Livingston, portioner of Falkirk.',bc:['417']});
add('TalexFalkirk',{n:'Alexander Livingston, portioner of Falkirk',line:L('TagnesL'),rel:'Your 9th great-grandfather',
 bio:'A portioner — the holder of a divided share of a larger estate — at Falkirk in Stirlingshire. His son John Livingstone, the covenanting minister, names him in his autobiography.',bc:['417']});
app('TalexLiv','The tradition that he was a grandson of a Lord Livingston does not survive examination. The parish historian who looked hardest at it concluded that his descent “cannot now be determined,” and Scott’s Fasti gives him no parents either. His parents are therefore left blank here rather than filled with a guess.',['417']);
Object.assign(PEOPLE.Tbrant,{par:['TaertHerm'],
 bio:'The director of Rensselaerswyck from 1646 and the founder, against the patroon’s own wishes, of what became Albany. His father is named in the Nijkerk marriage register of 19 December 1613.',bc:['418']});
add('TaertHerm',{n:'Aert Hermansz',line:L('Tbrant'),rel:'Your 9th great-grandfather',
 bio:'Of Nijkerk in Gelderland, named in the marriage register there on 19 December 1613.',bc:['418']});
Object.assign(PEOPLE.Tgoosen,{par:['TgerritVS','TmaritieB'],
 bio:'A brewer and magistrate of Beverwyck. The epithet “Van Nieuwkerke” sometimes attached to his father belongs to his own first wife, not to him.',bc:['415']});
add('TgerritVS',{n:'Gerrit Van Schaick',line:L('Tgoosen'),rel:'Your 8th great-grandfather',sp:['TmaritieB'],lk:1,bio:'Of the Netherlands; named as Goosen’s father in the Albany records.',bc:['415']});
add('TmaritieB',{n:'Maritie Barentse',line:L('Tgoosen'),rel:'Your 8th great-grandmother',sp:['TgerritVS'],lk:1,bio:'Named as Goosen’s mother.',bc:['415']});
Object.assign(PEOPLE.TmariaK,{par:['TjacobusK','TelisabethL'],
 bio:'Of the New York surgeon’s family; her grandfather Dr Hans Kierstede was the first physician of New Amsterdam and her grandmother Sara Roeloffs was the daughter of Anneke Jans, whose Manhattan farm became the subject of the longest-running inheritance suit in American history.',bc:['415']});
add('TjacobusK',{n:'Jacobus Kierstede',line:L('TmariaK'),rel:'Your 7th great-grandfather',sp:['TelisabethL'],lk:1,bio:'Of New York, a son of Dr Hans Kierstede and Sara Roeloffs.',bc:['415']});
add('TelisabethL',{n:'Elisabeth Louwerens',line:L('TmariaK'),rel:'Your 7th great-grandmother',sp:['TjacobusK'],lk:1,bio:'Of New York.',bc:['415']});

// ===== GEORGIA =====
app('TchapmanG','His service is not family tradition: it is in a federal pension file, sworn to by his widow. Charity Gordon, aged eighty, appeared in Walker County, Georgia on 2 October 1849 and stated that her husband had served under Captain John Cleveland in Colonel Benjamin Cleveland’s regiment, in General Rutherford’s brigade, and a ninety-three-year-old fellow soldier swore he had served beside him. She was pensioned at $63.88 a year. The file also says she married him in Newberry District, South Carolina on Christmas Day 1786, and that he died on 12 June 1813.',['416']);
Object.assign(PEOPLE.TcharityK,{bio:String(PEOPLE.TcharityK.bio||'')+' Her maiden name comes from her own mouth: in a later statement in the pension file she declared that “her name before her marriage was Charity King.” She was still giving evidence in her late eighties.',bc:['416']});
Object.assign(PEOPLE.TtollesonKi,{par:['TrichardKirby','TlovicyTol'],
 bio:'Named Tolleson for his mother’s family, which is how the connection is traceable at all.',bc:['424']});
add('TrichardKirby',{n:'Richard Kirby',line:L('TtollesonKi'),rel:'Your 5th great-grandfather',sp:['TlovicyTol'],lk:1,bio:'Of Georgia.',bc:['424']});
add('TlovicyTol',{n:'Lovicy Tolleson',line:L('TtollesonKi'),rel:'Your 5th great-grandmother',par:['TjohnTolleson'],sp:['TrichardKirby'],lk:1,
 bio:'A daughter of John Tolleson, and the approved line of descent for his patriot record.',bc:['424']});
add('TjohnTolleson',{n:'John Tolleson',line:L('TtollesonKi'),rel:'Your 6th great-grandfather',
 bio:'A patriot of the Revolution, recognised by both the Sons and the Daughters of the American Revolution — but for civil service rather than soldiering. What is recorded is jury duty in 1778 and 1779, which counted because serving on a revolutionary court meant recognising the new government. He is often given the rank of Major; the rank is not in the record.',bc:['424']});

// ===== MORGAN, ROBINSON, HOYT, STEENROD =====
Object.assign(PEOPLE.TabramM,{n:'Abraham Morgan',dates:'1756–1839',
 bio:'His gravestone in the Ely Cemetery at Lyme gives the dates exactly: born 7 September 1756, died 6 September 1839, aged 82 — one day short of his eighty-third birthday. The Morgan ancestry printed above him is another matter: the standard genealogy of James Morgan of New London, searched through, contains no Abraham of this family at all, and the “Richard Rose Morgan” sometimes put at its head rests on nothing. His parents are left open.',
 bc:['421']});
Object.assign(PEOPLE.TelizaR,{n:'Eliza Ann Robinson',dates:'1815–1876',par:['TsamuelRob','TruthCamp'],
 bio:'Born at Old Saybrook in 1815 and married to Elisha Ely Morgan on 28 July 1834. Her parents are established by two separate civil records rather than by a tree: her sister Elvira’s New York City death record names their mother Ruth Camp, and her own daughter Mary Frances Morgan’s New York marriage record names her as the mother.',
 bc:['421']});
add('TsamuelRob',{n:'Samuel Robinson',dates:'1785–1837',line:L('TelizaR'),rel:'Your 5th great-grandfather',sp:['TruthCamp'],bio:'Born at Durham in Connecticut on 5 December 1785.',bc:['421']});
add('TruthCamp',{n:'Ruth Camp',dates:'1786–1854',line:L('TelizaR'),rel:'Your 5th great-grandmother',sp:['TsamuelRob'],bio:'Born at Durham on 14 August 1786 and buried at Lyme.',bc:['421']});
Object.assign(PEOPLE.Tsabina,{par:['ThenrySheaff','TsabinaLydig'],
 bio:'Of Philadelphia; she married Goold Hoyt II on 19 January 1809. The name Lydig, which runs down the family afterwards, is her mother’s maiden surname — the couple gave it to their son Lydig Monson Hoyt, which is the internal evidence that her parents are right.',bc:['419']});
add('ThenrySheaff',{n:'Henry Sheaff',dates:'c. 1751–1820',line:L('Tsabina'),rel:'Your 5th great-grandfather',sp:['TsabinaLydig'],
 bio:'A Philadelphia wine merchant at 180 High Street, documented in the Jefferson papers as a supplier of wine to Thomas Jefferson from 1791 to 1804 and to George Washington. He suffered a stroke by 1815, retired, and died in New York.',bc:['419']});
add('TsabinaLydig',{n:'Sabina Lydig',line:L('Tsabina'),rel:'Your 5th great-grandmother',sp:['ThenrySheaff'],bio:'Her surname passed into the Hoyt family as a given name for three generations.',bc:['419']});
Object.assign(PEOPLE.TelizDim,{par:['TebenezerDim','TmaryBurr'],
 bio:'Married Goold Hoyt at Norwalk on 13 June 1765; the town record of the marriage survives, followed by the births of their children. The couple named a son Ebenezer Dimon Hoyt, which is the evidence for her father.',bc:['419']});
add('TebenezerDim',{n:'Ebenezer Dimon',line:L('TelizDim'),rel:'Your 6th great-grandfather',sp:['TmaryBurr'],lk:1,bio:'Of Fairfield in Connecticut.',bc:['419']});
add('TmaryBurr',{n:'Mary Burr',line:L('TelizDim'),rel:'Your 6th great-grandmother',sp:['TebenezerDim'],lk:1,bio:'Of the Fairfield Burrs.',bc:['419']});
app('ThannahGo','One document fixes her family without naming her father: on 20 February 1732/3 her husband signed a receipt to “Hannah Sayraore, his wife’s mother and guardian” — so her father was a Gould of the Norwalk area who died while she was a minor, and her mother, also Hannah, had remarried a Seymour. The receipt is James Hoyt’s acknowledgement of his wife’s portion of her father’s estate.',['419']);
app('TsimonHo','The Dorset origin long printed for him — born at Upwey in 1590 to John Hoyt and Ruth Smith — has been rejected outright: the standard modern authority writes, “we reject here all the Upwey dates, and also the identification of the first wife of Simon Hoyt.” The Upwey baptisms before 1654 have been missing since at least 1831, so there was never anything to read. The same authority points instead to West Hatch in Somerset. One pleasing detail fell out of the review: the second wife’s supposed surname Smith comes from a misread phrase in a court record, “The Smiths Goodman Hait’s brother” — a blacksmith’s shop, not a family name.',['420']);
app('TcornSt','The two wives usually given for him are one woman counted twice. Only one wife appears in any record: Amy, born 1743 and died 1827, buried in the Stone Church ground in Ohio County under the name Amy Steenrod Brown, having remarried after his death. The “Mary Elizabeth Caldwell” who appears alongside her has no stone, no probate entry and no church record anywhere, and the only dates ever attached to her are Amy’s own. The naming evidence settles it: Cornelius and his wife called a son Briggs Steenrod, and a son is given his mother’s maiden surname, not a second wife’s.',['422']);
add('TamySteenrod',{n:'Amy Steenrod',dates:'1743–1827',line:L('TcornSt'),rel:'Your 5th great-grandmother',sp:['TcornSt'],lk:1,
 bio:'Married Cornelius Steenrod about 1759 and bore his children from 1760 to 1791, among them a son named Briggs for her own family. Widowed in 1796, she married a Brown, and lies in the Stone Church ground in Ohio County as Amy Steenrod Brown — remembered by her first husband’s name thirty-one years after his death.',bc:['422']});
PEOPLE.TcornSt.sp=[...new Set([...(PEOPLE.TcornSt.sp||[]),'TamySteenrod'])];
if(PEOPLE.Tdaniel&&!(PEOPLE.Tdaniel.par||[]).length)PEOPLE.Tdaniel.par=['TcornSt','TamySteenrod'];

// ===== LAURENCE AND JOAN =====
app('laurence','His own obituary in the Post supplies the detail that explains the marriage. “Stern was a newspaper child,” Richard Harwood wrote. “His father, Augustus (Gus) Stern worked in Washington for many years as a copy editor for various local newspapers, the last being The Post.” Larry served in the Army after the war, got his first taste of the trade on Stars and Stripes, and was then “educated at the University of Missouri and the New School for Social Research” — which put him in Columbia, Missouri about 1948 to 1951, and is how a Washington newspaperman came to marry a St. Louis woman. He joined the Post in 1952.',['423']);
Object.assign(PEOPLE.joan,{dates:'b. c. 1927',
 bio:'From St. Louis, Missouri, and twenty-three when she married Laurence Stern in 1951 — almost certainly a meeting out of his University of Missouri years at Columbia. They later divorced; she remarried, and died as Ann Sommers somewhere around the turn of the century. Her parents have not yet been found, and the search is unusually hard because Davis is among the commonest surnames in the country. Two clues point the way, and both are surnames hiding inside given names: her own middle name, Jule, and her son’s name, Gunther, which the family confirms is a surname from her side. A Davis who married a Gunther in St. Louis in the early 1920s is what to look for.',
 bc:['423']});

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1613.96,'19 Dec 1613','Aert Hermansz is named at Nijkerk','In the marriage register of Nijkerk in Gelderland — the entry that gives Brant van Slichtenhorst, the founder of Albany, a father.',['TaertHerm','Tbrant'],'nijkerk',['418']);
E(1619.46,'16 Jun 1619','Tryntje Melchers is baptised in Amsterdam','The entry names Melchior Rochals and Neeltje Cornelis. She would cross to New Netherland in 1654 with five Amsterdam-born children.',['tryntje','TmelchiorR','TneeltjeC'],'amsterdamC',['413']);
E(1620.96,'14 Dec 1620','Anthony de Hooges is baptised in Amsterdam','Twenty-one years later he was secretary of Rensselaerswyck, keeping the memorandum book that is now one of the chief records of the upper Hudson.',['anthonyH','TjohannesH','TmariaTij'],'amsterdamC',['413']);
E(1636.65,'26 Aug 1636','Albert Andriessen signs as “van Fredrickstadt”','Aged twenty-nine. One clause of one contract is the whole evidence for his Norwegian origin — and it is enough, where the parents printed above him are not.',['albertB'],'fredrikstad',['414']);
E(1732.14,'20 Feb 1732/3','James Hoyt receipts his wife’s portion','To “Hannah Sayraore, his wife’s mother and guardian.” Hannah Gould’s father had died while she was a minor and her mother had remarried a Seymour — a whole family situation recoverable from a single probate receipt.',['ThannahGo'],'norwalk',['419']);
E(1786.98,'25 Dec 1786','Chapman Gordon marries Charity King','In Newberry District, South Carolina. She stated the date herself sixty-three years later, in a pension claim.',['TchapmanG','TcharityK'],null,['416']);
E(1849.75,'2 Oct 1849','Charity Gordon swears to her husband’s service','Aged eighty, in Walker County, Georgia, she described his service under Captain John Cleveland in Colonel Benjamin Cleveland’s regiment. A ninety-three-year-old swore he had served beside him. She was pensioned at $63.88 a year.',['TcharityK','TchapmanG'],'walkerGA',['416']);
E(1948.5,'c. 1948–51','Laurence Stern at the University of Missouri','After the Army and Stars and Stripes. It is the likeliest answer to how a Washington newspaperman met a woman from St. Louis.',['laurence','joan'],'columbiaMO',['423']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['TchapmanG','TcharityK','ok','Chapman Gordon’s Revolutionary service','Not tradition but a federal pension file, W356. His widow Charity appeared in Walker County, Georgia on 2 October 1849, aged eighty, and described his service under Captain John Cleveland in Colonel Benjamin Cleveland’s regiment in Rutherford’s brigade; a ninety-three-year-old man swore he had served beside him; she was pensioned at $63.88 a year from 4 March 1836. The file gives the marriage as Newberry District, South Carolina, 25 December 1786, and his death as 12 June 1813, and in a later statement she gave her own maiden name as Charity King.',['416']]);
PROOF.push(['TcornSt','TamySteenrod','likely','The two wives of Cornelius Steenrod','They are one woman. Only Amy appears in any record — a gravestone, a probate entry and a cemetery transcription, all in Ohio County. “Mary Elizabeth Caldwell” has none of those, and the only dates ever given for her, a birth about 1743 and a death after 1791, are Amy’s own gravestone dates and an inference from the last child’s birth. Against that, a son was named Briggs Steenrod, and American families of this period gave a son the mother’s maiden surname. The simplest reading that fits every surviving record is one marriage about 1759, children from 1760 to 1791, widowhood in 1796, a remarriage to a Brown, and death in 1827.',['422']]);
PROOF.push(['TsimonHo','TsimonHo','no','Simon Hoyt of Upwey, Dorset','Rejected by the standard authority on the Great Migration, whose words are: “we reject here all the Upwey dates, and also the identification of the first wife of Simon Hoyt.” The Upwey story — born 20 January 1590 to John Hoyt and Ruth Smith, first wife Deborah Stowers — came from footnotes published in 1903 and was doubted by two later scholars before being tested; the Upwey baptisms before 1654 have been missing since at least 1831, so there was nothing behind it. His origin is now placed in Somerset, probably West Hatch. The Michael Hoyte now often named as his father is a hypothesis, not a record, and is not followed here.',['420']]);
PROOF.push(['abrahamVp','abrahamVp','no','Abraham Verplanck’s supposed parents','The parents attached to him on the large public trees are his own son and daughter-in-law, Isaac Verplanck and Abigail Uytenbogart, who appear there with ages of 111 and 110. That is a generational inversion, not a pedigree. His real parentage is unknown, and the line stops with him.',['415']]);
PROOF.push(['TagnesL','TalexFalkirk','ok','Agnes Livingstone’s father','Named in her brother John Livingstone’s own autobiography as Alexander Livingston, portioner of Falkirk. A sibling writing about his own father is about as direct as sixteenth-century Scottish evidence gets. The grander claim made for the generation above — that Rev. Alexander of Kilsyth was a grandson of a Lord Livingston — is a separate question, and the parish historian who examined it concluded his descent “cannot now be determined.”',['417']]);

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
bad.slice(0,14).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
