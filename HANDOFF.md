# Family history research: everything that worked

A complete brief. Assumes no prior context. Safe to paste into any AI assistant.

Built with this method: an 854-person documented family tree, 26 generations deep,
982 sourced notes, 94 record images, 301 proof statements, as a private website.

---

## 1. The repositories

**The working repo** (private)
`https://github.com/estern18dc-cell/family-history`

    src/        app.html, shared.js, fanrows.js, build.py, data.js, assets.js
    scripts/    dig1..dig92.js  -- every data change, numbered, in order
                audit.js, audit2.js -- the consistency checks
    research/   notes passed between two parallel sessions
    roots/      a second, narrative version of the site

**Two public skill collections, both useful**

- `https://gist.github.com/steveruizok/9741dbc3726334adbc037f7316aa1914`
  SKILL.md, archives-and-gotchas.md, subagent-brief-templates.md, plus scripts.
  The gotchas file and the subagent templates are the valuable parts.

- `https://github.com/ItIsCuthNotCup/genealogy-agent-skills`
  Eighteen skills with Python CLIs. Relevant here: open-archives-and-books,
  us-vital-census-bridge, surname-reverse-engineering,
  immigrant-name-change-forensics, ulster-scots-genealogy,
  genealogy-gps-research, interactive-family-tree-builder.

---

## 2. How to work

Every fact gets a source link. Where the source hedges, hedge in the same words.
Where two books disagree, print both, say which you follow and why. Never write a
date or a place the record does not give. Record dead ends with the reason rather
than passing over them in silence. Mark every parent-child link as proved or
likely, and name the document that proves it.

Do not stop to ask whether to do research or presentation next. Do both until you
hit a real dead end.

**If you delegate to subagents, re-read the source yourself before entering
anything they report.** Agents return confident, well-formatted claims that the
book does not actually say. This single rule caught more errors than any other.

Keep all data in one file, changed only through numbered scripts, so every fact
is traceable to the script that added it and the commit message explaining why.

---

## 3. The instructions that changed the output most

Give these verbatim. They did more than any technique:

- "Do it all until you hit real dead ends."
- "Stop asking me. I don't care if you did research or the site first. When you
  stop it should be because you're at a natural stopping point with no direction
  forward."
- "Don't just write in what this says, also do your own research."
- "The fact that you didn't see it to start means you aren't working hard enough.
  It was the first Google search."
- "Be critical, not just agreeable."
- "Put it all in one paragraph."
- "I don't need correct citation style, just use hyperlinks."
- "You're working through so much cool stuff but not putting it in. Retroactively
  put it in too -- the cool things, for the family to see."

---

## 4. Free sources that work

- **archive.org full text** -- `https://archive.org/download/<ID>/<ID>_djvu.txt`
  (single underscore). Download whole 19th-century town histories and published
  genealogies, then search them locally. Highest-yield source by a wide margin.
- **archive.org search** -- `advancedsearch.php?q=...&fl[]=identifier&output=json`
- **Page images when OCR fails** -- download the `.pdf`, locate the page with
  `pdftotext -layout`, render it with `pdftoppm -r 160 -png -f N -l N`, then look
  at the image.
- **FamilySearch** -- free with an account, enormous. Unauthenticated API access
  returns records but strips the parent IDs, which makes it useless that way.
- **State and county archives** -- many free and searchable with scans. Missouri's
  death certificates at `s1.sos.mo.gov` are a model of what to look for.
- **digifind-it.com** -- free digitised local newspapers, several states.
- **api.fxtwitter.com** -- reads X/Twitter posts as JSON when x.com is blocked.

---

## 5. The traps that waste days

- **Three download-size traps.** ~170 bytes is an auth stub. ~4.8 KB is "item not
  available". **~146 KB can be an error page that looks exactly like a real book
  by size.** Always confirm the first bytes are book text and not HTML.
- **Many Google-scanned books have no OCR text layer at all** -- 3 KB of text for
  500 pages. You will conclude the book doesn't mention your family when it does.
- **Most archive.org OCR separates words with two spaces.** Normalise whitespace
  before any regex or every search silently returns zero.
- **Column braiding.** Registers printed in columns are OCR'd down each column,
  not across, so a name and the date beside it end up hundreds of lines apart.
  This produces wrong dates silently. Affects church registers, newspaper
  clippings and tax lists especially.
- **Letter substitution is systematic per book.** One renders every capital R as
  E, another N as X ("Xathaniel"), another sets names in small caps so Lott
  becomes "Ivott". Search case-insensitively and loosely.
- **Archive.org's inside-book search and full-text API may not work from a server.**
  Download whole volumes instead.
- **Blocked to most automated clients:** Ancestry, FindAGrave, Newspapers.com,
  HathiTrust, Google Books, Fold3, Wayback Machine, ScotlandsPeople, most Irish
  and Polish archive sites. Use a normal browser for those.

---

## 6. German research

Not Anglo-American research with different place names. Four things differ and
all of them bite.

### Find the exact parish first

Records are parish-level and state-level, never national. "Germany" did not exist
before 1871 -- you need the kingdom or duchy (Prussia, Bavaria, Wurttemberg,
Baden, Hesse, Saxony).

- **Meyers Gazetteer**, `meyersgaz.org`, free. The 1912 gazetteer of the German
  Empire. Enter a village: it returns the Protestant parish, the Catholic parish,
  and the civil registry office. This is the key that unlocks everything else.
  Start here every time.
- **GOV**, the historic gazetteer at `genealogy.net`, free, for places Meyers
  cannot resolve.

### The script is the real barrier, not the language

Handwritten church books before roughly 1941 are in **Kurrent / Sutterlin**, an old
German hand bearing almost no resemblance to modern writing. An AI reading a
Kurrent scan will produce fluent, confident, wrong transcriptions. Printed books
in **Fraktur** (blackletter) OCR badly, and the long s reads as f. For both:
render the page as an image and read it slowly, or commission a human
transcription. Treat any Kurrent reading you have not verified as unproven.

### Naming conventions break naive surname tracing

- **Rufname.** A child baptised "Johann Heinrich Wilhelm Schmidt" went by *one* of
  those names, usually the last. "Wilhelm Schmidt" in a census is "Johann Heinrich
  Wilhelm Schmidt" in the church book, and he may have three brothers all baptised
  "Johann ___".
- **Farm names (Hofname).** In Westphalia, Oldenburg and much of the northwest, a
  man marrying onto his wife's farm took the farm's name. The surname changes at
  marriage. When a line vanishes, this is often why.
- **Jewish German families** generally took fixed surnames only around 1808-1812
  under Napoleonic decrees. Before that, different methods entirely.

### Half the villages are no longer in Germany

East Prussia, Silesia, Pomerania and the eastern provinces are now in Poland,
Russia or Lithuania under different names. Map the German name to the modern one
before searching any archive.

- **Kartenmeister** -- East and West Prussia, Pomerania, Silesia: German name to
  current name.

### Where the records are

- **Matricula Online**, `data.matricula-online.eu` -- **free**, digitised Catholic
  parish registers, broad German and Austrian coverage. Try first.
- **Archion**, `archion.de` -- paid subscription, the major collection of
  Protestant church books. Usually unavoidable for Lutheran lines.
- **Online-OFB**, `online-ofb.de` -- free *Ortsfamilienbucher*: local family books
  in which someone has already reconstructed every family in a village. Where one
  exists for your parish it saves months. **Check this before anything else.**
- **GEDBAS**, `gedbas.genealogy.net` -- free user-submitted trees. Leads, not
  evidence.
- **State archives** -- each Land has its own, many with free digitised holdings.
- **FamilySearch** -- a vast microfilmed German collection; some images viewable
  only at a Family History Center.
- **Emigration**: the **Hamburg passenger lists, 1850-1934**, are the great
  survival and they name the home village. **Bremen's were largely destroyed**, so
  for a Bremen departure expect to find the person only on the American arrival
  side.

### Dates worth memorising

Civil registry offices (*Standesamt*) began **1 October 1874 in Prussia** and
**1 January 1876 across the Empire**. Before that date it is church books and
nothing else. After it there are both, and the civil record is usually more precise.

### One warning for an American tree

Many American "Germans" are not from Germany. **Volga Germans** and **Black Sea
Germans** lived in the Russian Empire for a century before emigrating, and
**Pennsylvania Dutch** are 1700s Palatines. Both are separate research tracks with
their own sources, and both look identical to German descent in a US census.

---

## 7. Build an audit before the tree gets large

Check mechanically and repeatedly, not once:

- spouse links that are not mutual
- couples who share a child but are not married to each other
- relationship labels against the actual tree
- confidence flags against the hedging in the prose
- siblings born impossibly close together
- parents too young or dead before a birth
- citations pointing at nothing, and notes nobody cites
- people in the data connected to nobody
- the same person entered twice under two keys

Run on a tree that had passed every other check, this found **95 wrong
relationship labels out of 478** -- because inserting or deleting one generation
shifts every label above it and nothing was recomputing them. It also found a
duplicated person, a missing maternal link, twelve broken spouse links, and two
parentages marked proved whose own entries called them doubtful.

Two cautions learned the hard way. First, **check the convention before "fixing"
anything** -- five flagged records turned out to be correct and nearly got
overwritten. Second, **an audit script can introduce errors**: inferring sex from
the parent slot turned a great-grandmother into a great-grandfather, because she
was her son's only recorded parent. Add a guard that fails if a pass ever changes
someone's sex.

---

## 8. Data shape that worked

One file holding:

    PEOPLE  {id: {name, dates, par:[father,mother], sp:[spouses], line,
                  bio, likely, relationship}}
    NOTES   {n: "citation text with a hyperlink"}      -- cited as {n} in bios
    RECORDS {key: {title, date, people, citations, transcript, sortYear, kind}}
    PLACES  {key: [name, lat, lon]}
    EVENTS  [sortNum, dateText, title, text, people, place, citations, record]
    PROOF   [fromId, toId, 'ok'|'likely'|'no', title, reasoning, citations]
    LEADS   [[title, what to try next]]

Bios are a single paragraph with inline `{n}` citation markers resolved to
hyperlinks at render time. No footnotes -- readers do not follow them.

---

## 9. Running two sessions at once

A cloud session and a local terminal session can collaborate through a private
GitHub repo: files in `research/`, one writes a task file, the other replies in a
`CLOUD-REPLY-*.md`. This worked, and the local session caught a real error in the
cloud session's work -- a citation pointing at a page that did not contain the
fact. The repo is the channel; there is no built-in way for two sessions to talk.
