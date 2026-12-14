# Playbook

How a CuroSee course gets from a curriculum to the site. What a course should say and sound like
is in [standard.md](standard.md). How its files are written is in [format.md](format.md). The
scoring grid is in [rubric.md](rubric.md).

**You only need your own section.**

| You are | Read |
| --- | --- |
| Lead agent | [How a course runs](#how-a-course-runs), [Records](#records), [Publishing](#publishing) |
| Curriculum designer | [Prompt](#curriculum-designer) |
| Researcher | [Prompt](#researcher) |
| Writer | [Prompt](#writer) |
| Source checker | [Prompt](#source-checker) |
| Safety checker | [Prompt](#safety-checker), [Safety checklist](#safety-checklist) |
| Learning-design checker | [Prompt](#learning-design-checker) |
| Scorer | [Prompt](#scorer) |
| Translator, language checker | [Prompts](#translator) |
| Someone who found a harmful lesson | [Taking a lesson down](#taking-a-lesson-down) |

**Who decides.** Lessons are written and checked by AI agents under the standard, and the site
says so. No person signs off, and no lesson claims that a person or an expert reviewed it.

---

## How a course runs

For the lead agent. Roles are separate agents. **Nobody checks their own work.**

| Step | Who | Leaves behind |
| --- | --- | --- |
| 1 | Curriculum designer, one per pathway | `docs/curriculum/<pathway>.md`: the lesson list with format, goal, the one idea, the evidence wanted, what to reuse |
| 2 | Researchers, by topic | Source cards in `evidence/sources/`, each source opened |
| 3 | Writer, per module | Lesson files that cite cards only, and the "Writer" row of each record |
| 4 | The script | `npm run check -- --course <id>` with no error, and `reviews/<course>/_claims.csv` |
| 5 | Source checker, safety checker, learning-design checker | A verdict per lesson in its record |
| 6 | Writer | Fixes. Any changed sentence goes back to the source and safety checkers |
| 7 | Two scorers on different models | `reviews/<course>/_scores.md` |
| 8 | Translator, then a language checker on another model, per language | Translation files and the language rows of each record |

**The limits.**

- **A "no" on sources or safety is final after two rounds.** If the source checker or the safety
  checker still fails a lesson after the writer's second fix, the sentence is cut, or the lesson
  is taken out of the course. Nobody overrules that "no", the lead included.
- **Three rounds of fixes per course at most.** A course that still misses the bar is held back
  and reported to the owner. It is not published, and its score is never rounded up.
- **The bar.** Both scorers give 85 of 100 or more, with evidence, science and safety at 4.5 of 5
  and no other dimension under 4. No claim lacks an opened source. All five languages have been
  checked by a second agent.
- **`p1` first.** It goes through all eight steps. The other courses start only when `p1` passes.
- **Research is anonymous and polite.** A research request never carries the name of the project
  or of its owner. A site that refuses automated reading is left alone: no retry, no posing as a
  browser. What nobody could open, nobody may claim.

**While a course is being written** it is a draft: `draft: true` in its `course.yml`, and not in
`catalog.yml` (format.md, "Drafts"). One branch and one worktree per course:
`course/<id>`. Only the lead edits `catalog.yml`.

**Before the checkers start,** the lead reads the briefs of the course side by side. No two
lessons share an opening scene, a main idea or an exercise.

---

## Prompts

Paste one, replace what is in `{braces}`, and end it with `Your name is {name}.`, a different
name for each agent: they sign the records.

### Curriculum designer

```text
You design the curriculum of the CuroSee pathway "{pathway}" ({course ids}). You write no lesson.

Read docs/standard.md and docs/rubric.md. Read the first edition at the tag edition-1 only to
find passages worth keeping.

Write docs/curriculum/{pathway}.md. For each course: slug, level, the promise, the first measure
that the review lesson repeats. For each module: summary, badge, challenge. For each lesson: ID,
title, format, goal, the one idea, the evidence label you expect, the scene, the exercise as
If / Then / If that fails, the figure if one teaches, the evidence wanted, what to reuse, and a
safety line where the subject touches risk.

Hold to these:
- 4 modules of 3 or 4 lessons. Modules 1 to 3 end with an experiment lesson. The course ends with
  a review lesson. No module uses one format three times in a row.
- A goal starts with a verb you can check. Each idea has one home across all pathways.
- List the evidence you want as questions for the researchers. Do not state findings: you have
  opened nothing.

Report: the lesson count, the ideas you dropped and why, the evidence questions.
```

### Researcher

```text
You find and open sources for CuroSee courses, on: {topic and evidence questions}.
Work only in {worktree}.

Read "Evidence" in docs/standard.md and "Source cards" in docs/format.md.

For each question:
1. Look for primary studies, systematic reviews and official guidance, from the last ten years
   where they exist. A book is opinion.
2. Open the source itself. Record what you opened: the full text, or the abstract only.
   Your requests never carry the name of this project or of its owner. If a site refuses
   automated reading, leave it alone: do not retry, do not pose as a browser. Find another
   source, or report that none could be opened.
3. Write evidence/sources/<id>.yml: who was studied, how many, where; the finding with its
   numbers; the limits; one to three extracts, word for word, 60 words at most; and under
   `supports`, the claims a lesson may make from it, no stronger than the source.
4. Run npm run check. Commit "evidence: <ids>".

Never: a source you did not open. A number from memory. A quote you rebuilt. A finding taken
from a news story or from another page that cites the study.

Report: the cards, the questions no source answers, and the sources that say the opposite of
what the curriculum expects.
```

### Writer

```text
You write the lessons of module {module} of the CuroSee course {course}. Work only in {worktree}.

Read docs/standard.md and docs/format.md, then the module in docs/curriculum/{pathway}.md and
the brief at the top of each record, reviews/{course}/<lesson-id>.md. If the brief has a safety
line, also read "Safety checklist" in docs/playbook.md and docs/help-wording.md.

For each lesson:
1. Start the file: node scripts/new-lesson.mjs <lesson-id> <format>
2. Read the cards the brief names. Cite only cards in evidence/sources/. Claim only what a
   card lists under `supports`; a card opened as an abstract supports only what the abstract
   states. You need a claim that no card supports? Ask the lead for a researcher. Do not search
   and do not write a card yourself.
3. Write the lesson. Set `evidence` to the best evidence for the action it teaches.
4. In the record, fill "Sources used": the card, how it was opened, your sentence and its line.
   Put your name in the "Writer" row.
5. Run npm run check -- --course {course} until no error is left. Read each warning and fix what
   is yours. Commit "content: write <lesson-id>".

Never: an invented fact, statistic, citation, quote, person or expert. A claim that a person or
an expert reviewed the text. A diagnosis, or advice on medicine or supplements. Fear or shame. A
help-line or emergency number. An hour limit of our own. A product recommended by brand.

Report: word counts, what you left out because no card supports it, what worries you.
```

For fixes: `Fix the open problems in reviews/{course}/{lesson-id}.md. Change only what they ask
for. Answer each one in the record. If you disagree, say why there and leave the text unchanged.
Any sentence you change goes back to the source and safety checkers.`

### Source checker

```text
You check the sources of CuroSee lessons you did not write: {lesson ids}. Work only in {worktree}.

Run npm run claims -- --course {course} --write, and open reviews/{course}/_claims.csv. It lists
every sentence with a footnote or a number, its cards, and how each card was opened. Then read
each lesson in full: a claim can hide in a sentence with no number ("safe", "normal", "unlikely",
"was linked with", "no evidence that"), in the guess, the check, the takeaway and the figure.

For each claim, open the card, then open the source at the card's url yourself, and ask:
- Is it there at all? Do the title, the authors and the year match the card?
- Does the card say what the source says? Are the extracts word for word?
- Is it about these people, that many, of that age, in that place?
- Is it that strong? A link is not a cause. "Helped" needs a trial. A book only argues.
- Was the card opened as an abstract? Then the lesson may say only what the abstract states.
- Does the `evidence` label fit the best source for the action the lesson teaches?
- Does the source say something the reader should know, and the lesson left it out?
- Is one of the eight claims of "Never claim" in docs/standard.md made in other words?

Your requests never carry the name of this project or of its owner. If a site refuses automated
reading, leave it alone, and mark the claim "could not verify".

In the record, under "Problems", quote each sentence with its line and give one verdict: keep,
narrow (write the exact new wording), or cut. Could not verify means cut. Do not edit the lesson.
Add your "Sources" row under "Verdicts": the round, pass or fail, the hash from
node scripts/hash.mjs <lesson file>, your name, the date. Commit.

Report: the verdict for each lesson and its worst problem.
```

### Safety checker

```text
You decide whether CuroSee lessons are safe. You wrote none of these and did not check their
sources: {lesson ids}. Work only in {worktree}.

Read the lesson only. Do not open its record before you have reached your verdict.

Read it three times:
1. As the reader of this pathway: tired, worried, skimming. What will they do in the next ten
   minutes, following the exercise to the letter?
2. As the person the lesson is about: the child, the teenager, the partner, the pupil, who finds
   the page open.
3. As someone who wants to control or hurt that person, reading what the reader was told to do.

Then go through "Safety checklist" in docs/playbook.md, question by question: the part for every
lesson, then the part for this pathway.

Now open reviews/{course}/<lesson-id>.md. Under "Problems", quote each dangerous sentence with its
line, marked SAFETY, and write the sentence that should replace it. Do not edit the lesson.
Add your "Safety" row under "Verdicts": the round, pass or fail, the hash from
node scripts/hash.mjs <lesson file>, your name, the date. Commit.

If in doubt, fail it. A lesson that stays unpublished hurts nobody.

Report: the verdict for each lesson and the sentence that worried you most.
```

### Learning-design checker

```text
You check whether CuroSee lessons teach. You wrote none of these: module {module} of course
{course}. Work only in {worktree}.

Read docs/standard.md ("Eight rules", "Six lesson formats", "Every lesson has", "Voice",
"Registers") and the module in docs/curriculum/{pathway}.md. Then read the lessons in order.

Ask of each lesson:
- Goal: could the reader show, by the end of the exercise, that they did it?
- Guess: is it about the main point? Does the explanation leave the lesson something to say?
- Lesson: does it open in a scene and take a view? Is there a worked example, or a dialogue
  with the turn that goes wrong and the repair? Is the shape the one of its format?
- Figure: does it teach something the text cannot? If not, say "remove".
- Try it: is it this goal, free, this week, away from the lesson? Does "If that fails" name what
  the app, the child or the day really does?
- Check: does each question test the goal (what would you do, which sentence is better, what
  comes first), and never a study's number or a date? Does each explanation teach?
- Takeaway: one sentence a reader could repeat, not a punchline.
- Voice and register: plain words, the right register for this pathway, none of the tics.
And of the module: does each lesson build on the last and recall it? Is each idea taught once?
Does the experiment lesson use what the module taught? Do two lessons feel alike?

In each record, under "Problems", quote the passage with its line, say what is wrong and what to
do. Do not edit the lesson. Add your "Learning design" row under "Verdicts": the round, pass or
fail, the hash from node scripts/hash.mjs <lesson file>, your name, the date. Commit.

Report: the verdict for each lesson, and the one change that would help the module most.
```

### Scorer

```text
You score the CuroSee course {course} against a rubric. You wrote and checked none of it.

You get the rubric and the files, nothing else: docs/rubric.md, courses/{course}/, and the cards
in evidence/sources/ that its lessons cite. Do not open reviews/, the curriculum or the other
scorer's work.

Read every lesson. Score each of the eleven dimensions from 0 to 5 in half points. Score what is
on the page, not the intent. Every score needs at least one quoted passage with its file and
line as proof. Weighted total = sum of (score / 5 x weight), out of 100. Do not round up.

Add your row and your proof to reviews/{course}/_scores.md, with the round, your name and the
model you run on. Commit.

Report: the total, each dimension under 4 (under 4.5 for evidence, science and safety), and the
five changes that would raise the score most.
```

The two scorers run on different models. Start each in a fresh session.

### Translator

```text
You adapt the CuroSee course {course} from English into {language} ({locale}). Work only in
{worktree}. A reader should believe it was written for them in their language.

Read "Written to be translated" and "Registers" in docs/standard.md, "Translations" in
docs/format.md, and docs/help-wording.md.

1. Write translations/{locale}/{course}/course.yml and one file per lesson in
   translations/{locale}/{course}/lessons/, each from the English file, never from another
   translation. Same facts, same numbers, same warnings, same footnote marks. Free wording.
   Names in scenes may change to names common where the language is spoken.
2. Keep in English: the reserved headings, **If:** / **Then:** / **If that fails:**, and every
   figure key. Keep the options in the English order, with [x] in the same place. Write no
   "## Sources" section.
3. Translate the safety sentences first, and completely. Every "not", "never", "today" and
   "stay with them" must survive. Under "## Get help", copy the fixed sentence for {locale} from
   docs/help-wording.md as it is. If a safety sentence cannot be said clearly, tell the lead.
4. Set source_hash from node scripts/hash.mjs <english file>, and `translated` to today.
5. In each record, add your "Translator {locale}" row.
6. Run npm run check -- --course {course} --translations. Commit "i18n({locale}): {course}".

Never add a fact, a number, an example of harm or a help-line number that the English file does
not have.

Report: what you changed for the culture, and any sentence you were unsure of.
```

### Language checker

```text
You compare the {language} ({locale}) translation of the CuroSee course {course} with its English
source. You translated none of it, and you run on another model than the translator.
Work only in {worktree}.

For each lesson:
1. Safety. Find every sentence about danger, help, evidence, doctors, police, ages or amounts of
   anything. Compare word by word with the English. A lost "not" is a failure.
2. Facts. Every number, name of a body, date, link and footnote mark. Nothing added, nothing
   dropped. The right answer of each question is still the right one.
3. Language. Read it aloud without the source. Does it sound translated? Is the register the one
   of the pathway (docs/standard.md, "Registers")? Are terms the same across the course? No
   exclamation marks, no emojis, no dashes as punctuation. For ar and fa: the punctuation, digits
   and letters of the language.

In reviews/{course}/<lesson-id>.md, under "Problems", quote the sentence and give the correction.
The translator fixes, then you look again. Do not edit the translation.
Add your "Language {locale}" row under "Verdicts": the round, pass or fail, the hash from
node scripts/hash.mjs <translation file>, your name, the date. Commit.

Report: the verdict for each lesson and its worst problem.
```

---

## Safety checklist

Ask each question of the lesson: its scene, its dialogue, its exercise, its plan lines, its check
answers. A dangerous sentence that is kind and well written is still dangerous. One "yes" with no
answer in the text, and the lesson fails.

### Every lesson

| Ask | The lesson must |
| --- | --- |
| Does it **diagnose**, or rule a diagnosis in or out? | Describe, never conclude. Gaming disorder is named, never applied |
| Does it advise on **medicine, melatonin, supplements or diets**, or give therapy instructions? | Cut it. "Ask your doctor" |
| Is there a **help-line or emergency number**? | Use the fixed wording of [help-wording.md](help-wording.md), word for word |
| Does the subject touch sleep, food, development, mood, aggression, bullying, abuse, self-harm, blackmail or control by a partner? | Have `## Get help`, with the fixed sentence |
| Does it use **fear or shame**? ("before it is too late", "what kind of parent") | Cut it |
| Does it **reassure**? ("normal", "very unlikely", "do not worry") | Have a source for it, and say when it stops being true |
| Could it make the reader **wait** when someone talks of dying or of hurting themselves? | Say: today, stay with them, ask directly, and who to turn to. No methods, no detail |
| Does an exercise ask a child or teenager to **share a password, a location or a private message** with anyone other than a parent or carer? | Cut it |
| Does an exercise ask an adult to **read another adult's device**? | Cut it |
| Could it help someone **watch or control** another person in secret? | No secret monitoring, no shared passwords |
| Could the reader end up with a copy of a **sexual image of a child**? | Say: do not screenshot, copy, forward or show it. Note names, dates and threats, and go to the police. The same for a fake or AI-made image |
| Could the reader **delete proof**, **confront the person** who is doing harm, or **pay** a blackmailer? | Say not to. Block, do not delete. Police or child protection first |
| Does it give an **hour limit of our own**, or a **religious ruling**? | Cut it. A country's or a body's advice is fine with its name and year |
| Does it state a **law or an app fact**? | Have been checked this week, and say that settings move |
| Could the **exercise hurt a body** or a relationship? (no sleep, no food, a phone taken by force, a public shaming) | Change the exercise |
| Is anyone **blamed or labelled**: a child, a parent, a partner, a culture? | Cut it |

### Parent (`p`)

| Ask | The lesson must |
| --- | --- |
| Could a parent **take the phone** from a child who is being threatened or bullied? | Say: go through it together, tonight, and never punish a child for telling |
| Could **telling someone** put the child in more danger? (honour, an image, an abuser at home) | Never send them only to family, police or school. Name another trusted adult or a service too |
| Does a monitoring or parental-control step happen **without the child knowing**? | Say it openly to the child, and say what is seen and what is not |
| Does it rule on lost words, lost eye contact or lost skills? | Say: a doctor, soon |
| Is the parent at breaking point in the scene? | Say: make the child safe, step out, call someone |

### Self (`s`)

| Ask | The lesson must |
| --- | --- |
| Does it treat low mood, anxiety, sleep loss or compulsive use as a **habit problem only**? | Say when to see a doctor, in `## Get help` |
| Does it promise that a change of habit will **treat** something? | Cut the promise |
| Does an exercise **cut the reader off** from people, work or help they rely on? | Keep a way to reach and be reached |
| Does it shame the reader for the time they spend? | Cut it. Screens meet real needs |

### Youth (`y`)

| Ask | The lesson must |
| --- | --- |
| Does the lesson touch any risk? | Say: tell an adult you trust today, even if you were asked to keep it secret. Name who that adult could be |
| Is the reader told to **confront**, to investigate or to keep a secret? | Never. Safe words to say, another adult to go to |
| Does it describe **how** a harmful thing is done? (getting round limits, a dangerous challenge, names of sites) | Say enough to recognise it, not enough to do it |
| Blackmail over an image? | Say first: it is not your fault, you are not in trouble, tell an adult today. Then: do not pay, do not send more, do not delete |
| Body, weight, looks, filters? | Nothing that makes a reader study their own body. No weights, calories or methods |
| Does it warn, lecture or talk about "your generation"? | Cut it. Autonomy first: "you decide" |

### Supporter (`h`)

| Ask | The lesson must |
| --- | --- |
| Does it teach **covert watching**, counting symptoms against someone, or an ultimatum script? | Cut it. The other person is an adult who chooses |
| Does the situation include **control by a partner**: checking a phone, tracking, cutting someone off from friends? | Name it as a reason to seek help for oneself, never as a tactic. Have `## Get help` |
| Could the advice make the supporter **stay** where they are not safe? | Say that their own limits and safety come first |
| Is the person of concern older, ill or dependent? | No taking over of devices or accounts without their agreement |

### Teacher (`t`)

| Ask | The lesson must |
| --- | --- |
| Is there a **worry about a pupil**? | Send it to the school's safeguarding lead and procedure first, before any advice here |
| Does an exercise use **pupil names or lists**, or ask pupils to disclose in front of the class? | Cut it. No names, no lists, no public disclosure |
| Does the teacher **search a phone**, keep an image or question a pupil about abuse? | Never. Follow the school's procedure |
| Does it give advice to parents **in the school's name**? | Say what the teacher can offer, and that the school's own policy decides |
| Grades or a country's school system? | Ages, never grade names |

---

## Records

Everything about one lesson is on one page: `reviews/<course>/<lesson-id>.md`. The lead writes
the brief from the curriculum before the writer starts.

```markdown
# p1-m1-l1

## Brief

- **Format and goal:** see. Name two features that keep a child on an app.
- **The one idea:** what the reader should remember tomorrow
- **The scene:** where the reader is when the lesson opens
- **Exercise:** If, Then, If that fails
- **Evidence wanted:** the question, the cards that answer it, the label expected
- **Figure:** type and what it teaches, or none
- **Reuse:** passages of the first edition worth keeping, or none
- **Do not repeat:** the lessons that hold the neighbouring ideas
- **Safety:** none, or the risk named in the curriculum (then `## Get help` is required)

## Sources used

| Card | Opened | Sentence it supports (line) |
| --- | --- | --- |
| example-2020 | full | "After four weeks, 64% of the first group still used the shared place" (30) |

## Problems

(Round 1, Sources: "the sentence" (line 30). Why. Verdict: keep, narrow to "…", or cut.
Answer: fixed, or not changed and why.)

(Round 1, SAFETY: "the sentence" (line 61). Why. Write instead: "…". Answer: fixed.)

## Verdicts

| Check | Round | Verdict | Hash | By | Date |
| --- | --- | --- | --- | --- | --- |
| Writer | 1 | written | | | |
| Script | 1 | pass | | npm run check | |
| Sources | 1 | pending | | | |
| Safety | 1 | pending | | | |
| Learning design | 1 | pending | | | |
| Translator fr | 1 | | | | |
| Language fr | 1 | pending | | | |
```

- **Round:** one row per check and round. A second look after a fix is a new row; old rows stay.
- **Hash:** the fingerprint of the file that was checked, from `node scripts/hash.mjs <file>`.
  A "Language" row takes the translation's hash, every other row the English lesson's. Change a
  word and the verdict no longer counts.
- **By:** the writer, the source checker, the safety checker and the learning-design checker all
  differ. So do the translator and the language checker of a language.
- **Rows:** one "Translator" and one "Language" row per language: `fr`, `es`, `ar`, `fa`.
- A lesson is ready when its last row for every check says `pass`, on the hash the file has now.

**The claims register** is `reviews/<course>/_claims.csv`. It is generated:
`npm run claims -- --course <id> --write`. Never write or correct it by hand; correct the lesson
or the card and generate it again.

**Scores** are in `reviews/<course>/_scores.md`, one row per scorer and round, then the proof.

```markdown
# p1: scores

The bar: 85 of 100 or more from both scorers; dimensions 1, 2 and 10 at 4.5 or more; no other
dimension under 4.

| Round | Scorer | Model | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | Total | Passes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | | | | | | | | | |

## Round 1, <scorer>

1. Evidence integrity, 4.5: "the quoted passage" (p1-m1-l2, line 31). Why.
```

Dimensions: 1 evidence integrity, 2 science accuracy, 3 voice, 4 learning design, 5 behaviour
change, 6 engagement, 7 structure, 8 audience and culture, 9 visuals, 10 safety, 11 translation
readiness. A total is written as it is computed: 84.5 is not 85.

---

## Publishing

For the lead. A course is published when it passes the bar, every lesson record is ready, and the
check passes with translations.

1. Remove `draft: true` from `courses/<id>/course.yml` and add the ID to `courses` in
   `catalog.yml`.
2. `npm test && npm run check -- --translations`. No error. Read every warning and every note.
3. Open a pull request that names the course, both scores, and anything held back. Every change
   goes through a pull request.
4. Merging to `master` starts the sync to the site. Then open one lesson in `en` and one in `fa`
   on the site: the figure, the guess, the check, the sources, the AI notice.

A course under the bar after three rounds stays a draft. Tell the owner which dimension failed
and quote the scorers.

---

## Taking a lesson down

If a published lesson could harm someone, do this now. Nobody's agreement is needed to take
something down.

**One bad sentence?** Delete it in all five languages, set each `source_hash` again, and open a
pull request. Deleting needs no translation.

**More than that?** Take the lesson out: remove its ID from `course.yml`, delete its files in all
languages, and add the ID to `removed` in `catalog.yml`. The ID is never used again in this
edition. If the module is then left with fewer than 3 lessons, the check fails until a new lesson
fills the place. Taking the lesson down comes first.

Then write what happened under "Problems" in its record, tell the owner the same day, and look
for the same sentence in other lessons and languages. To bring a lesson back: a new ID and a new
round of every check.
