# h1: final verification (after revision r3)

Checked: the r3 diff (English lessons), `_revision-r3.md`, "The ten changes" of `_score-r1-b.md`, every lesson in full, the cards `harkin-2016` and `mcgovern-2021`, the h2 links into h1, `docs/standard.md` (Safety, Evidence) and `docs/help-wording.md`.

`node scripts/check.mjs --course h1`: 0 errors, 0 warnings, 5 notes (abstract-only cards, as before).

| Lesson | Status | Hash | `## Lesson` words | Reading words (minutes) |
| --- | --- | --- | --- | --- |
| h1-m1-l1 | ready | fcf0b044548fa2e3 | 442 | 1052 (5.3) |
| h1-m1-l2 | ready | b956b1d8b3b53068 | 582 | 1191 (6.0) |
| h1-m1-l3 | ready | 342d4d70448e2785 | 578 | 1183 (5.9) |
| h1-m2-l1 | ready | 6cd7fbfc7145342a | 463 | 993 (5.0) |
| h1-m2-l2 | ready | 24dbd85f16eb2f6d | 528 | 1084 (5.4) |
| h1-m2-l3 | ready | 99842a277d9ddc53 | 511 | 1092 (5.5) |
| h1-m3-l1 | ready | 7250e23f7a87bdd8 | 533 | 1198 (6.0) |
| h1-m3-l2 | ready | e31260261a97f399 | 557 | 1181 (5.9) |
| h1-m3-l3 | ready | cd54bb1150d64c90 | 547 | 1191 (6.0) |
| h1-m4-l1 | fix | 74d3c9db4c96f959 | 578 | 1139 (5.7) |
| h1-m4-l2 | ready | 0e53145fd667d9e0 | 416 | 1019 (5.1) |
| h1-m4-l3 | fix | 3e482087d7453d90 | 447 | 1200 (6.0) |

Hashes are of the files as they stand now. The two `fix` lessons get new hashes once fixed; translators take the hash after the fix.

## Fixes

### h1-m4-l1, line 32 (sources)

Sentences: "Programmes given one to one to the relative often improved the relative's own psychological wellbeing, in five of seven trials. Group courses in coping skills mostly did no better than the comparison."

What is wrong: the card `mcgovern-2021` says "Individually delivered **behavioural** programmes often improved the relative's psychological outcomes (five of seven trials). Coping-skills programmes were mostly no better than their comparators." The lesson drops "behavioural", which widens the claim to any one-to-one support, and adds "Group", which the card does not record. Together they suggest that the format (one to one against group) made the difference, which the card does not say.

Replacement (same word count, the lesson stays at 578 words and 5.7 minutes):

> Behavioural programmes given one to one to the relative often improved the relative's own psychological wellbeing, in five of seven trials. Courses in coping skills mostly did no better than the comparison.

### h1-m4-l3, lines 50 and 52 (figure)

Lines: `title: Lina's two pages, four weeks apart` and `caption: Two numbers from one home cannot show what caused a change. They show where Lina's own moves are.`

What is wrong: the figure does not show two pages. Its columns are "His side: what did not move" and "Her side: what moved", so the title names something the reader cannot find in it. The caption's second sentence makes "they" (the two numbers) show where Lina's moves are, which ties the change in her numbers to her moves, right after the first sentence says that the numbers cannot show a cause. Line 69 of the lesson says the true point: "Most of what changed is on her side of the page."

Replacement (figures are not counted in reading words):

```
title: Four weeks on, his side and her side
caption: Two numbers from one home cannot show what caused a change. Most of what moved is on Lina's side.
```

## Checked and found sound

- **h1-m1-l3, Harkin (line 78).** "About half that size after the authors corrected for missing studies" matches the card (d+ 0.40, trim-and-fill 0.19; limits: "about half the headline figure"). "Small when the record stayed private" matches d+ 0.19. The footnote stays in the same paragraph as every number. The card supports "small to medium" for the average effect.
- **Safety.** No `## Get help` block, fixed help sentence or fear line at the top of `## Try it` was changed. The help block still opens h1-m1-l2, ahead of `## Your guess`. The check script confirms the fixed wording. The cut section of h1-m1-l1 ("How long this course takes") held no safety sentence, and `course.yml` still gives the length. No changed passage has the reader read, track or check another adult's device. The new distractor in h1-m3-l1 question 3 ("I tell my partner calmly what I read") is answered by the existing explanation ("not yours to use or to pass on").
- **New distractors and explanations** (h1-m2-l2 q1, h1-m2-l3 q2, h1-m3-l1 q3) each have exactly one right answer, and each explanation still covers the new option.
- **Consistency.** The "no threshold" sentence, 'No number on the worry line means "too much".', is the same in h1-m1-l1 (line 84) and h1-m4-l3 (line 44 and question 5). Each item of the new figure comes from what the lessons taught: worry 7 to 6 and good days 1 to 3 (m1-l1, m4-l3), the sofa (m1-l3), "his to decide" (m3-l1), Nour (m4-l1), three hours by the river (m4-l2). Hand-overs hold: m4-l3 to h2 matches h2's subtitle, and m3-l2 to h2-m4-l1 (CRAFT) is accurate. The h2 links still say what they claim: h1-m1-l1 says why a day beats "always", h1-m1-l2 sorts help today from a slow worry and lists the signs of control, and h1-m4-l1 is "Tell one person what this costs you".
- **Lengths.** Every lesson is at 6.0 minutes or under (h1-m4-l3 is exactly 1,200 reading words), and every `## Lesson` falls between 416 and 582 words.
