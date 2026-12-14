# s2: final verification of revision round 3

Checked on 14 December 2026 against `docs/standard.md` (Safety, Evidence), `docs/help-wording.md`,
the round 3 diff, `_revision-r3.md` and the ten changes of `_score-r1-b.md`. Every lesson was read in
full as it stands, with the cards it cites for the changed passages (fitz-2019, dekker-2025,
allcott-2022, geldof-2026, zhong-2025, duraccio-2021, apple-2026-scheduled-summary-help,
google-2026-android-modes-help) and the s1 lessons that s2 links to.

`node scripts/check.mjs --course s2`: 0 errors, 0 warnings, 7 notes (all `card.abstract-cited`).

| Lesson | Verdict | Hash | `## Lesson` words | Reading words |
| --- | --- | --- | --- | --- |
| s2-m1-l1 | ready | 6c1d04af9ebb2ea7 | 600 | 1,186 |
| s2-m1-l2 | ready | abe144b379411c1c | 570 | 1,143 |
| s2-m1-l3 | ready | 82a1a98efc9018ed | 498 | 1,051 |
| s2-m2-l1 | ready | e37efc6236d6a764 | 522 | 1,083 |
| s2-m2-l2 | ready | 45b818d022e90f43 | 477 | 995 |
| s2-m2-l3 | ready | ac0735685242e970 | 478 | 995 |
| s2-m3-l1 | fix | 8665d82e4028bd54 | 539 | 1,106 |
| s2-m3-l2 | ready | 8ac2306a6d552561 | 600 | 1,191 |
| s2-m3-l3 | ready | 1990dff91b8274e0 | 529 | 1,126 |
| s2-m4-l1 | ready | bdd024567ac9c817 | 555 | 1,082 |
| s2-m4-l2 | ready | dfad522310e19549 | 561 | 1,154 |
| s2-m4-l3 | fix | 3e9e1ba125b65f0d | 429 | 1,200 |

Hashes are of the files as they stand now. The two lessons marked `fix` get a new hash once the
fixes below are applied; translators take that one.

## Fixes

### s2-m3-l1, line 36

Sentence: "A 2018 survey of about 122,000 adults in the United States, mostly women with a median age of 56, from a cancer study, found a small link."

What is wrong: the zhong-2025 card describes "volunteers in a cancer prevention cohort" (American
Cancer Society Cancer Prevention Study-3). "From a cancer study" reads as people with cancer, which
misdescribes the sample the scorer asked to be named.

Replacement: "A 2018 survey of about 122,000 adults in the United States, mostly women with a median age of 56, volunteers in a cancer prevention study, found a small link."

(+2 words: `## Lesson` 541, reading 1,108.)

### s2-m4-l3, line 34 (with a word-neutral cut at line 89)

Sentence: "Lina's tally is nine: three calls and six messages from her mother."

What is wrong: in s2-m1-l3 her mother's message ("Can you buy bread", 17.10) waited for the 19.30
batch, and Lina's adjustment left it so: "For the bread, nothing in the set-up changes. [...] asks
her to call about anything for the same day." Her mother's messages are inside the batches, so
they cannot light up the phone outside batch times. What does reach her outside them, by
s2-m1-l1, is calls and the apps she did not batch (only the five loudest were batched; "Some apps
offer no choice").

Replacement, line 34: "Lina's tally is nine: three calls, six alerts from apps outside the batches."

The replacement adds one word, and the lesson stands at exactly 1,200 reading words. Pay for it in
step 4 of `## Try it`, line 89:

- Sentence: "Set the tally beside your first notification number."
- Replacement: "Set it beside your first notification number."

Both edits together were tried on a copy of the repository: reading words stay at 1,200,
`## Lesson` 430, and `check.mjs --course s2` gives 0 errors and 0 warnings.

## Checked and found sound

- **s2-m4-l2, line 62.** "Looked at what workplaces expect, not at a tested cut-off" matches the
  limits of geldof-2026 ("studied workplace expectations and climate, not a tested cut-off rule").
  "We found no trial of an agreed time" is our own search, worded as in s2-m4-l1 line 63. The
  footnote sits on the sentence about the review; no number lacks one.
- **s2-m4-l3, the notifications measure.** "Batches deliver the same alerts, later and together"
  agrees with s2-m1-l1 ("Everything else waits for the next of the three times") and with fitz-2019
  (notifications held by the study app and delivered at the batch times). The card reports no
  notification count, and the lesson cites none for 88 and 84. The three lines of the first measure
  and its hand-tally fallback are word for word those of s2-m1-l1 (lines 79 to 83). The new tally is
  as doable as s2-m1-l1's hand tally: one day, paper, marks for what the reader notices. Its "before"
  is an upper bound, and "every alert could do that" says so. It silences nothing, so it needs no
  test call.
- **s2-m2-l2.** Figure, alt text, `If that fails` and question 2 now run timer, logged out, daily
  limit, the same order as the s2-m2-l1 scale (35 below 75). Both lessons call the order our view.
  allcott-2022 is cited only for what the limit study found (in s2-m2-l1 and s1), not for the order,
  and its point that phone limits can be lifted at once agrees with "A button can lift it".
- **s2-m2-l3, line 48.** "The studies above disagree" is true of dekker-2024 (felt less stressed, no
  comparison group) against zimmermann-2023 (wellbeing did not improve). Summary, guess and
  takeaway still promise nothing for mood.
- **s2-m3-l1, takeaway.** "Did not help sleep in the one trial we read" stays within duraccio-2021
  and its note ("Do not write 'night mode does nothing'").
- **s2-m3-l2, step 3.** "Names Focus, which holds notifications back, but not who gets through"
  is what the Apple card supports. The "on either phone" list step is unchanged, and step 4 tests
  the call and the alarm, with "leave the mode off tonight" if either fails.
- **Safety.** Every exercise that batches, silences, mutes, delays or moves the phone still names who
  must reach the reader and tests the route first: s2-m1-l1 (steps 1, 4), s2-m1-l3 (step 2),
  s2-m3-l2 (steps 1, 4), s2-m3-l3 (before night one; again on a changed place), s2-m4-l1 (test
  call; nothing changed before agreement), s2-m4-l2 (step 1), s2-m4-l3 (before switching on). No
  `## Get help` was touched; the danger sentence and the sentence for an adult about themselves
  appear once, exactly, in all 12 lessons. The cuts in s2-m3-l2 and s2-m4-l3 removed no safety
  sentence.
- **Hand-overs and links.** s2-m4-l2 to s2-m4-l3 (the three numbers), s2-m3-l3 to module 4 (Maya's
  manager at 22.30, as in s2-m4-l1), s2-m3-l1 to s2-m3-l3 (three "rested" numbers as "before") and
  s2-m3-l3's "off his phone from 22.30" (s2-m3-l2 timeline, last look at 22.30) all hold. The
  revision changed no link; s1-m3-l1 (dekker-2025 pickups) and s1-m2-l3 (a timer where you must
  stand up) say what s2 says they say.
- **Lengths.** All 12 lessons at or under 1,200 reading words; every `## Lesson` between 350 and 600.
