# h2: final verification after revision round 4

Scope: the four lessons changed in round 4 (h2-m2-l2, h2-m3-l1, h2-m3-l3, h2-m4-l2), checked against `docs/standard.md` (Safety, Evidence), `docs/help-wording.md` and the supporter checklist of `docs/playbook.md`. The other eight lessons were read for consistency with the changes. `node scripts/check.mjs --course h2`: 0 errors, 0 warnings, 1 note (cahill-2010 opened as an abstract, unchanged).

| Lesson | Verdict | Hash | Reading words | `## Lesson` words |
| --- | --- | --- | --- | --- |
| h2-m1-l1 | ready | 1f4413b72f166bca | 1,165 | 507 |
| h2-m1-l2 | ready | 07727a13e8816818 | 1,063 | 518 |
| h2-m1-l3 | ready | fc44f9f64fe908fb | 1,111 | 555 |
| h2-m2-l1 | ready | 0dcc2c51a1119073 | 1,052 | 535 |
| h2-m2-l2 | ready | ce8a0c3b78850f59 | 1,085 | 541 |
| h2-m2-l3 | ready | 646a3a64535304ba | 1,040 | 522 |
| h2-m3-l1 | ready | a72e84321b3a2fbb | 1,187 | 597 |
| h2-m3-l2 | ready | 0a4d69512ba435f5 | 1,181 | 544 |
| h2-m3-l3 | ready | 44657ea918aceb2a | 1,146 | 529 |
| h2-m4-l1 | ready | 9b086d72f26d7418 | 1,195 | 599 |
| h2-m4-l2 | fix | 5c555d6eea657ad5 | 1,088 | 513 |
| h2-m4-l3 | ready | c55c317d3d2ebdb7 | 1,200 | 485 |

Reading words are counted as `check.mjs` counts them (Your guess, Lesson, Try it, Check yourself, Takeaway). All lessons are at or under 1,200; every `## Lesson` is between 350 and 600.

## Fix

### h2-m4-l2, line 24

Sentence: "Elena wrote on the Monday, as she had promised. Four weeks later she writes again: "Thursday for our meal? ..." Amina answered on Tuesday: "Thursday. Ten minutes, not more.""

What is wrong: the revision put Elena's second message in the present ("writes") and Amina's later answer in the past ("answered on Tuesday"). The answer comes after the message, so the order of events reads backwards, and a translator has to guess which tense is meant. Both messages come before the Thursday scene, so both take the past.

Replacement (line 24, whole paragraph; word count unchanged):

> Elena wrote on the Monday, as she had promised. Four weeks later she wrote again: "Thursday for our meal? And may I have ten minutes before we eat, to ask how you are? You can stop me at any point." Amina answered on Tuesday: "Thursday. Ten minutes, not more."

After the fix, run `node scripts/hash.mjs courses/h2/lessons/h2-m4-l2.md` again: the hash above will change.

## What was checked and holds

- **Sources (h2-m3-l1, line 65).** `unwomen-2026-signs-relationship-abuse` (opened in full) has these in its `supports`: demanding passwords, keeping a partner from friends, and controlling how they spend money. The sentence says no more than that. It gives the source's scope ("a partner's"), and the next sentence marks the move to every adult at home as our view. The footnote mark and the `## Sources` definition match; `unwomen-2025-types-of-violence` is gone from the lesson and has no orphan definition left. No other changed sentence makes a claim from a source.
- **Safety (h2-m2-l2).** The fear line is still the first line of `## Try it`. Step 4 now practises on a small subject with anyone, and it keeps the hard question until after the h2-m2-l3 week. Nobody is sent to a talk they fear. The help block of h2-m1-l1 (lines 14 and 16) is word for word as given. The danger sentence and the `h` sentence of `help-wording.md` are exact in all 12 lessons. No changed passage reads, tracks or checks another adult's device. h2-m3-l1 names these acts as control, and no lesson has an ultimatum script.
- **Consistency.** Small subjects come first in h2-m1-l3, h2-m2-l2 (line 69 and step 4), h2-m2-l3 and h2-m4-l2 (line 26). There is one name per person (David, Yara, Elena, Amina, Laila, Nina, Sofia, Luca; "her father" and "her husband" stay unnamed), and none of these names appears in `courses/h1/`. Elena's thread: h2-m1-l2 promises "I will write on Monday". In h2-m4-l2 she writes four weeks after that Monday, and her opening line ("On a Sunday night last month") keeps a day and fits the time. This matches h2-m4-l3 ("five weeks after the evening in the hallway"). In h2-m3-l3, "The word is never for a call" agrees with h2-m3-l2: "Table" is the word, phones stay where a call is heard, and a call is answered. The hand-overs (h2-m2-l2 to h2-m2-l3, h2-m4-l2 to h3-m4-l1) are true. The changed lessons add no link into h1, and the existing h1-m3-l1 link ("mine") still says what h1 says. h2-m4-l3 line 43 repeats the first measure of h2-m1-l1 line 93 word for word.

## Notes (records, not lesson text; do not block translation)

- `reviews/h2/h2-m3-l1.md`, "Sources used" (lines 25 and 27), still lists `unwomen-2025-types-of-violence` as cited and `unwomen-2026-signs-relationship-abuse` as "read and not cited". The lesson record needs the swap.
- The card `unwomen-2026-signs-relationship-abuse` asks in its `limits` for its quotes to be spot-checked against the page before publication.
- `_revision-r4.md` says "Reading words at most 1,187". That is true of the changed lessons only: h2-m4-l3 has 1,200 (at the limit) and h2-m4-l1 has a `## Lesson` of 599. Neither lesson changed in this round.
