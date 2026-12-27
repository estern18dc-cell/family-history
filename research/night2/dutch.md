# Dutch & New Netherland lines — primary-record findings
Worked with the `open-archives-and-books` toolkit (live OpenArchieven.nl / `api.openarch.nl` bridge),
Internet Archive inside-book OCR, and Internet Archive metadata search.
Grading follows the `genealogy-gps-research` A/B/C/D scheme.

**Calendar note.** Holland adopted the Gregorian calendar in 1583, so every Amsterdam, Leiden and
Zutphen date below is **New Style**. New York / New Amsterdam dates before 1752 are **Old Style**;
where both appear in one paragraph it is flagged.

**Tooling note.** `api.openarch.nl` returns at most 100 records per call and orders them
*alphabetically by personname*, not by relevance, so a bare surname query on a common name
silently truncates. Every search below was either (a) narrowed with `eventplace=` / `eventtype=`,
or (b) paginated with `start=` across the entire result set. Wildcards (`Rochol*`) work.
The per-record detail used for citations comes from
`https://api.openarch.nl/1.0/records/show.json?archive=<code>&identifier=<guid>` — the
`search.json` payload alone does NOT carry the inventory number, folio or scan reference.

---

# PART 1 — THE AMSTERDAM GROUP

## 1a. MELCHIOR ROCHALS & NEELTJE CORNELIS — **FOUND. Grade A.**

### The 1619 baptism itself (the entry the tree knew of but had not seen)

> "Doop … 1619-6-16 … Amsterdam / **Oude Kerk** … Kind: **Trijntje** … Vader: **Melcher Rochals** … Moeder: **Neel Cornelis**"

Two independent indexings of the same entry, both from Stadsarchief Amsterdam:

| | record A | record B |
|---|---|---|
| OpenArchieven | https://www.openarchieven.nl/saa:1ec88d16-dd5e-776a-0de7-0e2c32aa4ef2 | https://www.openarchieven.nl/saa:d6341234-ec72-4b55-a94e-0a9009235509 |
| archive ref | `NL-SAA-908085` | toegang `5001` |
| collection | "DTB 5, p.287" | "Deel: 5, Periode: 1612-1621" |
| record id | `NL-SAA-24534034` | — |
| scan | https://archief.amsterdam/api/file/A/yB253jd3y0xTKFoPUThSRTtMkRHZCXntJ071gp09UUfvHvlnh6BThg8NgGfpiQgV-JyvuDr5iyuUMErKFS72eQ/p/medium.jpeg | https://archief.amsterdam/indexen/deeds/d6341234-ec72-4b55-a94e-0a9009235509 |

**Citation to use:** Stadsarchief Amsterdam, toegang 5001 (Doop-, trouw- en begraafboeken van
Amsterdam), inv. 5 — doopregister Oude Kerk 1612–1621 — p. 287, doop 16 June 1619: Trijntje,
dr. of Melcher Rochals and Neel Cornelis. SAA record identifier NL-SAA-24534034.

No witnesses/sponsors are given in the index for this entry.

### NEW — a second child of the same couple, five years earlier

> "Doop … 1614-6-29 … Amsterdam / **Nieuwe Kerk** … Kind: **Kasper** … Vader: **Melgior Rocholt** … Moeder: **Neeltje Kornelis**"
> — https://www.openarchieven.nl/saa:82b5b53c-65be-409d-961e-40b7bd1612a7
> Stadsarchief Amsterdam, toegang 5001, inv. **39** (doopregister Nieuwe Kerk 1603–1618).

This is the single most useful new fact in section 1. The couple Melchior/Melgior Rochals/Rocholt
× Neeltje Cornelis/Kornelis is now attested in **two** Amsterdam baptisms, 1614 and 1619, in two
different churches, under two spellings of the surname. They are no longer people who exist only
inside one entry. Trijntje had a brother **Kasper**, baptised 29 June 1614 — not in the tree.

### NEW — Melchior Rocholt as a property owner, and what it explains

> "Registratie … 1609-5-10 … other:Koper **Melchior Rocholt** … Omschrijving: **Huis en erf, hoek Korsjespoortsteeg (Korsjessteeg) buiten de Korsjespoort** … Locatie: Herengracht"
> — https://www.openarchieven.nl/saa:ec6d647b-cddf-4d50-a663-6e91bdc5467d
> Stadsarchief Amsterdam, toegang **5062** (Kwijtscheldingen / transfers), inv. 18, filename A11294000361.

Melchior Rocholt bought a house and yard at the corner of the **Korsjespoortsteeg** on 10 May 1609.
Hold that street name; it reappears in §3 below in his daughter's hands, forty-four years later.

### Probable son: Melchert Rocholt "de Jonge"

> "other:Ondertrouw … 1624-2-15 … Bruidegom **Melchert Rocholt de Jonge** … Bruid **Truijtje Michiels**"
> — https://www.openarchieven.nl/saa:76ebdc3b-1ae0-446e-8d05-88e2866fad5b
> SAA toegang 5001, inv. 429 (ondertrouwregister 1624–1625), filename A23499000016.

"de Jonge" — *the younger* — is only written when an older man of the same name is alive and known
in the same city. Their children follow: **Michiel**, bapt. 12 Sept 1627 (SAA 5001 inv. 6,
1622–1634, https://www.openarchieven.nl/saa:185eb03f-dd7a-47b4-842f-8ef0c2ca5b4a) and **Elsjen**,
bapt. 8 Jan 1634, Oude Kerk, "DTB 6, p.392", NL-SAA-24524647
(https://www.openarchieven.nl/saa:c951d53c-7475-a471-5ba3-ab296124a7ba). A Melchior Rocholts
appears in a notarial attestation of 21 March 1637 with a Trijntgen Michiels, going out as a
corporal: "**Melchior voor corperael naer Oost Indien**" (SAA 5075, inv. 521, notary Jacob Jansz
Westfrisius, https://www.openarchieven.nl/saa:9d6d21e1-10b4-666d-e053-b784100a1840) — from the
wife's name that is the younger man, not Trijntje's father.

**Grade B** that Melchert Rocholt de Jonge was Melchior's son — the epithet plus the shared,
very rare name in one parish is strong, but no record states the relationship. **I did not make
this link.**

### What was NOT found (sourced negatives)
- **No ondertrouw of Melchior Rochals and Neeltje Cornelis.** Searched `Rochals`, `Rochal*`,
  `Rochol*` (817 records paginated in full), `Rocholt`, `Rocholts`, `Rocholdt`, `Rockholt`,
  `Rochalt`, `Rocha*`, `Rochel` — the whole Rocholt/Rochals name-space in the OpenArchieven
  aggregate. Total Amsterdam hits for the family across all spellings: 20 records, all listed
  above. Their marriage would fall c. 1605–1613; the Amsterdam ondertrouw volumes indexed on
  OpenArchieven *do* cover that window (inv. 413 covers 1607–1609 — see §1b), so this is a
  **covered negative**, not an unverified zero. Most likely they married outside Amsterdam, or in
  a volume not yet indexed.
- **No burial** for either of them in the indexed Amsterdam begraafregisters.

---

## 1b. JOHANNES DE HOOGES & MARIA TIJRON — **FOUND, plus the betrothal and three more children. Grade A (baptisms) / B (betrothal).**

### The December 1620 baptism (Anthony de Hooges)

> "Doop … 1620-12-14 … Amsterdam / **Nieuwe Kerk** … Kind: **Antonius** … Vader: **Joannes de Hoges** … Moeder: **Maria Tijron**"
> — https://www.openarchieven.nl/saa:bfc84e28-10ce-9885-9242-fada8d0d7a7a
> and the duplicate indexing https://www.openarchieven.nl/saa:08076703-0b8e-487e-bd61-b3ba658a0120

**Citation:** Stadsarchief Amsterdam, toegang 5001, inv. **40** — doopregister Nieuwe Kerk
1618–1628 — **p. 109**, doop 14 December 1620. Archive ref `NL-SAA-908120`; record identifier
`NL-SAA-24606651`. Scan:
https://archief.amsterdam/api/file/A/yB253jd3y0xTKFoPUThSRTtMkR7ptqnBRs6XEnmpJNhbyCElrZfNkceN1tBoF7QLSsgwmYe5OXYHRm9bBpp81g/p/medium.jpeg

The tree's "Baptised in Amsterdam on 14 December 1620, which fixes his age exactly" is now
resting on the register entry rather than on a compiled statement that such an entry exists.

### NEW — three older siblings, all Oude Kerk, all naming both parents

| child | date | register | identifier |
|---|---|---|---|
| **Marija** | 9 Oct 1614 | SAA 5001 inv. 5 (1612–1621) | https://www.openarchieven.nl/saa:e27b6679-e2ad-4849-93aa-a399d938d4fb |
| **Anna** | 22 May 1616 | SAA 5001 inv. 5 | https://www.openarchieven.nl/saa:c786b08f-12d5-44e2-af97-0fb9d6e840e7 |
| **Margriet** | 24 Mar 1619 | SAA 5001 inv. 5, "DTB 5, p.279", NL-SAA-24467233 | https://www.openarchieven.nl/saa:0138673b-2d57-1cd1-f54f-1ff4a3b66d65 |

Father indexed as "Jan de Hooges" in all three; mother as "Marija Tiron" (1614), "Marija Tijron"
(1616), "Marija Tiron" (1619). Note that Trijntje Rochals's baptism of 16 June 1619 is at
**p. 287** of the same volume and Margriet de Hooges's of 24 March 1619 at **p. 279** — the two
families that would marry into one another two generations later were baptising children eight
pages apart in the same Oude Kerk register in the same spring. That is a coincidence, not
evidence, and I am recording it as such.

### NEW — the betrothal

> "other:Ondertrouw … 1608-3-21 … Bruidegom **Johannes de Hoghels** … Bruid **Maria Tiron**"
> — https://www.openarchieven.nl/saa:40b07a59-cb07-4f34-ab5b-504870aa9606
> Stadsarchief Amsterdam, toegang 5001, inv. **413** — ondertrouwregister 1607–1609 —
> "Huwelijksintekeningen van de KERK", filename `OTR00008000074`.

**Grade B, not A.** For: the bride's name is exactly right, in the right city, in the right
decade, and "de Hoghels" is a routine clerk's rendering of de Hooges/de Hoges. Against: there is a
six-year gap between the 1608 betrothal and the first known child in October 1614, and the index
does not give ages or places of origin for either party (many Amsterdam ondertrouw indexes do; this
one does not). **I did not make this link.** The one record that would settle it is the scan of
inv. 413 itself, which normally carries each party's age, residence and place of birth in the
clerk's hand. It is online at the viewer URL above and is the next thing to read.

### What was NOT found
Searched `Hooges` (22 records, all shown), `de Hooges` (4), `Hoges` (104, paginated), `de Hooge`,
`Hooch`, `Hoogen`, and `Tijron` (18), `Tiron` (610, paginated), `Tyron` (203), `Thyron` (12).
No burial for either parent; no further de Hooges children; no de Hooges in Amsterdam after 1620.
`eventtype=Ondertrouw` with `name=Hooges` and with `name=Tijron` both return **0**; the 1608 entry
surfaces only under `Tiron`. A reminder that one spelling is never a search.

---

## 1c. JANNEKEN ADRIAENS — **FOUND. Grade A.**

> "other:Ondertrouw … 1627-4-22 … Bruidegom **Cornelis Melijn** … Bruid **Jannetje Ariaenss**"
> — https://www.openarchieven.nl/saa:e6233f4c-dcba-451c-9a81-059e764581f0

**Citation:** Stadsarchief Amsterdam, toegang 5001, inv. **432** — ondertrouwregister 1627–1628 —
**folio p. 152**, registry number 432, "Huwelijksintekeningen van de KERK", 3 pages, item 3,
filename `OTR00024000080`. Viewer: https://archief.amsterdam/indexen/deeds/e6233f4c-dcba-451c-9a81-059e764581f0

This is the same act from which a previous session read "Cornelis Melijn van Antwerpen, oudt 25
jaren, geen ouders hebbende". Worth recording precisely what the *index* holds and what it does
not: the index gives only the two names and the date. The age, the "van Antwerpen" and the
"geen ouders hebbende" are on the **scan**, not in the index. Anyone re-checking this citation from
the API alone will not see them and may wrongly conclude the quotation is unsupported.

The register spells her **Jannetje Ariaenss**. "Janneken Adriaens" is a normalisation. Her
patronymic says her father was an Adriaen and nothing more; no Amsterdam ondertrouw index entry
gives her age or origin.

---

# PART 2 — GULEYN VIGNE & ADRIANA CUVILJE — **NOT FOUND. Sourced negative. Their Valenciennes origin remains Grade C.**

This line will not move on OpenArchieven, and I want to be exact about how thoroughly that was tested.

**Searched, with the full result set paginated where it exceeded 100:**
`Vigne`, `Vinje`, `Vinge`, `Guillaume Vigne`, `Guleyn Vigne` (0), `Gelyn Vigne` (0),
`Ghislain Vigne` (1, a 2009 Liège death), `Guillaume la Vigne`, `Vign*` and `Vinj*` restricted to
`eventplace=Leiden` and to `eventplace=Amsterdam` for 1580–1640;
`Cuvilje` (39), `Cuvellier`, `Cuvillier`, `Cuvel`, `Cuvil*` and `Cuvel*` restricted to Leiden and
Amsterdam 1580–1640; `Adrienne Cuvellier`, `Adriana Cuvellier`, `Ariaentje Cuvilje` (0),
`Adrienne Cuvilje` (0).

**Nothing that can be this couple.** The Vignes in Leiden are a later la Vigne family (1727–1766);
the Leiden Cuviljes are a Mathijs Cuvilje who married there in 1622 and 1625 and a Marie Cuviljé who
married in 1670, neither connected to an Adriana.

**Positive control, as the GPS skill requires.** To prove this is a covered zero and not an
indexing hole, I ran `name=Jean` `eventplace=Leiden` for 1600–1620 and got Walloon-church
baptisms throughout the window (e.g. Adrienne Jean, 11 Apr 1610; Anne Jean Jaques, 14 Sept 1614;
Anthoine Jean, 8 Mar 1620). Leiden's DTB, Walloon entries included, **is** indexed for the years
the Vigne–Cuvilje marriage would fall in. The negative is real.

**One methodological prize from the control.** Erfgoed Leiden's marriage index carries each party's
birthplace. Example, from a Cuvilje record:

> "Bruidegom **Mathijs Cuvilje** … a2a_BirthPlace: **'Betunen Artoys'** … a2a_Profession: 'kammer'; … Bruid **Mary Lesy** … BirthPlace: 'Cantel[berch]'"
> — https://www.openarchieven.nl/elo:ae7c41d4-bf82-0ef6-068d-0b8db95a4267
> Erfgoed Leiden, toegang 1004 (DTB Leiden), inv. **9**, register period 1619–1626, ondertrouw 27 Dec 1622;
> earlier marriage of the groom noted at "I-46v".

So **if** Guleyn Vigne had married at Leiden, the index would be telling us "Valenciennes" in that
field. It does not, because he is not there. That makes the absence informative rather than merely
blank.

**Where this goes next, and it is not here:** Valenciennes was in the Spanish Netherlands and is now
in the French département du Nord. Its parish registers are at the Archives départementales du Nord
(Lille), which is outside the OpenArchieven aggregate entirely. The Walloon consistory records of
the refugee congregations are the other route. **The tree's own assessment — "asserted twice in
print and cited to no record, so it is likely rather than proved" — survives this night's work
unchanged. Grade C.**

**What did improve: the family's composition, from print.** W. G. Ver Planck's genealogy in the
*NYG&B Record* states it in one sentence:

> "**Abraham Isaacse Ver Planck**, bom prior to 1610, and came to America about the year 163[4], or earlier; married **Maria Vinge** (or Vinje, or Vigne), the daughter of **Geleyn Vinge and Adriana Cuvilje** (or Cuvel). **Adriana Cuvilje was the widow of Jan Jansen Damen, and his heiress.** Her daughter Maria Vinge, at the time she married Abraham [Ver Pla]nck, **is said to have been a widow**, her married name [being] … Ross."
> — "Genealogy of the Ver Planck Family," *The New York Genealogical and Biographical Record* 24 (1893): 39.
> https://archive.org/details/newyorkgenealog24newy

Two things there are new to the tree: that Maria Vigne may have been a widow at her marriage, and
that Adriana was Damen's **heiress**, which is the legal fact underlying the 1657 suit the tree
already quotes.

---

# PART 3 — WYNANT GERRITSE VANDERPOEL — **THE BIG ONE. The Amsterdam household is found. Grade A.**

The tree had: "Came from Holland about 1640 … a deed of 6 March 1653 in the Amsterdam notarial
archive records him selling property there … the couple had five children baptised in Amsterdam
between 1641 and 1649." All of that is now record, and one of the details is wrong.

### The 1653 deed — and it names him in full

> "Registratie … 1653-3-6 … other:Verkoper **Trijntge Melchiors echtgenote Wijnant Gerritsz van der Poel** … other:Koper Gerrit Jansz … Huisnaam: **Het Dubbele Gekroonde Anker** … Omschrijving: Het Dubbele Gekroonde Anker, **1/8 huis en erf, westhoek Langestraat** … Locatie: **Korsjespoortsteeg**"
> — https://www.openarchieven.nl/saa:577ce778-d559-4d60-806d-49befb00fff0

**Citation:** Stadsarchief Amsterdam, toegang **5062** (Kwijtscheldingen), inv. **45**, filename
`A11661000254`, 6 March 1653.

Three things worth separating out:

1. The seller is **Trijntge Melchiors**, described as *echtgenote* — wife — of **Wijnant Gerritsz
   van der Poel**. This is the only record found anywhere in the Dutch indexes that attaches the
   surname **van der Poel** to this man. It is the hinge of the whole identification.
2. She, not he, is the seller, and what she sells is **one eighth** of a house. A one-eighth
   undivided share is what an heir holds. She is selling inherited property.
3. The property is in the **Korsjespoortsteeg** — the street where **Melchior Rocholt bought a
   house and yard on 10 May 1609** (§1a). Her father's street; a daughter's eighth share.

That convergence — same rare surname, same street, the wife rather than the husband conveying,
a fractional heir's share — is strong indirect evidence that Trijntge Melchiors, wife of Wijnant
Gerritsz van der Poel, is the Trijntje baptised to Melcher Rochals in the Oude Kerk on 16 June 1619.
**Grade B.** The deed does not name her father and the 1609 purchase does not name his children,
so the bridge is inferential. **I did not make this link as proven.** The document that would close
it is the estate division (*boedelscheiding*) or the earlier transfer of the Korsjespoortsteeg house
among Melchior Rocholt's heirs, in SAA 5062 or 5075; that is the single next record to pull.

### The children — six, not five

Searched `Wijnant Gerritsz` with `eventplace=Amsterdam`, full result set (26 records) paginated,
then each candidate's detail record pulled. The mother's name varies wildly between clerks —
Melgiors / Melchers / Melgers / Rochols / and one clear slip, "Lijntje" for "Trijntje".

| # | child | date | church | register |
|---|---|---|---|---|
| 1 | **Melgerts** | 8 Sept 1641 | Nieuwe Kerk | SAA 5001 inv. 42 (1637–1646) — mother "Trijntje Melgiors" — https://www.openarchieven.nl/saa:2bc34a5b-1a42-4b7e-b7b9-6a0fa673c82e |
| 2 | **Melchert** | 26 Nov 1643 | Oude Kerk | SAA 5001 inv. 7 (1634–1643) — mother "**Lijntje** Melchers" — https://www.openarchieven.nl/saa:099de14a-91c8-4c2a-ab65-7b84df5ada04 |
| 3 | **Trijntje** | 7 May 1645 | Oude Kerk | SAA 5001 inv. 8 (1644–1651) — mother "Trijn Melchers" — https://www.openarchieven.nl/saa:29506a30-fba0-44cb-8292-1a8a9d772028 |
| 4 | **Cornelis** | 22 Dec 1647 | Oude Kerk | SAA 5001 inv. 8 — mother "Trijntjen Melchers" — https://www.openarchieven.nl/saa:0500972b-5332-4608-831d-790742cbc97b |
| 5 | **Trijntie** | 30 Nov 1649 | Oude Kerk | SAA 5001 inv. 8 — mother "Trijntje Melgers" — https://www.openarchieven.nl/saa:b1c8bcfe-e12b-456c-b6f1-d0df1f673344 |
| 6 | **Gerhardus** | 8 Dec 1652 | — | SAA 5001 inv. 75 (1641–1653) — mother "**Catharina Rochols**" — https://www.openarchieven.nl/saa:0bc28ed7-f0c7-4b56-ba78-bce8cda9f825 (dup: …:6fe19dc4-71b8-cc6b-799b-11c5316616d9) |

**Child 6 is new to the tree** and it is the most evidentially valuable of the six, because it is
the only baptism in which the mother is indexed under her **surname**: *Catharina Rochols*.
Catharina and Trijntje are the same name (Trijntje is the Dutch diminutive of Catharina). This
baptism, eleven weeks before the 6 March 1653 deed and a year before the family is in New
Netherland, is what ties "Trijntje Melchers, wife of Wijnant Gerritsz" to the Rochals surname
independently of the property argument above. Taken with the deed's "van der Poel", the
identification of the Amsterdam household as the Vanderpoel family is **Grade A**.

Two children are named **Melgert/Melchert** (1641, 1643) and two **Trijntje** (1645, 1649). In Dutch
practice that means the first of each pair died in infancy and the name was reused.

### Homonym separated — and this one matters
A **different** Wijnant Gerritsz was baptising children in Amsterdam in exactly the same years:
Gerrit, 10 May 1640 (Oude Kerk, "DTB 7, p.248", NL-SAA-24265977) and Gerrit, 7 Dec 1645
(Nieuwe Kerk, "DTB 42, p.475", NL-SAA-24678215) — **mother Marijtjen/Maritje Everts**. He betrothed
Marritje Everts on 11 June 1638 (SAA 5001 inv. 449, `OTR00036000056`,
https://www.openarchieven.nl/saa:d595b8c7-da56-4f19-a7a7-851746f89954) and made a will with her on
21 December 1668 describing them as "**Stoelenmaker en vrouw, wonende op de Weesperkolk**" — a
chairmaker and his wife on the Weesperkolk, with children Maijcke, Lijsbeth, Jannetje, Geertruijd
and Barbara Wijnants (SAA 5075 inv. 2366, notary Jacob de Winter,
https://www.openarchieven.nl/saa:9d6d21e0-1ccb-666d-e053-b784100a1840). Alive in Amsterdam in 1668,
so decisively **not** our man, who was near Albany. A third Wijnant Gerritsz baptised Grietgen in
1653 by Diewer Sijmans. Anyone working this surname will trip over these; they are cleanly excluded
by the wives' names.

### A lead I did NOT take, and why I am flagging it anyway
> "other:Attestatie … 1637-5-5 … **Wijnant Gerritsz** … Onderwerpsomschrijving: **Zaagmolens, compagnieschap; houtkoperij 't Gulden Kantoor; houtwaren, registratie aantallen ribben**"
> — SAA 5075 inv. 598, notary Laurens Lamberti, https://www.openarchieven.nl/saa:9d6d21e3-5334-666d-e053-b784100a1840

A Wijnant Gerritsz in a **sawmill partnership** and timber business in Amsterdam in 1637. Our
Wynant Gerritse bought half a sawmill near Albany in 1674 and the stream is the Wynants Kill. The
occupational match is striking. It is also **not a link**: the patronymic pair is common, the date
precedes our man's marriage, and the chairmaker homonym above was also active in 1637. **Grade D —
logged so it is not re-found and mistaken for a discovery.** Reading the act would settle whether
this Wijnant is the chairmaker.

### His Dutch place of origin — **still not established.**
Searched `Wijnant Gerritsz van der Poel`, `Wijnant van der Poel`, `Wijnant Poel`, `Wijnand van der
Poel`, `Wynant van der Poel`, and `van der Poel` + `eventtype=Ondertrouw` + `eventplace=Amsterdam`
(92 records, fully paginated — eight 17th-century van der Poel betrothals, none his). The 1653 deed
is the **only** record in the aggregate that gives him the surname. An Amsterdam ondertrouw entry
would have given his age and birthplace; there is none.

**Coverage check on that negative.** Running `name=Jan Jansz` + `eventtype=Ondertrouw` +
`eventplace=Amsterdam` across the full result set and counting by year, the indexed Amsterdam
ondertrouw coverage is continuous from 1565 to 1619, then **thin from 1620 to 1640 and absent
altogether in 1640** (zero entries for that name in 1640; three in 1641), recovering from 1641.
The Wijnant × Trijntje betrothal, which must fall in 1640 or early 1641 given a child baptised
8 September 1641, lands squarely in the thinnest part of the index. **This is a sourced negative
with a known coverage gap behind it, not a finding that the record does not exist.** The physical
ondertrouw registers for 1640–41 at SAA (toegang 5001, inv. nrs in the 450s) are where it is.

---

# PART 4 — ABRAHAM ISAACSEN VERPLANCK — **not advanced in the Dutch records. Grade D on origin.**

Searched `Verplanck` (123), `Verplancken`, `Verplanken`, `Verplanck*`, `Abraham Isaacsz`,
`Abraham Isacxsz`, `Isaac Verplanck` (0), `Isaack Verplancken` (1, not relevant),
`Isaac Verplancken` (0), `Isack Verplanck` (0), all 1580–1660, paginated.

**No Isaac Verplanck anywhere in the Dutch indexes.** There *is* a Verplancken family in Amsterdam
— a Laurens/Lourens Verplancken with a baptism in 1615, a burial in 1622 and notarial appearances
in 1638, and an Abraham Verplancken appearing in an attestation of 30 Sept 1613 and betrothing in
1645. None of them produces an Isaac, and the 1613 and 1645 dates cannot belong to a man born
c. 1606–10 who was in New Netherland by the mid-1630s. **No link made.**

The tree's own position — "His real parentage is not known. His own parents are unknown beyond what
the patronymic Isaacsen says" — stands, and is now backed by an exhausted Dutch index rather than by
silence. The printed authority agrees and is worth quoting against the public trees the tree warns
about: Ver Planck 1893 gives him simply as "**born prior to 1610**", with no parents at all.

**Date disagreement to record.** Tree: 1606–1690. *NYG&B Record* 24 (1893): 39: "born prior to 1610
… **He died between 1689[-]91**." Neither 1606 nor 1690 is in the published genealogy; both are
bounds, not dates, in the source.

---

# PART 5 — HENDRIK DE BOOG — **the printed record found and quoted; the Dutch record not found. Grade A for the relationship, D for the Amsterdam origin.**

### The source the tree cites, now quoted word for word

> "**Wilhelmus Beekman, 'van Zutphen,' born 28 April 1623, at Hasselt in Oberyssal; m. 5 Sept. 1649, in New York, Catalina De Boog, from Amsterdam, daughter of Hendrik De Boog and Slagboom.** He died 21 Sep., 1707. They had nine children, six of whom were baptized in the old Dutch Church in New York, and the last three [i]n Kingston."
> — "Some Records of the Beekman Family," *The New York Genealogical and Biographical Record* 19 (1888): 42.
> https://archive.org/details/newyorkgenealog19newy

That confirms the tree's reading exactly, including that the wife is given by surname only, and adds
Wilhelmus's precise birth date and birthplace (28 April 1623, Hasselt in Overijssel) which the tree
has only as "b. 1623".

### NEW — three de Boog / Slagboom kin in New Amsterdam, from the baptismal sponsors
The same article prints the sponsors of the Beekman children, and the maternal side shows up in them:

- Maria, bapt. 26 June 1650 — "sponsors, Arie Blommart and **Anthonia Slogboom**"
- Gerardus, bapt. 17 Aug 1653 — "sponsors, Martinus Beekman and **Frederick De Boog** and Hester Baudartius"
- Jacobus, bapt. 21 Aug 1658 — "sponsors, Gerit Frederickson and **Susannah De Poock (De Boog)**"

An **Anthonia Slogboom**, a **Frederick De Boog** and a **Susannah De Boog** were in New Amsterdam
and standing godparent to Catalina's children. In Dutch Reformed practice sponsors are
overwhelmingly kin, and the pattern here — one of the mother's surname, two of her mother's — is
exactly what a sister, a brother and an aunt look like. A later New York baptism in the same series
has a witness "**Antje de Boog**". This is the most promising untouched handle on target 5: these
three people, not Hendrik, are what to search.

**Grade B** that Frederick and Susannah de Boog were Catalina's siblings; **Grade C** for Anthonia
Slogboom as her mother's kinswoman. **I did not make either link** — sponsorship is strong evidence
of kinship but names no relationship.

### Dutch records: not found
Searched `de Boog`, `de Boogh`, `Boogh`, `Boog*` / `Booch*` restricted to `eventplace=Amsterdam`
1600–1655 (11,944 and 64 records respectively, paginated), plus `Slagboom`, `Slachboom`,
`Slachboom*`, `Slogboom*`, `Slaghboom*` in Amsterdam, and the named forms `Hendrik/Hendrick de Boog`,
`Frederick/Frederik de Boog`, `Catalina/Catharina de Boog`, `Anthonia/Antonia Slagboom`.
**No Hendrik de Boog, no de Boog–Slagboom marriage, no Catalina de Boog baptism in Amsterdam.**
The nearest same-named men are a Henrick Henricksz **Booch** (ondertrouw 17 June 1617; registrations
1618–1620) and a family of Amsterdam **Boogaerts** — different surnames, and no Slagboom wife.
A same-named man in the right city is a lead, not a link, and here not even that. Sourced negative.

---

# PART 6 — JACOBUS KIERSTEDE AND THE KIERSTEDE FAMILY — **two real finds, and one correction to the tree's own negative. Grade A.**

## 6a. NEW — Dr Hans Kierstede in an Amsterdam notarial act, with a kinsman who died at sea

> "Registratie … 1649-10-27 … Amsterdam … Geregistreerde: **Hans Kierstede** … **Willem Kieft** … **Jochem Kierstede** … **Cornelis van Tienhoven** … Notaris: **Hendrik Schaef** / Type: Attestatie / Beschrijving: WIC; particulier schip Prins Willem; schip Den Haring; **identificatie van chirurgijn Hans Kierstede; fort Amsteldam; schip De Princes verongelukt, Jochem Kierstede kwam om**"
> — https://www.openarchieven.nl/saa:1143e7f4-71c3-583a-3264-76ab6e15b4cf
> **Stadsarchief Amsterdam, toegang 5075 (Notariële archieven), inv. 1296**, notary Hendrik Schaef,
> attestation of 27 October 1649. Inventory: https://archief.amsterdam/inventarissen/details/5075/invnr/1296
> Scan: https://images.memorix.nl/ams/thumb/640x480/d155f8e4-0a9e-65a3-843d-f205ac1823c5.jpg

Translating the archivist's description: a West India Company attestation concerning the private
ship *Prins Willem* and the ship *Den Haring*; the **identification of the surgeon Hans Kierstede**;
Fort Amsterdam; and the loss of the ship *De Princes*, in which **Jochem Kierstede died**.

This is a primary document, in a Dutch notary's protocol, naming Hans Kierstede as **chirurgijn** in
connection with **Fort Amsterdam** — and in the same act, Cornelis van Tienhoven, secretary of New
Netherland, who married Rachel Vigne and is therefore the brother-in-law of this tree's Maria Vigne.
*De Princes* is the ship on which Director Willem Kieft was lost in September 1647.

## 6b. The same Jochem Kierstede, independently, in New Amsterdam two years earlier

> "1647 den 1 Jan. M[r]. **Hans Kierstede** — [child] Roelof — [witnesses] **Jochem Kierstede**, **Sara Roelofs**, Annetje Bogardus, Trijntje Jans"
> — *Liber A: 1628–1700 of the Collegiate Churches of New York*, the original Dutch Church register.
> https://archive.org/details/liber16281700ofc0000sely_d3s7
> Same entry in print: *The New York Genealogical and Biographical Record* 5, "Records of the
> Reformed Dutch Church in New York": "1647. den 1 Jan. Mr. Hans Kierstede, Roelof. Sara Roelofs."
> https://archive.org/details/newyorkgenealog05newy

A **Jochem Kierstede** stood sponsor at Hans Kierstede's son's baptism in New Amsterdam on
1 January 1647 (O.S.), and a **Jochem Kierstede** died in the wreck of *De Princes* later that same
year as recorded in Amsterdam in 1649. Two archives on two continents, neither derived from the
other, describing one man. **Grade A** that a Jochem Kierstede was a near kinsman of Dr Hans
Kierstede in New Amsterdam in 1647. His exact relationship — brother is the obvious reading from
the sponsorship — is **Grade C** and **I did not make that link**.

Hans and Sara also named a son **Jochem** (bapt. 28 Nov 1663 per the register), which is the
expected commemoration.

## 6c. CORRECTION — the tree's recorded negative on the 1703 marriage is a false negative

The tree states: "the complete printed marriage register of the Reformed Dutch Church of New York,
read through for every Kierstede entry, contains no marriage of a Kierstede to a Louwerens on that
date or any other." **It is there.** It was missed because the OCR mangles the bride's surname.

> "**A° 1703. Personen met Licentie.** (564) Ingeschreven **den 7 Juny** — **Jacobus Kierstede, met Elisabeth Lad[u]rens** — Getrouwt **den 14 Ju[n]y**"
> — "Records of the Reformed Dutch Church in New York," *The New York Genealogical and Biographical
> Record* 12 (1881): 39. https://archive.org/details/newyorkgenealog12newy

Registered 7 June 1703, married 14 June 1703, in the section of the register headed *Personen met
Licentie* — persons married by licence. So the tree's reasoning (that a licence marriage would sit
in a separate government series and not in the consistory's book) was sound in principle but
unnecessary in fact: the Dutch Church recorded its own licence marriages in the same volume, in
their own section, and this is one of them. The OCR prints the surname as "Ladrens", which is why a
search for "Louwerens" returned nothing. **The negative should be withdrawn and replaced with this
entry. Grade A.**

## 6d. The 1704 baptism — and a small date correction

> "Jacobus Kierstede, [and] Elisabeth Louwerens — [child] **Marretie** — **Geb: den 2 Ap:**"
> — *NYG&B Record* 15 (1884): 115, Reformed Dutch Church of New York baptisms, A° 1704.
> https://archive.org/details/newyorkgenealog15newy

The register column reads "**Geb:**" — *geboren*, **born**. 2 April 1704 is Maria Kierstede's
**birth** date; the baptism is the register date under which the entry is grouped. The tree has
"baptised in New York on 2 April 1704". Minor, but it is the difference between a baptismal date
and a birth date, and the register is explicit.

The same series corroborates Jacobus's family position: on 13 August 1704 "**Hans Kierstede**, Dina
Van Schaik" baptised a son Hans with sponsors "**Jacobus Kierstede**, Marretie Bayards" — Jacobus
standing godfather to his brother's child.

**Anneke Jans.** I did not chase the Trinity Church litigation legend, as instructed. The primary
material that actually matters for her is the Dutch Church register itself (Liber A, above), in
which her daughter Sara Roelofs appears continuously from the 1640s as "Sara Roelofs, huijsvr. van
M[r]. Hans Kierstede" — wife of Mr Hans Kierstede — including alongside Olof Stevensen van
Cortlandt. That is where to cite her from, not from any of the inheritance-suit literature.

---

# PART 7 — CAPT. ADRIAEN POST — **not advanced. Grade D.**

Searched `Adriaen Post` (62 records, paginated). Every 17th-century hit is a different man in a
different place: Adriaen Post, marriage at Terneuzen 1671 and baptism at Biervliet 1643 (Zeeuws
Archief); Adriaen Post, ondertrouw at Wijk bij Duurstede 1637 (Het Utrechts Archief); Adriaen Post
van Vlissingen, Rotterdam notarial 1666; Adriaen Willemsz Post, Delft and Utrecht; Adriaen van der
Post, Leiden 1638. **None of these can be shown to be the captain in the Dutch service on the
Delaware recorded under 1657.** A same-named man in the right country is not a lead. **No link
made.** His wife remains unnamed; the "Claartje Mookers" of the compiled trees returns nothing in
the Dutch indexes, consistent with the tree's note that she has nothing behind her.

This line will not move on OpenArchieven. It moves, if at all, in the New Netherland council
minutes and the Delaware papers — Gehring's translations of the *Delaware Papers* (New York
Historical Manuscripts series) are the right place, and they are the correct next step rather than
another name search.

---

# PART 8 — ELIZABETH LOTT — **the "Long Island Dutch family" is NOT supported by the cited source. Grade D, and the likelier lead is local.**

The tree says "Probably from a Long Island Dutch family," citing Cooley. Read in full, Cooley says
no such thing. The entire entry is:

> "**Daniel (3), son of Charles (1), who was also a trustee of the church from 1766 to 1788, married Elizabeth Lott, and had children: Daniel (6); Samuel (7); Phebe, married Amos Hutchinson; Mary; Abigail, married Solomon McNair; Elizabeth, married William Barber; and Ruth, born February 14th, 1755, married Col. David Chambers.**"
> — Eli F. Cooley, *Genealogy of Early Settlers in Trenton and Ewing* (1883), The Clark Family, p. 40.
> https://archive.org/details/genealogyofearly00cool

**No origin, no parents, no place.** "Probably from a Long Island Dutch family" is an inference
someone made, not something Cooley prints, and it should be relabelled as such in the tree.

**And it points the wrong way.** Cooley's own volume documents a **Lott family resident in the
Trenton area**: "Elizabeth, married **Judge Peter Lott, son of Dr. Charles Lott**." Whatever the
remoter origin of that family, the Lotts whom a Trenton/Ewing Clark would marry in the 1740s were
in Hunterdon/Mercer County, not on Long Island. The Long Island hypothesis is **Grade D**; a local
New Jersey Lott origin is the better starting point, testable in the Hopewell and Maidenhead
records and the New Jersey colonial wills, neither of which is reachable through this toolkit.

Ruth's birth on 14 February 1755 fixes Elizabeth Lott as bearing children in the 1740s–50s, which
puts her own birth around 1715–1725.

---

# PART 9 — REPLACING WIKIPEDIA WITH PUBLISHED SOURCES

## 9a. FRANCIS LEWIS, 1713–1802, signer — **the published family biography found. Grade B for the facts, and it contradicts the tree on two points.**

The right source is Julia Delafield (his great-granddaughter), *Biographies of Francis Lewis and
Morgan Lewis* (New York, 1877), written from family papers. Two copies are open on archive.org:
https://archive.org/details/biographiesoffra01dela and https://archive.org/details/biographiesfran00delagoog

The opening of the life, quoted in full because every disputed fact is in it:

> "**Francis Lewis, my great-grandfather, was born in 1713, at Landaff, in Glamorganshire. His father was the Rector of the Parish; his mother was the daughter of the Rev. Dr. Pettingal, also a clergyman of the Established Church, and settled at Caernarvon. He was their only child, and when still very young lost both his parents. As soon as he was considered old enough for a public school, he was committed to the care of the Dean of St. Paul's, a maternal uncle, who sent him to Westminster, where he acquired a good English education and some knowledge of Greek and Latin.**"
> — Delafield, *Biographies of Francis Lewis and Morgan Lewis*, p. 9.

And, on the place of the mother he lost: "the place of the mother he had lost had been supplied by a
maternal aunt of the name of **Llanwelling**. This lady was an enthusiastic lover of her country,
its language, its literature. She taught her nephew **Cymraeg**."

**Two disagreements with the tree, both substantive:**

1. **Place.** Tree: "Morgan Lewis **of Newport, Wales**" and Anne Pettingale "of Newport, Wales."
   Delafield: born at **Llandaff, in Glamorganshire** — a different town in a different county
   (Newport is in Monmouthshire). The tree's Newport does not come from the family's own biography.
2. **Names.** Delafield names **neither parent**. The father is only "the Rector of the Parish";
   the mother only "the daughter of the Rev. Dr. Pettingal". The forenames **Morgan** and **Anne**
   that the tree carries rest on Wikipedia and are **not** in the family biography. They may be
   right — but they are unsourced, and the nearest thing to a primary family account declines to
   give them. Grade C at best for the forenames; Grade B for the relationships themselves.

**Death.** Delafield: "A shock to his nervous system, occasioned by a fall, was the cause of **his
death in the ninetieth year of his age**." Born 1713, dying in his ninetieth year, gives **1802**,
supporting the tree against the *Year Book of the Society of Sons of the Revolution in the State of
New York* (1893), which prints "**Francis Lewis (1713-1803)**"
(https://archive.org/details/yearbookofsociet1893sons). Report as a disagreement; the 1802 reading
is the better supported one.

**New material the tree does not have, all from Delafield:**
- His wife was the **sister of his business partner**: "It was about this time that Francis Lewis
  married **Elizabeth Annesley, the sister of his partner**." On the partner: "His selection of
  **Edward Annesley** for his associate was perhaps somewhat influenced by his birth. He was a
  Welshman, descended from an ancient family, of which the **Earl of Anglesey** was the head."
- His capture at Oswego, 1756, which is the episode behind his public career: "Montcalm opened a
  battery, and **Mercer was killed, Lewis standing by his side** … the garrison, consisting of
  sixteen hundred men, surrendered. Montcalm allowed his Indian allies to select thirty prisoners
  as their share of the booty, and **Lewis was one of the number**." He survived, Delafield says,
  because he could speak Welsh and found it close enough to his captors' speech to converse: "When
  they found that there was the tie of a common language between them, he was no longer a prisoner
  — he was treated as a friend and a brother."
- The cost: "After his estate was settled, **scarcely fifteen thousand dollars remained of the
  large fortune he had accumulated before the Revolution**, the greater part of it spent in the
  service of the country."

## 9b. THE LIVINGSTON–BEEKMAN–SCHUYLER CHAIN — **one published passage replaces five Wikipedia citations. Grade B.**

Delafield sets out the whole junction in two sentences:

> "**Judge Robert Livingston married, early in life, Margaret, the only surviving child of Col. Henry Beekman, the youthful heiress of Rhinebeck, Wittenberg, and Beekmantown. Her mother, Janet Livingston, was the daughter of Robert Livingston, the nephew, and of Margaretta Schuyler. She died at the age of twenty-two.** If we may believe a record left by her husband, she was as lovely in mind as she was in person. **The orphan child found another mother in her aunt Angelica, Mrs. Van Rensselaer**, and another home at Flatbush. **Col. Beekman married again. His second wife was Gertrude Van Cortlandt.**"
> — Delafield, *Biographies of Francis Lewis and Morgan Lewis*, pp. 135–136.

That single passage covers, with a real citation, five people the tree currently sources to
Wikipedia: **TjudgeRRL** (Judge Robert R. Livingston), **TmargBeek** (Margaret Beekman),
**ThenryB** (Col. Henry Beekman), **TjanetL** (Janet Livingston), **TrobNephew** (Robert Livingston
"the Nephew") and **TmargSch** (Margarita Schuyler). It confirms the tree's "Janet was his first
wife" and independently supports her death at 22 (tree: 1703–1724 — age 21, within the rounding a
family memoir would make).

Corroborated from the other side by *NYG&B Record* 19 (1888): 42: "**Col. Henry had one son only,
Henry, who m. Janet Livingston and Gertrude Van Cortlandt.** As Henry, Jr., left no male heirs, the
name in this branch became extinct."

This is still a secondary source written in 1877 from family papers — **Grade B**, not A. But it is
a citable published genealogy by a descendant with access to the documents, which is a different
order of evidence from an encyclopedia article.

## 9c. WILHELMUS BEEKMAN AND HENDRICK BEEKMAN OF HASSELT — **Grade A for Wilhelmus; a new Dutch record for his father's Zutphen years.**

For Wilhelmus see §5 above (*NYG&B Record* 19: 42, with exact birth date and birthplace).

**NEW, for Hendrick Beekman of Hasselt**, whose only tree citation is Wikipedia and whose only fact
is "Married at Zutphen in 1621":

> "other:Burgerboek inschrijving … **1621-10-6** … other:Burgerboek geregistreerde **Henrick Beekman**"
> — https://www.openarchieven.nl/szu:79afb33e-0e86-11e0-bd00-21973653728c
> **Regionaal Archief Zutphen, toegang 1 (Oud-archief der stad Zutphen), inv. 841 — Burgerboek
> 1478–1630**, entry of 6 October 1621.
> Viewer: https://erfgoedcentrumzutphen.nl/onderzoeken/genealogie/deeds/79afb33e-0e86-11e0-bd00-21973653728c

A Henrick Beekman was admitted a **burgher of Zutphen on 6 October 1621**, nine months after the
24 January 1621 marriage there. Acquiring citizenship in the year of marriage is the normal pattern
for a man marrying into a burgher family and settling, and it fits an incomer from Hasselt in
Overijssel exactly. **Grade B** that this is the same Hendrick — the name, town and year all agree
and the Zutphen burgher book is not a large pool — but the entry carries no patronymic, origin or
wife, so **I did not make the link**. Searched `Beeckman` and `Beekman` restricted to
`eventplace=Zutphen` across the full result sets (16 and 723 records); the 24 January 1621 marriage
itself is **not** in the indexed Zutphen DTB on OpenArchieven. Sourced negative.

Also found, and probably not useful: Wilhelmus Baudartius — Mary's father, the States-Bible
translator and minister at Zutphen — appears in a Zutphen orphan-chamber entry of 27 March 1632
(Regionaal Archief Zutphen, toegang 137, inv. 2, Weeskamerprotocollen 1629–1636,
https://www.openarchieven.nl/szu:d4ccd464-c805-352c-c814-3ae73fdadf6f) but the entry concerns
"**de kinderen van Derck van den Wall**", not his own; he is there as a guardian or witness.
Logged so it is not re-opened. The Baudartius sisters the tree notes as New Amsterdam sponsors are
confirmed in *NYG&B Record* 19: 42 — "Anna and Gertrude Baudartius" at Hendrick's baptism in 1652
and "Hester Baudartius" at Gerardus's in 1653.

## 9d. ANTHONY DE HOOGES — **a published scholarly statement, direct from the records he himself wrote. Grade A.**

A. J. F. Van Laer's edition of the colony's own court book replaces the WikiTree citation outright:

> "**The main body of the record is in the handwriting of Anthony de Hooges, who throughout the period of Van Slichtenhorst's administration and until his own death, in 1655, held the office of secretary.** Here and there, however, pages occur in another hand, which is probably that of Gerrit van Wenckum, Van Slichtenhorst's nephew…"
> — A. J. F. Van Laer, ed., *Minutes of the Court of Rensselaerswyck, 1648–1652* (Albany, 1922), Preface.
> https://archive.org/details/minutesofcourtof00rensiala

The same volume shows him acting, and being assaulted for it:

> "He was then to present his commission to the council, thank the members for their services and **summon Anthony de Hooges and Abraham Staets, in order to notify them of their appointment as *gecommitteerden* by the patroon.**"

> "The court confirms and renews the sentence pronounced on August 28, 1647, upon Willem Jeuriaensz **on account of the assault committed against the person of Antony de Hooges**." With Van Laer's note: "Willem Jeuriaensz was sentenced in 1644 and again in 1647 for **having attempted to stab de Hooges with a knife**."

> "R:Wyck, this 6th of February anno 1649 … Was signed: **A. de Hooges, Secretary**."

> "Minutes of December 19, 1648, **showing signature of Anthony de Hooges, secretary**."

His death in 1655 and his office are now carried by the standard scholarly edition of the colony's
records rather than by a family-tree page. (Note for the record: *Van Rensselaer Bowier
Manuscripts*, which holds his appointment papers, returned **HTTP 503** on three download attempts
— `https://archive.org/download/vanrensselaerbow00vanr/vanrensselaerbow00vanr_djvu.txt`, a
146 KB error page rather than the text. Not lending-restricted; a server fault. Retry.)

## 9e. MELGERT WYNANTSE VANDERPOEL AND ARIAANTJE VERPLANCK — **a three-way date disagreement, now with a primary record in it.**

| source | Melgert's birth |
|---|---|
| this tree (after Bielinski / Reynolds) | 1646 |
| *The Saint Nicholas Society of the City of New York* (1905), genealogical record of Charles Mayer Van Kleeck, p. 53: "**Melgert Wynantse Van der Poel 1640-1698 — Ariaantje Ver Planck 1646-1690 / Wynant Gerritse Van der Poel 1630-1699? — Tryntje Melgerse**" (https://archive.org/details/saintnicholassoc02sain) | 1640 |
| **Amsterdam baptismal register** | **Melgerts, bapt. 8 Sept 1641; a second Melchert, bapt. 26 Nov 1643** (§3) |

The register is primary and the compilations are not. **Neither 1640 nor 1646 is a baptismal date.**
The surviving Melgert is one of the two baptised in 1641 and 1643 — most likely the 1643 child, the
1641 one having died, which is why the name was reused — and the tree's 1646 appears to be a
compiler's estimate. **Grade B** for 1643, **Grade C** for 1641; the record that would decide it is
an Albany or New York document giving his age.

The same Saint Nicholas Society line also prints **Wynant Gerritse Van der Poel 1630-1699?**
against the tree's **c. 1620–1699**. The death year is agreed; the birth year is a guess in both,
and nothing found tonight constrains it. His first known child is the 8 September 1641 baptism,
which puts his marriage in 1640–41 and his own birth most plausibly in the later 1610s — but that
is arithmetic, not evidence, and I am not putting a figure in the tree on it.

Ariaantje is better served. *NYG&B Record* 24 (1893): 39:

> "8. **Ariaantje, bp. Dec. 2, 1646; m. Milgert Wynantse Van der Poel. She died between 1688 and 1692, when her husband married Elizabeth W. Teller.**"

That confirms the tree's "b. 1646 … died before she was fifty" with an exact baptismal date, and
adds a fact the tree does not have: **Melgert remarried, to Elizabeth W. Teller**. Grade A for the
baptism, B for the death bracket.

Van Laer's *Minutes of the Court of Albany, Rensselaerswyck and Schenectady* carries Wynant
Gerritse van der Poel's Albany litigation in bulk — "**Wynant Gerritse van der Poel**, plaintiff,
against Dowe Aukus, defendant"; "the fine for having struck the son of Wynant Gerritse"; "upon
complaint of Robert Livingston, collector, **Wynant Gerritse van der Poel is hereby expressly
ordered to deliver** …" — with his sons **Gerrit Wynantsen** and **Melgert Wynantsen van der Poel**
in the same index. Both volumes are on archive.org at `bwb_W9-DAP-357_2` (1928) and
`bwb_W9-DAP-362_3` (1680–1685, 1932), reachable via inside-book search but **lending-restricted for
download**; the quotations above are from the search index, not from the full text. Logged as the
next thing to read, with the restriction noted.

---

# SUMMARY TABLE

| target | outcome | grade |
|---|---|---|
| Melchior Rochals & Neeltje Cornelis | 1619 baptism found; **second child Kasper 1614 found**; 1609 property purchase found | **A** |
| — their betrothal | not in index; coverage confirmed for the window | sourced negative |
| Johannes de Hooges & Maria Tijron | 1620 baptism found; **three more children 1614/1616/1619 found** | **A** |
| — their betrothal, 21 Mar 1608 | found, as "Johannes de Hoghels × Maria Tiron"; 6-yr gap to first child | **B**, link not made |
| Janneken Adriaens | betrothal found, 22 Apr 1627, inv. 432 p. 152 | **A** |
| Guleyn Vigne & Adriana Cuvilje | nothing; Leiden/Amsterdam exhausted, coverage proven by control | sourced negative; origin **C** |
| Wynant Gerritse Vanderpoel | **Amsterdam household found** — 6 children 1641–1652, and the 1653 deed naming "van der Poel" | **A** |
| — Trijntje = dr. of Melchior Rochals | "Catharina Rochols" as mother in 1652 + the Korsjespoortsteeg eighth-share | **A/B**, bridge inferential |
| — his place of origin | still unknown; 1640 ondertrouw index gap documented | sourced negative |
| Abraham Isaacsen Verplanck | no Isaac Verplanck in the Dutch indexes at all | **D**, no link |
| Hendrik de Boog | NYG&B 19:42 quoted; **Frederick & Susannah de Boog and Anthonia Slogboom found as sponsors** | **A** / **B** for siblings |
| — Amsterdam origin | nothing | sourced negative |
| Jacobus Kierstede | **1703 licence marriage found in print — tree's negative withdrawn** | **A** |
| Hans Kierstede | **1649 Amsterdam attestation naming him surgeon at Fort Amsterdam, + Jochem Kierstede lost on *De Princes*** | **A** |
| Capt. Adriaen Post | only unrelated homonyms | **D**, no link |
| Elizabeth Lott | "Long Island Dutch" **not in Cooley**; a Trenton-area Lott family is | **D** on Long Island |
| Francis Lewis | Delafield 1877 found and quoted; contradicts tree on Llandaff vs Newport and on parents' forenames | **B** |
| Livingston–Beekman–Schuyler | one Delafield passage replaces five Wikipedia citations | **B** |
| Hendrick Beekman of Hasselt | **Zutphen burgerboek, 6 Oct 1621** | **B**, link not made |
| Anthony de Hooges | Van Laer 1922 replaces WikiTree | **A** |
| Melgert Vanderpoel b. 1646 | contradicted — register says 1641 and 1643 | disagreement |

## The five records to pull next, in order
1. **Scan of SAA 5001 inv. 413** (ondertrouw 1607–1609), the 21 Mar 1608 entry — it should give
   Johannes de Hoghels's age and birthplace and settle §1b from B to A.
2. **SAA 5062 / 5075, the division of Melchior Rocholt's Korsjespoortsteeg house among his heirs** —
   closes the Trijntje-to-Melchior bridge in §3.
3. **SAA 5001, ondertrouw volumes covering 1640–41** (not indexed online) — Wynant Gerritse's age
   and Dutch place of origin.
4. **SAA 5075 inv. 1296**, the Hans Kierstede attestation of 27 Oct 1649, read in full — it should
   state Jochem Kierstede's relationship to Hans.
5. **Frederick de Boog and Susannah de Boog in the New Amsterdam records** — the live handle on
   target 5, far more promising than another search for Hendrik.

## Things I deliberately did not do
- No captcha, login or paywall was approached. ancestry.com, findagrave.com, geneanet, HathiTrust,
  Google Books, the Wayback Machine, archief.amsterdam's own search and wiewaswie.nl were not used;
  every archief.amsterdam URL above is a scan or inventory permalink handed over by the
  OpenArchieven API as part of a record's citation, not a search I ran there.
- The `surname_variants.py` tool returned **one** variant for "Rochals" (`variant_count: 1`,
  `variants: ["Rochals"]`) and was useless for this surname set. The productive variants —
  Rocholt, Rocholts, Rocholst, Rochols, de Hoges, de Hooges, de Hoghels, Tiron, Tijron — were built
  by hand from the registers' own spellings and tested one at a time. Recording that so the tool is
  not relied on for Dutch work.
- No living person appears anywhere above; everyone named died before 1850.
