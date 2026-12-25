const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,REC,VOY,ORIG,PROOF,CONF,NEXT,STORY,DEPTH,OTHER}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const P=(k,o)=>{PEOPLE[k]=Object.assign({lk:1},o)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const holgate=note('Jerome B. Holgate, <i>American Genealogy</i> (Albany, 1848), 66\u201373. <a href="https://archive.org/details/cu31924029818576">archive.org</a>');
const nnbw=note('<i>Nieuw Nederlandsch Biografisch Woordenboek</i>, deel 3 (Leiden, 1914); Van Langeraad and Visscher, <i>Biographisch woordenboek van protestantsche godgeleerden in Nederland</i>, deel 1 (1907); and A. J. van der Aa, <i>Biographisch woordenboek der Nederlanden</i>, deel 2 (1854) \u2014 three independent dictionaries agreeing. <a href="https://www.dbnl.org/tekst/molh003nieu03_01/molh003nieu03_01_0107.php">dbnl.org</a>');
const saaTj=note('Stadsarchief Amsterdam, archief 5001, Ondertrouwregister deel 432, 1627\u20131628, folio 384 \u2014 the betrothal of Pieter Tjercks, 1 October 1627, read from the register scan itself. <a href="https://www.openarchieven.nl/saa:2932afce-801c-4d53-b234-78005ea1ed8a">Open Archieven</a>');
const saaMe=note('Stadsarchief Amsterdam, archief 5001, Ondertrouwregister deel 432, 1627\u20131628, folio 152 \u2014 the betrothal of Cornelis Melijn, 22 April 1627, read from the register scan itself. <a href="https://www.openarchieven.nl/saa:e6233f4c-dcba-451c-9a81-059e764581f0">Open Archieven</a>');
const riker=note('James Riker, <i>Annals of Newtown, in Queens County, New-York</i> (New York, 1852), 36. <a href="https://archive.org/details/annalsofnewtowni00rike">archive.org</a>');
const pearson=note('Jonathan Pearson, <i>Contributions for the Genealogies of the First Settlers of the Ancient County of Albany</i> (Albany, 1872). <a href="https://archive.org/details/contributionsfor00pear">archive.org</a>');
const fernow=note('Berthold Fernow, ed., <i>The Records of New Amsterdam from 1653 to 1674</i> (New York, 1897), vol. 2, 349, and vol. 7, 159. <a href="https://archive.org/details/recordsofnewamst02newy">archive.org</a>');
const rdcMarr=note('<i>Marriages of the Reformed Dutch Church of New York, 1639\u20131801</i>, Collections of the New York Genealogical and Biographical Society, vol. 1. <a href="https://archive.org/details/recordsofreforme01coll">archive.org</a>');
const gwSchuyler=note('George W. Schuyler, <i>Colonial New York: Philip Schuyler and His Family</i> (New York, 1885), vol. 1, 99\u2013100. <a href="https://archive.org/details/colonialnewyorkp01schu">archive.org</a>');

// ========== MERGE THE DUPLICATED VIGNE COUPLE ==========
// The tree carried this one couple twice, from the two halves of the research.
set('mariaV','par',['guillaumeV','adrienne']);
delete PEOPLE.TgeleynVinge;
delete PEOPLE.TadrianaCuv;
set('guillaumeV','n','Guleyn Vigne');
set('guillaumeV','aka','Guillaume, Gulyn, Julian');
set('guillaumeV','lk',0);
set('guillaumeV','bio','From Valenciennes, now in France, and one of the first householders of New Amsterdam, reached about 1624 when the colony began. His name is spelled five ways in the records \u2014 Guleyn, Gulyn, Guillaume, Julian, Vigne, Vinje, Vinge \u2014 which is why this tree carried him twice over, once from each half of the research, until the two were recognised as one man. His son Jan is reputed the first male child of European parents born in New Netherland. What proves the family is not a genealogist\u2019s say-so but a court record: on 3 May 1657 \u201cthe heirs of dec<sup>d</sup> Aryaentie Cuvilje\u201d sued over broken fences and damaged grain, and the paper is signed by Abraham Verplanck, J. Vinge, and the mark of Dirck Folckertsen \u2014 a son-in-law, a son and another son-in-law acting together. The editor of those records sets the family out in full: \u201cMaria Vinje, wife of Abraham Verplanck, was a daughter of Ariantje Cuvillie, widow of Gulyn Vinje ... Dirck Volkersen married Christina Vinje, and Cornelis van Tienhoven the third sister Rachel. Jan Vinje, ex-Schepen at this time, was their brother.\u201d {'+fernow+'} Valenciennes itself is asserted twice in print and cited to no record, so it is likely rather than proved; the Walloon registers that would settle it are not reachable here.');
set('adrienne','n','Adriana Cuvilje');
set('adrienne','aka','Adrienne Cuvellier, Aryaentie');
set('adrienne','lk',0);
set('adrienne','bio','From Valenciennes. She outlived Guleyn Vigne, married Jan Jansen Damen, and died in 1655 \u2014 and it is under her name, not her first husband\u2019s, that the family appears acting together in the New Amsterdam court in 1657, as \u201cthe heirs of dec<sup>d</sup> Aryaentie Cuvilje\u201d. Her surname is spelled Cuvilje, Cuvellier, Cuvel and Cuveille in different hands. {'+fernow+'}');

// ========== SCHUYLER: A NEW GENERATION FROM THE REGISTER ==========
set('TpieterTj','par',['TtjerckJans']);
set('TpieterTj','dates','b. c. 1601');
set('TpieterTj','lk',0);
set('TpieterTj','bio','A baker in Amsterdam, and his own betrothal entry has now been read in the register itself \u2014 which gives him a father the standard Schuyler authority never had. On 1 October 1627 he appeared before the Amsterdam commissioners as \u201cPieter Tjercks ... backer, oudt 26 jaren\u201d \u2014 baker, aged twenty-six, so born about 1601 \u2014 \u201cgeass<sup>t</sup> met Tjerck Jans sijn vader\u201d, assisted by Tjerck Jans his father, living on the Stroommarkt. His bride is indexed by the city archive as \u201cGeertruij van Scholer\u201d with the note that \u201cPhilips, Geertruij\u201d is a variant of the same name, which is why this tree carries her under both. The place of his own birth is in the entry but the letterforms will not yield a reading, so the \u201cGerman-born\u201d of the older note is consistent with the page and not proved by it. {'+saaTj+'} How much this adds is clear from what the standard account admits: \u201cLittle or nothing is known of his family in Holland. No trace has been found of the Schuylers in Holland in modern times.\u201d {'+gwSchuyler+'}');
P('TtjerckJans',{n:'Tjerck Jansz',dates:'living 1627',line:'l',lk:0,
 bio:'Of the Stroommarkt in Amsterdam, and the furthest this family reaches. He is known from one line in one register: on 1 October 1627 he stood with his son at the son\u2019s betrothal, entered as \u201cTjerck Jans sijn vader\u201d. Those are the load-bearing words on the page and they are clearly legible. Nothing else of him is recorded. {'+saaTj+'}'});
set('Tgeertruy','aka','Geertruij van Scholer');

// ========== BAUDARTIUS: TWO NEW GENERATIONS ==========
set('TmaryBau','dates','1600\u20131630');
set('TmaryBau','par',['TwillemBau','TbarbaraMaer']);
set('TmaryBau','lk',0);
set('TmaryBau','bio','Born in 1600, married Hendrick Beekman at Zutphen in Guelderland on 24 January 1621 as his second wife, and died at Berg on 17 September 1630, leaving the son who carried the family to New Amsterdam. Her mother is not named in the American sources, but the Dutch dictionaries make it nearly certain: her father\u2019s first wife, Barbara Maertens, died in 1612 and he did not marry again until 1617, so a daughter born in 1600 is hers. Two of Mary\u2019s sisters turn up as sponsors at baptisms in New Amsterdam \u2014 \u201cAnna and Gertrude Baudartius\u201d in 1652, \u201cHester Baudartius\u201d in 1653 \u2014 and a daughter Anna is named among the children of that first marriage. {'+holgate+'} {'+nnbw+'}');
P('TwillemBau',{n:'Rev. Willem Baudartius',dates:'1565\u20131640',line:'l',lk:0,sp:['TbarbaraMaer'],par:['TguliaemBau','TmariaZach'],
 bio:'Minister of the Reformed Church at Zutphen, and one of the translators of the Statenvertaling, the Dutch state Bible. Born at Deinze in Flanders on 13 February 1565 and died at Zutphen on 15 December 1640. Three Dutch biographical dictionaries, compiled independently in 1854, 1907 and 1914, give his birth, his death and his parents in the same terms. He was called to Kampen, married there, lost that wife at Zutphen in 1612 after the birth of her ninth child, and married again in 1617. {'+nnbw+'}'});
P('TbarbaraMaer',{n:'Barbara Maertens',dates:'d. 1612',line:'l',sp:['TwillemBau'],
 bio:'Daughter of Maerten Alberts, formerly burgomaster of Kampen, and the mother of Willem Baudartius\u2019s nine children. She died at Zutphen in 1612 after the ninth was born. {'+nnbw+'}'});
P('TguliaemBau',{n:'Guliaem Baudaert',dates:'d. 1574',line:'l',lk:0,sp:['TmariaZach'],
 bio:'Of Deinze in Flanders, and a refugee from the Spanish inquisition in the Low Countries. He fled in 1565, the year his son was born, from the inquisitor Titelmann, and died in exile in 1574 \u2014 at Sandwich in Kent, where many of the Flemish Protestants went. The family name is also written Baudaert and Bauwaert. {'+nnbw+'}'});
P('TmariaZach',{n:'Maria Zachmortel',aka:'Vermortel, Zach-Martel',dates:'d. 1581',line:'l',lk:0,sp:['TguliaemBau'],
 bio:'Wife of Guliaem Baudaert of Deinze. Widowed in exile in 1574, she died at Ghent on 28 September 1581. The three dictionaries spell her Zach-Martel, Zach-mortel and Zachmortel or Vermortel. {'+nnbw+'}'});

// ========== BEEKMAN: THE STUNNING CORRECTION AND A NEW GENERATION ==========
set('TagnesS','n','Agnes Stuning');
set('TagnesS','dates','1557\u20131614');
set('TagnesS','lk',0);
set('TagnesS','bio','This tree said her name \u201cappears in none of the printed sources searched for this family\u201d. That was wrong, and the correction is worth making plainly: she is in print, in Holgate\u2019s <i>American Genealogy</i> of 1848, spelled Stuning with one n, and with more detail than the compiled trees carry \u2014 \u201cmarried Agnes Stuning, at Cleves, who was born Jan. 13, 1557, and died at Mulheim, March 10, 1614.\u201d What remains true is the warning behind the old note: Holgate cites no record for any of it, and the whole Cologne pedigree descends from a family manuscript, so it is likely rather than proved. But it is not unprinted. {'+holgate+'}');
set('TgerardusB','par',['TcorneliusB','TchristianaH']);
set('TgerardusB','bio','Born at Cologne on 17 May 1558, he studied divinity at Frankendael in 1576, 1577 and 1578, and was \u201cconversant with the Latin, French, Italian, and German languages\u201d \u2014 the source of the family story that he could speak, think and dream in five. After his wife died at M\u00fclheim in March 1614 he became auditor and secretary of the electoral chamber at Cleves. He died at Emmerich on 31 January 1625, aged sixty-six. {'+holgate+'}');
P('TcorneliusB',{n:'Cornelius Beekman',line:'l',sp:['TchristianaH'],
 bio:'The head of the family in Holgate\u2019s account, said to have flourished about 1470 \u2014 which cannot be right for the father of a man born in 1558 and is a sign of how loosely the early end of this pedigree is held. He married at Cologne and had two sons, Engelbert and Gerard. Printed, uncited, and carried here as the furthest reach of a family manuscript rather than as established fact. {'+holgate+'}'});
P('TchristianaH',{n:'Christiana Huygens',dates:'d. 1606',line:'l',
 bio:'Married Cornelius Beekman at Cologne. Holgate prints her death as 4 December 1506, which is plainly a misprint for 1606. {'+holgate+'}'});

// ========== ANNA LIEVENS'S FATHER ==========
set('TannaLi','par',['TlievenJans']);
set('TannaLi','bio','Married Goosen Gerritse Van Schaick in 1657, and her father\u2019s forename \u2014 a blank in the Albany genealogies \u2014 can now be filled. Pearson prints him only as \u201c\u2014\u2014\u2014 Janse\u201d, who in 1657 sold Andries Andriesen a house and plantation of twenty-five morgens at Newtown adjoining Hellgate. Riker, writing twenty years earlier about Newtown itself, names the owner of exactly that land: Lieven Jansen, one of five men holding strips \u201cof about fifty acres each\u201d on the river, whose briefs \u201call bore date in 1653 or 1654\u201d. Twenty-five morgens is about fifty acres; the place, the dates and the children\u2019s patronymic Lievens all agree. {'+pearson+'} {'+riker+'} She outlived her husband, joined the Dutch Church in New York with her daughter Margareta in September 1691, and made her will on 27 April 1702; it names a son Levinus \u2014 her father\u2019s name again \u2014 four daughters, and her granddaughter Margariet, wife of Robert Livingston the Nephew.');
P('TlievenJans',{n:'Lieven Jansen',dates:'fl. 1653\u20131657',line:'l',lk:0,
 bio:'Of Newtown in Queens County, on the Hellgate side, where he held about fifty acres on the river under a brief of 1653 or 1654 and sold the plantation in 1657. He is the \u201c\u2014\u2014\u2014 Janse\u201d of the Albany genealogies, whose forename those books left blank; the Newtown historian had printed it all along. {'+riker+'} {'+pearson+'}'});

// ========== MELYN ==========
set('TcornelisM','dates','c. 1601\u20131674');
set('TcornelisM','bio','Orphaned young at Antwerp and apprenticed to a tailor; he became patroon of Staten Island. His own betrothal entry at Amsterdam has now been read from the register scan and it confirms both halves of that: on 22 April 1627 he appeared as \u201cCornelis Melijn van Antwerpen, oudt 25 jaren, geen ouders hebbende\u201d \u2014 of Antwerp, aged twenty-five, having no parents. So he was born about 1601 or 1602 and both his parents were dead by the spring of 1627, which is what the family tradition of an orphan at five amounts to in a record. He married Jannetje Ariaens, and their children\u2019s Amsterdam baptisms run from 1628 to 1640. {'+saaMe+'}');
set('TandriesM','bio','Of Antwerp, and named as Cornelis Melyn\u2019s father only in compiled accounts. Nothing reachable confirms him. His son\u2019s betrothal of April 1627 says only \u201cgeen ouders hebbende\u201d, having no parents, which fits a death before then but names nobody; the surname Gheudinx given to his wife returns no record anywhere in the Dutch indexes; the standard printed life of Cornelis Melyn calls him merely \u201ca gentleman of fair position and fine estate\u201d and gives him no parentage at all; and the one monograph on the Melyn patroonship is access-restricted. Antwerp\u2019s sixteenth-century registers, at the Felixarchief, are where this would be settled. {'+saaMe+'}');

// ========== KIERSTEDE: A NEGATIVE THAT DOES NOT OVERTURN THE LINK ==========
set('TjacobusK','bio','Of New York, a son of Dr Hans Kierstede, the first physician of New Amsterdam, and Sara Roeloffs, daughter of Anneke Jans. He married Elisabeth Louwerens at New York on 14 June 1703, by licence, and their daughter Maria was baptised there on 2 April 1704. One check made against this is worth recording, together with why it does not overturn it: the complete printed marriage register of the Reformed Dutch Church of New York, read through for every Kierstede entry, contains no marriage of a Kierstede to a Louwerens on that date or any other. That is a real negative, but it is a negative about the church register, and this marriage is recorded as a licence \u2014 a separate series kept by the colonial government, in which a couple married outside the Dutch church would appear and in the consistory\u2019s book would not. The baptism of a daughter in April 1704 also stands independently of either. The pairing is kept, with the caution that an Elisabeth Louwerens and a Jacobus Kierstede also appear together in New York baptisms around 1750, two generations later, and the two couples must not be run together. {'+rdcMarr+'}');

NEXT.push(['New York baptisms 1639\u20131730','The one volume that would move two Dutch questions at once \u2014 the baptisms of the Reformed Dutch Church of New York for 1639 to 1730, Collections of the New York Genealogical and Biographical Society volume 2 \u2014 is not on archive.org. It holds the 1650 sponsor entry that bears on the de Boog mother\u2019s family, and it would separate the two Jacobus Kierstede marriages.','']);
NEXT.push(['Antwerp and Gelderland registers','Two families stop at a national archive. Cornelis Melyn\u2019s parents need Antwerp\u2019s sixteenth-century parish registers at the Felixarchief, which no open index covers. Aert Hermansz of Nijkerk in Gelderland needs the Nijkerk registers at the Gelders Archief; the open Dutch index has no Nijkerk coverage at all, and the site that does index them is behind a bot gate.','']);
NEXT.push(['The Amsterdam register scans','The city archive serves full-size scans of its own betrothal registers with no login, and two seventeenth-century pages were read directly this way \u2014 which is how Pieter Tjercks gained a father and Cornelis Melyn gained a birth year. The same route is open for any Amsterdam entry in the open index, and is far better than any compiled abstract of it.','']);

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
console.log('people',Object.keys(PEOPLE).length,'notes',Object.keys(NOTES).length,'leads',NEXT.length);
