const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};
const L=k=>PEOPLE[k].line;

/* ===== A. JOSHUA TURNER — the tree was wrong, and the record was there all along ===== */
const nSci=note('<i>Vital Records of the Town of Scituate, Massachusetts, to the Year 1850</i>, vol. 1 (Births), TURNER, p. 376, read directly: “<b>[J]oshua, s. Israel and Deborah, Aug. 31, 1747.</b>” The square bracket round the first letter is the editor marking a damaged or doubtful character, and it is almost certainly why an earlier search of this tree reported that Scituate held no Joshua Turner of 1747 — a plain search for “Joshua” does not match “[J]oshua”. The same page lists every Joshua Turner born in the town: 1683, 1689, 1713–14, and this one, and then none until a child of 1810. So in that generation there is exactly one candidate. <a href="https://archive.org/details/vitalrecordsofsc01scit">Scituate vital records, vol. 1</a>');
const nTurnM=note('<i>Vital Records of Scituate</i>, vol. 2 (Marriages), in the LINCOLN section: “<b>Daborah and Israel Turner, int. Feb. 21, 1740. [Deborah, m. Apr. 22, 1741, C.R.2.]</b>” — the intention entered in February 1740 and the marriage itself taken from the church record of the following April. Their children, six of them on the Scituate records, fit a 1741 marriage without strain.');
const nOx=note('George F. Daniels, <i>History of the Town of Oxford, Massachusetts</i>, p. 403: “JOSHUA, b. about 1749, <b>came from Scituate to Ox. about 1770</b>… Lieut. in the Revolutionary war… <b>He m. Eunice James of Scituate.</b> He d. 9 March, 1832, aged 83.” The “about 1749” is only the headstone age counted backwards and is two years out from the town record. Two things support the identification beyond the dates: he named a daughter Deborah, which was his mother’s name, and a Benjamin Turner described as a Revolutionary soldier also turns up at Oxford, matching a brother Benjamin born at Scituate in 1760.');
set('joshuaT','par',['israelTu','deborahLi']);
set('joshuaT','bio','Lieutenant, of Oxford in Massachusetts. He was born at Scituate on 31 August 1747, the son of Israel Turner and Deborah Lincoln, and came up to Oxford about 1770; he married Eunice James at Scituate on 2 July 1772 — entered in the town record in both the Turner and the James sections, so not a slip — and died at Oxford on 9 March 1832, aged 83 by his gravestone. The 1831 date that circulates is wrong, and so is the marriage date of 1777. This tree previously reported that the Scituate births held no Joshua of 1747 and that his parents could not be found. That was wrong twice over: the entry is there, printed as “[J]oshua” with the first letter bracketed as doubtful, which is why a search for the plain name missed it{'+nSci+','+nTurnM+','+nOx+'}.');
P('israelTu',{n:'Israel Turner',rel:'',dates:'d. 1762',line:L('joshuaT'),sp:['deborahLi'],
 bio:'Of Scituate. He married Deborah Lincoln there, the intention entered 21 February 1740 and the marriage recorded by the church the following April, and died in June 1762 in his sixty-second year{'+nTurnM+'}.'});
P('deborahLi',{n:'Deborah Lincoln',rel:'',dates:'',line:L('joshuaT'),sp:['israelTu'],
 bio:'Of Scituate, married to Israel Turner in 1741. Her son carried her name down to a granddaughter{'+nTurnM+'}.'});

/* ===== B. SAMUEL ROBINSON — parents, and his mother's parents ===== */
const nDur=note('William Chauncey Fowler, <i>History of Durham, Connecticut</i> (1866), Town Records, p. 403, read directly: “<b>James Robinson, Jun., and Thankful Dimmock joined in marriage. Mar. 16th, 1785. Samuel, the son of James Robinson, Jun., and Thankful, his wife, was born Dec. 5th, 1785.</b> Henry, the son of James Robinson, Jun., and Thankful, his wife, was born Oct. 23d, 1787. Israel… Apr. 12th, 1789. James… Nov. 14th, 1791.” The birth matches this tree’s date to the day, and the parents’ marriage stands nine months before it. <a href="https://archive.org/details/historyofdurhamc00fo">Fowler, History of Durham</a>');
const nDim=note('Fowler, <i>Durham</i>, Town Records, from the same run of entries: “<b>Daniel Dimock and Thankful Merriman were joined in marriage, May 27th, A. D. 1762</b>,” and “<b>Thankful, the daughter of Daniel Dimock and Thankful, his wife, was born June 22d, A. D. 1763.</b>”');
const nRobCau=note('A caution on the generation above James Robinson junior, which is why this line stops there. Durham baptised <b>two</b> sons named James to Ensign (later Captain) James Robinson and Amy — one on 28 November 1756 and one on 8 May 1763 — and there is nothing to say which of them is the man who married in 1785. “James Robinson, Jun.” also appears in the Durham freemen lists in 1782, in 1793 and again in 1818, so at least two generations were using the suffix at once. Naming a father here would be a guess.');
set('TsamuelRob','par',['jamesRobJr','thankfulD']);
set('TsamuelRob','bio','Born at Durham in Connecticut on 5 December 1785, the son of James Robinson junior and Thankful Dimock, who had married in the same town nine months earlier. Three younger brothers follow him on the page — Henry in 1787, Israel in 1789 and James in 1791{'+nDur+'}.');
P('jamesRobJr',{n:'James Robinson junior',rel:'',dates:'',line:L('TsamuelRob'),sp:['thankfulD'],
 bio:'Of Durham, married there to Thankful Dimock on 16 March 1785. His own father cannot be named with any confidence: the town baptised two sons called James to the same couple seven years apart, and the “junior” was in use by two generations at once{'+nDur+','+nRobCau+'}.'});
P('thankfulD',{n:'Thankful Dimock',rel:'',dates:'b. 1763',line:L('TsamuelRob'),par:['danielDim','thankfulMer'],sp:['jamesRobJr'],
 bio:'Born at Durham on 22 June 1763, the daughter of Daniel Dimock and Thankful Merriman, who had married there the year before. She was twenty-one when she married{'+nDim+'}.'});
P('danielDim',{n:'Daniel Dimock',rel:'',dates:'',line:L('TsamuelRob'),sp:['thankfulMer'],
 bio:'Of Durham, married to Thankful Merriman on 27 May 1762{'+nDim+'}.'});
P('thankfulMer',{n:'Thankful Merriman',rel:'',dates:'',line:L('TsamuelRob'),sp:['danielDim'],
 bio:'Of Durham. Her daughter carried her name{'+nDim+'}.'});

/* ===== C. SUSANNA TENNEY's parents ===== */
const nTen=note('Benedict and Tracy, <i>History of the Town of Sutton, Massachusetts</i> (1878), TENNEY, p. 734: “<b>Daniel Tenney was born in Rowley, June 3, 1720, and settled in Sutton. He m. Mar. 16, 1743, Rebekah Dickinson, b. Jan. 22, 1719; d. Apr. 14, 1803; he d. Oct. 23, 1812.</b>” Their fourth child: “<b>Susanna, b. Dec. 15, 1751; m. Samuel Blanchard, Mar. 17, 1775; d. Apr. 19, 1826.</b>” That death date agrees exactly with what this tree already had from the Sutton death records — Samuel dying in July 1825 and his widow following the next April.');
set('susannaT','par',['danielTen','rebekahDi']);
set('susannaT','bio',String(PEOPLE.susannaT.bio||'').replace(/\s*$/,'')+' She was born at Sutton on 15 December 1751, the daughter of Daniel Tenney of Rowley and Rebekah Dickinson{'+nTen+'}.');
P('danielTen',{n:'Daniel Tenney',rel:'',dates:'1720–1812',line:L('susannaT'),sp:['rebekahDi'],
 bio:'Born at Rowley on 3 June 1720 and settled at Sutton, where he married Rebekah Dickinson in 1743 and lived to ninety-two{'+nTen+'}.'});
P('rebekahDi',{n:'Rebekah Dickinson',rel:'',dates:'1719–1803',line:L('susannaT'),sp:['danielTen'],
 bio:'Born 22 January 1719, married Daniel Tenney at Sutton on 16 March 1743, and died in April 1803{'+nTen+'}.'});

/* ===== D-G. the ones that did not move, and what was learned anyway ===== */
const nPatty=note('<i>Boston Marriages 1752–1809</i> (Record Commissioners’ Report 30), City Document No. 101, p. 120, in a block of marriages by the Rev. John Clarke: “<b>Benjamin Homans &amp; Martha Newell — Int. reads [Patty]</b>.” The volume prints the intention’s wording where it differs, and hers read Patty — the ordinary familiar form of Martha, used on the same pages for other women (“Neriah Townsend &amp; Martha Morris, Int. reads [Patty]”). That is a name to search that this tree has never searched. Four fresh negatives with it: <i>Boston Births 1700–1800</i> holds sixteen Newell entries in the whole book and not one Martha or Patty in any year; the Roxbury Newell births were read entry by entry and the only Martha Newell is a daughter of Jacob in 1661; the Cambridge records to 1850 hold a single Homans entry and it is not her death; and the Brattle Square register — the church of Deacon Timothy Newell, the obvious Boston Newell — has no Martha or Patty Newell baptised, admitted or married, and no Homans marriage at all.');
set('martha','bio',String(PEOPLE.martha.bio||'').replace(/\s*$/,'')+' One new handle has turned up, though: the Boston marriage volume prints the wording of the intention where it differs from the entry, and hers read <b>Patty</b> — the everyday form of Martha. A baptism or a family record would be as likely to use that as the formal name, and nobody has yet looked for a Patty Newell{'+nPatty+'}.');

const nSutV=note('<i>History of Addison County, Vermont</i>, pp. 662 following: “<b>Edward Sutton came to Vergennes about 1803</b>… <b>He lived in the house previously owned by Amos Marsh</b>,” died in 1827, and his estate was divided in 1828 between daughters Caroline and Jane. A Sutton living in Amos Marsh’s own house, in the town Amos Marsh had moved to, is unlikely to be a stranger; brother or nephew to Abigail is the obvious reading, though nothing yet says so. Three clean negatives against her own parentage: the Marsh genealogy of 1895 contains the surname Sutton exactly once, in an unrelated line, and neither Amos nor Abigail is in it at all; Orcutt’s <i>New Milford</i> uses “Canaan” twenty times and never once with a Sutton; and Aldrich’s <i>History of Litchfield County</i>, four and a half million characters, contains “Sutton” once, a nineteenth-century Methodist preacher at Sharon. There is no visible Sutton family at Canaan in the printed literature.');
set('abigailSut','bio',String(PEOPLE.abigailSut.bio||'').replace(/\s*$/,'')+' Her parents are still not found, and the printed histories of the county show no Sutton family at Canaan at all. The one real thread runs the other way, to Vermont: an Edward Sutton came to Vergennes about 1803 and lived in the house that had been Amos Marsh’s own, dying there in 1827 — a brother or a nephew, most likely, and the probate of his estate is the next thing to read{'+nSutV+'}.');

const nCamp=note('A negative, but a soft one, and the softness is the point. Fowler’s <i>Durham</i> was searched for the date 14 August 1786, for every “Ruth, the daughter of”, and for every Camp in the record sections, and there is no Ruth Camp born in 1786. But Fowler printed only a <b>partial</b> transcript of the town records — the whole section carries just ten references to the year 1786 — and his church baptism registers stop in 1783. Absence there proves very little. The Barbour Collection abstract for Durham would settle it and is not on archive.org, being a modern publication. Worth settling first, too: whether the Lyme she was buried at is Lyme in Connecticut or Lyme in New Hampshire.');
set('TruthCamp','bio',String(PEOPLE.TruthCamp.bio||'').replace(/\s*$/,'')+' Her parents are not found. Fowler’s printed Durham records hold no Ruth Camp of 1786 — but that transcript is partial and its baptism registers stop in 1783, so the silence is not evidence{'+nCamp+'}.');

NEXT.push(['Edward Sutton’s probate, Addison County, Vermont','He died at Vergennes in 1827 in the house that had been Amos Marsh’s, and the estate was divided in 1828. If he was Abigail’s brother the file will say so, and it is the likeliest route to her parents at Canaan.','']);
NEXT.push(['Search for Patty Newell, not Martha','The Boston marriage intention gives her as Patty. The New North, New Brick, Second Church and Old South registers have not been looked at under that form, and nor has the Suffolk County probate of Benjamin Homans. One warning for whoever does: Boston held more than one Benjamin Homans in this generation.','']);
NEXT.push(['The Barbour Collection for Durham, Connecticut','Fowler’s printed town records are only a partial transcript and his baptisms stop in 1783, so Ruth Camp’s absence from them means little. Barbour is the complete abstract and is not online.','']);
NEXT.push(['Mary Howe needs a husband or a town','She is in this tree with a death year and nothing else — no town, no state, no husband named. The Oxford, Sutton, Scituate, Roxbury and Cambridge vital records and the Oxford, Sutton and Durham histories were all searched for a Mary Howe dying in 1823 and none does. With one more fact about her this becomes quick work; without it, it is guesswork.','']);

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
