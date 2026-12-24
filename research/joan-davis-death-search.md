# Joan Jule Davis: the search for her death, her obituary and her mother's maiden name

Laptop session, 23–24 December 2026. Find a Grave, legacy.com and the Michigan archive are all
refused to the cloud container; this is the run from a home connection. **Result: not found.**
What follows is what was searched, so it is not searched again, plus two things the tree should
change.

## 1. A citation problem: Battle Creek and La Jolla are not on WikiTree

`data.js` has Joan's bio and the `["joan","joan","no","Where Joan was born"]` proof row resting
the Battle Creek and La Jolla claims on the family's WikiTree tree, cited as note 430. I read
both profiles in full. **Neither place appears on either page.** The entire biography of each,
quoted whole:

- **Joan (Davis) Sommers, Davis-84907** — "Joan was born in 1929. She passed away about 2001."
  Sources: "My mother, my memory." Shown as "Joan Sommers formerly Davis aka Stern", daughter of
  Raymond Davis and *[mother unknown]*, wife of Laurence Stern, mother of Gunther Stern. Profile
  manager Gunther Stern, last modified 7 April 2021.
  https://www.wikitree.com/wiki/Davis-84907
- **Raymond Davis, Davis-84908** — "Raymond was born about 1898. He passed away about 1972."
  Sources: "To the best of my knowledge." No parents, no spouse, no places.
  https://www.wikitree.com/wiki/Davis-84908

So WikiTree supports: the name Joan Davis / Stern / Sommers, the father's name Raymond, his
approximate dates, the year of birth 1929 and death about 2001. It does **not** support Battle
Creek, Calhoun County, or La Jolla. Those came from somewhere else — most likely the MyHeritage
tree that the DNA line on each profile points to, which is not public. **The tree should either
find the real source for those two places or mark them as unsourced family report.** As it
stands the strongest geographic claim about Joan rests on a citation that does not contain it.

This matters because Battle Creek is the whole reason for searching Michigan at all.

## 2. No grave for her under any expected name

Find a Grave, searched from a home IP (it 403s the cloud container):

| Search | Result |
|---|---|
| Sommers, died 2001 ±3, California | 36 records. None named Joan or Ann. Nearest: Alva Vernon Sommers, Greenwood Memorial Park, San Diego, d. 2002 — a man. |
| Ann + Sommers, died 2000 ±5 | 15 records, none in California. Nearest by place: Anna "Marie" Spence Sommers, Waldorf, Maryland, 1937–2001 — wrong birth year. |
| Ann + Sommers, born 1927 ±3 | 13 records, no Missouri or Washington D.C. connection. |
| Joan + Sommers, born 1927 ±3 | 7 records. None in California; nearest death 1993, Connecticut. |
| Joan + Davis, born 1927 ±3, died 2001 | 75 records, none matching — none in California, none with a Stern or Sommers name attached. |

**Verdict: no memorial found.** That is a real finding rather than a gap: it means she is not on
Find a Grave under Davis, Stern or Sommers with the expected dates, and a cremation or a private
interment would explain it.

## 3. No obituary found

- legacy.com, searched for Sommers: its San Diego Union-Tribune coverage of 2001 is thin, and
  nothing for a Joan or Ann Sommers of La Jolla came back. The nearest, repeatedly surfaced by
  search engines, is **Anne A. Sommers, 16 December 1918 – 30 November 2011, San Diego**, with a
  Mass at Our Mother of Confidence in University City. Wrong decade, wrong birth year.
  https://www.legacy.com/us/obituaries/sandiegouniontribune/name/anne-sommers-obituary?pid=154845990
- CAGenWeb's San Diego County miscellaneous obituaries, 1950s–2001: the file contains no
  occurrence of the string "Sommer" at all.
  https://www.cagenweb.org/sandiego/obits_misc_1950s-2001.html
- Web searches pairing Sommers with La Jolla, with 2001, and with the names of her sons returned
  nothing. Her son Marcus Stern was a San Diego journalist at the time, so a local death notice
  would be expected to name him; none was found.

**Not refuted, not found.** The San Diego Union-Tribune's own archive and the La Jolla Light are
not free and were not searched. That is the obvious next place.

## 4. One unresolved Battle Creek lead, offered as no more than that

**Jule Frances Dawes**, died 1963, buried 3 May 1963, Mount Olivet Cemetery, Battle Creek,
Calhoun County, lot 104 gravespace 4. No birth date, no parents, no spouse, nothing but a
cemetery transcription.
https://www.findagrave.com/memorial/87606140/jule-frances-dawes

A woman named Jule, in the right town. That is the entire basis for mentioning her, and it is
thin: Dawes is not Davis, nothing connects her to a Raymond, and no record links her to Joan. If
Battle Creek survives the citation problem in section 1, a Calhoun County probate or the Mount
Olivet burial record would be the way to test her. **Verdict: unproven, and probably a
coincidence of a rare given name.**

## 5. Two traps in Find a Grave's search, for whoever searches next

- **The location filter is silently ignored unless `locationId` is supplied.** A search for
  Davis in "Battle Creek, Calhoun County, Michigan" returned 2,241 results from South Carolina,
  New York and Georgia. Only with `locationId=state_24` (Michigan) did filtering actually
  happen. A guessed county id gave a Louisiana burial for a Calhoun County search. **Any Find a
  Grave county search in this project's notes that was run without a verified `locationId`
  should be treated as unfiltered and re-run.**
- **Given-name matching is fuzzy.** A search for "Jule" returns Jules, Julee, Julene, Juleen and
  Julelia. Useful for catching variants, misleading if a count is quoted as exact.

## 6. What is now known, and what would end it

Established, unchanged: she was a 22-year-old roomer in Columbia, Missouri on 24 April 1950, born
in Missouri; she married Laurence Stern in Washington on 12 June 1951; her father was named
Raymond; her mother's given name was Jule, after whom she was named.

The Michigan run is written up separately in `michigan-calhoun-davis.md`: no Davis in Michigan
has a mother named Gunther, so that lead is refuted; but a Raymond Davis was raising a family in
Battle Creek, with a wife named Muriel Morey and two infants who died in 1939 and 1943.

Three things would end this, in order of cost:
1. **Ask the family where Battle Creek and La Jolla came from**, and for Joan's date of death.
   The profile manager is her own son. This is cheaper than any record and resolves section 1.
2. **Her Social Security application (SS-5)**, which names both parents outright. It needs proof
   of death, which a date would supply.
3. **San Diego County death records for 2001**, or the Union-Tribune archive, for the obituary.

None of these needs a browser on a home IP, so none of them is blocked by the thing that makes
these two sessions necessary.
