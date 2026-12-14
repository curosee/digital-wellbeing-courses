# s1: final verification, after revision round 3

Done on 14 December 2026, on the English lessons as they stand after `_revision-r3.md` (diff of 6
changed lessons: m2-l2, m2-l3, m3-l1, m3-l2, m3-l3, m4-l2). Every changed passage was compared
with its card in `evidence/sources/`, with `docs/standard.md` (Safety, Evidence) and with
`docs/help-wording.md`.

`node scripts/check.mjs --course s1`: 0 errors, 0 warnings, 5 notes (abstract-only cards, as
before).

| Lesson | Verdict | Hash | Reading (min) | `## Lesson` words |
| --- | --- | --- | --- | --- |
| s1-m1-l1 | ready | e262ea21985bb646 | 5.79 | 500 |
| s1-m1-l2 | ready | 83255f38aa9a85dd | 5.47 | 494 |
| s1-m1-l3 | ready | 29fe81db6a2b90ed | 5.47 | 530 |
| s1-m2-l1 | ready | 19f0691e5f748e52 | 5.34 | 496 |
| s1-m2-l2 | ready | b4a4dfe536bc6247 | 5.74 | 563 |
| s1-m2-l3 | ready | 94f5bca3c95ab0bd | 5.54 | 536 |
| s1-m3-l1 | ready | c4398fc465897926 | 5.74 | 483 |
| s1-m3-l2 | ready | 3f3bae00e817b64d | 5.81 | 537 |
| s1-m3-l3 | ready | ffafc26e027ba039 | 5.93 | 541 |
| s1-m4-l1 | ready | 1564a7c351fdd6d0 | 5.50 | 536 |
| s1-m4-l2 | fix | 433698e568c6f01d | 6.00 (1,199 words) | 582 |
| s1-m4-l3 | ready | fbec9eef1eb4bf28 | 6.00 (1,199 words) | 503 |

Reading time is the readable words (Your guess, Lesson, Try it, Check yourself, Takeaway) at 200 a
minute, as `check.mjs` counts them.

## Fix

### s1-m4-l2, line 20 (`## Your guess`, explanation)

Sentence: "In the one large trial of phone time that we found, plans made no measurable difference to
total phone time over three weeks."

What is wrong: the revision added a figure from the trial ("three weeks") to a paragraph with no
footnote. The standard (Evidence): "Every number, percentage or count in a lesson has a footnote in
the same paragraph." The claim itself is true to `brockmeier-2025` (no significant effect on total
smartphone usage time, follow-up of three weeks), so only the footnote is missing. Footnotes in a
guess explanation are used elsewhere (for example `p1-m3-l1`, line 20).

Replacement (the whole line):

> In many tests, such plans helped a little with other goals. In the one large trial of phone time that we found, plans made no measurable difference to total phone time over three weeks.[^brockmeier-2025]

Tested on a copy: still 0 errors and 0 warnings, readable words unchanged (1,199, 6.0 minutes).
New hash after the fix: a21d84f584dacedb.

## What was checked and holds

- **s1-m3-l3.** "The waiting time alone helped too, but it added nothing on top of the choice" and
  "A reminder message alone did not help" match the card (`gruning-2023`: the delay "also reduced
  viewing but added nothing on top of the option"; "the message alone had no effect"). "The question
  is the part the experiment backs" and "The length of one minute is our own choice" are now true;
  the guess explanation ("The clear choice to stop did more than the waiting time") agrees. The
  rule for which app to choose (line 61) still stands before step 1 (line 65). One card, cited on
  both paragraphs with numbers.
- **s1-m2-l2.** "Neither ICD-11 nor DSM-5 lists" (lines 4, 20, 100) is the card's own wording
  (`elhai-2020`); DSM-5 is named as the 2013 manual (line 30), and "We did not read the 2022 revision
  of DSM-5" (line 34) is true to the card's limits and sits beside the footnote. "This is our rule,
  not a medical threshold" adds no condition of frequency or time.
- **s1-m2-l3, s1-m3-l1, s1-m3-l2.** "In their app, extra time usually came only after a wait" is
  the card's supported sentence (`allcott-2022`). "We found no study of checking that tested it" is
  now a statement about our search. The m3-l2 summary now says "Three moves", as its heading does.
- **s1-m4-l2.** The new daily word (met, partly or not met) appears in step 5 and in Adam's page
  (four "met" and two "partly" for six days done: five ticks and one half tick). The keep, adjust or
  drop rules follow the shape of m2-l3 and m3-l3 (lesson-specific criteria, linked to their home in
  m1-l3), and Adam's choice (keep, with one adjustment) follows them. m4-l3 asks only whether the swap
  was kept. The cuts removed no safety sentence: the reachability step (line 77) and the `## Get help`
  block are intact, and no footnote was left without a sentence (`singh-2024` still cited at line 65).
- **Hand-overs.** m4-l1 "On Sunday I will tell you" leads to m4-l2 "On Sunday he tells Maya, as he
  said he would"; m4-l1 "The next lesson writes your plan as one line, and tests it for seven days"
  is true.
- **First measure.** The three lines and the pickups line are word for word the same in m1-l1
  (lines 76 to 78, 85) and m4-l3 (lines 43 to 45, 88).
- **Help wording.** All 12 lessons carry the danger sentence and the sentence for an adult about
  themselves exactly as in `docs/help-wording.md`.
- **Lengths.** All 12 lessons read in 6.0 minutes or less; every `## Lesson` is 483 to 582 words.
