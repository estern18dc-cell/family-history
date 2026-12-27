const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};

/* ---- 1. sort year + type for every existing record ---- */
const M={
 peabody:[1696,'Deed or will'], firstlord:[1700,'Portrait'], gazette:[1739,'Newspaper'],
 judgerrl:[1760,'Portrait'], signer:[1790,'Portrait'], mbeekman:[1790,'Portrait'],
 deed:[1799,'Deed or will'], inventory:[1802,'Deed or will'], death1802:[1802,'Newspaper'],
 books:[1803,'Newspaper'], letter1814:[1814,'Letter'], truxtun:[1817,'Portrait'],
 governor:[1830,'Portrait'], stlouis:[1842,'Newspaper'], pope:[1855,'Newspaper'],
 ismith:[1860,'Portrait'], letter1861:[1861,'Letter'], jennison:[1864,'Printed book'],
 vletter:[1869,'Letter'], hoytpage:[1871,'Printed book'], houston:[1872,'Printed book'],
 birth1872:[1872,'Official record'], sutton:[1878,'Printed book'], baldwin:[1881,'Printed book'],
 newmilford:[1882,'Printed book'], chambers:[1883,'Printed book'], framingham:[1887,'Printed book'],
 palmerbook:[1889,'Printed book'], football:[1890,'Photograph'], colonel:[1890,'Printed book'],
 passport:[1891,'Official record'], tomb:[1895,'Newspaper'], bankers:[1896,'Newspaper'],
 marriage1896:[1896,'Official record'], obit1898:[1898,'Newspaper'], captain:[1900,'Printed book'],
 tiffany:[1901,'Printed book'], szajna:[1901,'Official record'], kittery:[1903,'Printed book'],
 tenney:[1904,'Printed book'], ship:[1906,'Photograph'], obit1910:[1910,'Newspaper'],
 declaration:[1913,'Official record'], samobit:[1915,'Newspaper'], peck:[1925,'Printed book'],
 petition:[1920,'Official record'], oath:[1920,'Official record'], sheppard:[1922,'Portrait'],
 sally:[1922,'Portrait'], howe:[1929,'Printed book'], birth_news:[1929,'Newspaper'],
 golf:[1930,'Photograph'], hurdle:[1930,'Photograph'], gus:[1930,'Photograph'],
 towed:[1931,'Newspaper'], wedding:[1932,'Photograph'], marian:[1933,'Newspaper'],
 montefiore:[1934,'Official record'], death_cert:[1936,'Official record'],
 cremation:[1936,'Official record'], ap_story:[1936,'Newspaper'], stone_marcia:[1936,'Gravestone'],
 helen_photo:[1938,'Photograph'], birth:[1939,'Newspaper'], bennett:[1941,'Portrait'],
 bennett491:[1941,'Printed book'], geraldinepage:[1949,'Printed book'],
 angelicapage:[1949,'Printed book'], lordpage:[1949,'Printed book'],
 census1950:[1950,'Census'], census1950h:[1950,'Census'], license:[1951,'Newspaper'],
 obit1952:[1952,'Newspaper'], master:[1965,'Newspaper'], stone_gerszon:[1985,'Gravestone'],
 hall:[2000,'Portrait'],
};
let missing=[];
Object.keys(REC).forEach(k=>{if(!M[k])missing.push(k);else{REC[k].y=M[k][0];REC[k].ty=M[k][1]}});
if(missing.length){console.log('UNMAPPED RECORDS:',missing);process.exit(1)}

/* ---- 2. twelve new records from this round of research ---- */
const R=(k,o)=>{if(REC[k])throw new Error('record exists '+k);REC[k]=Object.assign({h:[]},o)};

R('census1850gordon',{y:1850,ty:'Census',t:'The Gordon household, 1850',d:'6 August 1850',
 k:'1850 United States census, E. Chickamauga, Walker County, Georgia, p. 342. National Archives, via FamilySearch.',
 p:['TzachG','TwalterScG','TjohnBGordon'],c:[],
 s:'Three generations of the question “are we related to the Confederate general” answered on one line of a census sheet.',
 tx:'Dwelling 2, family 2, lines 8 to 16. “Z. H. Gordon, 53, m, M. G. Miss. Bap., 30,000, N.C.” — Minister of the Gospel, Missionary Baptist, with thirty thousand dollars in real estate, born in North Carolina. Then Malinda, 44. Then the children, all born in Georgia: Chapman 21, John B. 17, Wm. H. 11, A. M. 9, Mary M. 7, Eugene C. 5, and W. S. 2.\n\nTwo of those names matter here. “John B.” at seventeen is John Brown Gordon, who would command a corps under Lee at Appomattox and afterwards govern Georgia. “W. S.” at two is Walter Scott Gordon, this family’s own direct ancestor — the general’s little brother. A later hand has pencilled “Gen.” in the margin beside John B., which is a researcher’s note on the microfilm rather than part of the record.'});

R('passport1897',{y:1897,ty:'Official record',t:'Loulie Gordon’s passport application',d:'Sworn 13 September 1897',
 k:'United States Passport Applications 1795–1925, Form No. 203 “[Form for Native Citizen]”, no. 8423, stamped by the Department of State 15 September 1897.',
 p:['TloulieG'],c:[],
 s:'Her own sworn statement, in her own hand — the only primary document in this tree that she made herself.',
 tx:'Application no. 8423, on the form for a native citizen, sworn before an officer on 13 September 1897 and stamped by the Department of State two days later. “State of Ga. County of Fulton.”\n\nMost of the women in the older parts of this tree survive only in records other people made about them — a father’s will, a husband’s deed, a clerk’s marriage entry. A passport application is different: she filled it in, swore to it and signed it, at sixteen.'});

R('census1950davis',{y:1950,ty:'Census',t:'The Davis household, 1950',d:'20 April 1950',
 k:'1950 United States census, Washington city, Franklin County, Missouri, E.D. 36-51, sheet 12. National Archives.',
 p:['TraymondDavis','joan'],c:[],
 s:'The sheet that corrected this tree’s own misreading.',
 tx:'Household at serial 126, house number “500 West”. Louise N. Conrads, head, widowed, 62, born Missouri — and lodging with her, Raymond Davis.\n\nThis tree had read his age here as 51, which would have made him born about 1898 and so a different man from the Raymond Davis of 1892 named on Joan’s records — raising the possibility of two men of the same name. Read again from the image, the digit is a clear 5 followed by a 7. He is 57, born about 1892, and he is the same man. The census does not contradict the death certificate after all; it agrees with it.'});

R('rbr1936funeral',{y:1936,ty:'Newspaper',t:'“Burial was in the Morgan vault”',d:'2 April 1936',
 k:'Red Bank Register, Obituary column. Digifind-it, free full-text archive.',
 p:['TlewisSr','Tgeraldine'],c:['730'],
 s:'The page that finally named the Georgia plantation, and revealed he was buried among his wife’s people.',
 tx:'“The funeral of Colonel Lewis Steenrod Thompson of Brookdale farm, Lincroft, who died last week at his plantation home, Sunny Hill, at Thomasville, Georgia, was held Friday morning at Hyde Park, New York, in St. James’ Episcopal church. Members of his family, close friends and associates attended.\n\n“After brief services at Sunny Hill Wednesday afternoon of last week, Colonel Thompson, accompanied by his immediate family, was taken to Hyde Park by special car. Mrs. Thompson before her marriage was Miss Geraldine Morgan, whose family has an estate, long closed, near Staatsburg. Burial was in the Morgan vault in the St. James churchyard.\n\n“Those who attended from New York were taken to Poughkeepsie in a special car and driven to the church in busses…\n\n“Several years ago, Mrs. Thompson gave to New York state the Margaret Lewis Norrie property, New Staatsburg, as a memorial park. It is only a few miles from the churchyard where Colonel Thompson was buried.”'});

R('rbr1967tributes',{y:1967,ty:'Newspaper',t:'Tributes to Geraldine',d:'11 September 1967',
 k:'Red Bank Register, “Tributes (Continued)”. Digifind-it, free full-text archive.',
 p:['Tgeraldine'],c:['733'],
 s:'What the women who ran her organisation said two days after she died.',
 tx:'Miss Laura Harding of Holmdel, president of the Monmouth County Organization for Social Service: “Mrs. Thompson was a great friend and one of the great inspirations of my life. I hope that the things she stood for and the things she instilled in those of us who were fortunate enough to know her, will never fade.”\n\nMiss Winona E. Darrah of Little Silver, its executive director, said the death of Mrs. Thompson was a loss that MCOSS workers could not measure. “Her great humanitarian spirit brought us into being. Her vision gave the agency its wide scope of service.” She said the unit would serve as a vital and enduring memorial to a great woman.'});

R('standing244',{y:1833,ty:'Official record',t:'One card, two families',d:'Marriage of 23 May 1833',
 k:'Wilmington Monthly Meeting register, abstracted in Herbert Standing, Delaware Quaker Records, p. 244.',
 p:['ThannahPoole','TwmEdGeorge','TrebeccaG'],c:['726'],
 s:'A Quaker clerk recording both sets of parents, which is exactly why this kind of record breaks lines nothing else can.',
 tx:'“POOLE — Hannah, b 10-10-1798 in Wilmington, Del, dt Wm & Sarah (Sharpless); m 5-23-1833, Wilmington, W St, William Edward George, s of Amos & Rebecca George, b 4-18-1788 & d 12-22-1863 in Lower Marion Twp, Montgomery Co, PA.\n\n“Ch: (of William Edward & Hannah (Poole) George) — Sarah P, b 5-8-1834, d 5-14-1837. Rebeccah, b 3-17-1837, m William Thompson, M.D. of Philadelphia (6 ch). In 1827 List.”\n\nTwo open ends closed by one card. It also agrees independently with what this tree already held from other sources on his birth day, his death day, his death place, and the daughter’s birth and marriage. And it corrected a date: the dates are written month first throughout the book, so 5-23-1833 is 23 May, not 23 March as this tree had.'});

R('standing247',{y:1761,ty:'Official record',t:'The Poole marriages',d:'Entries of 1754 and 1761',
 k:'Wilmington Monthly Meeting register, abstracted in Standing, Delaware Quaker Records, p. 247.',
 p:['wmPoole1728','elizShipley','wmPoole1764'],c:['727'],
 s:'The page that makes the Shipley descent certain rather than inferred — and carries a father’s apology from the Revolution.',
 tx:'“William, b 1728, d 4-6-1779. Cert to Wilmington fr Middletown (Bucks Co) 11-1-1753.” First wife Martha Roberts, married 27 June 1754, died 26 February 1760, with children Rebekah, Joseph and Hannah.\n\n“2nd w Elizabeth Shipley Canby, dt Wm & Mary Ann (Tatnall) Shipley, b 1722 d 11-16-1789, m 12-3-1761, Wilmington MM. Ch: William b 8-4-1764 d 5-25-1829 m 5-5-1791, Sarah Sharpless.”\n\nThe son is named outright as a child of the second marriage, so the descent from William Shipley needs no inference at all.\n\nAnd on the same page, from April 1778: “William ack 4-15-1778 ‘wehreas I have been deficient in not disuading my son fr associating with a military company & doing military duties contrary to the principle & practice of the Society I have always professed myself a mbr of and thereby given occasion of offense to my friends, for which I am sorry….’” A Quaker father apologising to his meeting, in the middle of the Revolution, for not talking his son out of the militia. The spelling is the clerk’s.'});

R('cope271',{y:1887,ty:'Printed book',t:'The same descent, from a different hand',d:'Printed 1887',
 k:'Gilbert Cope, Genealogy of the Sharpless Family, p. 271. Page scan, Internet Archive.',
 p:['wmPoole1764','sarahSharp','josephPoole'],c:['739'],
 s:'Two compilers, forty years apart, working from different papers, agreeing to the day.',
 tx:'“142. Sarah Sharples, Benjamin, b. in Middletown, 9 mo. 25, 1769; d. in Wilmington, Del., 9 mo. 13, 1823; m. 5 mo. 5, 1791, at Middletown Mtg., to William Poole, b. 8 mo. 4, 1764, in Wilmington; d. there 5 mo. 25, 1829; son of William and Elizabeth Poole of Wilmington. Joseph Poole, born in Cumberland, Eng., emigrated to Bucks Co., Pa., where he m. Rebecca, dau. of Abel and Elizabeth Janney.”\n\nEvery date matches the Wilmington register to the day, and the two sources are genuinely independent — different compiler, forty years earlier, different papers. Cope also prints the clearness certificate of 1791, signed on the meeting’s behalf “by Joseph Tatnall, Clk.”, a cousin of the family. And he corrects something this tree had: William Poole “served an apprenticeship to a silversmith, but early in life engaged in the milling business, on the Brandywine.” He trained as a silversmith; he lived as a miller.'});

R('ferris252',{y:1846,ty:'Printed book',t:'The founder of Wilmington',d:'Printed 1846',
 k:'Benjamin Ferris, A History of the Original Settlements on the Delaware, p. 252. Page scan, Internet Archive.',
 p:['wmShipley','maryAnnTat'],c:['740'],
 s:'An account written from a family memorandum book, and the record that kills a myth attached to this line.',
 tx:'The chapter says what it rests on: “The following memoir of William Shipley and Elizabeth his wife, is principally taken from a manuscript memorandum book, in the family of one of his descendants.”\n\n“William Shipley was born in Leicestershire, England, in the year 1693. His wife was the daughter of Robert and Ann Tatnall, from whom are descended all the families of the Tatnalls, the Leas, the Canbys, the Shipleys, and Prices, in the neighborhood of the Brandywine Mills; and all the Richardsons and Latimers, near Mill Creek, on the New Port road. William Shipley and his wife, with their three children, Thomas, Ann, and Elizabeth, embarked at Bristol, in England, in the spring of 1725, on board a ship bound to Philadelphia, commanded by a Captain Dicks.”\n\nTwo pages later Ferris records that the wife died early in 1727 and that Shipley married again about two years afterwards — to Elizabeth Levis, the famous Quaker minister whose dream is the founding legend of Wilmington. She is not an ancestor of this family. Our line runs through the daughter Elizabeth, who was on the ship in 1725 as a small child, and who therefore cannot be the daughter of a woman her father married in 1728.'});

R('standing298',{y:1768,ty:'Official record',t:'The Shipleys of Wilmington',d:'Register entries, 1693–1777',
 k:'Wilmington Monthly Meeting register, abstracted in Standing, Delaware Quaker Records, p. 298.',
 p:['wmShipley','maryAnnTat','elizShipley'],c:['740'],
 s:'The two wives set out plainly, one above the other.',
 tx:'“William, b 1693, d 12-19-1768.\n\n“1st w Mary Ann Tatnall, b 1700, d 1727. Never a mbr of Wilmington MM.\nCh: Thomas, b 1718, d 1789. Ann, b 1720. Elizabeth, b 1722, d 1789, m Oliver Canby, Wm Poole.\n\n“2nd w Elizabeth Levis, b 1690, d 10-16-1777, bur at London Grove, m 1728.\nCh: Mary 1727 d 1753. Sarah 1729 d 1793. William 1731 d 1774.”\n\nFootnote: “Mary Ann Tatnall was dt of Robert & Ann Tatnall.”\n\nThe three children of the first marriage are the ones who crossed from Bristol in 1725. The typescript misprints the surname as “Tatuall” throughout, which is why plain searching for Tatnall misses this page. Note too that it gives her birth as 1700 here and as 1693 twenty-seven pages later — the same book, seven years apart, and this tree does not choose between them.'});

R('standing325',{y:1725,ty:'Official record',t:'A widow and five children',d:'Certificates of 1725 and 1733',
 k:'Wilmington Monthly Meeting register, abstracted in Standing, Delaware Quaker Records, pp. 325–326.',
 p:['robertTat','annTat'],c:['743'],
 s:'The crossing, in the form a Quaker meeting kept it: as certificates of removal.',
 tx:'“Robert / Mary Ann — Cert 1-26-1725 fr Leicester QM to ?; Cert 10-5-1733 fr Leek, Staffordshire to ?; Cert 1-2-1748 fr ? to Newark MM.\n\n“Ch: Jonathan. Thomas, d 11-2-1787, age 71y, m Ann Shipley. Mary, b 1693, d 1727, m Wm Shipley. Sarah. Ann, d in England. Edward, b 1704, d 4-11-1790, m Elizabeth Pennock.”\n\nAnd the note beneath: “about 1725/6 Ann Tatnall with five surviving children & son-in-law Wm Shipley, sailed fr Bristol, England for Pennsylvania. She had seven ch in all.”\n\nRobert himself never came; he died in England in 1715. Two things worth noticing. The families married twice over — William Shipley took Mary Tatnall, and William’s sister Ann took Mary’s brother Thomas. And the certificates point at two different English counties, Leicester and Leek in Staffordshire, which is a live problem for anyone trying to find the family at home.'});

R('friends150',{y:1938,ty:'Printed book',t:'Four generations of Pooles',d:'Printed 1938',
 k:'Friends in Wilmington 1738–1938, p. 150. Page scan, Internet Archive.',
 p:['josephPoole','wmPooleCumb','jeannottT'],c:['749'],
 s:'The one source that carries this family back into Cumberland.',
 tx:'“POOLE — I. William Poole from Cumberland, England, m. Jeannott Twentyman. II. A son of William, Joseph, b. 1704, m. Rebecca Janney. III. A son of Joseph, William II, b. 1728, m. Elizabeth Shipley Canby. IV. A son of William II, William III, b. 1764, m. Sarah Sharpless.”\n\nTwentyman is a distinctively Cumbrian surname, which is at least consistent with the story. One conflict to keep in view: Cope makes Joseph the man born in Cumberland who emigrated, while this book makes the Cumberland man his father William. They can be reconciled — Joseph could have been born there in 1704 and crossed as a child — but they are not the same statement.\n\nFrom p. 152 of the same book, quoting an old family chart about the only child of William Poole and Elizabeth Shipley: “They had one child who was well worth the cost of raising.”'});

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)})});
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

/* ---- 3. image map ---- */
let a=fs.readFileSync('assets.js','utf8');
const add=['census1850gordon','passport1897','census1950davis','rbr1936funeral','rbr1967tributes','standing244','standing247','cope271','ferris252','standing298','standing325','friends150'];
const i=a.indexOf('const IMG={'),j=a.indexOf('};',i);
const ins=add.filter(k=>!a.slice(i,j).includes('"'+k+'"')).map(k=>', "'+k+'": "img/'+k+'.jpg"').join('');
a=a.slice(0,j)+ins+a.slice(j);
fs.writeFileSync('assets.js',a);
console.log('records',Object.keys(REC).length,'| images added',add.length,'|',(js.length/1024).toFixed(0)+'KB');
