# Family history

Live site: https://estern18dc-cell.github.io/family-tree/ · How to edit: [CONTRIBUTING.md](CONTRIBUTING.md)

Research and source for a private interactive family tree covering the Stern/Markusfeld line
(Poland, via Washington D.C.) and the Homans/Bennett/Thompson line (New England, the Hudson
Valley, Georgia and the British Isles).

As of the last push: **965 people, 1,046 citations, 95 records, 322 rated links.**

> **Private by request.** The commissioned reports this builds on were shared on the condition
> that they not be posted publicly, including on Ancestry, with copyright specifically flagged
> on the photographs. Keep this repository private. The 76 photographs are deliberately **not**
> in it — see `.gitignore`.

## Layout

```
data/people/   one file per person, grouped by branch — the source of truth. See CONTRIBUTING.md
data/sources.txt   every citation, one numbered line each
data/other/    events, places, records, proof verdicts, leads (JSON, one item per line)
src/           the site: app.html (template), shared.js, chart.js (fan and tree), assets.js, fonts.css, build.py
scripts/       datafiles.js  join (data/ -> src/data.js) and split (src/data.js -> data/)
               check.js      data integrity check, run by GitHub on every change
               lock.js       encrypts the built site with the family password (src/lock.html is the password page)
               dig*.js       research writers; full.js is the Playwright check of the built page
research/      open ends, briefs, method notes
```

Build: `python3 src/build.py` joins `data/` into `src/data.js` (generated, gitignored) and writes
`dist/index.html`. Set `FH_OUT` to build somewhere else.
Check: `node scripts/check.js` must print `OK`.

**For a Claude session running a dig script:** `src/data.js` is no longer committed. Run
`node scripts/datafiles.js join`, run the dig against `src/data.js`, then
`node scripts/datafiles.js split` and commit the changed files under `data/`.

## Data shapes (the generated src/data.js)

| Structure | Shape |
|---|---|
| `PEOPLE` | `{id: {n, rel, dates, par[], sp[], line, bio, bc[], photo, lk}}` — `lk:1` means "likely" |
| `EV` | `[sortNum, dateText, title, text, [peopleIds], placeKey, [citeKeys], recKey]` |
| `PL` | `{key: [name, lat, lon]}` |
| `REC` | `{key: {t, d, k, p[], c[], s, tx, h[]}}` |
| `PROOF` | `[fromId, toId, 'ok'\|'likely'\|'no', title, text, [cites]]` |
| `NOTES` | `{numericKey: citationText}` — one sequence, currently 1–440 |

`PROOF` rows rated `no` are **refutations deliberately kept** — claims examined and rejected.
A `no` row may point at a person who doesn't exist (that's the point). Self-rows where
`x[0] === x[1]` are valid and used for place and claim-level entries. `bio` text may contain
`{123}` citation markers, resolved at render time; never render a bio with `esc()` alone.

Every `dig*.js` ends with a validator that fails on a dangling person, citation or place
reference. Run them in order; don't re-run a `patch*.py`.

## Research methods that work from a cloud container

- **FamilySearch ancestor pages need no login** via headless Chromium at
  `ancestors.familysearch.org/en/<ID>/x` with `waitUntil:'networkidle'` plus ~3.5 s. Plain curl
  returns an empty shell. There is also an undocumented JSON endpoint,
  `/service/tree/tree-data/published/persons/<FS-ID>`, which sometimes returns parents and
  sources for a person whose HTML page says "Private Information".
- **Open Archives** (`api.openarch.nl`) is free, unthrottled and far better than FamilySearch for
  17th-century Dutch records — but it indexes **the Netherlands only, not New Netherland**. For
  Hudson Valley Dutch use Pearson's Albany *Contributions* and Bergen's Kings County *Register*.
- **archive.org**: metadata search works (`advancedsearch.php`), full-text search does not.
  Find identifiers by `title:(...)`, download `<id>_djvu.txt` — single underscore — and grep
  locally. User-Agent must not be a browser string; `family-history-script/1.0` works where
  `Mozilla/5.0` gets 403 from the Library of Congress.
- **Chronicling America** full text: get the page JSON with `?fo=json`, then fetch the
  `resource.fulltext_file` URL it names. The `ocr.txt` path 403s.
- **Missouri death certificates, 1910–1975** (free, with images) are searchable by *parents'*
  names for 1953–1975, which makes them unusually powerful. Form at
  `s1.sos.mo.gov/Records/Archives/ArchivesMvc/DeathCertificates`; needs a real browser.
- **19th-century Russian and Polish cursive** can be read by cropping the scan with ImageMagick
  and viewing the crop directly — this is how the Drobin registers were read.

### Blocked from a cloud container — a laptop session can reach these

Find a Grave, Ancestry record pages, legacy.com, Michiganology, the Missouri Historical Society,
WeRelate, HathiTrust, Google Books, szukajwarchiwach.gov.pl, and the Wayback Machine. All return
403 to a datacenter IP. **This is the main reason for two sessions.** WikiTree's API returns
`Limit exceeded` and should be read as ordinary web pages instead.

## Working in parallel

Two Claude sessions commit here: a cloud session doing archive, census and newspaper work at
volume, and a laptop session reaching the sites above. Pull before you push. Put findings in
`research/` as markdown, with a source URL or a full citation for every claim, and say plainly
when something is family recollection rather than a record — several entries in `data.js` are
marked `likely` for exactly that reason.
