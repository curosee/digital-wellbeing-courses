# y2: final verification before translation

Branch `edition-2`, at commit `159ed6f` (the working tree of `courses/y2` equals it). The round
checked is `_revision-r3.md`, "After scorer B, round 2". Its diff (`y2-r4.diff`) matches
`git diff 159ed6f~1 159ed6f -- courses/y2` line for line. It changes four lessons, and only inside
`## Lesson`: y2-m1-l3 (line 30), y2-m2-l1 (line 32), y2-m2-l3 (line 28) and y2-m4-l1 (lines 82 to 86).
The other eight lessons did not change in this round. They are `ready` on the protected checks
below, and their text was not read again.

## Lessons

Reading words are the words of `## Your guess`, `## Lesson`, `## Try it`, `## Check yourself` and
`## Takeaway`, counted with `countWords` from `scripts/lib/text.mjs`, as `scripts/lib/check.mjs`
counts them. Hash is the output of `node scripts/hash.mjs <file>`.

| Lesson | Changed this round | Verdict | Hash | Reading words | `## Lesson` words |
| --- | --- | --- | --- | --- | --- |
| y2-m1-l1 | no | ready | `cb74c43a82a83174` | 1,165 | 498 |
| y2-m1-l2 | no | ready | `6d1cdc8418982ab3` | 1,081 | 510 |
| y2-m1-l3 | yes | **fix** | `bc6603f77c534a1a` | 1,190 | 567 |
| y2-m2-l1 | yes | ready | `da5e53f9a7f385bf` | 1,197 | 580 |
| y2-m2-l2 | no | ready | `109200a829ced01a` | 1,082 | 542 |
| y2-m2-l3 | yes | ready | `6b39d3b0df725f24` | 1,117 | 527 |
| y2-m3-l1 | no | ready | `d17112debd466d38` | 1,198 | 556 |
| y2-m3-l2 | no | ready | `e55650042ceb9d3b` | 1,195 | 538 |
| y2-m3-l3 | no | ready | `d9f6cb0bd6d46cb5` | 1,117 | 538 |
| y2-m4-l1 | yes | ready | `2e7787de005351bd` | 1,182 | 597 |
| y2-m4-l2 | no | ready | `e320f0cfea1d09f1` | 1,171 | 585 |
| y2-m4-l3 | no | ready | `a9f7ce6cd7959886` | 1,192 | 390 |

Every lesson is at or under 1,200 reading words. Every `## Lesson` is between 350 and 600 words.

`node scripts/check.mjs --course y2`: 0 errors, 0 warnings, 12 notes. All 12 notes are
`card.abstract-cited`, and none is in a changed sentence's claim beyond what its abstract states.

## Protected text

- **`## Get help`:** I extracted the section from every lesson at `159ed6f~1` and at `HEAD` and
  compared them with `cmp`. All 12 are byte-identical. That includes the help block that opens
  y2-m4-l1, which is still the first section.
- **Fixed sentences:** I took them from `docs/help-wording.md` (top table `en` danger sentence; teen
  "about themselves" and "about a friend" rows) and matched them byte for byte with `grep -F`.
  - All 12 lessons hold the danger sentence once, as a whole line, and the teen "about themselves"
    sentence once, as a whole line.
  - y2-m1-l2 and y2-m2-l1 also hold the friend sentence exactly.
  - No other line in any `## Get help` mentions danger or self-harm in its own words.
- **Safety steps:** the diff touches no `## Try it`, plan line, check question, takeaway or help
  sentence. The changed lines are evidence paragraphs only.

## The four changed lessons

**y2-m2-l3 (he-2020): ready.**

- The new text says the 12 and 18 minutes are "compared with how they slept before". This matches
  the card ("in the intervention group … than before"; the extract "Sleep latency in the
  intervention group was reduced by around 12 minutes").
- It says the control group "got no instructions, and we did not read how much it changed". This
  matches the card: the control was "given no instructions", and "the tables with group means were
  not read".
- The design is a small trial in China, 2020, with 38 students who slept badly, split into two
  groups, over four weeks. This matches the card's own supports line.
- Nothing invites the reader to see a gap between the groups.
- The rest agrees with the passage: locks and nightly calls, check question 2 ("the studies found
  longer sleep", "the two studies were small") and line 32.

**y2-m2-l1 (brosnan-2024): ready.**

- The remark is now the New Zealand team's own, from their conclusion. On the card it is the
  abstract's conclusion: "current sleep hygiene recommendations to restrict all screen time before
  bed seem neither achievable nor appropriate".
- The lesson's "advice to cut out all screens before bed seems neither achievable nor appropriate"
  keeps the card's words and its hedge ("seems").
- "Not everyone agrees" no longer speaks for experts in general.

**y2-m4-l1 (bradshaw-2025, geurts-2025, moreno-2021): ready.**

The split into three paragraphs keeps every qualifier:

- bradshaw-2025 keeps "read as the authors' accepted manuscript", 238 studies, 38 countries, "most
  studies measured both at one moment", "may run both ways" and "parenting in general, not phones".
- geurts-2025 keeps 315 young people and "one question to parents, a weak measure".
- moreno-2021 keeps 1,520 pairs, "filled in once", two months, and "One other result, not the main
  one", which says the same as "secondary". It also keeps "slightly less important" and "no reminder
  and no review".

Each paragraph with a number carries its own footnote. `## Lesson` has 597 words, under 600.

**y2-m1-l3 (fitz-2019): fix.** See below.

## Fix

**File:** `courses/y2/lessons/y2-m1-l3.md`, line 30 (`## Lesson`, "Three delivery times").

**Sentences now:**

> This result is less sure. It showed up when two of the groups were compared. But the study ran
> many tests, and across all four groups the result fell just short.[^fitz-2019]

**What is wrong:** the round dropped one of the two qualifiers that `fitz-2019` gives for the
unlock result.

- The card says the three-batch against control difference is "an unadjusted pairwise test", and
  "the tests were not adjusted for multiple comparisons".
- The new text says only that "the study ran many tests". It no longer says that the two-group
  comparison was not corrected for them. A study that ran many tests and corrected for them would
  fit the sentence too.
- The "But … many tests" clause is now joined to the four-group result with "and". A reader can
  take the many tests as the reason the four-group test fell short, not as the weakness of the
  two-group comparison.
- The editor's record says "it keeps both qualifiers". It keeps one.

**Replacement** (the footnote mark stays after the last full stop):

> This result is less sure. It showed up when two of the groups were compared, but the researchers
> did not correct for running many tests. Across all four groups, it fell just short.[^fitz-2019]

**Word count effect:** +2 words (31 to 33). The lesson moves from 1,190 to 1,192 reading words, and
`## Lesson` from 567 to 569 words.

I checked the replacement on a copy of the tree: `node scripts/check.mjs --root <copy> --course y2`
gives 0 errors and 0 warnings. The longest new sentence has 20 words. The hash of the lesson
changes, so it must be taken again after the edit.
