# y2: design check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y2-m1-l1 | fail | baefdf5f1178fe3f | An Android reader gets no step that sets three times; the goal cannot be reached on most phones |
| y2-m1-l2 | pass | 1552ef74ce3c33ed | Check 1's right answer is the same sentence the reader has already seen three times |
| y2-m1-l3 | fail | 28e8846bfa461f2d | Keep, adjust or drop is taught again in full; its home is y1-m1-l3 |
| y2-m2-l1 | fail | 21db58b5d38d4b46 | Links the sleep tool, which scores night mode off as a risk and tells the reader to turn it on |
| y2-m2-l2 | pass | ef0ac2e45c32efa9 | The figure repeats the numbered steps under it word for word |
| y2-m2-l3 | fail | 6cf4a83ad71a58f4 | The printed notice sheet does not have Nour's four columns and has no place for the morning number |
| y2-m3-l1 | pass | 0acbca7a71f80bfb | Repeats y1-m2-l2's platform passage without a link |
| y2-m3-l2 | pass | 80f21f4b665d281d | The Common Sense paragraph is not needed for the three rules |
| y2-m3-l3 | pass | 9fc5d5b0c5bdd02c | Counts from "day 1" where module 1 counts from "day 0" |
| y2-m4-l1 | fail | 2dc8f91a72d4ab4b | Links a set of cards written for a worried adult as "more first sentences" for a teenager's request |
| y2-m4-l2 | pass | 07610b522931f5ee | Mentions the if-then plan (y1-m4-l2) without a link, and the figure repeats Try it |
| y2-m4-l3 | fail | da620acc5167c952 | Copies the scene and sentences of y1's review, gives the recall away straight after asking for it, and calls the same day both "Monday" and "Sunday" |

## y2-m1-l1

- (line 37) "Android's help page describes no such summary. ... The nearest tool there is a mode such as Do Not Disturb. It silences the phone for the hours you set, and you choose which people and apps still get through." Most readers in the five markets use Android. Nothing here tells them which hours to set, so an Android user cannot do step 1 or step 2 in ten minutes. Card `google-2026-android-modes-help` supports a scheduled mode. **Do:** add after it: "On such a phone, turn your three times into quiet hours. Set the mode to run on a schedule between your times, for example from 16.15 to 19.00, and allow calls from the people you live with. At each of your times, open your notifications yourself."
- (line 122) "An adult you trust can be a parent or a carer, an aunt or an uncle, a grandparent, a teacher or a school nurse." The y1 reader already chose an adult and an opening sentence in y1-m4-l1, and nothing in y2 links to it. **Do:** add: "If you took the first course, that is [the adult you chose there](/courses/see-what-your-phone-does/lessons/y1-m4-l1)." Keep the list for readers who are new.
- Minor: (line 24) "It is 17.20. ... Between 16.30 and 18.30 it lights up 61 times". At 17.20, 18.30 has not happened yet. **Do:** "It is 18.30. ... Since 16.30 it has lit up 61 times."
- Minor: (line 111, check 3) "The three times are the same as the ones my best friend chose." This option is a strawman. **Do:** "Three times spread evenly over the day: 8.00, 13.00 and 18.00." The explanation already covers a time in the middle of a class.

## y2-m1-l2

- Minor: (lines 101 to 106) Check 1's right answer, "I mute the chat during homework. I answer at seven. Call me if it is urgent.", is word for word the right answer of the guess and the example in Try it. It tests recognition of one string. **Do:** make the right option a different sentence with the three parts, for example "My phone is quiet during training. I read messages at eight. Ring me if it cannot wait."
- Minor: (line 53) "She says what Maya can count on." This is a punchline as the last line of a section, and it uses a phrasal verb. **Do:** cut the sentence.
- Minor: (line 111, check 2) "Leave the group for now, and ask to be added again in the holidays." A strawman. **Do:** "Mute it for always, and read it once each evening."

## y2-m1-l3

- (lines 59 to 67) "### Day 7: keep, adjust or drop / Every experiment in this course ends with the same three choices." with three bullets and "All three are results". This copies the home of the idea, y1-m1-l3 ("Every experiment in this course ends with these three choices", same bullets, "All three are results"). Rule 7. **Do:** replace the heading and bullets with one sentence and a link, and keep only the one new criterion: "On day 7, decide as in [the first course](/courses/see-what-your-phone-does/lessons/y1-m1-l3): keep, adjust or drop. A setting that you lifted on most evenings is one to adjust, and a setting that cost you a message from home is one to drop." Then keep line 69 (Dani). Later y2 lessons that link "the experiment of the first module" (y2-m2-l3 line 48, y2-m3-l3 line 58, y2-m4-l2 line 68, y2-m4-l3 line 73) then point to this one sentence. That works, or point them at y1-m1-l3.
- (line 89) "If that fails: I have lifted the limit on three evenings. Then I switch to the grey screen for the rest of the week, and I keep marking." Switching the setting halfway through breaks the method the lesson just taught: one setting, the one number it can move, read on day 0 and day 7 (the grey screen's number is a different one). The lesson also says that a cross is a result. **Do:** "If that fails: I have lifted the limit on three evenings. Then I keep the limit, I keep marking with the hour, and on day 7 I adjust."
- (lines 30 to 34) The table "What three settings did in studies" has three columns of full sentences ("About 2,000 adults in the United States used the limited apps 22 minutes a day less, over 12 weeks"). That is too wide for a phone. **Do:** turn it into three short paragraphs with a bold lead ("**Three delivery times.** ... Weak point: ..."). Keep the second table, which is short.

## y2-m2-l1

- (line 70) "If you want a picture of your evening first, [the sleep and screens check](/tools/sleep-risk-calculator) shows the gap between your last screen and your bedtime." The tool adds 10 risk points when "Night mode or blue-light filter" is off and gives the tip "Turn on night mode so it starts by itself every evening" (`src/lib/sleep-risk.ts` lines 136 and 173 in curosee.com; `messages/en.json` `toolSleepRisk.result.tips.nightMode`). That contradicts y1-m2-l1, which this lesson links, and "Never claim" 6. The tool also asks "Who is this for? Me / My child", a parent's frame. **Do:** cut the sentence. Report the tool to the editor.
- (lines 68 to 74, Try it) The y1 review says this course "starts from two papers that you already have: your three nights" (y1-m4-l3 line 79). Nour reads hers in the scene (line 24), but the reader is never asked to read theirs. **Do:** start step 1 with: "If you have your three nights from the first course, read them first, and circle the latest night." Then: "On paper, write three lines: ..."
- Minor: (line 39) "so she draws her line at the bed". This is an idiom. **Do:** "so for her the limit is the bed".
- Minor, for the safety checker: (line 111) "If you sleep badly on most nights" puts a frequency before asking for help, which `docs/help-wording.md` forbids. (line 113) This is the writer's own sentence about a friend. The writers' handover flags both.

## y2-m2-l2

- Minor: (lines 38 to 51) The `steps` figure (Prepare, Silence, Block, Break, with notes) is repeated in the numbered list under it (lines 53 to 56), with the same content. It teaches nothing the list does not. **Do:** remove the figure, or cut the list to the details the figure lacks (Nour's 30 and 10 minutes, "Tell them: I am studying until six").

## y2-m2-l3

- (line 64) "Print [the notice sheet](/printables/notice-sheet), or draw it on paper: four columns, as in Nour's table". The printed sheet's columns are "Day and time / What happened / What I did or said / What I noticed" (`messages/en.json` `print.printables.noticeSheet.columns`). It has no column for the time the phone went to its place and none for the morning number. A reader who prints it cannot copy Nour. **Do:** "Draw Nour's four columns on paper, or print [the notice sheet](/printables/notice-sheet) and use it this way: the time your phone went to its place under 'Day and time', what was going on under 'What happened', and your morning number under 'What I noticed'."
- Minor: (lines 24 and 36 to 46) The page looks like y1-m2-l1's three nights: the same Nour, the same four columns ending in "Morning, from 0 to 10", and a late night caused by the class group again. Line 24 names the difference ("changed nothing. This week she tests a plan."). **Do:** give Nour's broken night a cause that is not the class group, for example "Series finale. Watched the second episode in bed". The planned time already tells it apart from y1.
- Minor, for the safety checker: (line 90) "If you sleep badly on most nights" and (line 105) "if you sleep badly on most of them" both put a frequency before help.

## y2-m3-l1

- Minor: (line 30) "In the first course you read two platforms' own descriptions. Instagram wrote ... TikTok wrote ..." These two sentences repeat y1-m2-l2 line 46 almost word for word, and there is no link. **Do:** "In [the first course](/courses/see-what-your-phone-does/lessons/y1-m2-l2) you read that two platforms count a pause on a post, or a finished video, as interest.[^instagram-2023-ranking-explained][^tiktok-2020-for-you-recommendations]"
- Minor: (line 103, check 3) "Nothing. The feed will fill the gap with something better by itself." A strawman. **Do:** "Remove the same three again tomorrow, to make sure they stay out."
- Minor: (line 106) "'Out' tells the feed what to leave. 'In' tells it what you came for." A punchline pair to close the explanation. **Do:** cut both sentences.

## y2-m3-l2

- Minor: (line 44) The Common Sense paragraph (a press release, staff tests, two company names) is not needed for the three rules. The APA advisory in line 42 already carries the crisis point. With it, the lesson is near the 650-word limit and has six sources for a 13-year-old reader. **Do:** cut the paragraph and its two footnotes.
- Minor: (line 82) "write what goes to a person, and name the person." **Do:** add "If you took the first course, start with [the adult you chose there](/courses/see-what-your-phone-does/lessons/y1-m4-l1)."

## y2-m3-l3

- Minor: (lines 28 and 72) "That is day 1" and "**Day 1.**" Module 1 counts the before-reading as "day 0" (y2-m1-l3 line 42), and so does y1. **Do:** "That is day 0", and "**Day 0.** Before your first edit, scroll ..." Do the same in y2-m4-l2 line 99 ("from day 1").
- Minor: (lines 58 to 62) Keep, adjust and drop get their own criteria a third time in the pathway. The criteria are specific to the feed, which is acceptable. **Do:** merge them into one sentence after the link: "Keep if the count moved your way; adjust if it did not, by entering through search or the accounts you follow; drop if the editing made you watch more."
- Minor: (line 54) "up", "the same" or "down" is y1-m2-l2's mark. **Do:** add "as in the first course".

## y2-m4-l1

- (line 74) "[The conversation starters](/printables/conversation-starters) hold more first sentences." That set is the supporter persona's pocket aid H1, "Opening the conversation": cards for an adult worried about someone ("You seem low on energy lately. How are you, really?", "Shall we look for support together?"). They are the wrong voice and the wrong purpose for a teenager asking a parent to change a rule. **Do:** cut the sentence.
- Minor: (line 76) "[The blank family agreement](/print/family-agreement-blank) has a line for the review date". That printable says "Fill it in together, sign it and stick it on the fridge" and "we tell a grown-up". It also comes with rules already filled in ("Phones and tablets charge outside bedrooms at night"). It is for a parent and a young child, the same reason the handover gave for not linking the bedtime chart. **Do:** "write the trial and the date on a paper where you both see them."
- Minor: (line 52) "A rule that you go round in secret costs you what your next request depends on: that your parent can believe your offer." It closes a section as a punchline and sounds like a parent. The same point comes back in check 3 (line 105) and in y2-m4-l2 check 3 (line 109), so it is made three times. "Go round" is a phrasal verb. **Do:** cut line 52. Keep check 3.
- Minor: (line 26) "Only I hand mine in at nine." This is a phrasal verb. **Do:** "Only I give mine up at nine."

## y2-m4-l2

- Minor: (line 37) "If-then plans are little tested for phones." The home of the if-then plan is y1-m4-l2, which already has this caution ("we do not promise a lower total"). **Do:** "Your first move is an if-then plan, as in [the first course](/courses/see-what-your-phone-does/lessons/y1-m4-l2). In one trial ..."
- Minor: (lines 39 to 54) The `steps` figure lists the five Try it steps (lines 76 to 80), and y1-m4-l2 has a steps figure that ends the same way. **Do:** remove the figure.
- Minor: (line 58) "So look at what your evening lost: sleep, homework, or time with friends or family." The exercise never asks for this, so the paragraph is not tied to the goal. **Do:** add it to the line in Try it step 4: "the time, what came just before, and what the evening lost". Or cut lines 58 and 59 and keep the gaming disorder paragraph (line 60).
- Minor: (line 64) Omar's adjustment ("before the first match he tells his friends") is step 2 of the lesson's own method ("Say it"). It reads as a step he skipped, not as an adjustment. **Do:** "His lines say 'my friend wanted a rematch'. He had said his end point only to himself. On his review date he says it to his friends before the first match."

## y2-m4-l3

- (lines 24, 28, 63, 67, 75 and 143) The review copies y1-m4-l3. Both open the same way: "It is N weeks after ... Lina, who is 15, takes the paper from the first lesson out of a/her drawer". Several sentences are the same: "Lay out your papers from this course. Before you read on, say aloud ...", "She reads the lines one by one.", "Whether this is enough is Lina's to judge, and yours on your own paper. Two days are a small base. That is the reason for a third ...", "Looking closely at your own ... can leave you more worried than before." A reader who takes the pathway in order meets the same scene and the same sentences twice. **Do:** give the scene to someone other than Lina, or to Lina in a different moment, for example "It is 16.00 on a school day, four weeks after the history essay. Lina's second delivery arrives, and she counts it." Rewrite the four copied sentences.
- (line 52) "Module 1 gave her the three times, ... Module 4 gave her a request in four parts, and a rule with an end point." Line 28 asks the reader to recall from memory. This paragraph then gives the whole list, and the figure has already shown most of it. That is a review that summarises the plan. **Do:** cut line 52. The figure and the five check questions already do the recall.
- (lines 65 and 67) "The seven fewer may be that game, or an ordinary Monday." and "It may be her night plan, or a calm Sunday." Both lines are about yesterday and last night, so they are the same day. The first paper was also a school day (the essay), so a Sunday against a school day is a poor comparison. **Do:** make both a school day: "or an ordinary Tuesday" and "or a quiet Tuesday evening".
- Minor: (line 60) 88 notifications for the whole day sits oddly beside the 61 that arrived in two hours in y2-m1-l1 (line 24). **Do:** use about 140 for the first measure and 131 for the second, and change the same numbers in `_cast.md`.

## Course as a whole

- **Ideas from y1, and y1's papers.** The task was: an idea whose home is y1 gets one sentence of recall and a link, and y2 starts from the papers y1's review tells the reader to bring (y1-m4-l3 line 79: "your three nights and your list 'leaves me worse'"). The list is used well (y2-m3-l1 line 24 and Try it step 2). The three nights reach Nour but not the reader (y2-m2-l1). Keep, adjust or drop is taught again in full (y2-m1-l3). The adult chosen in y1-m4-l1 is never named or linked anywhere in y2, although six lessons ask the reader to tell "an adult you trust". The if-then plan, the platform passage and the up/same/down mark come back without links (all minor). The review is a copy of y1's review. Fixes are listed above.
- **Site resources.** Three links point at things that do not fit. The sleep tool advises night mode (y2-m2-l1). The conversation starters are the supporter persona's cards (y2-m4-l1). The notice sheet's columns do not match the page the lesson asks for (y2-m2-l3). The family agreement is a parent-and-young-child sheet (minor).
- **Seam between the writers (end of module 2, start of module 3).** The content hand-off works: y2-m2-l3 line 58 announces the feed, and y2-m3-l1 opens with y1's list. Four things change at the seam. (1) The fixed sentence for a teenager about themselves is in every Get help of modules 3 and 4 and in none of modules 1 and 2, including the free module, where `docs/help-wording.md` asks for it at least once. The handover flags this, and it still has to be fixed (safety). (2) Day numbering moves from "day 0" (m1-l3) to "day 1" (m3-l3, m4-l2). (3) Module 2 puts "on most nights" before asking for help, while modules 3 and 4 do not (safety). (4) Module 3 is denser in sources per paragraph (y2-m3-l1 line 32, y2-m3-l2 lines 32 to 44). The voice is otherwise even.
- **Register.** Direct and respectful throughout, with no slang, no "your generation" and no counsellor's phrases outside the chatbot's own lines. The one lapse is the moral about secret workarounds, made three times (y2-m4-l1 line 52, check 3; y2-m4-l2 check 3).
- **Dialogues with parents.** y2-m4-l1 sounds like a real mother and a real 14-year-old: "I am not the mother of everyone in your team." Sara's wrong turn ("everyone") is repaired by Sara herself. The good request still gets a no, the question after the no gets a condition, and "Ask me then. I promise nothing." stands. Try it and "If that fails" keep the second no final. y2-m4-l2 has no parent dialogue, which is right for an experiment. Its check 3 keeps the review date the parent's decision.
- **Settings lessons concrete enough?** y2-m1-l2, y2-m2-l1, y2-m2-l2 and y2-m3-l1 can be done by a 14-year-old in ten minutes. y2-m1-l3 ("search your phone's settings for 'limit' or 'timer', 'grey' or 'colour'") is enough. y2-m1-l1 is not, on Android (see above).
- **y2-m4-l1 length.** About 600 words in `## Lesson`. Everything is needed for the goal except line 52.
- **Review.** It is honest that the count barely moves (guess, line 65, check 1), and it repeats both lines of the first measure in lesson 1's exact words, with the paper tally kept (lines 85 to 92). It fails only on the points above.
- **Translation.** No dashes, emojis or slang. Phrasal verbs and idioms to replace are listed by line (count on, draws her line, go round, hand mine in). The quoted interface words ("Scheduled Summary", "Do Not Disturb", "not interested", "mute", "grey", "timer") are menu labels that translators cannot check. y2-m1-l1 says "names and menus differ by phone and by language". **Do:** add that sentence to y2-m1-l3 Try it step 1 and to y2-m3-l1 line 77.

## Across courses: names (for the editor; y3 must change, not y2)

y2 matches y1 for Lina (15, mother and younger brother), Maya (16), Nour (17, exam year, sister 11), Leo (13, father and older sister), Omar (15, father) and Dani (16). One small mismatch is in y2's own record: `reviews/y2/_cast.md` says Sara "lives with her mother", while y1 has "her parents". The lesson text does not contradict y1, so fix only the cast file.

y3 (`reviews/y3/_cast.md`) breaks the carry-over:

- Sara is an adult and Lina's mother in y3-m2-l2. In y1 and y2 Sara is 14 and asks her own mother for 22.00.
- Nour is 16 in y3, and 17 in y1 and y2.
- Ines is Maya's aunt in y3, and her cousin aged 24 in y1.
- Leo is 14 in y3, and 13 in y1 and y2.
- Adam lives with his mother in y3, and with his parents and grandmother in y1.
- Dani is 17 in y3 and the boy who asks Maya for a picture. In y1 and y2 he is 16 and a sympathetic figure.

**Do (in y3):** leave Lina's mother unnamed. Make Nour 17. Make Ines Maya's cousin. Keep Leo at 13 or say a year has passed. Either keep Adam's family or say why it changed. Give the boy who asks for a picture a name that is not used in y1 or y2.
