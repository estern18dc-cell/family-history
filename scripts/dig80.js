const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};
const P=(k,o)=>{if(PEOPLE[k])throw new Error('exists '+k);PEOPLE[k]=Object.assign({lk:1},o)};

const HOYT='David W. Hoyt, <i>A Genealogical History of the Hoyt, Haight, and Hight Families</i> (1871). <a href="https://archive.org/details/genealogicalhist00hoyt">archive.org</a>';
const ORC='Samuel Orcutt, <i>History of the Towns of New Milford and Bridgewater, Connecticut</i> (1882). <a href="https://archive.org/details/ldpd_11727486_000">archive.org</a>';

/* ============ THE HOYT CORRECTION ============ */
const nJosHayt=note('The Hoyt genealogy, entry (2661), under the children of Zerubbabel: \u201cII. <b>Joseph</b>, b. 1676-\u201978; m. <b>Sarah</b> (2803); lived in Norwalk; d. Dec. or Jan., 1730-1. '+
 'Land in N. was granted to Jos. Hoyt on east side of Five-mile River, rec. on same page with land of his father, Feb., 1699. His father deeded him house and home-lot in 1704, other land in 1710, \u201921-2, \u201925-6, etc., '+
 'and Joseph Hayt\u2019s name often occurs on the land rec. of N. In acc\u2019t of commonage, Dec., 1721, is Joseph Hayt, \u00a3100. '+
 '<b>Will rec. at Fairfield, dated Dec. 28, 1730, proved Jan. 22, 1730-1; wife Sarah and seven children named.</b>\u201d '+
 'The seven are then printed in order as the children of (2661) Joseph and Sarah Hayt: Zerubbabel, James, Moses, Joseph, Sarah, Elizabeth and Hannah. '+HOYT);

const nJamesHo=note('Entry (2804), the second of those seven: \u201cII. <b>James</b>, b. May 25, 1708; m. Hannah Gould (3158); <b>lived in Norwalk; d. Jan. 28, 1774</b>. Wid. Han. d. Dec. 31, 1778, aged 63. '+
 '<b>He was ap. guard. of his bro. Joseph, Jan. 26, 1730-1</b>, and signed a receipt to Hannah Sa[y]more, his wife\u2019s mother and guardian, Feb. 20, 1732-3. He gave and rec\u2019d various deeds in 1734, \u201943, etc. '+
 'Will dated May 26, 1772, proved Sep. 2, 1775, sig. James Hoyt. His sig. was also James Hoijt in 1743.\u201d '+
 'The guardianship dates the father exactly: entry (2806) for the younger brother says \u201cJames was ap. his guard., Jan. 26, 1730-1\u201d, and the father\u2019s will was proved four days earlier. '+HOYT);

const nBenjErr=note('The man this tree had used instead is entry (2658), and he belongs to the Danbury branch, not to Norwalk: \u201cVII. <b>Benjamin</b>, m. Mary (2799); <b>lived in D.</b> [Danbury]; d. about 1721 or \u201922, leaving wid. Mary. '+
 'She and his bro. John ap. adm. est. at F[airfield], Feb. 11, 1722. The est., \u00a3311, div. among <b>four minor chil.</b>, March, 1723-4. Wid. Mary m. Joseph Brown, prob. of Stamford, Jan. 12, 1725-6\u2026 the death of Mary, wife of Jos. Brown, is rec. at S. in 1728.\u201d '+
 'His entry sits <i>above</i> the heading \u201cChildren of (2615) Zerubbabel Hoyt or Hayt\u201d, so he is not Zerubbabel\u2019s son either. '+
 'His own children are printed as entries (2800) Elizabeth, (2801) Benjamin and (2802) Mary \u2014 three of the four minors, and no James among them; and the second Benjamin \u201cd. Nov. 8, 1726\u201d, '+
 'his \u201cshare of his father\u2019s est. was div. among the other children, Feb. 6, 1726-7\u201d. '+HOYT);

P('josephHo',{n:'Joseph Hayt',rel:'',dates:'c. 1677\u20131730',line:'m',lk:0,par:['Tzerub'],sp:['sarahHo'],
 bio:'Of Norwalk, and the man this tree had wrong until now. Land on the east side of the Five-mile River was granted to him in February 1699 and entered on the same page as his father\u2019s; '+
 'his father deeded him a house and home lot in 1704 and further land in 1710, 1721-2 and 1725-6, and the Norwalk commonage account of December 1721 rates him at \u00a3100{'+nJosHayt+'}. '+
 'He made his will on 28 December 1730 and was dead within the month \u2014 it was proved at Fairfield on 22 January 1730-1, naming his wife Sarah and seven children{'+nJosHayt+'}. '+
 'Four days later his son James was appointed guardian of the youngest boy, also Joseph{'+nJamesHo+'}.'});

P('sarahHo',{n:'Sarah, wife of Joseph Hayt',rel:'',dates:'?',line:'o',lk:0,sp:['josephHo'],
 bio:'Named in her husband\u2019s will of December 1730 as his wife, with their seven children{'+nJosHayt+'}. '+
 'Her surname is not recorded anywhere found; the genealogy prints her, as it prints many Norwalk wives, as \u201cSarah\u201d and nothing more.'});

set('TjamesHo','par',['josephHo','sarahHo']);
set('TjamesHo','bio','Born on 25 May 1708 and lived all his life at Norwalk, where he married Hannah Gould{'+nJamesHo+'}. '+
 'When his father died at the turn of 1730-1 he was the eldest son at home, and four days after the will was proved he was appointed guardian of his youngest brother Joseph{'+nJamesHo+','+nJosHayt+'}; '+
 'two years later he signed a receipt to his wife\u2019s mother Hannah Seymour, who was her guardian{'+nJamesHo+'}. '+
 'He bought and sold land through the 1730s and 1740s, and signed himself once, in 1743, \u201cJames Hoijt\u201d{'+nJamesHo+'}. '+
 'He died on 28 January 1774 and his widow four years later, aged sixty-three{'+nJamesHo+'}. '+
 'His house stood at what is now the corner of West Avenue and West Street in South Norwalk \u2014 Selleck\u2019s history, describing the old road out to Ely\u2019s Neck, says the first house round the corner was \u201cthe ancient home\u2026 of James, afterwards Isaac Hoyt\u201d, Isaac being his son{'+note('Charles M. Selleck, <i>Norwalk</i> (1896), in the narrative of the Ely\u2019s Neck road: \u201cThis path, subsequently road, really commenced at the present corner of West Avenue and West Street\u2026 '+
 'The first house as, going west one turned the corner, was <b>the ancient home, depicted on the following page, of James, afterwards Isaac Hoyt. This house sheltered the early members of that branch of the Hoyt family.</b>\u201d '+
 'The son is entry (3162) in the Hoyt genealogy: \u201cIsaac, b. 1754; m. Mary Raymond, June 30, 1776; lived in Norwalk; d. Oct. 2, 1804\u201d, and Selleck elsewhere names \u201cMrs. Isaac Hoyt (Mary Raymond)\u201d. '+
 '<a href="https://archive.org/details/ldpd_8661434_000">archive.org</a>')+'}.\n\n'+
 'One oddity in the record should be said rather than smoothed over: his will is dated 26 May 1772 but entered as proved on 2 September 1775, nineteen months after the death of 28 January 1774 that the same entry gives. '+
 'The genealogy does not reconcile them, and one of the two dates is out by a year{'+nJamesHo+'}.\n\n'+
 'His children divided over the Revolution about as sharply as a family could{'+note('From the same genealogy, under \u201cChildren of (2804) James and Hannah Hayt\u201d, who \u201cseem to have been mostly, if not exclusively, Episcopalians\u201d. '+
 'Of Jesse, entry (3160): the Fairfield probate records carry \u201c<b>An Inventory of the Estate of Jesse Hayt of Norwalk now gone Over and Join[e]d himself with y\u1d49 Enemies of the United States.</b> '+
 'Apprized by us the subscribers According to y\u1d49 present Value thereof in Continental Bills\u201d, 13 January 1779, \u00a31327 4s. '+
 '\u201cIn 1776 he accompanied the British fleet to New York as <b>Admiral Howe\u2019s pilot</b>. This act gave great displeasure to his brothers at Norwalk, and he was compelled to send a flag of truce to N. to have his wife and chil. conveyed to New York City\u2026 '+
 'In the autumn of 1782 his wife and five chil. were sent to Annapolis, N. S., and he joined them there in the spring of 1783. He was a farmer and colonel of militia; a man of sterling character and a good citizen.\u201d '+
 'Of Goold, entry (3159): \u201cGoold Hoyt was collector of the rate for the Church of Eng. in 1767. Goold Hoyt and Jesse Hoyt were two of a com. of 20, ap. by the town of N., Dec. 5, 1774, \u2018for the purposes in the eleventh article\u2019 of the act passed by the first Continental Congress.\u201d '+
 'Of Stephen, entry (3161): \u201cHe was Capt. of Loyalists in the Am. Volunteers from Nova Scotia.\u201d '+HOYT)+'}. '+
 'In December 1774 two of them, Goold and Jesse, sat together on the town committee of twenty appointed to enforce the Continental Congress\u2019s association. '+
 'Two years later Jesse piloted the British fleet into New York for Admiral Howe, which \u201cgave great displeasure to his brothers at Norwalk\u201d \u2014 he had to send a flag of truce into his own town to get his wife and children out. '+
 'Connecticut inventoried his estate in 1779 as that of a man \u201cnow gone Over and Join[e]d himself with y\u1d49 Enemies of the United States\u201d, at \u00a31327 4s in Continental bills; his brother Stephen commanded Loyalists from Nova Scotia; '+
 'and Goold, this tree\u2019s ancestor, stayed. Jesse died at Annapolis in Nova Scotia in 1822, remembered there as \u201ca man of sterling character and a good citizen\u201d.');

/* the people the correction removes must not be referenced anywhere else */
const dead=['TbenjHo','TmaryHoy'];
const refs=[];
Object.entries(PEOPLE).forEach(([k,p])=>{if(!dead.includes(k))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(dead.includes(q))refs.push('person '+k)})});
EV.forEach(e=>e[4].forEach(q=>{if(dead.includes(q))refs.push('EV '+e[2])}));
Object.entries(REC).forEach(([k,r])=>(r.p||[]).forEach(q=>{if(dead.includes(q))refs.push('REC '+k)}));
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(dead.includes(q))refs.push('PROOF '+x[3])})});
if(refs.length)throw new Error('still referenced: '+refs.join('; '));
delete PEOPLE.TbenjHo; delete PEOPLE.TmaryHoy;

PROOF.push(['TjamesHo','TbenjHo','no','James Hoyt\u2019s father was Joseph, not Benjamin',
 'This tree had James Hoyt of Norwalk (1708\u20131774) as a son of a Benjamin Hoyt who died about 1721, with a wife Mary. That is the wrong man, and the genealogy both sides were taken from shows it on facing pages. '+
 'James is entry (2804), and he is printed under the heading \u201cChildren of (2661) Joseph and Sarah Hayt\u201d \u2014 the seven children named in Joseph\u2019s will, proved at Fairfield on 22 January 1730-1. '+
 'Four days after that probate James was made guardian of his brother Joseph, which is what an eldest son at home does when a father dies, and the brother\u2019s own entry says so independently. '+
 'The Benjamin is entry (2658): he lived at Danbury, not Norwalk; his estate was divided among four minor children in 1723-4; his children are printed as Elizabeth, Benjamin and Mary, with no James among them; '+
 'and his entry stands above the heading for Zerubbabel\u2019s children, so he is not even of this branch. The grandfather, Zerubbabel of Norwalk, is unaffected \u2014 Joseph was his son \u2014 so the line itself holds; only the name of one father changes.',
 [nJamesHo,nJosHayt,nBenjErr]]);

/* ============ DAVID BALDWIN ============ */
const nDavidBa=note('Orcutt, under \u201cBaldwin, fourth family\u201d: \u201c2. <b>David, b. Sept. 6, 1768.</b>\u201d and \u201c2. David, son of Jeremiah 1st and Eunice Baldwin, <b>settled on Long Mountain in N. M., about 1794 or 5, and d. July 10, 1816. '+
 'He m. Abigail Bull, who was b. Apr. 9, 1768, and d. Dec., 1815.</b>\u201d Children: \u201c8. Martha Pond, b. Aug. 9, 1791; m. Orrin Bennett. 9. Harriet, b. Feb. 22, 1794; d. Mar. 19, 1875. 10. Charlotte Maria, b. Apr. 9, 1801; d. July 23, 1844.\u201d '+ORC);

const nDavidSt=note('His gravestone, in Orcutt\u2019s transcription of the Northville burying place \u2014 a ground \u201clocated on a sandy hill, at the north end of the vicinity which was called the Thousand Hills\u201d: '+
 '\u201cIn | memory of | <b>David Baldwin</b> | who died July 10 | 1816 | in the 48 year | of his age\u201d. Beside him lie his daughters and his mother, \u201cWid Eunice Baldwin | consort of | Jeremiah Baldwin | who died April 3 1825 | aged 88 years\u201d. '+ORC);

const nJerSlip=note('A printer\u2019s slip in Orcutt worth noting, because it puts David a generation too high. His own paragraph calls him \u201cson of <b>Jeremiah 1st</b> and Eunice\u201d, but his brothers\u2019 paragraphs in the same list read \u201cson of <b>Jeremiah 2d</b> and Eunice\u201d, '+
 'and the head of the family is \u201cBaldwin, Jeremiah, son of Jeremiah 1st, b. in Milford about 1735\u2026 This Jeremiah 2d came to New Milford soon after his son Jeremiah 3d settled here in 1793, with his family \u2014 wife Eunice and six children.\u201d '+
 'Eunice\u2019s stone settles it: she died in 1825 aged 88, so she was born about 1737 \u2014 Jeremiah the second\u2019s generation, not the first\u2019s. '+ORC);

set('davidBa','lk',0);
set('davidBa','bio','Born on 6 September 1768, the second child of Jeremiah Baldwin and Eunice; the family came to New Milford from Milford in the 1790s, following his brother Jeremiah, who had settled there in 1793{'+nDavidBa+','+nJerSlip+'}. '+
 'He himself settled on Long Mountain \u2014 the range of high land above New Milford village, on the east side of the Housatonic \u2014 about 1794 or 1795{'+nDavidBa+'}. '+
 'He married Abigail Bull, born the same year as himself{'+nDavidBa+'}. '+
 'She died in December 1815 and he followed her seven months later, on 10 July 1816; his stone in the Northville burying ground, on a sandy hill in what they called the Thousand Hills, says he died \u201cin the 48 year of his age\u201d, which agrees with the register to the month{'+nDavidBa+','+nDavidSt+'}.\n\n'+
 'Orcutt\u2019s genealogy calls him \u201cson of Jeremiah 1st\u201d in his own paragraph and \u201cson of Jeremiah 2d\u201d in his brothers\u2019 \u2014 a printer\u2019s slip of one generation. His mother\u2019s gravestone, dying in 1825 aged eighty-eight, decides it for the second Jeremiah{'+nJerSlip+'}. '+
 'No trade, town office, church office or military service has been found for him, and a David Baldwin who helped build the Northville Baptist meeting-house belongs to a different man \u2014 that house went up in 1822-3, six years after this David was dead{'+note('Orcutt names a David Baldwin among those who \u201ctook a leading part in building this house of worship\u201d for the Baptist society at Northville, but gives the building date as 1822-3. '+
 'New Milford also had a Rev. David Baldwin born 5 December 1741 and a David Baldwin born 10 July 1797 who died young, so the name needs watching in that town. '+ORC)+'}.');

/* ============ ORRIN BENNETT ============ */
const nOrrin=note('Orcutt, Bennett family: \u201c19. <b>Orrin, b. Sept. 23, 1788.</b>\u201d and \u201c10. Orrin, son of Gershom and Sarah Bennett, <b>m. Martha P. Baldwin, Dec. 23, 1813. He d. May 16, 1858, aged 69 years.</b>\u201d '+
 'His children: \u201c21. Frederick Fowler, b. Oct. 11, 1815; d. Mar. 24, 1816. 22. Myron Baldwin, b. Jan. 27, 1817. 23. James Marcus, b. Sept. 12, 1818. '+
 'Harriet Abigail, b. Dec. 27, 1820. 24. Frederick Gershom, b. Oct. 6, 1822. 25. Franklin, b. Aug. 29, 1827.\u201d '+ORC);

const nPolly=note('A contradiction inside Orcutt\u2019s own volume about who Orrin\u2019s mother was. His genealogy says Gershom \u201cm. Sarah, dau. of Israel Noble. He d. Jan. 27, 1815, ae. 49. <b>She m. 2d, John Roberts, July 3, 1816</b>\u201d \u2014 so Sarah outlived Gershom and was his last wife. '+
 'But Orcutt\u2019s own transcription of the New Milford village burying place gives Gershom a different wife entirely: \u201cSacred to the memory of Mr. <b>Garshom Bennet</b>, who died Jan. 27, 1815, aged 49 years and 5 months\u201d, and next to it '+
 '\u201cSacred to the memory of Mrs. <b>Polly Bennet, wife of Mr. Garshom Bennet and daughter of Mr. Eber and Mrs. Elizabeth Bishop. She died May 3, 1809, in the 42d year of her age.</b>\u201d '+
 'Polly was therefore born about 1767 and was his wife until 1809 \u2014 which covers Orrin\u2019s birth in 1788, and Sarah Noble does not. '+
 'The stones also name a son the printed child-list leaves out: \u201cIn memory of Fowler, son of Mr. Garshom and Mrs. Polly Bennet, who died Jan. 27, 1805, aged 7 years\u201d, which shows that list is incomplete. '+ORC);

set('orrin','bio','Born at New Milford on 23 September 1788, and lived there{'+nOrrin+'}. '+
 'He married Martha Pond Baldwin on 23 December 1813 \u2014 the marriage that joins the two New Milford families in this line, since she was the eldest daughter of David Baldwin of Long Mountain{'+nOrrin+','+nDavidBa+'}. '+
 'They had six children between 1815 and 1827; the eldest, Frederick Fowler, died at five months and the next son to be called Frederick was born in 1822{'+nOrrin+'}. '+
 'He died on 16 May 1858, aged sixty-nine{'+nOrrin+'}. '+
 'No trade or office is recorded for Orrin himself \u2014 his son Frederick G. was the wagon maker who went into business with Albert B. Judd in New Milford in 1845, and the trade should not be read back onto the father{'+nOrrin+'}.');

set('gershom','bio','Of New Milford, and the son of Caleb Bennett, who had settled east of Waramaug\u2019s Meadow in Lower Merryall about 1746{'+note('Orcutt: \u201cBennett, Caleb, b. 1715; m. Abigail Fowler, June 13, 1746, and settled in N. M. about the same time, east of and near \u2018Waramaugs Meadow,\u2019 where he was residing in Aug., 1751; this was in Lower Merryall.\u201d '+
 'The child-list gives Gershom\u2019s birth as 28 August 1763, while his gravestone \u2014 dead 27 January 1815 \u201caged 49 years and 5 months\u201d \u2014 points to about August 1765. '+ORC)+'}. '+
 'He died on 27 January 1815 in his fiftieth year{'+nPolly+'}.\n\n'+
 'Who his son Orrin\u2019s mother was cannot be settled, and the two halves of the same book disagree. Orcutt\u2019s genealogy marries him to Sarah, daughter of Israel Noble \u2014 but it also says Sarah remarried in 1816, after Gershom\u2019s death, so she was his <i>last</i> wife. '+
 'Orcutt\u2019s own transcription of the village gravestones gives him an earlier wife, Polly, daughter of Eber and Elizabeth Bishop, who died in 1809 in her forty-second year, and who therefore was his wife through 1788 when Orrin was born{'+nPolly+'}. '+
 'The stones also name a son the printed child-list omits altogether. On this evidence Polly is the likelier mother, but no record says so outright, so no mother is entered for Orrin here.');

/* ============ THE MILFORD PECKS ============ */
const nPeckEns=note('\u201cEnsign Joseph Peck\u201d and \u201cLieut. Joseph Peck\u201d of Milford are all over the records of these years, and it cannot be shown which Joseph they are. '+
 'Lambert\u2019s <i>History of the Colony of New Haven</i> has a Milford committee of 1 January 1701-2 \u2014 \u201cCol. Robert Treat, Ensign George Clark, Ensign Joseph Treat, Mr. Thomas Clark, <b>Ensign Joseph Peck</b>, Serg. Jonathan Baldwin, and Serg. Timothy Baldwin, to gain or purchase land at Wiantinoque\u201d \u2014 '+
 'and the Milford patent of 22 May 1713 confirming the proprietors\u2019 title to, among others, \u201c<b>Lieut. Joseph Peck</b>\u201d. '+
 'Orcutt\u2019s New Milford has him fifth in \u201cA List of the Names of the Original Purchasers and Proprietors\u201d and in the Indian deed of 8 February 1702/3, '+
 'and selling a proprietor\u2019s right for \u00a320 in February 1714-15 as \u201cJoseph Peck of Milford\u201d. '+
 'The difficulty is that the same proprietors\u2019 list also carries a \u201c<b>Joseph Peck, Jr.</b>\u201d, so there were two grown Joseph Pecks in Milford at once. '+
 '<a href="https://archive.org/details/historyofcolonyo00lamb">archive.org</a>');

set('josephP2','bio','Of Milford, born there in 1653 \u2014 for which the only authority found is Savage, who has his father \u201cat Milford, there m. Alice, wid. of John Burwell, had Eliz. bapt. 1651; <b>Joseph, 1653</b>; and John, b. 4 Mar. 1655\u2026 '+
 'He was liv. 1687 at M. as was also s. Joseph\u201d{'+note('Savage, <i>A Genealogical Dictionary of the First Settlers of New England</i>, vol. III, under Peck. He hedges the generation above as well: \u201cJOSEPH, New Haven, <b>perhaps</b> br. of Henry\u201d. '+
 'No source reachable here gives this Joseph a death in 1731. <a href="https://archive.org/details/genealogicaldic03savarich">archive.org</a>')+'}. '+
 'His death, which this tree gives as 1731, is not sourced from anything found.\n\n'+
 'Milford\u2019s records of these years are full of an Ensign, later Lieutenant, Joseph Peck \u2014 on the committee of January 1701-2 sent \u201cto gain or purchase land at Wiantinoque\u201d, among the grantees of the Indian deed of February 1702/3, '+
 'fifth in the list of original proprietors of New Milford, one of four Milford men sued for trespass and beaten in court over the laying out of that town\u2019s plat, and selling a proprietor\u2019s right for twenty pounds in 1714-15. '+
 'It is tempting to make all of that his, and a promotion from Ensign in 1702 to Lieutenant in 1713 does suit a man of fifty rather than one of eighty. '+
 'But the same proprietors\u2019 list prints a \u201cJoseph Peck, Jr.\u201d as well, so two adult Joseph Pecks were living in Milford at the same time, and nothing found says which of them held the rank{'+nPeckEns+'}. '+
 'It is left unattached here rather than given to the wrong man.');

const nJerPeck=note('Three men of this name are regularly run together, and none of them is the Jeremiah Peck of Milford born in 1688. '+
 '(1) The minister. Savage: \u201cJEREMIAH, Saybrook, s. of William, b. in London, prob. in 1623\u2026 m. 12 Nov. 1656, Joanna, d. of Robert Kitchell\u2026 to Greenwich, where he was min. to 1689, and then went to Waterbury as the first min. and there <b>d. 7 June 1699, aged 76</b>.\u201d '+
 'Lambert flatly contradicts Savage on where he came from, calling him \u201cMr. Jeremiah Peck, <b>a native of Milford</b>\u201d \u2014 which is exactly the sentence that pulls a Milford Jeremiah onto the wrong man. '+
 '(2) His son, Savage again: \u201cJEREMIAH, Waterbury, s. of the preced. m. 14 June 1704, Rachel, youngest d. of Obadiah Richards, was constable 1713, rep. 1720, deac. at new ch. in W. 1739, and <b>d. 1751</b>.\u201d '+
 '(3) A \u201cJeremiah Peck, Jr.\u201d who qualified before the county court at Milford in January 1742 under the Act of Toleration, with the dissenting minority who had declared their \u201csober dissent\u201d on 30 November 1741 \u2014 more likely a son of ours than ours. '+
 '<a href="https://archive.org/details/historyofcolonyo00lamb">archive.org</a>');

set('jeremP','bio','Of Milford. Nothing has been found for him \u2014 no birth, marriage, death, land, trade or office \u2014 and his dates here rest on the descent alone.\n\n'+
 'The reason to say that plainly is that three other men of the name stand ready to be mistaken for him, and the printed books already mistake them for each other{'+nJerPeck+'}. '+
 'He is <b>not</b> the Rev. Jeremiah Peck, first minister of Waterbury, who died on 7 June 1699 aged seventy-six \u2014 Savage has him born in London, a son of William Peck of New Haven, while Lambert calls him \u201ca native of Milford\u201d, '+
 'and it is Lambert\u2019s sentence that keeps dragging a Milford Jeremiah onto the minister. '+
 'He is also not that minister\u2019s son, Deacon Jeremiah Peck of Waterbury, constable in 1713 and dead in 1751. '+
 'The one source that would most likely settle him, Susan Woodruff Abbott\u2019s <i>Families of Early Milford</i>, cannot be opened from here.');

NEXT.push(['Which Joseph Peck was the Ensign of Milford?','The Milford and New Milford records of 1701\u20131715 are full of an Ensign, later Lieutenant, Joseph Peck, but the proprietors\u2019 list carries a \u201cJoseph Peck, Jr.\u201d too, so there were two grown men of the name at once. '+
 'The proprietors\u2019 rate list is printed in parallel columns and the scan serialises the columns, so the numbers beside the names cannot be trusted without the page image. Milford land and probate records would separate the two.','']);
NEXT.push(['Jeremiah Peck of Milford, 1688\u20131768','Nothing found: no birth, marriage, death, land or office, and three other Jeremiah Pecks stand in the way. '+
 'Susan Woodruff Abbott\u2019s <i>Families of Early Milford, Connecticut</i> is the source most likely to settle both him and the Ensign, and both of its volumes are lending-restricted on archive.org.','']);
NEXT.push(['Benjamin Hoyt of Norwalk \u2014 does he exist?','Now that James Hoyt is correctly attached to Joseph, the Benjamin this tree had used is gone. Worth recording that no Benjamin Hoyt of Norwalk of that generation could be found at all: '+
 'Hall\u2019s <i>Ancient Historical Records of Norwalk</i> has Hayt fifty times and Hoyt forty-three and not one Benjamin; Selleck\u2019s Norwalk and its genealogical supplement have only the Stamford Benjamin and nineteenth-century ones. '+
 'The Benjamin Hoyts of that date are of Stamford and of Danbury.','']);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(has('TbenjHo')||has('TmaryHoy'))bad.push('GUARD: wrong Hoyt parents still present');
if((PEOPLE.TjamesHo.par||[])[0]!=='josephHo')bad.push('GUARD: James Hoyt not rewired to Joseph');
['TjamesHo','davidBa','orrin','gershom','jeremP','josephP2'].forEach(k=>{
 if(String(PEOPLE[k].bio||'').replace(/\{[^}]+\}/g,'').trim().length<200)bad.push('GUARD: '+k+' still a one-liner')});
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
