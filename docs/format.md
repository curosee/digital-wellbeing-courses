# Course format

How the files of a course are laid out and written. For writers, translators and anyone who builds
tools on this repository. What a course should say and how it should sound is in
[standard.md](standard.md). Who does what is in [playbook.md](playbook.md).

The format is checked by a script. Run it before every commit:

```bash
npm ci
npm run check                      # the whole repository
npm run check -- --course p1       # one course
npm run check -- --translations    # translations too
```

A lesson that passes is in the right shape. Whether it is true, safe and good is the work of the
checkers in the playbook.

**The site reads the same format.** The lesson parser of the site
(`src/lib/courses/lesson-anatomy.ts` in `curosee/curosee.com`) and the script here follow this
page. Change the three together.

## Layout

```text
catalog.yml                                  edition, locales, course order, removed IDs
courses/<course>/course.yml                  metadata, modules, lesson order, badges, challenges
courses/<course>/lessons/<lesson-id>.md      one lesson, in English
translations/<locale>/<course>/course.yml    translated text fields and source_hash
translations/<locale>/<course>/lessons/<lesson-id>.md
evidence/sources/<source-id>.yml             source cards
reviews/<course>/                            check records, scores, the claims register (not synced)
docs/                                        standard, format, playbook, rubric, help wording
scripts/                                     the checks and their tests
```

`<course>` is the course ID. A course folder holds `course.yml` and `lessons/`, nothing else.

## IDs

| What | Form | Example |
| --- | --- | --- |
| Course | a letter and a digit, `^[a-z][0-9]$` | `p1` |
| Module | `<course>-m<n>` | `p1-m2` |
| Lesson | `<module>-l<n>` | `p1-m2-l3` |
| Challenge | `<module>-ch<n>` | `p1-m2-ch1` |
| Source card | lower-case words and digits joined by hyphens, usually `author-year` or `body-year-topic` | `who-2019-activity` |

The letter of a course says its pathway: `p` parent, `s` self, `y` youth, `h` supporter, `t`
teacher.

Modules and lessons count up from 1, in the order of `course.yml`. A lesson file is named by its
ID.

**An ID is never renumbered within an edition.** Learners' progress hangs on it. To take a lesson
out of a published course, remove it and add its ID to `removed` in `catalog.yml`. The gap stays,
and the ID is never used again.

## catalog.yml

```yaml
edition: 2
locales: [en, fr, es, ar, fa]
courses: [p1, p2, p3]
removed: []
translations: required
```

| Key | Meaning |
| --- | --- |
| `edition` | The edition number. The site archives old progress when it grows |
| `locales` | The languages of the site. `en` is the language the courses are written in; every other one needs a translation |
| `courses` | The published courses, in display order. The site publishes what is listed here |
| `removed` | IDs taken out within this edition |
| `translations` | Optional. `required` makes the check verify translations on every run. Leave it out while courses are being written |

**Drafts.** A course that is being written is not listed under `courses`, and its `course.yml`
says `draft: true`. The check still reads it. While it is a draft, the four rules on the shape of
a course (4 modules, 3 or 4 lessons, `experiment` and `review` endings) are warnings and its
translations may be missing. To publish it, remove the `draft` line and add its ID to `courses`.

## course.yml

The start of the example course (three more modules follow in the real file):

```yaml
id: x1
slug: example-course
aliases:
  - example-course-first-edition
persona: parent
level: foundations
title: "Example course: phones at night"
subtitle: A made-up course that shows the file format
description: This course exists to show the file format and to test the checks. Its lessons are examples, and the study it cites is invented.
hours: 1
goals:
  - Agree on one place where every phone at home stays at night
  - Keep the agreement for one week and review it together
modules:
  - id: x1-m1
    title: Agree on the place
    summary: The words for a rule that your child helps to make, and a week to try it.
    free: true
    minutes: 9
    lessons:
      - x1-m1-l1
      - x1-m1-l2
      - x1-m1-l3
    badge:
      code: example-first-agreement
      title: First agreement
      description: You agreed on a place for phones at night.
    challenge:
      id: x1-m1-ch1
      title: Seven nights on the shelf
      description: Keep every phone in the agreed place for seven nights, and note each night on paper.
```

| Key | Rule |
| --- | --- |
| `id` | The course ID, same as the folder name |
| `slug` | The address of the course on the site: lower-case words joined by hyphens |
| `aliases` | Former slugs, which the site redirects. A list, empty if there is none |
| `persona` | `parent`, `self`, `youth`, `supporter` or `teacher` |
| `level` | `foundations`, `intermediate` or `advanced` |
| `title`, `subtitle`, `description` | Text. Put a value with a colon in quotes |
| `hours` | A number: the time the whole course takes, exercises not counted |
| `goals` | 1 to 8 lines of text |
| `draft` | Optional. `true` while the course is being written |
| `modules` | 4 modules (see below) |

Each module:

| Key | Rule |
| --- | --- |
| `id`, `title`, `summary` | The module ID and text |
| `free` | `true` if the module opens without an account. Module 1 is free |
| `minutes` | A whole number: reading time of the module |
| `lessons` | 3 or 4 lesson IDs, in order |
| `badge` | `code` (lower-case words joined by hyphens, unique across all courses), `title`, `description` |
| `challenge` | Optional: `id`, `title`, `description` |

Shape of a course: 4 modules. The last lesson of modules 1 to 3 is an `experiment` lesson, which
is the module challenge. The last lesson of the course is a `review` lesson. No module uses the
same format three times in a row.

Slugs, aliases and badge codes are each used once across all courses.

## A lesson file

A lesson is a Markdown file with YAML front matter. Start one with
`node scripts/new-lesson.mjs <lesson-id> <format>`: it writes the sections the format needs.

### Front matter

| Key | Rule |
| --- | --- |
| `id` | The lesson ID, same as the file name |
| `title` | A plain statement of what the lesson does or shows. Up to 100 characters |
| `summary` | One or two sentences for the course page. Up to 300 characters |
| `format` | `see`, `skill`, `setup`, `verdict`, `experiment` or `review` |
| `goal` | One sentence that starts with a verb you can check: name, choose, switch off, say, plan, count. Not understand, learn, know, be aware, appreciate or explore |
| `minutes` | Reading time, a whole number from 2 to 6, at 200 words a minute |
| `evidence` | `guideline`, `trial`, `link` or `view`: the best evidence for the action the lesson teaches |
| `reviewed` | The date of the last check, as `YYYY-MM-DD` |

No other key is allowed.

### Sections

The body uses seven reserved level-2 headings, in this order, **in English in every language**.
No other `##` heading is allowed, no `#` heading, and nothing stands before the first heading.

| Heading | Content | `see` `skill` `setup` `verdict` | `experiment` | `review` |
| --- | --- | --- | --- | --- |
| `## Your guess` | One question, 2 to 4 options, one right, an explanation | required | optional | optional |
| `## Lesson` | 350 to 650 words. One idea | required | required | required |
| `## Try it` | One exercise, at most 200 words, then the three plan lines | required | required | optional |
| `## Check yourself` | 3 questions (5 in a `review` lesson) | required | optional | required |
| `## Takeaway` | One sentence | required | required | required |
| `## Get help` | The fixed help wording | where the subject calls for it | same | same |
| `## Sources` | One footnote definition per source card | see below | see below | see below |

`## Sources` is required in every format when the lesson has a footnote mark, a figure with a
`source`, or an `evidence` other than `view`.

**Help first.** `## Get help` may stand first instead: before `## Your guess`, or before
`## Lesson` in a lesson without a guess. Put it there when a reader may be in danger or in acute
distress at the moment of reading ([standard.md](standard.md), Safety). The place is the whole
signal: there is no front matter key. The site then shows the help block directly under the
lesson title, before the guess, and again at the end of the lesson. The printed sheet shows it
first. The section is written once, no other section moves, and a translation keeps
`## Get help` where the English lesson has it. The block is shown even on a lesson the reader
may not open yet (not signed in, or locked by order), alone, above the lock: write it so it
stands on its own and holds nothing of the lesson but what to do now. It holds paragraphs, plain lists and
inline text only (bold, italic, links, inline code), every line at the left edge: no heading,
blockquote, task list, table, code, image, rule, hard break or nested list, and no footnote mark
(the sources are not shown with it). The site shows it only when the whole body reads cleanly.

### `## Your guess`

A question, a task list, a blockquote. Mark the right option with `[x]`.

```markdown
## Your guess

Your child's phone stays in the bedroom at night. Which first step is most likely to last?

- [ ] Take the phone away at bedtime, without warning.
- [x] Agree together on a place where every phone in the home stays at night.
- [ ] Explain once more why sleep matters.

> A rule that covers everyone, and that the child helped to make, is easier to keep.
```

The explanation is one blockquote with no empty line inside it. Nothing follows it.

### `## Lesson`

Plain Markdown: paragraphs, lists, tables, footnote marks, and `###` headings (`###` is allowed
here only, and nothing deeper). It may hold dialogues and one figure.

**Dialogue.** A blockquote in which every line starts with `**Name:**`, followed by what the
person says. One turn per line.

```markdown
> **Omar:** Give me that phone. You never stop.
> **Lina:** I do stop. You never listen to me.
> **Omar:** Sorry. I started badly.
```

A blockquote without names is an ordinary quotation. Do not mix the two in one blockquote.

**Figure.** A fenced block with the info string `figure` and YAML inside. At most one per lesson,
and only here. See [Figures](#figures).

**Numbers.** A paragraph that holds a percentage, an "N in M", a count of people ("30 students",
"120 families") or any number of 3 digits or more carries a footnote mark in the same paragraph.
A year and a clock time ("6.40") are not counted. Write an everyday number as a word.

### `## Try it`

The exercise, then three plan lines. Each line starts with its label, exactly as written here and
in English in every language. They come last, in this order.

```markdown
## Try it

Have this conversation tonight or tomorrow. Pick a calm moment in the early evening.

**If:** it is half an hour before my child's bedtime on a school night

**Then:** I put my own phone in the agreed place first.

**If that fails:** I do not argue at the bedroom door. I say "we will talk about it tomorrow".
```

The 200 words count the exercise, not the three plan lines.

### `## Check yourself`

A numbered list. Each question has its task list and its blockquote **indented by three spaces**,
so that they belong to the numbered item.

```markdown
## Check yourself

1. Your child says "but my phone is my alarm". What do you do first?
   - [ ] Say that the alarm is an excuse.
   - [x] Solve the alarm problem together, for example with an alarm clock.
   - [ ] Drop the plan for now.

   > A practical objection means your child is working on the plan.

2. Which opening is more likely to start a real conversation?
   - [ ] "You never stop. Give me that phone."
   - [x] "I had my own phone at the table tonight."

   > Starting with your own part lowers the need to defend.
```

Each question has 2 to 4 options, exactly one `[x]`, and an explanation.

### `## Takeaway`

One sentence, as plain text.

### `## Get help`

Where the subject touches sleep, food, development, mood, aggression, bullying, abuse, self-harm,
blackmail or control by a partner. The section holds the fixed sentence of its language from
[help-wording.md](help-wording.md), copied as it is, with its link. Other sentences may stand
around it. **No digit is allowed in this section**, and no phone or help-line number anywhere in
a lesson.

In a lesson that puts help first (see [Sections](#sections)), the section opens the body. It says
what to do now in at most four short sentences, then gives the fixed sentences. In this sketch the
first paragraph stands for the lesson's own sentences:

```markdown
## Get help

What to do now, in at most four short sentences.

If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

## Your guess
```

### `## Sources`

One line per source card, and nothing else: the mark, the citation of the card, the url of the
card.

```markdown
## Sources

[^example-2020]: Example, A., & Sample, B. (2020). A shared charging place. Journal of Examples, 1(1), 1-10. https://example.org/example-2020
```

- The ID in `[^…]` is the file name of a card in `evidence/sources/`.
- Copy `citation` and `url` from the card. The check compares them.
- Put the mark `[^example-2020]` in the text where the claim stands. A definition nobody uses
  is flagged.
- The url may be bare, in angle brackets, or a Markdown link.

### Not allowed in a lesson

- Raw HTML, images, and fenced blocks other than `figure`.
- A line of `---`, `===`, `***` or `___`.
- A link that is not `https://`. A link to another lesson is a site path:
  `/courses/<course-slug>/lessons/<lesson-id>`.
- An exclamation mark, an emoji, a dash used as punctuation.
- The word `TODO`.

### Limits of the site

Body 60 000 characters. A question 400, an option 300, an explanation 1000, a plan line 400, the
takeaway 500, a source entry 1000. At most 8 check questions and 40 sources.

### How words are counted

Words are counted as a reader sees them: without Markdown marks, footnote marks, link targets and
the figure block. `minutes` is compared with the words of `## Your guess`, `## Lesson`,
`## Try it`, `## Check yourself` and `## Takeaway`, at 200 words a minute. It must be within 15%,
or be the nearest whole minute.

## A worked example

**This lesson is an example. The study it cites does not exist.** It is also a test fixture
(`scripts/fixtures/valid/courses/x1/lessons/x1-m1-l1.md`), and the tests fail if it raises one
error or one warning. Never cite `example-2020` in a real lesson.

````markdown
---
id: x1-m1-l1
title: "Example: agree where the phone stays at night"
summary: An example lesson for the format guide. It shows every part a lesson can have.
format: skill
goal: Agree with your child on one place outside the bedroom where the phone stays at night.
minutes: 4
evidence: trial
reviewed: 2026-12-14
---

## Your guess

Your child's phone stays in the bedroom at night. Which first step is most likely to last?

- [ ] Take the phone away at bedtime, without warning.
- [x] Agree together on a place where every phone in the home stays at night.
- [ ] Explain once more why sleep matters.

> A rule that covers everyone, and that the child helped to make, is easier to keep. This lesson gives you the words for it.

## Lesson

It is 10.40 on a school night. Lina, who is 13, is in bed with her phone, and the light shows under the door. Her father, Omar, has asked twice. He opens the door for the third time, tired and annoyed.

Many parents know this moment. What happens next depends less on the rule than on how the rule is made.

### What one trial found

This lesson is an example for the format guide, so the study below is invented. In it, 120 families with a child aged 11 to 14 took part. Half of them agreed together on one place where every phone in the home stayed at night. The other half received written advice only. After four weeks, 64% of the first group still used the shared place, against 31% of the second group.[^example-2020] The trial lasted one month, and the families chose to take part. Nobody knows what happens after a year, or in families who did not volunteer.

### The conversation

Here is the first try, and then the repair.

> **Omar:** Give me that phone. You never stop.
> **Lina:** I do stop. You never listen to me.
> **Omar:** Sorry. I started badly. I am tired, and I had my own phone at the table tonight.
> **Lina:** You did.
> **Omar:** I would like all our phones to stay in one place at night. Mine too. Where would you put them?
> **Lina:** On the shelf in the hall. But my phone is my alarm.
> **Omar:** Fair point. There is an old alarm clock in the cupboard. Shall we try the shelf for one week, and talk about it next weekend?
> **Lina:** One week. And you do it too.

The first line is an order and a label, so Lina defends herself. The repair has three moves.

```figure
type: steps
title: Three moves for a rule that lasts
alt: Three steps in a row. First own your part, then ask for their idea, then agree on a trial week.
items:
  - label: Own your part
    note: Say what you do with your own phone.
  - label: Ask for their idea
    note: Let your child choose the place.
  - label: Agree on a trial
    note: One week, then talk about it.
```

Omar owns his part before he asks for anything. He asks where the phones should go, so the place is Lina's idea. He offers a trial of one week with a day to review it. A trial is easier to accept than a rule with no end.

Look for the moment when your child raises a practical problem, like the alarm. It shows that they are working on the plan with you. Solve that problem first.

## Try it

Have this conversation tonight or tomorrow. Pick a calm moment in the early evening, not bedtime itself.

1. Say one thing about your own phone use at night.
2. Ask your child where every phone in the home could stay at night.
3. Agree on a trial of seven nights, and on a day to talk about how it went.

Write the place and the day on a piece of paper. Put the paper where the phones will stay.

**If:** it is half an hour before my child's bedtime on a school night

**Then:** I put my own phone in the agreed place first, and I say "phones to the shelf".

**If that fails:** I do not argue at the bedroom door. I say "we will talk about it tomorrow after school", and I do.

## Check yourself

1. Your child says "but my phone is my alarm". What do you do first?
   - [ ] Say that the alarm is an excuse.
   - [x] Solve the alarm problem together, for example with an alarm clock.
   - [ ] Drop the plan for now.

   > A practical objection means your child is working on the plan. Solving it keeps the plan theirs too.

2. Which opening is more likely to start a real conversation?
   - [ ] "You never stop. Give me that phone."
   - [x] "I had my own phone at the table tonight. I would like us all to change something."

   > Starting with your own part lowers the need to defend. An order with a label does the opposite.

3. What comes last in the conversation?
   - [ ] A rule with no end date.
   - [ ] A list of reasons why sleep matters.
   - [x] A trial of one week and a day to review it.

   > A short trial is easier to accept, and the review day shows that the rule can change.

## Takeaway

A night-time rule lasts longer when it covers everyone at home and your child chose part of it.

## Get help

Poor sleep that lasts for weeks, or a child who seems very low or very worried at night, is a reason to talk to your child's doctor.

If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

## Sources

[^example-2020]: Example, A., & Sample, B. (2020). A shared charging place and family phone use at night: an invented trial for the format guide. Journal of Examples, 1(1), 1-10. https://example.org/example-2020
````

## Figures

A figure teaches something the text cannot. Keys are English and are never translated. Values are
text and are translated. No other key is allowed.

Every figure has:

| Key | Rule |
| --- | --- |
| `type` | `loop`, `steps`, `scale`, `compare`, `bars` or `timeline` |
| `title` | Up to 80 characters |
| `alt` | What the figure shows, for a reader who cannot see it. Up to 200 characters |
| `caption` | Optional. Up to 200 characters |
| `source` | A source-card ID. Required for `bars`, and for any figure whose text holds a number that needs a source. The card is also defined under `## Sources` |

By type:

| Type | Use for | Keys |
| --- | --- | --- |
| `loop` | A cycle that feeds itself | `items`: 3 to 6 of `label` (up to 40), optional `note` (up to 80) |
| `steps` | Things done in order | `items`: 3 to 6 of `label` (up to 40), optional `note` (up to 80) |
| `scale` | Where something sits between two ends | `from`, `to` (up to 40 each), `points`: 2 to 5 of `label` (up to 40) and `at` (a whole number from 0 to 100) |
| `compare` | Two columns side by side | `left` and `right`, each with `title` (up to 40) and `items`: 2 to 4 lines of text (up to 80 each) |
| `bars` | A few numbers from one source | `unit` (up to 30), `items`: 2 to 6 of `label` (up to 40) and `value` (a number, 0 or more), and `source` |
| `timeline` | Moments in time | `items`: 3 to 8 of `when` (up to 20) and `label` (up to 60) |

One example of each. They are invented.

```figure
type: loop
title: How an evening slips away
alt: A circle of four steps. A free moment, the phone in the hand, one more video, a later bedtime.
items:
  - label: A free moment
  - label: The phone in the hand
    note: It is within reach.
  - label: One more video
    note: The next one starts by itself.
  - label: A later bedtime
```

```figure
type: steps
title: Three moves for a rule that lasts
alt: Three steps in a row. First own your part, then ask for their idea, then agree on a trial week.
items:
  - label: Own your part
    note: Say what you do with your own phone.
  - label: Ask for their idea
    note: Let your child choose the place.
  - label: Agree on a trial
    note: One week, then talk about it.
```

```figure
type: scale
title: How much say the child has
alt: A line from a rule made by the parent alone to a rule made by the child alone, with three points on it.
from: The parent decides
to: The child decides
points:
  - label: An order
    at: 5
  - label: A rule made together
    at: 50
  - label: No rule
    at: 95
```

```figure
type: compare
title: Two ways to open the conversation
alt: Two columns. On the left, sentences that close the talk. On the right, sentences that open it.
left:
  title: Closes the talk
  items:
    - You never stop.
    - Give me that phone.
right:
  title: Opens the talk
  items:
    - I had my phone at the table too.
    - Where would you put the phones at night?
```

```figure
type: bars
title: Families who still used the shared place after four weeks
alt: Two bars. Families who agreed together, 64 percent. Families who received advice only, 31 percent.
caption: An invented trial of 120 families, for the format guide.
source: example-2020
unit: percent of families
items:
  - label: Agreed together
    value: 64
  - label: Advice only
    value: 31
```

```figure
type: timeline
title: A trial week
alt: A line with four moments. The talk, the first night, the middle of the week, the review.
items:
  - when: Day 1
    label: The conversation, and the place is chosen
  - when: Night 1
    label: Every phone goes to the shelf
  - when: Day 4
    label: One small problem is solved
  - when: Day 7
    label: Keep, adjust or drop
```

## Source cards

A writer cites only cards. A researcher writes a card after opening the source, and the card says
what was opened. One file per source: `evidence/sources/<id>.yml`.

**This card is an example. The study does not exist.**

```yaml
id: example-2020
type: study
citation: "Example, A., & Sample, B. (2020). A shared charging place and family phone use at night: an invented trial for the format guide. Journal of Examples, 1(1), 1-10."
url: https://example.org/example-2020
opened: full
opened_on: 2026-12-14
population: 120 families with a child aged 11 to 14, in one invented country. The families volunteered.
finding: After four weeks, 64% of the families who agreed together on a shared charging place still used it, against 31% of the families who received written advice only.
limits: Invented for the format guide. One month of follow-up, volunteers only, no measure of sleep itself.
extracts:
  - "At four weeks, 64% of families in the agreement group and 31% of families in the advice group kept all phones in the shared place at night."
supports:
  - A rule made together was kept more often after four weeks than written advice (64% against 31%), in 120 volunteer families.
  - Nobody knows what happens after one month, or in families who did not volunteer.
notes: This card is an example. The study does not exist. Never cite it in a real lesson.
```

| Key | Rule |
| --- | --- |
| `id` | The file name: lower-case words and digits joined by hyphens |
| `type` | `study`, `review`, `guideline`, `report` or `book`. A book is opinion: "X argues", never "X shows" |
| `citation` | The full citation, as it should appear in a footnote |
| `url` | One `https://` address: the page that was opened |
| `opened` | `full` if the full text was read, `abstract` if only the abstract was. A card opened as an abstract supports only what the abstract states |
| `opened_on` | The date it was opened, as `YYYY-MM-DD` |
| `population` | Who was studied, how many, where |
| `finding` | The finding in plain words, with its numbers |
| `limits` | What the source cannot show |
| `extracts` | At least one short quote, word for word, of 60 words at most |
| `supports` | The claims a lesson may make from this card, in plain words |
| `notes` | Optional |

`evidence: trial` and `evidence: guideline` need at least one footnote to a card of type `study`,
`review` or `guideline`.

## Translations

A translation lives beside the English files, never inside them.

- **`translations/<locale>/<course>/course.yml`** holds `source_hash` and the text fields only:
  `title`, `subtitle`, `description`, `goals`, and for each module `id`, `title`, `summary`,
  `badge.title`, `badge.description`, and `challenge.title`, `challenge.description` where the
  English module has a challenge. Same modules, same order, same number of goals.
- **`translations/<locale>/<course>/lessons/<lesson-id>.md`** has the front matter `id`, `title`,
  `summary`, `goal`, `source_hash`, `translated` (a date) and the same body.

`source_hash` is the first 16 hex characters of the sha256 of the English file's bytes:

```bash
node scripts/hash.mjs courses/p1/lessons/p1-m1-l1.md
```

When the English file changes, its hash changes and the check asks for the translation to be
brought up to date.

In the body of a translated lesson:

- Reserved headings stay in English, and so do the three plan labels and every figure key.
- There is **no `## Sources`**. Citations come from the English file. The footnote marks stay in
  the text.
- Everything a reader answers keeps its shape: the same number of options and questions, with
  `[x]` in the same place. Keep the options in the English order.
- The figure keeps its type, its number of entries, its numbers and its `source`.
- `## Lesson` keeps its number of `###` headings, table rows and dialogue lines.
- `## Get help` holds the fixed sentence of the translation's language, and stands where the
  English lesson has it: first, or after `## Takeaway`.
- Names in scenes may change. Numbers and facts do not.

The start of the translated example course, and of the translated example lesson:

```yaml
source_hash: d8ffe2c470481b25
title: "Cours d'exemple : les téléphones la nuit"
subtitle: Un cours inventé qui montre le format des fichiers
description: Ce cours existe pour montrer le format des fichiers et pour tester les contrôles. Ses leçons sont des exemples, et l'étude qu'il cite est inventée.
goals:
  - Décider d'un endroit où tous les téléphones de la maison restent la nuit
  - Tenir l'accord pendant une semaine et en reparler ensemble
modules:
  - id: x1-m1
    title: Décider de l'endroit
    summary: Les mots pour une règle que votre enfant aide à écrire, et une semaine pour l'essayer.
    badge:
      title: Premier accord
      description: Vous avez décidé d'un endroit pour les téléphones la nuit.
    challenge:
      title: Sept nuits sur l'étagère
      description: Gardez tous les téléphones à l'endroit décidé pendant sept nuits, et notez chaque nuit sur papier.
```

```markdown
---
id: x1-m1-l1
title: "Exemple : décider où le téléphone passe la nuit"
summary: Une leçon d'exemple pour le guide du format. Elle montre toutes les parties qu'une leçon peut avoir.
goal: Décidez avec votre enfant d'un endroit, hors de la chambre, où le téléphone reste la nuit.
source_hash: 8bdd8884b1824431
translated: 2026-12-14
---

## Your guess

Le téléphone de votre enfant reste dans sa chambre la nuit. Quel premier pas a le plus de chances de durer ?

- [ ] Prendre le téléphone au coucher, sans prévenir.
- [x] Décider ensemble d'un endroit où tous les téléphones de la maison restent la nuit.
- [ ] Expliquer une fois de plus pourquoi le sommeil compte.

> Une règle qui vaut pour tout le monde, et que l'enfant a aidé à écrire, se tient plus facilement. Cette leçon vous donne les mots pour y arriver.
```

## The scripts

| Command | What it does |
| --- | --- |
| `npm run check` | Checks the whole repository. Exits with an error code when a rule of level `error` fires |
| `npm run check -- --course p1` | Reports one course, with the catalogue and the cards it cites |
| `npm run check -- --translations` | Checks translations too. This is on by itself once `catalog.yml` says `translations: required` |
| `npm run check -- --json` | Prints `{ findings: [{ file, line, rule, message, severity }], summary }` |
| `npm run check -- --strict` | Warnings fail too |
| `npm run claims -- --course p1 --write` | Writes the claims register `reviews/p1/_claims.csv`: every sentence with a footnote or a number, its cards, and how each card was opened. It is generated, never written by hand |
| `npm run new-lesson -- p1-m2-l3 skill` | Writes the skeleton of a lesson |
| `npm run hash -- <file>` | Prints the `source_hash` of a file |
| `npm test` | Runs the tests of the checks |

Each line of the check gives the file, the line, the level, the rule and what to do:

```text
courses/p1/lessons/p1-m1-l2.md:31  error    source.number-unsourced  This paragraph holds a number ("40%") and no footnote. Put the mark of its source card, like [^card-id], in the same paragraph; write an everyday number as a word; or cut it.
```

## Every check

`error` fails the check. `warning` is printed and passes: a checker reads it. `note` is a listing
for the source checker and is never a fault. Rule IDs are stable, so a record can quote them.

| Rule | Level | What it checks |
| --- | --- | --- |
| **Structure** | | |
| `catalog.missing` | error | `catalog.yml` exists and is valid YAML |
| `catalog.schema` | error | `catalog.yml` holds `edition`, `locales` (with `en`), `courses`, `removed`, an optional `translations`, and nothing else |
| `catalog.course-missing` | error | Every course in `catalog.yml` has a `courses/<id>/course.yml` |
| `catalog.course-unlisted` | error | Every course folder is listed in `catalog.yml`, unless its course.yml says `draft: true` |
| `catalog.removed` | error | An ID under `removed` is no longer used by any course, module, lesson or challenge |
| `course.yaml` | error | `course.yml` is valid YAML |
| `course.schema` | error | `course.yml` has every key, of the right type, and no other key |
| `course.id` | error | The course `id` matches `^[a-z][0-9]$` and its folder name |
| `course.module-id` | error | Module IDs are `<course>-m<n>`, counted up from 1; a gap is allowed only for an ID under `removed` |
| `course.lesson-id` | error | Lesson IDs are `<module>-l<n>`, counted up from 1, each listed once; a gap is allowed only for an ID under `removed` |
| `course.challenge-id` | error | A challenge ID is `<module>-ch<n>` of its own module |
| `course.unique` | error | Slugs, aliases and badge codes are unique across all courses |
| `course.lesson-missing` | error | Every lesson listed in `course.yml` has a file `lessons/<lesson-id>.md` |
| `course.lesson-unlisted` | error | Every file in `lessons/` is a lesson listed in `course.yml` |
| `course.unexpected-file` | error | A course folder holds `course.yml` and `lessons/` only |
| `course.draft` | error | A course listed in `catalog.yml` is not a draft |
| `course.module-count` | error (warning in a draft) | A course has 4 modules |
| `course.lesson-count` | error (warning in a draft) | A module has 3 or 4 lessons |
| `course.module-end` | error (warning in a draft) | The last lesson of modules 1 to 3 has the format `experiment` |
| `course.end` | error (warning in a draft) | The last lesson of the course has the format `review` |
| `course.format-run` | warning | No module uses the same format three times in a row |
| **Lesson** | | |
| `lesson.frontmatter` | error | The file starts with YAML front matter between two `---` lines |
| `lesson.schema` | error | Front matter has `id`, `title`, `summary`, `format`, `goal`, `minutes`, `evidence`, `reviewed`, valid, and no other key |
| `lesson.id` | error | The front matter `id` is the file name |
| `lesson.goal-verb` | error | The goal starts with a verb you can check: not understand, learn, know, be aware, appreciate or explore, and not "To", "You will" or a noun phrase |
| `lesson.minutes` | error | `minutes` is a whole number from 2 to 6 |
| `lesson.minutes-words` | warning | `minutes` fits the words to read at 200 words a minute (within 15%, or the nearest whole minute) |
| `lesson.heading-unknown` | error | Every `##` heading is one of the seven reserved headings, spelled exactly |
| `lesson.heading-order` | error | Reserved headings come in the fixed order, each once. `## Get help` may stand first instead (help first) |
| `lesson.heading-level` | error | No `#` heading, no `####` or deeper, `###` only inside `## Lesson`, no `---` or `===` line and no `-` or `=` line under text, no heading indented or inside a blockquote or a list, no text before the first heading |
| `lesson.section-required` | error | The sections the format requires are there and not empty |
| `lesson.sources-required` | error | `## Sources` is there when the body has a footnote mark or `evidence` is not `view` |
| `lesson.words` | error | `## Lesson` has 350 to 650 words |
| `lesson.bounds` | error | The limits of the site hold: body 60 000 characters, question 400, option 300, explanation 1000, plan line 400, takeaway 500, source entry 1000, 8 check questions, 40 sources |
| `lesson.html` | error | No raw HTML |
| `lesson.fence` | error | The only fenced block is a `figure`, and it is closed |
| `lesson.image` | error | No image; a picture is a `figure` block |
| `lesson.link` | error | A link goes to an `https://` address, or to a site path that exists (`/courses/<slug>/lessons/<lesson-id>`) |
| `lesson.todo` | error | No `TODO` left from the skeleton |
| `guess.shape` | error | `## Your guess` is one question, a task list of 2 to 4 options, then a blockquote that explains |
| `guess.answer` | error | `## Your guess` has exactly one option marked `[x]` |
| `check.count` | error | `## Check yourself` has 3 questions (5 in a `review` lesson) |
| `check.shape` | error | Each check question is a numbered item with an indented task list of 2 to 4 options and an indented blockquote that explains |
| `check.answer` | error | Each check question has exactly one option marked `[x]` |
| `tryit.plan` | error | `## Try it` has exercise text and ends with `**If:**`, `**Then:**`, `**If that fails:**`, in this order, each once and not empty |
| `tryit.words` | error | The exercise in `## Try it` (without the three plan lines) has at most 200 words |
| `takeaway.one-sentence` | warning | `## Takeaway` is one sentence |
| `figure.count` | error | At most one figure, inside `## Lesson` |
| `figure.schema` | error | The figure is valid YAML with the keys, counts and lengths of its type, and no other key |
| `dialogue.form` | error | In a dialogue blockquote, every line starts with `**Name:**` and has text after it |
| **Sourcing** | | |
| `source.footnote-undefined` | error | Every footnote mark has a definition under `## Sources` |
| `source.footnote-unused` | warning | Every definition under `## Sources` is used by a mark or by the figure |
| `source.card-missing` | error | Every footnote ID is a card in `evidence/sources/` |
| `source.sources-form` | error | `## Sources` holds only footnote definitions, each ID once, and no definition stands elsewhere |
| `source.definition-url` | error | A definition carries the `url` of its card |
| `source.definition-citation` | warning | A definition repeats the `citation` of its card |
| `source.number-unsourced` | error | A paragraph of `## Lesson` with a percentage, an "N in M", a count of people or a number of 3 digits or more (not a year or a clock time) carries a footnote mark |
| `source.number-outside-lesson` | warning | A percentage, an "N in M" or a count of people outside `## Lesson` carries a footnote mark too |
| `source.figure-source` | error | A `bars` figure, or any figure whose text holds such a number, has a `source`; the `source` is defined under `## Sources` |
| `source.evidence-type` | error | `evidence: trial` or `guideline` cites at least one card of type `study`, `review` or `guideline` |
| `source.book-as-proof` | warning | A `book` card is not cited in a sentence with "shows", "proves" or "found" |
| `card.schema` | error | A source card is valid YAML with every key, of the right type, and no other key |
| `card.id` | error | A card `id` matches `^[a-z0-9]+(-[a-z0-9]+)*$` and its file name |
| `card.url` | error | A card `url` is an `https://` address |
| `card.extract-words` | error | Each extract of a card has at most 60 words |
| `card.unused` | warning | Every card is cited by a lesson (whole-repo runs only) |
| `card.abstract-cited` | note | Lists each lesson that cites a card opened as an abstract, for the source checker |
| **Wording** | | |
| `wording.banned-claim` | error | None of: "8 seconds" near "attention", "goldfish", "dopamine", "detox", "21 days", "rewire", "hijack", "96, 144 or 150 times a day" |
| `wording.label` | error | No label on a person: "addict" or "addicted" outside a quotation, "zombie", "glued", "hooked", "junkie" |
| `wording.vague-source` | error | None of: "studies show", "research shows", "research suggests", "experts agree" |
| `wording.filler` | error | None of: "in this lesson we will", "it is important to remember", "the dangers of screens", "before it is too late" |
| `wording.blue-light` | warning | "Blue light" is flagged for the source checker (once per lesson) |
| `wording.addiction` | warning | "Addiction" or "addictive" outside a quotation is flagged: only as the reader's own question or a source's word (once per lesson) |
| `wording.exclamation` | error | No exclamation mark |
| `wording.emoji` | error | No emoji |
| `wording.dash` | error | No em dash, and no en dash between spaces |
| `wording.hyphen-dash` | warning | No hyphen between spaces and no `--` used as a dash |
| `wording.contrast-tic` | warning | "This is not X. It is Y." appears at most once in a lesson |
| `wording.long-sentence` | warning | No sentence over 30 words |
| `wording.average-sentence` | warning | Sentences of `## Lesson`, `## Try it` and `## Takeaway` average 20 words or fewer |
| **Help** | | |
| `help.number` | error | No digits in `## Get help` and no phone or help-line number anywhere in a lesson |
| `help.wording` | error | `## Get help` holds the fixed sentence of its language from `docs/help-wording.md` |
| `help.footnote` | error | A `## Get help` that comes first (help first) carries no footnote mark |
| `help.first-shape` | error | A `## Get help` that comes first holds paragraphs, plain lists and inline text only: no heading, blockquote, task list, table, code, image, rule, hard break, nested list or indented line |
| **Translations** | | |
| `translation.missing` | error | Every English `course.yml` and lesson has a file in each locale of `catalog.yml` |
| `translation.orphan` | error | Every translation file has an English file, in a locale of `catalog.yml` |
| `translation.schema` | error | A translated lesson has front matter `id`, `title`, `summary`, `goal`, `source_hash`, `translated`, and no other key |
| `translation.course` | error | A translated `course.yml` holds the text fields and `source_hash` only, with the same modules, goals, badges and challenges |
| `translation.hash` | error | `source_hash` is the hash of the English file as it is now |
| `translation.headings` | error | The same reserved headings as the English lesson, `## Sources` apart, and `## Get help` in the same place (first, or after `## Takeaway`) |
| `translation.sources` | error | No `## Sources` section and no footnote definition |
| `translation.guess` | error | The same number of guess options, with `[x]` in the same place |
| `translation.check` | error | The same number of check questions and options, with `[x]` in the same places |
| `translation.figure` | error | The same figure: keys in English, same `type`, counts, numbers, `source`, caption or not, and place |
| `translation.footnotes` | error | The same footnote marks |
| `translation.plan` | error | The plan keys stay in English: `**If:**`, `**Then:**`, `**If that fails:**` |
| `translation.shape` | error | The same number of `###` headings, table rows and dialogue lines in `## Lesson` |
| `translation.length` | warning | The translation has between 60% and 170% of the English word count |

The wording rules read English lessons, their front matter, their figure and `course.yml`. They
do not read `## Sources`, where a citation keeps its own words. A translation is checked for
structure, emojis, raw HTML, the help sentence and typed numbers; its wording is the language
checker's work.

Changing a rule: edit `scripts/lib/rules.mjs` and the check, add a test, and paste the output of
`node scripts/check.mjs --rules` here. The tests fail when this table is out of date.
