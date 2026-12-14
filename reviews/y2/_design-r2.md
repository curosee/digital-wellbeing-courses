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

## Confirmation after the third pass

Read against `_score-r1-b.md` (dimension 9 and changes 4 to 10), `_revision-r3.md`, and the figure rules in `docs/format.md`. `node scripts/check.mjs --course y2` reports 0 errors and 0 warnings, so every figure passes the type, key and length rules. Reading words are counted the way the check counts them, without figures. They run from 1,081 to 1,200 per lesson (y2-m1-l3 is the one at 1,200). My round 2 points are resolved: the cuts for length, y2-m2-l2's call test now made at the Silence step, and y2-m4-l3's line 28 "after she checked her papers".

### Figures

| Lesson | Type | Teaches what the text cannot? | Right? | Phone and `alt` |
| --- | --- | --- | --- | --- |
| y2-m1-l1 | timeline | Yes. It shows what waits and what rings through, and where the 61 essay alerts end up (19.00) | Yes: the same times as step 1 (7.30, 16.00, 19.00) and the same essay hours | Short labels. The alt names the deliveries and what rings through |
| y2-m1-l2 | scale | Yes. It asks the reader to place their own messages | Yes | Fine |
| y2-m2-l1 | timeline | Yes. It shows the last hour as planned | Yes: 22.00, the shelf, the book, 6.30, as in the cast | Fine |
| y2-m2-l2 | compare | Yes. The right column (16.55, 17.00, 17.30) is the prepared half hour, which the text does not show. The left column repeats the scene, which makes the contrast | Yes: 30 minutes and a break of ten, as in step 3 | Three short lines a side. The alt is fine |
| y2-m3-l1 | loop | Yes. It shows where each control acts in the cycle | Yes | The alt says "Each step names one move you can make", but the third step ("The app counts a signal") names none. Minor |
| y2-m3-l2 | compare | Yes | **No.** Line 54, "In tests with adults, tended to agree with the user.", contradicts line 32 ("It gives no ages"). The card `cheng-2025` says the same: "The abstract does not give ages or countries" | Fine |
| y2-m4-l1 | compare | Yes. Each row pairs a weak sentence with the part that fixes it (comparison and reason, promise and offer, open end and trial with a date). The text shows only one weak sentence | Yes: the same reason, offer and date (the 15th) as the dialogue | Fine |
| y2-m4-l2 | timeline | Yes. It shows a clock time falling inside a match, and a last start that ends by itself | Yes. 20.58, 21.00 and 21.45 match line 24. 20.28 plus about fifteen minutes is 20.43. The last start matches the bullet "before 20.30" | Each `when` names its evening, so the line from 21.45 back to 20.28 can be read on a phone. The alt is fine |
| y2-m4-l3 | timeline | Yes. It is the answer key for the recall, with each setting tagged by module | Yes: modules 1 to 4 are tagged correctly. 22.15 is the plan, and 22.20 in the table is the actual time | Fine |

### Other changes

- **Near-miss options in y2-m3-l2.** Check 2's "Type the school's name only, because a school is not personal" is wrong for the reason the lesson gives (the authorities' list names the school), and it is harmless. Check 1's "It calms me down, so I keep it for nights when nobody is awake" is the habit that rule 2 sends to a person ("A night when I cannot sleep"). A reader who skims could take it as allowed. It is also phrased as the friend speaking, not as a reply to the friend. See the fix below.
- **The seven-day review of the three rules** (y2-m3-l2 Try it, step 6). It works, and it gives the rules a review date and a check against each list.
- **y2-m1-l1 says what the last lesson does with the two numbers** (line 67, "write the same two lines and see which one moved"). Done.
- **Module hand-overs.** Each is now an open question from a character, and each is true to the lesson it hands to:
  - Dani's "Why always after 21.30?" leads into the nights module.
  - Nour's "How do I study with my phone nearby?" leads into y2-m2-l2, with the same "three weeks".
  - Maya's "Why does my feed still show me the same kind of video?" matches y2-m3-l1's opening.
  - Sara's "Everyone in my team has their phone until ten" sets up her own wrong turn in y2-m4-l1.
- **"mark" in y2-m3-l3.** It is gone. "Mood line" is used throughout, and the control is "remove".
- **Register.** The new lines are plain, direct and in the teenager's voice. There is no slang and no lecture.

### Verdict per lesson

- y2-m1-l1: ready. Minor: (line 48) "Everything held since 19.00 arrives at once." **Do:** "Everything held since 19.00 the evening before arrives at once." The label stays under 60 characters.
- y2-m1-l2: ready.
- y2-m1-l3: ready.
- y2-m2-l1: ready.
- y2-m2-l2: ready.
- y2-m2-l3: ready.
- y2-m3-l1: ready. Minor: (line 41, alt) **Do:** replace "Each step names one move you can make." with "Three of the steps name a move you can make."
- y2-m3-l2: **fix** (three changes, all in this lesson):
  - (line 54) **Do:** "In tests, tended to agree with the user."
  - (line 97) **Do:** "Then nothing it says is worth reading, because it agrees with everyone."
  - (line 99) **Do:** replace "A chatbot may calm you at night, and it still tends to agree." with "That is a tendency, not agreement with everything."
  These keep the lesson at or under 1,200 reading words. Minor: (line 82) "Keep the paper in sight." The paper names a person and "hurting myself", and the rule is that the paper is yours. **Do:** "Keep the paper where you will see it and others will not."
- y2-m3-l3: ready.
- y2-m4-l1: ready. Minor: (line 66) the figure's "I promise to be responsible." is word for word the wrong offer in check 2 (line 117), so the check repeats the figure. **Do:** in the figure, "I will be careful, I promise."
- y2-m4-l2: ready.
- y2-m4-l3: ready.

Hashes read for this confirmation:

| Lesson | Hash |
| --- | --- |
| y2-m1-l1 | 44852c5a00dcf396 |
| y2-m1-l2 | 6d1cdc8418982ab3 |
| y2-m1-l3 | d9aa5dd61d05c97e |
| y2-m2-l1 | 42b37639610b8848 |
| y2-m2-l2 | 109200a829ced01a |
| y2-m2-l3 | 7040b7930c3a8eee |
| y2-m3-l1 | fb90c3e8d30f42fd |
| y2-m3-l2 | 03196452db438dc9 |
| y2-m3-l3 | d9f6cb0bd6d46cb5 |
| y2-m4-l1 | d662c647b94494f9 |
| y2-m4-l2 | e320f0cfea1d09f1 |
| y2-m4-l3 | a9f7ce6cd7959886 |
