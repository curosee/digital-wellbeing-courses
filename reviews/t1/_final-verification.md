# t1: final verification after revision round 3

Checked against `docs/standard.md` (Evidence, Registers, Safety), `docs/help-wording.md`, the
teacher checklist in `docs/playbook.md`, the r3 diff, `_revision-r3.md` and "The ten changes" in
`_score-r1-b.md`. Every lesson was read in full as it stands.

`node scripts/check.mjs --course t1`: 0 errors, 0 warnings, 5 notes (abstract-only cards, as
before).

Hashes are those of the files as read for this check. A lesson marked `fix` gets a new hash
after the edit.

| Lesson | Verdict | Hash | `## Lesson` words | Reading words |
| --- | --- | --- | --- | --- |
| t1-m1-l1 | ready | c0a85b06751513fd | 539 | 1,184 |
| t1-m1-l2 | ready (not changed in r3) | e3b461b6e8de8cae | 506 | 1,085 |
| t1-m1-l3 | ready | 02b2fb7146714b40 | 588 | 1,169 |
| t1-m2-l1 | fix | 92e29b1d29774b8a | 549 | 1,109 |
| t1-m2-l2 | fix | 40d65c50e2d834df | 549 | 1,121 |
| t1-m2-l3 | ready | 31db6b988fb7ea7c | 569 | 1,185 |
| t1-m2-l4 | ready | cef9c1a753d28afc | 521 | 1,167 |
| t1-m3-l1 | ready | 898915ea578b0526 | 559 | 1,141 |
| t1-m3-l2 | ready | bdb947f79ff30b83 | 571 | 1,135 |
| t1-m3-l3 | ready | 24fc63c7f0cfcd7a | 593 | 1,155 |
| t1-m3-l4 | fix (older than r3) | a2c5db5f1611c839 | 595 | 1,179 |
| t1-m4-l1 | ready | 159e2d3b82fa9abb | 600 | 1,185 |
| t1-m4-l2 | ready | 6b47ea19b9861ab4 | 539 | 1,182 |
| t1-m4-l3 | ready | be5a5252d9d59514 | 534 | 1,084 |
| t1-m4-l4 | ready | b798327519999634 | 575 | 1,194 |

Words were counted with the checker's own `countWords` over the same sections it reads. Every
lesson is at or under 1,200 reading words, and every `## Lesson` is from 350 to 600 words.
t1-m4-l1 is at exactly 600. The fixes below add 2 words to t1-m2-l1 and 1 word to t1-m2-l2.

## Fixes

### t1-m2-l1, line 61

- **Sentence:** "We borrow them because they change how the talk goes."
- **What is wrong:** r3 cut "We know of no test of these moves between teachers and parents",
  which held the noun that "them" refers to. "Them" now follows "11 of its 155 comparisons" and
  "16 others", so it points at the comparisons. In fr, es and ar the translator must choose a
  gender for the pronoun, and a wrong choice changes the meaning.
- **Replace with:** "We borrow the two moves because they change how the talk goes."

### t1-m2-l2, line 20 (guess feedback)

- **Sentence:** "That is our view: nobody has tested it."
- **What is wrong:** this was added in r3, and it says more than the lesson can support. "Nobody
  has tested it" says that no study exists anywhere. That needs a review that looked, and no card
  is one. The lesson body says only "We have no study of these words between teachers and
  parents. They are our view." (line 70). In t1-m2-l3 and t1-m3-l1 the same new line matches
  their body text, so they stay as they are.
- **Replace with:** "That is our view, and we have no study of it."

### t1-m3-l4, line 26 (older than r3, not caused by it)

- **Sentence:** "Ines teaches 8-year-olds, so her rule was for herself: her own phone stays out of
  sight while she teaches."
- **What is wrong:** t1-m1-l1 says twice that Ines teaches "her class of 9-year-olds" (lines 14
  and 24; r3 kept this wording in the new opening), and Dani's daughter in that class is 9. The
  scorer raised this under translation readiness. It was not one of the ten changes, so it is
  still open.
- **Replace with:** "Ines teaches 9-year-olds, so her rule was for herself: her own phone stays
  out of sight while she teaches."
  (Nour's son, "8 and in Ines's class" in t1-m2-l1, still fits a class of 9-year-olds.)

## What was checked and found sound

**Sources.**
- t1-m1-l3, harkin-2016:
  - Both numbers are the card's and compare the right things. 0.19 is the effect on reaching the
    goal when tracking stayed private, and 0.47 is the effect when the record was reported to
    someone. Each is measured against people who were not prompted to track, which the sentence
    before them sets up.
  - The footnote is in the same paragraph.
  - The step that follows ("So … you show its totals to one colleague") is framed by "We
    suggest" and "We found no trial of a teacher's tally".
- t1-m2-l1, frost-2018:
  - These match the card: most evidence low or very low (128 of 155), 11 of 155 comparisons with
    a small, mostly short-term benefit on moderate-quality evidence, none in 16 others, and
    health and social care only, with no teacher and parent.
  - "Drug use" stands for the card's "substance abuse in people with dependency".
  - The footnote is in the same paragraph.
- t1-m2-l3: "We suggest one clear thing to do for a set time" no longer presents a view as a
  reading of pedersen-2022.
- No footnote was left without its sentence, and no number lost its footnote.

**Safety.**
- t1-m1-l3, day-5 colleague step:
  - What is shown is four row totals and the circled row. These count devices that stopped the
    lesson, parents' talks, conflicts brought to the teacher and messages. No name and no
    per-pupil count is shown.
  - The sheet carries marks only ("never who", step 2).
  - A pattern that points to one pupil already goes to the safeguarding lead the same day
    (lines 51, 82 to 87), not to the colleague. This matches t1-m3-l4 line 59.
- Every pupil still draws a circle or a line on the slips:
  - t1-m2-l3: step 4, the timeline, check 2
  - t1-m2-l4: the opening, "Day 7", the Try it, check 1
  - t1-m3-l3: step 4
- t1-m4-l1: the help block still comes first and is unchanged, and the out-of-hours route
  (line 80) is intact.
- The rule on a sexual image of a pupil is intact in t1-m1-l3, t1-m3-l1 and t1-m4-l1.
- No `## Get help` section changed, and the fixed sentences pass the checker.
- The takeaway cuts removed no safety sentence. What they dropped (for example "write what you
  saw and heard" in t1-m4-l1, and "tell parents … where urgent matters go" in t1-m4-l2) still
  stands in the summary, the steps and the plan lines.
- The new t1-m3-l3 distractor and its feedback put no home on show.

**Voice.**
- Each of the 13 takeaways is one sentence and names the lesson's own action.
- The 7 new openings keep the same people, place and time as the rest of their lesson, and none
  clashes with a later sentence:
  - t1-m1-l1: the gate at 8.20, and the dialogue at the gate
  - t1-m1-l3: the desk at 15.40 on day 5
  - t1-m2-l1: the classroom at 17.50, parents' evening
  - t1-m2-l2: the door at 16.10
  - t1-m3-l2: a kitchen at 22.30, then "I read your essay last night"
  - t1-m4-l2: 21.40, which matches the timeline
  - t1-m4-l3: 8.00 on day 5, "since 16.30 yesterday", which matches the table

**Consistency.**
- The first thing to say is the same everywhere: say back what you heard.
  - t1-m1-l1: line 72
  - t1-m2-l1: the four moves
  - t1-m4-l4: short answer 3 and check 1
- The hand-overs are true:
  - t1-m1-l3 to the last lesson
  - t1-m2-l3: the plan line, now "after the next lesson", and t1-m2-l4 day 1
  - t1-m4-l2 to t1-m4-l3
  - t1-m4-l3 to t1-m4-l4
- t1-m4-l4 lines 40 to 42 repeat t1-m1-l1 lines 84 to 86 word for word.
