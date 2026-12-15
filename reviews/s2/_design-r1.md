# s2: design check, round 1

Words of `## Lesson` are counted with `scripts/lib/text.mjs` (figure not counted). Line numbers are those of the lesson file at the hash given. `node scripts/check.mjs --course s2`: 0 errors, 0 warnings.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s2-m1-l1 | pass | 760cd46afb534604 | None that fails it. 558 words, all doing work; "as in the first course" has no link |
| s2-m1-l2 | pass | 1995b366ff97b7c2 | None that fails it. One idiom, one punchline explanation |
| s2-m1-l3 | fail | 528986deb483501b | Lina's worked example changes two things right after "change that one thing only"; "drop" and "adjust" both claim a missed message; keep/adjust/drop presented as new although s1-m1-l3 is their home |
| s2-m2-l1 | fail | eb5542fa538eb4eb | The guess (Leo taps "more time" every evening: keep the limit) contradicts question 2 (three taps: go up to removing). "A pause" is offered but never set up. The evidence list re-teaches s1-m2-l3 and s1-m3-l3 |
| s2-m2-l2 | fail | d91b27a7b2194be0 | Re-teaches s1-m2-l3: question 3 is s1-m2-l3's question 3 with the same options; the stand-up timer is s1-m2-l3's line 95; no link to s1 |
| s2-m2-l3 | fail | f008e7a91f6dc188 | "Search for 'grey' or 'colour'" misses "Grayscale"/"Color Filters" on US-English phones; "a pause" offered again with no way to set it |
| s2-m3-l1 | pass | 947cf3a029e604b0 | None that fails it. Question 1 repeats the guess |
| s2-m3-l2 | fail | dc868f39e6751c2d | Not actionable on an iPhone: the reader learns only that the page "does not say what passes" Focus. The view (out of reach) is stated with no reason |
| s2-m3-l3 | pass | 47a8c933edb93ef3 | None that fails it. Guess option 3 is a strawman |
| s2-m4-l1 | pass | 6cb0f56887a5f2ff | None that fails it. Recalls module 1 twice without a link |
| s2-m4-l2 | pass | e7dd221e2a1074bb | None that fails it. "Test on your free days only" is unclear |
| s2-m4-l3 | fail | e21ad5d91740cecd | The pieh-2025 rebound passage is the one idea of s3-m1-l1 (taught there with the same numbers) |

## The points to judge specially

**Settings lessons: concrete enough for ten minutes?** Mostly yes. s2-m1-l1 (Scheduled Summary named with its path; Silent plus three alarms on Android) and s2-m2-l2 (two dated switches, a kitchen timer across the room) can be done tonight. Three places read as vague, and each fails its lesson: the pause in s2-m2-l1 (no step says how to get one), the grey-screen search words in s2-m2-l3, and the iPhone night mode in s2-m3-l2. s2-m4-l2 line 35 ("look in the settings of the chat") is generic but enough, because calls stay as they are.

**s2-m2-l2 and s2-m3-l2 rest on our view.** Both labels (`view`) are right and the view is said once, in the right place (s2-m2-l2 line 65, s2-m3-l2 line 30). The problem is elsewhere: s2-m2-l2 spends its view on what s1-m2-l3 already taught, and s2-m3-l2 states its view with no reason. Fixes below.

**s2-m1-l1, 558 words.** Within 350 to 650, and nothing has to go. If a cut is wanted: the pickup half of line 32 is already in s1-m3-l1 line 32, and line 73 repeats the plan line at line 95.

**The seam (end of module 2, start of module 3).** Clean on content: Leo carries the limit into the bed (s2-m3-l1 line 24), "the next module looks at the night" is kept, the middle value of s2-m2-l3 is reused by s2-m3-l3 line 53, keep/adjust/drop and the help rule are linked as promised, and the first measure is repeated word for word. Three weak joins: the promise of s2-m2-l2 line 77 (timer outside the bedroom door, "the third module is about the night") is not taken up in s2-m3-l2; the second half recalls module-1 tools (the two sentences, the test call) without links where the first half always links (s2-m3-l2 line 37, s2-m3-l3 line 49, s2-m4-l1 lines 26 and 80); the reader's fixed help sentence is in modules 3 and 4 only. The writer flags the last one in `_handover.md`; it still must be fixed (safety check), and is not counted in the verdicts above.

## s2-m1-l1

Minor:
- (line 40) "Open your phone's screen time report, as in the first course." **Do:** "as in [the first course](/courses/see-your-screen-use/lessons/s1-m1-l1)."
- (line 32) "They picked up their phones as often as before, and they worried more about missing something." The pickup result is taught in s1-m3-l1 line 32, and s2-m4-l3 line 36 uses it again. **Do:** "In a 2025 trial, 205 young adults switched every notification off for a week, and they worried more about missing something.[^dekker-2025]"
- (line 20) "The lesson says who was studied, and what three times a day cost them." See the course section: seven of twelve guess explanations end on this formula.

## s2-m1-l2

Minor:
- (line 29) "I cannot sit on my phone all day." Idiom. **Do:** "I cannot hold my phone all day."
- (line 92) "A study answers a question nobody asked." Punchline as last line. **Do:** "A study does not answer that question."

## s2-m1-l3

- (line 56) "Lina adjusts. She adds a fourth batch at 10.45 [...] She asks her mother and two friends from her course to call about anything for the same day [...]" Three lines earlier the rule is "Change that one thing only" (line 53), and the reader is told to "decide for Lina" by it. **Do:** "Lina adjusts one thing in the set-up: she adds a fourth batch at 10.45, in the break between two lectures. For the bread, nothing in the set-up changes: she reminds her mother of the two sentences of [the last lesson](/courses/set-up-your-phone-and-night/lessons/s2-m1-l2), and asks her to call about anything for the same day. She keeps the chat in the batches." (Question 1, lines 77-82, then matches: its right answer is this call, and the batch is the set-up change.)
- (line 54) "**Drop.** Most days were worse than your "before", or you missed something that mattered." Line 67 and the explanation of question 2 (line 89) say that a missed message means "adjust the same day". **Do:** line 53: "**Adjust.** One thing does not fit, or something that mattered reached you too late. Change that one thing only, and note three more days." Line 54: "**Drop.** Most days were worse than your "before". Put your notifications back as they were. You still know which five apps are the loudest."
- (line 50) "Every test in this course ends with the same three choices. Here they are in full, once." Their home is s1-m1-l3 ("Every task in this course ends with the same three choices"). **Do:** "You met these three choices in [five evenings with the log](/courses/see-your-screen-use/lessons/s1-m1-l3). Every test in this course ends with them. For a set-up they mean:"

Minor:
- (line 42) "with one high day that had an exam in it". The page says "Exam tomorrow" (line 33). **Do:** "with one high day, the evening before an exam."
- (lines 28-36) A four-column table with sentences scrolls on a 360 px phone (as in p1). It copies the notice sheet, so no change asked.

## s2-m2-l1

- (lines 14-20 against 97-102) The guess: Leo taps "more time" every evening; right answer "Keep the limit, and decide now what he does". Question 2: three taps in a week; right answer "One step up the scale, for example removing the app". The same case gets opposite answers. The explanation "Leo has not tried what lies below it" is also wrong by the figure: below "removed" is the limit he is on. **Do:** explanation of the guess: "Leo has never decided what he does when the limit screen appears, so the step has not had a fair test. A shorter limit shows him the same button sooner. The lesson shows the steps, and what was tested." Question 2 stem: "You set a daily limit a week ago, and you wrote what you do when its screen appears. On three evenings you still tapped the button for more time. What comes next?"
- (line 62) "The one-minute wait of the first course is a pause by hand, which these studies did not test." "A pause before it opens" is a step of the scale (line 40), a choice in `## Try it` (line 82) and in s2-m2-l3 line 75, but no step says how to set one. **Do:** replace the sentence: "A pause needs an extra app that makes you wait before the chosen app opens. We name none, and you may not want one. Without it, use [the one-minute wait of the first course](/courses/see-your-screen-use/lessons/s1-m3-l3), a pause by hand, which these studies did not test."
- (lines 52-53) The limit and pause bullets repeat s1-m2-l3 line 68 (2,000 adults, 22 minutes, 16%, 53 minutes) and s1-m3-l3 lines 30-32 (280 people, one time in three, the author made the app, 500 adults) almost number for number. **Do:** "- **A limit.** The 12-week trial of self-set limits is in [five days with your own stop](/courses/see-your-screen-use/lessons/s1-m2-l3). One detail matters here: in its study tool, extra time usually came only after a wait. The authors note that the limits built into phones could be lifted at once.[^allcott-2022]" and "- **A pause.** The study of a pause is in [five days of a one-minute wait](/courses/see-your-screen-use/lessons/s1-m3-l3). People closed the app again about one time in three, with no comparison group.[^gruning-2023]" (about 80 words fewer.)
- (line 60) "Take the one you find hardest to close." s1-m4-l3 line 81 tells the reader to bring one repeating line "to the next course"; no lesson of s2 takes it up. **Do:** "Take the one you find hardest to close. If you brought a line from [the end of the first course](/courses/see-your-screen-use/lessons/s1-m4-l3), take the app in it."

Minor:
- (line 84) "If I tested a swap in the first course" **Do:** link [a swap](/courses/see-your-screen-use/lessons/s1-m4-l2).
- (line 106) "to be on the safe side". Idiom. **Do:** "to be sure."

## s2-m2-l2

- (lines 101-106) Question 3, "The timer rings in the middle of a clip that you like", with "close at once", "ten more minutes" and "finish this clip", is s1-m2-l3 question 3 (lines 113-118) with the same three options. **Do:** test this lesson's own rule: "Dani wants autoplay on for the profile you share. What do you do? [ ] Switch it off when Dani is not watching. [x] Leave it on, and use a timer for yourself. [ ] Ask again every evening until Dani agrees." Explanation: "On a shared profile, another adult's no is final. A timer works for you whatever the profile does."
- (lines 94-99) Question 2 (timer or promise) repeats the guess (lines 14-20), and both repeat the guess of s1-m2-l3. **Do:** test the order of the stops: "On two evenings you went on after the timer rang. What next? [x] The daily limit of the last lesson. [ ] A louder timer, closer to your seat. [ ] Remove the app tonight." Explanation: "The next stop is one step stronger. Removing the app is the top of the scale, for when the lower steps have failed."
- (lines 26, 39, 61) "In the first course you found where your apps have no stopping point, and you brought your own stop for five days." / "The one trial of this switch is described in the first course." / "Put the timer where you cannot reach it from your seat. Standing up is part of the stop." No link, and the last two sentences re-teach s1-m2-l3 line 95. **Do:** line 26: "In the first course you found [where your apps have no stopping point](/courses/see-your-screen-use/lessons/s1-m2-l1), and you brought [your own stop for five days](/courses/see-your-screen-use/lessons/s1-m2-l3)." Line 39: "described in [the first course](/courses/see-your-screen-use/lessons/s1-m2-l1)". Line 61: "As in the first course, put the timer where you must stand up to stop it. A kitchen timer works, and so does an alarm clock."

Minor:
- (line 51, caption) "Go one step on only when a stop has failed on two evenings." s2-m2-l1 line 67 says three days of a week. **Do:** "Go one step on when a stop has failed on two of your three evenings."
- (line 74) "Take the feed you find hardest to close." This is often the app that already carries the friction of the last lesson, and a timer on it muddles the count of s2-m2-l3. **Do:** add "If it is the app of the last lesson, keep the timer for after the seven days of the next lesson."
- (figure) Two of its three steps are steps of the s2-m2-l1 scale. It teaches little the scale did not.

## s2-m2-l3

- (line 61) "search your phone's settings for "grey" or "colour"." Phones in US English call it "Grayscale" and "Color Filters", and neither word matches. **Do:** "If you choose the grey screen, search your phone's settings for the word it uses, such as "greyscale", "grayscale" or "color filter". Names differ by phone and by language, and they change." (Translators: give the phone's own words in each language.)
- (line 75) "If you set none, choose now: a pause, a limit or a grey screen." The pause has no instructions anywhere (see s2-m2-l1), and the grey screen's come only at line 61. **Do:** "If you set none, set one today with [the four steps of the first lesson of this module](/courses/set-up-your-phone-and-night/lessons/s2-m2-l1), or choose the grey screen described above."

Minor:
- (line 71) "His word for most evenings was "tired", as it was before the limit." Leo wrote no words before the limit (line 24: three numbers). **Do:** "His word for most evenings was "tired"."

## s2-m3-l1

Minor:
- (lines 88-93) Question 1 (night mode on, so no effect) asks the guess again. **Do:** "Leo keeps night mode on and still reads match reports until after midnight. What would you have him look at first? [x] What he does in bed, and until what time. [ ] A warmer setting of night mode. [ ] A phone with a darker screen." Explanation: "Night mode made no difference in the one trial. What he does in bed is linked with poorer sleep, and it is the part he can change tonight."
- (line 107) "Lying awake is a reason to talk to a doctor" follows one night awake at three. **Do:** "If lying awake costs you rest by day, that is a reason to talk to a doctor, as the section below says." (For the safety check.)

## s2-m3-l2

- (line 36, step 3) "The iPhone guide describes Focus, which holds notifications back for a period. The page we read does not say what passes it." An iPhone reader cannot set "who can reach you" from this, and step 4 then only says "undo your last change". **Do:** add after it: "On either phone, look inside the mode for a list of people or calls that it lets through, and add the people who must reach you." Step 4, last sentence: "If the call does not ring, look at that list first. If the alarm is silent, check that the mode allows alarms. If you cannot fix it, leave the mode off: the phone stays loud in its place."
- (line 30) "A place out of reach is our view." The view has no reason, and the promise of s2-m2-l2 line 77 is not taken up. **Do:** "A place out of reach is our view. Out of reach, a message at night waits until morning, and picking the phone up means standing up, like the timer across the room in [the last module](/courses/set-up-your-phone-and-night/lessons/s2-m2-l2). The seven nights of the next lesson are your test of it."

Minor:
- (line 37) The test call re-explained without its home. **Do:** "Ask someone on your list to call, as in [the first lesson](/courses/set-up-your-phone-and-night/lessons/s2-m1-l1): the phone must ring."

## s2-m3-l3

Minor:
- (line 18) "That phones have nothing to do with sleep, for you or for anyone else." Strawman. **Do:** "That the place does not work for you, so you drop it."
- (line 49) "His one change comes from the first module. He sends this friend the two sentences". **Do:** link [the two sentences](/courses/set-up-your-phone-and-night/lessons/s2-m1-l2).

## s2-m4-l1

Minor:
- (line 26) "In the first module you told family and friends when you answer." **Do:** link [you told family and friends](/courses/set-up-your-phone-and-night/lessons/s2-m1-l2). Line 80, "with the test call of the first module": link [the first module](/courses/set-up-your-phone-and-night/lessons/s2-m1-l1).
- (line 63) "the authors call such work a double-edged sword". Idiom. **Do:** "and the authors say that such work brings both costs and gains."
- (lines 92-97) Question 1 asks the guess again (announce or ask). Acceptable as recall; question 3 already tests the proposal.

## s2-m4-l2

Minor:
- (line 20) "A call that comes is the agreement at work." Unclear in translation. **Do:** "A call means the agreement is working."
- (line 76) "If nobody has agreed yet, test on your free days only." Sits badly with s2-m4-l1 lines 82 and 88 (change nothing before an answer; in a job, mute nothing without agreement). **Do:** "If the other person has not answered yet, wait for the answer before you start."
- (lines 26-29) Four columns with long cells; on a phone the two rows could be two short paragraphs.

## s2-m4-l3

- (lines 51-53) "One trial shows what happens when nothing stays in place. In 2025 in Austria, 111 students [...] The trial cannot say what happens when a limit stays switched on.[^pieh-2025]" This is the one idea of s3-m1-l1, which teaches the same trial with the same numbers (its line 46). The passage also ends by saying that it does not support the view before it. **Do:** cut those four sentences and the `pieh-2025` source line. Keep: "Our view is that a setting goes on working on a tired evening, when a decision would have to be made again. No study has tested this. The next course looks at what happens when a change ends." (`## Lesson` stays above 400 words.)

Minor:
- (lines 44-47) Link each set-up in the "From" column to its lesson, so that "switch it on again" has a place to start.
- (figure) The loop restates line 49. Keep only if the scorers count it as the course's `loop`.

## The course as a whole

- **No link to s1.** "The first course" is named five times (s2-m1-l1 line 40, s2-m2-l1 lines 62 and 84, s2-m2-l2 lines 26 and 39) and never linked. Rule 7 asks for a sentence and a link. The line that s1-m4-l3 hands to this course is never used (fix in s2-m2-l1). What s2 says about s1 is otherwise accurate: the switch, the stop for five days, the one-minute wait and the swap are where s2 says they are.
- **Ideas taught twice.** Across courses: s1-m2-l3's timer (s2-m2-l2), s1-m2-l3 and s1-m3-l3's evidence (s2-m2-l1), s1-m1-l3's keep/adjust/drop (s2-m1-l3), s3-m1-l1's rebound (s2-m4-l3). Inside the course each idea has one home, as `_cast.md` says.
- **Building.** Each lesson recalls the last. The middle value, the test call, the two sentences and the scale are reused rather than re-taught. Formats never repeat three times in a module. The first lesson pays off alone. The review repeats the first measure word for word and recalls the course by set-up and by five applied questions, not by the plan.
- **One tic.** Seven of twelve guess explanations end "The lesson says what was tested" or "This is our view, and the lesson says ..." (s2-m1-l1, s2-m1-l2, s2-m2-l1, s2-m2-l2, s2-m3-l1, s2-m3-l2, s2-m4-l1). **Do:** keep it in at most two; elsewhere end on the reason.
- **Batches and the cut-off.** No lesson says how the batches of module 1 and the cut-off of module 4 fit together (a work chat in the batches already waits after the last batch). One sentence in s2-m4-l2 line 35 would close it: "If these messages are in your batches, your last batch may already come before your time."
