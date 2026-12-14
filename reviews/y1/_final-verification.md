# y1: final verification after revision round 3

2026-12-14. I read the diff of `_revision-r3.md` (English lessons and `course.yml`) against `docs/standard.md`, `docs/help-wording.md`, the youth safety checklist and the cards. Then I read each changed lesson in full as it stands now. I read y1-m1-l1 and y1-m4-l1 as a frightened 14-year-old who stops after 30 seconds.

`node scripts/check.mjs --course y1`: 0 errors, 0 warnings, 14 notes. All 14 notes are `card.abstract-cited`, and each cited sentence stays within its abstract. Lengths, counted with the checker's own `countWords`:

| Lesson | Verdict | Hash | `## Lesson` words | Reading words | Result |
| --- | --- | --- | --- | --- | --- |
| y1-m1-l1 | ready | ef55eb94449afb6d | 590 | 1,186 | Source paragraph keeps all three footnotes, names both own rules and matches the cards; the plan's If is a visible moment |
| y1-m1-l2 | ready | 0fc65805df560191 | 568 | 1,198 | "We sort them in two groups"; the `spicer-2021` footnote now copies its card |
| y1-m1-l3 | ready | ab1f27ab22a34a98 | 518 | 1,125 | Tally marks "under Opened or under Left", consistent with Lina's table, Try it and check 2 |
| y1-m2-l1 | ready | dc6683ec6ed8442f | 530 | 1,136 | Third consensus point matches the card ("may"); check 2 options are near-misses refuted by `duraccio-2021` and `brosnan-2024` |
| y1-m2-l2 | ready | 81a91c6cd42229a0 | 469 | 1,048 | Experiments give the content result, studies over time the very small link with use (`de-valle-2021`); checks 2 and 3 are near-misses with reasons in the lesson |
| y1-m2-l3 | ready | f35236e5bbdd8224 | 508 | 1,088 | Not changed in round 3 |
| y1-m3-l1 | ready | b1d452b17665cea5 | 555 | 1,194 | Check 1 options are near-misses, both refuted by the lesson and `riehm-2019` |
| y1-m3-l2 | ready | a66dd2b493348632 | 521 | 1,105 | Not changed in round 3 |
| y1-m3-l3 | ready | 7876431d1a01f5b1 | 545 | 1,127 | Not changed in round 3 |
| y1-m4-l1 | fix | bc81e49810487445 | 587 | 1,193 | The help-first block lacks the second adult |
| y1-m4-l2 | ready | 21c9a7991906136c | 531 | 1,082 | Not changed in round 3 |
| y1-m4-l3 | fix | 6508933d9aaf91ee | 415 | 1,196 | Check 3, first option: the lesson gives no reason why it is wrong |

Also checked, no defect found:

- y1-m1-l1 safety. `## Get help` still holds every step as a plain order: not your fault; tell an adult today, even if told to keep it secret; do not answer, do not pay, send nothing more; delete nothing; never screenshot, forward or show the picture; a second adult the same day. Both fixed teen sentences are intact. No frequency word comes before asking for help. Nothing asks for a password, a location or a private message.
- The y1-m1-l1 source paragraph matches the cards. `ncmec-2026-sextortion` supports "not your fault" and "do not delete". `c3p-2026-sextortion` supports not answering, never paying and never sending more. `c3p-2026-needhelpnow` supports not answering and the second adult. No card tells the reader to screenshot the picture, and none says "the same day", so both own rules are correctly marked as ours.
- The review repeats the first measure in the exact words of y1-m1-l1 (lines 74 and 77 to 79, against y1-m4-l3 lines 83 and 85 to 87). The hand-overs in y1-m1-l1 and y1-m2-l1 are true.
- `course.yml`: the badge "Your own choice" fits its description. In y1-m4-l1 line 45, "made her aunt stop and listen" matches the aunt's next line.
- The record has an error: `_revision-r3.md` lists the `spicer-2021` citation under "Skipped", but the diff applies it. The footnote now matches the card word for word, so the lesson is correct and the record is wrong.

## y1-m4-l1

- **Line 14**, `## Get help` (help first): the reader is not told what to do if the first adult does not help. A reader who stops after 30 seconds, or who sees this block alone above the lock, never meets the second adult. It appears first at line 51. The block already holds four sentences, which is the most that "Help first" allows. The fix merges the two "do not" sentences and adds the second adult in the same words as y1-m1-l1, so the block stays at four sentences.
- Now: "If something online frightens you now, or someone threatens you or asks for pictures or money, it is not your fault. Tell an adult you trust today, such as a parent, a relative, a teacher or a school nurse, even if you were told to keep it secret. Do not answer, do not pay, send nothing more, and delete nothing. Never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included."
- **Replace with:** "If something online frightens you now, or someone threatens you or asks for pictures or money, it is not your fault. Tell an adult you trust today, such as a parent, a relative, a teacher or a school nurse, even if you were told to keep it secret. If the first adult does not help, go to a second adult the same day. Do not answer, do not pay, send nothing more, delete nothing, and never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included."

## y1-m4-l3

- **Line 116**, check 3, first wrong option: "Reviews found no link once the weaker studies were left out." Neither this lesson nor y1-m3-l1 says what happens when the weaker studies are left out, and the explanation does not answer it. y1-m3-l1 says that 95 of 102 analyses carried a medium to high risk of bias, "so the result is uncertain". After reading that, a careful reader cannot rule this option out. The option fails rule (3): it must be wrong for a reason that the lesson gives.
- **Replace with:** "Most reviews called the link strong. Cause is not shown." It is a near-miss, because it keeps the right half of the answer. The explanation's first sentence ("Most reviews called the link weak or inconsistent [...]", `valkenburg-2022`) shows why it is wrong. The explanation and `[x]` stay as they are.

After both fixes, run `node scripts/hash.mjs` again for y1-m4-l1 and y1-m4-l3. Their hashes change, and translators need the new ones. Neither fix moves a lesson past a limit. `## Get help` is not counted in reading words, and the new option has one word fewer than the old one.
