# h2: revision, round 3 (after scorer B)

## Final cast (for the h3 editor)

| Name | Age | Family | Lessons |
| --- | --- | --- | --- |
| David | not stated | Brother of Yara; they share a flat; the phone contract is his | h2-m1-l1, h2-m1-l3, h2-m2-l1 (one sentence), h2-m3-l1 (check 1), h2-m4-l3 |
| Yara | not stated | Sister of David | h2-m1-l1, h2-m1-l3, h2-m4-l2 (quoted), h2-m4-l3 |
| Elena | 33 | Friend of Amina | h2-m1-l2, h2-m4-l2 |
| Amina | not stated | Friend of Elena | h2-m1-l2, h2-m4-l2 |
| Laila | 54 | Mother of Nina; her father lives with them | h2-m2-l1, h2-m2-l2 (one sentence), h2-m3-l1 to h2-m3-l3 |
| Nina | 26 | Daughter of Laila | h2-m2-l1, h2-m3-l1 to h2-m3-l3 |
| Laila's father | 79, no name | Lives with Laila and Nina | h2-m3-l2 |
| Sofia | not stated | Sister of Luca; married | h2-m2-l2, h2-m2-l3, h2-m4-l1 |
| Sofia's husband | no name (label "Husband") | Works to a rota | h2-m2-l3, h2-m4-l1 |
| Luca | 34 | Brother of Sofia; lives at their mother's home; four team-mates | h2-m2-l2, h2-m2-l3, h2-m4-l1 |

Old to new: Sam (Omar before round 1) to David, Nour to Yara, Maya to Elena, Ines to Amina, Sara to Laila, Lina to Nina, Dani to Sofia, Leo to Luca. None of the new names appears in h1 or h3 as they stood on 2026-12-14. The h3 editor should not take David, Yara, Elena, Amina, Laila, Nina, Sofia or Luca. `_cast.md` is updated.

## Changes

Scorer B (`_score-r1-b.md`), changes 1 to 8 and part of 9, then 10, with the lead's decisions. `sync_definitions.py h2` run (no change); `node scripts/check.mjs --course h2`: 0 errors, 0 warnings, 1 note (cahill-2010). Reading words 1,040 to 1,200; every `## Lesson` 485 to 598. Minutes and module minutes unchanged (17, 15, 18, 17); `hours: 1`.

1. h2-m2-l1 (Frost): "Only 11 of its 155 comparisons showed a small benefit backed by moderate-quality evidence: for drinking, drug use and physical activity, mostly within six months. It rated most of the evidence low or very low in quality. It covered no study between relatives and none about screens." (checked against the card's finding and extracts). "We found no study that did." cut (point 8).
2. h2-m1-l2: "We found no study of what such a sentence does in real talks between two adults about screens, so we promise no result." The three parts stay "our view". No new source cited.
3. Model opening lines with a day: h2-m4-l2 "On Sunday night you wrote that you are not doing well."; h2-m1-l3 "You called at dinner on Sunday, Monday and today.", "This morning two doors were open", "You brought my parcel up today.", "The bill that came on Monday lists your game again."; h2-m1-l2 guess answer "Since Friday you have not answered me, and I miss you."
4. Names: see the cast above, in all lessons and `_cast.md` (`course.yml` holds no names).
5. h2-m1-l1: summary "can go wrong in its first minutes"; "We think an adult who is handed a plan feels left to obey or refuse." Punchline closes folded: h2-m1-l1 ("An adult's "not now" is an answer, so if Yara had refused ..."), h2-m1-l3 ("A dropped practice is a result too" moved into the Drop line), h2-m2-l1 ("Laila's first answer, the sting, has the shape of a say-back but ..."). Timeline caption "A failed talk can hold more than one."
6. "Flooding" is "Everything at once" everywhere: h2-m1-l1 (list, text, figure, step 3, check 1), h2-m4-l2, h2-m4-l3. The list item now reads "The bill, the dishes and last year come in one talk. Five complaints are hard to answer, so the other person may answer none."
7. h2-m1-l1 help block: "If you are afraid of this person, go to a safe place first and call from there." added before the fixed sentences. The block now has five sentences before them (the format asks for at most four); added as decided, nothing else changed in it.
8. The limit is stated once, in h2-m4-l1: "We found no test of these skills between relatives about screens. Nor did we find one for the other moves of this course: the opening line, practice on small subjects, the limit, the shared moment, the timed talk. All are our view." h2-m1-l3, h2-m3-l1, h2-m3-l2, h2-m3-l3 and h2-m4-l2 now say "our view" with a link to h2-m4-l1. The duration paragraph is gone from h2-m1-l1 (it stays in `course.yml`).
9. Figures: h2-m4-l3's scale (2 and 6) removed. h2-m1-l2's steps figure replaced by a `compare` figure, placed after the three parts: "Starts a defence" ("You always disappear.", "I feel that you do not care.", "You agree, yes?") against "Leaves room to answer" ("You cancelled on Friday.", "I miss you.", "Dinner this week? It is fine if not."). It pairs each part with its wrong twin, including the question that allows only yes, which the text does not show. Printables skipped (site work).
10. h2-m3-l3 table "20.00". "Shared moment" is the one term: `course.yml` subtitle, description, module 3 title ("A limit and a shared moment") and summary, challenge; h2-m3-l2 body, plan lines, check 2, takeaway; h2-m3-l3 summary, goal, body, step 1, takeaway; h2-m3-l1 hand-over; h2-m4-l3 recall table. "Agreement" stays only where it means consent ("needs no agreement"), in the Moreno sentence, and in the safety sentences, which were not to change.

Dialogue: recast where a line read like writing, with no contractions (the standard does not allow them): "No. I just noticed I know nothing about what you do in your room.", "You play too much, you know that?" (guess, scene, table; check option "It is too much, you know that?"; h2-m4-l3 option "It is a way to avoid things, you know that?"), "But you need to see real people too, yes?", "I only mean we miss you at the table.", "I have no energy for this tonight.", "What did you want from him?", "That is the timer.", "That is family. That is different.", "And another thing: you forgot my birthday."

Also: h2-m4-l1 "Of the 14 studies, 12 were rated weak." now stands alone, after the alcohol-and-drugs sentence (scorer, dimension 1). Length in h2-m4-l1 paid by "Here is what was tested.", "It is taught in individual or group sessions, or through a book.", ", and that is our view" and a shorter frost sentence; in h2-m4-l3 by two short trims in the text and question 5.

Not done: change 9's printables (site work, as decided).

## Confirmation fixes (after `_sources-r2.md`, "Confirmation after the third pass")

- h2-m4-l1: the limit now reads "Nor did we find one for this course's other moves: the opening line, practice on small subjects, the limit, the timed talk, or a shared moment between two adults. All are our view." (moreno-2021 tested a plan between parents and teenagers). The links in the other lessons ("our view", "module 4 says what was tested") agree with it.
- h2-m4-l1: Cahill "last searched in 2010", "We read its abstract, and we found no newer version."; card `cahill-2010` `limits` corrected as the check gives it.
- h2-m4-l1: Frost recall "found small, mostly short benefits in only a few of its comparisons, and most of its evidence was weak."
- h2-m1-l2: summary "We think a first sentence ..."; guess "Which first sentence leaves her friend the most room to answer?"; caption "Our own examples, not a study. ...". The goal claims nothing.
- Length in h2-m4-l1: the first sentence of the evidence section folded into the Frost sentence, "By that measure Sofia's month gave her something." cut, "Did you learn one thing?", "what you can check yourself". Lesson 599, reading 1,195.
