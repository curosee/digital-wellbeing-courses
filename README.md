# CuroSee courses

Open courses that help people live well with screens: short lessons, each ending in one thing to
try at home this week, each honest about what research can and cannot say.

They are published on [CuroSee](https://curosee.com) in English, French, Spanish, Arabic and
Persian. This repository is the source: the lessons, their translations, the sources they cite and
the checks that guard them.

This is the **second edition**. The first edition lives at the tag `edition-1`.

## Five pathways

| Pathway | Reader | Courses |
| --- | --- | --- |
| Parent | A parent or carer of a child aged 0 to 17 | `p1` `p2` `p3` |
| Self | An adult, from 18 | `s1` `s2` `s3` |
| Youth | A teenager, 13 to 17 | `y1` `y2` `y3` |
| Supporter | An adult worried about another adult | `h1` `h2` `h3` |
| Teacher | A school teacher of pupils aged 5 to 18 | `t1` |

Each pathway goes in three steps: see it, set it up, keep going. A course has 4 modules of 3 or
4 lessons. A lesson takes 6 minutes to read at most; its exercise may take a week.

`catalog.yml` lists the courses that are published. A course appears there once it has passed
every check below.

## Who writes the lessons

Lessons are written and checked by AI agents, under the rules of
[docs/standard.md](docs/standard.md). The site says so on every lesson. **No lesson has been
reviewed by a person or an expert, and none claims to be.** Nothing here is medical advice.

## How a lesson is made and checked

1. A curriculum designer lists the lessons of a pathway: the goal, the one idea, the evidence
   wanted.
2. Researchers open each source and write a source card in `evidence/sources/`. A card says what
   was opened, who was studied, what was found and what the source cannot show.
3. A writer writes the lesson and cites cards only. Every number carries a footnote.
4. A script checks structure, sourcing and wording: `npm run check`.
5. Three other agents check the sources, the safety and the learning design. A "no" on sources or
   safety is final after two rounds.
6. Two scorers on different models score the course against [docs/rubric.md](docs/rubric.md). A
   course is published at 85 of 100 or more, with evidence, science and safety at 4.5 of 5. A
   course under the bar is held back.
7. A translator adapts it into each language, and a second agent on another model compares the
   translation with the English.

The records of these checks are in `reviews/`. The whole process is in
[docs/playbook.md](docs/playbook.md).

## Report an error

A wrong fact, a source that does not say what a lesson says, an unsafe piece of advice, a poor
translation: please tell us.

- Open an issue in this repository. Give the lesson ID (for example `p1-m2-l3`), the language,
  the sentence, and the source that says otherwise if you have one.
- Or write through the contact page of [curosee.com](https://curosee.com).

If a lesson could harm someone, say so in the title of the issue. A harmful lesson is taken down
first and discussed after.

## What is in this repository

```text
catalog.yml          edition, languages, published courses
courses/             one folder per course: course.yml and lessons/
translations/        the same, per language
evidence/sources/    source cards
reviews/             check records and scores
docs/                standard, format, playbook, rubric, help wording
scripts/             the checks and their tests
```

```bash
npm ci
npm test          # the tests of the checks
npm run check     # check every course
```

The file format is in [docs/format.md](docs/format.md). To propose a change, read
[CONTRIBUTING.md](CONTRIBUTING.md). Pushes to `master` are synced to the site.

## License

This content is open source. Feel free to use, adapt, and share — with attribution to [CuroSee](https://curosee.com).
