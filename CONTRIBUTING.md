# How to change the family tree

Everything about the family lives in one file, `src/data.js`. Each person is one line.
You can edit it in the browser on GitHub (open the file, press the pencil) or on your own computer.

## Fix or add something about a person

Find the person's line by searching for their name. A line looks like this:

```
 TdavidMorg:{"n":"Dea. David Morgan","rel":"Your 8th great-grandfather","dates":"1679–1760","par":["davidMorgSr","maryClarkM"],"sp":["TdeborahCol"],"line":"k","lk":0,"bio":"…"},
```

| Field | Meaning |
|---|---|
| the word before `:` | the person's id. Never change it; other lines point to it |
| `n` | name as shown |
| `rel` | relationship to Emmett, August and Finn, written out |
| `dates` | `1679–1760`, `b. 1679`, `d. 1760` or `c. 1700` |
| `par` | ids of father, then mother |
| `sp` | ids of spouses. Both people must list each other |
| `line` | which branch they are drawn in; copy it from their child |
| `lk` | `1` if the link to their child is likely but not proved, `0` if proved |
| `bio` | one paragraph. `{123}` points to source number 123 in `NOTES` at the top of the file |

To add a person, copy a line, give it a new id nobody else has, and put that id in their child's `par`.
To add a source, add the next unused number to `NOTES` on the first line and cite it as `{number}`.

## Rules the family has kept so far

1. Nothing goes in without a source you have read yourself. A family tree on another website is a lead, not a source.
2. If two sources disagree, say so in the bio and leave both visible.
3. If a link is a good guess, set `lk` to `1` and say why it is a guess.
4. Living people: names and relationships only. No birth dates, addresses or anything else.

## Check your change

```
node scripts/check.js      # finds broken ids, missing sources, one-sided marriages
python3 src/build.py       # writes dist/index.html; open it in a browser
```

GitHub runs both checks on every change. A red cross next to your change means the first command found a problem; click it to see which line.

## Photographs and scans

The images are not in this repository. The commissioned reports were shared on the condition that
their photographs not be posted, so they are kept out even though the repository is private.
The built page will show empty frames where they go.
