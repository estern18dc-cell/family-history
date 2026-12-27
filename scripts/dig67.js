const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const R=(k,o)=>{if(REC[k])throw new Error('record exists '+k);REC[k]=Object.assign({h:[]},o)};

/* ---------------------------------------------------------------
   1. MERGE a duplicate this project created and did not notice.
   dig61 entered Daniel Tenney and Rebekah Dickinson as new people
   and pointed Susanna at them. But the same couple were already in
   the tree as danielT2 and rebeccaD -- and THOSE carried the lines
   upward: Tenney back to Thomas of Rowley, Dickinson back to Samuel
   and Ruth. Re-pointing Susanna silently cut both branches off the
   tree. Merging restores them.
----------------------------------------------------------------*/
const nMerge=note('A correction to this project\u2019s own work. The entry for Susanna Tenney\u2019s father was duplicated: '+
 'he was already in this tree as Daniel Tenney of Sutton, with his parents and his wife\u2019s parents attached, and a second '+
 'Daniel Tenney was created beside him from the Sutton town history. Susanna was then pointed at the new, parentless copy, '+
 'which detached the Tenney line back to Thomas Tenney of Rowley and the Dickinson line back to Samuel Dickinson in one stroke. '+
 'The two have been merged back into one man and one woman, keeping the sourced dates the Sutton history supplies. '+
 'Note that the two sources disagree by a year on his birth \u2014 this tree had 1721, Benedict and Tracy print 3 June 1720 \u2014 '+
 'and the printed date is followed here because it is the one with a source behind it.');

set('danielT2','dates','1720\u20131812');
set('danielT2','bio','A wheelwright, born at Rowley on 3 June 1720, who moved to Sutton in 1746 and lived to ninety-two. '+
 'He married Rebekah Dickinson there on 16 March 1743, and died on 23 October 1812{722}. This tree had carried his birth as 1721; '+
 'the Sutton town history gives 3 June 1720, and that is the date with a source behind it{'+nMerge+'}.');
set('rebeccaD','bio','Born 22 January 1719. She married Daniel Tenney at Sutton on 16 March 1743, had Susanna in 1751, '+
 'and died on 14 April 1803, nine years before her husband{722}.');
set('susannaT','par',['danielT2','rebeccaD']);
set('susannaT','bio','Born at Sutton on 15 December 1751, a wheelwright\u2019s daughter \u2014 the fourth child of Daniel Tenney '+
 'and Rebekah Dickinson. She married Samuel Blanchard there on 17 March 1775 and had nine children, and died on 19 April 1826, '+
 'nine months after him{722}.');
delete PEOPLE.danielTen;
delete PEOPLE.rebekahDi;

/* ---------------------------------------------------------------
   2. The Boston marriage date, read off the page image.
----------------------------------------------------------------*/
const nBost=note('Read from the page image of <i>Boston Marriages 1752\u20131809</i> (Record Commissioners\u2019 Report 30), '+
 'City Document No. 101, p. 120. The page is a ruled table with the headings <b>Names \u2014 Married by \u2014 Date of Marriage</b>, '+
 'and the row reads across: \u201c<b>Benjamin Homans &amp; Martha Newell | Rev. John Clarke | July 31, 1791</b>\u201d, with '+
 '\u201cInt. reads [Patty]\u201d set beneath her name. So the marriage has a day and a minister, not just a year, and the OCR '+
 'ambiguity about which row that date belonged to is settled by looking at the ruled columns. '+
 '<a href="https://archive.org/details/volumeofrecords30bost">archive.org</a>');
set('martha','bio',String(PEOPLE.martha.bio).replace(
 'Married Benjamin in Boston in 1791 and lived 27 years after him.',
 'Married Benjamin in Boston on 31 July 1791, by the Rev. John Clarke, and lived 27 years after him{'+nBost+'}.'));
if(!String(PEOPLE.martha.bio).includes('31 July 1791'))throw new Error('martha bio edit did not apply');

/* ---------------------------------------------------------------
   3. Five page images for finds this tree had only quoted.
----------------------------------------------------------------*/
R('scituate376',{y:1747,ty:'Official record',t:'The bracket that hid him',d:'Entry of 31 August 1747',
 k:'Vital Records of the Town of Scituate, Massachusetts, to the Year 1850, vol. 1 (Births), TURNER, p. 376.',
 p:['joshuaT','israelTu','deborahLi'],c:['716'],
 s:'One square bracket, put there by an editor, kept this man hidden from every search this tree made.',
 tx:'The TURNER births, in order on the page: \u201cJoshua, s. Japhet, bp. June 24, 1683. C.R.2. Joshua, s. Thomas sr., July 7, 1689. '+
 'Joshua, s. Joshua and Elizabeth, Feb. 5, 1713-14. [J]oshua, s. Israel and Deborah, Aug. 31, 1747. Joshua Davis, s. Harris and w., bp. May 8, 1796. C.R.2.\u201d\n\n'+
 'The square bracket round the first letter is the editor marking a character damaged or doubtful in the original book. '+
 'It is also why this tree once recorded, as a finding, that Scituate held no Joshua Turner born in 1747: a search for \u201cJoshua\u201d '+
 'does not match \u201c[J]oshua\u201d. The page lists every Joshua Turner born in the town \u2014 1683, 1689, 1713-14, this one, then none '+
 'until a child of 1810 \u2014 so in that generation there is exactly one candidate, and he is the right age to the month.'});

R('durham403',{y:1785,ty:'Official record',t:'Nine months, in the town book',d:'Marriage of 16 March 1785',
 k:'William Chauncey Fowler, History of Durham, Connecticut (1866), Town Records, p. 403.',
 p:['jamesRobJr','thankfulD','TsamuelRob'],c:['719'],
 s:'A marriage and the birth that followed it, four lines apart, settling a parentage the tree had guessed at.',
 tx:'\u201cJames Robinson, Jun., and Thankful Dimmock joined in marriage. Mar. 16th, 1785.\n'+
 'Samuel, the son of James Robinson, Jun., and Thankful, his wife, was born Dec. 5th, 1785.\n'+
 'Henry, the son of James Robinson, Jun., and Thankful, his wife, was born Oct. 23d, 1787.\n'+
 'Israel, the son of James Robinson, Jun., and Thankful, his wife, was born Apr. 12th, 1789.\n'+
 'James, the son of James Robinson, Jun., and Thankful, his wife, was born Nov. 14th, 1791.\u201d\n\n'+
 'Samuel\u2019s birth matches the date this tree already held, to the day, and his parents\u2019 marriage stands nine months before it.\n\n'+
 'A note on finding it. The scan\u2019s OCR reads every capital R in this book as an E, so the name on the page comes out as '+
 '\u201cJames Eobinson\u201d \u2014 which is why searching the text for Robinson returns nothing at all, and why this page had to be '+
 'found by counting to it rather than by searching. The same trap as the Scituate bracket, in a different costume.'});

R('sutton734',{y:1878,ty:'Printed book',t:'The Tenneys of Sutton',d:'Printed 1878',
 k:'William A. Benedict and Hiram A. Tracy, History of the Town of Sutton, Massachusetts (1878), TENNEY, p. 734.',
 p:['danielT2','rebeccaD','susannaT','samuelBl'],c:['722'],
 s:'The page that dates a marriage of 1743 \u2014 and that this project once managed to enter twice.',
 tx:'\u201cTENNEY. Daniel Tenney was born in Rowley, June 3, 1720, and settled in Sutton. He m. Mar. 16, 1743, Rebekah Dickinson, '+
 'b. Jan. 22, 1719; d. Apr. 14, 1803; he d. Oct. 23, 1812. Ch.\u2014 1, Miriam, b. July 7, 1744; d. Dec. 19, 1747; 2, Simon, b. Sept. 13, 1746\u2026\u201d\n\n'+
 'Their fourth child: \u201cSusanna, b. Dec. 15, 1751; m. Samuel Blanchard, Mar. 17, 1775; d. Apr. 19, 1826.\u201d That death date agrees '+
 'exactly with what this tree already had from the Sutton death records \u2014 Samuel dying in July 1825 and his widow following the next April.\n\n'+
 'This page also caught a mistake of this project\u2019s own making: the couple on it were entered as new people beside the copies '+
 'already in the tree, and Susanna was pointed at the new ones, which quietly cut the Tenney and Dickinson lines off above her. '+
 'They have since been merged back into one couple.'});

R('boston120',{y:1791,ty:'Official record',t:'Benjamin and Martha, in the register',d:'31 July 1791',
 k:'Boston Marriages 1752\u20131809, Report of the Record Commissioners of the City of Boston, vol. 30, City Document No. 101, p. 120.',
 p:['ben2','martha'],c:['723',nBost],
 s:'A ruled table that gives the day, the minister \u2014 and the name she was actually known by.',
 tx:'The page is headed <b>Names \u2014 Married by \u2014 Date of Marriage</b>, and the row reads across:\n\n'+
 '\u201cBenjamin Homans &amp; Martha Newell | Rev. John Clarke | July 31, 1791\u201d\n\n'+
 'and underneath her name, in smaller type: \u201cInt. reads [Patty]\u201d.\n\n'+
 'The volume prints the wording of the intention wherever it differs from the entry, and hers read Patty \u2014 the ordinary familiar '+
 'form of Martha, used on these same pages for other women. That matters because every search this tree has made for her was made '+
 'for the formal name. The printed vital records of Roxbury, Charlestown, Lynn and Newbury hold no Martha Newell at all; nobody has '+
 'yet looked for a Patty.'});

R('andreas1088',{y:1883,ty:'Printed book',t:'Mary, Queen of Angels',d:'Printed 1883',
 k:'A. T. Andreas, History of the State of Kansas (1883), Bourbon County and the Fort Scott directory.',
 p:['TccSommers','TjuliaOSull'],c:['736'],
 s:'Not an answer \u2014 a door. The one parish whose register would open this whole line.',
 tx:'\u201cThe Catholic Church of Fort Scott dates from 1860\u2026 the first priest in charge was Rev. J. F. Cunningham, who was succeeded '+
 'by Father Bononcini. About thirteen acres of ground came into the possession of the church. Five acres on the edge of the city limits '+
 'were donated by the Town Company, and five acres outside of the city limits, adjoining this tract, were donated by W. Gallagher.\u201d\n\n'+
 'And in the Fort Scott directory: \u201cREV. F. J. WATTRON, priest of the Catholic Church \u2018Mary, Queen of Angels,\u2019 Fort Scott\u2026 '+
 'came to Fort Scott, December 9, 1874, where he has a membership of fifty families\u2026 The present building was dedicated by '+
 'Rt. Rev. L. M. Fink in 1872, June 16.\u201d\n\n'+
 'Three things follow. The parish is Mary, Queen of Angels. Those five acres outside the city limits are the origin of the St Mary\u2019s '+
 'cemetery where Christopher Sommers and Julia O\u2019Sullivan lie. And the congregation in the 1870s was about fifty families \u2014 small '+
 'enough that a marriage register would name all four parents of an Irish Catholic couple. Everything else about Christopher has been '+
 'searched and come back empty; this register has not been seen, and it is the one document that would open the line.'});

/* ---------------------------------------------------------------
   validate
----------------------------------------------------------------*/
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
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

let a=fs.readFileSync('assets.js','utf8');
const add=['scituate376','durham403','sutton734','boston120','andreas1088'];
const i=a.indexOf('const IMG={'),j=a.indexOf('};',i);
const ins=add.filter(k=>!a.slice(i,j).includes('"'+k+'"')).map(k=>', "'+k+'": "img/'+k+'.jpg"').join('');
a=a.slice(0,j)+ins+a.slice(j);
fs.writeFileSync('assets.js',a);

const anc=new Set();(function w(i){if(anc.has(i)||!PEOPLE[i])return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'| ancestors',anc.size,'| records',Object.keys(REC).length,
            '| notes',Object.keys(NOTES).length,'|',(js.length/1024).toFixed(0)+'KB');
console.log('Tenney restored?','danielT2 in ancestors:',anc.has('danielT2'),' thomasT:',anc.has('thomasT'),' samuelDi:',anc.has('samuelDi'));
