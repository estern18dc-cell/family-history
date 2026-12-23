const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
const N=(k,v)=>{NOTES[k]=v};
N('441','C. C. Baldwin, The Baldwin Genealogy from 1500 to 1881 (1881), which prints the Cholesbury will in full and quotes the record-searcher Joseph Lemuel Chester. https://archive.org/details/baldwingenealogy00bald');
N('442','James Savage, A Genealogical Dictionary of the First Settlers of New England, vol. 1 (1860), s.v. BALDWIN, BEARD, BURWELL and CAMP. https://archive.org/details/genealogicaldic01savarich');
N('443','Edward R. Lambert, History of the Colony of New Haven (1838), pp. 89, 93 and 95, from the Milford town record; the same passage is reprinted in the Federal Writers’ History of Milford, Connecticut 1639–1939, pp. 7 and 28. https://archive.org/details/histcolnewhaven00lambrich');
N('444','Donald Lines Jacobus, History and Genealogy of the Families of Old Fairfield (1930), pp. 65, 71, 147–148, 153–154, 347 and 662–665. https://archive.org/details/isbn_0806312971_1');
N('445','John M. Taylor, The Witchcraft Delusion in Colonial Connecticut (1908), pp. 38 and 145, printing the indictment from the Record of the Particular Court, 2:17. https://archive.org/details/per_witchcraft-in-europe-and-america_taylor-john-metcal_1908');
N('446','Susan Woodruff Abbott, Families of Early Milford, Connecticut (1979), as quoted with source tags in the Pane-Joyce Genealogy. The book itself could not be read; every statement from it here is at one remove. https://mathcs.clarku.edu/~djoyce/gen');
if(!PL.cholesbury)PL.cholesbury=['Cholesbury, Buckinghamshire',51.733,-0.656];
if(!PL.nazeing)PL.nazeing=['Nazeing, Essex',51.730,0.033];
const add=(id,o)=>{if(PEOPLE[id])throw new Error('exists '+id);PEOPLE[id]=Object.assign({par:[],sp:[]},o)};
const LB=PEOPLE.nathBa.line, LC=PEOPLE.nichCamp.line, LG=PEOPLE.georgeCl.line;

// --- Baldwin: a new English generation, on the strength of a will
add('TrichBaldwin',{n:'Richard Baldwin',dates:'d. 1633',line:LB,sp:['TisabellBa'],lk:1,
 bio:'Weaver, of Cholesbury in Buckinghamshire. He made his will on 23 December 1630 and it was proved in the Archdeaconry of Bucks on 16 May 1633, leaving a third of his goods to his wife Isabell, ten pounds to his son Nathaniel, a meadow called Hunt’s Wicke to his son Joseph, portions to his daughters Mary Pratt, Hanna, Christian and Sara, and the residue to Timothy his eldest, whom he made executor. The reason he is here is what happened next: the record-searcher Joseph Lemuel Chester — the man who demolished the forged Somerby pedigrees — could find no trace of Timothy, Nathaniel or Joseph in England after the 1633 probate, and all three appear at Milford in Connecticut in 1639 with the other Baldwins from Aston Clinton. A Milford deed of 1650 then proves Nathaniel and Timothy were brothers. Three sons vanish from one Buckinghamshire parish and three brothers of the same names surface in one Connecticut town six years later. That is strong circumstantial proof and not a direct link, so it is marked likely. The obvious test has never been made: C. C. Baldwin looked at the Cholesbury register in 1870 but admitted he did it “somewhat hastily,” and the register runs from 1583.',
 bc:['441']});
add('TisabellBa',{n:'Isabell Baldwin',line:LB,sp:['TrichBaldwin'],lk:1,
 bio:'Wife of Richard Baldwin of Cholesbury, named in his will of 1630 as the recipient of a third of his goods. Her given name is from the will and is certain as far as it goes; the surname Harding, and a Cholesbury marriage of 31 May 1598, circulate online with no record cited for either and are not accepted here.',
 bc:['441']});
PEOPLE.nathBa.par=['TrichBaldwin','TisabellBa'];
PEOPLE.nathBa.dates='d. 1658';
PEOPLE.nathBa.bio='At Milford from 1639, and by 1654 at Fairfield, where he died in 1658 — his inventory was taken on 19 October that year. The 1650 death that circulates is wrong. His children by his first wife Abigail were John, Daniel in 1644, Nathaniel in 1645 and Abigail in 1648; Abigail died on 22 March 1648, and he married second Joanna Westcott, by whom he had Sarah, Deborah and Samuel. A deed of 1650 conveying land to “his brother Timothy” is what ties him to the Cholesbury family.';
PEOPLE.nathBa.bc=[...new Set([...(PEOPLE.nathBa.bc||[]),'441','442'])];

// --- Camp: there were two Nicholases, and ours is the younger
add('TnichCampSr',{n:'Nicholas Camp the elder',dates:'1605/6–1655/6',line:LC,sp:['TsarahCampSr'],
 bio:'Of Nazeing in Essex, baptised there 10 January 1605/6, a free planter at Milford from 1639, and dead there before February 1655/6. He is the reason this family needed untangling: Savage ran him together with his son, so that one Nicholas Camp appears to have been a planter in 1639 and still alive in 1706. Two men, not one.',
 bc:['443','446']});
add('TsarahCampSr',{n:'Sarah Camp',dates:'d. 1645',line:LC,sp:['TnichCampSr'],
 bio:'First wife of Nicholas Camp the elder, and the first adult to die at Milford — which is why the town recorded her death in unusual detail. She “had twins on the 2d of September, 1645, and was doing well till the night of the 4th, when she was taken very ill with cold. She died on the 6th (being the last day of the week), in the morning, and was buried the evening after, in the garden of Mr. Peter Prudden, pastour.” Her death in 1645 is also the proof that her husband cannot be the Nicholas Camp who died in 1706.',
 bc:['443']});
PEOPLE.nichCamp.n='Nicholas Camp Jr.';
PEOPLE.nichCamp.dates='1627–1706';
PEOPLE.nichCamp.par=['TnichCampSr','TsarahCampSr'];
PEOPLE.nichCamp.lk=1;
PEOPLE.nichCamp.bio='Not the Nicholas Camp who was a free planter at Milford in 1639 — that was his father. This is the son, who died at Milford on 10 June 1706, and the distinction matters because Savage merged the two and most trees have followed him. The children born between 1653 and 1667, our Mary among them, belong to this Nicholas and his wife Sarah Beard, not to the Catharine Thompson whom Savage attached to them. He married second, about 1690, Mehitable Gunn, widow of Benjamin Fenn. A baptism at Nazeing in Essex on 7 April 1627 is reported for him, but only at second hand through a compiler quoting Abbott, and the English generation claimed above him — John Camp and Mary Goore of Nazeing and Roydon — rests on nothing I have been able to check. The baptism should be confirmed from the Nazeing register before it is relied on.';
PEOPLE.nichCamp.bc=[...new Set([...(PEOPLE.nichCamp.bc||[]),'442','443','446'])];
PEOPLE.abigailCa.par=['TnichCampSr','TsarahCampSr'];
PEOPLE.abigailCa.lk=1;
PEOPLE.abigailCa.bio='Wife of Nathaniel Baldwin, admitted to the church at Milford on 9 June 1644 and dead on 22 March 1648 — both town records. Her surname is less secure than it looks. Savage does not give it to her at all, writing only that Nathaniel’s children were “all by w. Abigail”; C. C. Baldwin calls her Abigail Camp without saying why; and Abbott, the authority on Milford families, places her among Nicholas Camp the elder’s children but writes that she “may have been the daughter of Nicholas Camp.” That hedge is the authority’s own, so it is kept here.';
PEOPLE.abigailCa.bc=[...new Set([...(PEOPLE.abigailCa.bc||[]),'441','442','446'])];

// --- Beard
add('TmarthaBeard',{n:'Martha Beard',line:PEOPLE.sarahBe.line,sp:['TmrBeard'],
 bio:'Widow, of Milford from 1642, who crossed the Atlantic with six children after her husband died on the voyage. The town record has her settling “with three sons (John, Jeremy, and James) and three daughters,” and she holds home lot 54 in the Milford list of 1646 as “Wid. Martha Beard.”',
 bc:['442','443']});
add('TmrBeard',{n:'Mr Beard',dates:'d. at sea',line:PEOPLE.sarahBe.line,sp:['TmarthaBeard'],
 bio:'Sarah’s father, who died on the passage to America and whose given name is nowhere recorded. Savage has the story as the family told it: his widow Martha “came with her mo. Martha, tw. brs. and three sis. his f. dying on the voyage, as the fam. tradit. tells.” He is in this tree as a gap with a cause rather than a name.',
 bc:['442','443']});
PEOPLE.sarahBe.par=['TmrBeard','TmarthaBeard'];
PEOPLE.sarahBe.dates='d. 1689';
PEOPLE.sarahBe.bio='Daughter of the widow Martha Beard of Milford, whose husband died crossing the Atlantic. The link is a probate record rather than a pedigree: when her brother Jeremiah Beard died childless in 1681 his estate was divided among his brother John, John Streame as husband of Martha, and Nicholas Camp as husband of Sarah — naming her, by her marriage, as a Beard sister. She died in August 1689. One thing is unresolved: Abbott makes her a widow of Nathaniel Briscoe before she married Camp, while another source gives Briscoe a Mary Beard instead. That affects who she was, not whose daughter she was.';
PEOPLE.sarahBe.bc=[...new Set([...(PEOPLE.sarahBe.bc||[]),'442','443','446'])];

// --- Alice: Burwell is a married name
PEOPLE.aliceP.n='Alice';
PEOPLE.aliceP.aka='Alice Burwell';
PEOPLE.aliceP.bio='Her surname here was wrong, and the correction is firm. Burwell was a married name, not a maiden one: she was the widow of John Burwell of Milford, who came from Hertfordshire and died on 17 August 1649. Savage has it twice over — under Burwell, that John “left wid. Alice, wh. m. next yr. Joseph Peck from New Haven, a single man, and she d. 19 Dec. 1666,” and under Peck, that Joseph “m. Alice, wid. of John Burwell.” Her death on 19 December 1666 matches this tree exactly, so she is certainly the right woman under the wrong name. Abbott gives her maiden surname as Heath, but the evidence for it could not be seen, so Heath stands as unverified and Burwell is simply struck.';
PEOPLE.aliceP.bc=[...new Set([...(PEOPLE.aliceP.bc||[]),'442','446'])];
PEOPLE.josephP1.bio='Of New Haven from 1643, made a freeman in 1649 and at Milford the next year, where he married Alice, the widow of John Burwell. He died on 26 February 1700/1. His own parents are not known. Savage offers only that he was “perhaps br. of Henry” — Henry Peck of New Haven, whose own origin is equally unknown — and flags it as a guess, which is where the matter still stands.';
PEOPLE.josephP1.bc=[...new Set([...(PEOPLE.josephP1.bc||[]),'442'])];

// --- Clark: three generations down from the settlers, and solved
add('TensGeorgeCl',{n:'Ens. George Clark',dates:'1648–1734',line:LG,sp:['TdeborahGold'],
 bio:'Baptised at Milford on 30 April 1648, ensign of the Milford trainband from May 1693, and dead there on 19 July 1734 in his eighty-seventh year by his gravestone. He was the son of Dea. George Clark — which settles a question that had stood a long while, because Savage wrote that the deacon died “leav. no ch.” and was demonstrably wrong.',
 bc:['444']});
add('TdeborahGold',{n:'Deborah Gold',dates:'d. 1697',line:LG,sp:['TensGeorgeCl'],
 bio:'Daughter of Nathan Gold, admitted to the church at Milford in September 1686 and dead on 2 June 1697.',bc:['444']});
add('TdeaGeorgeCl',{n:'Dea. George Clark',line:LG,
 bio:'Deacon at Milford, often its representative, and son of George Clark the husbandman. There were two George Clarks among the Milford settlers and the town’s 1646 list carries both, as “George Clark, Junr.” at lot 43 and “George Clark, Senr.” at 65; Savage distinguishes the husbandman, who died in August 1690, from a contemporary “call. carpenter for distinct., and this is all I kn. of him.” Our line runs through the deacon rather than the farmer. Neither settler’s own parentage is established, and the Hertfordshire birthplaces attached to them online — Great Munden, Watton-at-Stone — appear only in user-built trees with no record cited.',
 bc:['442','444']});
PEOPLE.TensGeorgeCl.par=['TdeaGeorgeCl'];
PEOPLE.georgeCl.dates='1682–1762';
PEOPLE.georgeCl.par=['TensGeorgeCl','TdeborahGold'];
PEOPLE.georgeCl.bio='Lieutenant, born 3 April 1682, baptised 26 September 1686, and dead at Woodbridge on 21 August 1762 aged 82 by his gravestone. He is three generations below the Milford settlers, not one — which is the point of the correction here. The two immigrant George Clarks, the husbandman and the carpenter, had been candidates for his father; he is in fact the son of Ens. George Clark and Deborah Gold, and the line runs through the deacon rather than the farmer.';
PEOPLE.georgeCl.bc=[...new Set([...(PEOPLE.georgeCl.bc||[]),'444'])];
add('TsamColeyJr',{n:'Samuel Coley Jr.',line:LG,
 bio:'Of Milford. Mary was his only known child.',bc:['444']});
add('TsamColey',{n:'Samuel Coley',dates:'d. 1684',line:LG,sp:['TannPrudden'],
 bio:'Admitted to the church at Milford on 25 October 1640; his will is dated 22 March 1677/8 and he died in 1684.',bc:['444']});
add('TannPrudden',{n:'Ann Prudden',line:LG,sp:['TsamColey'],
 bio:'Daughter of James Prudden of Milford.',bc:['444']});
PEOPLE.TsamColeyJr.par=['TsamColey','TannPrudden'];
PEOPLE.maryCo.dates='b. 1684/5';
PEOPLE.maryCo.par=['TsamColeyJr'];
PEOPLE.maryCo.bio='Born 14 January 1684/5, the only known child of Samuel Coley Jr. of Milford — pinned from both sides, since Jacobus gives her in her husband’s family and again in her father’s, where she is his sole issue.';
PEOPLE.maryCo.bc=[...new Set([...(PEOPLE.maryCo.bc||[]),'444'])];

// --- Sarah Baldwin, probably Sarah Camp
PEOPLE.sarahBa.aka='probably Sarah Camp';
PEOPLE.sarahBa.lk=1;
PEOPLE.sarahBa.bio='Almost certainly not a Baldwin by birth but by marriage, which would make her surname here a daughter-in-law’s name mistaken for a maiden one. The Milford records have a Sarah Camp born 14 September 1662, twin with John and baptised the same day, who died on 18 December 1710 and married about 1689 Sergt. Daniel Baldwin — and that death date is exactly the one this tree already carried. If she is the same woman, her parents are Nicholas Camp Jr. and Sarah Beard, which is why both of them are also in this tree and why the two families keep meeting. One caution before it is treated as settled: there was a separate Sarah Baldwin, daughter of Nathaniel by his second wife Joanna Westcott, with no recorded death, and the line of descent should be checked against both.';
PEOPLE.sarahBa.bc=[...new Set([...(PEOPLE.sarahBa.bc||[]),'442','444','446'])];

// --- Carrington
PEOPLE.johnC.dates='d. 1651';
PEOPLE.johnC.bio='Carpenter, of Wethersfield from 1644, hanged with his wife Joan for witchcraft — the second and third such executions in New England. They were tried at a particular court at Hartford on 20 February 1650/1, before Governor Edward Hopkins and John Haynes, and the jury brought in a verdict of guilty. The indictment survives in the Record of the Particular Court and is worth having in its own words: “John Carrington thou art indited by the name of John Carrington of Wethersfield—carpenter—, that not hauing the feare of God before thine eyes thou hast interteined ffamilliarity with Sattan the great enemye of God and mankinde and by his helpe hast done workes aboue the course of nature for wch both according to the lawe of God and the established lawe of this Commonwealth thou deseruest to dye.” Nothing whatever is known of his own parents; Savage’s entire entry reads “JOHN, Wethersfield 1644, had w. Joan.”';
PEOPLE.johnC.bc=[...new Set([...(PEOPLE.johnC.bc||[]),'442','445'])];

// --- Wheeler: keep the elder, and say why
PEOPLE.TwheelerElder.bio=String(PEOPLE.TwheelerElder.bio||'')+' This generation has been challenged, and the challenge is worth recording because it is instructive rather than right. The argument runs that he is invented — that the Cranfield register begins only in 1600, so no man born in 1563 can be baptised in it, and that a father was back-formed to supply parents for an “Ann Wheeler” who was in fact a Wheeler only by marriage. The second half of that is a real error and this tree does not make it: Ann is here as Thomas’s wife, not his daughter. The first half misses the evidence. He is not here on a baptism but on his own will of December 1627 with its codicil of 1633, which names the sons who went to Massachusetts, and on Jacobus’s 1937 treatment of the family from that will. Old Fairfield, which shows our Thomas with no father, was published in 1930 — seven years earlier. A book that predates the evidence is not a refutation of it.';
PEOPLE.annW.n='Anne Halsey';
PEOPLE.annW.aka='Ann Wheeler';
PEOPLE.annW.bio=String(PEOPLE.annW.bio||'')+' Her marriage to Thomas is given as at Cranfield on 5 May 1613, along with the baptisms of six children there — Mary 1615, Anna 1617 (the Hannah of the Fairfield records, who married James Bennett), William 1618, Thomas 1620, John 1624 and Sarah 1628. All of it comes through the 1914 Wheeler book, which Jacobus said plainly he “cannot follow implicitly.” An image of the Cranfield register would settle both the marriage and her surname at once.';
PEOPLE.annW.bc=[...new Set([...(PEOPLE.annW.bc||[]),'444'])];
PEOPLE.jamesB1.bio=String(PEOPLE.jamesB1.bio||'')+' His own origin is unknown and, unusually for a man of his date, nobody has invented one for him: neither Savage nor Jacobus offers a parent, and no fabricated pedigree is in circulation either. What is documented is his wife’s family. Thomas Wheeler’s will of 1654 names “son-in-law James Bennett” along with Mary, James, Thomas and John Bennett as the children of his daughter Hannah, and Ann Wheeler’s will of 1659 names granddaughters Sarah and Hannah Bennett. He was a freeman at Concord in 1639, where his two eldest were recorded, and moved to Fairfield in 1644.';
PEOPLE.jamesB1.bc=[...new Set([...(PEOPLE.jamesB1.bc||[]),'444'])];
PEOPLE.thomasHine.dates='d. 1697/8';
PEOPLE.thomasHine.bio='At Milford from 1646, where Savage’s entire notice of him reads “HINE, THOMAS, Milford 1646. There the name contin.” His will is dated 9 May 1694 and his inventory was taken on 15 March 1697/8, so he died between those dates rather than “about 1694.” The will names sons Thomas, Stephen, William and Samuel the executor, daughters Elizabeth Simkins and Allise Canfield, and — the one useful thing in it for going further — “my sister Mary Lane.” She is the only blood relative of his own generation anywhere on record. Two parentages circulate, William and Abigail Ward Hine of Nazeing in Essex, and a Thomas Hine of Carlton in Bedfordshire, and neither has a record cited for it. The live lead is Mary Lane: a search of Milford and New Haven probate under that name is the thing most likely to open this family.';
PEOPLE.thomasHine.bc=[...new Set([...(PEOPLE.thomasHine.bc||[]),'442','446'])];
PEOPLE.abigailF.bio='Married Caleb Bennett on 13 June 1746 and settled with him at New Milford — not Milford — east of Warramaug’s Meadow in Lower Merryall, where he was living in August 1751. The town is the useful correction here. Her parents are not found: Orcutt’s history of New Milford has no Fowler genealogy, and the only early Fowler trace there is a proprietary “Right of William Fowler” sold off in 1721, which suggests the Fowlers were Milford men who never settled in the newer town. One tempting connection, not yet evidence: a Nathan Clark married in 1710 an Elizabeth Fowler, daughter of William Fowler and Anna Beard — so if Abigail descends from that William, the Beards of Milford appear in this tree twice over.';
PEOPLE.abigailF.bc=[...new Set([...(PEOPLE.abigailF.bc||[]),'444'])];
PEOPLE.abigailBu.bio='Her parents are not established. A crowd-sourced tree gives her as born 9 April 1768 at New Milford in Litchfield County, daughter of Jireh Bull and Sibella Peck, and dead at Milford on 1 December 1815 — and the shape of it fits this family almost too well, with a New Milford birth, a Peck mother and a Baldwin husband. But no record stands behind any of it, and Orcutt’s history of New Milford, which does carry Bulls, has no Jireh Bull at all. It is a hypothesis and is marked as one. Two documents would settle it: the New Milford birth record of 9 April 1768, and the Milford death or probate of December 1815.';
PEOPLE.almiraM.bio='Not found, and honestly not findable as posed. The printed Marsh genealogy of the descendants of John Marsh of Hartford was searched in full: of fifty-eight women called Almira or Elmira, not one was born about 1794 and died in 1832. There are at least three unrelated immigrant Marsh families — John of Hartford, John of Salem, George of Hingham — and with no town, no parish and nothing but a husband to go on, she cannot be placed. If she belongs to the same New Milford and Litchfield cluster as Abigail Bull, the Litchfield Marshes are where to start.';
PEOPLE.walterJoy.bio='Of Milford by 1650, and his wife was treated by John Winthrop in 1657. Jacobus could not connect him to the Hingham Joys or to Peter Joy of Salem, and reconstructed his family from the 1675 probate of Isaac Joy and the 1690 will of Joseph Joy, concluding that his wife was Deborah — who was 27 and in Essex County with him in 1652, and who married second Thomas French of Guilford. His children were Jacob, Joseph, Abraham, Isaac and the daughter who married Lt. James Bennett about 1667. A marriage of 1708 has been attached to him in some trees and cannot be his: the only other Walter Joy on record is his grandson, born at Killingworth in 1677, who was dead by February 1691/2 at about fourteen.';
PEOPLE.walterJoy.bc=[...new Set([...(PEOPLE.walterJoy.bc||[]),'444'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1633.37,'16 May 1633','Richard Baldwin’s will is proved','At the Archdeaconry of Bucks. After it, his sons Timothy, Nathaniel and Joseph vanish from England; three brothers of those names appear at Milford six years later.',['TrichBaldwin'],'cholesbury',['441']);
E(1645.68,'6 Sep 1645','The first adult death at Milford','Sarah, wife of Nicholas Camp, “had twins on the 2d of September, 1645, and was doing well till the night of the 4th, when she was taken very ill with cold. She died on the 6th… and was buried the evening after, in the garden of Mr. Peter Prudden, pastour.”',['TsarahCampSr'],null,['443']);
E(1651.14,'20 Feb 1650/1','John and Joan Carrington are hanged','Tried at a particular court at Hartford before Governor Hopkins and John Haynes, convicted, and executed — the second and third witchcraft executions in New England.',['johnC'],null,['445']);
E(1681,'1681','Jeremiah Beard dies childless','His estate is divided among his brother John, John Streame as husband of Martha, and Nicholas Camp as husband of Sarah — the record that makes Sarah a Beard.',['sarahBe','nichCamp'],null,['446']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['nathBa','TrichBaldwin','likely','Nathaniel Baldwin’s English parents','Richard Baldwin of Cholesbury in Buckinghamshire, weaver, whose will of 23 December 1630 was proved 16 May 1633 and names sons Timothy the eldest, Nathaniel and Joseph. Joseph Lemuel Chester — the searcher who exposed the Somerby forgeries — could find no trace of any of the three in England after that probate, and three brothers of those names appear at Milford in 1639 with the other Baldwins from Aston Clinton; a Milford deed of 1650 then proves Nathaniel and Timothy were brothers. Circumstantial but tight. The untested check is the Cholesbury register, which runs from 1583 and which C. C. Baldwin admitted he searched only “somewhat hastily.”',['441','442']]);
PROOF.push(['georgeCl','TensGeorgeCl','ok','Lt. George Clark’s parents','Ens. George Clark and Deborah Gold, daughter of Nathan Gold. Jacobus gives the son in the father’s family with his birth of 3 April 1682 and his death at Woodbridge in 1762, and pins Mary Coley from her own father’s side as his only known child. The correction this makes is one of altitude: he had been placed among the Milford settlers, and he belongs three generations below them. It also disproves Savage, who wrote that Dea. George Clark died “leav. no ch.”',['444']]);
PROOF.push(['nichCamp','TnichCampSr','likely','Nicholas Camp Jr.’s parents','Nicholas Camp the elder and his first wife Sarah. That there were two men of the name is certain: the elder’s wife Sarah died at Milford on 6 September 1645, the first adult death there, while this Nicholas died in 1706 — Savage merged them, and most trees have followed. The children of 1653 to 1667, Mary among them, belong to the younger man and to Sarah Beard. Marked likely rather than confirmed because the Nazeing baptism of 7 April 1627 is known only through a compiler quoting Abbott, and the English generation above him could not be checked at all.',['442','443','446']]);
PROOF.push(['sarahBe','TmarthaBeard','likely','Sarah Beard’s family','Daughter of the widow Martha Beard of Milford, whose husband died on the Atlantic passage and whose given name is nowhere recorded. The link is probate rather than pedigree: Jeremiah Beard died childless in 1681 and his estate was divided among his brother John, John Streame as husband of Martha, and Nicholas Camp as husband of Sarah. The record itself could not be read, only a reliable report of it, which is why this is likely and not confirmed.',['442','443','446']]);
PROOF.push(['aliceP','aliceP','no','Alice’s surname Burwell','Struck. Burwell was her married name, not her maiden one: she was the widow of John Burwell of Milford, who came from Hertfordshire and died 17 August 1649. Savage says so under both families — that John “left wid. Alice, wh. m. next yr. Joseph Peck from New Haven, a single man, and she d. 19 Dec. 1666,” and that Joseph “m. Alice, wid. of John Burwell.” The death date of 19 December 1666 matches exactly, so this is the right woman under the wrong name. Abbott gives her maiden surname as Heath; the evidence for that could not be seen, so Heath is noted and not adopted.',['442','446']]);
PROOF.push(['sarahBa','sarahBa','likely','Sarah Baldwin is probably Sarah Camp','Her surname here looks like a married name taken for a maiden one. A Sarah Camp was born at Milford on 14 September 1662, twin with John, and died 18 December 1710 having married Sergt. Daniel Baldwin about 1689 — and that death date is precisely the one already in this tree. If she is the same woman her parents are Nicholas Camp Jr. and Sarah Beard, which explains why both already appear here. Against it: there was another Sarah Baldwin, daughter of Nathaniel by Joanna Westcott, with no recorded death, so the descent should be traced before this is treated as settled.',['442','444','446']]);
PROOF.push(['TwheelerElder','TwheelerElder','likely','Whether Thomas Wheeler the elder existed','Challenged, and the challenge does not hold — but it is recorded because half of it is a real warning. The objection is that the Cranfield register begins only in 1600, so a man born in 1563 cannot be baptised in it, and that a father was invented to supply parents for an “Ann Wheeler” who was a Wheeler only by marriage. That second half describes a genuine and common error, and this tree does not make it: Ann is here as Thomas’s wife. The first half misses what he rests on, which is not a baptism but his own will of December 1627 with a codicil of 1633, naming the sons who went to Massachusetts, and Jacobus’s 1937 reconstruction from it. Old Fairfield shows our Thomas fatherless because it was published in 1930, seven years before that work. A book cannot refute evidence it was printed too early to see.',['444']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
const anc=new Set();(function w(i){if(anc.has(i))return;anc.add(i);(PEOPLE[i].par||[]).forEach(w)})('emmett');
console.log('people',Object.keys(PEOPLE).length,'ancestors',anc.size,'events',EV.length,'notes',Object.keys(NOTES).length,'BAD',bad.length);
bad.slice(0,12).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
