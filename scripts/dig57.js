const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const del=(k,f)=>{if(!PEOPLE[k])throw new Error('missing '+k);delete PEOPLE[k][f]};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

/* --- 1. JOHN ELLISON: off a memorial and onto a county history --- */
const nEv=note('Evans and Stivers, <i>A History of Adams County, Ohio</i> (1900), read directly. Under “Andrew Ellison”: “Andrew Ellison was born in 1755. His father, <b>John Ellison, a native of Ireland, was born in 1730, and died in 1806.</b> He is interred in the Nixon graveyard, three miles south of West Union, Ohio.” (The “he” of the last sentence is ambiguous in the original and could be either man.) Under a separate sketch: “<b>John Ellison, Jr., was born at Almah, County Tyrone, Ireland, in 1779</b>, son of Andrew Ellison… He came to this county with his father and mother when he was eleven years of age and located at Manchester, in the Stockade. He was elected sheriff of Adams County in 1806.” This replaces a gravestone memorial with a published county history, and gives a second Tyrone place-name — “Almah,” which I could not identify and will not guess at. <a href="https://archive.org/details/ahistoryadamsco00stivgoog">archive.org</a>');
set('TjohnEllison','bio',String(PEOPLE.TjohnEllison.bio||'').replace(/\s*$/,'')+' His dates no longer rest on the memorial alone: a published county history of 1900 gives them independently — born in Ireland in 1730, died in 1806 — and names a son this tree did not have, Andrew, born 1755{'+nEv+'}.');
del('TjohnEllison','lk');
P('TandrewEll',{n:'Andrew Ellison',dates:'1755–1830',line:'el',rel:'brother of Robert Ellison',
 bio:'Robert’s elder brother, born 1755. He was at Almah in County Tyrone in 1779, when his own son John was born there, and brought his family to Manchester in Adams County in 1790, coming from Kentucky with General Nathaniel Massie{'+nEv+'}. He was captured by Indians in 1793, became the first coroner of Adams County, and sat in the legislature for Tiffin Township.'});
PEOPLE.TandrewEll.par=['TjohnEllison'];

/* --- 2. ROSE CRAIG: a flat statement in this tree was wrong --- */
const nBall=note('A correction. This tree said “Belentopen” matched no Irish townland at all. There is a denomination <b>Ballintopin in County Monaghan</b>: Registry of Deeds memorial 530307 (vol. 783, p. 572) conveys it in the same schedule as “Clownish & Manor” and “Clones & Rectory & Tythes,” and a deed of 1708–38 places “Ballintoppan” in the barony of Dartree, on the Barrett-Lennard estate. That matches the parish in the 1883 sentence. One thing still does not fit and is left open rather than argued away: “within the mile of Monaghan” suits Tullycorbet, not Clones, and the only Craigs in the 1796 Monaghan flax growers’ list are three at Tullycorbet, while Clones has 172 entries and no Craig at all. Also, Cooley’s 1883 text itself prints the surname “Rose <b>Crage</b>,” and puts the mud house at the north-east corner of Second and Quarry streets.');
set('roseCr','bio',String(PEOPLE.roseCr.bio||'').replace(/The townland is a different matter[^]*$/,'').replace(/\s*$/,'')+' The townland can be identified after all, and this tree was wrong to say otherwise: Ballintopin in County Monaghan appears in the deed registry in the same schedule as Clownish and Clones. A difficulty remains — “within the mile of Monaghan” points at Tullycorbet rather than Clones, and the only Craigs in the county’s 1796 flax list are three at Tullycorbet{'+nBall+'}.');

/* --- 3. THE LOUGHRIDGE COUNTY: this tree's inference is against the evidence --- */
const nLough=note('The Tyrone origin should be treated as doubtful. Every Loughridge in the PRONI Will Calendars is of Antrim or Belfast — Ballymoney, Dunloy, Cullybackey, Ballyknock, Larne; a search on Loughridge with Tyrone returns nothing; there is no Loughridge at all in the Registry of Deeds index for 1700–1860 (the “Loughr-” hits are Loughran and Loughry, which are different names and were not treated as variants); there is no Loughridge in the 1796 Tyrone flax growers’ list; and the Adams County history has no Loughridge sketch. The county in this tree came from the inference that the Loughridges and the Ellisons, who married and settled in the same Ohio township, must have come from the same Irish county. That inference is what the evidence is against — Antrim is the likelier origin.');
set('TwmLoughridge','bio',String(PEOPLE.TwmLoughridge.bio||'').replace(/\s*$/,'')+' But the Tyrone birthplace should be held loosely: it was inferred from the Ellison connection, and every Loughridge findable in the Irish indexes is from Antrim, not Tyrone{'+nLough+'}.');

/* --- 4. ALEXANDER THOMSON THE IMMIGRANT --- */
const nCork=note('The 1884 printing of his emigrant letter, earlier than the reprint this tree pointed at. The ship was the <b>Friendship</b>. Of his new land: “My plantation, which I have called <b>Corkerhill</b>, after the name of the farm where my father lived and died.” The editor’s headnote places that farm “most probably at Corkerhill, near Glasgow, a short distance from Crookston Castle” — that is Renfrewshire, and it tells against the family’s Corstorphine tradition. He was buried at Rocky Spring Presbyterian church. <a href="https://archive.org/details/jstor-20084663">archive.org</a>');
const nGlas=note('A clean negative on the Scottish side. All five Scottish Record Society volumes of the Commissariot of Glasgow testaments, 1547–1800, were searched: “Corkerhill” appears not once, and no Thomson is recorded in Govan parish, which is where Corkerhill lies. That closes the testament route into this family.');
set('TimmAlexTh','bio',String(PEOPLE.TimmAlexTh.bio||'').replace(/\s*$/,'')+' He named the plantation Corkerhill, “after the name of the farm where my father lived and died” — a farm near Glasgow, by Crookston Castle, which puts the family in Renfrewshire rather than at Corstorphine as tradition had it. He was buried at Rocky Spring{'+nCork+'}. The Glasgow testaments will not take the line further back: in all five volumes covering 1547 to 1800 there is no Corkerhill and no Thomson in Govan parish{'+nGlas+'}.');

/* --- 5. SARAH TALBOT: the negatives, itemised --- */
const nTalb=note('The searching behind that statement, so it need not be repeated. Five independent negatives: the Registry of Deeds main index returns nothing for Talbot with Armagh, Loughgall or Annaghmore, against a working positive control; the deeds townland index has no Talbot as either party anywhere in Armagh, while its 55 Loughgall rows are all Cope tenants and its 78 Annaghmore rows all Ball; the 1796 Flax Growers’ list has no Talbot in the whole county, though Loughgall alone contributes 91 names; the PRONI Will Calendars have none at Loughgall; and HistoricGraves has none. Western Talbott of Annaghmore, noted earlier as the only Talbott in Ulster, is absent from every Armagh land index reachable here, and <b>no link was made</b> between him and Sarah.');
set('TsarahTa','bio',String(PEOPLE.TsarahTa.bio||'').replace(/\s*$/,'')+'{'+nTalb+'}');

/* --- 6. ALEXANDER THOMPSON OF SHANKILL: the clearest next step --- */
NEXT.push(['Thirteen unread Thompson memorials at Lurgan','The Registry of Deeds townland index holds thirteen Thompson memorials for Lurgan and Shankill, and volunteers have abstracted only three of them; the rest return nothing by memorial number, so their forenames are unread. They are on the FamilySearch films at the volume and page references recorded in the night’s working notes. Memorial 100048 of 1750 gives a Robert Thompson, linen weaver of Lurgan, with children of 20, 18 and 13 — a candidate household only, not a link. The 1753 Armagh poll book is PRONI T/808/14936, with a duplicate at the Armagh County Museum.','']);
NEXT.push(['Christopher Sommers and Julia O’Sullivan','Neither moved. Robley’s History of Bourbon County (1894) has no Sommers, Summers or Somers at all and stops at 1865. The Cork and Ross Catholic baptisms, which is where Julia would be, are on IrishGenealogy.ie, and that site answers a script with a Cloudflare challenge. His county was not inferred from hers.','']);
NEXT.push(['Did George Graham marry a Stoy?','A county snippet has “Graham married Sarah Stoy,” against the Elizabeth Skinner this tree carries as Jane’s mother. He kept the first tavern in Stoystown and signed a Somerset petition of 11 September 1805 beside Daniel Stoy, so a Stoy marriage is plausible on its face. The snippet sits in a lending-restricted volume and could not be read in full.','']);

/* --- 7. a technique correction this project should carry --- */
const nFts=note('A correction to this project’s own working notes, reached independently by three separate searches: archive.org’s inside-book full-text search is <b>not</b> dead. It answers through the <code>service_backend=fts</code> parameter. Its ranking is swamped by modern material, so it is good for rare exact strings and poor for common names, and downloading the plain text and grepping locally remains the more productive method — but it should not have been written off.');
NEXT.push(['Archive.org full-text search works after all','This project recorded for weeks that archive.org inside-book search was dead. It is not: it answers via service_backend=fts. Ranking is poor for common names and good for rare exact phrases. Noted so the capability is not written off again.','']);
OTHER.ftsNote=nFts;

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
