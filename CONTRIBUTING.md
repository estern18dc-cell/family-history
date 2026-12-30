# How to change the family tree

Every person is one small text file in `data/people/`, in a folder named for their branch of the family.
You can do everything below in the browser on GitHub. No software needed.

## Find a person

On the repository page press `t` and type part of their name. Open the file.

## Fix something about a person

Press the pencil at the top right of the file, make the change, then press **Commit changes**.
A file looks like this:

```
---
name: Dea. David Morgan
relation: 8th great-grandfather
dates: 1679–1760
parents: davidMorgSr, maryClarkM
spouses: TdeborahCol
branch: k
link to child: proved
---

He was born at Brimfield in February 1679 and married Deborah Colton in 1703. {1013}
```

| Line | Meaning |
|---|---|
| `name` | name as shown on the site |
| `relation` | relationship to Emmett, August and Finn, such as `4th great-grandmother`. No “your”: the site is for the whole family |
| `dates` | `1679–1760`, `b. 1679`, `d. 1760` or `c. 1700` |
| `parents` | ids of father, then mother. An id is the last part of that person's file name, after the `--` |
| `spouses` | ids of spouses. Both people must list each other |
| `branch` | which branch they are drawn in. Copy it from their child |
| `link to child` | `proved`, or `likely` if it is a good guess |
| lines starting `x-` | used by the site. Leave them alone |
| everything below the second `---` | the biography. `{1013}` points to source 1013 in `data/sources.txt` |

## Add a person

1. Open the folder for their branch in `data/people/` and choose **Add file → Create new file**.
2. Name it `first-last--newId.md`. The id after `--` is letters and digits only, and nobody else may have it.
3. Copy in the contents of `data/NEW-PERSON-TEMPLATE.txt` and fill it out.
4. Open their child's file and put the new id on the `parents` line.

## Add someone to a descendant tab

The two descendant tabs (Alexander Thompson, Sheppard Homans) come from `data/other/desc.json`, not from `data/people/`. Each entry looks like this:

```json
"KEY": {"n": "Jane Thompson", "b": "4 July 1820", "d": "12 June 1881",
        "bp": "Wheeling, Virginia", "par": "KEY-OF-A-PARENT",
        "sp": [{"n": "John Smith", "m": "1845"}],
        "note": "Anything doubtful, in a sentence.", "src": [1145]}
```

`par` must be the key of someone already in the file. `ref` is the id of their page in `data/people/` where they have one, which turns the name into a link. For a living person write `"hide": 1` and no dates.

## Add a source

Add a line at the bottom of `data/sources.txt` with the next unused number: `1047: Author, Title (year), page. <a href="https://…">link</a>`.
Then cite it in a biography as `{1047}`.

## Rules the family has kept so far

1. Nothing goes in without a source you have read yourself. A tree on another website is a lead, not a source.
2. Write biographies as plain life stories: who they were, where they lived, whom they married, what they did. How something was found, and which source is right, belongs in `research/` or on the Proof tab. Use “probably” or “about” where something is not certain.
3. If a link is a good guess, mark it `likely` and say why on the Proof tab or in `research/`.
4. Living people: names and relationships only. No birth dates, addresses or anything else.

## Did my change work?

GitHub checks every change within a minute or two. A green tick next to it means it is fine.
A red cross means something is broken, usually a mistyped id; click the cross and it names the person and the problem.

The [website](https://estern18dc-cell.github.io/family-tree/) picks up changes on `main` by itself, usually
within half an hour. If the check fails, the website stays as it was until the mistake is fixed.

On your own computer the same checks are:

```
node scripts/check.js      # finds mistyped ids, missing sources, one-sided marriages
python3 src/build.py       # writes dist/index.html; open it in a browser
```

## Photographs and scans

The images are not in this repository. The commissioned reports were shared on the condition that
their photographs not be posted, so they are kept out even though the repository is private.
A page you build yourself will show empty frames where they go.
