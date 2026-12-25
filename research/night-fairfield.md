# Fairfield County dead ends — findings
Working dir: /tmp/claude-0/s/325153247784/scratchpad/night/fairfield/

## PRIMARY SOURCE OBTAINED
Donald Lines Jacobus, *History and Genealogy of the Families of Old Fairfield* — full text of all
three volumes (continuous pagination to p. 701 + index), archive.org id **isbn_0806312971_1**
(1930 text, Genealogical Publishing reprint scan). Downloaded to
`/tmp/claude-0/s/325153247784/scratchpad/night/fairfield/isbn_0806312971_1.txt` (1.57 MB).
Found by metadata search `title:("Old Fairfield")`. Text served normally at
`https://archive.org/download/isbn_0806312971_1/isbn_0806312971_1_djvu.txt`.

Other texts downloaded to the same directory:
- `historyofstamfor00hunt.txt` — Huntington, *History of Stamford* (1868)
- `historyofmilford00fede.txt` — *History of Milford, Connecticut 1639-1939* (1939)
- `histcolnewhaven00lambrich.txt` — Lambert, *History of the Colony of New Haven* (1838), incl. Milford
- `historyandgenea00meadgoog.txt` — Spencer P. Mead, *History and Genealogy of the Mead Family* (1901)
- `historygenealogy00mead.txt`, `genealogyofbranc1917weav.txt` — other Mead compilations

Local: Savage vols 1-4 at `/tmp/claude-0/s/325153247784/scratchpad/gen2/savage0[1-4].txt`.

Search tool used: `/tmp/claude-0/s/325153247784/scratchpad/night/fairfield/tools/s.py`
(whitespace-normalises the whole file to one line, then regex with context).

---

### 1. THOMAS DIMON of Fairfield — ANSWERED (as a sourced dead end above him)
Claim: Jacobus gives Thomas Dimon as the head of the family, a mariner and ship-owner at Fairfield,
inv. 19 Oct. 1658, with sons Moses, John and Thomas; he gives NO parents and NO English origin for him.
Quote: "Dimon, Thomas. He settled early in Fairfield; was a mariner and ship-owner. Inv. 19 Oct. 1658, included a bark of twelve tons. Sons Moses and John over 14. Son Thomas apprenticed by Court to William Ward for five years [hence was prob. 16 in 1658]; John was apprenticed to Maj. Nathan Gold until 21 yrs. old. Children: +Moses, b. [say 1638]. +John, b. [say 1640]. +Thomas, b. abt. 1642."
Source: isbn_0806312971_1.txt (Jacobus, p. 184), found by grepping `DIMON`
Confidence: CONFIRMED (that Thomas is the father of Moses; and that Jacobus offers nothing above Thomas)

Corroboration, Savage: "THOMAS, Fairfield, lost a vessel and cargo by fire in 1656, and d. 1658, had Thomas, Moses, bef. ment. and John."
and "MOSES, Fairfield 1670, s. of Thomas, had large est. w. Abigail, s. Moses, and ds. Abigail, Esther, and Grace. His will was dat. 21 Mar. 1684, and the inv. is a few wks. later."
Source: /tmp/claude-0/s/325153247784/scratchpad/gen2/savage02.txt, found by grepping `DIMON|DIMAN|DYMOND`
Confidence: CONFIRMED. **No parent for Thomas Dimon is given by either authority.** Write "parentage unknown".

---

### 2. MOSES DIMON of Fairfield — ANSWERED, WITH A CORRECTION TO THE TREE
**The tree has conflated two men.** Jacobus makes Jane Pinkney and Abigail Ward the wives of
*different generations*: Abigail Ward married Moses Dimon the elder (d. 1684); Jane Pinkney married
his son Moses, b. 7 Oct. 1672.

Claim (Moses Sr., the man who died 1684): married Abigail Ward dau. of Andrew — one wife only.
Quote: "Dimon, Moses, s. of Thomas. He purchased land from John Purdy, 19 Dec. 1670; and witnessed deed from John Burr to Jehu Burr, 1672/3. He m. [2 May 1670 by Ward Gen.] Abigail Ward, dau. of Andrew. She m. (2) (by marriage contract, 2 June 1685), Edward Howard. … Will 21 Mar. 1683 [1683/4]; wife Abigail; son Moses; daus. Ab[igail] …"
Source: isbn_0806312971_1.txt (Jacobus, pp. 184-185), grep `Dimon, Moses`
Confidence: CONFIRMED

Claim (Moses Jr., b. 1672, d. 1748): married (1) Jane Pinkney dau. of Philip, (2) Jane (Dirck)
widow of Moses Gilbert, (3) Jane widow of John Hill and then of (apparently) Gideon Allen.
Quote: "Dimon, Moses, s. of Moses. Lt., east company, Fairfield, May 1709; Deputy (Fairfield), Oct. 1722; Justice, 1723-36. Born at Fairfield, 7 Oct. 1672. Capt. Moses d. 7 Aug. 1748 … Married (1) Jane Pinkney, dau. of Philip. He m. (2) Jane (Dirck), widow of Moses Gilbert. He m. (3) (by marriage agreement, 7 Mar. 1737/8), Jane, widow of …"
Source: isbn_0806312971_1.txt (Jacobus, p. 186), grep `Dimon, Moses`
Confidence: CONFIRMED
Cross-check from the Pinkney side: "the dau. Jane m. by 1697 Moses Dimon, of Fairfield." (Jacobus p. 482) — a 1697 marriage fits the son, not the father who died in 1684.

#### 2a. ANDREW WARD (father of Abigail) — ANSWERED; parentage explicitly UNPROVED, and the printed claim is called a fraud
Quote: "The statements in the preface to the Andrew Ward Genealogy with regard to Andrew's being of the family of Richard Ward of Gorleston or Homersfield have been investigated.[footnote: By Col. Charles E. Banks for Mrs. Finley J. Shepard.] No such person as Richard Ward was found; no Gunville family existed in that vicinity as lords of the manor; and every reference given has proved to be fictitious. It is likely that these statements were the invention of a fraudulent genealogist, innocently accepted by members of the Ward family, through whom they found their way into the book. It is certain that he m. in England, Hester Sherman, who was bapt. 1 Apr. 1606 at Dedham, co. Essex, and we should look for his antecedents in that quarter."
and, after two paragraphs of English evidence (Rawson, Dr. John Ward of Ipswich, Lockwood of Eye):
"Andrew may have been the son of Ralph, nephew of John of Stratford, and cousin of Dr. John Ward and of Sec. Rawson; but positive proof has not been found."
Source: isbn_0806312971_1.txt (Jacobus, pp. 643-644), grep `Ward, Andrew`
Confidence: CONFIRMED that the parentage is UNPROVED; "son of Ralph Ward" is Jacobus's own SPECULATIVE suggestion and he says so.
Also confirmed: wife **Hester Sherman, dau. of Edmund, bapt. 1 Apr. 1606** (Dedham, co. Essex), d. 1666 — "He m. Hester Sherman, dau. of Edmund, bapt. 1 Apr. 1606, d. in 1666." Andrew d. Fairfield 1659; will 8 June 1659. Abigail is listed among his children: "Abigail, b. [say 1647]; m. (1) [2 May 1670 by Ward Gen.] Moses Dimon; m. (2) in 1685, Edward Howard."

#### 2b. PHILIP PINKNEY (father of Jane) — DEAD on parentage, but with a kinship clue
Quote: "Pinkney, Philip. Of Fairfield by 1650; had a grant of land from the town, 14 Feb. 1666 [1666/7]. Sold to Nathan Gold, 13 Feb. 1669 [1669/70]; sold also to James Beers. He and his wife Jane were perhaps drawn to Fairfield by the marriage of their aunt, Mrs. Sarah Phippen, to George Hull. They rem. to Eastchester, N. Y. Will 9 Jan. 1688/9, proved 28 Feb. 1688/9; son Thomas, Exec'r; sons John, William, Thomas, lands in Eastchester; unmarried daus., Elizabeth, Jean, Ann, Deborah, £10 each; daus. already married, 12 pence each."
Source: isbn_0806312971_1.txt (Jacobus, pp. 482-483), grep `Pinkney, Philip`
Confidence: CONFIRMED that no parents are given. The aunt clue is corroborated by Jacobus's George Hull
article, whose will names "cousin Jane Pinkney": "Married (2) Sarah, widow of David Phippen, who d. in Aug. 1659. … Will (date not seen); wife Sarah; sons Josias and Cornelius; cousin Jane Pinkney; four daus. Mary, Martha, Elizabeth, Naomi." (Jacobus p. 306, grep `Hull, George`).
So Philip's **wife** Jane was a niece/kinswoman of Sarah, widow of David Phippen and 2nd wife of George Hull — a lead for Jane's family, not Philip's. Confidence on the aunt relationship: LIKELY (Jacobus says "perhaps"; the 17th-c. "cousin" in Hull's will supports it).

---

### 3. NATHANIEL BURR of Fairfield — ANSWERED, three generations
Claim: Col. John Burr (b. abt. 1672) was son of Nathaniel Burr; Nathaniel was son of Jehu Burr the
immigrant; Nathaniel's first wife (John's mother) was Sarah Ward, dau. of Andrew — the same Andrew
Ward as in §2. The Burr line stops at Jehu, for whom Jacobus gives no parents.
Quote (Col. John): "Burr, John, s. of Nathaniel. … Born about 1672; Col. John d. 13 June 1750 in 79 yr. (g. s., Stratfield). Married (1) Deborah Barlow, dau. of John, b. abt. 1675, d. 4 Dec. 1726 in 52 yr. (g. s., Stratfield). Married (2) in 1727, Elizabeth (Hawley), widow of Joseph Wakeman."
Quote (Nathaniel): "Burr, Nathaniel, s. of Jehu. Deputy for Fairfield, Oct. 1692 … Married (1) after June 1659, Sarah Ward, dau. of Andrew. The will of Hester Ward, 1665, gave legacies to her grandchildren Sarah and Nathaniel, children of her dau. Sarah Burr. Married (2) Hannah, widow of Samuel Wakeman, dau. of Dep.-Gov. Stephen Goodyear. Died at Fairfield 26 Feb. 1712. Will 22 Nov. 1711; wife Ann; sons John and Daniel; four children of dec'd son Nathaniel; daus. Abigail wife of John Wheeler, Esther wife of John Sloss, Ann wife of Gideon Allen, Rebecca wife of Capt. Samuel Sherwood, and Mary wife of Dr. James Laborie. Children [by first wife]: Sarah, b. abt. 1662, d. y. +Nathaniel, b. abt. 1664. Abigail, b. abt. 1668 … +John, b. abt. 1672."
Quote (Jehu the immigrant, top of the line): "Burr, Jehu. Deputy for Springfield to Conn. Leg., Apr. 1638, Sept. 1641; for Fairfield, Sept. 1645, Apr. 1646. He came in the Winthrop Fleet, 1630, settled in Roxbury, Mass., and was made freeman, 18 May 1631. … He rem. to Fairfield soon after 1641. He may have married more than once. The mother of Jehu, Jr., was quite likely sister of John Cable, Sr. … He d. by 1654, and perhaps even earlier. … Children: +Jehu, b. [say 1625], +John, b. abt. 1633. … +Nathaniel. Elizabeth, m. (1) Nehemiah Olmstead … +Daniel, b. abt. 1642."
Source: isbn_0806312971_1.txt (Jacobus, pp. 116-117, 122-123, 128), grep `Burr, Nathaniel` / `Burr, Jehu` / `Burr, John, s. of`
Confidence: CONFIRMED for John←Nathaniel←Jehu. Jehu Burr's own parentage: **not given** — write as unknown.
NOTE: Jacobus devotes a long special discussion to Jehu Jr.'s wives (pp. 117-118ff), disproving the
Hist. of Fairfield / Burr Gen. / Ward Gen. claim that Jehu Jr. m. (1) Mary Ward: "The Ward Gen. and Burr Gen. follow the Hist. of Fairfield in supposing that Jehu m. (1) Mary Ward, dau. of Andrew, and (2) widow Esther Boosey. This can be positively disproved." Within that discussion Jacobus uses the Dimon will as evidence: "The will in 1684 of Moses Dimon (who m. Abigail Ward) called John Burr and Samuel Ward his brethren, and it is difficult to explain why this term was applied to John Burr unless he had been the husband of Mary Ward, sister of Dimon's wife." — relevant if the tree carries any Jehu Jr. / Mary Ward link.

---

### 4. DEBORAH BARLOW (c.1675 – 4 Dec. 1726), 1st wife of Col. John Burr — ANSWERED, two generations
Claim: Deborah Barlow was daughter of **John Barlow (2d) of Fairfield** (d. 1690/1) by **Abigail
Lockwood, dau. of Sergt. Robert and Susanna Lockwood**; John Barlow 2d was son of **John Barlow (1st)**
of Fairfield (will 28 Mar. 1674) by wife **Ann**.
Quote (her own entry, which matches the gravestone data in the tree exactly): "Barlow, John, s. of John. He was husband of Abigail dau. of Robert and Susanna Lockwood in 1681. Will 28 Jan. 1690 [1690/1]; wife Abigail; sons John, Joseph, Samuel; daus. Abigail, Deborah, Elizabeth, Ruth. Inv. 6 Mar. 1690 [1690/1]. Children: +John, b. abt. 1668. Abigail, m. (1) Jonathan Rowland, d. 1691; m. (2) Samuel Denton, of Hempstead, L. I. ++Joseph. Deborah, b. abt. 1675, d. 4 Dec. 1726 in 52 yr. (g. s., Stratfield); m. Col. John Burr."
Quote (grandfather): "Barlow, John. Settled in Fairfield, where he owned land at least as early as 1650. Will 28 Mar. 1674; wife Ann; son John; daus. Elizabeth Frost, Martha Beers, Deborah Sturgis, Isabella Clapham, Ruth Bradley. Inv. 9 June 1674. The sons-in-law James Beers, John Sturgis, and Francis Bradley, made agreement with John Barlow, 20 Nov. 1674. Inv. of his widow Ann's Est. 25 Feb. 1684 [1684/5]."
Source: isbn_0806312971_1.txt (Jacobus, pp. 28, 29), grep `Barlow, `
Confidence: CONFIRMED. Corroborated independently by Savage: "JOHN, Fairfield 1668, d. 1674, in his will of 28 Mar. of that yr. ment. w. Ann, s. John, and ds. Eliz. Frost, Martha, w. of James Beers, Deborah, w. of John Sturges, Ruth, w. of Israel Bradlee, and Isabella Clapham. JOHN, Fairfield, perhaps s. of the preced. m. Abigail, d. of Robert Lock- wood." (savage01.txt, grep `BARLOW`).
Caution: John Barlow 1st's own origin is not given; there was also an unrelated **Thomas Barlow** at
Fairfield by 1650 (m. Rose (Sherwood) Rumble) whose daughters were Phebe, Deborah and Mary — do not
cross the two families.

---

### 5. JOHN GOLD of New Haven then Stamford (d. 14 July 1712) — DEAD on parentage; the tree's own caveat is Jacobus's
Claim: no parentage is given for him by Jacobus, Savage or Huntington. Jacobus explicitly flags the
placement of his children as hypothetical — the tree's note that the children are placed partly by
circumstantial evidence is Jacobus's own printed footnote, so it is well founded.
Quote: "GOLD FAMILY (STAMFORD) Gold, John. He was noted in New Haven records as a youth in 1661, and appears to have resided there for several years thereafter; rem. to Stamford. Married Hannah Slawson, dau. of George; who m. (2) at Stamford, 20 Sept. 1714, Dea. Samuel Hoyt as his third wife. John, Sr., d. at Stamford, 14 July 1712. Jonathan Gold, having rec'd a homelot and dwelling house from his father John Gold, released all claim to his Est., 12 July 1712. [Stamford Deeds.] Children:* Sarah, m. at Stamford, 1 Dec. 1692, Israel? Finch. Hannah, m. (1) at Stamford, 12 Jan. 1692 [1692/3], Abraham Ambler; m. (2) at Stamford, 8 Sept. 1697, Jeremiah Andrews. Mary, m. at Stamford, 11 Oct. 1699, Eliphalet Lockwood. +John. Ann, m. at Stamford, 16 Jan. 1706/7, John Pettit. Jonathan; Inv. of Est. of Sergt. Jonathan, 8 Oct. 1730."
**and the footnote marked by the asterisk: "* Some of the children are placed hypothetically or by circumstantial evidence."**
Source: isbn_0806312971_1.txt (Jacobus, pp. 231-232), grep `Barlow, dau. of Samuel` → `GOLD FAMILY (STAMFORD)`
Confidence: CONFIRMED (that Jacobus supplies no parents, and that he himself qualifies the children).

Savage, entire notice: "JOHN, Stamford, m. a d. of George Slawson."
Source: /tmp/claude-0/s/325153247784/scratchpad/gen2/savage02.txt, grep `GOULD, ` (case-sensitive)
Huntington, entire notice: "Gold, John, is on the list of freemen in 1734, and sells land here in 1681. John, his son, probably married here, April 3, 1707 Hannah Higginbothum. John sen. died in '[1]2. This name is found often on the land records of the town for about fifty years."
Source: historyofstamfor00hunt.txt p.184, grep `Gold, John, is on the list`
Confidence: CONFIRMED that three independent authorities give him no parents. **Write "parentage unknown."**
Searched also for a New Haven Gold/Gould family that could hold him: Savage has no Gold at New Haven,
and the only Milford Gould he notes he rejects — "NATHANIEL, Milford 1646, may be only a mistake of Lambert, as other inquir. find not such person there." Do not attach him to Maj. Nathan Gold of Fairfield;
no source connects them.

Bonus on the wife's side — GEORGE SLAWSON of Stamford, also a dead end but with an origin guess:
"Slawson, George, came probably from Sandwich, Mass., with Thomas Armitage, in 1642. … He had three children as appears from his will, dated Dec. 16, 1694, Eleazer, John, and a daughter who married John Gould. He died Feb. 17, 1695."
Source: historyofstamfor00hunt.txt p.43, grep `a daughter who married John Gould`
Confidence: the will's mention of "a daughter who married John Gould" is CONFIRMED corroboration of the
marriage (independent of Jacobus/Savage). "Came probably from Sandwich" is Huntington's guess —
SPECULATIVE, and he gives Slawson no parents.

---

### 6. RICHARD HIGGINBOTHAM of Stamford — PARTIAL (nothing on him; his wife's father IS identified)
Claim: no parentage or English origin is recorded for Richard. His wife Elizabeth was **daughter of
Thomas Munson of New Haven**, proved by the division of Munson's estate; she had been married before,
to a Cooper.
Quote (Jacobus, twice, identically): "Married at Stamford, 3 Apr. 1707, Hannah Higginbothom. She was dau. of Richard and Elizabeth (Munson) (Cooper) Higginbothom, and m. (2) John Seymour." (p. 232)
and "m. (2) abt. 1723/4, Hannah, widow of John Gold, Jr., and dau. of Richard and Elizabeth (Munson) (Cooper) Higginbothom." (p. 538, under Seymour, John, s. of Thomas)
Source: isbn_0806312971_1.txt, grep `Higginboth`
Note: Jacobus has **no family article for Richard Higginbothom at all** — his index entry reads
"Higginbothom, Elizabeth (Munson) (Cooper), 538. Hannah, 232, 538. Rebecca, 653. Richard, 232, 538," i.e. he
appears only as another man's father-in-law.
Confidence: CONFIRMED that Jacobus gives Richard no parents.

Savage, entire notice: "HIGGINBOTTOM, RICHARD, New Haven, a tailor, m. Eliz. d. of Thomas Munson, had Rebecca, b. 12 Oct. 1682, a propr. 1685, rem. bef. 1692 to Elizabethtown, but came back to Conn. liv. at Stamford, where his name appears, 1701, and his w. Eunice d. 1710, spelt in the rec. Hingambottom."
Source: /tmp/claude-0/s/325153247784/scratchpad/gen2/savage02.txt @1157272, grep `Higginboth`
(Note the discrepancy worth recording: Savage calls the wife who died 1710 **Eunice**, not Elizabeth.)

Elizabeth Munson's father, from Savage's Munson article: "THOMAS, Hartford 1641, rem. next yr. to New Haven, had Samuel, bapt. prob. 6 Aug. … 1643; and Hannah, 11 June 1648; was rep. 1666, 9, 70-5, and serv. in the Ind. war. He d. 1685, and in the div. of his est. we find ano. ch. Eliz. w. of Richard Higginbotham. Hannah m. 2 Mar. 1667, Joseph Tuttle. Susan, who came in the Eliz. to Boston, 1634, aged 25, was, perhaps, his w."
Source: /tmp/claude-0/s/325153247784/scratchpad/gen2/savage03.txt @723719, grep `Higginboth`
Confidence: CONFIRMED for Elizabeth = dau. of Thomas Munson of New Haven (estate division, 1685).
Thomas Munson's own parentage is not given by Savage — another honest blank. Savage's "Susan … was, perhaps, his w." is SPECULATIVE and concerns a wife, not a parent.
Also, a Stamford tax list in Huntington carries "Hiftgingbothum, Mr. 30 00 0" alongside "Gold, John, 88 02 6" — i.e. the two families were neighbours and rate-payers together (historyofstamfor00hunt.txt, grep `Hiftgingbothum`).

---

### 7. PETER BROWN, father of the Martha Brown who m. Nathaniel Mead 1765 — PARTIAL
Claim: the Mead genealogy in question is Spencer P. Mead, *History and Genealogy of the Mead Family of
Fairfield County* (1901). It names Peter Brown exactly once, as a bare patronymic with no detail. The
line is **of Bedford, Westchester County, N.Y.**, not Stamford — which matters for where to look for him.
Quote: "4. Nathaniel, b. Oct. 9, 1714, m. Mch. 27, 1745, d. ——; he married Prudence Wood of Long Island, a descendant of Jonas Wood, who emigrated to New England with the Plymouth Colonists in 1630, and had: 1. Nathaniel, b. Mch. 7, 1746, m. Oct. 23, 1765, d. ——; he married Martha, dau. of Peter Brown, b. Sept. 5, 1749, d. Oct. 27, 1818, and had: 1. Nehemiah, b. Oct. 2, 1766, m. Dec. 9, 1784, d. 1813; he married Susan Brown …"
Running head and pedigree line on that page: "THE JOHN LINE.— DAVID BRANCH. Greenwich, Conn. William — John (i) — David — Nathaniel (i) — Nathaniel (2)." and of David: "David, b. abt. 1665, m. Dec. 16, 1707, d. Feb. 1727. He settled early in the Town of Bedford, N. Y., and was one of the resident proprietors there in 1692; married Abigail Leane"
Source: historyandgenea00meadgoog.txt @563574 (Spencer P. Mead, 1901, pp. 368-369), found by grepping `dau. of Peter Brown`
Confidence: CONFIRMED that this is all the Mead genealogy says. Mead gives Peter Brown **no dates, no
residence, no wife and no parents** — so the tree's "named in a Mead genealogy" is the whole of it.

Negative results, explicitly: searched Jacobus's *Old Fairfield* for every Brown article. His only
Peter Brown is a century too early and cannot be the man:
"Brown, Peter. A baker, was at New Haven 1639, rem. abt. 1647 to Stamford. Married (1) Elizabeth ——, who d. at Stamford, 21 Sept. 1657; m. (2) 25 July 1658, Unica [widow of Clement] Buxton. … He d. 22 Aug. 1658."
(isbn_0806312971_1.txt pp. 104-105, grep `Brown, Peter`). Do **not** attach Martha to him.
Searched the two other Mead compilations (`genealogyofbranc1917weav.txt`, `historygenealogy00mead.txt`)
for "Martha Brown" and for "Brown": not present in either.
Confidence on identifying Peter Brown himself: **DEAD on present sources.** A mid-18th-century Peter
Brown of Bedford or Rye, Westchester Co., is the right place to look (Jacobus's 17th-c. Peter Brown's
sons Thomas, Hachaliah and Deliverance all settled at Rye), but that is an untested hypothesis —
SPECULATIVE, and I would not write it into the tree. Baird's *Chronicle of a Border Town: History of Rye*
is the obvious next source and was not searched.

---

### 8. WALTER JOY of Milford by 1650 — ANSWERED as an explicit, quotable "cannot be connected"
This is the sourced negative the brief asks for, stated by Jacobus himself.
Quote: "Joy, Walter. Walter Joy's wife at Milford was treated by Winthrop, 1657. **We are unable to connect him with the Hingham family, and no relationship is known to Peter Joy of Salem.** He left little record of himself or family, but for reasons which will presently appear we believe that his wife was Deborah —— and that she m. (2) Thomas French of Guilford, as his second wife."
Jacobus then builds the wife and children from the 1675 estate of Isaac Joy and Guilford/Fairfield deeds,
concluding: "We therefore conclude that Walter Joy m. Deborah ——, who m. (2) Thomas French.* Children: Jacob, a blacksmith, of Killingworth, d. in 1690; m. 23 May 1671, Elizabeth (Spencer) Wellman … Daughter, m. Lt. James Bennett. Isaac, d. in 1675, unm. Joseph, of Fairfield, d. in war, 1690, unm. Abraham, of Fairfield, d. in 1687, unm."
Source: isbn_0806312971_1.txt (Jacobus, pp. 347-349), grep `Joy, Walter`
Confidence: CONFIRMED that Jacobus declares the connection unmade. The wife "Deborah ——, m. (2) Thomas
French of Guilford" is Jacobus's own reasoned inference — LIKELY, and he labels it as a conclusion
("we believe", "we therefore conclude"), not a record.

Can it be connected? **No, not on the available texts.** Savage's entire notice is "WALTER, Milford 1650."
(savage02.txt @1617711, grep `JOY, [A-Z]` case-sensitive). The same article gives the Hingham family in
full — Thomas Joy of Boston 1638, house carpenter, m. Joan dau. of John Gallop, "soon rem. to Hingham",
d. 21 Oct. 1678 — and his will excludes Walter: "His will, of 8 July 1677, pro. 31 Oct. of next yr. names only the three ds. and s. Joseph, and Ephraim." Thomas Joy's recorded sons were Samuel, John, Thomas, Joseph
and Ephraim; no Walter, and no brother named Walter appears. Lambert's Milford after-planter list simply
reads "Walter Joye,† 1650" (histcolnewhaven00lambrich.txt p. 91, grep `Joy`); the 1939 *History of Milford*
list likewise. The 1968 *Joy Genealogy* (archive.org `joygenealogy0000leeh` and variants) is
lending-restricted — `_djvu.txt` returns 172 bytes, no text. That is the one source that might add
something and it is not reachable here.
Confidence: the non-connection is CONFIRMED as the state of the published evidence.

---

### 9. THOMAS HINE at Milford from 1646 — DEAD, and the tree's characterisation of Savage is almost exact
Claim: Savage's whole notice is one sentence plus four words. Jacobus has **no Hine article** — Milford
is New Haven County and outside his scope; Hines appear in *Old Fairfield* only as spouses.
Quote (Savage, verbatim and complete): "HINE, THOMAS, Milford 1646. There the name contin."
Source: /tmp/claude-0/s/325153247784/scratchpad/gen2/savage02.txt @1200012, grep `HINE,`
Confidence: CONFIRMED. (Correct the tree's wording: Savage adds "There the name contin." after "Milford 1646.")

Negative results, each searched and named:
- Jacobus, *Old Fairfield*: no "Hine, Thomas" article. His index entry that reads "Hinz, family, 275" is
  an OCR garble of **HIDE** — p. 275 is the Humphrey Hide family. All eleven "Hine" strings in the text
  are collateral, e.g. "m. (1) Dec. 1714, Esther Hine, dau. of Thomas" — identifying a *later* Thomas Hine
  as a father, nothing on the immigrant.
- Lambert, *History of the Colony of New Haven* (1838): the after-planter list gives only "Thomas Hine, 1646"
  and the house-lot list only "25 Tomas Hine" (histcolnewhaven00lambrich.txt, grep `Hine`). No origin, no wife.
- *History of Milford, Connecticut 1639-1939*: lists him among the after-planters and tells the Mohawk
  captive story — "He was found unconscious the next morning by Thomas Hine, who released him, fed him, and put him ashore on the other side of the Housatonic River. For this act of mercy the Hine family were ever after venerated and respected by the Mohawks." (historyofmilford00fede.txt @60611). No genealogy.
- archive.org metadata searches for a Hine genealogy (`title:(Hine)`, `Hine AND genealogy AND Milford`,
  `description:(Thomas Hine)`): **no relevant item exists on archive.org.**
Confidence: CONFIRMED — **no English origin and no wife's family is on record in any of these.** Write
"parentage and English origin unknown; no wife recorded."

---

### 10. SAMUEL COLEY of Milford (church 25 Oct. 1640; will 22 Mar. 1677/8; d. 1684) — PARTIAL: no parents, wife's father confirmed
Claim: Jacobus and Savage both begin with Samuel as the immigrant and give him no parents. His wife is
confirmed as **Ann Prudden, dau. of James Prudden of Milford**.
Quote (Jacobus): "Coley, Samuel. He was adm. to the church in Milford, 25 Oct. 1640, and d. there in 1684. Married Ann Prudden, dau. of James. She was adm. to Milford Church, 14 Feb. 1640/1, and d. 3 Oct. 1689. Will 22 Mar. 1677/8; wife Anne; son Peter Coley; dau. Sarah Baldwin; son Samuel Coley; daus. Abilene Chapin, Mary Simpson, Hannah Garnsey; son Thomas Coley. Inv. 26 Sept. 1684. Will of Anne Coley, widow of Samuel, Sr., 13 Feb. 1688/9; children Peter, Samuel, and Thomas Coley, Abilene Chaping, Sarah Baldwin, Mary Stream, Hannah Gernsey; son-in-law Joseph Gernsey, Exec'r. Inv. 11 Nov. 1689."
Source: isbn_0806312971_1.txt (Jacobus, pp. 153-154), grep `Coley, Samuel`
Quote (Savage, independent): "SAMUEL, Milford 1639, one of the first sett. join. the ch. 1640, m. Ann, d. of James Prudden, had Peter, bapt. 1641; Abilene, 1643; Samuel, 1646; Sarah, 1648; Mary, 1651; Hannah, 1654; and Thomas, 1657; and d. in 1684. In his will of 1678, and in the will of his wid. 1689, the same 7 ch. are nam."
Source: /tmp/claude-0/s/325153247784/scratchpad/gen2/savage01.txt @1248716, grep `COLEY, `
Corroboration that he was a 1639 free planter: "Samuel Coley,† 1684" in Lambert's free-planter list with
death year (histcolnewhaven00lambrich.txt p. 89), and "4 Samuel Cooley" as house lot no. 4 in the lot list.
Confidence: CONFIRMED for the Prudden marriage; CONFIRMED that **no parentage is recorded** for Samuel Coley.
One generation gained on the maternal side: **James Prudden of Milford** (a 1639 free planter, d. 1648 per
Lambert's list), brother of Rev. Peter Prudden. James Prudden's own parentage was not pursued.

---

### 11. The TWO GEORGE CLARKS of Milford — PARTIAL, and the received parentage rests on an author who is wrong next door
This one I can document but not settle. Here is exactly what each source says, because the sources conflict.

**(a) The town records put TWO adult George Clarks at Milford in 1639, not a father and a boy.** Both are
on the 29 Nov. 1639 list of free planters and both hold separate home lots:
Quote: "November 29th, 1639. — Those persons whose names are hereunder written are allowed to be Free Planters … Thomas Baker, **George Clark, Senior**, … Thomas Sandford, Timothy Baldwin, **George Clark, Junior**, John Burwell, Henry Botsford …"
Quote (home-lot schedule): "43 George Clark, Junr. 4 1 0 … 65 George Clark, Senr. 4 2 0"
Source: histcolnewhaven00lambrich.txt (Lambert, pp. 89-90, 93-94), grep `Clark, George|George Clark`;
the same two lists are reprinted in historyofmilford00fede.txt @20900 and @28603.
Confidence: CONFIRMED. "Junior" here is a Milford distinguishing suffix between two contemporaries, which
is precisely why they are routinely confused; it does **not** by itself mean "son of".

**(b) Savage makes three entries and asserts the deacon was the husbandman's son — and in the same breath
says the deacon left no children, which is demonstrably false.**
Quote (all three, consecutive, verbatim): "GEORGE, Milford 1639, husbandman, had George, and six ds. and d. Aug. 1690, leav. good est. in his will of 25 Apr. preced. nam. d. Sarah, then wid. of the famous capt. Joseph Sill, but had first been wid. of Reynold Marvin, as also five ch. of her by Marvin. GEORGE, Milford, a contempo. of the preced. was call. carpenter for distinct, and this is all I kn. of him. * GEORGE, Milford, s. of George, the husbandman, was deac. often rep. d. soon after, if not even (as is prob.) bef. his f. leav. no ch."
Source: /tmp/claude-0/s/325153247784/scratchpad/gen2/savage01.txt @1138312, grep `GEORGE, Milford`
Confidence: this is the *origin* of the tree's statement that Dea. George was son of George the husbandman.
But Savage's "leav. no ch." is contradicted by Jacobus (below), so Savage was working with the two (or three)
Georges imperfectly separated, and his parentage statement inherits that weakness. **SPECULATIVE as it stands.**

**(c) Jacobus treats the Milford Clarks only from the generation that married into Fairfield, and he names
Dea. George only as a father, giving him no parents.**
Quote: "CLARK FAMILY (MILFORD) Clark, George, s. of George. Ens., Milford trainband, May 1693; Deputy for Milford, Oct. 1708 … **Son of Dea. George**, bapt. at Milford, 30 Apr. 1648, d. there 19 July 1734 in 87 yr. (g. s.); m. (1) Deborah Gold, dau. of Nathan; adm. to Milford Church Sept. 1686, and d. 2 June 1697; m. (2) Rebecca, widow first of Samuel Baldwin and next of Job Prince, and dau. of Gamaliel and Sarah (Purchase) Phippen, bapt. at Boston 1 Mar. 1656/7, d. at Milford, 17 Oct. 1712 ae. abt. 54 (g. s.); m. (3) Phebe, widow of Isaac Knell, and dau. of Caleb Nichols, bapt. 12 Nov. 1671. We are indebted to the manuscript genealogy compiled by George C. Bryant, of Ansonia, Conn., for much of the data on this family."
Source: isbn_0806312971_1.txt (Jacobus, pp. 147-148), grep `Clark, George`
Confidence: CONFIRMED. So Dea. George **did** leave a son, Ens. (later Lt.) George bapt. 30 Apr. 1648,
d. 19 July 1734 — flatly against Savage's "leav. no ch." And Jacobus stops there: **he supplies Dea. George
with no father.** He also credits the family data to an unpublished Bryant manuscript, not to record work
of his own, which is a further reason not to lean on it for the immigrant generation.

**(d) The epithets by which the two are told apart are themselves contradictory between authorities.**
Jacobus pairs "Jr." with "Farmer":
Quote: "m. Ruth Clark, dau. of George, "Jr." or "Farmer" of Milford, bapt. 20 Feb. 1641/2" (Jacobus p. 205, under Fitch, Thomas)
Quote: "m. at Milford, 6 June 1660, Hannah Clark, dau. of George, "farmer."" (Jacobus p. 484, under Platt, John)
Quote: "m. at Milford, 1 June 1664, Sarah Clark; dau. of George, Sr., bapt. 7 Apr. 1644" (Jacobus p. 357, under a Richard's son Jonathan)
But Lambert and Savage pair the junior/second man with **carpenter**:
Quote (Lambert): "The first planters of the town were mostly farmers, and for a few of the first years there appears to have been a great want of mechanics. **George Clark, Jun., was a carpenter**, Nathaniel Baldwin a cooper, and John Baldwin a tailor."
Source: histcolnewhaven00lambrich.txt p. 122, grep `George Clark`
(and Savage, above: the contemporary of the husbandman "was call. carpenter for distinct.")
The 1939 *History of Milford* garbles Lambert here, printing "only one carpenter, **George Clark, Sr.**"
(historyofmilford00fede.txt @30595) — a third, demonstrably derivative, reading.
Also note that the epithets were reused in the next generation: a Milford deed of 1 Nov. 1708 is "from
**George Clark, husbandman**, to Nathan Clark, his son" and "Nathan died in 1729, **his father in 1734**"
(historyofmilford00fede.txt @312661) — i.e. "husbandman" there is Jacobus's Ens./Lt. George b. 1648,
not the 1639 planter. Savage's occupational labels therefore cannot be used as identifiers.

**(e) One further primary datum, which points to Dea. George being the man styled "Jr."**
Quote: "The office of deacon went unfilled for a time because the church could not decide between Benjamin Fenn or **George Clark, Jr.** Fenn was finally chosen and installed in 1647." (historyofmilford00fede.txt @58958)
Quote: "Prior to 1666 only the **Deacon George Clark** house had been built outside the palisades." (historyofmilford00fede.txt @90511)
If the deacon is the man the records call "Jr.", and "Jr." was in 1639 already an adult free planter with his
own home lot, then the deacon was a **second immigrant**, not the husbandman's son — the opposite of Savage.
Confidence: LIKELY but not proved; the 1939 history is a secondary digest and I would want the Milford church
and town records themselves before writing it in.

**Recommendation for the tree:** record Dea. George Clark of Milford with his son Ens./Lt. George (bapt.
30 Apr. 1648, d. 19 July 1734) as CONFIRMED on Jacobus, and record his own father as **unproved** — noting
that the only authority for "son of George Clark the husbandman" is Savage, whose article on the same man
also wrongly states he left no children. Jacobus, who had the Milford records, declines to go above Dea.
George. The sources needed to settle it (Susan Woodruff Abbott, *Families of Early Milford*, 1979; the
Milford land and church records) are not on archive.org and were not reachable here.

---

## Blocked / not reachable
- *The Joy Genealogy* (Lee H. Joy, 1968) and its 1970 supplement — items exist on archive.org
  (`joygenealogy0000leeh`, `joygenealogy00leeh`, `supplementtojoyg00leeh`) but are lending-restricted;
  `_djvu.txt` returns a 172-byte stub. This is the one source that might carry Walter Joy further.
- Huntington's *Stamford registration of births, marriages and deaths* (`stamfordregistra00hunt`) — same,
  no text served. Huntington's *History of Stamford* (1868) was obtained and searched instead.
- Susan Woodruff Abbott, *Families of Early Milford* (1979) — not on archive.org at all.

## OCR caution on one source
In Lambert's free-planter list (histcolnewhaven00lambrich.txt pp. 89-90) the "Died" column is partly
detached by the OCR — a block of bare years ("1650 1670 1662 1679 1619 1648 …") trails the names.
Some years do appear inline ("Samuel Coley,† 1684", "James Prndden, 1648", "George Clark, Senior, 1690"),
but any death year taken from that list should be checked against the page image before it is used.
