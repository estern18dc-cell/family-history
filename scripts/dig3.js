const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;

const N=k=>{NOTES[String(k)]=arguments;};
NOTES['366']='FamilySearch community tree, public ancestor pages for the Thomson, Gordon, McClendon and Kirby families of Pennsylvania and Georgia, read December 2026. The tree is contributed by users; the dates below are the ones its pages give, and most of these people have census, county-marriage and death records attached. https://ancestors.familysearch.org/en/LKCS-NT9/loulie-josephine-thomson-1906-1976';
NOTES['367']='Dr William Thomson (1832–1907) of Philadelphia, ophthalmologist, Civil War surgeon and a pioneer of the ophthalmoscope and of colour-vision testing for the railways. FamilySearch LDYW-R9W carries 20 attached records, among them the 1870 census, a Pennsylvania county marriage and a Philadelphia death certificate. https://ancestors.familysearch.org/en/LDYW-R9W/x';
NOTES['368']='John Brown Gordon (1832–1904), Confederate lieutenant general, Governor of Georgia 1886–1890 and United States Senator, was a son of Zachariah Herndon Gordon and Malinda Cox and so a brother of Capt. Walter Scott Gordon. He led the United Confederate Veterans, and is widely identified as head of the Ku Klux Klan in Georgia, which he denied under oath before a Congressional committee in 1871. https://ancestors.familysearch.org/en/LCWG-M16/x';

const addPL=(k,v)=>{if(!PL[k])PL[k]=v};
addPL('atlanta',['Atlanta, Georgia',33.749,-84.388]);
addPL('albanyga',['Albany, Georgia',31.578,-84.156]);
addPL('balacynwyd',['Bala Cynwyd, Pennsylvania',40.009,-75.233]);
addPL('cumberlandpa',['Cumberland County, Pennsylvania',40.166,-77.265]);
addPL('walkerga',['Walker County, Georgia',34.735,-85.301]);
addPL('talbotga',['Talbot County, Georgia',32.700,-84.533]);
addPL('cowetaga',['Coweta County, Georgia',33.353,-84.763]);
addPL('wilkesnc',['Wilkes County, North Carolina',36.209,-81.166]);
addPL('columbusga',['Columbus, Georgia',32.461,-84.988]);
addPL('henryga',['Henry County, Georgia',33.452,-84.154]);

const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[],lk:1},o)};
const P=(id,n,dates,line,rel,par,sp,bio,bc)=>add(id,{n,dates,line,rel,par,sp,bio,bc:bc||['366']});

// Loulie's own page fills in her dates and her maiden spelling
Object.assign(PEOPLE.Tloulie,{
 n:'Loulie Josephine Thomson',dates:'1906–1976',aka:'Loulie Gordon Thompson',
 par:['TwalterSmT','TloulieG'],lk:1,
 bio:'Walter’s mother, born in Philadelphia and married in Pennsylvania in 1933. Her family’s place was Gillionville Plantation in Georgia, held since soon after the Civil War, and she died at Albany in Dougherty County, the county Gillionville stands in. Her maiden name is spelled Thomson, without the p, which is how her line stays distinct from the Thompsons she married into — and her father’s middle name, Gordon, came down to her son.',
 bc:['217','252','366']});

P('TwalterSmT','Walter Smith Thomson','1873–1947','tm','Your great-great-grandfather',['TdrWmT','TrebeccaG'],['TloulieG'],
  'Born in Philadelphia and a cotton merchant there. He married Loulie Randolph Gordon at Bolton in Fulton County, Georgia, on 4 December 1898, and lived at Radnor and then Bryn Mawr. He is buried at West Laurel Hill, Bala Cynwyd.');
P('TloulieG','Loulie Randolph Gordon','1881–1955','gd','Your great-great-grandmother',['TwalterScG','TloulieMc'],['TwalterSmT'],
  'Born at Atlanta and married at Bolton, Georgia, at seventeen. She was named for her mother, and her own daughter was named for her in turn — three Loulies in a row. She is buried beside her husband at West Laurel Hill.');

P('TdrWmT','Dr William Thomson','1832–1907','tm','Your 3rd great-grandfather',['TalexT','TjaneGr'],['TrebeccaG'],
  'Born in Cumberland County, Pennsylvania, and a Philadelphia eye surgeon. He served as a surgeon in the Civil War and afterwards became one of the pioneers of the ophthalmoscope, and of testing railwaymen for colour blindness. He married Rebecca George in November 1857 and they had six children.',['366','367']);
P('TrebeccaG','Rebecca W George','1837–1909','tm','Your 3rd great-grandmother',[],['TdrWmT'],'');
P('TalexT','Hon. Alexander Thomson','b. c. 1788','tm','Your 4th great-grandfather',[],['TjaneGr'],
  'Styled “Hon.” on the record, which in Pennsylvania of that date means a judge or a member of Congress. He was 44 when his son William was born in Cumberland County in January 1832.');
P('TjaneGr','Jane Graham','b. c. 1805','tm','Your 4th great-grandmother',[],['TalexT'],'');

P('TwalterScG','Capt. Walter Scott Gordon','1848–1886','gd','Your 3rd great-grandfather',['TzachG','TmalindaC'],['TloulieMc'],
  'Born in Walker County, Georgia, the youngest of a large family, and a boy of thirteen when the Civil War began. He married Loulie McClendon in Talbot County in May 1877 and died at thirty-eight in New York City. His elder brother was John Brown Gordon, the Confederate general who became Governor of Georgia.',['366','368']);
P('TloulieMc','Loulie McClendon','1857–1931','mc','Your 3rd great-grandmother',['TjonathanMc','TsarahKi'],['TwalterScG'],
  'Born in Coweta County, Georgia. Widowed at twenty-nine, she married again, to a Donalson of Bainbridge, and appears under that name in the 1920 census. She died at Albany, Georgia, where her granddaughter would die forty-five years later.');

P('TzachG','Zachariah Herndon Gordon','1794–1886','gd','Your 4th great-grandfather',['TchapmanG','TcharityK'],['TmalindaC'],
  'Born in Wilkes County, North Carolina, and married in Talbot County, Georgia, in April 1826. He had ten or more children, farmed in Walker County and then in Jackson, Alabama, and lived to ninety-two.');
P('TmalindaC','Malinda Cox','1802–1867','gd','Your 4th great-grandmother',['TichabodC','TmaryRo'],['TzachG'],
  'Born in Talbot County, Georgia, and buried at Linwood Cemetery, Columbus.');
P('TchapmanG','Pvt. Chapman B. Gordon','b. c. 1758','gd','Your 5th great-grandfather',[],['TcharityK'],'Styled Private on the record, which at that date would mean Revolutionary service.');
P('TcharityK','Charity King','b. c. 1765','gd','Your 5th great-grandmother',[],['TchapmanG'],'');
P('TichabodC','Ichabod Cox','b. c. 1769','gd','Your 5th great-grandfather',[],['TmaryRo'],'');
P('TmaryRo','Mary Rowan','b. c. 1773','gd','Your 5th great-grandmother',[],['TichabodC'],'');

P('TjonathanMc','Jonathan Jackson McClendon','1824–1913','mc','Your 4th great-grandfather',['TjosephMc','ToliveB'],['TsarahKi'],
  'Born in Henry County, Georgia, married in Coweta County in April 1848, and the father of ten. He registered for military service in 1862, in the middle of the war, and lived to eighty-nine.');
P('TsarahKi','Sarah Jane Kirby','1832–1887','mc','Your 4th great-grandmother',['TtollesonKi','TterisaW'],['TjonathanMc'],
  'Born in South Carolina and married at sixteen. She is buried at Oakland Cemetery, Atlanta.');
P('TjosephMc','Joseph McClendon','b. c. 1786','mc','Your 5th great-grandfather',[],['ToliveB'],'');
P('ToliveB','Olive Blake','b. c. 1795','mc','Your 5th great-grandmother',[],['TjosephMc'],'');
P('TtollesonKi','Tolleson Kirby','b. c. 1813','mc','Your 5th great-grandfather',[],['TterisaW'],'He was nineteen when Sarah Jane was born, and her mother seventeen.');
P('TterisaW','Terisa Elizabeth Wilkins','b. c. 1815','mc','Your 5th great-grandmother',[],['TtollesonKi'],'');

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c||['366'],null]);
E(1826.31,'25 Apr 1826','Zachariah Gordon marries Malinda Cox','In Talbot County, Georgia. Ten or more children followed, among them a future governor of the state.',['TzachG','TmalindaC'],'talbotga');
E(1832.07,'28 Jan 1832','Dr William Thomson is born','In Cumberland County, Pennsylvania, to Alexander and Jane.',['TdrWmT','TalexT','TjaneGr'],'cumberlandpa',['366','367']);
E(1848.31,'25 Apr 1848','Jonathan McClendon marries Sarah Jane Kirby','In Coweta County, Georgia. She was sixteen.',['TjonathanMc','TsarahKi'],'cowetaga');
E(1857.84,'5 Nov 1857','William Thomson marries Rebecca George','In Philadelphia.',['TdrWmT','TrebeccaG'],'philadelphia');
E(1877.36,'13 May 1877','Walter Scott Gordon marries Loulie McClendon','In Talbot County, Georgia, where his own parents had married fifty-one years before.',['TwalterScG','TloulieMc'],'talbotga');
E(1886.79,'16 Oct 1886','Capt. Walter Scott Gordon dies in New York','He was thirty-eight, and left two small daughters.',['TwalterScG','TloulieG'],null);
E(1898.92,'4 Dec 1898','Walter Thomson marries Loulie Gordon','At Bolton in Fulton County, Georgia. He was a Philadelphia cotton merchant, she seventeen.',['TwalterSmT','TloulieG'],'atlanta');
E(1906.18,'7 Mar 1906','Loulie Josephine Thomson is born','In Philadelphia, the younger of two daughters.',['Tloulie','TwalterSmT','TloulieG'],'philadelphia');
E(1933.36,'13 May 1933','Loulie Thomson marries Lewis Steenrod Thompson Jr.','In Pennsylvania — the same day of the year her grandparents had married in Georgia in 1877. Two sons followed.',['Tloulie','TlewisJr'],null);
E(1976.97,'21 Dec 1976','Loulie dies at Albany, Georgia','In Dougherty County, where the family’s Gillionville place stood. She was seventy.',['Tloulie'],'albanyga');
EV.sort((a,b)=>a[0]-b[0]);

PROOF.push(['Tloulie','TwalterSmT','likely','Loulie Thompson’s parents','FamilySearch’s public tree gives her as Loulie Josephine Thomson, born 7 March 1906 at Philadelphia to Walter Smith Thomson and Loulie Randolph Gordon, married to Lewis Steenrod Thompson Jr. on 13 May 1933, died 21 December 1976 in Georgia. Her two sons on that page are Lewis Steenrod Thompson III and Walter Gordon Thompson, which matches what we already had, and the Georgia death fits the family’s Gillionville connection. The tree is contributed by users, so the link is likely rather than proved until a certificate or a census is seen.',['366']]);
PROOF.push(['TwalterScG','TzachG','likely','The Gordon line, and General John B. Gordon','The same tree carries Capt. Walter Scott Gordon back to Zachariah Herndon Gordon and Malinda Cox of Walker County, Georgia, whose children include John Brown Gordon. The generations carry attached census and county-marriage records, but we have not read those records ourselves.',['366','368']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
const LINES=new Set(Object.values(PEOPLE).map(p=>p.line));
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
let md=0;(function w(i,d){if(d>md)md=d;(PEOPLE[i].par||[]).forEach(q=>w(q,d+1))})('emmett',0);
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'depth',md,'BAD',bad.length);
console.log('lines used:',[...LINES].join(','));
bad.slice(0,12).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);

let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
