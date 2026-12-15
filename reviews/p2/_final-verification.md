# p2: final verification after revision round 3

Scope: the r3 diff (six English lessons changed: m1-l1, m1-l2, m1-l3, m2-l1, m2-l2, m4-l1), `_revision-r3.md`,
the ten changes in `_score-r1-b.md`, and each lesson read in full. Safety passages of the
unchanged lessons (m3-l1 teenager's-phone exception, m4-l2 night rule and morning count) and the
review measure (m4-l3) were checked too.

`node scripts/check.mjs --course p2`: 0 errors, 0 warnings, 13 notes (all `card.abstract-cited`).
Words counted as the checker counts them (code-fenced figure blocks left out).

| Lesson | Status | `## Lesson` words | Reading words | Hash |
| --- | --- | --- | --- | --- |
| p2-m1-l1 | ready | 525 | 1,190 | beec85cc1ba9e317 |
| p2-m1-l2 | ready | 563 | 1,194 | 92e159606d56154d |
| p2-m1-l3 | fix | 543 | 1,196 | 9c8901008af7c32b |
| p2-m2-l1 | ready | 596 | 1,196 | 1fc8ab195edab497 |
| p2-m2-l2 | ready | 495 | 1,132 | 8ba16cd1bf572d48 |
| p2-m2-l3 | ready | 541 | 1,170 | 86c224a29f14801a |
| p2-m3-l1 | ready | 487 | 1,188 | 978b77537c6917ea |
| p2-m3-l2 | ready | 552 | 1,168 | f7e09e15b8e50e37 |
| p2-m3-l3 | ready | 535 | 1,154 | 6c89a54fff92d033 |
| p2-m4-l1 | ready | 557 | 1,194 | 630df4d39ab7d560 |
| p2-m4-l2 | ready | 493 | 1,194 | 2fddbc01797d72b2 |
| p2-m4-l3 | ready | 415 | 1,189 | 40a7fbfff94f73e7 |

## Fix

**p2-m1-l3, line 65**

> You met these three choices in the first course. Here they close every seven-day task.

What is wrong: a hand-over that is false for part of the readers. The module is free, and a parent
can start the pathway here; every other mention of p1 in this course is conditional ("If you took
the first course", m1-l1 line 24; "If you drew the map", m4-l1 line 76). The fact itself is true:
p1 closes its tasks with keep, adjust or drop (p1-m1-l1 line 92, p1-m1-l4 line 55, p1-m3-l3 line 60,
p1-m4-l2 line 74).

Replace with (one word shorter, reading words 1,195, `## Lesson` 542):

> The first course used these three choices. Here they close every seven-day task.

The hash of p2-m1-l3 changes with this edit; take the new one from `node scripts/hash.mjs`.

## Checked and ready

- **m4-l1, RCPCH.** "It has since archived that guide" matches `rcpch-2019-screen-time` (limits: archived
  by 2026, superseded by resources outside the College); `rcpch-2026-screen-time-resources` notes say a
  lesson "may add that the College archived it by 2026". No replacement is named. Both RCPCH
  statements are past tense; AAP (2026) and CPS (2023, "at least 1 hour", under 5) stay present.
- **m1-l2, Geurts.** The new sentence matches the card's `finding` (involvement "made no difference
  to the effect of the rules", outcome onset of problematic social media use) and `limits` (one
  parent item; rule-keeping not measured). 315 keeps its footnote in the paragraph. Check question 1
  (line 85) agrees.
- **m2-l1, fallback at about 15.** The age is the lesson's own line ("From about 15, your teenager
  chooses most of the six ... These age lines are ours", line 77, in a `view` lesson); no source needed.
- **Reason "because dinner is at 18.30".** Same in the m1-l1 guess (17), dialogue (31, 33), figure alt
  and note (43, 50), protest table (67) and m1-l2 page (48); it names the meal, which line 53 lists as
  checkable. Later lessons agree (m3-l2 "At 18.30 I want us all at the table"; m3-l3 "by 18.30").
- **Hand-overs.** m1-l2 line 70 ("it shows the marks") and m4-l1 line 82 ("the next lesson tests
  first") are true of m1-l3 and m4-l2. p1 links in the changed lessons (p1-m4-l3 one line "when,
  where, who, which screen"; p1-m3-l3 routine without the phone; p1-m1-l1 autoplay; p1-m4-l1 night
  column and background television) say what those lessons say.
- **Review.** m4-l3 lines 63-68 repeat m1-l1 lines 80-85 word for word.
- **Safety.** No `## Get help` section changed; fixed sentences are verbatim in all six changed
  lessons. Intact: m3-l1 "never on a teenager's own phone" (line 85); m4-l2 night exception and "still
  counts, and nobody writes a line about it" (lines 32, 56, 72, 77); m1-l3 fear at home (lines 81, 126);
  m1-l1 allowed move for the hard moment (line 95); m2-l1 thank-them rule (line 127). The r3 cuts
  ("A plain sheet works as well", "and keep to it", m2-l1 question 2 explanation, two hand-over
  lines) removed no safety sentence.
- **Footnotes.** Every footnote in the changed lessons has its sentence, and no changed sentence adds
  a number.
