# Rowley / Topsfield / Watertown / Sutton cluster — findings
**12 asked; 6 ANSWERED, 6 PARTIAL, 0 abandoned without a sourced statement.**

Local/downloaded texts used are listed per item. All downloads are in
/tmp/claude-0/s/325153247784/scratchpad/night/rowley/txt/ ; search helper is
/tmp/claude-0/s/325153247784/scratchpad/night/rowley/src/s.py (OCR-normalised to one line, regex + context).

NOTE ON BLODGETTE: "Early settlers of Rowley" (archive.org `earlysettlersofr00blod_1`) is
lending-restricted — `_djvu.txt` returns 403 and `_hocr_searchtext.txt.gz` returns 0 bytes.
The two local copies (essex/earlysettlersofr00blod_1.txt, essex/esr.txt) are both 172-byte
"401 Authorization Required" HTML stubs, not text. Blodgette could not be read. Gage's
*History of Rowley* was used instead (full text, three copies downloaded).

---

### 1. SAMUEL BLANCHARD, 1749–1825, of Sutton — ANSWERED (sourced negative; "French descent" refuted)

Claim A — the Sutton town history itself says his ancestry is unknown.
Quote: "Samuel Blanchard (ancestry unknown), m. Susanna Tenney, Mar. 17, 1775. Ch.— 1, Stephen, b. Oct. 26, 1775 ; 2, John Brewer, b. Mar. 2, 1780 ; 3, Simon, b. Feb. 17, 1782 ; 4, Samuel, b. June 25, 1784; 5, Polly, b. July 3, 1786; 6, Thomas, b. June 24, 1788."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/historyoftownofs00bene.txt (Benedict & Tracy, *History of the Town of Sutton*), found by grepping `Blanchard`.
Confidence: CONFIRMED (as a negative).
Note: the same register gives "Joseph Blanchard (ancestry unknown)" and "John Blanchard (ancestry unknown)" — three unconnected Blanchard householders in Sutton, none placed.

Claim B — identity confirmed by the death record.
Quote: "BLANCHARD, Joseph Jr., Feb. 23, 1772, in his 21st year. ... Samuel, July 21, 1825, a. 76. g.s. Susanna, w. Samuel, April 19, 1826, a. 74. G.S."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/vitalrecordsofsu00sutton.txt, grep `Blanchard`.
Confidence: CONFIRMED. (d. 21 July 1825 aged 76 → b. c. 1749, matching the tree.)

Claim C — **the "of French descent" phrase is Daniels' *History of Oxford*, not the Sutton history, and it rests on nothing but surname etymology.** The Sutton history's version of the same claim shows the reasoning openly:
Quote (Oxford): "BLANCHARD, SAMUEL, of French descent, came in 1784 from south part of Sutton to the farm on Long Hill, then in Sutton, set in 1793 to Ox., H. 160, he m. 17 March, 1775, Susanna Tenney of Sutton."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/oxford.txt (Daniels, *History of Oxford*), grep `BLANCHARD, SAMUEL`.
Quote (Sutton, of his son Thomas the inventor): "He was of French origin, his name being derived from the French word Blanchir (to whiten) , and many distinguished men appear in the annals of France bearing that name. The neighboring town of Oxford was settled by a colony of French Huguenots, who fled there from persecution. ... Thomas Blanchard having descended from this stock, his genius may be said to be hereditary and legitimate."
Source: essex/historyoftownofs00bene.txt, grep `derived from the French word`.
Confidence: CONFIRMED that this is the whole evidential basis — a surname etymology plus the geographical accident that the Huguenot colony at Oxford lay next door (and Samuel in fact lived on Oxford Gore). No Blanchard is among the Oxford Huguenots in Daniels' own Huguenot lists.

Claim D — the Massachusetts Blanchards are English, from London, 1639.
Quote: "THOMAS, Braintree 1646, soon after rem. to Charlestown, came in the Jonathan from London in 1639, with sev. ch. of wh. Thomas was one, all prob. by a first w."
and "SAMUEL, Charlestown, s. of Thomas, came in the Jonathan 1639, aged 10 yrs. as is said, m. 3 Jan. 1655, Mary, d. of Seth Sweetser, rem. after 1664, to Andover, and d. Apr. 1707."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/genealogicaldic01savarich.txt (Savage vol. 1), grep `BLANCHARD, GEORGE` then read the whole article.
Confidence: CONFIRMED. Every Massachusetts Blanchard line in Savage descends from the 1639 London passenger Thomas; none is French.

**Bottom line for the operator:** record Samuel's parentage as *unknown*, citing Benedict's "(ancestry unknown)". Treat "of French descent" as an unsourced 19th-century inference from the surname — it is a red herring, exactly as suspected. Unplaced Blanchard candidates in Sutton for further work: "Thomas, July 17, 1771, a. 84" (b. c. 1687, d. in Sutton) is the right generation to be Samuel's father or grandfather, but nothing connects them; I would not write it in.

---

### 2. ROBERT JENNISON of Watertown, d. 1690 — PARTIAL

Claim A — Bond gives the brotherhood but no parents, and knows nothing of William's family.
Quote: "JENISON (Jennison, Jennings. By the later generations always written Jennison). There were two early settlers of Wat., of the name of JENISON, William and Robert, who were brothers."
Quote: "No notice has been discovered of either wife or children of Capt. Jeni- son."
Quote: "(I.) ROBERT JENISON was probably several years younger than his brother William. His name is not on the earliest list of proprietors (Feb. 1636-7), but he had a daughter b. in Wat., Ap., 1637, which is the earliest notice of him that I have discovered."
Source: txt/genealogiesoffam00bond.txt (Bond, *Genealogies ... Watertown*, 1860 ed.), grep `JENNISON.` → article at offset ~1,119,400.
Confidence: CONFIRMED that Bond, the Watertown authority, offers no parentage.

Claim B — **there is a real English-origin lead, from a 1657 deed: Colchester, Essex.** This is the best thing in the file on this family.
Quote: "Ap. 8, 1657, William Jennison, \"of Colchester, Old England,\" by his brother Robert, his att'y, conveyed to Edmund Rice, 200 acres, granted to said William; bounded W. by the Dunster Farm; N. by Sudbury line; E. by Wat. line; S. by Dedham bounds. ... This conveyance shows that Capt. Jennison was living in England, as late as 1657, and renders it probable that the Jennison family originated in Colchester, Co. of Essex."
Source: txt/genealogiesoffam00bond.txt, Bond's addenda, grep `JENNISON. — In 4th line from the bottom`.
Confidence: LIKELY for Colchester as the family's English home (the deed itself is a primary record and it also independently proves the brotherhood); the parents themselves remain unfound. **Suggested next step for the operator: Colchester parish registers / Essex Record Office, and the Winthrop Fleet literature — not reachable from this container.**

Claim C — **second wife GRACE: her surname is not recoverable from the probate.** Robert's will is abstracted twice by Bond and names no kin of hers.
Quote: "His wife ELIZA- BETH d. Oct. 30, 1638, aged 30, and he soon after ra. GRACE , who d Nov. 26, 1686, and he d. July 4, 1690. His Will, dated Sept. 15, 1688, with a codicil, dated Ap. 2, 1689, proved Oct. 7, 1690, mentions dr. Micael Warren, son-in-law George Reed, son Samuel, whom he calls his third son, and grandsons William and Robert Jenison."
Source: as above.
Savage independently confirms the blank, and adds that the Watertown clerk also muddled the *first* wife's name:
Quote: "ROBERT, Watertown 1636, by w. Eliz. in the rec. call. Grace, I suppose by mistake, wh. d. Oct. 1638, had Eliz. b. 12 Apr. 1637; and by Grace, his sec. w. wh. d. 26 Nov. 1686, a d. Michal, 17 Dec. 1640; Samuel, 15 Dec. 1642, d. soon; and Samuel, again, 1645; was freem. 1645; d. 4 July 1690. His will was pro. 7 Oct. aft. It ment. only d. Michal Warren, and s.-in-law George Read..."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/genealogicaldic02savarich.txt, grep `JENNISON`.
Confidence: CONFIRMED as a negative. Bond's addendum also *redates* the will: "[2.] For 1688, read 1683*; and for 1689, read 1687." Flag that for the tree. Nothing in either abstract names a Grace relative, so the surname is not recoverable from this probate; only a Middlesex/Suffolk deed naming her kindred would do it.

---

### 3. DOROTHY THOMAS, b. c. 1690, widow Whittemore, 2nd wife of Robert Jennison (b. 1684) — ANSWERED (LIKELY)

First: the tree conflates two Robert Jennisons. The man who married Dorothy is the **grandson**, Robert b. 24 July 1684, not the immigrant of item 2.
Quote: "9. Robert, b. July 24, 1684; by wife Dorothy, had, 1. Joseph, b. m Camb., Dec. 6, 1720. 2. Mary, b. in Fram., Oct. 16, 1722. 3. Elias, b. in Fram., Sept. 23, 1724; settled in Sud., and m., 1748, Hannah Twist."
Source: txt/genealogiesoffam00bond.txt, grep `Hannah Twist`.

Claim A — the marriage, confirmed in the Boston record, 25 March 1715.
Quote: "Thomas Whitemore & Dorothy Thomas Int. reads [Whittemore]" — and, in the aligned date column for that line, "Mar. 25, 1715".
Source: txt/volumeofrecordsr28bost.txt (*A volume of records ... containing Boston marriages 1700–1751*, Record Commissioners' Report 28), grep `Whittemore`, then counted the 18 names against the 18 dates in the same table (hers is the 15th of each).
Confidence: CONFIRMED. This matches the tree's "at Boston on 25 March" exactly, and establishes that the record itself gives her surname as **Thomas**.

Claim B — Bond corroborates from two directions.
Quote: "[15.] Robert Jennison, m. Dorothy (Thomas) Whitteraore, wid. of Thomas Whittemore, Jr., of Wat."
Quote: "1. Thomas, b. Mar. 18, 1694; m., in Boston, in 1715, Dorothy Thomas. He d. soon, leaving one child, Thomas, who, with his widowed mother, was bap., Sept. 1, 1717. His wid. m. Robert Jennison. [15.]"
Source: txt/genealogiesoffam00bond.txt, greps `Dorothy Thomas` and `Whittemore, Jr`.
Confidence: CONFIRMED.
(Benedict agrees: "Robert Jennison came from Watertown and settled in Sutton about 1727. He m. Mrs. Dorothy Whittemore." — essex/historyoftownofs00bene.txt, grep `Jennison`. And the Sutton church record catches them there: "[Genison, C.R.], Lyddy, d. Robart and Dority, June 9, 1731." — essex/vitalrecordsofsu00sutton.txt.)

Claim C — **her parents: George and Rebecca Thomas of Boston.**
Quote: "Thomas of John & Sarah Tenny born June 15. William of Willm & Mary Thwing born July 8. **Dorothy of George & Rebecca Thomas born Dec. 20.** Anne of Pen & Sarah Townsend born Nov. 10."
Source: txt/bostonbirthsbapt00bost.txt (*Boston births, baptisms, marriages and deaths, 1630–1699*, Report 9), grep `Dorothy[^.]{0,30}Thomas`; the entry falls under the year heading **1690** (the preceding year marker in the normalised text is "1690" at offset 553,465; the block runs to the 1690 marriages).
The same couple's other Boston children confirm a settled family, not a stray entry: "Poter of George & Rebecca Thomas born Feb. 6" (1681/2), "Martha of George & Rebecca Thomas born Sept. 22" (1684), "George of George & Rebecca Thomas born Mar. 16" (1685), "Rebecca of George & Rebecca Thomas born Mar. 25" (1688).
Confidence: **LIKELY, not CONFIRMED.** This is the only Dorothy Thomas in the Boston registers of the right age, she is of exactly the age the tree gives ("born about 1690"), and the marriage was solemnised at Boston. But no record read here links the Boston-born child to the 1715 bride. To raise it to CONFIRMED the operator wants a Suffolk deed or probate in which Dorothy Jennison or Dorothy Whittemore appears as a daughter/heir of George Thomas.

---

### 4. HANNAH TWIST, m. Elias Jennison 1748 — PARTIAL

Claim A — the marriage and the children are confirmed, and **she was of Salem**: her husband's brother married a second Twist, named as "of Salem".
Quote (Bond): "3. Elias, b. in Fram., Sept. 23, 1724; settled in Sud., and m., 1748, Hannah Twist."
Quote (Benedict, Sutton): "Joseph'2 (Robert1), m. Martha Twist of Salem. Ch. — 1, Sarah, b. Apr. 21, 1746; m. John Singletary; 2, Anne, b. Sept. 15, 1747; m. Anthony Dike..."
Sources: txt/genealogiesoffam00bond.txt and essex/historyoftownofs00bene.txt, greps `Twist`, `Jennison`.
Quote (Sutton births): "JENESON (see Jenison), Abigail, d. Elias and Hannah, Jan. 20 1749. ... Elias, s. Elias and Hannah, July 4, 1756. Mary, d. Elias and Hannah, Nov. 18, 1754. Ollive, d. Elias and Hannah, Aug. 20, 1751. ... Robert, s. Elias and Hannah, May 18, 1758."
Source: essex/vitalrecordsofsu00sutton.txt, grep `Jenison|Jennison|Twist`.
Confidence: CONFIRMED. Two Jennison brothers married two Twist women; Benedict places the Twists at **Salem**, which is where to look.

Claim B — she was widowed and remarried, which re-confirms the maiden name.
Quote: "Ebenezer m. 1st, Lydia Marsh, Nov. 12, 1741 ; m. 2d, Abigail Carriel, Sept. 20, 1744; m. 3d, Mrs. Hannah (Twist) Jennison, Aug. 12, 1760."
Source: essex/historyoftownofs00bene.txt (Goold/Gould family), grep `Twist`. Cross-checked in the Sutton marriages: "Ebenezer and Hannah Jenison, Aug. 12, 1760.*" Bond's addenda give the reason: "[15-3.] Elias Jennison, of Sutton, d. previous to Mar. 4, 1760, when his estate was appraised..."
Confidence: CONFIRMED.

Claim C — **two candidate fathers in Salem, and I cannot choose between them.**
Quote: "TWIST, Abigail, d. John and Abigail, bp. June 12, 1720. c. r. 1. Daniel, s. Dan[ie]ll and Mary (Eborne), Feb. 5, 1718-19. Hannah, d. John and Abigail, bp. June 6, 1725. c. R. 1. Hannah, d. Daniel and Mary, bp. Apr. 5, 1730. c. R. 1. Mary, d. Daniel and Mary, bp. Apr. 5, 1730. c. R. 1."
Source: /tmp/claude-0/s/325153247784/scratchpad/vr/vitalrecordsofsabyu02sale.txt (Salem VR, births), grep `Twist`.
Confidence: SPECULATIVE as between them. Hannah dau. of John & Abigail (bp. 1725, aged 23 at marriage) and Hannah dau. of Daniel & Mary Eborne (bp. 1730, aged 18) both fit a 1748 marriage. No Martha Twist is baptised at Salem at all, so the Salem baptismal record is demonstrably incomplete for this family — which is a caution against forcing the choice. Related Salem/Marblehead Twists found: "Peter, and Anna Kellum, Oct. 26, 1680" (Marblehead), "Mary [Eborne. dup.; of Lynn. int.], and Dan[ie]ll Twist, Dec. 22, 1714", "Lydia, d. Caleb [Callam], and Daniel Twist, jr., s. Daniel, Dec. 8, 1737".
Negative worth recording: Bond's entire TWIST article is one line — "TWIST.—HANNAH TWIST, bap. and o. c. in Wat., Aug. 16, 1702." (txt/genealogiesoffam00bond.txt, grep `TWIST`). That is an *adult* owning the covenant in 1702, so it is a different, earlier Hannah; the Watertown authority has no Twist family at all. The marriage is not in the Sutton VR, so it was performed elsewhere (Sudbury, Framingham or Salem) — that record is the thing to chase.

---

### 5. SUSANNA MARCH, "married 1748" — ANSWERED (the tree was right; it was looking in the wrong county)

**Both the date and the surname are correct. She was of SUTTON, not Watertown, and she married Caleb Barton of Oxford.**
Quote (Sutton VR, under MARCH): "Susannah and Caleb Barton of Oxford, Jan. 13, 1747-8. In Oxford.*"
Quote (same volume, under BARTON): "Caleb of Oxford and Susannah March, Jan. 13, 1747-8. In Oxford.*"
Source: essex/vitalrecordsofsu00sutton.txt, greps `MARCH,` and `Caleb Barton`.
Confidence: CONFIRMED. (13 Jan. 1747/8 = 1748 new style.)

Corroborated, with her later life, by Daniels:
Quote: "4. CALEB, son of Samuel (1), residence on Prospect Hill, constable, executor of his father's will, removed about 1763 to Charlton, where he d., he m. 6 Dec., 1725, Mary, dau. of Peter Shumway, b. at Topsfield, she d. 29 Aug., 1747, m. (2) 3 Jan., 1748, Susanna March of Sutton, who d. very aged at Plainfield. ... ch. by second m. March, b. 1 Jan., 1749; Abraham, b. 16 Oct., 1750; Jacob, b. 2 Nov., 1752; Bathsheba, b. 15 Oct., 1754..."
Source: essex/oxford.txt, grep `Samuel Barton`.
Confidence: CONFIRMED. Note that the couple named their first son **March** — which is itself evidence the surname is genuinely March and not a mis-set "Marsh".

Why the Watertown search failed, documented: Bond's entire March family is
Quote: "MARCH.— WILLIAM MARCH, of Wat., m., June 25, 1734, SUSANNA HOLDEN [t15], and had, 1. Lydia, b. Mar. 13, 1734-5. 2. William, b. Sept. 3, 1736. 3. Dorothy, bap. Sept. 19, 1736. 4. Susanna, b. Jan. 29, 1741-2."
plus, in the addenda: "MARCH.— Mar. 10, 1741-2, Camb. cautioned against (settlement of) William March, and his family, from Wat., he being an enlisted soldier at Castle William, and at the time of enlistment an inhabitant of Watertown."
Source: txt/genealogiesoffam00bond.txt, grep `MARCH\.`.
Confidence: CONFIRMED. The tree's observation was exactly right — Watertown's only two Susanna Marches are the wife married in 1734 and her daughter aged six in 1748, and neither can be the bride. The family was warned out of Cambridge in 1741/2, i.e. it was already moving. Whether the Sutton Susanna is connected to the Watertown Marches is unproved; there are no March births in the Sutton VR before 1783, so the family arrived in Sutton grown.

---

### 6. THOMAS NELSON of Rowley, arr. Dec 1638 — PARTIAL (and a substantial new lead)

Claim A — the circulating English pedigree has nothing behind it in any printed authority I can read. Savage's whole entry:
Quote: "THOMAS, Rowley 1638, prob. arr. that yr. freem. 23 May 1639, rep. 1641 ; brot. from Eng. Philip, and Thomas, and by w. Joanna had Mercy, and Samuel, went home in 1647 or 8, as we learn from his will, made in contemplat. of the voyage so early as 24 Dec. 1645, with codic. made in Eng. designing to return hither, 6 Aug. 1648, wherein his uncle, Rich. Dummer and Gov. Bellingham have trusts as excors. and also care of the ch. Abst. is in the Geneal. Reg. III. 267. I suppose he d. bef. coming back."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/genealogicaldic03savarich.txt, grep `NELSON, `.
Gage's whole statement of his origin is that he was among those who "came but from England with Mr. Rogers", and his death notice is "Mr. Thomas Nelson, May 23, 1639, Aug. 1648, in England."
Source: txt/historyofrowleya00gage.txt, grep `Nelson`.
Confidence: CONFIRMED that no parentage is on record in Savage or Gage.

Claim B — **I read the will Savage cites, and it corrects him on a point that matters.** Savage calls Richard Dummer Thomas Nelson's "uncle"; the English codicil of 1648 says Dummer was his **wife's** uncle. So Joan/Joanna Nelson was a niece of Richard Dummer of Newbury — a real, documented, hitherto-unexploited anchor into a well-studied Hampshire family.
Quote (will, 24 Dec. 1645): "Thomas Nelson of Rowley in the County of Essex (in N. England) being called now to make a voyadge into Ould England, give to beloved wife Joan, my Mill & Millshouse in Rowley... My will is that Ri: Bellingham, Esq., & my honoured vnele [uncle] Richard Dumer, gent. shall haue the education of my son Phillip Nelson & Thomas Nelson. Wife & vncle Richard Dumer shall have the educa- tion of my dau. Mercy & the other child my wife is wall [withall]... To son Phillip ten pound w[hi]ch was giuen him by my Aunt Kath- erine Witham, & his plate marked with his own name P. N:"
Quote (codicil, England, 6 Aug. 1648): "These are to certifie all whom it any waies may concerne, that I Thomas Nelson, about to returne to Rowlowe in New England, being at present sick, con- firm my last will made in New England w[ith] **my wiues vncle** M[r] Richard Dumer, only w[ith] the addition of these provisions that my youngest child Samuel Nelson, being borne since that will was made..."
Witnesses to the codicil: "Henry Jacie alias Jesse [Henry Jessey, the London minister] / Daniel Elly his marke / Sarah Appleyard her marke".
Source: txt/sim_new-england-historical-and-genealogical-register_1849-07_3_3.txt (NEHGR vol. 3 no. 3, July 1849, "Abstracts of the Earliest Wills", pp. 267–8 — the abstract Savage cites), grep `Nelson`.
Confidence: CONFIRMED for the text; **LIKELY** that Joan Nelson was a Dummer niece (the two documents between them make "uncle" unambiguous, and the 1648 one is the later and more precise). Thomas Nelson's own parents: NOT FOUND. His one recorded blood kinswoman is "my Aunt Katherine Witham".
**For the operator:** the productive lines are (a) Richard Dummer of Bishopstoke, Hants. and his siblings' daughters, for Joan; (b) a Katherine Witham, aunt. Both require English records this container cannot reach. Note also the tension with the Yorkshire story: Nelson's documented kin network is southern-English, not Yorkshire, even though he travelled with the Yorkshire company and Ezekiel Rogers was an overseer of his will.

Claim C — why no baptism can be produced for any of the Rogers company (applies to items 6, 7 and 8):
Quote: "The records of this parish do not date back of 163S [1638], the time that Rev. Ezekiel Rogers emigrated to America with twenty families and settled on the north shore of Massachusetts Bay, naming their colony \" Rowley,\" in honor of their former English home."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/tenneyfamilyorde00tenn.txt (*The Tenney Family*, 1891, "Our English Home"), grep `Yorkshire`.
Confidence: CONFIRMED. **This is the single most useful sourced negative in the whole batch** — the Rowley, East Riding, registers do not survive before the emigration, so any pedigree asserting a Rowley-Yorkshire baptism for a 1638 emigrant is asserting what the registers cannot supply.

---

### 7. THOMAS DICKINSON of Rowley, wife JENET — PARTIAL (Yorkshire birthplace: no record behind it — REFUTED as a sourced claim)

Claim A — Savage's entire article on him, parents and wife both absent:
Quote: "THOMAS, Rowley 1643, d. 1662, leav. James, and four ds."
Source: essex/genealogicaldic02savarich.txt, grep `DICKINSON, [A-Z]` → read the whole article. The only other Rowley entry is "JAMES, Rowley, s. of Thomas, freem. 1684, by w. Rebecca had Thomas, b. 1666 ; John, 1672 ; James, 1678; Samuel, 1681; Ivory, 1684; beside four ds."
Confidence: CONFIRMED. Savage gives him no English origin whatever — not Yorkshire, not anywhere. Savage names no wife; the Rowley record does.

Claim B — Jenet is confirmed from the Rowley vital records, with five children:
Quote: "Martha, d. Thomas and Jennet, 9: 12m: 1648. Mary, d. Thomas and Jennet, 27: 7m: 1642. ... [Mercy (Dickenson), d. Thomas and Jenet, —: 8m: 1646. different ink.] ... [Sarah (Dickanson), d. Thomas and Jenet, Oct. 18, 1644. different ink.] ... Thomas (Dickanson), s. Thomas and Jenet, 26: 8m: 1655."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/vitalrecordsofro00rowl.txt, grep `Jenet|Jennett|Jennet`.
Confidence: CONFIRMED.

Claim C — the refutation. The Rowley record begins in 1642; Savage's "leav. James" plus James's being a freeman in 1684 put James's birth before the Rowley records open, i.e. the couple were married in England and brought a child. But no record of the marriage, the child's baptism, or either parent's origin exists, because (see 6C) the Rowley, Yorkshire registers do not survive before 1638. Gage, who lists the men who "came but from England with Mr. Rogers", **does not include Dickinson in that list at all**:
Quote: "There is little doubt, however, that James Barkar, Thomas Barkar, Matthew Boyes, Jane Brocklebank, Edward Carleton, Hugh Chaplin, John Haseltine, Rob- ert Haseltine, Joseph Jewett, Maximilian Jewett, Fran- cis Lambert, Thomas Mighill, Thomas Nelson, Thomas Palmer, Francis Parrot, John Spofford, and Thomas Tenney, were among them."
Source: txt/historyofrowleya00gage.txt, grep `from Yorkshire`.
Confidence: CONFIRMED as a negative. **Record as: English origin unknown; the Yorkshire birthplace in circulation is unsupported by Savage, by Gage, or by the Rowley records, and Gage does not even place Dickinson in the Rogers company.** (He first appears at Rowley 1643 and was dead by 1662; "Jenet" is a Scots/northern form, which is suggestive and nothing more.)
Useful descent datum for the tree, which joins this family to item 9: "118.- IV.- 46. DANIEL TENNEY, born in Rowley, Mass., 22 May, 1721 ... married in Rowley 16 March, 1742, Rebecca Dickinson, daughter of Samuel and Ruth ( ) Dickinson of Rowley. She was born 22 January, 1719, and received property by will of her father, proved 14 March, 1757. (Essex Probate, 34: 136-7.)" (essex/tenneyfamilyorde00tenn.txt).

---

### 8. THOMAS TENNEY, b. c. 1614, and wife ANN — ANSWERED (the "Parrat" surname is REFUTED, and I can show exactly how the error arose)

Claim A — the standard Tenney genealogy writes Ann's surname as a blank.
Quote: "THOMAS TENNEY, a member of the Reverend Ezekiel Rogers' com- pany from Yorkshire, England, arrived at Salem, Mass., in December, 1638, and settled at Rowley, Mass., in April, 1639. (Gage's Hist. Rowley.) In a deposition taken at Ipswich, Mass., 4 May, 1680, Mr. Tenney testifies in relation to an ox pasture in Rowley, and at that date he gave his age as about sixty-six years. (Ipswich Deeds, 4: 329.) This would have made him twenty-four years old when he emigrated to America with his wife Ann, who was mentioned in the will of Deacon Thomas Mighill of Rowley, Mass., as \"sister Ann Tenney.\" (Early Settlers of Rowley.) The said will was dated 11 June, 1654. Mrs. Tenney was buried 26 September, 1657."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/tenneyfamilyorde00tenn.txt (M. J. Tenney, *The Tenney Family*, Boston 1891 — this is the 1891 printing of the book the tree calls "the 1904 Tenney genealogy"; the 1904 is the enlarged reissue of the same text), grep `GENERATION I.`.
And in the son's entry the device is explicit: "DEACON JOHN TENNEY, born in Rowley, Mass., 14 December, 1640, son of Thomas and Ann( ) Tenney".
Confidence: CONFIRMED. The genealogy does **not** support "Parrat". Note also that the only evidence of Ann's existence beyond the children is Mighill's 1654 will calling her "sister Ann Tenney" — a church usage, not necessarily kinship.

Claim B — **the mechanism of the error, which is worth writing into the tree so it is not re-imported.** "Parrat" belongs to two *other* women in this family, one generation apart:
Quote (second wife): "He married 24 February, 1658, his second wife, Elizabeth, widow of Francis Par- rat of Rowley. It does not appear that they had children."
and the 1661 commonage survey, quoted in the same entry: "To Elizabeth Tenney allias parrat, as belonging to francis parrat's two two Acre lot, seaven gates vnsold 7 Gates."
Quote (daughter-in-law): "married in Rowley 26 February, 1663, Mercy Parrat, daughter of Francis and Elizabeth ( ) Parrat of Rowley."
Source: as above.
Confidence: CONFIRMED. Thomas Tenney's *second* wife was the widow Parrat and his *son's* wife was a Parrat daughter. "Ann Parrat" is a collapse of those two into the first wife. It is a double conflation, and demonstrably wrong: Ann was buried 26 Sept. 1657 and Thomas married the widow Parrat 24 Feb. 1658.

Claim C — English parish of origin: NOT FOUND, and demonstrably not findable from the Rowley registers.
Quote: "Our English home was Rowley, on the Yorkshire Wolds, in the East Riding ... **The records of this parish do not date back of 163S, the time that Rev. Ezekiel Rogers emigrated to America** with twenty families ... Thomas Tenney and his wife Ann formed one family of this company. In the absence of records it is quite reasonable to suppose they sailed from Hull, a seaport only ten miles distant from the parish to which they belonged, as we have seen."
Source: as above, grep `Yorkshire`.
Confidence: CONFIRMED as a negative. The family genealogist, writing after correspondence with the rector of Rowley, Yorks., states that the registers do not reach back to the emigration. No baptism for Thomas Tenney can therefore be produced from Rowley parish, and the book offers none. His age is fixed only by his own 1680 deposition ("about sixty-six" → b. c. 1614), which the tree already has right.

---

### 9. PRISCILLA, first wife of Daniel Tenney, mother of the Daniel b. 1721 — ANSWERED (exact quote, as requested)

Quote: "46.- III.- 7. DANIEL TENNEY, born in Rowley, Mass., 2 March, 1689-90, son of Daniel and Elizabeth (Stickney) Tenney; **married Priscilla , whose birth, parentage, and date of death, the compiler has failed to find.** Resi- dence, Bradford, where they \"were admitted to full communion\" of the First Church, 1 November. (Church Manual.) He married, 2 January, 1721-22, his second wife, Elizabeth Bailey of Newbury, Mass., by John Dummer, Esq. (Town Record.)"
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/tenneyfamilyorde00tenn.txt, grep `Priscilla`.
Confidence: CONFIRMED. The family genealogist is explicit, exactly as the tree says.

The attribution to her of the Daniel b. 1721 is also explicit twice over:
Quote: "118.- IV.- 46. DANIEL TENNEY, born in Rowley, Mass., 22 May, 1721, **son of Dan- iel and Priscilla ( ) Tenney** ; married in Rowley 16 March, 1742, Rebecca Dickinson..."
Quote: "119.- IV.- 46. STEPHEN TENNEY, who was baptized 28 October, 1722, in Byfield parish, Rowley, Mass., **son of Daniel and Priscilla ( ) Tenney**..."
Source: as above.
Confidence: CONFIRMED. The book assigns to Priscilla the children Priscilla (b. 1 Aug. 1714), Richard (28 Mar. 1716), Bethiah (22 Mar. 1718), Sarah (19 Sept. 1719), Daniel (22 May 1721) and Stephen (bp. 28 Oct. 1722, Byfield), and to the second wife Elizabeth Bailey (m. 2 Jan. 1721-22) only Nathaniel (29 Jan. 1723-4). One small oddity to flag: Stephen is placed under the first wife although his baptism (Oct. 1722) falls after the second marriage (Jan. 1721-2) — most likely a late baptism of a child born before his mother's death, since the book gives Stephen a baptism date but no birth date, but the book does not explain it. Priscilla's death date is not given. Daniel b. 22 May 1721 is unaffected: he is attributed to Priscilla explicitly and his birth precedes the second marriage.

---

### 10. EDMUND BRIDGES SR. of Lynn and wife ALICE — PARTIAL

Claim A — Savage's whole account of his origin is a passenger-list line; no parents, no parish.
Quote: "BRIDGES, EDMUND, Lynn, came in the James from London, 1635, aged 23, freem. 7 Sept. 1639, had by first w. Alice, Edmund, b. a. 1637; John; and perhaps by sec. w. Eliz. at Rowley had Mehitable, 26 Mar. 1641; Bethia; Obadiah, a. 1646; Faith; Hackaliah, wh. was lost at sea, a. 1671 ; and Josiah ; his w. d. Dec. 1664, at Ipswich; and by third w. m. 6 Apr. 1665, Mary Littlehale, prob. wid. of Richard, may have had Mary, and he d. 13 Jan. 1685, in his will nam. w. Mary, and ch. John, Josiah, Faith Black, Bethia, and Mary. Bethia m. 26 Oct. 1669, Joseph Peabody. **Perhaps the London custom ho. gives Bridges, tho. on Col. rec. it is only a monosyl.**"
Source: essex/genealogicaldic01savarich.txt, grep `BRIDGES, EDMUND`.
Confidence: CONFIRMED. So: b. c. 1612; came in the *James* from London in 1635 aged 23; wife Alice is known only as the mother of Edmund and John and is given no surname. Savage's closing remark is that even the *spelling* of the name differs between the London customs house and the colony records.

Claim B — Savage is openly sceptical of the only printed Bridges pedigree, and that pedigree is not recoverable as text.
Quote: "JOHN, Andover, s. of Edmund the first, m. 5 Dec. 1666, Sarah, d. of James How of Ipswich, **if the pedigree of Bridges, in Geneal. Reg. VIII. 252, be right.**"
Source: as above.
I located that citation: NEHGR vol. 8 (1854) indexes "Bridges, 2.52" under "Genealogies of —", and the page itself carries only the caption "PEDIGREE OF BRIDGES. 252" with no text following — it was printed as an engraved chart/plate, so the OCR holds nothing.
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/nehgr8_newenglandhistor008wate.txt, greps `BRIDGES`, `PEDIGREE OF BRIDGES`.
Confidence: CONFIRMED as a negative. **Record English origin as unknown.** Next step is the *James* 1635 passenger list in Hotten/Drake (which gives only age and port) and the NEHGR 8:252 plate as an image — I can fetch the page scan if wanted, but the text route is closed.

Context that ties this item to 11 and 12 (from the Essex abstracts, NEHGR vol. 8):
Quote: "Towne.— William, d. 1672, leaving three sons ; Edmund, Jacob, and Joseph ; da. Rebecca m. Francis Nourse, Mary m. [Isaac] Esty, Sarah m. [Edmund] Bridges, [m. 2d Peter Cloyes] (These females in 1692 were accused of witchcraft.)"
Source: essex/nehgr8_newenglandhistor008wate.txt, grep `Hackaliah|BRIDGES`.
And Savage: "EDMUND, Topsfield, s. of the preced. m. 11 Jan. 1660, Sarah, d. of William Towne, had Edmund, b. 4 Oct. foil.; Benjamin, 2 Jan. 1665; Mary, Apr. 1667; rem. to Salem, there had Hannah, 9 June 1669; and Caleb, 3 June 1677; and d. a. 1682. His wid. m. Peter Cloyes, and barely escap. with life in the witchcraft delus."

---

### 11. WILLIAM TOWNE c.1600–1672 and JOANNA BLESSING — PARTIAL (the standard authority says the parentage is unknown, in terms)

Claim A — **the explicit sourced negative.**
Quote: "We now come to William Towne, the Anglo-American progenitor of descendants who have settled in a majority of the States of the American Union. **Of his birthplace or parentage we know nothing positively**, though he may have come from the County of Lincoln, in England, and may have been the son of Richard and Ann Towne, of Braceby."
and, as a heading two pages later: "William Towne, of Salem, Mass., 1640; **supposed** son of Richard Towne, of Braceby, Eng. From N.E. Gen. Reg. Vol. XXI, p. 12-15. **The earliest positive information we have relative to him is at Yarmouth, Norfolk Co.**"
Source: txt/townefamilymemor00hubb.txt (Edwin Hubbard, *The Towne Family Memorial*, Chicago 1880 — compiled from W. B. Towne's NEHGR xx–xxi articles and from the compiler's own visit to Great Yarmouth), grep `parentage`.
Confidence: CONFIRMED as a negative. This is the family's own standard printed authority, written after on-site research at St Nicholas, Great Yarmouth, and it declines to name his parents.

Claim B — the marriage itself, which the tree has, is confirmed from the register:
Quote: "In this church, founded in A.D. 1123, dedicated to St. Nicholas in 1251, and still retaining the name, were mar- ried, March 25, 1620, WILLIAM TOWNE and JOANNA BLESSING, and here their first six children were baptised."
Source: as above, grep `Blessing`.
Confidence: CONFIRMED.

Claim C — the Braceby hypothesis, and why I would not promote it. Hubbard prints the will of Ann Towne of Braceby, Lincs., 10 Dec. 1629, proved 10 May 1630, which does name a son William as residuary legatee and executor:
Quote: "All the rest of my goods & Chattles my debts & legacies be- inge payde my funerall & testam[en]t expenses discharged I give them to my sonne William Towne, my sonne whom I make & ordayne full executo[r] of this my last will & tes- tam[en]t."
Source: as above, grep `In the name of God Amen. I Ann Towne`.
Confidence: SPECULATIVE, and I would record it only as a flagged hypothesis. The will's other legatees are son Edward, daughters Elizabeth Phillip, Hellen Oxman, Prudence Walton, Ann Armestone, Katherine Towne, Mary Towne, Margery Towne, and grandchildren Ellen Towne, Leonard Towne, Katheren Phillip — **none of the six Yarmouth-baptised children appears among the grandchildren**, and an executor resident in Lincolnshire in Dec. 1629 sits awkwardly with a man then raising a family 100 miles away at Great Yarmouth. Hubbard himself says only "may have been". Nothing read here connects the two men.

Claim D — **Joanna Blessing's parents: not found, and not discussed.** Hubbard's Part One traces the *Towne* surname in England from 1274 and says nothing whatever about the Blessing family; the name appears in his book only in the compound "William and Joanna (Blessing) Towne". Searched txt/townefamilymemor00hubb.txt, txt/townefamilyfamil00np.txt and txt/townefamily00fend.txt for `Blessing`; every hit is that compound or an unrelated use of the ordinary word.
Confidence: CONFIRMED as a negative. The Yarmouth St Nicholas registers (which Hubbard consulted) are the place to look for a Blessing baptism; they are not reachable from here.

---

### 12. SAMUEL BARTON, c.1664–1732 — ANSWERED (sourced negative, and the negative is unusually clean)

Claim A — **his first appearance in any record is the witchcraft testimony itself**; the Oxford historian says so in so many words, and gives his wife only tentatively.
Quote: "BARTON, SAMUEL, first record of, in court at Salem as witness in a witchcraft trial, w. Hannah, **perhaps** dau. of Edmund Bridges, Jr., of Salem. Samuel Barton was warned against settlement, June, 1693, at Watertown. [Bond]. Mr. Temple says he was of Framingham in 1699 and perhaps earlier. His children were recorded there although it is thought the eldest two were b. elsewhere. He bought 1716 the Eliott grist-mill in Ox., dismissed from Framingham church to Ox. 15 Jan., 1724. He d. 12 Sept., 1732, she d. 13 March, 1727. He gave in his will all his lands and movable estate to his son Caleb."
Source: /tmp/claude-0/s/325153247784/scratchpad/essex/oxford.txt (Daniels, *History of Oxford*, Barton genealogy, p. ~389 — the authority for Clara Barton's own line), grep `Samuel Barton`.
Confidence: CONFIRMED as a negative. "First record of, in court at Salem as witness in a witchcraft trial" is precisely the statement the tree wants: there is no baptism, no parentage, nothing earlier. Daniels also credits the Barton material to a specialist: "We are indebted for much of the ... Barton family to Lieut. B. B. Vassall of Worcester, who has made a study of the subject."

Claim B — corroborating negatives.
- Savage has no Samuel Barton of Salem at all. His whole Salem Barton entry is: "MATTHEW, Salem, by w. Sarah had Matthew, b. 1682." (essex/genealogicaldic01savarich.txt, grep `BARTON, ` → whole article read.) Savage's other Bartons are Rhode Island (Rufus, Benjamin of Warwick) and the Boston/Salem ropemaker James and his physician son John — none fits.
- The printed Salem vital records contain **no** Barton births before 1700 (searched /tmp/claude-0/s/325153247784/scratchpad/vr/vitalrecordsofsabyu02sale.txt, grep `BARTON,`; every Barton is 19th-century).
Confidence: CONFIRMED.

Claim C — his place in the cluster, which is why these twelve people belong together. His own mill and his children are documented:
Quote: "In June, 1716, Provender sold the lot and one-fourth of the mill to Samuel Barton, who settled there and died in 1732. His sons Caleb and Joshua, in 1733, sold their interests to Jacob Cummings."
Children, per Daniels: Samuel (b. 8 Oct. 1691), Mercy (22 May 1694), Joshua (24 Dec. 1697), Elisha (22 Apr. 1701), Caleb (9 Feb. 1705, at Framingham), Jedediah (18 Sept. 1707), Mehetable (22 Aug. 1710), Edmund (5 Aug. 1714).
Source: essex/oxford.txt.
Confidence: CONFIRMED. Note the son named **Edmund** — consistent with, and mild support for, Daniels' "perhaps dau. of Edmund Bridges, Jr."; and Caleb Barton is the man who married Susanna March of Sutton in 1748 (item 5). So items 5, 10, 11 and 12 are one family knot: Samuel Barton's wife Hannah Bridges was (probably) a granddaughter of Edmund Bridges Sr. (item 10) and of William Towne (item 11) through Edmund Bridges Jr. and Sarah Towne — which is also why Samuel Barton testified in 1692: the accused Rebecca Nurse, Mary Esty and Sarah Cloyce were his wife's great-aunts.
**For the operator:** record Samuel Barton's parentage as unknown on Daniels' authority. The research step that would break it is Essex County quarterly court files c. 1680–93 (where a young man of 28 giving evidence usually turns up as a servant or apprentice in someone's household) — not available here.

---

## Negative results worth recording as such
- Blodgette, *Early Settlers of Rowley*: **not readable in this container** (lending-restricted on archive.org; both local copies are 401 stubs). Items 6, 7 and 8 would all be improved by it.
- NEHGR 8:252 "Pedigree of Bridges": printed as a plate; no OCR text exists. Savage distrusted it anyway.
- Bond, *Watertown*: has no Twist family (one line, an adult owning the covenant in 1702) and no Thomas family article; his Jennison parents are simply absent.
- Savage: no parentage for Robert or William Jennison, Thomas Nelson, Thomas Dickinson, Edmund Bridges, or any Samuel Barton of Salem.
- Salem VR: no Barton birth before 1700; no Martha Twist baptism, though a Martha Twist of Salem demonstrably existed.
- Sutton VR: no Blanchard births recorded at all, though Benedict's register prints them from another source.
