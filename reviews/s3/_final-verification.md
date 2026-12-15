# s3: final verification after revision round 3

Done on 14 December 2026, on the English lessons as they stand after `_revision-r3.md`. Read against `docs/standard.md` (Safety, Evidence), `docs/help-wording.md`, the r3 diff, `_score-r1-b.md` (the ten changes) and the cards `pieh-2025`, `allcott-2022`, `singh-2024`, `castelo-2025`, `lemahieu-2025`, `burnell-2025`, `liu-2025`, `may-2025`, `brailovskaia-2023`, `shiffman-1996`, `kirchner-2012`, `grilo-1994`.

`node scripts/check.mjs --course s3`: 0 errors, 0 warnings, 14 notes (all `card.abstract-cited`).

| Lesson | Verdict | Hash (`node scripts/hash.mjs`) | `## Lesson` words | Reading words |
| --- | --- | --- | --- | --- |
| s3-m1-l1 | ready | f2f5e80cd16b8585 | 544 | 1,195 |
| s3-m1-l2 | fix | d6231ce11112db57 | 507 | 1,106 |
| s3-m1-l3 | ready | 9f0a1b757b75b2ae | 538 | 1,074 |
| s3-m2-l1 | ready | 4012e44dd3a1c25b | 534 | 1,067 |
| s3-m2-l2 | ready | cc7a2023a9aeeabf | 514 | 1,096 |
| s3-m2-l3 | ready | 747b331a71dc785b | 519 | 1,081 |
| s3-m3-l1 | ready | ca4601a823f25322 | 585 | 1,182 |
| s3-m3-l2 | ready | 9c12f7b8a11539fc | 501 | 1,026 |
| s3-m3-l3 | ready | 771be1d3a3c6e5ed | 586 | 1,179 |
| s3-m4-l1 | ready | 403ae7c607c91a2e | 597 | 1,179 |
| s3-m4-l2 | ready | 2101be2e567d1090 | 531 | 1,062 |
| s3-m4-l3 | ready | fd605c5e4aadbe1e | 515 | 1,193 |

Words are counted as `scripts/lib/check.mjs` counts them (reading words: guess, lesson, try it, check yourself, takeaway). The hash of s3-m1-l2 changes once the fix below is made; translators take the new one.

## Fix

**s3-m1-l2, line 111 (`## Takeaway`)**

> A full break did not do reliably better than a cut in pooled trials, and gains were small, so choose by what you want to find out.

What is wrong: "gains were small" says that the pooled trials found a gain. The lesson's own card `lemahieu-2025` (line 28) found no clear difference on any outcome, and the lesson says so ("a gain, if there is one, is small", line 36; "none to small", guess line 18 and summary). The scorer's wording kept the hedge ("a small gain at most"); the reordering dropped it.

Replace with:

> A full break did not do reliably better than a cut in pooled trials, and any gain was small, so choose by what you want to find out.

(28 words, one sentence; reading words 1,107.)

## Checked and found sound

- **Sources.** s3-m1-l1, line 46: "asked to keep ... two hours a day for three weeks", 58 asked and the rest as usual, "24 of the 58 ... stayed under two hours in all three weeks" are all on the `pieh-2025` card (finding and supports), with the footnote in the same paragraph. Line 50: "the social media, video and browser apps in the study" matches `allcott-2022` (six kinds of app: four social media apps, web browsers, a video app) and its 19 minutes in the last week. "A full break did not do reliably better than a cut" fits `liu-2025` and `may-2025` (no significant difference) and `burnell-2025` (type made no consistent difference). s3-m3-l1 guess: the stem now names only the 1996 study, whose card supports "giving up"; the explanation gives the 2012 finding as `kirchner-2012` states it. s3-m4-l3, line 59: "a habit may not be formed by day 60" is supported by `singh-2024` (middle value about two months, range 4 to 335 days). No footnote was dropped and none is left without its sentence.
- **Terms.** s3-m1-l3, line 56 is true of `s1-m1-l3` (keep / adjust / drop about the record) and states plainly that the meaning differs. The change sense (held / change one thing / no longer held or wanted) is kept in s3-m2-l3, s3-m3-l3 (day-7 rules), s3-m4-l2 (links to s3-m1-l3) and s3-m4-l3 (question 4, line 53).
- **Safety.** s3-m4-l1 opens with `## Get help`: four sentences that stand alone, the device the partner does not check, then the fixed sentences. `## Try it` opens with the exception for a partner who controls the phone or a reader who is afraid (either one). s3-m2-l2, line 113 keeps "A chatbot is not the place to take a crisis." Both fixed sentences are word for word in all 12 lessons. The r3 diff touches no `## Get help` and removes no safety sentence; the money-or-safety exception stands in s3-m1-l1, s3-m3-l1 and s3-m4-l3.
- **Consistency.** The cut sentences ("Until tonight ...", "Adam can.", "You can do that yourself.") leave no hand-over or later reference dangling. The review repeats the first measure in lesson 1's exact words, with the same 0 and 10. The rule that reduced and restart days are not among the four days reads the same in s3-m3-l3 (line 50) and s3-m4-l3 (line 39). The new distractors (s3-m3-l2 question 3, s3-m4-l2 question 2) are wrong for the reason their explanations give.
- **Lengths.** Every lesson is at or under 1,200 reading words; every `## Lesson` is between 350 and 600.
