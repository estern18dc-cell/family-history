# ULSTER & SCOTTISH ORIGINS — findings
Working dir: /tmp/claude-0/s/325153247784/scratchpad/night/ulster

**Summary: 7 attempted — 1 substantially ANSWERED (6), 4 PARTIAL (1, 3, 5, 7), 2 DEAD (2, 4).**

Methods that worked: PRONI **Name Search** (https://apps.proni.gov.uk/ProniNames_IE/SearchPage.aspx)
and PRONI **eCatalogue** (https://apps.proni.gov.uk/eCatNI_IE/SearchPage.aspx), both driven with
headless Chromium (scripts pq.js, ec.js, ecd.js, ecp.js in this directory; plain curl is rejected by
the PRONI WAF — "Request Rejected ... support ID"). archive.org djvu.txt downloads are in ./dl.

Blocked / dead ends (do not retry): logainm.ie (altcha captcha), townlands.ie ("the search function
on Townlands.ie doesn't work anymore"), griffiths.librariesireland.ie (403 Forbidden),
census.nationalarchives.ie (connection reset), epdf.pub and dokumen.pub (proxy 502),
api.wikitree.com (HTTP 429 "Limit exceeded"), ScotlandsPeople — quote: "You will need to be logged
into your account or register in order to search Scotland's Peoples records."
(https://www.scotlandspeople.gov.uk/search-records). So the brief's hope that SP index searches are
free is not true in this container.

---

### 1. ALEXANDER THOMPSON b. c.1739, Shankill (Lurgan), Co. Armagh — PARTIAL

**Claim A (register coverage).** The Shankill/Lurgan Church of Ireland register exists and covers
both his own baptism and his children's; it is not online, but PRONI holds digital copies.
Quote: "CR1/135/1/1/1 - Combined baptism, marriage, burial and vestry book (baptisms, 1681-1768;
marriages, 1676-1767; burials, 1675-1758 and vestry, 1672-1725), 1672-1768."
and "CR1/135/1/1/2 - Combined baptism, marriage, burial register (baptisms, 1768-1824; marriages,
1768-1824 and burials, 1767-1824), 1767-1824."
Source: PRONI eCatalogue, record CR1/135 "Shankill Parish Church, Lurgan, Co Armagh", dates
1672-1858; found with ecd.js searching PRONI Reference "CR1/135".
Confidence: CONFIRMED.

**Claim B (candidate father).** The 1740 Protestant Householders' return for the Lurgan/Shankill area
lists exactly one Alexander Thompson, plus three other Thompsons and three Thomsons.
Quotes (PRONI Name Search detail pages, verbatim field values):
 - "Surname : Thompson / Forename : Alexander / Parish : Lurgan / Barony : Onelland / County : Armagh"
 - "Surname : Thompson / Forename : James / Parish : Lurgan / Barony : Onelland / County : Armagh"
 - "Surname : Thompson / Forename : William / Parish : Lurgan / Barony : Onelland / County : Armagh"
 - "Surname : Thompson / Forename : Charles / Parish : Shankill / Barony : Onelland / County : Armagh"
 - result rows: "Thomson | David | Shankill | 1740 Protestant Householders" and
   "Thomson | Robert | Shankill | 1740 Protestant Householders"
Source: PRONI Name Search, index "1740 Protestant Householders"; found by searching
Surname=Thompson, Location=Lurgan; Surname=Thompson, Location=Shankill; Surname=Thomson,
Location=Shankill. (The index files the Lurgan town return and the Shankill parish return under
separate "Parish" headings although Shankill *is* the parish of Lurgan.)
Confidence: CONFIRMED that these six men were householders there in 1740; **SPECULATIVE** that the
Alexander of 1740 is the father of the Alexander b. c.1739 — it is a naming-pattern inference only.
Note the originals are gone: "The original documents referred to in this index DO NOT exist. No
further information, other than that recorded above, has survived."

**Negative (1766).** The 1766 religious census for Shankill does not survive as a householder list —
only the incumbent is indexed: "Surname : Ford / Forename : Arthur, Rev / Parish : Shankill /
County : Armagh and Down / Religion : Established Church ... The original documents referred to in
this index DO NOT exist." Found by searching Surname=Ford, Forename=Arthur, Location=Shankill.
Confidence: CONFIRMED (negative).

**Negative (Quaker).** PRONI's eCatalogue returns no Lurgan Society of Friends register series
(search words "Lurgan Society of Friends registers" → two irrelevant hits, DIORC/3/1 and MIC500/23).
Lurgan Quaker registers are not at PRONI; they would have to be sought at the Friends' Historical
Library. Confidence: CONFIRMED (negative, for PRONI only).

**Negative (wills).** No Alexander Thompson will or administration bond for Shankill/Lurgan/Dromore
diocese: a search of Surname=Thompson, Forename=Alexander with no location returns 17 records, none
of them in Dromore diocese or at Lurgan (Ballynan, Ballyworkan, Cumber, Newtown, Ballybrain,
Ballykillear, Ballynascreen, Maghera, Ahoghill, Lurgan[1740], Derryloran, Artrea, Comber,
Ballycarrongarron). Confidence: CONFIRMED (negative).

**Verdict:** his baptism is testable, but only in the register itself (PRONI CR1/135/1/1/1,
baptisms 1681-1768, digital copy available at PRONI). Nothing online names his parents.

---

### 2. SARAH TALBOT d. 1839, of Loughgall, Co. Armagh — DEAD

**Negative 1.** There is no Talbot of Loughgall in any of PRONI's four pre-1858 name indexes.
Searching Surname=Talbot, Location=Loughgall returns: "No records were found / Please modify
selection criteria". Searching Surname=Talbot with no location returns 17 records in all of
Ireland, of which the only Armagh one is "Talbot | Western | Black's Island, Annaghmore |
Pre-1858 Wills and Admons"; the rest are Wexford, Dublin & Wicklow, Belfast, Middlesex and one
Kilmore-diocese entry ("Talbot | Ephraim | Lislea ... Occupation : Gent ... Date : Will 1793
Probate 1796"). Confidence: CONFIRMED (negative).

**Negative 2.** The 1766 religious census for Loughgall does not survive as a list of inhabitants.
A search of Location=Loughgall returns 53 records, of which 52 are "Pre-1858 Wills and Admons" and
exactly one is the 1766 census — the incumbent alone:
Quote: "Index : 1766 Religious Census / Surname : Johnston / Forename : Robert, Rev / Parish :
Loughgall / County : Armagh / Religion : Established Church / Original Documents : The original
documents referred to in this index DO NOT exist. No further information, other than that recorded
above, has survived."
Source: PRONI Name Search; found by Location=Loughgall then Surname=Johnston, Forename=Robert,
Location=Loughgall. Confidence: CONFIRMED (negative).

**Negative 3.** PRONI's eCatalogue holds no Church of Ireland register series for Loughgall parish.
Paging all 19 "Loughgall" hits gives school, horticultural, coroner, poor-law-guardian, electoral
and freeholder records only — the two freeholder returns are ARM/5/2/5 (1813-1820) and ARM/5/2/17
(1832), both far too late for a woman who left in 1790. No CR1/ series appears, and the search
words "Loughgall" + PRONI Reference "CR1" returns "No records were found".
Confidence: CONFIRMED (negative).

**Verdict:** her parentage cannot be tested from anything free and online. No Talbot is recorded at
Loughgall in the 1740 householders, the 1766 census, the 1775 dissenters' petitions or the pre-1858
diocesan will indexes, and PRONI has no Loughgall parish register to search.

---

### 3. ALEXANDER THOMSON 1722-1800, sailed Greenock July 1771 — PARTIAL

**Claim A (the voyage, independently confirmed in print, twice).**
Quote: "This man was Al- exander Thomson. Sailing with his family from Greenock, Scotland, in July,
1771, he arrived at Boston, September 10 following. A Scotch colony was being planned at this time
for C^edonia County, Vt. , while numerous others of that nationality were settling in the Carolinas.
He considered the incipient settlements of the valley of Kittatinny the most inviting locality, and
I'emoved thither in 1773, purchasing 500 acres of land, embracing the site of the village of
Scotland."
Source: archive.org `historyoffrankli00bate_0` (History of Franklin County, Pennsylvania, 1887),
found by grepping "Renfrew" and then "Greenock"/"Thomson" over the normalised text.
Quote: "He was a Scotchman, and sailed from Greenoch in July, 1 77 1, and arrived in Boston,
September 10, 1 77 1- ... He considered the valley of the Kittatinny the most inviting, and removed
thither in 1773, purchasing five hundred acres of land, embracing the site of the present village of
Scotland."
Source: archive.org `historyofreforme00glas` (W. M. Glasgow, History of the Reformed Presbyterian
Church in America, 1888, p.264-5), found by grepping "Alexander Thomson".
Also: "The place was first settled by the Thomsons and ToiTences. ... Alexander Thomson came from
Scotland in 1772 and purchased the place now the property of S. Garver." (same Franklin Co. history,
SCOTLAND village section; note the year there is 1772, contradicting 1771/1773 elsewhere in the same
book). Confidence: CONFIRMED for Greenock, July 1771, Boston 10 Sept 1771, 500 acres, Scotland
village, Franklin Co. Pa.; he was a Reformed Presbyterian (Covenanter) and the Covenanter General
Meeting for Franklin and Cumberland counties met in his house.

**Claim B (Corstorphine — TEST FAILED).** No source found anywhere in this run connects him with
Corstorphine. Corstorphine does not occur in the Franklin County history, the Reformed Presbyterian
history, the Kittochtinny Historical Society papers (vols 1-4 + magazine) or Graham's *Colonists
from Scotland*. Confidence: the Corstorphine association is UNSUPPORTED (not positively disproved,
but nothing in print found tying him to it).

**Claim C (where he actually came from).** Secondary and web sources consistently put him at
**Corkerhill, near Glasgow / a farm near Paisley**, not Corstorphine. Quote (web page, not a printed
authority): "Hook quotes Alexander Thomson, a farmer near Paisley who sailed from Greenock in the
*Friendship* in July 1771 with his wife and twelve children" and "The Paisley farmer Alexander
Thomson sails from Greenock with his wife and twelve children; his letters home are printed in
Glasgow in 1774 as *News from America*."
Source: https://scottishinventions.com/shadow/the-long-emigration , fetched directly.
Barbara DeWolfe's *Discoveries of America* (1997), which reprints *News from America* at p.108, is
reported by search snippets to describe him as "a 49-year-old farmer in Corkerhill, near Glasgow,
Scotland" and to say he was buried at Rocky Spring Presbyterian Church near Chambersburg — **but I
could not obtain DeWolfe's text to quote it** (Google Books, HathiTrust, epdf.pub and dokumen.pub
are all blocked here, JSTOR 26402156 is paywalled, and no copy of the 1774 pamphlet is on
archive.org: a metadata search on title "news from america" returns only a 2017 tweet and a 2007
Russian news broadcast).
Confidence: LIKELY (Corkerhill / Paisley-Glasgow area, which is in Renfrewshire-Lanarkshire, NOT
Edinburghshire) — but I will not state it as found, because I cannot quote a source I actually read
for the word "Corkerhill". **His parents: not found.** Corkerhill's civil parish (Govan vs Paisley
Abbey vs Eastwood) is also not established; I deliberately did not guess it.

**Collateral find — this links items 3 and 4.** Judge Alexander Thomson of Bedford (the emigrant's
descendant) married Jane Graham of Stoystown, i.e. the Jane Graham of item 4:
Quote: "Judge Thomson was twice married, first to Miss Abbie Blythe, of Bedford, and after her death
to Miss Jane Graham, of Stoystown, Somerset county."
Source: archive.org `historyofbedford0000vari` (History of Bedford, Somerset and Fulton Counties,
1884), found by grepping "Graham". Confidence: CONFIRMED.

---

### 4. GEORGE GRAHAM of Stoystown, Pa., and ELIZABETH SKINNER — DEAD (for Irish origin)

**Claim (corroboration only).** George Graham was Stoystown's first tavern-keeper and was in the
borough by 1805.
Quote: "The first store in Stoystown was kept by Joseph Buck, and the first tavern by George Graham."
Quote (1805 Somerset political declaration signatories): "Somerset, Sept. 11, 1805. John Anewalt,
George Schwartz, Jacob Keffer, Samuel King, Samuel Cremer, George Weimer, Daniel Stoy, Robert
Smiley, James Hertzell, John Hoir, John Mong, Thomas Faith, John McMillen, John Collier, John P.
Finkle, George Graham, Henry Stall, ..."
Source: archive.org `historyofbedford0000vari`, found by grepping "George Graham".
Confidence: CONFIRMED that he was there; nothing about Ireland.

**Negative.** Neither the 1884 Waterman history (`historyofbedford0000vari`) nor the 1906
Blackburn & Welfley history (`historyofbedford0001will`) nor the 1887 Franklin County history
contains any statement of Irish origin for a Graham of Stoystown: grepping "Graham" and filtering
for windows containing "Ireland"/"Irish" yields only a 1750 Little Cove settler named John Graham.
Grepping "Skinner" across both Somerset volumes yields only Samuel Skinner and Nathaniel Skinner of
Bedford town/township (1770s-1780s tax lists, jury lists, 1776 militia) — no Elizabeth, and no
Irish origin. Confidence: CONFIRMED (negative).

**Verdict:** no Irish county, parish or parentage for either George Graham or Elizabeth Skinner.
The only daughter-level corroboration is the Jane Graham marriage quoted under item 3.

---

### 5. JOHN HOUSTON of Pequea Valley, Lancaster Co., Pa. — PARTIAL, and the printed authorities conflict

**Claim A (the Ulster county is NOT narrowed in print).** The standard Lancaster County account
names four possible counties and commits to none.
Quote: "The Houstons of Lancaster County are of Scotch- Irish descent. ... From existing evidence it
appears that the younger sons of the original family left Scotland for the north of Ireland early in
the seventeenth century. We now find them scattered through the counties of Donegal, Londonderry,
Antrim, and Tyrone, from whence came the first of the Houstons of Lancaster County, Pa., be- tween
1725 and 1730. ... The fiimily remain- ing in Lancaster County are the descendants of John Houston,
who had six sons and two daugliters, all born at the farm in Pequea Valley, immediately facing Gap
Station, on the Pennsylvania Railroad. The sons were Daniel, Dr. John, William, James, Thomas, and
Samuel."
Source: archive.org `historyoflancast02elli` (Ellis & Evans, History of Lancaster County, 1883,
"THE HOUSTON FAMILY", p.589-90), found by grepping "Houston" and filtering for windows containing
"Pequea"/"Ireland". Confidence: CONFIRMED that this is all the 1883 history says — it gives no
single county and no parents. It does date the family in Pequea before 1743: "Dr. John Houston, the
second son, was born at Pequea in 1743."

**Claim B — CAUTION, a conflicting printed account.** The 1872 Lancaster biographical history makes
the Pequea/Gap immigrant **Samuel**, not John, and brings him from **Scotland about 1769**, not from
Ulster in 1725-30.
Quote: "HOUSTON, Samjjel, one of the early settlers in Lancas- ter county, emigrated from Scotland
to America with five sons, prior to the Eevolution. He purchased a large body of land in Pequea
valley, a few miles northwest of the Gap."
Quote: "HOUSTON, Samuel, son of the above, was born in Scotland, and removed with his father to this
country about the year 1769."
Source: archive.org `biographicalhist00harr` (Alexander Harris, A Biographical History of Lancaster
County, 1872, p.319-20), found by grepping "Houston".
Confidence: CONFIRMED that the two printed authorities disagree. Either there were two Houston
families at the Gap, or one of the books is wrong. This should be resolved before any Ulster county
is attached to "John Houston the immigrant."

**Negative.** Rupp's 1844 History of Lancaster County mentions Houstons only in 19th-century
subscriber and Methodist-minister lists (grep "Houston" over `historylancas00rupp`); no origin
statement. Confidence: CONFIRMED (negative).

---

### 6. JOHN CHAMBERS of Trenton, and ROSE CRAIG "of Belentopen, parish of Clownish" — ANSWERED (with a correction)

**Correction to the question as posed.** Cooley's 1883 Trenton genealogy does **not** make Rose Craig
the wife of John Chambers the immigrant. She was the wife of his son Alexander, born in Ireland in
1716 — which also removes the implausible 1677/1720 pairing.
Quote: "John Chambers (1) came from Antrim, North of Ireland, about the year 1730, and settled in
Trenton, New Jersey, where he died, in 1747, aged 70, and is buried in the First Presbyterian church-
yard. He built a mud house on the northeast corner of Second and Quarry streets, (now State and
Willow.) He had sons, David (2); and Alexander (3); and five daughters."
Quote: "Alexander (3), son of John (1), was born in Ireland in 1716, and died in Trenton September
16th, 1798. He continued at the corner of State and Willow, carrying on the trade of turning,
spinning-wheel, and chair-making. ... He mar- ried Rose Crage, who was born at Belentopen, in the
parish of Clownish, within the mile of Monaghan, Ireland, in 1720, and died November 23d, 1780, and
is buried in the yard of the First Presbyterian Church, Trenton."
Source: archive.org `genealogyofearly00cool` (Cooley, Genealogy of Early Settlers in Trenton and
Ewing, 1883, "THE JOHN CHAMBERS FAMILY"), found by grepping "Belentopen|Clownish|Clounish|Clonish".
Confidence: CONFIRMED (as to what the book says). Note also the street names: Second and Quarry,
"now State and Willow" — the question's "State and Willow" is the 1883 name, as expected.

**Claim A — "Clownish" IS Clones, Co. Monaghan. Independently confirmed by PRONI's own index.**
PRONI's pre-1858 will index uses the identical archaic spelling for the parish and glosses it:
Quote (PRONI Name Search result row, verbatim): "Parsons | Katherine | Shankill, Clownish [Clones?]
Parish | Pre-1858 Wills and Admons"
and 26 records in all carry Parish "Clownish", e.g. detail page: "Sub-Index : Clogher Diocesean
Administration Bonds / Surname : Adam / Forename : John / Town or Townland : Stralustran / Parish :
Clownish".
Source: PRONI Name Search, searched Location=Clownish (and Location=Clones, whose location strings
include "Shankill, Clownish [Clones?] Parish"). Clogher is the diocese containing Clones.
Confidence: CONFIRMED. "Clownish" is an attested 17th/18th-century spelling of Clones (Irish
*Cluain Eois*), used in the Clogher diocesan records — exactly the register tradition a Trenton
family Bible would reflect. The brief's alternative, Clontibret, is not supported.

**Claim B — the register DOES reach back to 1720, and is an open typescript.**
Quote: "Title : Typescript copy of baptisms, 1682-1834, ... / Dates : 1682-1845 / Access : Open /
Description : Typescript copy of baptisms, 1682-1834, and marriages, 1682-1845, of Clones Parish
Church, Co. Monaghan."
Source: PRONI eCatalogue, PRONI Reference **CR1/58/1** (parent series CR1/58, "Records of Clones
Parish Church, Co. Monaghan.", 1682-1901, "[See also MIC1/147]"), opened with ecd.js on reference
"CR1/58/1". Confidence: CONFIRMED.
**This is the answer to "see whether the parish records reach back that far": yes.** A baptism of
Rose Craig in 1720 would fall inside PRONI CR1/58/1 (and the microfilm MIC1/147).
By contrast the Presbyterian register is useless for her: "MIC1P/273/1 | 1856-1984 | 1856-1984:
Baptism register of Clones Presbyterian ..." (eCatalogue, search words "Clones Presbyterian
Church") — it does not begin until 1856, so although the family were Presbyterians in Trenton, only
the Church of Ireland register can be tested. Confidence: CONFIRMED.

**Claim C — "Belentopen" is NOT Ballintemple, and I could not resolve it.** There is no townland
called Ballintemple (or anything of that shape) in County Monaghan. The 55 "Ballintemple" entries in
the 1861 General Alphabetical Index fall in Armagh, Carlow, Cavan, Cork, Donegal, Dublin, Fermanagh,
Galway, Kerry, Kildare, Kilkenny, King's Co., Londonderry, Longford, Louth, Mayo, Meath, Queen's
Co., Roscommon, Sligo, Tipperary, Waterford, Wexford and Wicklow — Monaghan does not appear in the
county column for any of them. A fuzzy grep of the whole index for `B[a-z]{1,4}nt[a-z]{0,3}p[a-z]*`
returns only OCR variants of Ballintemple and one "Ballintempan"; there is no "Ballintopen",
"Belentopen" or similar anywhere in Ireland.
Source: archive.org `op1248631-1001` ("General alphabetical index to townlands and towns, parishes
and baronies of Ireland", the 1861 Census index), found by grepping "ballintemple|ballintempan|
ballintoppen|bellantopen" and then the fuzzy pattern above; the county column was read from the
same page-block (lines 49560-49720 of the djvu text).
Confidence: CONFIRMED (negative) — "Belentopen" as printed matches no Irish townland name, so it is
either a family-Bible phonetic spelling of a Clones townland under a different modern form, or a
typesetter's corruption. No Craig/Crage is recorded in the parish of Clownish in any PRONI index
(Surname=Craig, Location=Clownish → no records; Surname=Craig, Location=Monaghan returns only
Drumhilla, Derryrolly, Monaghan town, Drumhillagh, Drumhillock, Balabay and Corlay, all pre-1858
wills). I could not cross-check the townland against Griffith's Valuation because
griffiths.librariesireland.ie returns 403 and logainm.ie and townlands.ie are unusable here.

**Negative (the Chambers side).** Nothing found for John Chambers of Antrim. PRONI Name Search,
Surname=Chambers, Location=Antrim returns 13 records — Andrew (Ahoghill, 1766), Henry and James
(Drumbeg, 1775 dissenters), Mathew and Samuel (Clogh, 1740), "Chambers | Widow | Drummual | 1740
Protestant Householders", and wills at Belfast and Ballymoney. None can be tied to a John Chambers
who left Antrim c.1730 and died at Trenton in 1747 (he was gone before the 1740 return was taken).
Confidence: CONFIRMED (negative).

---

### 7. JOSEPH McCLENDON of Coweta Co., Georgia, "born in Scotland" — PARTIAL (the claim looks like generational drift, not a Scottish birth)

**Claim.** In the compiled McClendon pedigree, the Scottish birth attaches to men born in the 1680s-
1750s, not to anyone born in 1786, and the family is in North Carolina by 1718. Joseph himself is
given a 1751 birth, not 1786.
Quotes (as rendered from the page): "Thomas McClendon, Sr.: born 1683 in Scotland, died 1758 in
Cumberland County, North Carolina."; "Jacob McClendon, Sr.: born 1726 in Edinburg, Scotland, died
1793, a Revolutionary War Soldier, removed to Georgia in 1774, Wilkes County."; "Isaac McClendon:
born 1754 in Scotland, died in Wilkes County, Georgia in 1819."; "Dennis McClendon, Sr.: born 1718
in Perquimans County, Carolina, died 1790 in Anson County, North Carolina."; and for the man in
question: "Joseph McClendon, born 1751, died 1837 in Coweta County, Georgia. He was a Revolutionary
War Soldier; married Olive Blake, born 1794, died 1837."
Source: https://georgiapioneers.com/backend/public/NC/genealogies/mcclendon.html , fetched directly.
Confidence: the *source statements* are CONFIRMED as quoted; the genealogy itself is a compiled
secondary pedigree and is internally incoherent (it marries a man born 1751 to a woman born 1794,
and gives Joseph the same death year as his wife).

**Assessment.** The lineage tradition of a Scottish birth belongs to the immigrant generation
(Thomas Sr. b. 1683, with the family settled in Perquimans Co., N.C. by 1718 and Cumberland and
Anson counties thereafter); it has evidently been copied forward onto later, American-born
McClendons. A Scottish birth in 1786 for a man of this family is therefore **not supported**.
Confidence: LIKELY (refutation by context, not by a record of Joseph's birth).

**Negative — Olive Blake's parents.** Not found. The printed source that would carry it is
*Cowetta County Chronicles for One Hundred Years* (Mary G. Jones & Lily Reynolds, 1928), which
contains a genealogical sketch headed "McClendon-Blake"; archive.org holds only a bookseller stub
for it (identifier `bwb_Y0-BAP-769`, "Coweta Country Chronicles for One Hundred YEars", 1928) with
no scanned text, and `murderincowetaco00barn` is unrelated. No Blake parentage is quotable from
anything reachable here. Confidence: CONFIRMED (negative).

---

## Highest-value next steps for a human at PRONI / with a subscription
1. PRONI **CR1/135/1/1/1** (Shankill, Lurgan: baptisms 1681-1768) — Alexander Thompson's own
   baptism c.1739 and his father's name; then **CR1/135/1/1/2** for the six children 1768+.
2. PRONI **CR1/58/1** (Clones: typescript baptisms 1682-1834, Access Open) and microfilm
   **MIC1/147** — Rose Crage/Craig b. 1720, and the real form of "Belentopen".
3. Barbara DeWolfe, *Discoveries of America* (CUP, 1997), the headnote to *News from America* at
   p.108 — this is where the "Corkerhill, near Glasgow" statement for item 3 comes from; it needs to
   be read and quoted, then checked against Govan/Paisley/Eastwood OPR baptisms 1722 on
   ScotlandsPeople (login required).
4. *Cowetta County Chronicles* (1928), sketch "McClendon-Blake", for Olive Blake's parents.
