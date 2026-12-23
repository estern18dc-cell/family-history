# Family tree research — working brief for the laptop session

This file is the hand-off between a Claude session running in the cloud (which holds the
tree and the website) and a Claude session running on the laptop (which has a real browser
and a home IP address, and can therefore reach sites the cloud container cannot).

## What the cloud session cannot reach, and why

Find a Grave, Ancestry's free search pages, the Missouri Historical Society index,
HathiTrust and the Wayback Machine all return HTTP 403 to the cloud container. The block is
on the datacenter IP range, not on the method — plain fetches, a real headless browser
engine and the dedicated fetch tool all get the same refusal. A session on the laptop, on a
home connection, is not blocked.

Three further sites are not blocking anything but defeat scripted access: the Missouri
death-certificate form (POST-only, 404s against its server-side session state), the
St. Louis City marriage portal (500s on every criteria shape) and the Mizzou digital
library search. All three work normally in a browser.

## Priority 1 — the parents of Joan Jule Davis

She is the mother of the four Stern children and the last completely unknown person in the
recent generations. What is established:

- Joan Jule Davis, born about 1927 in Missouri. "Jule" is from family memory, not a document.
- 1950 census: "Davis, Joan, J.", aged 22, never married, born Missouri, a roomer at
  402 Conley Avenue, Columbia, Boone County — a block from the University of Missouri.
  Enumeration district 10-38F, sheet 11, line 13, enumerated 24 April 1950.
- Marriage licence notice, Evening Star, 12 June 1951: "Lawrence Stern, 22, 1323 E st. s.e.,
  and Joan Davis, 23, St. Louis."
- She divorced Laurence Stern, remarried, and died as Ann Sommers about 1996-2005.
- A candidate in the Social Security Applications and Claims Index: "Ann Jule Davis", born
  Missouri, died 2001 — the only woman in the national index with that combination. The
  record itself is behind Ancestry's paywall.
- Ruled out: a Joan M. Davis of St. Louis, aged 18 in 1950, granddaughter of Orren Tate.
- Ruled out: "Jule" as a maiden surname. Of 63 people called Jule in St. Louis in 1950,
  every one bore it as a forename. It is a German-American woman's given name there. So she
  was most likely named for a mother or grandmother called Jule — look for a Mrs Jule Davis.

### What to do, in order

1. Missouri death certificates, 1910-1975, at
   https://s1.sos.mo.gov/Records/Archives/ArchivesMvc/BirthDeath
   Free and open. For deaths from 1953 onwards it searches by MOTHER'S NAME and FATHER'S
   NAME. Search surname DAVIS in St. Louis City and St. Louis County and look for a sibling
   of Joan's — any Davis whose mother's maiden name looks German. A sibling's certificate
   names both parents outright, including the mother's maiden name, which is the whole
   answer. Also search deceased DAVIS with first or middle name JULE, any county, all years.
   Certificate images are free PDFs at
   https://www.sos.mo.gov/images/archives/deathcerts/YYYY/YYYY_NNNNNNNN.pdf
2. The Savitar, the University of Missouri yearbook, 1950 and 1951, at
   digital.library.missouri.edu. Student entries give hometown, school and sorority. This
   would confirm the census identification independently and may spell out her middle name.
   The Missouri Alumnus class notes for 1951-52 are the likeliest printed source for a
   marriage line naming her parents.
3. St. Louis City marriage index, 1932 onwards, city only, at
   https://mostlouiscity.fidlar.com/MOStLouisVS/Apex.WebPortal/search
   Search Davis marriages 1946-1955, and specifically Stern-Davis in 1951.
4. Death notices 1996-2005 for Ann Sommers, Sommer, Somers or Summers, born about 1927,
   probably in the Washington DC area.

## Priority 2 — Find a Grave memorials

Get the full memorial text, including the linked parents, for each. Note which facts are
transcribed from the stone and which are a contributor's assertion; the site carries both
without distinguishing them, and the family links in particular are often just somebody's
opinion.

- Zachariah Herndon Gordon, 1794-1886, Missionary Baptist minister, Walker County, Georgia
- Malinda Cox Gordon, 1802-1867, Linwood Cemetery, Columbus, Georgia
- Chapman B. Gordon, died 12 June 1813, and Charity King Gordon, living 1855, Walker County
- General John Brown Gordon, 1832-1904, Oakland Cemetery, Atlanta
- Loulie Randolph Gordon, 1881-1955, and Walter Smith Thomson, 1873-1947
- Ann Sommers, died about 1996-2005

## Priority 3 — the biggest open clusters

The tree currently holds 555 people and 470 direct ancestors, with 215 people who have no
parents recorded. The full list is in the companion file. The largest and most promising
groups, with what is already known:

- The Dutch of Albany and New York. Open Archives (api.openarch.nl) has repeatedly beaten
  FamilySearch on 17th-century Amsterdam baptisms in this project, and needs no login.
- The first settlers of Milford and Fairfield, Connecticut — the Baldwins, Camps, Pecks,
  Hines and Clarks. Watch for two traps: there were two contemporaneous George Clarks at
  Milford, distinguished only as "farmer" and "deacon"; and a John and Joan Carrington of
  Wethersfield were hanged for witchcraft in 1651, so establish whether that is the same man
  before recording anything.
- The Houstons and Truxtuns. Commodore Thomas Truxtun, 1755-1822, first commander of the
  USS Constellation, belongs to this family; establish exactly how, rather than assuming.
- William and Joanna Towne of Topsfield, the parents of Rebecca Nurse, Mary Esty and Sarah
  Cloyce, two of whom were hanged at Salem. Their origin at Great Yarmouth is documented.

## Standards

For each person: the parents if found, the evidence, and a verdict of confirmed, likely,
unproven or refuted. Quote the decisive sentence and cite the volume and page. Distinguish a
record — a parish register, a will, a deed, a town vital record, a church baptism — from a
compiler's assertion.

A documented refutation is as valuable as a new generation. Much nineteenth-century American
"ancestry" was invented, a great deal of it by Horatio G. Somerby, who manufactured English
gentry pedigrees for paying clients. This project has already struck out a Mayflower descent,
a set of forged family arms and three Somerby pedigrees on that basis, and each of those was
a result rather than a loss.

Do not fill a gap from memory. "Not found" is a good answer and far more useful than a
plausible invention.

## How to send findings back

Write them as plain text and email them to the account this file came from, with TREE in the
subject line. The cloud session can read that mailbox and will pick them up. Quote sources
exactly. Do not include anything about living people.
