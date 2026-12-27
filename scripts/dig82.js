const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const STAC='Everett S. Stackpole, <i>Old Kittery and Her Families</i> (Lewiston, Maine, 1903). <a href="https://archive.org/details/oldkitteryherfam00stac">archive.org</a>';

/* ---------- ELIHU GUNNISON I ---------- */
const nElihu1=note('Stackpole\u2019s Gunnison genealogy: \u201cElihu, son of Hugh Gunnison, married (1) 10 Nov. 1674, Martha Trickey, probably dau. of Francis Trickey, who lived next to Gunnison in Kittery. '+
 'His second wife\u2019s name was Elizabeth, and it is quite certain that she was the widow of John Skillin, since Elihu Gunnison, Jr., calls her son, Josiah Skillin, his brother. York Deeds, VII. 231 and IX. 115. '+
 '<b>Elihu Gunnison lived in Sheepscot, Falmouth and Kittery. Was a shipwright. Served as selectman, deputy to General Court, and justice of the peace. Was living in 1729.</b> '+
 'Children: Elihu b. about 1676\u2026 <b>Child b. about 1677, killed by Indians.</b> Priscilla b. about 1679; m. Nicholas Weeks, 7 May 1700. Mary b. about 1681; m. Joseph Weeks. Sarah probably m. in Boston, 14 March 1700, John Follet.\u201d '+
 'Under Hugh Gunnison the same book gives the birth: \u201cElihu b. 14 Dec. 1649.\u201d '+STAC);

const nNeck=note('How the family came to hold the whole of what is still called Gunnison\u2019s Neck. Hugh Gunnison leased five hundred acres from Alexander Shapleigh in June 1651; after his death his widow deeded the place in 1660 to Seely and Rogers, '+
 'his two sons-in-law, \u201can exception [being] made of two acres granted to Francis Trickey\u201d. \u201cAfter the death of Mrs. Rogers and Mrs. Seely, it seems to have come into the possession of their brother, Elihu Gunnison. '+
 'Indeed <b>William Rogers deeded his half to Elihu Gunnison 6 May 1675. The whole neck was confirmed unto Gunnison</b>\u2026\u201d '+STAC);

const nGarrison=note('Kittery\u2019s garrison list, from the chapter on the Indian wars. In 1720 the province ordered \u201cthat garrisons or places of refuge should be erected at the residences of the following persons\u201d, a list that includes \u201c<b>Lt. Elihu Gunnison</b>\u201d '+
 'among Maj. Charles Frost, Rev. John Newmarch and Col. William Pepperrell. The town then settled who was to shelter where: \u201cAt a meeting of ye Military officers of ye town of Kittery together with ye Selectmen of sd Town, Sept. 15th &amp; 17th, 1722, '+
 'for ye Ordering what houses be made Defencible in sd town by virtue of An Act of ye Governmt, passed at their Session ye 7th day of Augst, 1722\u201d \u2014 and the twenty-first house on that list is '+
 '\u201c<b>Mr. Elihu Gunison. from John Pearses ye whole Neck downward with their familys Lodge therein.</b>\u201d '+
 'Which Elihu is meant cannot be told from the entry: father and son were both alive and both of Kittery in 1722. '+STAC);

set('elihu1','dates','1649\u2013after 1729');
set('elihu1','bio','Born on 14 December 1649, the younger son of Hugh Gunnison by his second wife, and the one who gathered the family\u2019s land back together{'+nElihu1+'}. '+
 'His father had only leased the point; after his two sisters died, their husbands\u2019 shares came to him, William Rogers deeding his half on 6 May 1675, and \u201cthe whole neck was confirmed unto Gunnison\u201d \u2014 it is still called Gunnison\u2019s Neck{'+nNeck+'}. '+
 'He was a shipwright, lived at Sheepscot and Falmouth as well as Kittery, and held about every office the town had to give: selectman, deputy to the General Court, and justice of the peace. He was still living in 1729{'+nElihu1+'}.\n\n'+
 'He married Martha Trickey, from the next property along, on 10 November 1674, and after her death a widow named Elizabeth \u2014 she was the widow of John Skillin, which is known because his son Elihu called her son Josiah Skillin his brother in two deeds{'+nElihu1+'}. '+
 'A child of the first marriage, born about 1677, was killed by Indians; the genealogy does not even give the child\u2019s name{'+nElihu1+'}. '+
 'In 1720 the province ordered a garrison built at the house of \u201cLt. Elihu Gunnison\u201d, and in September 1722 the town assigned everyone \u201cfrom John Pearses ye whole Neck downward\u201d to lodge in the Gunnison garrison \u2014 '+
 'though by then father and son were both grown men of the same name in the same town, so the order cannot be pinned to one of them{'+nGarrison+'}.');

/* ---------- MARTHA TRICKEY ---------- */
const nMartha=note('Stackpole says two different things about Martha in one book. In the topographical chapter, walking along Crooked Lane past Francis Trickey\u2019s two acres, he writes flatly: '+
 '\u201cHe died about 1682, and his son John in 1686. Sarah Trickey, widow of Francis, was living here in 1691. <b>It was their daughter, Martha, who married Elihu Gunnison.</b> '+
 'Another daughter, Sarah, married Samuel Winkley, and he was living here in 1705. Three generations of Winkleys here worked at their trade of boat-building. '+
 'A grant of twenty acres, made to Francis Trickey in 1656 and reaching from Crooked Lane to Spruce Creek, was laid out to Samuel Winkley in 1702.\u201d '+
 'In the genealogy at the back of the same volume he hedges it: \u201cmarried (1) 10 Nov. 1674, Martha Trickey, <b>probably</b> dau. of Francis Trickey, who lived next to Gunnison in Kittery.\u201d '+
 'The hedge is the safer reading, and the ground for it is proximity rather than a document. '+STAC);

set('marthaT','dates','m. 1674');
set('marthaT','bio','Married Elihu Gunnison on 10 November 1674 and had five children by him, the eldest the Elihu who carried this line on{'+nElihu1+'}. '+
 'One of them, born about 1677, was killed by Indians \u2014 the record does not give the child\u2019s name or even its sex{'+nElihu1+'}. '+
 'Her sister Sarah married Samuel Winkley, and their father\u2019s twenty-acre grant of 1656 was laid out to Winkley in 1702; three generations of Winkleys built boats on it{'+nMartha+'}.\n\n'+
 'That Francis Trickey was her father is the Kittery historian\u2019s conclusion and not a document, and he says it two ways in the same book \u2014 flatly in his walk along Crooked Lane, where he calls Martha \u201ctheir daughter\u201d, '+
 'and cautiously in his genealogy, where she is \u201c<i>probably</i> dau. of Francis Trickey, who lived next to Gunnison in Kittery\u201d{'+nMartha+'}. '+
 'The reason given is that the two families lived side by side. It is likely, and it is not proved.');

set('sarahTr','bio','Wife of Francis Trickey the fisherman, and never once given a surname in the Kittery records \u2014 not in the 1656 slander suit that fixes her as his wife, not in the deeds, not in her own probate{'+nMartha+'}. '+
 'She outlived him by about twenty years, still living on Crooked Lane in 1691, and administration on her estate was granted in April 1703 to Samuel Winkley, who had married her daughter Sarah{'+nMartha+'}. '+
 'Her daughter Martha married Elihu Gunnison from the next property along{'+nMartha+'}.');

/* ---------- ELIHU GUNNISON II ---------- */
const nElihu2=note('Stackpole, third generation: \u201cElihu Gunnison, Jr., married (1) 6 Dec. 1705, Mary Rawlins in Boston, <b>quite certainly dau. of Benjamin and Eunice ( ) Rawlins, and granddaughter of Thomas and Anna ( ) Rawlins. '+
 'See wills and deeds of Suffolk County.</b> She died 7 May 1726, aged 42\u2026 He married (2) 3 Sept. 1730, Mrs. Mary (Pepperrell) Whittemore, who was born 15 Sept. 1689 and died in 1769. <b>He was a shipbuilder and died in 1754.</b> '+
 'Children: Elihu b. 8 March 1706. Thrice married. <b>Mary b. 9 July 1709; m. Thomas Homan of Watertown, Mass., 13 Sept. 1740.</b> Benjamin b. 1711, d. s. p. Joseph b. 3 Oct. 1713; m. Mary Crocker. '+
 'John b. March 1715-6; m. Eunice Fernald, (2) Rebecca Norton. Eunice b. 18 Aug. 1717; m. William Deering, 22 July 1738.\u201d '+
 'The blank brackets after Eunice and Anna are Stackpole\u2019s own: he could not supply their maiden names either. '+STAC);

set('elihu2','bio',String(PEOPLE.elihu2.bio||'').trim()+' He married Mary Rawlins at Boston on 6 December 1705; she died on 7 May 1726 aged forty-two, and her gravestone was still standing to be copied{'+nElihu2+'}. '+
 'Four years later he married again, on 3 September 1730, to Mary Whittemore, a widow born a Pepperrell \u2014 of the Kittery Point family whose William Pepperrell commanded the New England army that took Louisbourg in 1745{'+nElihu2+'}. '+
 'He died in 1754{'+nElihu2+'}.\n\n'+
 'It is his daughter Mary, born on 9 July 1709, who joins the two halves of this tree: she married Thomas Homan of Watertown on 13 September 1740{'+nElihu2+'}.');

/* ---------- BENJAMIN RAWLINS ---------- */
set('benjR','bio','A mariner of Boston, born in the 1650s. He is in the Kittery record only at one remove, through his daughter\u2019s marriage and through a deed of 1732 in which '+
 '\u201cKeturah Alcock of Portsmouth sold to Elihu Gunnison all right to house and land of her honored father, <b>Benjamin Rawlins, late of Boston, mariner</b>\u201d \u2014 the buyers being her own sister\u2019s family.\n\n'+
 'His place in this line rests on an inference rather than a document. Stackpole writes that Mary Rawlins, who married Elihu Gunnison at Boston in 1705, was \u201cquite certainly dau. of Benjamin and Eunice ( ) Rawlins, '+
 'and granddaughter of Thomas and Anna ( ) Rawlins\u201d, and refers the reader to \u201cwills and deeds of Suffolk County\u201d without quoting one{'+nElihu2+'}. '+
 '\u201cQuite certainly\u201d is a compiler\u2019s phrase, not a record, and the brackets he leaves after both wives\u2019 names show how far the Boston end of this family had already defeated him. '+
 'The Suffolk County probate files he points at would settle it.');

/* ---------- THOMASINA BELGRAVE ---------- */
set('TthomasinaB','bio','Married Edward Frost at Glemsford in Suffolk on 26 September 1585, and the mother of Alice Frost, through whom this line descends. '+
 'That is the whole of what is claimed for her, and none of it could be confirmed from a source readable here \u2014 the position is set out in her husband\u2019s entry and applies equally to her.\n\n'+
 'Two particular cautions. The Frost genealogy of 1926 is about a different family altogether: it mentions neither Glemsford nor the name Belgrave anywhere in its eight hundred pages. '+
 'Worse, it gives Edmund Frost of Cambridge a wife <i>Thomasine</i> of its own, and says of her plainly that \u201cthere is no record of the date of his marriage, nor the maiden name of his wife. Her Christian name was Thomasine\u201d{'+note('Norman Seaver Frost, <i>Frost Genealogy in Five Families</i> (1926), on Elder Edmund Frost of Cambridge. '+
 'Searched through for this family: \u201cBelgrave\u201d, \u201cGlemsford\u201d, \u201cThomasina\u201d and \u201cStanstead\u201d each occur <b>no times at all</b> in the volume. Its own Thomasine is a different woman a generation later and in another county. '+
 '<a href="https://archive.org/details/frostgenealogyin00fros">archive.org</a>')+'} \u2014 '+
 'so anyone searching for a Thomasine Frost will find her, and she is not this one. The surname Belgrave for our Thomasina comes from compiled online trees and from nothing that has been read.');

NEXT.push(['Benjamin and Eunice Rawlins in the Suffolk County probate','Stackpole rests the whole Rawlins descent on \u201cwills and deeds of Suffolk County\u201d without quoting one, and leaves both Eunice\u2019s and Anna\u2019s maiden names as empty brackets. '+
 'The Suffolk County probate files for Benjamin Rawlins, mariner of Boston, would confirm or break the link to Mary Rawlins and might name Eunice. The printed Suffolk probate abstracts stop well before his date.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
['elihu1','marthaT','sarahTr','benjR','TthomasinaB'].forEach(k=>{
 if(String(PEOPLE[k].bio||'').replace(/\{[^}]+\}/g,'').trim().length<200)bad.push('GUARD: '+k+' still a one-liner')});
if(!/Gunnison\u2019s Neck/.test(PEOPLE.elihu1.bio))bad.push('GUARD: Neck detail missing');
if(!/Thomas Homan/.test(PEOPLE.elihu2.bio))bad.push('GUARD: Homan junction missing');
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
