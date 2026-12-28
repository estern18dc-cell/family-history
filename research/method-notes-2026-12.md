# Method notes, December 2026

Things that changed, or that cost a session real time to discover. Written for whoever
picks this up next, human or agent.

## Chronicling America moved

The old endpoint is **gone**:

    https://chroniclingamerica.loc.gov/search/pages/results/?format=json    # 308 -> 404

Use the collections API instead, and expect HTTP 429/503 throttling — sleep ~10 seconds
between calls:

    https://www.loc.gov/collections/chronicling-america/?q=TERM&fo=json&c=100&at=results,pagination&fa=location_state:kansas

Two traps in its results:

- **`total` is the size of the whole collection, not your hit count.** The real number is
  `pagination.of`. Reading `total` makes every search look like a hit.
- **A quoted phrase containing initials is worthless.** `"C. C. Sommers"` returns ~1998
  hits, because the punctuation matches almost anything. Only multi-word *full-name*
  phrases behave like phrases.

## Library of Congress open data, no key and no Cloudflare

From `starl3xx/ethical-genealogy-agent-kit`. All five of these were probed and work from
this container with no credentials:

| What | Host |
|---|---|
| Sanborn fire insurance maps, 50,600 of them | `loc-sanborn-maps.s3.us-west-2.amazonaws.com` |
| LC Labs data packages | `data.labs.loc.gov` |
| MARC21 catalogue, SRU | `lx2.loc.gov/sru/lcdb` |
| Subject and name headings | `id.loc.gov` |
| LoC books with full text | archive.org `collection:library_of_congress` |

Direct `www.loc.gov` JSON needs a User-Agent allowlisted by LoC's Computational Data
Services; DPLA and the NARA catalogue each need a free key. None of those is held here.

**Sanborn maps are the find.** They are drawn building by building, coloured by
construction material, and they name churches, mills and schools in a sheet index. The
first run caches a 68 MB metadata.csv; after that a query is instant. The 1884 Fort Scott
sheet is now a record in the tree, and its index independently confirmed the Catholic
parish name that Andreas 1883 gives in prose.

## Always try sibling archive.org identifiers

`ahistoryadamsco00stivgoog` has no OCR layer at all — about 4 KB. The same book is fully
readable as `ahistoryadamsco01stivgoog` **and** as `bub_gb_8HwUAAAAYAAJ`, 3.37 MB each.
A recorded dead end was wrong for this reason alone. Never declare a book OCR-dead on one
identifier.

Likewise `portraitbiographseks00biog` returns a 170-byte HTTP 500 stub; the duplicate
`portraitbiograph03biog` is fine.

## Download size traps, three kinds

Check `stat -c%s` **and** that the first bytes are prose, not `<!DOCTYPE html>`:

- ~170 bytes — nginx 401/500 stub, or a lending-restricted item
- ~4,868 bytes — "item not available"
- **~146,000 bytes — an archive.org error page that passes for a book by size alone**

## Abbreviation traps

In *List of the Revolutionary Soldiers of Virginia*, **`Pitts.` means Pittsburg**, not
Pittsylvania — the volume's own key says "A MS. list of militia paid off at Pittsburg
(Fort Pitt)." Anyone reading it the other way gets a false confirmation of a Virginia
county line. This is the likely origin of an online claim this tree now marks unsupported.

## Kansas

Statewide death registration began **1 July 1911**. That date decides whether a Kansas
ancestor has a certificate: Julia O'Sullivan, died 18 October 1911, should have one;
Christopher Sommers, died 1902, cannot.

No Fort Scott newspaper of the right period is in Chronicling America — the only Fort
Scott title there is the *Colored Citizen*, 1878–79. Independence, likewise, has nothing
for 1915. Obituaries for these people are an offline errand.

Mount Hope Cemetery, Independence, was deliberately **not** transcribed by the county
genealogical society, in its own words "since these cities have records" — so that
register is held by the City of Independence, and some of it burned.
