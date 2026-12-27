# Ulster-Scots / Irish & Scottish brick walls — night 2

Worked with the `ulster-scots-genealogy` toolkit (cloned at
`/tmp/claude-0/s/325153247784/scratchpad/gas/repo/`), graded by the
`genealogy-gps-research` A/B/C/D scheme. Tree read first from
`/tmp/claude-0/s/325153247784/scratchpad/one/data.js` (PEOPLE, NOTES, NEXT, DEPTH);
nothing in it was edited.

Raw JSON/HTML/OCR for everything below is in this directory
(`/tmp/claude-0/s/325153247784/scratchpad/night2/ulster/`): `deeds_*.json`, `mem_*.json`,
`pw_*.json`, `hg*.json`, `dl/`, `txt/`.

---

## Headline results

1. **Rose Craig's townland is real and I think I have found it.** "Belentopen, in the
   parish of Clownish" is almost certainly **Ballintopin, County Monaghan**, a
   denomination inside the **manor of Clownish (Clones)**. The tree currently records
   that "Belentopen matches no Irish townland at all" — that should change. (Grade **B**.)
2. **John Ellison 1730–1806 is confirmed from a published county history, and he gains a
   documented son.** Evans & Stivers, *A History of Adams County, Ohio* (1900), names him
   exactly, with both dates and the Nixon graveyard burial, as the father of **Andrew
   Ellison, born 1755** — the Manchester pioneer captured by Indians in 1793 and first
   Coroner of Adams County. The same book puts Andrew's son's birth at **"Almah, County
   Tyrone, Ireland, in 1779"**. (Grade **A** for John→Andrew; **B** for the 1785 emigration.)
3. **Alexander Thomson 1722–1800's own letter names his ship and his father's farm.** The
   1884 printing of the letter (JSTOR / Internet Archive) adds: the ship was the
   **Friendship** out of Greenock; the farm was **Corkerhill**, "the farm where my father
   lived and died"; and it names his **wife's parents**, who are not in the tree.
4. **Sarah Talbot: five independent sourced negatives.** There is no Talbot in Loughgall,
   or anywhere in County Armagh, in the Registry of Deeds main index, the Registry of
   Deeds townland index, the 1796 Flax Growers list for the county, the PRONI Will
   Calendars for Loughgall, or HistoricGraves. This line will not move from free sources.
5. **William Loughridge is probably not a Tyrone man.** Every Loughridge in the PRONI Will
   Calendars is from County Antrim; there is no Loughridge in the 1796 Tyrone flax list
   and none anywhere in the Registry of Deeds 1708–1929.

---

## 1. ALEXANDER THOMPSON of Shankill, parish of Lurgan, Co. Armagh, b. c. 1739

### What the Registry of Deeds gives (new)

The Registry of Deeds survived 1922 and does reach Lurgan Thompsons in Alexander's exact
decade. Eleven index entries for surname Thompson, residence Lurgan, 1700–1800
(`deeds_Thompson_Lurgan.json`, from `https://irishdeedsindex.net/search/index.php`).

The best of them is **memorial 100048**, a Brownlow lease of 5 April 1750, registered
10 September 1751, vol. 150 p. 44 (`mem_100048.json`,
`https://irishdeedsindex.net/mem.php?memorial=100048`). The parties, quoted from the
memorial extract:

> "A P1 BROWNLOW William of Brownlowsderry, ARM Esq
> B P2 THOMPSON Robert of Lurgan, ARM Linen Weaver
> C O MOOR John of Lurgan, ARM
> D O adj BURK William of Lurgan, ARM
> E Life THOMPSON Robert of Lurgan, ARM aged 20; son of B
> F Life THOMPSON Jane of Lurgan, ARM aged 18; dau of B
> G Life THOMPSON Mary of Lurgan, ARM aged 13; dau of B
> H WD FORDE Arthur of Lurgan, ARM Revd
> I WD WM EUSTACE Richard of Lurgan, ARM
> J WM CORRY Thomas of Lurgan, ARM Glazier"

So in 1750 there was a **Robert Thompson, linen weaver, of Lurgan**, holding a tenement
"44f front" of William Brownlow, with children born about **1730, 1732 and 1737**. A son
born about 1739 would be the next child in that sequence. I am **not** making that link:
three lives is the normal maximum in an Irish lease and the absence of a fourth child
proves nothing either way. **Grade C · Possible**, and the only thing that would settle it
is the Shankill baptism register itself.

Two corroborating details are worth recording:

- The witness **"FORDE Arthur of Lurgan, ARM Revd"** is the same **Rev. Arthur Ford** that
  PRONI's index names as the incumbent of Shankill in the lost 1766 religious census (the
  tree already cites that at {635}). The deed independently puts him at Lurgan in 1750
  and again in 1750/51 in memorial 100051, where **"G WM THOMPSON Robert of Lurgan, ARM
  Weaver"** witnesses a Hall lease. That makes Robert Thompson a man in the minister's
  own circle. Grade **A** for Ford at Lurgan; no bearing on pedigree.
- Memorial **162466** of 29 October 1766 (vol. 247 p. 391) still has
  **"I O adj THOMPSON Robert of Lurgan, co Armagh"** as an adjoining occupier, with the
  abstract: *"Houses north-side of street of Lurgan & 8 acres 1r.20p. Parks in Ballyblaugh,
  Manor of Brownlowsderry, opp. the Avenue."* So the same man was still there sixteen
  years later, in the townland of **Ballyblaugh** in Shankill parish.

Earlier still, memorials **24729** and **24730** (both 8 October 1723) have
**"THOMPSON William of Lurgan, ARM Innholder"** with 94 and 13 acres in "Bucconwell", and
memorial **20717** of 13 January 1720 has **"THOMPSON Oliver of Lurgan, ARM Gent"** and
**"THOMPSON Thomas of Lurgan, ARM Dr of Physick"** with 14 acres in Teagrenavan.

### The Registry of Deeds *townland* index — a second database the CLI does not reach

`irishdeedsindex.net/townland/index.php` is a separate index of 703,835 entries, searchable
by denomination, parish, county and party. I queried it directly (script `rodtown.py` in
this directory). Thompson, County Armagh returns **281 rows as party 1 and 215 as party 2**.
Filtered to Lurgan/Shankill/Brownlowsderry, the Thompson deeds are:

| Place | Parties | Vol/Page | Memorial |
|---|---|---|---|
| Ballyblogh, Ballylurgan, Brownlows Derry (bar. ONeilan) | Thompson → Nicholson | 40/153, 39/155 | 24729, 24730 |
| Lurgan, pt of a tenement 44f front, Manor Brownlowesderry | Brownlow → Thompson | 150/44 | 100048 |
| Knocknashane, Manor Brownlowesderry | Thompson → Bowen | 234/514 | 154720 |
| Knocknashane, Manor Brownlowesderry | Brownlow → Thompson | 295/661 | 198950 |
| Lurgan several tenements | Thompson → Hall | 358/473 | 241867 |
| Lurgan pt | Clarke → Thompson | 412/102 | 268366 |
| Lurgan several tenements | Thompson → Greer | 434/60 | 280357 |
| Lurgan + Tannaghmore | Thompson → Hannah | 473/15 | 299030 |
| Lurgan | Shaw → Thompson | 478/381 | 310897 |
| Lurgan | Thompson → Kilpatrick | 488/337 | 311157 |
| Lurgan + Turmoira | Thompson → Forde | 557/22 | 368258 |
| Lurgan | Follas → Thompson | 563/381 | 377988 |
| Ballyblough + Lurgan | Carroll → Thompson | 600/281 | 409711 |

**This is the single most actionable finding on this line.** Thirteen Lurgan Thompson
deeds spanning c. 1723 to the 1790s — and the volunteer *main* index has abstracted only
three of them. I checked each of the others by memorial number and the site answers
**"NO rows in your query!"** (e.g. `mem_299030.json`). The townland index records only
surnames, not forenames. **The forenames are therefore sitting unread on the FamilySearch
films of those exact volume/page references** — including deeds of the 1770s–90s, when
Alexander was an adult in Lurgan and when he sold up and left in 1790. If any one of them
names an Alexander Thompson with a father, that is the brick wall gone.

### Sourced negatives for this line

- **Grantors index** (`irishdeedsindex.net/grantors/index.php`, 54,009 entries):
  surname Thompson returns 44 rows; **none** is an Alexander and **none** gives an Armagh
  residence. Forename Alexander + Thompson: 0 rows. Coverage is heavily weighted to
  volumes of 1785, so this is a thin negative.
- **HistoricGraves, Shankill, Co. Armagh (AM-SNKL)**: HistoricGraves *does* hold
  Alexander's own parish graveyard — `https://historicgraves.com/graveyard/shankill/am-snkl`,
  *"Shankill … County Armagh … Townland: Shankill … Number of Memorials: 391"*, surveyed by
  the Lurgan Townscape Heritage Scheme. I paged all 391 memorials (pages 0–16) and
  extracted every surname. **There is no Thompson or Thomson and no Talbot among the 391.**
  The surnames are: Allen, Anderson, Archer, Armstrong, Baxter, Belshaw, Bennett, Bent,
  Brennian, Brown, Bunting, Burke, Burrell, Byrne, Campbell, Carrick, Cartwright,
  Caulfield, Collins, Crooks, Cunningham, Cuppage, Davis, Douglas, Ellis, Fleming, Gaddis,
  Gamble, Gibert, Gilbert, Ginn, Glass, Glendinning, Gorman, Gracey, Greer, Hewit, Hill,
  Howell, Humphries, Irwin, Jamison, Jennings Follis, Johnston Scott, King, Langtry,
  Lawson, Little, Lunn, Lutton, Macoun, Magee, Magill, Maginn, Mahaffy, Malcomson Reid,
  Marsden, Mathers, Mathews, Matthews, Maxwell, May, Mc Anally, Mc Cabe, Mc Court,
  Mc Mahon, McAnally, McClean, McCollum, McCorry, McIntyre, McNeice, Menary, Metcaffe,
  Millar, Miller, Moffett, Morris, Morrow, Mulholland, Neale, Nicholson, O'Hara, Pedlow,
  Pelan, Phenix, Pickering, Pollock, Pyper, Riley, Sloan, Smith, Sullivan, Taylor,
  Turkington, Turner, Uprichard, Waite, Watson, Watters, Webb, Wetherall, Williamson,
  Wilson. *Coverage caveat: a surveyed graveyard is not a burial register, and most legible
  stones there are nineteenth-century, well after Alexander left in 1790.*
- **1796 Flax Growers, Co. Armagh** (`failteromhat.com/flax/armagh.php`): the parish of
  **Shankill does not appear in the county's return at all** (0 entries) — a coverage gap,
  not an absence of Thompsons. Do not treat this as a negative on the family.

### The 1753 poll book — exact citation found

Earlier work noted "An Alexander Thompson of Lurgan is in the county's poll book" for 1753.
I found where that book is. Ian Maxwell, *Tracing your Northern Irish ancestors* (2010),
Internet Archive `tracingyournorth0000maxw`: *"County Armagh … T/808/14936: poll book, 1753;
… T/808/15063: poll book, 1747-63"*. And the *Directory of Irish archives*
(`isbn_9781851824694_3`) under Armagh County Museum: *"Hearth Money Rolls, 1664; Muster
Rolls, 1630; Poll Book, 1753; census of Armagh City, 1770"*. So the 1753 poll book is
**PRONI T/808/14936**, with a duplicate copy at Armagh County Museum, The Mall East, Armagh.

### Grade

**D · Unresolved** on Alexander's parentage. The documentary bridge exists and is named:
the first Shankill register, baptisms 1681–1768 (PRONI CR1/135/1/1/1), and the thirteen
unabstracted Lurgan deeds above.

---

## 2. SARAH TALBOT, d. 1839, of Loughgall ("Langhall"), Co. Armagh

This line will not move. Five independent sourced negatives, all new:

1. **Registry of Deeds main index, Talbot + residence Armagh, 1700–1860: 0 rows**
   (`deeds_talbot_armagh.json`). Same for residence Loughgall and residence Annaghmore: 0.
   Positive control passes — Talbot with no residence filter returns the 200-row cap, and
   Talbott likewise, so the search works. The indexed Talbots of Ireland cluster at
   **Mount Talbot, Co. Roscommon; Mornington/Mornantown, Co. Meath; Malahide and Templeogue,
   Co. Dublin; Offaly; Wexford; and Lacock, Wiltshire.** Of 200 pre-1800 rows, exactly one
   touches Ulster, and it is not Armagh: *"1739 William Talbot, Church St, Dublin, merch —
   Decree 800pds Lisnaterny, manor of Glen Egan, bar Upper Iveagh, co Down."*
2. **Registry of Deeds townland index: Party1=Talbot + County=Armagh → 0 rows;
   Party2=Talbot + County=Armagh → 0 rows.** Meanwhile **Denomination=Loughgall** returns
   55 rows and the landlord is uniformly **COPE** (Cope of Loughgall), with Clarke, Gibton,
   Marshall, Eccles, Spencer, Sloan, Woods and Graham as the tenant families. No Talbot.
   **Denomination=Annaghmore, Co. Armagh** returns 78 rows; the estate family is **BALL**,
   with Cuthbert, Acton, Morrison, Williams, Cornwall, Eccles and Telford. No Talbot.
   Searching "Blacks island" / "Black island" returns nothing, so "Western Talbot of
   Black's Island, Annaghmore" is not in this index either.
3. **1796 Flax Growers, Co. Armagh: no Talbot or Talbott anywhere in the county.** The
   county file has 91 entries for the parish of Loughgall alone — good coverage of exactly
   the right parish — and not one Talbot. (`dl/flax_armagh.html`)
4. **PRONI Will Calendars, Talbot + Loughgall: 0.** Talbot + Armagh returns 5, none in
   Loughgall, and all too late: *"Talbot John of 'Sunnyside' Lurgan county Armagh merchant
   died 29 November 1927"*; *"Talbot Julia Elizabeth Mary of Castle Dillon county Armagh
   married woman died 8 April 1922"*; and three of Eskragh and Laney, Co. Tyrone
   (`pw_talbot_armagh.json`, `pw_talbot_loughgall.json`).
5. **HistoricGraves**: query "Talbot" returns 10 graves, all in Tipperary, Kilkenny,
   Dublin, Roscommon and Offaly (`hg_Talbot.json`). The site's only Armagh graveyard is
   Shankill, Lurgan, and as listed above it holds no Talbot among its 391 memorials.

One mild, non-linking observation: the 1796 flax list has **"Thompson Daniel, Loughgall,
Armagh"** — a Thompson in Sarah's own parish seven years after she married John Thompson of
Shankill and six after they sailed. That is a name in the right parish and nothing more.

**Grade D · Unresolved.** I did not make any link to Western Talbott of Annaghmore and I
cannot: he is absent from every Armagh land index I could reach. My honest reading is that
the family was too poor or too small to leave a registered deed, a flax bounty or a stone,
and that Sarah's parentage is now a question for the Loughgall Church of Ireland register —
which PRONI does not hold.

---

## 3. JOHN ELLISON, 1730–1806, of Sixmilecross, Co. Tyrone — **moved**

The tree has him from a Find a Grave memorial: *"The Ellisons were Ulstermen, from
Sixmilecross, County Tyrone, Ireland. He was a linen merchant. He emigrated in 1785."* {578}

I have now found him in a **published county history**, which is a different and better
class of source, and it carries him forward a generation.

Nelson W. Evans and Emmons B. Stivers, *A History of Adams County, Ohio, from its earliest
settlement to the present time* (1900), Internet Archive `ahistoryadamsco00stivgoog` (second
scan `ahistoryadamsco01stivgoog`, identical text), in the sketch headed **"Andrew Ellison"**:

> "Andrew Ellison was born in 1755. His father, John Ellison, a native of Ireland, was born
> in 1730, and died in 1806. He is interred in the Nixon graveyard, three miles south of
> West Union, Ohio. Andrew Ellison came to Manchester, Ohio, from Kentucky, with Gen.
> Nathaniel Massie, in the winter of [1]790."

That is the tree's John Ellison exactly — birth year, death year, and the Nixon graveyard —
from an 1900 printed history rather than a user-submitted memorial. **Grade A · Direct
account** for John Ellison 1730–1806 and his burial, and **Grade A** for a previously
unrecorded son, **Andrew Ellison b. 1755**.

Andrew is a substantial man in his own right, all from the same book:

- Captured by three Indians while burning brush outside the Manchester stockade in spring
  1793, aged 38, taken to Upper and Lower Sandusky and made to run the gauntlet twice. The
  book explicitly corrects Howe's and McDonald's published versions and states its own
  chain of custody: *"Our sketch comes from a granddaughter of Andrew Ellison. She obtained
  it from her mother, who was born in 1789, the daughter of Samuel Barr, and the wife of
  John Ellison, Jr. Mrs. Anne Ellison obtained it of her husband, and he of his father, who
  survived until 1830."* That last clause dates **Andrew's death to 1830**.
- *"Andrew Ellison was the first Coroner of Adams County."*
- Representative for Adams County in the Ohio legislature, 1807–09, described as
  *"Andrew Ellison, of Tiffin Township"* — the same township as Nixon Chapel, where the
  tree's **Robert Ellison 1770–1839** is buried.
- *"Andrew Ellison located his lands on Lick Fork of Brush Creek, and built his great stone
  house"* — the "Rock House (Ellison's)" of the 1790s road orders.

And his son's birthplace, also from Evans & Stivers:

> "John Ellison, Jr., was born at **Almah, County Tyrone, Ireland, in 1779**, son of Andrew
> Ellison who has a sketch herein. He came to this county with his father and mother when
> he was eleven years of age and located at Manchester, in the Stockade."

Two things follow. First, "eleven years of age" puts the family at Manchester in **1790**,
which fits an **1785 emigration** followed by five years in Kentucky — so the memorial's
emigration year is independently corroborated. **Grade B · Probable** for emigration 1785.
Second, there is now a **second Tyrone place-name for this family, "Almah"**, printed
identically in both scans, so it is not a one-off OCR slip.

**I could not identify Almah and I am not going to guess it.** The nearest thing in the
Registry of Deeds townland index is **"Almasken", County Tyrone** (memorials 409816 and
424558, French/Sandys → Stewart), which may be Altamuskin — a townland in the parish of
Termonmaguirk, the same parish as Sixmilecross. That is a **C · Possible** reading at best
and wants a gazetteer check. Logainm.ie, which would settle it, is behind a Cloudflare
challenge from this container and I stopped there rather than work around it.

Relationship note, stated as an inference and not a fact: if Andrew b. 1755 and Robert
b. 1770 are both sons of John 1730–1806, they are brothers. The 1790 and later Adams County
records put them together — the Manchester settlement agreement of 1 December 1790 is
signed by *"Nathaniel Massie. John Ellison, John Lindsey, Allen Simmeral. William Wade,
John X McCutchen, John Black, Andrew X Anderson, Samuel X Smith, Mathew X Hart… James
Allison, Robert Ellison…"*, and the first grand jury of Adams County seats *"John Ellison …
Robert Ellison"* together. **Grade B · Probable** for Andrew and Robert as brothers.

**Caution against over-reading the surname in Adams County.** The same book has a
completely different Ellison family: *"His grandfather, James Ellison, was born near
Dublin, Ireland, December 25, 1776, and died September 5, 1865."* And a third Tyrone
arrival: *"Mary McNeilan Ellison was born in County Tyrone, Ireland, March 6, 1820. She was
married to Thomas Ellison, May 29, 1843, at West Union, Ohio."* Not every Adams County
Ellison belongs to this line.

### Negatives on the Irish side of this line

- **Registry of Deeds, Ellison + residence Tyrone, 1700–1800: 0 rows.** Ellison with no
  residence filter returns 34 rows, clustering in **Dublin city, Co. Mayo (Castletown,
  Rockfield, Knockglass) and Co. Down**. The one that comes closest and is still not a
  match: *"1774 John Ellison, Finnards, DOW — formerly occupied Finnards with his three
  sons."* That is County Down, not Tyrone, and I make no link to it.
  (`d_ellison_tyr.json`, `d_ellison_all.json`)
- **Registry of Deeds townland index, Denomination=Sixmilecross:** 19 rows, and the
  proprietors are uniformly **Lowry / Lowry-Corry (Earls Belmore)** — *"Sixmilecross manor
  … LOWRY-CORRY (Lord Belmore)"*. No Ellison. This is still useful: it identifies the
  **estate whose rentals would list a linen merchant tenant at Sixmilecross in the 1780s**.
  The Belmore papers are at PRONI.
- **1796 Flax Growers, Co. Tyrone: no Ellison in the whole county.** (He had gone by 1785,
  but no kinsman stayed on the list either.)
- **PRONI Will Calendars, Ellison + Tyrone**: 10 entries (first page only), at **Inishmagh
  (Ballygawley), Shantonagh, Gortnagarn (Pomeroy), Ballynahaye, Stewartstown, Aughnacloy
  and Newmills (Dungannon)**. Pomeroy and Ballygawley flank Sixmilecross, so the surname
  persisted in exactly that district — **surname geography, not descent**. Grade C for
  context only. (`pw_ellison_tyr.json`)

---

## 4. WILLIAM LOUGHRIDGE, b. 3 Aug 1771 Co. Tyrone, d. 18 Jan 1851, and MARGARET ANDERSON

Both currently rest only on a user-contributed memorial, and the Tyrone birthplace does not
survive contact with the Ulster records.

- **PRONI Will Calendars, Loughridge (all of Northern Ireland): the first ten entries are
  every one of them County Antrim or Belfast** — *"Loughridge Adam of Ballyveely Pharis
  Ballymoney county Antrim farmer"*, *"Loughridge Daniel of Tullaghans Dunloy county
  Antrim farmer"*, *"Daniel Loughridge late of Ballyknock County Antrim Farmer"*,
  *"Eliza Loughridge late of Killyree County Antrim Widow"*, *"Loughridge Eliza Jane of
  Cullybackey county Antrim"*, *"Loughridge Daniel of Culbane Drumdollagh P.O. county
  Antrim labourer"*, *"Loughridge, Annie of 45 Victoria Road Larne county Antrim widow"*,
  *"Loughridge Alexander of 234 York Street Belfast"*, *"Ann Jane Loughridge late of
  Artnagullion"*. **Loughridge + keyword Tyrone: 0.** (`pw_lough_all.json`,
  `pw_loughridge.json`.) *Coverage caveat: the CLI returned exactly ten rows for several
  searches, so this is the first page (Adam → Eliza Jane), not the complete set.*
- **Registry of Deeds 1700–1860, surname Loughridge: 0 rows.** Surname beginning "Loughr":
  14 rows, all **LOUGHRAN** (12) and **LOUGHRY** (2) — Gaelic Ó Luachráin, a different
  surname that I am deliberately **not** treating as a Loughridge variant. Lochridge is a
  place in Ayrshire; Loughran is not.
  (`d_loughridge.json`, `d_loughr.json`, `d_lochridge.json`)
- **1796 Flax Growers, Co. Tyrone: no Loughridge, Lochridge or Loughrage.**
- **HistoricGraves, "Loughridge": 0.**
- **Evans & Stivers, *History of Adams County, Ohio* (1900): no Loughridge family sketch
  and no William Loughridge.** The surname appears five times only, and never with a
  pedigree — *"the late John Loughridge, four miles south of West Union"*, who buried his
  brother-in-law John Hyde on the Loughridge farm in the 1849 cholera, and a
  *"Dr. Henry Loughridge"* who read medicine in the county. Neither is tied to William.

**Conclusion, Grade C · Possible, pointing the other way.** The Ulster record places this
surname firmly in **north Antrim** — Ballymoney, Dunloy, Cullybackey, Ballyknock — and not
in Tyrone at all. The tree's "born … in County Tyrone", resting only on a memorial, should
be flagged as unsupported and north Antrim entered as the competing hypothesis. The tree's
own inference that the Loughridges and Ellisons "came from the same county … and it means
the two families probably knew each other in Ulster" is the part most at risk: the chain
migration into Adams County is real and well evidenced, but the shared *county* is not.

I did find and could not reach the one source that would help: *Some Marriage Records of
Adams County, Ohio 1797–1894* (Adams County Genealogical Society, 1988), Internet Archive
`somemarriagereco0001adam`, which returns **HTTP 403** — lending-restricted. Logged and
stopped. Mary A. Loughridge's marriage to Moses Ellison, and William's own if it was in
Ohio, would be in it.

---

## 5. CHRISTOPHER CHARLES SOMMERS (1832–1902) and JULIA A. O'SULLIVAN (1833–1911)

**This line did not move and I want to be plain about why.**

- *History of Bourbon County, Kansas. To the close of 1865* (Robley, 1894), Internet
  Archive `historyofbourbon00robl`, full text searched: **"Sommers" 0, "Summers" 0,
  "Somers" 0.** The only "Sullivan" is an artillery lieutenant of 1860 and the only
  "Catholic" is the Fort Scott Catholic Cemetery as a landmark in a bushwhacker chase.
  The book also stops at 1865, before the family's documented Kansas years.
- There is no other printed Bourbon County or Fort Scott history on the Internet Archive
  that covers the period (the search returns sugar-beet experiment reports, church
  histories and court filings).
- **IrishGenealogy.ie** — the free state index that actually holds the **Cork & Ross Roman
  Catholic baptism registers**, which is where a 25 January 1833 Cork baptism for Julia
  O'Sullivan would be — is behind a **Cloudflare challenge** from this container, both by
  `curl` (HTTP 403) and in headless Chromium (title stays "Just a moment..."). I logged it
  and stopped rather than work around the challenge. **This is the single highest-value
  unblocked-from-elsewhere lookup on the Sommers side.**
- The Registry of Deeds and PRONI are the wrong tools here: these are Catholic cottier or
  labouring families of the 1830s in the south of Ireland, who do not appear in registered
  deeds, and PRONI's Will Calendars cover the six counties only.

**On his county of origin: unknown, and I am not going to infer it from hers.** The
surname Sommers/Somers in Ireland is an anglicisation of Ó Somacháin found in Cork and
Kerry and separately an English settler name in Wexford, so "Cork, because his wife was
from Cork" is a guess, not an inference. **Grade D · Unresolved.**

What would break it, in order: the **1900 US federal census** for Bourbon County (year of
immigration and both parents' birthplaces); his **St Mary's, Fort Scott burial register**
entry, which a Catholic parish often records with the Irish parish of birth; and the
**1858 marriage record**, which in a Catholic register of that date names both fathers.

---

## 6. ROSE CRAIG 1720–1780 and JOHN CHAMBERS c. 1677–1747, of Trenton, New Jersey

### Rose Craig's townland — a correction to the tree

The tree concludes: *"'Belentopen' matches no Irish townland at all … So the name is either
a phonetic family form of a Clones townland now spelled differently, or a compositor's
corruption — but it is not Ballintemple."* The first half of that is right and the
conclusion should now be replaced.

**There is a denomination "Ballintopin" in County Monaghan, and it lies in the manor of
Clownish.** From the Registry of Deeds townland index
(`https://irishdeedsindex.net/townland/index.php`):

> "Ballintopin | Monaghan | | | | LENNARD | O | PRATT (Marquiess Camden) | O | 783 | 572 |
> 530307 | 1821-1825"
> "Ballintoppin | Monaghan | | | | MOORHEAD | O | REILLY | | 801 | 158 | 540693 | 1821-1825"
> "Ballintoppan | Monaghan | Dartree | | | Lennard Barrett | | Crow | O | 92 | 309 | 64723 |
> 1708-1738"

I then pulled the full schedule of lands in **memorial 530307** (vol. 783 p. 572), the
Lennard-to-Pratt conveyance, from `irishdeedsindex.net/townland/denom_mem.php`. It contains,
in the same schedule:

> "Clones | Fermanagh … **Clownish & Manor** | Fermanagh … Clones & Rectory & Tythes |
> Monaghan … **Ballintopin | Monaghan** … Ballintropin | Monaghan …"

So the same deed that conveys the **manor of "Clownish"** conveys **Ballintopin, County
Monaghan**. The earlier Lennard Barrett deed of 1708–38 places "Ballintoppan" in the
**barony of Dartree**, which is the barony holding the Monaghan portion of Clones parish.

That gives three things at once: it confirms **"Clownish" = Clones** from a second,
independent index that uses the identical archaic spelling; it identifies **Belentopen ≈
Ballintopin**, a real place; and it names the **landlord family, Barrett-Lennard**, whose
Clones estate papers are the next record class to try. **Grade B · Probable** — the
identification rests on the name-form plus co-occurrence in the Clownish manor schedule,
not on any record naming a Craig there.

### The conflict inside the 1883 source, reported as a conflict

I read the source itself rather than the tree's paraphrase. Cooley, *Genealogy of early
settlers in Trenton and Ewing, "old Hunterdon County," New Jersey* (1883), Internet Archive
`genealogyofearly00cool`, in "The John Chambers family":

> "Alexander (3), son of John (1), was born in Ireland in 1716, and died in Trenton
> September 16th, 1798. He continued at the corner of State and Willow, carrying on the
> trade of turning, spinning-wheel, and chair-making. He was one of the first trustees of
> the First Presbyterian Church of Trenton, which office he held for forty-two years, and
> treasurer of the board for thirty years… He married **Rose Crage**, who was born at
> Belentopen, in the parish of Clownish, **within the mile of Monaghan**, Ireland, in 1720,
> and died November 23d, 1780, and is buried in the yard of the First Presbyterian Church,
> Trenton."

Two notes. The 1883 original spells the surname **"Crage"**, not Craig — worth carrying in
the tree as the recorded form. And "within the mile of Monaghan" sits badly with Clones,
which is about twelve miles from Monaghan town. Either the phrase means "within the county
of Monaghan" or the parish is wrong. I log that as a **genuine disagreement**, and I note
one piece of evidence that cuts against Clones:

- **1796 Flax Growers, Co. Monaghan**: the parish of **Clones is well represented, with 172
  entries, and not one of them is a Craig.** The county's only Craigs in that list are
  three at **Tullycorbet** — *"Craig James Tullycorbet … Craig John Tullycorbet … Craig
  Thomas Tullycorbet"* — and Tullycorbet is the parish immediately south of Monaghan town,
  i.e. genuinely "within the mile of Monaghan".
- **Registry of Deeds townland index, Craig + Co. Monaghan**: 23 rows as party 1, 3 as
  party 2, and the Craig townlands are **Derryvalley, Drumgarby/Drumgarley, Annanees and
  Large Meadow** — the Ballybay/Tullycorbet district again — all of them 1821–25 entries
  and so far too late to touch Rose. **No Craig at Clones and none at Ballintopin.**

So the honest statement is: the parish name in the source points to Clones and the townland
name now also points to Clones, but every Craig the Monaghan land records can show sits
near Monaghan town in Tullycorbet. **Grade C** on the parish; the Clones typescript of
baptisms 1682–1834 (PRONI CR1/58/1, MIC1/147) remains the test, and if it fails, Tullycorbet
is the second place to look.

### John Chambers of Antrim

Cooley 1883, same page, quoted in full for the record:

> "John Chambers (1) came from Antrim, North of Ireland, about the year 1730, and settled in
> Trenton, New Jersey, where he died, in 1747, aged 70, and is buried in the First
> Presbyterian churchyard. He built a mud house on the northeast corner of Second and Quarry
> streets, (now State and Willow.) He had sons, David (2); and Alexander (3); and five
> daughters. One daughter married Mr. Bell, then Mr. Jackson; one, Mr. Browning; one, Mr.
> Kosehook; another, Mr. Gaw."

This corrects the tree in one small particular: the house was on the **northeast corner**,
and the streets at the time were **Second and Quarry**, renamed State and Willow.

A second, independent printing of the Belentopen sentence exists: *Rev. John Moore of
Newtown, Long Island, and some of his descendants* (1903), Internet Archive
`cu31924029842907` and `revjohnmooreofne00moor` — *"great-grandson of Alexander and Rose
Crage (b. at Belentopen, Ireland), the great-great-grandson of John"*. It almost certainly
derives from Cooley rather than corroborating him, so it adds **no independent weight**.

- **1796 Flax Growers, Co. Antrim: the only Chambers in the county file are "Chambers
  Daniel, Dunluce" and "Chambers William, Dunluce."** The Antrim file is short, so coverage
  is partial, and 1796 is sixty-six years after John left. No link made.
- **Grade D · Unresolved** on John Chambers's Antrim origin, as the tree already has it, and
  for the reason the tree already gives: the earliest surviving Antrim returns post-date
  his departure.

---

## 7. ALEXANDER THOMSON, 1722–1800, Greenock to Boston 1771 — **moved**

I found the 1884 printing of his letter with its editorial headnote, which is **earlier than
the DeWolfe reprint the tree's NEXT item points at**, and which answers the Corkerhill
question directly. Rev. T. W. J. Wylie, "Franklin County One Hundred Years Ago. A Settler's
Experience told in a Letter Written by Alexander Thomson in 1773", Internet Archive
`jstor-20084663` (text at `https://archive.org/download/jstor-20084663/20084663_djvu.txt`).

New facts, quoted:

- **The ship.** *"In July, 1771, I and my wife and twelve [children] went aboard the
  **Friendship** in the harbor of Greenock."* The tree has the sailing but not the vessel.
  **Grade A** — his own letter.
- **Corkerhill, in his own words.** *"My plantation, which I have called Corkerhill, after
  the name of the farm where my father lived and died, and where I lived so long — my
  plantation consists wholly of limestone land."* **Grade A** that Corkerhill was both his
  own and his father's farm. The headnote adds the location: *"Alexander Thomson was born in
  1722, most probably at Corkerhill, near Glasgow, a short distance from Crookston Castle."*
  Note the editor's own hedge, "most probably". Crookston puts Corkerhill in **Renfrewshire
  on the Glasgow side**, which supports the tree's NEXT item 68 and tells against the family
  tradition of Corstorphine. **Grade B** for the birthplace.
- **His wife's parents, who are not in the tree.** *"In 1748 (?) he was married to Elizabeth
  Edmonstone, born Dec. 31, 1728, a daughter of **Wm. Edmonstone, born April 4, 1707, and
  married Jan. 20, 1728, to Agnes Haidley**. Fifteen children were the result of this union,
  of whom thirteen were born in Scotland, and two in Franklin Co., Penna."* That is two new
  people, **William Edmonstone b. 4 Apr 1707** and **Agnes Haidley, m. 20 Jan 1728**, and a
  birth date for Elizabeth. **Grade B · Probable** — a single printed source, from a
  descendant, with the marriage year itself queried.
- **The eldest son stayed behind.** *"Leaving his oldest son, Robert, in Scotland, he sailed
  with the rest of his family from Greenock about the middle of July, 1771, and arrived at
  Boston on the 10th of Sept."* The letter corroborates it from the other side: *"excepting
  my eldest son, I was to carry along with me all that was dear to me in the world."*
- **Three sons' birth dates**: *"His son William (born Jan. 15, 1750) fought at Quebec, under
  Gen. Montgomery. Alexander (born Jan. 19, 1754) served in the army at Valley Forge.
  Archibald (born Jan. 24, 1755) was in an engagement at Crooked Billet."*
- **His burial place**, which the tree does not have: *"He died February 26, 1800, aged
  seventy-eight years… His remains were interred at the quaint old Presbyterian church at
  Rocky Spring, near Chambersburg, and marked by a suitable memorial stone."*
- **Provenance of the printing**: *"The following letter was printed in The Presbyterian for
  August 17, 1872, and appeared in several county papers about that time… We are indebted to
  Dr. T. W. J. Wylie, a descendant of the writer of the letter, for the introductory note."*
- **Gabriel Thomson**, the tree's open question at NEXT item 0: *"His grandfather, Gabriel
  Thomson, according to family tradition, fought in the battle of Bothwell Bridge, June 22,
  1679. His pistols, said to have been used on that occasion, were brought to America, and
  long preserved in the family, but have now been lost or destroyed."* Still **family
  tradition** and still **Grade D** — the 1884 editor labels it as tradition himself.

### The Scottish testament route — a clean negative

Corkerhill lies in the Commissariot of Glasgow. I downloaded all five Scottish Record Society
volumes of *The Commissariot Record of Glasgow. Register of Testaments, 1547–1800* from the
Internet Archive (`commissariotreco09glas` A–Craig, `…10glas` "CRAIG To HENDERSON",
`…11glas` "HENDERSON To MASON", `…12glas` "MASON TO REID", `…13glas` "REID To ZEBBES") and
searched the complete text of all five.

- **"Corkerhill", "Corkerhil", "Corkar" — 0 occurrences in any volume.**
- In the Thomson block of volume 13 (pp. 493–498), **no Thomson is recorded in the parish of
  Govan**, and the Renfrewshire Thomsons recorded are at Paisley, Eastwood (Bukinschaw),
  Erskine, Kilbarchan and Linwood.

So **Alexander's father, who "lived and died" at Corkerhill before 1771, left no recorded
testament in the Commissariot of Glasgow 1547–1800.** That is a real, citable negative and
it closes one of the two routes in NEXT item 0. The remaining route is the one the tree
already names — the **Govan, Paisley Abbey or Eastwood OPR baptisms and the Paisley and Govan
kirk session records** — and those are behind the paid ScotlandsPeople login, which I did not
attempt.

One near-miss, logged so nobody chases it: volume 13 has *"Janet, sometime spouse of Robert
Thomson, in **Corserhill**, par. of Paisley, 9 Apr. 1773."* Corserhill is a different place
from Corkerhill and I am making no link.

- **Edinburgh Gazette**: the `uk-gazette` subcommand is **blocked from this container** —
  CloudFront returns an error page rather than the JSON API, for every edition. Logged, not
  worked around. Pre-1800 Scottish probate notices are in any case sparse, so little is lost.

---

## 8. GEORGE GRAHAM and ELIZABETH SKINNER, Irish, at Stoystown, Pennsylvania by 1804

Two small gains and one conflict.

From *History of Bedford, Somerset, and Fulton Counties, Pennsylvania* (Waterman, Watkins &
Co., 1884), Internet Archive `pa-bedford-somerset-fulton-1884-waterman`:

- **His trade.** *"A Connecticut traveler, journeying to Ohio in 1798, mentions Stoystown and
  Greensburg as being the only settlements of importance between Bedford and Pittsburgh.
  Daniel Stoy was a revolutionary soldier. He died in 1834. The first store in Stoystown was
  kept by Joseph Buck, and **the first tavern by George Graham**."* **Grade B · Probable**
  that this is the same George Graham — right name, right village, right decade — but it is
  a name-and-place match in a town of a few hundred people, and I have not tied the tavern
  keeper to the man whose will of 1 May 1838 names Jane Thomson as his daughter.
- **He is placed at Somerset in 1805**, signing a county petition of 11 September 1805
  alongside Daniel Stoy himself: *"Somerset, Sept. 11, 1805. John Anewalt, George Schwartz,
  Jacob Keffer, Samuel King, Samuel Cremer, George Weimer, **Daniel Stoy**, Robert Smiley,
  James Hertzell, John Hoir, John Mong, Thomas Faith, John McMillen, John Collier, John P.
  Finkle, **George Graham**, Henry Stall…"*
- The same book independently records the marriage the tree rests on: *"Judge Thomson was
  twice married, first to Miss Abbie Blythe, of Bedford, and after her death to **Miss Jane
  Graham, of Stoystown, Somerset county**."* **Grade A** for Jane Graham of Stoystown as the
  Judge's second wife, now from a county history as well as the will.

**A conflict I am reporting rather than resolving.** The Somerset County Historical Society's
*Laurel Messenger*, indexed in Internet Archive full-text search as `bwb_O9-BHH-494`, carries
the snippet: *"Joseph Pisel and George Graham were Inn Keepers in 1799. Graham married Sarah
Stoy, their daughters…"* That has the Stoystown innkeeper George Graham married to **Sarah
Stoy** — presumably a daughter of the founder — and not to Elizabeth Skinner. Either there
were two George Grahams at Stoystown, or he married twice, or one of the two statements is
wrong. **I could not read the article: the item returns HTTP 401, lending-restricted.**
Logged as blocked. Until it is read, the identification of the tavern keeper with Jane's
father should be held at **C · Possible**, not B.

### Negatives

- **No Irish origin found for either Graham or Skinner.** Waterman 1884 gives neither a
  birthplace nor an immigration for George Graham, and names no Elizabeth Skinner anywhere.
- **Skinner in the county**: the name is present but unconnected — *"Samuel Skinner rented
  1 town lot"* in a Somerset borough tax list, *"Nathaniel Skinner, acres 100; imp. 5;
  horses 1"* in a Bedford County list, Samuel Skinner on juries and grand juries of the
  1790s, and *"John Skinner, of Franklin county"* appointed in 1789 to mark out the Western
  Road. **None is tied to Elizabeth and I made no link.**
- The Registry of Deeds and the Ulster sources are the wrong instruments here until an
  Irish county is known; **Grade D · Unresolved** on both their origins.

---

## Tool notes, for the next session

- **`irish-deeds` works** and is the best thing in the kit. But the CLI only reaches the
  volunteer **main index**, about 662,000 abstracted entries. The site also exposes a
  **townland index of 703,835 entries** and a **grantors index of 54,009**, neither of which
  the CLI touches, and the townland index is where the Lurgan Thompson deeds and Rose
  Craig's Ballintopin actually turned up. I wrote `rodtown.py` and `rodgrant.py` in this
  directory to POST to those two forms; both need `action=search` and the `exact_*` hidden
  fields set, or the form silently returns nothing. **Keep them.**
- **`historic-graves` works but only with single-word queries.** "Talbot" returns 10;
  "Talbot Armagh" returns 0. Multi-word queries are silently empty, which will produce false
  negatives if you trust them. It also has far better Northern Ireland coverage than the
  skill implies — the Shankill, Lurgan survey of 391 memorials is there.
- **`proni-wills` works** but appears to return **only the first page of ten results**
  regardless of `--limit`. Treat every "count: 10" as truncated.
- **`ia-fulltext` works**, contrary to the brief — the beta endpoint
  `archive.org/services/search/beta/page_production/?service_backend=fts` is live and was the
  most productive tool of the night. Two caveats: it **HTTP 400s intermittently** and when a
  query contains **two quoted phrases**, so retry with backoff and use at most one phrase.
  `iafts.py` in this directory does the retries.
- **`uk-gazette` is blocked** from this container (CloudFront error page for all editions).
- **Blocked and logged, not worked around**: IrishGenealogy.ie (Cloudflare challenge, by curl
  and by headless Chromium), Logainm.ie (Cloudflare challenge), Internet Archive items
  `somemarriagereco0001adam` (403) and `bwb_O9-BHH-494` *Laurel Messenger* (401),
  ScotlandsPeople (paid login, not attempted).

## The next five documents, in order of value

1. The **thirteen unabstracted Lurgan Thompson memorials** listed in §1, read from the
   FamilySearch films by volume and page. Highest chance of naming Alexander's father.
2. **Shankill parish register, baptisms 1681–1768, PRONI CR1/135/1/1/1** — Alexander's own
   baptism, c. 1739.
3. **Clones baptisms 1682–1834, PRONI CR1/58/1 / MIC1/147** — Rose Crage, 1720, now with a
   townland to look for, Ballintopin.
4. The **1900 US federal census** for Bourbon County, Kansas, and the **St Mary's, Fort
   Scott** burial register — the only realistic route to Christopher Sommers's Irish county.
5. **IrishGenealogy.ie**, run from anywhere not behind this container's proxy: Julia
   O'Sullivan, Cork & Ross RC baptisms, 25 January 1833.
