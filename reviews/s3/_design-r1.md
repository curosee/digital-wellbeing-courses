# s3: design check, round 1

Words of `## Lesson` were counted without headings and the figure block. Line numbers are those of the lesson file at the hash given. `node scripts/check.mjs --course s3`: 0 errors, 1 warning (the `allcott-2022` citation, for the sources checker).

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s3-m1-l1 | fail | 72e076aa31ab7954 | Teaches `allcott-2022` (s2-m2-l1, s1-m2-l3) and `singh-2024` (s1-m4-l2) again with the same numbers and no link. Does not use the paper that s2's review told the reader to bring |
| s3-m1-l2 | fail | 8b118e299fbdbd55 | The `scale` figure puts the pooled results at positions of our own (3, 20, 75) and shows a gap between break and cut that line 52 says was not found. Nour is Omar's mother in s2 |
| s3-m1-l3 | fail | c80c9a77d2144726 | Leo's five-column page is wider than a phone. The notice sheet's four fixed columns cannot hold one change per column. `brockmeier-2025` is taught again from s1-m4-l2 with no link |
| s3-m2-l1 | fail | 9c591633eb66ffce | Teaches s1-m3-l2 again (the mood-or-escape review, a lonely evening, a message to a relative) with no link. Sara is a different person in s1 and s2 |
| s3-m2-l2 | fail | 5acd4b5247add5f7 | Omar and Dani are different people in s1 and s2. Five sources in 559 words: the `heinz-2025` paragraph is a second idea that nothing else in the lesson uses |
| s3-m2-l3 | fail | 9a76aff949db7524 | Only the names: Sara collides with s1 and s2. Otherwise sound |
| s3-m3-l1 | fail | 2f8be5799307b7b0 | Check question 3 tests the guess's study finding, not the goal. It has the reader quote "two studies" to an upset friend, and its explanation adds a fact the lesson does not teach. The guess misstates how module 2 ended |
| s3-m3-l2 | pass | 2f375df5d6e721e1 | None that fails it. `shiffman-1996` is told a second time, with no link |
| s3-m3-l3 | fail | eee36fecddea1d2b | The smaller version for hard days, its half mark and "a way to decide in advance, no proven method" all come from s1-m4-l2, taught again with no link. The `scale` figure repeats the table. F/R/S will not translate |
| s3-m4-l1 | fail | cf63543c55f52f73 | Two of the four moves (propose a test with a day to look again, take the no) are the moves of s2-m4-l1, made there by the same Maya. No recall, no link |
| s3-m4-l2 | fail | 8ba672b1fb457e43 | The five-column table with sentence notes is wider than a phone. "The last lesson" means the previous lesson (lines 57, 111) and the final lesson (line 63) in the same lesson |
| s3-m4-l3 | fail | 74f2798dbdc1b127 | The recall table lists what the reader did (the plan), not what the modules showed. "A reduced day counts as a day kept" changes the first measure's rule |

## The points to judge specially

- **s2-m4-l3 and s3-m1-l1.** s3-m1-l1 is the home of the rebound after a programme ends (`castelo-2025`, `pieh-2025`, lines 26-46). s2-m4-l3 lines 51-53 hold the copy, and `reviews/s2/_design-r1.md` already asks for it to be cut. s3-m1-l1 keeps its passage unchanged.
- **s3 teaching s1 and s2 again.** No other lesson of s3 links back for these ideas. Each is a finding below:
  - `allcott-2022` and `singh-2024` in s3-m1-l1.
  - `brockmeier-2025` and keep, adjust or drop (a third full definition) in s3-m1-l3.
  - `mostyn-sullivan-2023` and "another way for the same need" in s3-m2-l1 (from s1-m3-l2).
  - The smaller version and its half mark in s3-m3-l3 (from s1-m4-l2).
  - The proposal moves in s3-m4-l1 (from s2-m4-l1).
- **Links to s1 and s2.** All four links exist and say what they claim:
  - s3-m2-l1 → s1-m1-l2: its first two questions.
  - s3-m1-l3 → s1-m1-l3: `harkin-2016`, 138 trials.
  - s3-m3-l2 → s1-m4-l1: "its own share is uncertain".
  - s3-m1-l1 → s2-m1-l1: three set times.
- **What s2's review tells the reader to bring.** s2-m4-l3 (lines 74, 86-90) sends the reader on with a paper: four set-ups marked "on"/"off" and "stays"/"goes", plus one date four weeks ahead. s3-m1-l1 never mentions that paper, and s3-m4-l3 never mentions the date (findings below).
- **Names.**
  - s1 and s2 agree with each other: Sara is 34, works hospital shifts and is married to Dani; Omar is 27, rides the bus and works in a warehouse; Nour is Omar's mother (s2-m1-l2).
  - s3 uses the same names for other people: Sara (24, new in a city, alone), Omar (38, family abroad), Dani (40, Omar's friend from work), Nour (34, Leo's colleague).
  - Leo, Adam, Maya and Lina agree across all three courses. Ines appears in no s1 or s2 lesson. Ali is new.
  - Cheapest fix: rename the four in s3 only. That is 5 lesson files and `_cast.md`, about 25 occurrences. s1 (under revision) and s2 (7 files) stay as they are. Names that no course uses yet: Sara → **Hana**, Omar → **Karim**, Dani → **Rosa**, Nour → **Nadia**. Ines stays, as Hana's cousin. (Avoid "Sami": it is too close to Sam, Maya's manager in s2.)
  - Places to change:
    - s3-m1-l2: Nour, lines 24 and 64.
    - s3-m4-l3: Nour, line 87.
    - s3-m2-l1: Sara, lines 14, 24, 28, 36, 45 (alt), 64, 92.
    - s3-m2-l2: Sara line 14; Omar lines 14, 24, 56, 62; Dani line 62.
    - s3-m2-l3: Sara, lines 14, 24, 33, 37, 58, 68.
- **s3-m3-l3 rests on our view.** As a `view` lesson this is acceptable: it says three times that the method is ours and untested. The problem is that half of that view is already in s1-m4-l2. After the recall, the lesson's own idea is the restart version, so that no day is blank.
- **s3-m2-l2, five sources.** Yes, too dense. Cut `heinz-2025` (finding below). The four that remain serve one idea: relief for minutes, a link over weeks, and no replacement for care.
- **s3-m1-l2, the `scale` figure.** Remove it (finding below).
- **The review.** It asks the reader to recall each module before showing a table, but the table recalls actions, not what was learned. It repeats both lines of the first measure word for word, with the same cut-off and the same 0/10 gloss. It then adds a rule that the first count did not have.
- **The seam (end of module 2, start of module 3).**
  - The voice holds across it.
  - Three breaks need fixing, all in s3-m3-l1:
    - Its guess says module 2 "ended with the weeks when a change stops". Module 2 only announced them.
    - Module 3 never uses module 2's output (the feeling word, the card).
    - Adam's opening is Leo's opening from s3-m1-l1 (a video-app limit found off) under a new name, with no recall.
  - The second writer kept "Before you read on" (four lessons) and the module-1 rule wording.
- **Dialogues.**
  - All speakers exist in the casts, and their ages and lives match s1 and s2.
  - Three dialogues on the pathway repair the same way: the speaker starts again. These are s2-m4-l1 ("Sorry. I started at the wrong end."), s3-m3-l2 line 30 ("I started badly too. Let me say it again.") and s3-m4-l1 line 28 ("Let me start again.").
  - Maya's "delete the app" advice in s3-m3-l2 is Adam's bad turn in s1-m3-l2.
  - Minor findings below.
- **Wording that will not translate.**
  - "The last lesson" in two senses (course-wide).
  - F/R/S.
  - "Hang up a paper".
  - "left alone".
  - "Whether Sara may cope".
  - "kind with you".

## s3-m1-l1

- (line 50) "A 2022 experiment went differently. About 2,000 adults in the United States got a tool to set their own daily limits on some apps, and kept it for 12 weeks. They used those apps 22 minutes a day less on average [...] extra time usually came only after a wait.[^allcott-2022]" The same trial, size, 22 minutes and wait are taught in s2-m2-l1 (line 52) and s1-m2-l3 (line 50). Only "still 19 minutes less in the last week" is new. **Do:** "The limit tool in [a pause or a limit on one app](/courses/set-up-your-phone-and-night/lessons/s2-m2-l1) stayed on the phones for all 12 weeks, and in the last week its users still spent 19 minutes a day less on those apps.[^allcott-2022]"
- (line 56) "A 2024 review found only four studies [...] nobody knows how long a screen habit takes to drop.[^singh-2024]" s1-m4-l2 (line 67) has the same review, numbers and limits. **Do:** "In [seven days of one swap](/courses/see-your-screen-use/lessons/s1-m4-l2) you met the few studies that timed a new habit: about two months in the middle, from 4 to 335 days, and none timed the end of an old one.[^singh-2024]"
- (line 78) "List every change you have made to your screen use, also those that are gone." The reader of s2 arrives with a paper of four set-ups marked "on"/"off" (s2-m4-l3 lines 86-90), and this lesson starts them from memory. **Do:** add to step 1: "If you did the last course, start with the set-ups on the paper from [its last lesson](/courses/set-up-your-phone-and-night/lessons/s2-m4-l3), and mark them again by this rule."
- Minor:
  - (line 72) The course-length paragraph comes after "The next lesson is about his next choice". Move it above line 70.
  - The review (s3-m4-l3 line 24) gives Leo's July rating as 4, which this lesson never shows. Add "His rating: 4." after line 68.
  - (line 115) The option "A break like that never changes anything, so it was wasted." is a strawman. Use "Then do it again for a month, and it will stay."

## s3-m1-l2

- (lines 36-50) The `scale` figure "The claim, and where the pooled results sit". **Do:** remove it. Why:
  - The positions 3, 20 and 75 are ours, but a reader takes them as results.
  - "Full break alone" at 3 and "Break or cut, three analyses" at 20 show cutting ahead of stopping, which line 52 says was not found.
  - `may-2025` (line 32) found the full-break trials not reliable, yet it sits in the group at 20.
  - "The claim as people say it" at 75 measures nothing.
  - If a figure is wanted, use the plan's `compare`, which teaches the choice the goal asks for:
    - Left, "A full break": "A test with an end date"; "Shows what you miss"; "Before day one: what comes back, with which setting".
    - Right, "A lasting cut": "A limit or a set time that stays"; "Keeps what you value"; "A date to look at it again".
- (lines 24, 64) Nour: rename (see above).
- (line 78) "For a break of one week, [the screen-free week chart](/printables/screen-free-week) has seven days of boxes to tick". The printable is "Our screen-free week, a fridge chart for the whole family". It has four fixed habits done "together" (screen-free meal, time outside, devices out of bedrooms, play) and no row for one app. It is a family chart, given to an adult on their own. **Do:** "For a break of one week, draw seven boxes on paper and tick one each day."
- Minor:
  - (line 30) `burnell-2025` and `liu-2025` say one thing in two passages. Merge them: "Two other analyses, of 32 and of 20 trials, took in cutting down as well as stopping. Both found a small gain on average. The first calls it only weak support for restricting social media, and we read its abstract.[^burnell-2025] In the second, single trials ranged from worse to clearly better.[^liu-2025]"
  - (line 17) The option "A full break changes nothing, but a limit works well" is half of what `may-2025` found. Add to the explanation: "No analysis found that a limit works well. The gains were small either way."

## s3-m1-l3

- (lines 26-34) Five columns, with headers like "Notifications at three times" and notes like "Early shift, phone was my alarm". This is wider than a phone. **Do:**
  - Use the headers "Day | Limit | Alerts | Hall".
  - Write Friday's day cell as "Friday: back".
  - Put the notes in one line under the table: "Wednesday: tapped "more time" at 22.10. Thursday: late shift, no ticks. Saturday: early shift, the phone was my alarm."
  - Change line 36 to match: "the word in Friday's line".
- (line 66) "Use the seven rows of [the notice sheet](/printables/notice-sheet), or draw seven rows on paper." The sheet's columns are fixed ("Day and time", "What happened", "What I did or said", "What I noticed"). Step 1 asks for "one change at the top of each column". **Do:** "Draw seven rows on paper." The notice sheet stays in s3-m2-l1, where it fits.
- (line 50) "In a 2025 trial with 787 university students, writing plans, also plans for obstacles, did not reduce total phone time over three weeks. We read the abstract.[^brockmeier-2025]" s1-m4-l2 (line 65) teaches the same trial with the same numbers. **Do:** "For phones, one result is a caution: in the trial from [seven days of one swap](/courses/see-your-screen-use/lessons/s1-m4-l2), written plans did not reduce phone time.[^brockmeier-2025]"
- (lines 52-58) Keep, adjust or drop is defined in full here for the third time on the pathway (s1-m1-l3, s2-m1-l3), and again as if new. **Do:** after line 54 add: "You know the three words from [five evenings with the log](/courses/see-your-screen-use/lessons/s1-m1-l3). For a change, they mean:". Keep the three bullets, since the meaning for a change differs.

## s3-m2-l1

- (line 30) "Two links are better known. A 2023 review of 44 studies, mostly of students and young adults, looked at why people use their phone. Those who use it to manage their mood or to escape more often report problematic phone use.[^mostyn-sullivan-2023]" This is the same passage as s1-m3-l2 (`### What has been studied`). **Do:** "One link you met in [ask what the app gives you](/courses/see-your-screen-use/lessons/s1-m3-l2): people who use the phone to manage their mood or to escape more often report problematic use.[^mostyn-sullivan-2023]" Keep the `augner-2023` sentence, which is new.
- (line 64) In s1-m3-l2, Maya is alone in bed at night and wants her sister. Her need is company, and her other way is a message to her sister. Here, Sara's "lonely" after a call home, met in s3-m2-l3 by a message to her cousin, is that scene again, with no recall. **Do:** before line 64 add: "In the first course you asked [what an app gives you](/courses/see-your-screen-use/lessons/s1-m3-l2), after the session. This lesson looks at the seconds before it, and at whether the screen is the only way."
- (line 36) "Whether Sara may cope with a screen is not in doubt for us." "May" reads as permission, and the sentence is a double negative that will not translate cleanly. **Do:** "Coping with a screen is fine in our view. How Sara does it is worth a look."
- Sara: rename (see above).
- Minor: (line 60) "A no is not a fault. It shows where to look." is the "not X. It is Y." tic and the last line of a paragraph. Use "A no shows where to look."

## s3-m2-l2

- Omar (lines 14, 24, 56, 62), Dani (line 62), Sara (line 14): rename (see above).
- (line 52) "One 2025 trial points the other way for one kind of chatbot. [...] such therapy still needs oversight by clinicians.[^heinz-2025]" With this paragraph the lesson has five sources in 559 words. The paragraph is a second idea: a research-built, supervised therapy chatbot for people with diagnosed conditions, read through a news release. No exercise or check question uses it, and to a lonely reader it reads as a lead to a therapy app. **Do:** cut it, and its source line. If the editor keeps it because the plan names it, use one sentence: "A therapy chatbot that researchers built and supervised, tested with patients, is a different product and says nothing about companion apps.[^heinz-2025]"

## s3-m2-l3

- Sara (lines 14, 24, 33, 37, 58, 68): rename (see above). Ines stays.
- Minor: (line 68) "You can use Sara's words: "Some evenings I feel alone [...]"" fits only a reader whose word is "lonely". Use "You can use Sara's words, with your own feeling in them:".

## s3-m3-l1

- (line 14) "The last module ended with the weeks when a change stops." Module 2 ended with a card for hard feelings, and only announced this module. **Do:** "This module is about the weeks when a change stops."
- (lines 110-115) Check question 3 asks again what the guess asked (guilt or giving up), so it tests a study finding, not the goal. The right answer has the reader say "In two studies [...]" to a friend who feels guilty, which no peer does. The explanation adds a fact the lesson never teaches ("One of them found slightly slower slipping with more self-blame"). **Do:** replace it with:
  - Question: "After a slip a friend says: "I feel so guilty. It is off anyway, so I will leave it until next month." Which part of that would you help her look at first?"
  - Options: [ ] "I feel so guilty", because guilt brings the next slip. / [x] "It is off anyway", because it closes the matter. / [ ] "Next month", because a clean date is the best start.
  - Explanation: "In the smoking studies, guilt after a slip mostly did not predict a return, and giving up did. "It is off anyway" ends the change, and a next step answers it. A date can still be one option."
  - Cut the two footnote markers in the explanation.
- (line 29) "Adam's Monday was a slip. Ten days later it is a return, and he remembers no decision in between." Adam's scene is Leo's from the first lesson under another name. **Do:** after it add: "Leo's limit in [the first lesson](/courses/keep-your-changes-going/lessons/s3-m1-l1) was a return too, and he could not say when it began. Adam can." This bridges the two halves.
- (line 69) "We would expect two kinds: a hard week, and a changed routine [...]" Module 2's output is never used. **Do:** "We would expect a hard week, a changed routine such as a new shift, a journey or guests at home, or a feeling like the one you named in [the last module](/courses/keep-your-changes-going/lessons/s3-m2-l1)."
- (line 43) "In our view the bad feeling can be left alone." This is an idiom, and it can read as "ignore how you feel". **Do:** "In our view you do not need to fight the bad feeling."
- Minor: the guess explanation (line 19) gives away the whole evidence passage. Shorten it to: "The lesson shows what two studies of smoking found, and why the question is open."

## s3-m3-l2

- Minor:
  - (line 56) "In the 1996 study of the last lesson, people who tried to put things right after a slip were less likely to slip again that day. They were quitting smoking, and we read the abstract.[^shiffman-1996]" The finding appears in all three lessons of the module. Here it supports telling someone, which it did not test. Cut the two sentences and the source line, and change "Two findings come near." to "One finding comes near."
  - (lines 52, 71) "kind with you" should be "kind to you".
  - (lines 28-30) The repair is the speaker starting again, as in s2-m4-l1 and s3-m4-l1. To vary it, let the listener repair. Line 29: "**Maya:** No, wait. Sorry. What happened?" Line 30: cut "I started badly too. Let me say it again." Line 40, last sentence: "Maya's question gives her a second start."

## s3-m3-l3

- (lines 24-32, 64) Two things here are s1-m4-l2's:
  - A smaller version for hard days, marked with a half tick (s1-m4-l2's figure step 3, Try it steps 2 and 5).
  - The rule "a way to decide in advance [...] we promise no drop in phone time".
  - Line 64 states both as new: "The versions are a way to decide in advance, on a calm day, what a hard day will look like. They are no proven method."

  **Do:** replace those two sentences with: "Your if-then line in [seven days of one swap](/courses/see-your-screen-use/lessons/s1-m4-l2) already had a smaller version for hard days and a half tick, and it was a way to decide in advance, no proven method. Two things are new: the restart version, so that no day is blank, and a reduced day that counts as kept." In the same paragraph, point the `brockmeier-2025` link to s1-m4-l2 (its home), not s3-m1-l3.
- (lines 44-58) The `scale` figure's positions (15, 55, 100) are ours, and they say what the table at lines 26-30 already says. It is the course's second scale with positions of our own. **Do:** remove it.
- (lines 26-36, 90, 97, 104-113; `course.yml` line 72) F, R and S. "S" stands for "restart" only because R is taken in English. In fr, es, ar and fa the letters will not match the words, and ar and fa have no Latin letters. **Do:** add a note for translators to the record and to `_cast.md` (standing rule "Full, reduced, restart"): "The three marks are the first letters of the three version names in the target language, chosen to differ; change them in the lesson, the check questions, s3-m4-l3 question 3 and `course.yml`." The other option is marks that travel, as in s1-m4-l2: a tick, a half tick, a dot.
- Minor: the guess (lines 14-20) asks about the reduced version, which an s1 reader already knows. After the recall, consider a guess about the restart version, and keep the Thursday question at line 38.

## s3-m4-l1

- (lines 38-55) Two of "Four moves" are s2-m4-l1's moves, made there by the same Maya with her manager:
  - "Propose a trial: one shared time, one place for the phones, one day to look again" matches s2's "Propose a time and a route" with "five evenings, and talk again next Friday".
  - "Take a no as final" matches s2's "Take the no that comes, and set a test".
  - The standard's `skill` shape names two or three moves. Here there are four, and two are recalls.

  **Do:** after line 40 add: "Maya has done half of this before, with her manager in [agree when work and study messages stop](/courses/set-up-your-phone-and-night/lessons/s2-m4-l1): propose a test with a day to talk, and take the no. At home, among equals, two moves are new: own your part ("mine too"), and ask what the other would try." Reduce the `steps` figure to those two moves, or caption it "The second and fourth moves come from the last course."
- Minor: in s1-m4-l2, Adam put his own phone on the shelf at meals, with seven boxes headed "Meals". Here it lies by his plate with no word about it. At line 24 add: "Adam's own rule for meals, from the spring, has faded."

## s3-m4-l2

- (lines 26-32) Five columns, with sentence notes such as "Ali's phone rang. It was his sister, and he took the call." This is wider than a phone. **Do:** drop the Note column. Under the table write: "Tuesday: Ali's sister called, and he took the call. Thursday: Ali was out, and Adam waited for a delivery. Sunday: they sat for forty minutes."
- (lines 57, 63, 111) "the surveys of the last lesson" (the previous lesson), "The last lesson asks for the two lines" (the final lesson) and "[The last lesson](.../s3-m4-l1)" (the previous lesson). A reader and a translator cannot tell which is meant. The same happens course-wide: s3-m1-l2 lines 14, 58, 78, 100; s3-m2-l1 lines 109, 111; s3-m2-l2 lines 14, 100; s3-m3-l1 line 86; s3-m3-l2 lines 14, 56, 66. **Do:** use "the previous lesson" for the one before and "the final lesson of the course" for s3-m4-l3, everywhere. Here: line 63 "The final lesson of the course asks [...]", and lines 57 and 111 "the previous lesson".
- (line 71) "Hang up a paper" is a phrasal verb that also means ending a call. **Do:** "Put a sheet of paper on the wall".
- Minor: (line 57) Use "The studies in the previous lesson were mostly single surveys of couples." Change "no result for the relationship" to "no result for how you get on".

## s3-m4-l3

- (lines 28-35) "say aloud one thing you did in each module", and a table "What you did" that lists the exercises. This summarises the plan, not what the lessons showed. **Do:** change line 28 to: "Before you read the table, say aloud, for each module, one thing you did and one thing it showed you. Then compare." Retitle the second column "What it showed", with these rows:
  - **Why changes fade:** "Use rose again within weeks after a programme ended. A full break did no better than a lasting cut. After a missed day, the next tick is what counts."
  - **When the screen covers something else:** "A long session can start seconds after a hard feeling. A chatbot eased loneliness for minutes and does not replace a person. With three options, the screen became one of them."
  - **Slipping back and starting again:** "A slip is one time, and a return is a change that no longer stands. The thought to catch is the one that gives up. A reduced or a restart day keeps the way back short."
  - **Other people and the long run:** "Among adults a rule is proposed, includes you, and ends at another adult's no."
- (line 39) "A reduced day counts as a day kept." The first count (s3-m1-l1) had no reduced days. This makes the second count easier, and lines 48-55 and question 5 compare the two. **Do:** "A reduced day counts as a day kept. Your first count had no reduced days, so write "(reduced)" after any change that stands only because of them."
- (line 87) Nour: rename (see above).
- Minor:
  - (line 59) The s2 reader wrote one date to look again (s2-m4-l3 line 90). Add: "At the end of the last course you wrote one date to look again. This course ends with two."
  - (line 63) "In our view a change lasts longer when someone looks at it again on a fixed day, and you can be that person." This is a punchline at the end of a section. Use "In our view a change lasts longer when someone looks at it again on a fixed day. You can do that yourself."

## The course as a whole

- **Does each lesson build on the last?** Mostly yes. Each lesson names the next, and every experiment uses its module. The weak point is the seam (s3-m3-l1, above). Leo carries module 1 and the review, Adam carries modules 3 and 4, and module 2 feeds nothing forward until the review.
- **Ideas taught twice.** Inside s3, each idea has one home, except `shiffman-1996`, which appears in all three lessons of module 3. Across the pathway there are seven repeats, each listed above. Each fix is one sentence and a link. s3 is the home of the rebound (s3-m1-l1). s2-m4-l3 holds the copy.
- **Does the first lesson pay off alone?** Yes: a count, a rating, and a reason to keep what stands.
- **"Before you read on"** opens a task in four lessons (s3-m1-l3 line 36, s3-m2-l3 line 33, s3-m3-l3 line 38, s3-m4-l2 line 34). The handover asked the second half to vary it. Minor: in s3-m4-l2, use "Guess first what each of the three will say on Sunday: keep, adjust or drop."
- **Threes.** Module 3 runs three lines, then three sentences, then three versions. Add the three questions of s3-m2-l1 and s3-m4-l2 and the three options of s3-m2-l3. Minor: in s3-m4-l2 make the sitting two questions ("What did I notice, and what did it cost me?" then "Keep, adjust or drop?").
- **The help rule** uses different words in each course of the pathway: "friends" (s1), "your friendships" (s2), "relationships" (s3). This is for the editor and the safety checker. It is not a design failure.
