const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF,NEXT}=D;
NOTES['514']='The New York Genealogical and Biographical Record 12 (1881):39 (marriage licence) and 15 (1884):115 (baptism, 2 April 1704). https://archive.org/details/nygbrecord15newy';
NOTES['515']='Collections of The New York Genealogical and Biographical Society, vol. II, p. 46 (Capt. Adriaen Post, A° 1657); Roswell Randall Hoes, Baptismal and Marriage Registers of the Old Dutch Church of Kingston (1891), pp. 502–03.';
NOTES['516']='Jonathan Pearson, Contributions for the Genealogies of the First Settlers of the Ancient County of Albany (Albany, 1872), pp. 53, 131–32. https://archive.org/details/contributionsfor00pear';
NOTES['517']='The New York Genealogical and Biographical Record 19 (1888):42 (Beekman) and 51 (1920):201 (Bradt); Jerome B. Holgate, American Genealogy (1848), pp. 66–67.';
NOTES['518']='The New York Genealogical and Biographical Record 24 (1893):39, on Abraham Isaacsen Verplanck and Maria Vinge.';
NOTES['519']='John V. L. Pruyn, “The Schuyler Family,” The New York Genealogical and Biographical Record 13 (1882):157, from the Amsterdam research of N. de Roever, with his partial retraction at 17 (1886):111–112; against which George W. Schuyler, Colonial New York: Philip Schuyler and His Family (New York, 1885), vol. 1, pp. 99–100.';
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const K='k';

/* ===== Kierstede ===== */
PEOPLE.TjacobusK.bio=String(PEOPLE.TjacobusK.bio||'')+' He married Elisabeth Louwerens at New York on 14 June 1703, by licence, and their daughter Maria was baptised there on 2 April 1704 — the two entries that fix the marriage and the generation together.';
PEOPLE.TjacobusK.bc=[...new Set([...(PEOPLE.TjacobusK.bc||[]),'514'])];
PEOPLE.TmariaK.bio=String(PEOPLE.TmariaK.bio||'')+' She was baptised in New York on 2 April 1704, ten months after her parents’ marriage licence of 14 June 1703.';
PEOPLE.TmariaK.bc=[...new Set([...(PEOPLE.TmariaK.bc||[]),'514'])];

/* ===== Post ===== */
add('TadriaenPost',{n:'Capt. Adriaen Post',line:K,
 bio:'A captain in the Dutch service on the Delaware, recorded in the New York genealogical society’s collections under the year 1657. His daughter’s marriage at Kingston in December 1675 was made “with the consent of her Father,” which is what identifies him. His wife is not named in any printed source: a Claartje Mookers appears in compiled trees with nothing behind her.',bc:['515']});
PEOPLE.margaritaP.par=['TadriaenPost'];
PEOPLE.margaritaP.bio=String(PEOPLE.margaritaP.bio||'')+' She married Johannes de Hooges at Kingston on 4 December 1675, the register noting that it was done “with the consent of her Father” — Capt. Adriaen Post. Her mother is not recorded.';
PEOPLE.margaritaP.bc=[...new Set([...(PEOPLE.margaritaP.bc||[]),'515'])];

/* ===== Van Schaick ===== */
PEOPLE.TmaritieB.n='Maritie Barentse';
PEOPLE.TmaritieB.bio='Widow of Gerrit Van Schaick, and named as such in the Albany genealogies — which is how her son’s patronymic, Gerritse, is accounted for.';
PEOPLE.TmaritieB.bc=['516'];
PEOPLE.Tgoosen.bio=String(PEOPLE.Tgoosen.bio||'')+' He married twice: first Geertie Brantse Peelen, and then in 1657 Annatie Lievens.';
PEOPLE.Tgoosen.bc=[...new Set([...(PEOPLE.Tgoosen.bc||[]),'516'])];
PEOPLE.TannaLi.bio='Married Goosen Gerritse Van Schaick in 1657. Her father is printed in the Albany genealogies only as “——— Janse,” with the forename left as a blank — a blank that is there in both scans checked. The “Lieven Janse” that circulates is that blank filled in from her own patronymic, which is a guess and should not be promoted to a fact.';
PEOPLE.TannaLi.bc=['516'];

/* ===== Beekman ===== */
add('ThendrikDeBoog',{n:'Hendrik De Boog',line:K,lk:1,
 bio:'Named in the Record as the father of Catalina de Boog, who married Wilhelmus Beekman. His wife is given only by her surname, Slagboom.',bc:['517']});
add('TslagboomW',{n:'A daughter of the Slagboom family',line:K,sp:['ThendrikDeBoog'],lk:1,
 bio:'Wife of Hendrik De Boog. The printed source gives her surname and no forename.',bc:['517']});
ThendrikDeBoogSp:{PEOPLE.ThendrikDeBoog.sp=['TslagboomW'];}
PEOPLE.TcatalinaB.par=['ThendrikDeBoog','TslagboomW'];PEOPLE.TcatalinaB.lk=1;
PEOPLE.TmaryBau.bio=String(PEOPLE.TmaryBau.bio||'')+' She was a daughter of the Rev. Wilhelmus Baudartius, and married Hendrick Beekman on 24 January 1621 as his second wife.';
PEOPLE.TmaryBau.bc=[...new Set([...(PEOPLE.TmaryBau.bc||[]),'517'])];
PEOPLE.TgerardusB.dates='1558–1625';
PEOPLE.TgerardusB.bio=String(PEOPLE.TgerardusB.bio||'')+' He was born at Cologne on 17 May 1558 and died at Emmerich on 31 January 1625.';
PEOPLE.TgerardusB.bc=[...new Set([...(PEOPLE.TgerardusB.bc||[]),'517'])];
PEOPLE.TagnesS.bio='Named as Gerardus Beekman’s wife in compiled trees as “Agnes Stunning.” That name appears in none of the printed sources searched for this family, and the surname is not a Dutch or German one of the period. It is recorded here only because it is in circulation, and should not be relied on.';
PEOPLE.TagnesS.lk=1;

/* ===== Bradt ===== */
PEOPLE.albertB.bio=String(PEOPLE.albertB.bio||'')+' The Record describes him as “from Fredrikstad,” and his first wife, Annetie Barentse Van Rotmers, was dead by 1662.';
PEOPLE.albertB.bc=[...new Set([...(PEOPLE.albertB.bc||[]),'517'])];

/* ===== Verplanck ===== */
add('TgeleynVinge',{n:'Geleyn Vinge',line:K,
 bio:'Father of the Maria Vinge who married Abraham Isaacsen Verplanck, as given in the Record.',bc:['518']});
add('TadrianaCuv',{n:'Adriana Cuvilje',line:K,sp:['TgeleynVinge'],
 bio:'Wife of Geleyn Vinge and mother of Maria Vinge.',bc:['518']});
PEOPLE.TgeleynVinge.sp=['TadrianaCuv'];
PEOPLE.mariaV.par=['TgeleynVinge','TadrianaCuv'];
PEOPLE.abrahamVp.bio=String(PEOPLE.abrahamVp.bio||'')+' His own parents are unknown beyond what the patronymic Isaacsen says — that his father was an Isaac. His wife Maria was a daughter of Geleyn Vinge and Adriana Cuvilje.';
PEOPLE.abrahamVp.bc=[...new Set([...(PEOPLE.abrahamVp.bc||[]),'518'])];
PEOPLE.TjacobLo.bio=String(PEOPLE.TjacobLo.bio||'')+' He is described in the records as of Stockholm.';

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1675.93,'4 Dec 1675','A Kingston marriage, with her father’s consent','Johannes de Hooges married Margarita Post, the Dutch church register noting that it was done “with the consent of her Father” — the phrase that identifies Capt. Adriaen Post as her father, there being no other record of it.',['johannesH','margaritaP','TadriaenPost'],null,['515']);
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['TphilipS','TpieterTj','no','The Schuyler parentage','This is the weakest link in the Dutch half of the tree, and it should be said plainly. The couple given here as Philip Pieterse Schuyler’s parents — Pieter Tjercks and Geertruyt Philips Van Schuylder — have no printed basis. The version traces to a state museum project and to Wikipedia, whose own note concedes it was “derived chiefly from family and community-based resources” with no record cited. There is a printed candidate, and it is a different couple: Pieter Schuyler of Cologne and Catharina Buyck, published in 1882 from research done in the Amsterdam archives. But that has its own troubles. It was rejected in 1885 by the family’s own historian, on the ground that the Dutch naming customs are against it, and the man who published it partly withdrew it himself four years later: “it is possible I may be wrong… The whole question will bear investigation.” So the honest position is that the parentage of the first Schuyler in America is unsettled, with one version unsourced and the other contested and half-retracted by its author. What stands below it is secure; this one step is not.',['519']]);
PROOF.push(['margaritaP','TadriaenPost','likely','Margarita Post’s father','Capt. Adriaen Post, on the strength of a single phrase in the Kingston marriage register: her marriage to Johannes de Hooges on 4 December 1675 was made “with the consent of her Father.” He is recorded in the New York genealogical society’s collections under 1657. The connection is reasonable and is the only one printed, but it rests on an inference from that phrase rather than on a document naming them together, so it is carried as likely. Her mother is not in print at all; a Claartje Mookers appears in compiled trees with nothing behind her.',['515']]);
PROOF.push(['TannaLi','TannaLi','no','Anna Lievens’s father','Unknown, and this is a case where a printed blank has been filled in and then repeated. The Albany genealogies give her father as “——— Janse” — the forename left empty, and empty in both scans checked. “Lieven Janse” circulates widely, and it is simply that blank completed from her own patronymic. It may well be right, since that is how Dutch patronymics work, but it is not what the source says, and it is recorded here as a reconstruction rather than a name.',['516']]);
PROOF.push(['TcornelisM','TcornelisM','no','The Melyn descent from the Lords of Malines','A fabrication, and a particularly bold one. An article on the “Lords of Manors of New York” in volume 39 of the Record derives the family from the Lords of Malines and thence from a Bertold said to be living in the year 800. There is no evidence of any kind for it. What real scholarship exists on the family’s origin is an article in two parts on the Antwerp ancestry, published in the Record for 1936 and 1937 — past the end of the freely digitised run, which stops at 1922, and so unread here. That is the thing to get; the Bertold descent is to be discarded.',[]]);
PROOF.push(['TagnesS','TagnesS','no','Whether Gerardus Beekman’s wife was Agnes Stunning','Doubtful. The name appears in none of the printed sources searched for this family — not in the Record’s Beekman article, not in the 1848 American Genealogy treatment — and “Stunning” is not a Dutch or German surname of the period. Her husband’s own dates are well recorded, born at Cologne on 17 May 1558 and dead at Emmerich on 31 January 1625, which makes the silence about her more striking rather than less. She is kept in the tree because the name is in circulation and removing her would hide the question, but it should not be relied on.',['517']]);
PROOF.push(['TjohannesH','TjohannesH','no','Johannes de Hooges and Maria Tijron','Neither could be found in any printed source. The Record was searched across a hundred and thirteen volumes and returns nothing for either name. The same is true of two other names at the top of these Dutch lines, Aert Hermansz and the couple Melchior Rochals and Neeltje Cornelis, who return zero hits in the whole run. These are not gaps left by a shallow search; they are names that the printed literature of New Netherland genealogy does not contain, which usually means they entered the tree from a compiled source rather than a record.',[]]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'proof',PROOF.length,'openends',[...anc].filter(k=>!(PEOPLE[k].par||[]).length).length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
