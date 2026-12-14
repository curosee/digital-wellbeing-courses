# y2: design check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y2-m1-l1 | fail | 4ee2cd66af63daeb | 1,237 reading words, over 1,200 |
| y2-m1-l2 | pass | 3446f7ae88f87513 | none |
| y2-m1-l3 | pass | a24a1749d4fd0d90 | The note on the pickups result is in statistics words a 14-year-old will not follow (minor) |
| y2-m2-l1 | pass | 260732f1e7d44bd6 | The three nights are read, but the circle has no use (minor) |
| y2-m2-l2 | fail | 682e51f4f302e43a | Try it silences the phone before the phone tasks, against the order the lesson and check 1 teach |
| y2-m2-l3 | pass | 979778f49e7f75c3 | none |
| y2-m3-l1 | pass | 5e39843bb36da670 | none |
| y2-m3-l2 | fail | 24002fd9b327fa59 | 1,264 reading words, over 1,200 |
| y2-m3-l3 | pass | d5e6429dacb7329a | none |
| y2-m4-l1 | pass | f0ec99137cbe3698 | "take a no to a grandparent" (minor) |
| y2-m4-l2 | pass | baeddee3ed1f3c63 | The right answer of check 2 is a step that Try it already asks for (minor) |
| y2-m4-l3 | fail | f0fe1e07fb8b7eeb | The figure "shows what she wrote" from memory, yet includes the study block she forgot; 1,250 reading words |

Reading words are counted as `scripts/lib/check.mjs` counts them for `minutes`. That is `countWords` over Your guess, Lesson, Try it, Check yourself and Takeaway, with figures left out. The check itself does not warn, because 6 minutes is within 15%.

## Round 1 findings

All resolved, except where a line below says otherwise.

- y2-m1-l1, Android: resolved (line 37, a scheduled mode between the times).
- y2-m1-l1, the adult from y1: resolved (line 123).
- y2-m1-l1, the 17.20 tense: resolved (line 24).
- y2-m1-l1, the strawman in check 3: resolved (line 112).
- y2-m1-l2, check 1, the punchline and check 2: resolved.
- y2-m1-l3, keep, adjust or drop: resolved. It is one sentence and a link to y1-m1-l3 (line 59), plus two signs that are new to settings. y1-m1-l3 still says keep, adjust or drop in those words.
- y2-m1-l3, "If that fails" and the table: resolved.
- y2-m2-l1, the sleep tool: resolved (cut).
- y2-m2-l1, the three nights: resolved in part (line 70). See the minor point below.
- y2-m2-l1, the idiom: resolved.
- y2-m2-l2, the figure repeating the list: resolved. I accept the editor's reason. The list now holds only what the figure lacks.
- y2-m2-l3, the notice sheet: resolved (line 64, Nour's four columns including the morning number).
- y2-m2-l3, night three like y1: I accept the editor's reason.
- y2-m3-l1, all three minor points: resolved.
- y2-m3-l2, the adult from y1: resolved (line 82). The Common Sense paragraph was kept by the lead. It is now part of a length finding (see below).
- y2-m3-l3, day counting: resolved by the lead's rule. "Day 1" is the first day in every module, and y2-m1-l3 now reads "Before" and "Day 7". No "day 0" is left in y2.
- y2-m3-l3, the merged keep, adjust or drop: resolved. The up, the same or down mark: resolved.
- y2-m4-l1, the conversation starters and the family agreement: resolved (cut).
- y2-m4-l1, the moral: resolved. It is said once, in check 3 (line 113), as a point about offers and not in a parent's voice. It is gone from the lesson and from y2-m4-l2 check 3.
- y2-m4-l1, "hand mine in": resolved.
- y2-m4-l2, if-then: resolved. It is recalled from y1-m4-l2 with a link (line 37).
- y2-m4-l2, the figure, "what the evening lost" and Omar's adjustment: resolved.
- y2-m4-l3, a copy of y1's review: resolved. It has its own scene (line 24, Wednesday on the bus), a written recall before anything is shown (line 28), and rewritten sentences.
- y2-m4-l3, the summary paragraph: resolved (cut).
- y2-m4-l3, Monday and Sunday: resolved. Both are now Tuesday, which is yesterday from a Wednesday.
- y2-m4-l3, 88 against 61: I accept the editor's reason.

Links into y1 say what those lessons now say:

- y1-m1-l1: the help rule, the adults, the second adult and the words "I need help, not a punishment".
- y1-m1-l2: autoplay.
- y1-m1-l3: the pause, and keep, adjust or drop.
- y1-m2-l1: in bed against earlier in the evening (brosnan).
- y1-m2-l2: the list "leaves me worse" with two accounts, and the two platforms.
- y1-m4-l1: choosing the adult.
- y1-m4-l2: the if-then plan.
- y3-m1-l1 does open on writing down the adult you would tell, so the hand-over in y2-m4-l3 line 79 is true.

## y2-m1-l1

- The lesson has 1,237 reading words, which is over 1,200. **Do:** cut two things, which saves about 44 words.
  - (line 61) "A friend may ask why you answer later than before, and the next lesson gives you a sentence for that." **Do:** cut it.
  - (line 67) **Do:** replace it with "The course takes four weeks, one module a week." The full length is in the course description.
- Minor: (Try it step 4) The reachability test needs someone at home who can call now. If nobody can, the exercise stops. **Do:** add after step 4: "If nobody can call now, do the test at the first chance today, before you rely on the setting." This is the home of the reachability rule, so the five later tests can lean on it.

## y2-m1-l3

- Minor: (line 30) "It came from a comparison of two groups that was not adjusted for the many tests in the study. The test across all four groups was only marginal." These are statistics words for a 12-year-old reading level, and "marginal" will not translate cleanly. **Do:** "That result is uncertain: it showed when two groups were compared, and only weakly when all four were." The sources checker should confirm that this keeps the meaning.
- Minor: (line 85) "Day 7. ... What do you decide?" Lines 42 and 73 place the decision on the day after day 7. **Do:** "After day 7. ..."

## y2-m2-l1

- Minor: (line 70) "read them first, and circle the latest night." y1-m2-l1 already had the reader circle it, and here the circle leads nowhere. **Do:** "read them first, and look at what was on the screen on the latest night. Your replacement has to beat it."

## y2-m2-l2

- (lines 68 to 70) Try it step 2 says "Silence the phone, and ask one of them to call you once" before step 3, "Do the four steps in order". The reader therefore silences the phone before Prepare. The lesson (line 53), the figure and check 1 ("What comes first ... Do the phone tasks") all teach the opposite order. The call test is also in the lesson's own step 2 (line 54), so it appears twice. **Do:** Try it step 2: "Write who must be able to reach you during the block." Step 3: "Do the four steps in order. At Silence, ask one of them to call you once, and check that it rings."

## y2-m3-l2

- The lesson has 1,264 reading words, which is over 1,200. **Do:** cut at least 64 words. The cut that costs the goal least is line 44, the Common Sense paragraph with its two footnotes (about 70 words). The APA advisory in line 42 carries the crisis point, and check 3 cites it. If the lead keeps that paragraph, cut these instead (about 66 words):
  - line 34, the jiao sentence pair (31)
  - line 38 (11)
  - the last sentence of check 2's explanation (13)
  - in line 70, "Their reason is privacy." and "A problem is still worth telling, to a person." (11)
  The editor should check that the sources checker does not need line 34 to show the point as open.

## y2-m4-l1

- Its help block now comes first, and the guess still works after it. The block ends on safety, and the guess picks up the ordinary case ("Your mother says no"). The dialogue, the four parts and "Ask me then. I promise nothing." are unchanged. The mother's no still stands (Try it, "If that fails"). The lesson is at 598 words, and nothing in it is surplus.
- Minor: (line 68) "do not take a no to a grandparent to get a yes" is an idiom. **Do:** "and if one adult says no, do not ask a grandparent for a yes."

## y2-m4-l2

- Minor: (lines 80 to 85) The right answer of check 2, "You say your end point to your friends before the first match", is already Try it step 3, so the question tests whether the reader skipped a step. **Do:** begin the question with "You had told your end point only to yourself." Omar's story (line 47) already works this way.

## y2-m4-l3

- (line 28 and line 52) Line 28: "Lina's day below shows what she wrote." Line 52: "Lina forgot the study block until she saw her paper". The figure (line 41) shows the study block, so it cannot be what she wrote from memory. **Do:** line 28: "Lina's day below shows her set-up, after she checked her papers."
- The lesson has 1,250 reading words, which is over 1,200. **Do:** make these four cuts, which save about 59 words and bring it to about 1,191.
  - (line 69) "If you counted on paper the first time, ... tonight's lines are your first." Try it line 92 and "If that fails" (line 98) already say both. **Do:** cut it.
  - (line 79) "It starts with a question this course asked often: which adults could you tell today?" **Do:** cut it.
  - (line 24) "She reads it, answers two messages and puts the phone in her bag." **Do:** cut it.
  - (line 63) "She takes the count first." **Do:** cut it.
- Minor: (line 131) "One night is a small base." This is the round 1 wording, and it reads oddly in English and in translation. Line 75 now says "say little". **Do:** "One night says little."

## Course as a whole

- **Reachability tests.** Six exercises now open with one: y2-m1-l1, y2-m1-l2, y2-m1-l3, y2-m2-l1, y2-m2-l2 and y2-m2-l3. In y2-m1-l2, y2-m1-l3 and y2-m2-l3 the test is conditional and short. In y2-m1-l1, y2-m2-l1 and y2-m2-l2 it needs one call from someone at home. Each exercise stays within ten minutes for a 14-year-old, with two conditions: someone can call (see the minor point on y2-m1-l1), and y2-m2-l2 runs the test at its place in the four steps.
- **Register.** The voice is direct and respectful throughout. There is no slang, no lecture and no counsellor's phrases outside the chatbot's own lines. The one moral is now said once.
- **Seam between the writers.** It is even. The same help sentences, the same day counting and the same "help rule of the first course" link are used in all four modules.
- **One small inconsistency with y1.** y2 counts "Before" and days 1 to 7, while the linked y1-m1-l3 counts day 0 and days 1 to 7. The two do not clash, and nothing needs to change.
- **One note for the editor.** `reviews/y1/_cast.md` says that y2 links y1-m1-l1 and not y1-m4-l1, because y1-m4-l1 is locked. y2-m1-l1 (free) and y2-m3-l2 link y1-m4-l1, but only after "If you took the first course", so the reader they address can open it. No change is needed.
