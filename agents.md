# Guide for AI agents

This repository holds the second edition of the CuroSee courses: lessons, translations, source
cards, check records, and the script that checks them. The first edition is at the tag
`edition-1`.

## Read first

| For | Read |
| --- | --- |
| What a course says and how it sounds | [docs/standard.md](docs/standard.md) |
| How files are written, and every check | [docs/format.md](docs/format.md) |
| Your role, its prompt, the safety checklist, the records | [docs/playbook.md](docs/playbook.md) |
| Scoring | [docs/rubric.md](docs/rubric.md) |
| The fixed help sentences | [docs/help-wording.md](docs/help-wording.md) |

## Red lines

- No invented fact, statistic, citation, quote, person or expert. A lesson cites only cards in
  `evidence/sources/`, and a card is written only after its source was opened.
- No claim that a person or an expert reviewed a text.
- No diagnosis. No advice on medicine or supplements.
- No fear, no shame.
- No help-line or emergency number. Use the fixed wording.
- A site that refuses automated reading is left alone. No retry, no posing as a browser. Research
  requests never carry the name of the project or of its owner.
- Never renumber a published ID within an edition. A lesson taken out goes under `removed` in
  `catalog.yml`.
- Every change goes through a pull request.
- Nobody checks their own work. A "no" on sources or safety is final after two rounds.

## Commands

```bash
npm ci
npm run check                           # every course; add --course p1, --translations, --json
npm test                                # the tests of the checks
npm run new-lesson -- p1-m2-l3 skill    # the skeleton of a lesson
npm run claims -- --course p1 --write   # reviews/p1/_claims.csv, generated, never hand-written
npm run hash -- <file>                  # the source_hash of a file
```

Run `npm run check` before every commit. Each line of its output gives the file, the line, the
rule and what to do. Fix errors; read warnings.

## Working rules

- Work only in the worktree and on the files you were given.
- Write in the plain voice of the standard, in the docs too: no dashes as punctuation, no
  exclamation marks, no emojis.
- Do not edit a record's verdict that is not yours. Do not hand-edit `_claims.csv`.
- A change to a check needs a test, and the table in `docs/format.md` must follow.
