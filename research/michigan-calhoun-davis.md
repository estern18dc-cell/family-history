# Michigan death records: Calhoun County, Davis, and the "Gunther" lead

Laptop session, 23 December 2026. Searched from a home connection; the cloud container is
refused by this site.

## The source and how to search it

Archives of Michigan Digital Collections, **Death Records / "Death Certificates, 1897–1952"**,
at https://michigan.access.preservica.com/advanced-search/ (reached from
https://michiganology.org via SEARCH; `michiganology.org/collections` and `/search/` are dead
pages that return "Not Found" and an empty WordPress post list, which is what makes the site
look broken).

The advanced form searches on: deceased given and family name, city, county, death date range,
age, **father's given and family name, mother's given and family name**. That last pair is what
makes it worth the trip: it finds a person through their parents.

Results are a JavaScript table, so a plain fetch of the results URL returns nothing — the page
has to be loaded in a real browser. The filter is readable in the URL and can be built by hand:

    https://michigan.access.preservica.com/?s=*&hh_cmis_filter=<f>&saved_filters=<f>
    f = mods.otherNameFamily/Davis|mods.county/Calhoun     (| and / URL-encoded)

Fields: `mods.otherNameGiven`, `mods.otherNameFamily` (deceased), `mods.city`, `mods.county`,
`mods.fathersNameGiven`, `mods.fathersNameFamily`, `mods.mothersNameGiven`,
`mods.mothersNameFamily`.

**Caveat on scope.** Searching from the form searches within the Death Records folder
(4,644,048 items). Searching by hand-built URL searches the complete archive (9,001,267) and
can pull in other series that share the metadata fields — a search on the given name Jule
returned two WWI veterans' personnel cards among the death records. The parent-name fields
appear only on death records, so parent searches are effectively death-record searches anyway.
The `&page=2` parameter does **not** work: it re-serves page 1.

## Result 1: no Davis in Michigan has a mother named Gunther

    Family Name: Davis + Mothers Family Name: Gunther    →  0 results, whole archive

This is the decisive test and it is negative. **Verdict: refuted**, for this collection. If
Joan's mother Jule was a Gunther, no child of hers called Davis died in Michigan between 1897
and 1952, and neither did she under the name Davis.

Where "Gunther" came from is worth stating plainly: I have found no record naming a Gunther in
this family. The only Gunther in the tree is Joan's own son Gunther Stern, who is the manager
of the WikiTree profiles this line rests on. Treat the Gunther surname as an untested
hypothesis, not a lead with evidence behind it, until whoever proposed it says where it came
from.

## Result 2: the one Gunther mother in Calhoun County is not connected

    County: Calhoun + Mothers Family Name: Gunther       →  1 result

**Marion K Harnberger**, born 1853, died 11 January 1921, Marshall, Calhoun County.
Father John Roller; mother **Maria Gunther**.
https://michigan.access.preservica.com/uncategorized/IO_b72bb215-fc0e-4245-a896-38df09c6c855/

No Davis connection on the record, and the dates put her a generation or two above Joan.
Statewide there are 51 records with a mother named Gunther; the 25 shown on the first page are
in Oakland, Kalamazoo, Jackson, Saginaw, Eaton, Grand Traverse, Bay, Washtenaw, Wayne, Ingham,
Gratiot and Calhoun. None is a Davis, which the direct search above already settles.

## Result 3: a Raymond Davis of Battle Creek — but his wife was Muriel Morey

    Family Name: Davis + Fathers Given Name: Raymond     →  7 results statewide

Two are in Battle Creek, Calhoun County, and they are two children of the same couple:

| Child | Born | Died | Place | Father | Mother |
|---|---|---|---|---|---|
| Raymond Davis | 1939 | 1 April 1939 (aged 0) | Battle Creek, Calhoun | Raymond Davis | **Muriel Morey** |
| (unnamed) Davis | 1943 | 22 June 1943 (aged 0) | Battle Creek, Calhoun | Raymond Davis | **Muriel Morey** |

- https://michigan.access.preservica.com/uncategorized/IO_1ac837f6-4422-4063-bf8b-ca77cd0098c4/
- https://michigan.access.preservica.com/uncategorized/IO_d8f507c1-dbb4-4c4c-a8ef-22539dcc34cb/

This is the only Raymond Davis raising a family in Battle Creek in these records, and Battle
Creek is exactly where the family tree places Joan's birth. So it is a real lead and it is the
best one this search produced. But the mother is Muriel Morey, not a Jule and not a Gunther.

Three readings, and the records here cannot choose between them:
1. **Different family.** Davis is a common surname and Raymond a common name.
2. **Same father, earlier wife.** If Joan was born in 1929 and these infants in 1939 and 1943,
   Muriel could be a second wife and Joan the daughter of a first. This would fit the family's
   Battle Creek memory while leaving Jule unrecorded here.
3. **The Battle Creek memory is wrong**, as the 1950 census and the Social Security index
   already suggest, both of which say Joan was born in Missouri.

What would decide it: a Calhoun County marriage record for Raymond Davis, or the 1930 and 1940
censuses for Battle Creek. Neither needs a browser, so both are jobs the cloud session can do.

The other five, for the record: Carrel Ray Davis (Kent, father W Raymond Davis, mother Mildred
Johnson); Judy Mary Davis (Genesee, mother F Clarice Lemcool); Nellie June Davis (Allegan); and
two unnamed infants in Wayne.

## Result 4: no Jule Davis in Michigan

    Mothers Given Name: Jule                             →  14 results, no Davis among them
    Given Name: Jule                                     →  96 results, no Davis among them
    Fathers Family Name: Davis + Mothers Given Name: Jule → 0 results

Two Jules died in Calhoun County and neither fits:

- **Jule L Stout**, born 1927, died 11 March 1928, Battle Creek — an infant, father Jule
  Wilfred, mother Nova L Stout.
  https://michigan.access.preservica.com/uncategorized/IO_9eef3a6e-b3f5-44ac-b93e-20944dd4fd6c/
- **Jule Mcclemmons**, born 1888, died 8 September 1949, Battle Creek — parents recorded as
  unknown.
  https://michigan.access.preservica.com/uncategorized/IO_7bb1cb59-c975-4971-91d0-746b7f7dc00a/

Worth noting for the Missouri side of the argument: in Michigan too, **Jule is a given name,
not a surname** — of the 96 people called Jule, the great majority are men, and the surnames
attached are Manigold, Meyer, Granger, Russell, Lamielle, Erickson and so on. This is consistent
with the St. Louis sweep already in the tree.

## Scope limit

This collection ends in **1952**. Raymond Davis is said to have died about 1972 and Jule's death
is undated, so neither could appear here whatever the truth is. Michigan records after 1952 are
not on this site; they are ordered from the Michigan Vital Records Office, and a death record
for a parent is orderable by a descendant.
