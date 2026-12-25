# Method brief — read this before you start

You are extending a carefully sourced genealogy. The standard here is high: the tree
distinguishes *confirmed* from *likely* from *unproved*, and every statement carries a
citation. A wrong name written in confidently is worse than an honest blank.

## Non-negotiable output rule

For EVERY claim you report, give:
1. The **verbatim quoted sentence** from the source, copied exactly, in quotation marks.
2. The **source identifier** (archive.org id, or local file path) and how you found it
   (the exact grep/search string).
3. Your own confidence: CONFIRMED (a record or a printed genealogy states it outright),
   LIKELY (inference from circumstantial detail), or SPECULATIVE.

If you cannot quote it, do not report it. Report negative results explicitly and plainly —
"searched X for Y, not present" is a useful, valued answer. Do not pad. Do not guess at
parentage from name coincidence; that is the single most common way these trees go wrong.

## What works in this container

- **archive.org full text**: `curl -sSL -A 'family-history-script/1.0' -o ID.txt \
  "https://archive.org/download/ID/ID_djvu.txt"` — note the SINGLE underscore before djvu.
  Metadata search works: `https://archive.org/advancedsearch.php?q=...&output=json`.
  **Full-text search across archive.org does NOT work.** You must find an item by metadata,
  download its text, and grep locally.
- **FamilySearch public ancestor pages, no login**: headless Chromium via
  `require('playwright')`, `chromium.launch({args:['--no-sandbox']})`,
  `https://ancestors.familysearch.org/en/<ID>/x`, waitUntil 'networkidle' plus ~3.5s.
- **Wikisource, Wikipedia, most library catalogues**: reachable.
- Use `User-Agent: family-history-script/1.0`. A Mozilla UA gets 403 from some sites.

## What is BLOCKED — do not waste time

findagrave.com, ancestry.com, hathitrust.org, books.google.com, fold3, legacy.com,
rootsweb, genealogy.com, WeRelate, usgwarchives.net, web.archive.org, michiganology.org.
Do NOT ask the operator to unblock these or to fetch them for you.

## The OCR trap — this will cost you finds if you ignore it

Archive.org OCR text breaks lines **inside** phrases, so `grep "John Mahon"` misses a
match split as "John\nMahon". Always normalise first:

```python
t = ' '.join(open(f, errors='replace').read().split())
```
then search the single-line string, and print ~700 characters of context around each hit.
Search for distinctive single words and dates, not long phrases.

## Local texts already downloaded (grep these before downloading anything)

- `/tmp/claude-0/s/325153247784/scratchpad/essex/` — Savage, *Genealogical Dictionary of the
  First Settlers of New England*, vols 1-4 (`genealogicaldic0[1-4]savarich.txt`), plus Essex
  County and Rowley material.
- `/tmp/claude-0/s/325153247784/scratchpad/gen2/` — `savage01.txt` … `savage04.txt`.
- `/tmp/claude-0/s/325153247784/scratchpad/mdmf/` — more Savage, Brimfield history, Fenton.
- `/tmp/claude-0/s/325153247784/scratchpad/res2/` — Schenck, *History of Fairfield*, vols 1-2
  (`historyoffairfie00sche.txt`, `historyoffairfie02sche.txt`).
- `/tmp/claude-0/s/325153247784/scratchpad/liv/` — Scots Peerage vol 5, Livingstons of Callendar.
- `/tmp/claude-0/s/325153247784/scratchpad/gen/` — Virginia material (Virginia Magazine,
  Albemarle County, Overton).
- `/tmp/claude-0/s/325153247784/scratchpad/mor/` — Moravian records of North Carolina.

Work in your OWN new directory under `/tmp/claude-0/s/325153247784/scratchpad/night/`.
Do not modify anything outside it.

## Report format

Write your findings to a file in your directory AND return them as your final message.
Lead with a one-line summary: how many questions answered, how many dead.
Then one short section per person, in this shape:

```
### <name as given to you>  — ANSWERED | PARTIAL | DEAD
Claim: <what you found>
Quote: "<verbatim>"
Source: <archive.org id or path>, found by grepping <string>
Confidence: CONFIRMED | LIKELY | SPECULATIVE
```

Do not write to the genealogy data files. The operator folds findings in by hand after
checking your quotes against the source.
