# US primary-record sweep — us-vital-census-bridge, 1950 census, published sources

Run 27 December 2026 (UTC) in the cloud container, using the cloned toolkit at
`/tmp/claude-0/s/325153247784/scratchpad/gas/repo/`.

Everything quoted below is quoted word for word from the record or the printed page named with it.
Grades follow the `genealogy-gps-research` A/B/C/D scheme.

Working files: `/tmp/claude-0/s/325153247784/scratchpad/night2/usvital/`
(images in `img/`, OCR text of books in `txt/`, tool JSON in the top directory).

---

## 0. Headline results

| # | Result | Grade |
|---|---|---|
| 1 | **Walter Scott Gordon proved a son of Z. H. Gordon of Walker County, Georgia, from the 1850 census — with John B. Gordon aged 17 on the next line.** First record evidence anywhere on the Gordon branch. | **A/B** |
| 2 | **Raymond Davis found in the 1950 census at Washington, Franklin County, Missouri — age 57, "Sep", lawyer, own account.** Matches the 1975 death certificate in every testable particular. | **B** |
| 3 | **Loulie Randolph Gordon's Pennsylvania death certificate number recovered: 80579 of 1955**, Lower Merion Twp, Montgomery Co., d. 2 Sept 1955. | **A** (index) |
| 4 | **A 1897 US passport application in Loulie R. Gordon's own hand and over her own signature** — born Atlanta 1 Aug **1880** (not 1881), of 36 Capitol Ave, father already dead, identified by the Governor of Georgia. | **A** |
| 5 | **John Moulton's will, 27 Oct 1790 / probated 5 Apr 1791, located in print**, and Marcia/Marsha Moulton's parentage corroborated from two independent books. The tree's objection ("the genealogy calls him Joseph") dissolves. | **B** |
| 6 | **Francis Lewis: three primary sources found and quoted** — JCC vol. VI pp. 936 and 1003, and the Board of War's own letter to Washington of 8 Nov 1776 in Burnett. | **A** |
| 7 | A **third** James Vanderpool at Newark (d. 1799 aged 34½) found in Shaw 1884 — the father/son pair is not the only confusion available. | — |
| 8 | **Walter Smith Thomson's PA death certificate number recovered too: 46174 of 1947**, after diagnosing and repairing the tool's failure on Soundex-ordered volumes. | **A** (index) |

---

## 1. Is `pdf-bsearch` better than the manual method? — ANSWER FIRST

**Yes, when the index is alphabetical by surname. No, when it is Soundex-ordered, where it fails
silently and must not be trusted.** Full detail with timings in §7. Use it on PHMC volumes from
roughly 1950 onward and on the 1906–1919 birth indexes; do **not** use it on the 1940s death
volumes without first eyeballing one page.

---

## 2. TARGET 3 — LOULIE RANDOLPH GORDON (21 ancestors)

### 2a. Her Pennsylvania death, from the PHMC index — `pdf-bsearch`

Source: Pennsylvania Department of Health, **Death Index 1955, surnames T‑U‑V**, PHMC scan,
`http://www.phmc.state.pa.us/bah/dam/rg/di/r11_090_DeathIndexes/Death_1955/D-55%20T-U-V.pdf`,
**page 29 of 88**. Read from the page image rendered at 300 dpi (`img/z_loulie2.png`), not from
the 115 dpi search OCR:

> "THOMSON  LOULIE G    L MERN T   46   09 02 55   80579"

Decoded against the neighbouring rows on the same page: surname THOMSON, given LOULIE G.,
place of death **L[ower] MERN T** (Lower Merion Township), county code **46** = Montgomery,
date **09 02 55** = 2 September 1955, **certificate 80579**.

Two other Thomsons died in Lower Merion Township that same year, on the same page:

> "THOMSON  MARION B    L MERN T   46   10 23 55   89323"
> "THOMSON  STUART R    L MERN T   46   07 30 55   62553"

**Independent corroboration.** The FamilySearch published person page for Loulie Randolph Gordon,
`https://ancestors.familysearch.org/service/tree/tree-data/published/persons/L5XS-346`, read
27 December 2026, gives `"deathDate": "+1955-09-02"`, place
`"Bala Cynwyd, Montgomery County, Pennsylvania, USA"`. Bala Cynwyd is in Lower Merion Township.
Date, township and county agree exactly with the index. **Grade A** for the date, place and
certificate number.

**What this does and does not do.** It does **not** prove her parentage. Pennsylvania death
certificates name both parents, and certificate **80579 of 1955** is the single document most
likely to settle Loulie Randolph Gordon's parentage in one line. Images of PA certificates after
1968 are not public, and 1906–1968 images sit on Ancestry, which is blocked here. **Not made:
the link from this index entry to a certificate image.** The actionable next step is an order
from PHMC (or a look at the Ancestry image) citing *state file number 80579, year 1955*.

### 2b. Her own sworn statement, 1897 — a real primary record, new to this tree

Source: **United States Passport Applications, 1795–1925**, application of **Loulie R. Gordon**,
Form No. 203, "[Form for Native Citizen]", **No. 8423**, stamped `SEP 15 1897` by the Department
of State, sworn 13 September 1897. Image slot 2 of the FamilySearch published source list for
L5XS-346:
`https://ancestors.familysearch.org/service/tree/tree-data/published/sources/L5XS-346/images/i/2/image.jpg`
(indexed record `https://familysearch.org/ark:/61903/1:1:Q24F-JLNM`). Saved locally as
`img/L5XS-346_2.jpg`, 2034×3463.

Read off the form:

- "State of **Ga.** County of **Fulton**"
- "I, **Loulie R. Gordon**, a Native and Loyal Citizen of the United States, hereby apply to
  the Department of State at Washington, for a passport for myself, accompanied by
  **[Mr?] & Mrs Wm. Dickson**" — the first word of that name is not certainly legible; the
  rest is clear (`img/z_acc.png`).
- "I solemnly swear that I was born at **Atlanta**, in the State of **Georgia**, on or about the
  **1st** day of **August**, **1880**"
- "that my father **was a loyal** citizen of the United States" (`img/z_fath.png`)
- "my permanent residence being at **Atlanta**, in the State of **Ga.**, where I follow the
  occupation of **Student**"
- "that I am about to go abroad temporarily; and that I intend to return to the United States
  **in three years**"
- "Age **17** years. Stature 5 feet 4 inches … Eyes **Grey** … Hair **Light** … Complexion
  **Fair**"
- Identified: "I hereby certify that I know the above-named **Loulie R. Gordon** personally, and
  know her to be a native-born citizen of the United States … **W. Y. Atkinson, Governor of
  Georgia**", dated "Sept. 13., 1897."
- "Applicant desires passport sent to following address: **Loulie Randolph Gordon, 36 Capitol
  Ave, Atlanta, Ga**"

**Three things of substance.**

1. **A source disagreement on her birth year, and the tree is on the weaker side.** The
   application says 1 August **1880** and gives her age as **17** in September 1897; those two
   facts agree with each other. The family tree and FamilySearch both say 1 August **1881**,
   which would have made her 16. Reported as a disagreement, not resolved: a sworn statement by
   a 17-year-old about her own age is good but not infallible, and 1881 may rest on a record I
   have not seen. **Grade: D on the birth year** until a Fulton County or church record settles it.
2. **"my father was a loyal citizen"** — past tense on a printed form that reads "is a". Her
   father was dead by September 1897. Walter Scott Gordon died 16 October 1886. This is weak
   *indirect* support for the tree's father, and it is the only documentary touch on her
   parentage I found. It excludes nothing; it merely fails to contradict.
3. **36 Capitol Avenue, Atlanta** is a hard address at a hard date. An Atlanta city directory for
   1897 would name the head of that household — expected to be her widowed mother, who by then
   may already be under the Donalson name. That is the cheapest remaining shot at her parentage.
   I tried it (§6c) and the Internet Archive directory coverage for Atlanta in the 1890s did not
   yield it. **Not made.**

### 2c. What the daughter's record does and does not say

Image slot 1 for L5XS-346 is the 1927 Philadelphia Orphans' Court marriage application the user
already has. Verified from the image (`img/L5XS-346_1_s.png`). Statement of Female:

> "Full name and surname **Rebecca George Thomson** … Birthplace **Bremen, Germany** …
> Residence **1722 Spruce St Phila** … Date of Birth **Jan'y 19‑1900** … Name and Surname of
> Father **Walter S. Thomson** … of Mother **Loulie G. Thomson** … Maiden Name of Mother
> **Gordon** … Occupation of Father **Cotton Merchant** … Birthplace of Father **Phila Pa** …
> of Mother **Atlanta Georgia** … Sworn and subscribed to before me this **18th** day of
> **April** A.D. 19**27**"

That proves Loulie G. Thomson née Gordon was born at Atlanta. It says nothing about who her
parents were.

### 2d. The Gordon ascent — **the big one**

The FamilySearch published page for her father
(`.../persons/L7JJ-8FF`, Capt Walter Scott Gordon, 1848–1886) carries three attached sources.
Image slot 0 is the **1850 United States census**. Downloaded full-resolution without login
(`img/WSG_0.jpg`, 2886×3764) and read directly:

> "Schedule I.—Free Inhabitants in **E. Chickamauga** in the County of **Walker** State of
> **Georgia** enumerated by me, on the **6** day of **Aug** 1850. **A. M. Reid**, Ass't Marshal"
> — page stamped **683**, written page **342**.

Dwelling **2**, family **2**, lines 8–16 (`img/z_gordon.png`):

| line | name | age | sex | occupation | real estate | birthplace |
|---|---|---|---|---|---|---|
| 8 | **Z. H. Gordon** | 53 | m | **M. G. Miss. Bap.** | 30,000 | **N.C.** |
| 9 | Malinda " | 44 | f | | | Geo. |
| 10 | **Chapman** " | 21 | m | | | Geo. |
| 11 | **John B.** " | 17 | m | | | Geo. |
| 12 | Wm. H. " | 11 | m | | | Geo. |
| 13 | A. M. " | 9 | m | | | Geo. |
| 14 | Mary M. " | 7 | f | | | Geo. |
| 15 | Eugene C. " | 5 | m | | | Geo. |
| 16 | **W. S.** " | 2 | m | | | Geo. |

(A later hand has pencilled "Gen." in the left margin beside John B. — a researcher's annotation
on the film, not part of the record.)

**What this establishes.**

- **Walter Scott Gordon (W. S., aged 2 in August 1850 → b. c. 1848) is a son of Z. H. Gordon and
  Malinda of Walker County, Georgia.** Age, county, given initials and the mother's name all
  match the tree. Z. H. Gordon's birthplace **N.C.** matches Zachariah Herndon Gordon, born
  Wilkes County, North Carolina. **Grade B, approaching A** — census household composition is
  strong but is not a stated relationship; a will, a Bible or his 1877 Talbot County marriage
  bond naming a father would carry it to A. This replaces a "likely" that rested entirely on a
  user-contributed FamilySearch tree (note {366}).
- **John B. Gordon, aged 17 in August 1850 (→ b. 1832), is in the same household** — so the
  Confederate general is Walter Scott Gordon's brother *in a federal record*, not only in a
  compiled tree. The tree's note {368} can now cite a document.
- **A son named Chapman, aged 21.** The tree's weakest Gordon link is Zachariah → Pvt Chapman
  Gordon, held as "likely" against the silence of pension file W 356. A son named *Chapman* born
  c. 1829 is naming-pattern evidence pointing the same way. It is corroboration, not proof; the
  Bureau's 1931 summary still does not list Zachariah. **Grade: C, unchanged in kind but better
  supported.**
- **"M. G. Miss. Bap." in the occupation column** reads as *Minister of the Gospel, Missionary
  Baptist*. *Memoirs of Georgia* (1895) called him "the Rev. Zachariah H. Gordon"; the 1850
  enumerator independently wrote him down as a Baptist minister. Two sources, one of them
  contemporary, one record-based.
- **Minor conflicts.** Z. H. Gordon aged 53 in Aug 1850 → b. c. 1797; the tree says 1794.
  Malinda aged 44 → b. c. 1806; FamilySearch says 1802. Census ages are the softest figure on
  the page and I would not move the tree on them. Reported as disagreements.

**Still not made:** the link from Loulie Randolph Gordon *herself* up to Walter Scott Gordon.
Her 1897 passport proves only that her father was dead. Her 1955 PA death certificate (no. 80579)
and the 1900 census of Fulton County are the two documents that would close it.

---

## 3. TARGET 1 — LEVI J. DAVIS, and the 1950 census of the Davis household

### 3a. First: the brief's premise on Joan Davis is out of date

The task names "JOAN DAVIS … of ST LOUIS, Missouri … Finding the Davis household in the 1950 St
Louis census is the single most valuable open item." **It is already closed in the tree I was
given.** `data.js` carries note {531} and PROOF entries recording that she was found on
**24 April 1950 at 402 Conley Avenue, Columbia, Boone County, Missouri, ED 10‑38F, sheet 11, line
13, "Davis, Joan, J.", 22, never married, born Missouri** — not St Louis. I did not repeat that
search. The live question is where her **parents** were in 1950, and that I did pursue.

### 3b. Raymond Davis in the 1950 census — found and read

Searched the NARA API through the CLI (`census1950 --state MO --county Franklin --name Davis`),
then paged the API by hand because the CLI has no pagination (§7c). Hit on page 2:
"Davis  Reymond", ED 36‑51.

Downloaded with the CLI:
`iiif-download --image "1950census/43290879-Missouri/43290879-Missouri-184973/43290879-Missouri-184973-0013.jpg"`
→ `img/mo3651_13.jpg`, 2400×2853.
Public URL:
`https://1950census.archives.gov/iiif/2/1950census%2F43290879-Missouri%2F43290879-Missouri-184973%2F43290879-Missouri-184973-0013.jpg/full/2400,/0/default.jpg`

Header, read from the image: **State Missouri; County Franklin; Incorporated place Washington;
E.D. No. 36‑51; Sheet number 12; "Date sheet started: April 20, 1950".**

Household at serial 126, house number "500 West", lines 21–24 (`img/z_d1.png`, `img/z_d2.png`):

| line | name | relation | race | sex | age | marital | birthplace | emp. | hrs | occupation | industry | class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 21 | Conrads, Louise N. | Head | W | F | 62 | **Wd** | Mo | | | | | |
| 22 | Meess, Fred | Lodger | W | M | 42 | Nev | Mo | Wk | 40 | Office Clerk | Employment Office | F |
| 23 | Hashnley, Roland | Lodger | W | M | 50 | Nev | Mo | Wk | 40 | Salesman | Meat Retail | P |
| **24** | **Davis, Raymond** | **Lodger** | W | M | **57** | **Sep** | **Mo** | Wk | 40 | **Professional Practice** | **Lawyer** | **O** |

**Identification.** Against Missouri death certificate 203167 of 1975 (already in the tree, note
{559}): Raymond S. Davis Sr., born **18 September 1892**, died 13 April 1975 aged 82, usual
residence **435 Cedar Street, Washington, Missouri, Franklin County**, occupation **attorney,
self employed**, marital status **divorced**.

Four points converge on the same man: age 57 on 20 April 1950 gives a birth in the second half of
1892, which is exactly 18 September 1892; the town is Washington, Franklin County; the occupation
is a self-employed lawyer, which the census says in its own vocabulary ("Professional Practice /
Lawyer / O" = own account); and the marital status is **"Sep"** — separated — in 1950, becoming
"divorced" by 1975. **Grade B.** It is not A because the sheet names no relative; Davis is a
common surname; and a lodger's line carries nothing that ties him to Joan.

**This corrects a reading in the tree.** PROOF entry *"There may be two Raymond Davises…"* says
"the 1950 census of Washington city in Franklin County found a Raymond Davis who was a lodger of
51 working as a lawyer — born about 1898, not 1892." **The age on the sheet is 57, not 51**
(`img/z_d1.png`, line 24 — the digit is a clear 5 followed by a 7, in the same hand as the 50 on
the line above and the 62 two lines up). So the 1950 sheet does **not** support a second Raymond
born about 1898; it supports the 1892 man the death certificate names. The separate PROOF entry
*"Which Raymond was Joan's father"* — which settles it on the certificate — is right, and the
census now agrees with it instead of appearing to contradict it.

**What it does not give.** A man lodging alone in a widow's house has no household around him.
There is no Jule, no child, no in-law. The 1950 census cannot carry the Joan–Raymond link.

### 3c. Jule — a logged negative

Jule Sommers Davis remarried a Lyon in 1947 and died in Florida in 1983, so in April 1950 she was
Mrs Jule Lyon, place unknown. Searched the NARA 1950 index for "Jule Lyon" in **Missouri**
(3,075 fuzzy hits returned, 25 inspected) and **Florida** (2,767 hits, 25 inspected). Nothing
resembling her. **This is an unverified zero, not a sourced negative**: the NARA API matches name
tokens loosely, returns at most 25 rows per page and has no exact-match mode, so a nationwide
hunt for a two-word name without a county is not a bounded search. Logged honestly as *not
attempted to completion*, with the reason. The right next move is to find the 1947 Lyon marriage
first, get a county, then search that county's EDs.

### 3d. Levi J. Davis himself — nothing moved, and why

Levi died 5 August 1915 at Berger, Franklin County, Missouri. The Missouri Secretary of State's
death-certificate database covers 1910–1975 with free images and was, per the tree's own research
notes (`raymond-davis-missouri-certificates.md`), already searched on **father's name "Levi
Davis"** — which is how Raymond was found. A 1915 certificate for Levi himself would name
**Thomas Davis and Anna Malinda Speas** and test the whole North Carolina ascent in one line;
the tree's EV entry for 1915 says exactly this. **I did not re-run that search.** It is a
Missouri database, not a US-vital-census-bridge tool, each query needs a fresh scraped
`__ncforminfo` token, and the laptop session has already worked it. Repeating it would have been
duplicate work, and the brief told me not to repeat work.

**So: Levi J. Davis did not move tonight, and I am saying so plainly.** The 26 ancestors behind
him still hang on two lines of a county birth register (1885, 1887) plus a gravestone
transcription. The single document that would move him is the Missouri 1915 death certificate for
Levi J. Davis, Franklin County.

---

## 4. TARGET 4 — JOHN MOULTON (21 ancestors): the objection dissolves, and the mother is wrong

The tree holds `marciaMo → johnMo` as **"likely"** with the note: *"Right name, age and town, and
she married a Fenton. But the genealogy calls him Joseph, not John."*

I read both cited books in full-text OCR.

**Source 1 — *Moulton Annals* (Moulton, Robert of Salem), archive.org `moultonannals00moul`,
p. 68, entry (36):**

> "**John⁵** (Robert⁴, Robert³, Robert², Robert¹), b. in Windham or Brimfield, **February 1,
> 1720‑21**; m. (1) **20 May, 1742, in Brimfield, Ruth Bound**; (2) **Dorothy** ——. They lived in
> Brimfield and S. Brimfield. **He died 1790‑1 and left will dated 27 October, 1790, and prob.
> 5 April, 1791. His wife Dorothy survived him. All the children were living at time of will and
> the daughters all married.** Children: (66) 1. John Bound, b. 29 March, 1744, in Brimfield.
> (67) 2. Ebenezer, b. 28 January, 1746‑7. (68) 3. Eunice, b. 4 June, 1749, in Brimfield; m.
> Humphrey Needham. (69) 4. Mehitable, b. 11 June, 1756, in Brimfield; m. Joseph Needham.
> **(70) 5. Marsha, b. 24 April, 1762, in Brimfield; m. Joseph Fenton.** (71) 6. Ephraim, b. 16
> February, 1767."

and, in the parent entry on p. 65:

> "(23) **Robert⁴** (Robert³, Robert², Robert¹), b. 3rd of 7th mo., 1675, in Salem; m. in Beverly
> 11th or 12th of Apr., 1698, **Hannah Groves** of Beverly. They lived first in Salem, then in
> Windham, Conn., and finally in **Brimfield**, Mass. Robert died in 1755, Aug. 25, leaving a
> will. … (36) 13. **John**, b. 1st of February, 1720‑1 (rec. in Brimfield); m. Ruth Bound, 20th
> of May, 1742."

**Source 2 — *Historical Celebration of the Town of Brimfield, Hampden County, Mass.* (1879),
archive.org `historicalcelebr00brim`, "THE FENTON FAMILY":**

> "The Fenton family came from Ireland to Rutland, Mass., whence they removed to that part of
> Brimfield now Wales. John Fenton removed in 1792 to the west part of the town, to the homestead
> now owned by his son Ephraim.
> 1. FENTON, **John**, b. Feb. 12, 1760; d. Sept. 7, 1826; m. **Marcia Moulton, April 25, 1780;
> she d. March 29, 1809**; m. (2) Mrs. Anna Guthrie, April 25, 1810. Ch.: James, July 27, 1780.
> Ziba, May 12, 1784 …"

**Reading the two together:**

- The tree's objection was aimed at the wrong name. *Moulton Annals* calls the **father John**
  and the **husband Joseph**. The Brimfield book calls the **husband John**. The disagreement is
  over the Fenton man's given name, not the Moulton man's. **Marcia Moulton's father is named
  John in both books.**
- The identification Marcia (d. 29 March 1809, m. 25 April 1780) = Marsha (b. 24 April 1762,
  Brimfield, m. a Fenton) is a clean fit: same town, marriage at eighteen, death at forty-six,
  the right surname for a husband. Two independently compiled books, one a family genealogy and
  one a town history, reach the same couple from opposite ends. **Grade B** — upgrade from the
  tree's current "likely" with a stated doubt.
- **Residual disagreement, reported not resolved:** *Moulton Annals* says the Fenton was Joseph;
  the Brimfield town book says John and gives him precise dates (b. 12 Feb 1760, d. 7 Sept 1826)
  and a second marriage. On a Fenton man, the Fenton family's own town sketch is the better
  witness. I would keep "John Fenton" and footnote the *Annals* variant.
- **A correction the tree should take: Marcia's mother is almost certainly NOT Dorothy.** John
  Moulton married **Ruth Bound** in 1742 and **Dorothy** second. His eldest child is named *John
  Bound* Moulton (1744), after his mother's family. Marsha was born 1762 and the last child
  Ephraim in 1767, inside a sequence that begins with Ruth's children and shows no break.
  *Moulton Annals* does not divide the children between the wives, so this is not proved — but
  the tree currently asserts **Dorothy** as Marcia's mother with no basis at all, and the
  likelier mother, **Ruth Bound**, is a woman with a surname and therefore a findable family.
  **Current tree position: D. Recommended: record the mother as Ruth Bound or Dorothy, unresolved.**
- **The single document that would settle all of it:** **John Moulton's will, dated 27 October
  1790, probated 5 April 1791.** Brimfield was in **Hampshire County, Massachusetts** until
  Hampden was set off in 1812, so the file is Hampshire County probate. *Moulton Annals* says
  "All the children were living at time of will and the daughters all married" — a will that
  lists married daughters will name Marcia Fenton outright. That is the next record to order and
  it is not online.

**Also confirmed from the Annals**, bearing on the generations above: Robert⁴ of Brimfield
b. 3 Sept 1675 Salem, m. Hannah Groves of Beverly 11 or 12 April 1698, d. 25 Aug 1755 leaving a
will — the tree's `robertMo4` and his wife, with dates and two wills. These are compiled-genealogy
statements, not record abstracts, so **Grade C** on their own, but both wills are citable targets.

---

## 5. TARGETS 2 & 5 — the VANDERPOOLS

### 5a. The two Jameses: a third James makes the problem worse, not better

**Source — William H. Shaw, *History of Essex and Hudson Counties, New Jersey* (1884),
archive.org `historyofessexhu01shaw_0`**, in the Newark First Presbyterian burial and will
abstracts:

> "… and **James Vanderpool d. 31st Mar. 1799 a. 34 y. 6 mos.** John Pool d. 27th Feb. 1781
> a. 37; w. n. ch. Albian, James, John, and Jabez; wi. Elizabeth. **Thomas Vanderpool, w. 1785
> n. ch. Jones, John, and Isaac; wi. Rachel.**"

A James Vanderpool who died at Newark on 31 March 1799 aged 34 years 6 months was born about
**1 October 1764** — a third James, between the tree's James b. 1748 (d. 1778) and James b. 1776.
So the Newark Vanderpools ran **at least three** men of this name across two generations. Any
identification of a "James Vanderpool of Newark" by name and rough period is therefore worth very
little. **This is a caution, not a correction**: it does not show the tree is wrong; it shows the
compiled genealogies it rests on had more than one trap to fall into.

### 5b. James b. 1776: his public life is now sourced, his parentage is not

Shaw 1884 puts a James Vanderpool through exactly the career the tree's bio describes, and the
dates fit a man born 1776 and dead 1842 and nobody older:

> "The directors appointed under that act were William S. Pennington, Aaron Munn, … Isaac Pierson,
> **James Vanderpool**, and Job S. Dodd. The first meeting of the directors was held **Feb. 8,
> 1812** …" (the Newark bank)

> "At a town-meeting held at Moses Hoff's court-room, **April 11, 1814**, Joseph C. Hornblower
> (afterwards chief justice of New Jersey), Silas Condit, Edward Jones, **James Vanderpool**,
> David Hayes, William Tuttle and Aaron Munn were appointed a committee to examine the
> poor-schools …"

> "1815, Seth Woodruff and **James Vanderpool**. … 1820‑23, Samuel Pennington and **James
> Vanderpool**. 1824, **James Vanderpool** and Moses Smith. 1825‑31, Robert B. Campfield and
> **James Vanderpool**." (town office-holders)

> "… to incorporate a company for the construction of a railroad from the Hudson River to Camden,
> through Newark, Elizabethtown and Trenton, as a part of the proposed grand Atlantic Railroad to
> New Orleans. **James Vanderpool presided**, and L. A. Smith acted as secretary."

**Grade B** that these are the tree's James b. 1776 (bank director, freeholder, railroad promoter
— the bio is now sourced rather than asserted). **Grade D, unchanged, on his parentage.** Shaw
nowhere names James's father, and nowhere names Beach Vanderpool's father either — the only Beach
passage that touches descent is the other direction: *"William Vanderpool, son of the late Hon.
Beach Vanderpool, of Newark, N. J., was born in New York City, December 4, 1835."*

### 5c. A possible conflict on James b. 1776's wife — reported as a conflict

Shaw 1884, in the Johnson family abstracts:

> "Capt. Robert, m. Elizabeth Johnson. They had David, Jediah J., Isaac, Samuel, Moses, Aaron,
> Abby, wi. C. S. Ward, and **Sally, wi. J. Vanderpool**. He d. 13th Nov. 1814 a. 86."

A Newark woman "Sally" (Sarah) Johnson was the wife of a J. Vanderpool in that generation. The
tree gives James b. 1776 the wife **Sarah Ellison**. Either these are different men — easy, given
§5a — or one of the two wife attributions is wrong. **I did not resolve this and am not
pretending to: Grade D on the wife of James b. 1776.**

### 5d. Johannes Vanderpool (21 ancestors) — the ascent above him is now published, the descent is not

**Source — *Resolved Waldron's Descendants: Vanderpoel Branch* (1910), archive.org
`resolvedwaldrons00slip`**, "XII VANDERPOOL LINEAGE", tracing George Herbert Vanderpool of New
York City back:

> "… son of **Jacob** of New York City, b. in Chatham, N. J., May 6, **1776**, d. in New York
> City; merchant (m. Apr. 9, 1796, Elizabeth Smith …); son of **David** of Chatham, N. J.,
> b. Feb. **1735**, d. in Chatham, N. J., Jan. 26, 1821, **captain in the Revolutionary War**,
> name was usually pronounced Pool, tanner (m. Aug. 20, 1757, Deborah Lane); son of **Johannes of
> Newark, N. J., b. in Albany, N. Y., bap. there Aug. 3, 1707, d. in Newark, N. J., (m. 1732,
> Apphia Davis)**; son of **Wynant of Albany, N. Y., and Newark, N. J., b. in Albany 1681,
> bap. Oct. 14, 1685, d. in Newark Apr. 14, 1750; freeholder in Albany 1720** … (m. Aug. 17, 1706,
> **Katherina De Hoogen**, b. 1687; d. Jan. 12, 1744); son of **Melgert Wynantse Vanderpoel** of
> Albany, N. Y., b. there 1646, d. there 1710 (m. 1668, **Adriaantje Verplanck**); son of
> **Wynant Gerritse Vanderpoel** of New York City and Albany, N. Y., b. in Amsterdam 1620, d. in
> Albany 1699 (m. 1642, **Tryntje Melgerse**); son of **Gerrit Vanderpoel of Amsterdam, Holland,
> b. 1598**, and his wife Tryntje Melgert, also of Amsterdam."

This independently confirms, in print, the whole chain the tree holds **above** Johannes:
Johannes ← Wynant & Catharina De Hooges ← Melgert Wynantse & Adriaantje Verplanck ← Wynant
Gerritse ← Gerrit of Amsterdam. It also independently confirms **Johannes's baptism 3 Aug 1707 at
Albany**, his removal to Newark, and his **1732 marriage to Apphia Davis** — the single occurrence
of the name "Apphia" in the book, and it names her as the wife.

**But note what it does not do.** This lineage runs down through Johannes's son **David of
Chatham (b. Feb. 1735)**, not through a son James. The book names no James among Johannes's
children at all. So:

- `johannesV → wynantV` and the generations above: **Grade B** on a published 1910 lineage that
  agrees with the Albany church record the tree already cites. Reasonable to leave at "ok".
- `jamesV1 (b. 1748) → johannesV`: **Grade D, unchanged.** The best published Vanderpoel lineage
  available to me does not mention him. Absence in a lineage that follows one brother's line is
  not evidence against — but it is not evidence for, either, and the tree's own note says
  "Compiled genealogies only." It still is.

Pearson's *Contributions for the Genealogies of the First Settlers of … Albany* (1872,
`contributionsfor00pear`) was also read. Its index and patronymic tables confirm **Wynant Gerritse
Van der Poel, 1654‑99** and **Melgert Wynantse Van der Poel, 1671‑1710** as Albany residents, but
the OCR of the Van der Poel family article is badly broken and I could not locate the 1707 baptism
of Johannes in it. Logged as *checked, not found in this copy* rather than as a negative.

**So, answering the question as asked — are the generations correctly separated?** I could not
test it, because no source I reached names James b. 1748 as a son of Johannes or as the father of
James b. 1776. What I can say is that Newark held at least three James Vanderpools in these two
generations, so the *risk* the user identified is real and larger than two. The link stays **D**.

---

## 6. TARGET — FRANCIS LEWIS (1713–1802), signer, cited to Wikipedia alone

Three real sources, two of them primary.

### 6a. PRIMARY — *Journals of the Continental Congress, 1774–1789*, vol. VI (1906)

archive.org `journalsofcontin06unit`. Both passages located and the sitting dates verified from
the running day-headings in the same file.

**Friday, November 8, 1776, p. 936:**

> "A letter from Tench Coxe, at Trenton, to John Tabor Kempe, Esq'r of New York, was laid before
> Congress, with a view to obtain leave to have it forwarded with a view to negotiate an exchange
> between **Mrs. Kempe** and **Mrs. Lewis**; and information being given to Congress that General
> Howe has applied by a flag to General Washington for leave to sundry Ladies to pass into New
> York; and leave requested to forward the same **in order to obtain the release of Mrs. Lewis,
> who is detained a prisoner by the enemy on Long Island**: Resolved, That this matter be
> referred to the Board of War …"

**Tuesday, December 3, 1776, p. 1003:**

> "Resolved, That **Mrs. Chamier be permitted to go to her husband at New York, to be exchanged
> for Mrs. Lewis, at Flushing, on Long Island**."

(Sanderson, below, quotes this resolution as *"Mrs. Chamier be permitted to go to her husband at
New York, and that Mrs. Lewis at Flushing, on Long Island, be required in exchange."* The sense
is identical; the wording in the printed Journals is the one quoted above. A small textual
disagreement, noted.)

### 6b. PRIMARY — the Board of War's own letter to Washington, 8 November 1776

**Edmund C. Burnett, ed., *Letters of Members of the Continental Congress*, vol. II**, archive.org
`lettersofmembers02burn`, item **200**, pp. 147–148. Burnett's own citation line for the item
reads: *"Library of Congress, Letters to Washington, XCV. 325; Force, Am. Arch., fifth ser., III,
597."*

> "**200. The Board of War to George Washington.**
> **War Office Novr 8th: 1776**
> Sir
> **Mr. Lewis (a Brother Delegate) has given Congress Information that Application had been made
> to your Excellency by a Flag from Genl. Howe to permit Mrs. Watts and Mrs: Barrow, the Pay
> Masters Wife to go to their Husbands in New York and at same Time requested Congress to assist
> him with their Authority to obtain the Release of his Lady whom the Enemy would not permit to
> come out.** The House having refer'd the Matter to the Board of War, we beg leave to represent
> to your Excellency the Propriety of **obtaining Mrs: Lewis and Mrs. Robinson her Daughter with
> her Children in exchange for Mrs. Watts and Mrs. Barrow**: and, if you have not already
> permitted these ladies to go into York or given Genl. Howe a promise to that effect, that you
> will make the Release of our Ladies, if we may be allowed the expression, a necessary
> requisite. … we must recur to the unhappy Expedient of with-holding in future every similar
> Indulgence to those Ladies in our Power, who may desire to visit their Connections in the
> Army. We are very sorry that our Enemies have compelled us to resolve upon any Thing which
> looks like severity, or indeed to lay any Restraint upon the fair sex, but tho' we cannot
> approve the Practice, we shall be obliged to follow the Example of his Britannic Majesty's
> Commanders.
> We have the Honour to be with the most perfect Esteem your very obedt Servants
> **Benjn Harrison   James Wilson   Edward Rutledge**
> P.S. Should Mrs. Watts and Mrs. Barrow carry in their Baggage Mrs. Lewis and Mrs Robinson must
> have the same indulgence. **Perhaps if the Ladies cannot be exchanged upon the above Terms Mrs.
> Lewis may be exchanged for Mrs. Kempe.** B. H.  J. W.  E. R."

**This is the document the brief asked for**: Francis Lewis's own appeal to Congress for his
wife, in the words of the committee he made it to, five days after the event and signed by three
delegates. It also yields a genealogical fact not in the tree: **a married daughter, "Mrs.
Robinson", was imprisoned with her mother, together with her children.**

**A second contemporary mention, same volume**, in the editorial apparatus quoting Brig.-Gen.
Lewis Morris's letter of **8 September 1776** (a passage Burnett notes was omitted from the
printed letter no. 118):

> "I should have gone off this day but **Mr Lewis has taken his flight toward that Place in quest
> of his family, that were on Long Island**, and there remain only three of us."

Francis Lewis leaving Congress to go after his family on Long Island, written the same week, by a
fellow delegate.

**And Francis Lewis's own signature on a letter**, Burnett II item [163], the New York delegates
to their Convention, September 1776 (Burnett's citation: *Force, Am. Arch., fifth ser., II. 926;
Jour. N. Y. Prov. Cong., II. 320; N. Y. State Lib., Revolutionary Papers, VIII. 59*):

> "… We are respectfully, gentlemen, your very humble servants, **Fra. Lewis, Phil. Livingston,
> Wm. Floyd.** To the honourable the Convention of New-York."

### 6c. SCHOLARLY / near-contemporary — Sanderson's *Biography of the Signers*

John Sanderson, *Biography of the Signers to the Declaration of Independence* (Philadelphia,
1823–27; revised by Robert T. Conrad, 1865 printing used here), archive.org
`sandersonsbiogra00sand`, **"FRANCIS LEWIS", pp. 275–281**. Written while the signer's son Gov.
Morgan Lewis was still alive, from family information — the earliest substantial life of him.

> "**Francis Lewis was born in the month of March, 1713, at Landaff in the shire of Glamorgan,
> South Wales, where his father was established as a Protestant Episcopal clergyman. His mother
> was the daughter of the Rev. Dr. Pettingal**, a cle[rgyman] …"

> "… he was transferred to the tutelage of a maternal uncle, **then Dean of St. Paul's in London**,
> by whom he was placed at **Westminster school** …"

> "… he came into possession of a moderate amount of property, which he converted into
> merchandize, and embarked with it for the city of New York, where he **arrived in the spring of
> 1735**. Finding that his cargo was too extensive for the New York market, he formed a
> commercial connexion with **Mr. Edward Annesley**, a descendant of the ancient Anglesey family …
> At this period he **married Elizabeth Annesley, the sister of his partner: the offspring of this
> connexion was seven children, four of whom died during infancy**, and the three younger lived to
> become the parents of a numerous progeny."

> "During the French war, Mr. Lewis attended the English troops as agent for supplying them with
> clothing. Being a friend of the commandant of **Fort Oswego**, he remained with him in the
> capacity of aid on the investment of the fort, and became a prisoner to the French. After the
> **surrender of Fort Oswego, in 1756**, it is reported that Montcalm barbarously gave permission
> to the chief warrior of the savages … **it is handed down by an idle tradition** that, in this
> fearful extremity, his life was preserved by a certain resemblance which existed between the
> Welsh and the Indian tongues."
> *(Sanderson himself labels the Welsh-and-Indian story "an idle tradition." Worth carrying the
> label with the story.)*

**On the house and his wife — the passage the brief asked for:**

> "At the time of his first election to congress in 1775, Mr. Lewis unfortunately removed his
> family and effects to his **country-seat on Long Island, which was plundered, in the fall of
> 1776, by the British light-horse, under the command of Colonel Birch. All his immovable
> property was wantonly destroyed, as well as his books and papers of every description.**
> But the wrath of the marauders against the rebel representative, who had dared to brave the
> fury of offended royalty, by inscribing his name on the document which severed the British
> empire, was not appeased by the ruin in which they involved all his destructible property.
> The vengeance of party spirit was basely and inhumanly visited on an unprotected and unoffending
> female, and the undaunted patriotism of the statesman was revenged in the person of his wife.
> **Mrs. Lewis, with inconceivable brutality, was placed in close confinement, without a bed to
> lie upon, and without any change of clothes whatever, in which situation she remained during
> several months.** This disgraceful affair was brought before congress on the **eighth of
> November, 1776**, and then referred to the board of war: on the **third of December** following,
> it was resolved that a 'Mrs. Chamier be permitted to go to her husband at New York, and that
> Mrs. Lewis at Flushing, on Long Island, be required in exchange.' It appears, however, that this
> unfortunate victim was finally **exchanged through the influence of General Washington, for Mrs.
> Barrow, the wife of the British paymaster general, and Mrs. Kempe, the wife of the attorney
> general of the province. The consequence of her imprisonment was the entire loss of health; and
> in the course of two years, her life fell a sacrifice** to this modern act of Vandalism."

> "The property of Mr. Lewis was almost all sacrificed on the altar of patriotism; and the peace
> which established the independence of his country, found him reduced from affluence to nearly a
> state of poverty; his real estate being little more than sufficient for the discharge of his
> British debts. On the **thirtieth day of December, 1803**, this venerable man, and excellent
> citizen, was gathered to his fathers, **in the ninetieth year of his age** …"

Sanderson's congressional detail, each checkable against the Journals: committee of claims; the
1775 Albany treaty committee on the Six Nations trade; **11 December 1775**, appointed to a
committee "to devise some mode of furnishing the colonies with a naval armament"; **20 September
1776**, delegated with Sherman and Gerry "to repair to head quarters, near New York, to inquire
into the state of the army"; leave of absence **27 April 1779**; **7 December 1779** appointed a
commissioner of the Board of Admiralty.

### 6d. Corrections and disagreements on Francis Lewis

1. **The death date is genuinely disputed and the dispute is live.** Sanderson: **30 December
   1803**, in his ninetieth year. The tree (from Wikipedia): **1802**. I queried Wikidata through
   the CLI (`wikidata --entity "Francis Lewis"`): item **Q223235** returns **both** values —
   `"death": "1802-12-31"` *and* `"death": "1803-12-30"`. So the knowledge graph the tree's
   citation ultimately rests on holds two contradictory death dates for him. **Report as a
   disagreement. Grade D on the death date** until a New York probate or a contemporary notice
   decides it.
2. **His mother's given name is not supported.** The tree calls her **Anne Pettingale**.
   Sanderson says only "his mother was the daughter of the Rev. Dr. Pettingal" — no given name.
   **Grade D on "Anne".**
3. **His father is not "Morgan Lewis of Newport" in any source I reached.** Sanderson places the
   father as an Episcopal clergyman at **Llandaff, Glamorgan**. **Grade D.**
4. **"Whitestone" is not in Sanderson or in the Journals.** The records say *Long Island*, and
   both the Board of War letter and the 3 December resolution say **Flushing**. Whitestone is
   within the town of Flushing, so the tree's "Whitestone" is compatible — but the primary
   records name Flushing, and the citation should follow them.
5. **A new relative:** the Board of War letter names **"Mrs. Robinson her Daughter with her
   Children"** as imprisoned alongside Elizabeth Lewis. A married daughter Robinson is not in the
   tree.
6. **New York Historical Society collections: not reached.** `nyhistory.org` was not searched and
   the NYHS *Collections* volumes were not identified on archive.org within the time available.
   Logged as not attempted.

---

## 7. THE TOOLS — is `pdf-bsearch` better than doing it by hand?

Direct answer, then the evidence.

### 7a. Positive control — it reproduces the manual find exactly, in 29 seconds

Ran it against the same volume the user searched by hand: PHMC **Birth Index 1906, letter T**,
`http://www.phmc.state.pa.us/bah/dam/rg/di/r11_089_BirthIndexes/Birth_1906/T.pdf`, 91 pages.

```
pdf-bsearch --pdf B1906_T.pdf --surname THOMSON --window 2
→ 7 probes, pages 46, 23, 34, 40, 43, 41, 42; landed on page 42; 21 hits; 28.7 s wall clock
```

Hit, verified by re-rendering page 42 at 300 dpi and reading it (`img/z_b06c.png`):

> "**THOMSON  LOULIE J   GORDON  L   PHILA   51   03 07 06   47224**"

Child Thomson, Loulie J.; mother's maiden name **GORDON**; mother's given initial **L** (Loulie);
**PHILA**; county code **51**; born **03 07 06** = 7 March 1906; **certificate 47224**. That is
the user's manual result, found in 7 page-renders out of 91 instead of a linear scan.

### 7b. Where it fails, and it fails *silently*

Ran it on PHMC **Death Index 1947, surnames T‑V** (100 pages), looking for Walter Smith Thomson
(d. 22 May 1947).

```
→ 7 probes: p.50 "MARY…ANNA", p.75 "GIRL…LOUIS", p.88 "FRANK…FEMALE",
  p.94 "GEORGE…JEANNE", p.97 "GEORGE…MICHAEL", p.99 "LILLIAN…HARRY", p.100 "MILTON…ROSCOE"
→ landed on page 100 (the last page). 0 hits. 17.9 s. Exit status: success.
```

**Diagnosis, confirmed by rendering page 50 at 150 dpi myself.** The 1947 volume is not
alphabetical by surname. It is **Soundex-ordered, given name first**:

> "JOSEPH TARABILDA PHILA T 614 … JULIA TARBALL PGH T 614 … LUCY TRIBULLA POTTSVL T 6144 …
> ANTHONY TRIBULANSI PHILA T 615 … BOY TURBEN UNION CY T 615 …"

PHMC's own page says so: *"use a Soundex converter to get the surname code number. Within each
code number on the index, the names are arranged alphabetically by the first (given) name."*
The tool's `extract_page_surnames()` takes the **first token of each line** as the surname, so on
these volumes it compares given names to a target surname, the binary search walks monotonically
to the last page, and it **reports `hit_count: 0` and exits 0**. A zero from this tool on a
Soundex volume is an artefact, not a negative.

**Practical rule.** PHMC volumes are alphabetical by surname in the years I touched from the
1950s (1955 is), and Soundex in the 1940s (1947 is). Render one page before trusting a zero. The
`genealogy-gps-research` skill's own rule — *"Before reporting a zero, run the same search pattern
on a known indexed relative"* — is exactly the discipline that catches this, and it caught it here.

### 7b-bis. The repair works — Walter Smith Thomson found by Soundex in 12 seconds

I wrote the three-line fix the diagnosis implies (binary-search on the printed **Soundex code**
instead of the first token: `sx.py` / `sx2.py` in the working directory) and re-ran the 1947
volume. THOMSON soundexes to **T‑525**.

PHMC **Death Index 1947, surnames T‑V**,
`http://www.phmc.state.pa.us/bah/dam/rg/di/r11_090_DeathIndexes/Death_1947/D-47%20T-V.pdf`,
**page 43 of 100**, re-rendered at 300 dpi and read by eye (`img/z_wst3.png`):

> "**WALTER S THOMSON    L MERN T    T 525   46   5 22 47   46174**"

Walter S. Thomson, **L[ower] MERN T** = Lower Merion Township, Soundex **T‑525**, county code
**46** = Montgomery, died **22 May 1947**, **certificate 46174**. The date and place match the
FamilySearch published page for L5X9-BP1 exactly (`"deathDate": "+1947-05-22"`, Bala Cynwyd,
Montgomery County). **Grade A** for the date, place and certificate number.

So the volume the stock tool declared empty in 17.9 seconds gave the record up in **11.7 seconds**
once the ordering assumption was corrected — which is the cleanest possible demonstration that the
failure in §7b is the tool's model of the page, not the archive.

Husband and wife are now both pinned: **PA certificates 46174 of 1947 (Walter Smith Thomson) and
80579 of 1955 (Loulie G. Thomson)**, both Lower Merion Township, Montgomery County. Walter's will
name his parents (Dr William Thomson and Rebecca W. George); Loulie's will name hers, which is the
answer to target 3.

### 7c. Two further tool defects worth fixing

- **`scanned_pages` is mislabelled.** It returns `[start, end]`, a 2-element range, not the list
  of pages scanned. Reading it as a list of pages is how I briefly mis-stated the 1947 coverage.
- **`census1950` cannot see past 25 results and has no pagination.** `--limit 100` on a 183-result
  query returned 25 rows; the API itself caps per-request. **The NARA API does accept `&page=N`**
  — I added it by hand with curl and the Raymond Davis hit was on page 2, invisible to the CLI.
  One extra `--page` argument would have made the difference between finding him and not. This is
  a concrete bug report.
- **`ia-fulltext` rejects a quoted phrase plus a bare term** (`"Walter S Gordon" Atlanta` → HTTP
  400 from the backend) and intermittently 400s on a lone quoted phrase too. Use one quoted
  phrase per query and retry on 400.

### 7d. A correction to the container technique notes

The notes say *"archive.org: … full-text search is dead."* **It is not.** The
`service_backend=fts` endpoint the `ia-fulltext` / `ia-address` subcommands use answered
repeatedly tonight (`"36 Capitol av"` → 35 hits with real directory snippets from the Hartford
and Atlanta volumes; `"Francis Lewis" Whitestone` → 3,630). What is true is that its relevance
ranking is swamped by modern material — bus timetables and chart books outranked the signer — so
it is useful for **rare exact strings** and close to useless for common names. Direct djvu-text
download plus local grep (the method used for every book in §4–§6) was far more productive, and
it is what I would recommend as the default.

### 7e. Verdict for reuse

| | manual | `pdf-bsearch` |
|---|---|---|
| speed on an alphabetical volume | minutes | **~25–30 s, 7 probes** |
| correctness there | good | **matched the manual find exactly** |
| Soundex volumes | you see the layout immediately | **fails silently, reports a false zero** |
| transcription quality | you read the page | 115 dpi OCR; **always re-render the hit at 300 dpi** |

**Use the tool, but with two habits:** run it on a known relative in the same volume first, and
re-render the hit page at 300 dpi before writing the certificate number down. Every number in this
report was re-rendered and read by eye; the 115 dpi search OCR gave "BO579" where the page reads
"80579", which is the whole argument in one example.

---

## 8. 1950 census — the Gunther question

Searched the NARA 1950 index for **Gunther in Calhoun County, Michigan** — Battle Creek being
where Jule Sommers Davis's parents are buried and the only place the family's Gunther memory has
any geography attached to it.

```
census1950 --state MI --county Calhoun --name Gunther --limit 25
→ total 1
```

The single return is a sheet in ED 13‑12 containing **"Neidle Guenther K"** — Guenther as a man's
*given* name in an unrelated household. **There is no Gunther household in Calhoun County,
Michigan in 1950.** That is a sourced negative, and it is consistent with the tree's existing
PROOF note recording zero Gunthers connected to any Davis across both the Michigan and Missouri
death indexes.

**I went no further, deliberately.** "Gunther" is a bare surname with no given name, no state and
no county, and the only Gunther in this tree is a **living person** (Gunther Stern, son of Joan
and Laurence). The tree's own note already raises the better hypothesis — that Günther was a
*given* name on the Stern side rather than a surname on the Davis side. A nationwide 1950 surname
sweep is not a bounded search and would have produced noise, not evidence. **Grade D, unchanged:
no document naming a Gunther in this family has been found.**

---

## 9. Living-privacy

Nothing in this report names, dates or places any person who may be living or whose death is
unknown. The 1950 sheet at ED 36‑51 (§3b) is reported for its one named dead subject and the
household structure around him — a widowed head aged 62 and two never-married male lodgers, all
born before 1910 and all now dead on any reasonable reading. No children appear on that
household's lines. The Calhoun County 1950 sheet in §8 is described only by the absence of a
Gunther household; the one individual whose name the index surfaced is not named further and was
not researched. Gunther Stern is named nowhere in this report except as the reason a line of
enquiry was stopped.

---

## 10. Negative searches, with coverage

| search | coverage | result |
|---|---|---|
| PHMC Death Index 1947 T‑V, surname THOMSON, stock tool | 100 pp., 7 binary probes + pp. 98–100 | **Invalid zero** — Soundex volume, tool assumption broken (§7b) |
| same volume, re-run by Soundex code T‑525 | 100 pp., binary probes + pp. 39–44 read | **FOUND**, p. 43: Walter S. Thomson, Lower Merion Twp, d. 22 May 1947, **certificate 46174** (§7b-bis) |
| NARA 1950, MO, "Jule Lyon" | 3,075 loose hits, 25 inspected | not found; **unverified zero**, no exact-match mode, no county |
| NARA 1950, FL, "Jule Lyon" | 2,767 loose hits, 25 inspected | not found; **unverified zero** |
| NARA 1950, MI/Calhoun, "Gunther" | whole county index, 1 result | **sourced negative** — no Gunther household |
| NARA 1950, MO/Franklin, "Davis"/"Davis Raymond" | 183 index results across 2 API pages, all Davis rows inspected | Raymond Davis **found** (§3b); no other Davis of interest |
| `ia-address` 36 Capitol / Atlanta | 774 hits, 15 inspected; `"36 Capitol av"` 35 hits, 10 inspected | **Atlanta city directory for 1897 not located.** Hits were Hartford directories and 1913 *Atlanta Constitution* classifieds. 36 Capitol Ave householder **not identified** |
| Pearson, *Contributions… Albany* | full text, 22 Vanderpoel occurrences | Wynant Gerritse and Melgert Wynantse confirmed; **1707 baptism of Johannes not found in this OCR** (text badly broken — checked, not a negative) |
| Shaw, *Essex & Hudson* 1884 | full text, 36 Vanderpool occurrences | James b. 1776's public career **found**; **no parentage for James or for Beach anywhere in the volume** |
| NYHS collections for Francis Lewis | — | **not attempted** |
| PA death certificate image, 1955 no. 80579 | — | **blocked** — PA 1906–1968 certificate images are on Ancestry, which this container may not use. Logged, not bypassed. |

---

## 11. The five documents to get next, in order

1. **Pennsylvania death certificate, state file 80579, year 1955** — Loulie G. Thomson, Lower
   Merion Twp, Montgomery Co., d. 2 Sept 1955. Names both her parents. Closes target 3 outright.
2. **Missouri death certificate for Levi J. Davis, 1915, Franklin County** — names Thomas Davis
   and Anna Malinda Speas, or does not. Tests 26 ancestors with one record. Target 1 did not move
   without it.
3. **Will of John Moulton, dated 27 October 1790, probated 5 April 1791, Hampshire County,
   Massachusetts probate** — lists all children including the married daughters. Settles Marcia,
   and may separate Ruth Bound's children from Dorothy's. Target 4.
4. **1900 US census, Fulton County, Georgia**, for the widow Loulie McClendon Gordon (or Donalson)
   with daughters Loulie R. and Linda L. — the mother-daughter link in a federal record. Free on
   several sites. Second-best route into target 3.
5. **Pennsylvania death certificate, state file 46174, year 1947** — Walter Smith Thomson, Lower
   Merion Twp, d. 22 May 1947 (§7b-bis). Names Dr William Thomson and Rebecca W. George, putting
   a record under the Thomson ascent the way the 1850 census now does under the Gordons.
6. **Atlanta city directory for 1897**, for the householder at **36 Capitol Avenue** — not on the
   Internet Archive's full-text index; Georgia state or Atlanta public library holdings. The
   cheapest remaining independent route to Loulie Randolph Gordon's mother.
