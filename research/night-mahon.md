# THOMAS DELAWARE MAHON and the Mahon family — record search
Worked 2026-12-25. Dir: /tmp/claude-0/s/325153247784/scratchpad/night/mahon/

SUMMARY: 5 questions. 1 PARTIAL (a real Thomas Mahone in the 2nd Virginia *State*
Regiment, but NOT the 2nd Virginia Regiment of the gravestone). 2 ANSWERED NEGATIVE
(no 18 Feb 1795 Mahon-Johnson marriage in Pittsylvania or any of 18 published Virginia
marriage abstracts searched; no Thomas Mahon in Pittsylvania 1767 tithables).
1 ANSWERED POSITIVE AND IMPORTANT (a Thomas Mahone IS on record as an early settler of
Wilberton Township, Fayette County, Illinois, and a documented Pittsylvania Co. VA ->
Fayette Co. IL Mahon migration exists). 1 DEAD (nothing above John Mahon).
Osage County, Missouri: DEAD on available sources.

---

### Q1a. Thomas Mahon of the "2nd Virginia Regiment" — PARTIAL / IMPORTANT CAVEAT

Claim: A **Thomas Mahone** is on a Revolutionary payroll of the **2nd Virginia STATE
Regiment** — not the 2nd Virginia Regiment of the Continental line that the gravestone
names. He is the ONLY Thomas of this surname in the Continental/State payroll index.

Quote: "Mahone, Thomas (2 V. S. R.), W. D. 51, 2."
Source: archive.org `listofrevolution00virg` (Virginia State Library, *List of the
revolutionary soldiers of Virginia, supplement*, 1913), p. 204; identical text in
`listofrevolution00virg_0`. Found by grepping `Mahon[e]?,? ?\(?[A-Za-z, ]{0,30}Thomas`
over the normalised single-line text.
Confidence: CONFIRMED (that the entry exists). SPECULATIVE that it is our man.

The two abbreviations matter and the compiler spells them out:

Quote: "The references \"1 V. R.,\" etc., are to the Virginia regiments in the
Continental line, while those marked \"1. V. S. R.\" and \"2 V. S. R.\" are to the two
regiments of the Virginia State line serving in the Continental army."
Source: `listofrevolution00virg`, introduction, p. 9. Found by grepping `V\. S\. R\.`

Quote: "W. D.: War Department. Photographs of the payrolls of the Virginia. Continental
line, referred to by folders (353 folders)."
Source: `listofrevolution00virg`, list of references. Found by grepping `W\. ?D\.: `
Confidence: CONFIRMED.

So the citation to chase in person is: War Department Virginia payroll photographs,
folder 51, page 2, 2nd Virginia State Regiment. A gravestone cut long after the fact
could easily have compressed "2nd Virginia State Regiment" to "2 VA REGMT" — but it is
equally possible the stone is simply wrong. Do not record "2nd Virginia Regiment".

Note a cluster of Mahones in the same two State regiments, which may or may not be kin:
Quote: "Mahone, Dudley (1 V. S. R.), W. D. 27, 1. Mahone (Mahon, Mohon, Mohorn),
Mathias (2 V. S. R.), W. D. 54, 1. 4, 5. Mahone (Mahon), Merrit (2 V. S. R.). W. D. 50,
1, 4. Mahone, Thomas (2 V. S. R.), W. D. 51, 2."
Source: same page. Confidence: CONFIRMED that the entries exist; SPECULATIVE as kinship.

### Q1b. COMPETING CANDIDATES — do not merge these men

There are at least three distinct "Thomas Mahon/Mahan/Mahone" index entries in Virginia
Revolutionary records, from different record groups:

(i) Thomas Mahone, 2nd Virginia State Regiment (above).

(ii) Quote: "Mahon, Thomas, Pitts., 57."
(iii) Quote: "Mahan, Thomas, Pitts., 38."
Source for both: archive.org `listofrevolution09virg` (*List of the revolutionary
soldiers of Virginia*, 1912), p. 205, and the same list in `eighthannualrepo00virg`.
Found by grepping `Mahan|Mahon`.
Confidence: CONFIRMED that the entries exist.

**TRAP — "Pitts." is NOT Pittsylvania.** I checked the key before believing it:
Quote: "Pitts.: Pittsburg. A MS. list of militia paid off at Pittsburg (Fort Pitt)."
Source: `listofrevolution09virg`, list of references, p. 13. Found by grepping `Pitts\.`
Confidence: CONFIRMED.
So (ii) and (iii) are militiamen paid off at Fort Pitt — far western Virginia, not
Pittsylvania County in the Southside. They are probably two spellings of one man, or two
men, on different pages (57 and 38) of the same Pittsburg roll. Several published
Mahon trees have, I suspect, mistaken "Pitts." for Pittsylvania; that inference is
unsupported.

(iv) "Mahoney, Thomas (Prince William), S. of W. 1835, Pen. 2, 93." — a pensioner, but
surname Mahoney and the wrong county. Source: `eighthannualrepo00virg`. Different man.

### Q1c. No pension and no Saffell entry — ANSWERED NEGATIVE

- Searched W. T. R. Saffell, *Records of the Revolutionary War* (1858), archive.org
  `saffell-w.-t.-r.-records-of-the-revolutionary-war-pudney-russell-1858`, grepping
  `Mah[aoe]n` over the whole normalised text: **no Thomas Mahon/Mahone/Mahan anywhere**
  (only John Mahony gunner, Charles Mahon, Morris/Mathew/Roger McMahon etc., all in
  Pennsylvania, Maryland and New York units).
- Searched J. T. McAllister, *Virginia Militia in the Revolutionary War*, archive.org
  `virginiamilitiai00mcal`, same grep: only "McMahon, John" and "Mahan, James, 79,
  Whitely, Kentucky". **No Thomas.**
- Searched the 1840 **Census of Pensioners**, archive.org `censusofpensione00unit`, for
  `Mah[aoe]n`: no Mahon pensioner in any state. The Fayette County, Illinois entry reads
  in full:
  Quote: "FAYETTE COUNTY. i'^auiel Cbristiau . 85 George W. Christian, Henry Ginger 94
  William Rodger."
  Source: `censusofpensione00unit`, Illinois section. Found by grepping `FAYETTE COUNTY`.
  Confidence: CONFIRMED. So Thomas Mahon was **not** a pensioner resident in Fayette
  County, Illinois on 1 June 1840. (He may have died before the enumeration, or — more
  likely — he never drew a pension, which is why no pension file surfaces.)
  Sidelight that corroborates the Illinois locality: Henry Ginger, the other Fayette
  County pensioner, is named in the 1878 county history in the SAME list of Wilberton
  Township old settlers as Thomas Mahone (see Q4).
- **Gwathmey's *Historical Register of Virginians in the Revolution* is not on
  archive.org** (metadata searches for the title and for "Gwathmey" return nothing
  relevant; `title:(historical register of Virginians in the revolution)` = 0 hits). Not
  consulted.
- **The National Archives catalog API could not be used.** Every documented endpoint
  (`/api/v2/records/search`, `/api/v1`, `/proxy/records/search`, `/OpaAPI/api/v1/`)
  returns the catalogue's HTML single-page app with `x-cache: Error from cloudfront`; the
  v2 API needs an `x-api-key` we do not have. `api.archives.gov` is refused by the proxy
  (502). This question is open and worth an hour of a human with a NARA API key.

---

### Q2. Pittsylvania County, Virginia — PARTIAL (negative on Thomas; positive on family)

**No Thomas Mahon in the published Pittsylvania marriage bonds 1767-1805.** The only
Mahon-surname grooms in the whole volume are:
Quote: "1800, Alexander MAHAN and Katherine Ball. Married by Rev. Thomas Douglas. p 29
2 March 1795. James MAHAN and Mary Nowlin. Sur. Joseph Devin. Bryan Ward Nowlin One ae
for Mary. Married by Rev. Richard Elliott. ... 26 March 1805. Samuel MAHUE and Tinah
Groff, dau. of Samuel Groff who consents. Sur. William.Tunstall."
Source: archive.org `marriagebondsmin00knor_0`, Knorr, *Marriage bonds and ministers'
returns of Pittsylvania County, Virginia, 1767-1805*. Found by grepping `Mah[aoe]n`;
I then enumerated every all-caps surname matching `M[AO]H[A-Z]+` in the volume and the
complete set is just **MAHAN** and **MAHUE**.
Confidence: CONFIRMED (negative).

One other Mahan appears as a bondsman:
Quote: "March 1789. Thomas BALL and Elender Dyer, daue of James Dyer who consents, Sure
Alexander Mahan."
Source: same. Confidence: CONFIRMED.

**No Mahon/Mahan in the published Pittsylvania 1767 tithables.** The first list (George
Jefferson's, Camden Parish) and its continuations are printed in the Virginia Magazine:
Quote: "FIRST LIST OF TITHABLES OF PITTSYLVANIA COUNTY, YEAR 1767. (Contributed by Mrs.
N. E. Clement, Chatham, Va.) A List of Tithables and Lands Taken by George Jefferson (l)
in Pittsylvania County and Cambden Parish for the year 1767."
Source: local file /tmp/claude-0/s/325153247784/scratchpad/gen/vm/virginiamagazine23bruc.txt,
found by grepping `Tithables of Pittsylvania`. I then extracted every capital-M word in
each printed instalment: the M surnames are Matlock, Mays, McLin, Meredith, Mersaux,
Miles, Miller, Mills, Milner, Morris, Mullens/Mullins, McCarty, Milum, Mustein,
MacMillion, Macconoway, Madding, Maples, Mason, Munkers, Murphy, Musick, McDaniel,
McGuffey, Medler, Mines. **No Mahon, Mahan or Mahone.**
Confidence: CONFIRMED (negative), but note this covers only the portion of the county
in one taker's list, not the whole county.

**Clement's *History of Pittsylvania County, Virginia* (archive.org
`historyofpittsyl0000clem`) is lending-restricted**; the djvu.txt is a 172-byte error
page and the search-inside endpoints return 403/404. Not consulted. This is the single
most likely printed source still to check for a Pittsylvania Mahon family.

**No John Mahon of Pittsylvania County.** The only John of the surname in the Virginia
Revolutionary index is:
Quote: "Mahon, John, H. D. Oct. 1779, 50; H. D. 1833-4, Doc. 34, 12; Misc. Pets. 1791
(Nov. 10, 1779); Pitts., 31; War 4, 51, 276."
Source: `eighthannualrepo00virg` / `listofrevolution09virg`. Found by grepping `Mahon`.
Again "Pitts." = Pittsburg. Separately a Lieutenant John Mahon served in the Continental
line:
Quote: "Lieutena?its. ... Mahon, John, Tyree, James,"
Source: /tmp/claude-0/s/325153247784/scratchpad/gen/vm/virginiamagazine02bruc.txt,
"VIRGINIA TROOPS IN CONTINENTAL LINE", p. 255. Found by grepping `Mahon, John, Tyree`.
Confidence: CONFIRMED that both entries exist; **no evidence whatever** connects either
to a Thomas born 1759, and nothing names a Jane Byrd or Jane Dial. Do not write either in.

### Q3. The 18 February 1795 marriage to Elizabeth Johnson — ANSWERED NEGATIVE

**Not found in any published Virginia marriage abstract I could search.** I downloaded
and grepped (pattern `Mah[aoeu][ne]`, and separately `Thomas[,.]? ?Mah[aoeu][ne]` and
`Mah[aoeu][ne][a-z]*,? ?Thomas`, over normalised text) these volumes:

- Pittsylvania 1767-1805 (`marriagebondsmin00knor_0`) — Mahan/Mahue only, no Thomas
- Charlotte 1764-1815 (`marriagebondsmin00knor_3`) — Mahon appears ONLY as the officiating
  Rev. William Mahon, e.g. Quote: "8 January 1793, Stephen BEDFORD and Jane Daniel. Sur.
  John Danicl, Jr. Married 10 January by Rev. William Mahon, p 192"
- Prince Edward 1754-1810 (`marriagebondsmin00knor_4`) — Rev. William Mahon as minister
  and "Sur. Wm. Mahon"; no Thomas
- Powhatan 1777-1830 (`marriagebondsmin00knor`) — one Mahon, far too late:
  Quote: "23 September 1828. Thomas W. MAHON and Phebe Ammonett, 21 years of age, daue of
  Charles Ammonett. Sur. William Bernard."
- Brunswick 1750-1810 (`marriagebondsmin00knor_1`) — **no Mahon at all**
- Sussex 1754-1810 (`marriagebondsmin00knor_2`) — **no Mahon at all**
- Brunswick 1730-1852 (`marriagerecordso00foth`) — **no Mahon at all**
- Mecklenburg 1765-1810 (`marriagerecords100elli`) — **no Mahon at all**
- Louisa 1766-1815 (`marriagesoflouis00will`) — **no Mahon at all**
- Southampton 1751-1853 (`southamptoncount00rick`) and Southampton bonds 1750-1800
  (`marriagebondsofs00chap`) — Mahone/Mahoni/Mahonc present (Daniel Mahone 1772, Fielding
  I. Mahone, J. F. Mahone etc.) but **no Thomas, and nothing in 1795**
- Henry County register 1778-1849 (`marriageregister00virg`) — a real Mahon family
  (Edmund, Reuben, William, Willis, Arminda) but every entry is 1820-1857; **no Thomas**
- Albemarle 1781-1929 (`marriagesofalbem00norf`), Henrico 1680-1808 (`marriagesofhenri00lind`),
  Orange 1747-1810 (`marriagesoforang00knor`), Bedford 1800-1853 (`bedfordcountyvir00unse`),
  Crozier *Early Virginia Marriages* Pt. I (`earlyvirginiamar00croz`) — no Thomas Mahon;
  Crozier has only "William Mahaney and Eleanor Pointer".

I also checked every February 1794-1795 entry in the Pittsylvania volume by grepping
`[0-9] February 179[45]\. [A-Z]` — the grooms are Carter, Cotterall, Elliott, Harris,
Maberry, Payne, Shaw, Shelton, Williams, Young. **No Mahon, and nothing on 18 February.**
Confidence: CONFIRMED (negative) for these counties. The 18 Feb 1795 date and the bride's
name remain **unproved**, and the "key to the whole line" is still missing. Unchecked and
worth checking: Halifax, Franklin, Campbell, Lunenburg, Amelia and Buckingham counties,
none of which has a published marriage abstract on archive.org.

Also note: the given name "Delaware" appears in **no** record I saw. Treat it as
unsupported.

### Q4. Fayette County, Illinois — ANSWERED, and this is the strongest find

**A Thomas Mahone is on record as an early settler of Wilberton Township, Fayette
County, Illinois, "since died".**

Quote: "Among its old settlers may be mentioned the names of Phillip Luster, Jesse
Doolan, Jacob Helm, Wm. Davis, John Edwards, Henry Ginger, Francis Brown, Wm. D. Brown,
Elijah Reece, Abel Manion, David K. Hamel, John W. Peyton, Thomas Mahone, Dr. Mahone,
and Wm. Wilbern, nearly all of whom have since died."
Source: archive.org `il-fayette-1878-brink`, *History of Fayette County, Illinois*
(Brink, 1878), Wilberton Township chapter. Found by grepping `Mah[aoe]n`.
Confidence: CONFIRMED that a Thomas Mahone settled there. LIKELY that he is the man
buried in Mahon-Stephens Cemetery, given surname, township and "since died".

When the family arrived:
Quote: "There appears to have been another tide of emigration set in about 1830, when
the Marions. Mahones, Williams and several other families located along the north side
of the township."
Source: same. Confidence: CONFIRMED. (Consistent with a man born 1759 dying there in 1840.)

**The Pittsylvania County -> Fayette County migration is documented outright**, in the
biography of Thomas Mahone's near kinsman:
Quote: "BENJAMIN MAHON, Or \" Ben \" Mahon, as he is called by every man, woman and
child in the couf»*y, was born November 6th, 1822, in Pittsylvania County, Virginia. His
parents, Doctor and Polly Mahon, were natives of that State, and emigrated to Illinois in
*1833, moving in ox-wagons, and taking fifty-two days to make their journey. On arriving
in Illinois they settled in what is now Wilberton Township, on Section 10, buying a
squatter'^ claiiu and a dog from Anderson Helms, for the sum of nineteen (19) dollars."
Source: `il-fayette-1878-brink`, Biographical Sketches. Found by grepping `BENJAMIN MAHON`.
Confidence: CONFIRMED.
"Doctor" here is a GIVEN name, not a title — the same book's county has a "Doctor C.
WILLIAMS" marrying in Pittsylvania in 1794 — and "Dr. Mahone" in the settler list above
is that same Doctor Mahon. So the two Wilberton Mahones named in 1878 are Thomas and
Doctor. **This makes "Thomas Mahon of Pittsylvania County, Virginia, died Fayette County,
Illinois" a coherent, independently supported proposition for the first time** — though
no source I found states Thomas's own birthplace, birth year, death year or parents.
Confidence that Thomas was Doctor Mahon's father: SPECULATIVE. Do not write it in.

Other Fayette County Mahons, for the record (all CONFIRMED as quoted, relationships
unproved): "In 1835, '36 and '37, Harvey Lee, Asa Lee, Abraham Stearns, John Mahon,
Isaac Washburn..." (Brownstown-area settlers); "Wesley Mahon, John Mahon" among living
pioneers; "the school-house ... near where Thompson Mahon now re[si]des"; "A child of
Pliant Mahon's died in 1837, which was pro¬ bably the first death in the township";
"Elizabeth, who married Ben. Mahan, Esq-" (B. Ward Thompson's daughter). The Fayette
County marriage index 1821-1874 (`fayettecountyill00este`) lists Mahon grooms James,
Jacob L., Preston G., Williamson, Isom G., Isham, John, James P., Jeduthun, Jedithon C.,
Jackson H. — **no William Pope Mahon**, consistent with his having left for Missouri.

No "Mahon-Stephens" or "Stephens" cemetery is named anywhere in the 1878 history, and
no published Fayette County, Illinois cemetery transcription exists on archive.org
(metadata search returns nothing).

### Q5. Osage County, Missouri / William Pope Mahon — DEAD

Nothing found and nothing searchable. There is **no Osage County, Missouri history on
archive.org** (Goodspeed's *History of Cole, Moniteau, Morgan, Benton, Miller, Maries and
Osage Counties, Missouri* is absent; `title:(Osage County) AND title:(history)` returns
only an Osage County, *Kansas* item). I searched the nearest available neighbour,
*History of Franklin, Jefferson, Washington, Crawford & Gasconade counties, Missouri*
(archive.org `historyoffrankli00cape`, 3.8 MB), for `Mah[aoeu][ne]`: only "Mahon- ing
County, Ohio", "Rev. L. M. Mahanay" and "William J. McMahon" of De Soto. **No Mahon
family, no William Pope Mahon.** Confidence: CONFIRMED (negative, within that book).

### Above John Mahon — DEAD
Nothing. No printed Mahon/Mahan/Mahone family genealogy exists on archive.org
(`title:(Mahon family) OR title:(Mahan family) OR title:(Mahone family)` and
`title:(Mahan) AND (genealogy OR descendants OR family)` return only unrelated modern
items and court dockets). Jane Byrd / Jane Dial: **no source searched mentions either.**

---

## Sites that blocked the work
- `catalog.archives.gov` API (all endpoints serve the SPA; v2 needs an api key)
- `historyofpittsyl0000clem` (archive.org lending restriction; search-inside 403)
- `apps.ilsos.gov` Illinois State Archives land and marriage databases (timeout)
- `glorecords.blm.gov` (TLS failure), `lva.virginia.gov` image/catalog (404/500/502)
- Most JSTOR-sourced archive.org items (`jstor-*`) return a 146-byte stub, including
  "Revolutionary Pension Declarations from Pittsylvania County, Va." (jstor-4242943,
  jstor-4242963, jstor-4243206) and "Revolutionary Soldiers Buried in Illinois"
  (jstor-40193961, jstor-40194379). Those five would be worth a human's JSTOR session —
  the Pittsylvania pension declarations in particular.
