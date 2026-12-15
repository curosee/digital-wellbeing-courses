# p3: final verification before translation

Independent reader. Scope: the last round (`219cc6e`, "corrections from the passing score"; the
diff given is byte-identical to that commit) read against the fifth round (`f8feef7`, `d6f5175`,
`b9447e2`). Every changed lesson was read whole; `p3-m2-l2` and `p3-m3-l1` (unchanged in both
rounds) were checked for the protected parts and the mechanics only.

`node scripts/check.mjs --course p3`: **0 errors, 0 warnings**, 5 notes (all
`card.abstract-cited`, unchanged). Words are counted with the check's own functions
(`countWords` over the five reading sections; `## Lesson` alone).

| Lesson | Verdict | Hash | Reading words | `## Lesson` words |
| --- | --- | --- | --- | --- |
| p3-m1-l1 | ready | 692f4c524e425642 | 1,088 | 512 |
| p3-m1-l2 | ready | ca2c8e99465b4174 | 1,149 | 526 |
| p3-m1-l3 | ready | ebe98c2a210907e6 | 1,120 | 539 |
| p3-m2-l1 | ready | 4ec2f2ba740b07ad | 1,174 | 598 |
| p3-m2-l2 | ready | f5641980f7f55e69 | 1,188 | 599 |
| p3-m2-l3 | fix | 23fdc866dd564d04 | 1,200 | 591 |
| p3-m2-l4 | ready | 77d78ab56b654c13 | 1,130 | 516 |
| p3-m3-l1 | ready | 58695f7b66bd71de | 1,140 | 513 |
| p3-m3-l2 | ready | 62eb768694a8c58f | 1,185 | 539 |
| p3-m3-l3 | ready | f1fcefc863f4e1df | 1,125 | 522 |
| p3-m4-l1 | ready | da8864d05d19d624 | 1,200 | 579 |
| p3-m4-l2 | ready | 96f14416ed0380f5 | 1,166 | 535 |
| p3-m4-l3 | fix | 84a92b909ecb10b6 | 1,122 | 423 |

Every lesson is at or under 1,200 reading words and within 350 to 600 `## Lesson` words. The
exercise of `p3-m1-l1` is at exactly 200 words; `p3-m1-l2` is at 156.

## 1. Protected parts

- No `## Get help` section changed in either round: each section is identical to its state
  before `f8feef7`. This includes the help block that opens `p3-m2-l2`, which is still first.
- The two fixed sentences were extracted from the `en` row of `docs/help-wording.md` and
  compared as exact lines: present once, byte for byte, in all 13 `## Get help` sections.
- The four Try-it exceptions (`p3-m1-l1` line 94, `p3-m1-l3` line 77, `p3-m2-l3` line 85,
  `p3-m2-l4` line 77) each say: thank your child, take no phone, ban no app, listen to all of it;
  if there may be a sexual picture, do not ask to see it; then read "Get help" below, today.
- The `## Get help` sections of `p3-m1-l1` (line 137) and `p3-m1-l3` (line 118) still have "even a
  fake one" and "Report the account".

## 2. The corrections of fact in the last round

- **`p3-m2-l3` figure.** "One study" is `huang-2024`: one two-wave cohort, 3,843 adolescents in
  China in 2022, cross-lagged. The direction is right: distress predicted later dependence, and
  not the reverse. The wording is wrong, though (fix 1 below). The card measures a
  questionnaire scale of "AI dependence", and the fifth round changed the body from "Heavy use"
  to "A high score for leaning on AI tools" for that reason. Both new items say "heavier use",
  and the third names only worry, where the card has anxiety and depression.
- **`p3-m4-l1`, Bradshaw limit.** "Most of those studies asked once, so the link may run both
  ways" matches the card: 182 of 238 studies were cross-sectional, and the authors expect the link
  to run both ways. The paragraph split and "Three nearby findings point in different directions"
  are accurate.
- **`p3-m2-l1`, Thorn footnote.** It is on the right sentence. The card gives "worried about police
  getting involved 15%" and "felt to blame or partly to blame 15%". The figure caption ("Of ten,
  not shown … three at 8% or less") also agrees with the card (8, 5, 5).
- **`p3-m1-l2`, rehearsal.** The parent rehearses alone, aloud, once. Nothing is done with or in
  front of a child, and the sentence about hitting or fear still follows it. The exercise is 156
  words (limit 200).
- `p3-m4-l1` question 3 still says "you say what and why" after dropping "as the promise says". The
  guess explanation, "costs little if it fails", is sound.

## 3. The fifth round as a whole

- **"One week … cannot show a cause."** It is said in full once, in `p3-m1-l3` line 63, and all
  three recall links resolve there. `p3-m3-l3` line 71 ("one week shows no cause") and `p3-m4-l2`
  line 65 make sense where they stand. `p3-m4-l3` question 5 ("Neither a rise nor a fall shows a
  cause") stands on its own. `p3-m4-l3` line 46 does not make sense where it stands (fix 2 below).
- **`p3-m1-l1` after "Before you start" was cut.** Try it still gives everything needed before the
  exercise: paper and the date, the two questions, keeping the paper, and a side-by-side moment.
  The length of the course is in its description. "Six weeks" in `p3-m4-l3` still fits the course.
- **Other cuts.** The cuts left no other dangling reference. "Here too we found no study"
  (`p3-m3-l3`) is read through its heading. In "As for the daily question" (`p3-m2-l4`), the
  daily question is the card drawn each day. "The meals" in `p3-m3-l3` question 2 refers to
  `p3-m3-l1`. All three are understandable and are not counted as faults.

## 4. Footnoted changed sentences

These say only what their cards support:

- `huang-2024` (body sentence)
- `sharma-2023`, and `common-sense-2025-ai-companions-risk` for sycophancy in three apps in 2025
- `apa-2025-chatbots-wellness-apps` ("talk openly")
- `nhs-2026-supporting-autistic-child` and `nhs-2025-adhd-children` (the split footnotes in the
  `p3-m3-l2` guess)
- `geurts-2025` ("Overall, rules did not predict …")
- `bradshaw-2025`
- `thorn-2021-responding-online-threats`

The one exception is a sentence the last two rounds did not change, `p3-m2-l3` question 1 (fix 1c).

## 5. Consistency

These all agree with the lessons, their figures, check questions, takeaways and the cast, after
the round-1 renaming:

- Rosa and Mila (14); Ali, Noah (15) and Amina (12)
- David, Luca (9), Laila (16) and the grandmother
- 22.30 and 23.50; the 21.00 lock set at 12
- the night counts of `p3-m3-l3`: three of four against none of four, and two of three against
  two of three
- David's nine marks, three of them on Wednesday
- Rosa's numbers: once and four, then three and six

## Fixes

### Fix 1: `courses/p3/lessons/p3-m2-l3.md`

**a. Lines 53 and 54 (figure, right column).**

Now:

```
    - Worry or low mood predicted heavier use of AI tools later
    - In this one study, heavier use did not predict more worry later
```

The problem: `huang-2024` measured "AI dependence", a questionnaire scale, not how much the AI
tools were used. The card's notes say to write "leaning heavily on". The fifth round corrected
this in the body (line 36, "A high score for leaning on AI tools"), and these items bring the
error back. The second item also names only worry, but the card says dependence predicted neither
later anxiety nor later depression.

Replace with (66 and 78 characters, limit 80):

```
    - Worry or low mood predicted leaning more heavily on AI tools later
    - In this one study, leaning on AI tools did not predict later worry or low mood
```

Word count: no effect, because the figure is not counted.

**b. Line 41 (figure `alt`).**

Now: "Right, the one study we found that followed teenagers, and no experiment that we found."

The problem: the body (line 36), the guess and question 1 say "We found few studies that followed
under-18s". The alt says we found only one.

Replace with: "Right, one study that followed teenagers, and no experiment that we found." (175 characters
in all, limit 200.)

Word count: no effect.

**c. Line 100 (question 1 explanation).**

Now: "Both other replies claim more than anyone has measured."

The problem: this is a "nobody has" claim about all research. The standard allows only what we
found.

Replace with: "Both others claim more than any study we found."

Word count: 9 words for 9, no effect. The lesson stays at 1,200 reading words (checked on a copy
with the fixes applied).

### Fix 2: `courses/p3/lessons/p3-m4-l3.md`

**Line 46.**

Now: "Rosa counts three times, and she writes six. [They show no cause](/courses/keep-going-with-screens/lessons/p3-m1-l3)."

The problem: the fifth round cut "Two numbers from one family", and "They" lost its subject. The
sentence before it is about Rosa counting. The reader is not told that both numbers rose from the
first pair (once, four), and a translator has to guess what the pronoun refers to and its gender.

Replace with: "Rosa counts three times, and she writes six. Both numbers rose, and [that shows no cause](/courses/keep-going-with-screens/lessons/p3-m1-l3)."

Word count: +4. Reading words go from 1,122 to 1,126, and `## Lesson` from 423 to 427, which is
within the limits.

After the fixes, rerun `node scripts/check.mjs --course p3` and `node scripts/hash.mjs` for the two
files. Their hashes above will change.
