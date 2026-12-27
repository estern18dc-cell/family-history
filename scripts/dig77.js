const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

/* =================================================================
   1. ISAAC COLTON's parents -- and a correction to our own text.
   ================================================================= */
const nBurt=note('Henry M. Burt, <i>The First Century of the History of Springfield</i>, vol. II, pp. 548\u20139: '+
 '\u201cGeorge Colton, known to his descendants as Quarter-master George, married Deborah Gardner of Hartford in 1664. His wife died September 5, 1689, and he married second, Widow Lydia Lamb, March 1, 1692. '+
 'She died February 13, 1699 and he died December 17, 1699. For seventeen years he was one of the Selectmen\u2026\u201d and then the children, beginning \u201cIsaac, b. November 21, 1646, m. Mary Cooper.\u201d '+
 'At p. 549: \u201c<b>Isaac Colton, son of Quartermaster George, married Mary Cooper, daughter of Thomas Cooper, June 20, 1670. He died September 3, 1700</b> and his widow married Edward Stebbins, October 18, 1701, and died August 29, 1742.\u201d '+
 'Burt\u2019s \u201cin 1664\u201d for George\u2019s own marriage is plainly a slip, since the eldest child of it was born in 1646. '+
 '<a href="https://archive.org/details/firstcenturyofhi021899spri">archive.org</a>');

const nEldest=note('Two sources make Isaac the eldest son, not the second. Savage, <i>Genealogical Dictionary</i>, vol. I: \u201c<b>ISAAC, Springfield, eldest s. of the preced.</b> with brs. Ephraim, and Thomas, took o. of alleg. the last day of Dec. 1678\u2026 was made freem. with br. John, 1690\u201d. '+
 'And the Longmeadow family register, printed in the town\u2019s 1883 centennial proceedings, reaches it from the other side: \u201c2d Generation. <b>Ephraim Colton, second son of George and Deborah</b>, was married Nov. 17, 1670, to Mary Drake.\u201d '+
 'Ephraim was born in April 1648, Isaac in November 1646; if Ephraim was the second son, Isaac was the first. '+
 '<a href="https://archive.org/details/proceedingsatcen00long">archive.org</a>');

const nColtOrig=note('The Colton origin at Sutton Coldfield in Warwickshire is a tradition and is flagged as one by everybody who repeats it. Savage: \u201cGEORGE, Springfield 1644, came from Sutton Coldfield, <b>as is said</b>, Co. Warwick\u2026\u201d '+
 'The Longmeadow register: \u201cGeorge Colton\u2026 <b>is said to</b> have come from a town in England, called Suttancofield.\u201d Neither cites a record, and no Colton family genealogy could be found to test it against.');

P('georgeColton',{n:'Quartermaster George Colton',dates:'d. 1699',line:'k',lk:0,
 bio:'At Springfield by 1644 and one of the first settlers of the part of it that became Longmeadow. He was known to his descendants simply as Quartermaster George, '+
 'from the militia rank the records give him; he was a selectman for seventeen years, a freeman in 1665, a grantee of Suffield in 1670, and three times the town\u2019s deputy{'+nBurt+'}. '+
 'He married Deborah Gardner of Hartford. She died on 5 September 1689, and he married a widow, Lydia Lamb, in March 1692 and died on 17 December 1699{'+nBurt+'}. '+
 'Nine children are recorded, of whom Isaac was the eldest{'+nBurt+','+nEldest+'}. '+
 'Every account sends him from Sutton Coldfield in Warwickshire, and every account hedges it \u2014 \u201cas is said\u201d, \u201cis said to have\u201d \u2014 so it is set down here as the tradition it is and not as his origin{'+nColtOrig+'}.'});

P('deborahGardner',{n:'Deborah Gardner',dates:'d. 1689',line:'k',lk:0,
 bio:'Of Hartford, and the mother of all nine of Quartermaster George Colton\u2019s children. She died on 5 September 1689{'+nBurt+'}. '+
 'Four separate accounts of this family give her as \u201cDeborah Gardner of Hartford\u201d and none of them names her father, so her own parentage is simply not established{'+nBurt+'}.'});

set('TisaacColton','par',['georgeColton','deborahGardner']);
set('TisaacColton','lk',0);
set('TisaacColton','bio','Born on 21 November 1646, the <b>eldest</b> son of Quartermaster George Colton of Springfield and his wife Deborah Gardner{'+nBurt+','+nEldest+'}. '+
 'He married Mary, daughter of Thomas Cooper, on 20 June 1670, settled at Longmeadow, and died there on 3 September 1700; his widow married Edward Stebbins the next year and lived until 1742{'+nBurt+'}. '+
 'This entry used to call him the second son. He was the first: Savage calls him \u201celdest s.\u201d, and the Longmeadow family register, counting from the other end, calls his brother Ephraim \u201csecond son of George and Deborah\u201d{'+nEldest+'}.');

PROOF.push(['TisaacColton','georgeColton','ok','Isaac Colton\u2019s parents: Quartermaster George Colton and Deborah Gardner',
 'Springfield\u2019s own history prints the family twice over, once under the father and once under the son, and the two agree. '+
 'Under George: the children begin \u201cIsaac, b. November 21, 1646, m. Mary Cooper\u201d. Under Isaac: \u201cIsaac Colton, son of Quartermaster George, married Mary Cooper, daughter of Thomas Cooper, June 20, 1670. He died September 3, 1700.\u201d '+
 'Both dates match what this tree already held for him. Savage and Hinman give the same nine children to the same parents. '+
 'One correction came out of the check: he was the eldest son, not the second, which is what this tree used to say.',[nBurt,nEldest]]);

/* =================================================================
   2. ANNA LORD's parents.
   ================================================================= */
const nDorWill=note('The will of Dorothy Lord of Hartford, dated 8 February 1669 and proved 14 May 1675, abstracted in Manwaring\u2019s <i>Digest of the Early Connecticut Probate Records</i>, vol. I, pp. 215\u20136, from Hartford Probate Records vol. III, p. 142. '+
 'She leaves her moveable estate in five parts, to \u201cmy son William Lord, my gr. son Richard Lord, <b>my daughter Stanton</b>, my daughter Gilbert, and the Children of my daughter Ingersoll\u201d, '+
 'and then, item by item: \u201cI give unto <b>my daughter Stanton my Great Brass Pann &amp; my great Bible</b>.\u201d '+
 'The inventory was taken on 12 May 1675, which dates her death to that spring rather than to the 1676 the printed genealogies give. '+
 '<a href="https://archive.org/details/digestofearlycon01manw">archive.org</a>');

const nLordShip=note('Savage, <i>Genealogical Dictionary</i>, vol. III: \u201cTHOMAS, Hartford, came in the <b>Elizabeth and Ann, 1635, from London, aged 50, with w. Dorothy, 46; and ch. Thomas, 16; Ann, 14</b>; William, 12; John, 10; Robert, 9; Annie, 6; and Dorothy, 4; '+
 'call. at the London custom-ho. a smith; <b>but that may have been a godly deception</b>. His eldest s. Richard, had been sent over three yrs. bef\u2026 was an orig. propr. and among first sett.\u201d of Hartford. '+
 'The ages put Ann\u2019s birth about 1621. Savage\u2019s aside is worth keeping: a trade was what got a man through the customs house in 1635, and he suspected the Lords of claiming one.');

const nDrLord=note('A caution about the printed Stanton genealogy, which calls Anna\u2019s father \u201cDr. Thomas Lord\u201d and gives him the bone-setting licence the Connecticut General Court granted in 1652. '+
 'That licence belongs to his son. Savage keeps them apart: \u201cTHOMAS, Wethersfield, s. of the preced. b. in Eng. <b>was a physician and surg.</b> for whose serv. the Gen. Ct. made liberal contr. in 1652\u2026 He d. a. 1661.\u201d '+
 'The father, who crossed as a declared smith, was not a doctor. The parentage the Stanton genealogy states is right; the title it attaches is not.');

P('thomasLordHart',{n:'Thomas Lord of Hartford',dates:'b. c. 1585',line:'k',lk:0,
 bio:'One of the original proprietors and first settlers of Hartford. He sailed from London in the <i>Elizabeth and Ann</i> in 1635, aged fifty, with his wife Dorothy and six of their children, '+
 'and was entered at the London custom house as a smith \u2014 a trade Savage suspected he claimed to get through, \u201cbut that may have been a godly deception\u201d{'+nLordShip+'}. '+
 'His eldest son Richard had been sent over three years before. The date of his own death has never been established{'+nLordShip+'}. '+
 'He is often styled \u201cDr. Thomas Lord\u201d; that belongs to his son of the same name, the Wethersfield physician whom the General Court paid for his services in 1652{'+nDrLord+'}.'});

P('dorothyLord',{n:'Dorothy, wife of Thomas Lord',dates:'c. 1589\u20131675',line:'k',lk:0,
 bio:'Aged forty-six when she crossed in 1635, so born about 1589{'+nLordShip+'}. She outlived her husband by many years and made her own will at Hartford on 8 February 1669, '+
 'dividing her moveable estate five ways and leaving her daughter Stanton \u201cmy Great Brass Pann &amp; my great Bible\u201d{'+nDorWill+'}. '+
 'The inventory of her estate was taken on 12 May 1675 and the will proved two days later, so she died that spring, not in 1676 as the printed genealogies have it{'+nDorWill+'}. '+
 'Her maiden name is not known. The nineteenth-century Hartford genealogist who worked through these same probate records left it as a blank on the page, and nothing found since has filled it.'});

set('TannaLord','par',['thomasLordHart','dorothyLord']);
set('TannaLord','lk',0);
set('TannaLord','dates','c. 1621\u20131688');
set('TannaLord','bio','Born about 1621 and brought to New England at fourteen, in the <i>Elizabeth and Ann</i> from London in 1635, where the passenger list enters her simply as \u201cAnn Lord, 14\u201d{'+nLordShip+'}. '+
 'She married Thomas Stanton about 1637 \u2014 the year is an estimate, as the Stanton genealogy itself admits that the time of his arrival and marriage is not known \u2014 and outlived him by ten years.\n\n'+
 'Her mother\u2019s will is what fixes her place in the family: Dorothy Lord of Hartford leaves a share of her estate to \u201cmy daughter Stanton\u201d, and then \u201cmy Great Brass Pann &amp; my great Bible\u201d to her by name{'+nDorWill+'}. '+
 'The will says \u201cdaughter Stanton\u201d and not Ann, so the forename comes from the passenger list and the relationship from the will \u2014 two chains rather than one, both sound. '+
 'A quarrel helps too: when the General Court fined her brother Richard Lord five pounds in October 1643 \u201cfor his miscariedge in draweing his sowrd\u201d while arguing with Thomas Stanton over trading for Indian corn, '+
 'the two men were brothers-in-law.');

PROOF.push(['TannaLord','thomasLordHart','ok','Anna Lord\u2019s parents: Thomas and Dorothy Lord of Hartford',
 'Her mother\u2019s own will carries it. Dorothy Lord of Hartford, making her will in February 1669, divides her moveable estate among five parties including \u201cmy daughter Stanton\u201d, '+
 'and leaves her, by a separate item, \u201cmy Great Brass Pann &amp; my great Bible\u201d. The will was proved in May 1675. '+
 'The forename is supplied by the 1635 passenger list of the <i>Elizabeth and Ann</i>, which carries Thomas Lord, 50, his wife Dorothy, 46, and \u201cAnn Lord, 14\u201d among the children. '+
 'A third strand is the General Court\u2019s fine on her brother Richard in 1643 for drawing his sword at Thomas Stanton. '+
 'One thing the printed Stanton genealogy gets wrong should not be carried over: it calls her father \u201cDr. Thomas Lord\u201d, which belongs to her brother of the same name.',[nDorWill,nLordShip,nDrLord]]);

/* =================================================================
   3. JANE PINKNEY's father.
   ================================================================= */
const nJac2=note('Donald Lines Jacobus, <i>History and Genealogy of the Families of Old Fairfield</i>, which states this from both sides. '+
 'Under Dimon, p. 186: \u201cDimon, Moses, s. of Moses\u2026 Born at Fairfield, 7 Oct. 1672. Capt. Moses d. 7 Aug. 1748\u2026 <b>Married (1) Jane Pinkney, dau. of Philip.</b>\u201d '+
 'Under Pinkney, p. 482: \u201cWill 9 Jan. 1688/9, proved 28 Feb. 1688/9; son Thomas, Exec\u2019r; sons John, William, Thomas, lands in Eastchester; <b>unmarried daus., Elizabeth, Jean, Ann, Deborah</b>, \u00a310 each; daus. already married, 12 pence each\u2026 '+
 'The dau. Elizabeth m. by 1695, Daniel Burr, of Fairfield; and <b>the dau. Jane m. by 1697 Moses Dimon, of Fairfield.</b>\u201d '+
 '<a href="https://archive.org/details/isbn_0806312971_1">archive.org</a>');

P('philipPinkney',{n:'Philip Pinkney',dates:'d. 1689',line:'m',lk:0,
 bio:'At Fairfield in Connecticut by 1650, where the town granted him land in February 1666 and he sold it again three years later, and afterwards at Eastchester in New York, '+
 'where he was one of the patentees and was called Captain by 1681{'+nJac2+'}. '+
 'He made his will on 9 January 1688/9 and it was proved seven weeks later. It names three sons, John, William and Thomas, with the Eastchester lands, '+
 'leaves ten pounds each to the four daughters still unmarried \u2014 Elizabeth, Jean, Ann and Deborah \u2014 and twelve pence each to those already married, which was the usual way of saying they had had their portions{'+nJac2+'}. '+
 'His wife was named Jane. Nothing has been established of his own parents or of where in England he came from.'});

set('TjanePinkney','par',['philipPinkney']);
set('TjanePinkney','lk',0);
set('TjanePinkney','bio','First wife of Capt. Moses Dimon of Fairfield, and a daughter of Philip Pinkney of Fairfield and afterwards Eastchester{'+nJac2+'}. '+
 'She was still unmarried when her father made his will in January 1688/9, which leaves ten pounds to each of his four single daughters, \u201cElizabeth, Jean, Ann, Deborah\u201d{'+nJac2+'}, '+
 'and married within the next eight years; the eldest Dimon child was born in April 1698. '+
 'Her sister Elizabeth married Daniel Burr of Fairfield about the same time{'+nJac2+'}. '+
 'No birth or death date has been found for her, and the Fairfield genealogist who worked out the connection gives none; she was dead before her husband married again.');

PROOF.push(['TjanePinkney','philipPinkney','ok','Jane Pinkney\u2019s father: Philip Pinkney of Fairfield and Eastchester',
 'Jacobus states it twice, in two separate family entries, from the records themselves. Under the Dimons: Capt. Moses Dimon \u201cMarried (1) Jane Pinkney, dau. of Philip.\u201d '+
 'Under the Pinkneys, reaching it from the father: Philip\u2019s will of January 1688/9 leaves ten pounds each to his unmarried daughters \u201cElizabeth, Jean, Ann, Deborah\u201d, '+
 'and \u201cthe dau. Jane m. by 1697 Moses Dimon, of Fairfield.\u201d The two agree, and the chronology holds \u2014 single in 1689, her first child born in 1698. '+
 'Only one Philip Pinkney is in play: Fairfield and Eastchester are the same man, and his own will names no son Philip. '+
 'The one soft spot, stated plainly: Jacobus does not print a marriage record, and \u201cby 1697\u201d is his inference from the eldest child\u2019s baptism. This is his conclusion from the probate and land records, well grounded, rather than a line copied out of a register.',[nJac2]]);

NEXT.push(['Dorothy Lord\u2019s maiden name','Left as a literal blank by Goodwin, who had the Hartford probate records in front of him. Kenneth Lord\u2019s <i>Genealogy of the Descendants of Thomas Lord</i> is the book most likely to settle it '+
 'and is on archive.org, but only as a lending stub with no readable text from here. Worth trying from a library account.','']);
NEXT.push(['George Colton\u2019s English origin','Sutton Coldfield in Warwickshire is repeated by everyone and asserted by no one \u2014 Savage writes \u201cas is said\u201d and the Longmeadow register \u201cis said to have\u201d. '+
 'No Colton family genealogy appears to exist on archive.org at all. The Sutton Coldfield parish registers would settle it either way.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(/second son of Quartermaster/.test(PEOPLE.TisaacColton.bio))bad.push('GUARD: Isaac still called second son');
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
const anc=new Set();(function w(i){if(anc.has(i)||!PEOPLE[i])return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'| ancestors',anc.size,'| notes',Object.keys(NOTES).length,'|',(js.length/1024).toFixed(0)+'KB');
