# p3: design check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p3-m1-l1 | fail | 8787ea36173513f7 | The under-6 line sends the parent to `/printables/conversation-starters`, a supporter set for teenagers and adults ("Shall we have a coffee or tea this week?") |
| p3-m1-l2 | pass | 92350522a6eea2aa | Minor: "this course never takes a device" links to the first course |
| p3-m1-l3 | pass | 7f337171b11f46b4 | Minor: "keep, adjust or drop" is presented as this course's own, and its home is `p1-m1-l4` |
| p3-m2-l1 | pass | 112bc4d052ffcb14 | Minor: two different "five steps" in one exercise |
| p3-m2-l2 | fail | b3555c23a6b493e9 | Help first is still missing (flagged in `_handover.md`, still a finding), and its guess becomes the help block's answer. Contact from an adult, with no threat yet, has no home, although five lessons and the review send the reader to "the steps" for it |
| p3-m2-l3 | pass | c08520d0af87d0f9 | Minor: the takeaway's third fact is not the goal's third fact |
| p3-m2-l4 | fail | 3764fb0433da3856 | An experiment with nothing noted on paper. The day-5 decision rests on memory |
| p3-m3-l1 | fail | 1fe48906fe036d88 | Re-teaches `p2-m4-l2` (carter-2016, the same paragraph, the same numbers). The seam: the only module opener that recalls nothing from the module before |
| p3-m3-l2 | pass | ed4022f3c874df3e | Minor: check question 2 tests the evidence passage, not the goal |
| p3-m3-l3 | pass | 19ed09a92caabd27 | Minor: the table is four columns wide on a phone, and its "Night" column holds days, while on the screen map "Night" is a slot |
| p3-m4-l1 | pass | 11f85bde6fc29a68 | Minor: APA 2023 on monitoring by age is taught in `p2-m2-l1`, and it is repeated here without a link |
| p3-m4-l2 | fail | f20a9db9baccb08c | "step in the same day" (three times). The standard and the printed notice sheet, which is in the child's hands, both say "step in at once" |
| p3-m4-l3 | fail | 9e153cc82fed7c7c | 1,231 words to read (6.2 minutes; 6 is the limit, flagged in `_handover.md`). The recall is one prompt for the whole course before a table that gives the answers. It does not use p2's check-in or p2's 30-day and 60-day counts |

## p3-m1-l1

- (line 100) "With a child under about 6, ask about something you can both see. More questions are in [the conversation starters](/printables/conversation-starters)." That set is the supporter pocket aid (`persona: supporter`, ages 13-17 and adults). Its cards include "Shall we have a coffee or tea this week?" and "You seem low on energy lately". It does not fit a parent of a young child. The parent set for talk is `connection-first` (ages 3 to 17: "Story time", "Three small questions", "Walk and talk"). **Do:** "With a child under about 6, ask about something you can both see. More ideas are in [Connection first](/printables/connection-first)." (`p1-m1-l2` line 79 makes the same link. Tell the lead.)
- Minor: (line 26) "In the first course you asked your child to show you the best part of an app." This is the only recall of the earlier courses in the module, and it is good. Nothing from p2 is recalled before module 3, which is fine.

## p3-m1-l2

Minor:
- (line 26) "[this course never takes a device out of a child's hands](/courses/see-screens-in-your-family/lessons/p1-m1-l1)". The link goes to the first course. **Do:** "[as in the first course, nobody takes a device out of a child's hands](/courses/see-screens-in-your-family/lessons/p1-m1-l1)".
- (line 14) "Which sentence puts it right this morning?" The lesson teaches "not in the same hour", and its model repair comes at 18.30. **Do:** "this morning" → "today".

## p3-m1-l3

Minor:
- (line 57) "The same three choices close each week-long task of this course." The three choices are explained in full in `p1-m1-l4` (and again in `p2-m1-l3`). The bullets here apply them to the daily question, which is right. **Do:** "The same three choices as in [the first course](/courses/see-screens-in-your-family/lessons/p1-m1-l4) close each week-long task of this course."

## p3-m2-l1

Minor:
- (lines 90, 96) "take the five steps of this lesson today" and "with [the five steps of the repair]". One exercise has two different "five steps". A tired reader cannot tell them apart. **Do:** line 90: "If your child tells you something now, listen, save, report, block and tell the school as above, today."

## p3-m2-l2

- (lines 119-127, help first) `_handover.md` already flags this, and it is still a finding. A parent may open this lesson at 23.10, in the middle of it. Move `## Get help` before `## Your guess`, and write what to do now in four short sentences: "Stay with your child, and tell them that it is not their fault. Nobody answers, pays or deletes anything, and nobody copies the picture. Write down the account names, the dates and the threat. Report the account, and go to the police or the child-protection service of your country tonight." Then put the danger sentence and the parent sentence, copied as they are. Line 123, about a person at home, stays in the lesson's bullet "Your child begs you to tell nobody" (line 65), which already says where to start when the police are not safe. The safety checker owns the final wording.
- (lines 12-20) The guess. Once the help block comes first, the right answer ("This is not your fault...") has been given to the reader one screen earlier. The guess also shows "We pay, and then it is over" to a parent who may be reading in panic. It cannot be dropped: `docs/format.md` requires a guess in a `setup` lesson, and only a change to the format would allow none. Make it the guess of a reader on a calm day, about the lesson's goal (the card). **Do:**

  ```markdown
  ## Your guess

  If tonight is a calm night, this lesson is for preparing. What helps most on the night it happens?

  - [ ] Knowing how this kind of blackmail works, so that you can judge how real the threat is.
  - [x] A card at home with the steps and where you report, written before you need it.
  - [ ] A rule that your child shows you every new contact online.

  > On that night, a deadline and fear make it hard to think. A card written on a calm day tells you what to do and where to report. That a card helps is our view. Checking every contact is watching, and it makes telling harder.
  ```

  The question about the first sentence then lives in `p3-m2-l4`, check question 2, where it becomes retrieval.
- (after line 66, "When it does not go to plan") Contact from an adult, with no threat yet, is part of what this module promises ("contact from adults"). It has no home. Yet `p3-m1-l1`, `p3-m1-l3`, `p3-m2-l1`, `p3-m2-l4` and `p3-m4-l2` send the reader to "the steps" for "an adult who asks for pictures or secrets", and `p3-m4-l3`, check question 2, tests it. This is also the case most likely for the parent of a 6-year-old ("someone in a game asked..."). **Do:** add a bullet: "- **An adult asks your child for pictures or secrets, and there is no threat yet.** The first sentence and the same steps apply: no reply, nothing sent, nothing deleted, no copy, a report, and the police or the child-protection service the same day." Cite the card that says so (NCMEC or CEOP cover enticement, if their cards hold it; the sources checker confirms). If no card holds it, mark the bullet as our view.

Minor:
- (line 72) "Laws about such pictures differ by country. Asking for help is the right step." The second sentence is a closing line, and the first sends nobody to the rules of their own country (standard, Safety). **Do:** "Laws about such pictures differ by country. The police or the child-protection service of your country can tell you what applies."
- (line 70) Take It Down: "Your child uses it on their own device". For a young child, the parent does it. **Do:** add "With a young child, you do it together."

## p3-m2-l3

Minor:
- (line 98) "it is a program, it tends to agree, and a bad day needs a person." The goal (line 6) and the lesson (line 44) teach "it cannot be relied on in a crisis". The reader is asked to say three facts, so the words should be the same each time. **Do:** "Ask to be shown one chat, and say three facts: it is a program, it tends to agree, and in a crisis it cannot be relied on."
- Label: the action taught (ask to be shown a chat, say three facts) is ours, and line 50 says so. By the standard's label rule this makes the lesson `view`. This is for the sources checker to decide.

## p3-m2-l4

- (lines 69-76, `## Try it`) An `experiment` says how to note it on paper (standard, "Six lesson formats"; rubric 5, "tracking on paper"). This one keeps no note at all, and the decision on day 5 (line 63) rests on memory. **Do:** add a step after step 2: "After each card, write on its back the day and one word: pass, short or longer. Write nothing of what your child said. Your child may read it." Then on day 5 (line 63): "Read the backs of the cards together. Ask: ..."

Minor:
- (line 76) The exception restates five of the six steps in four sentences. The recall can be shorter and keep what cannot wait: "Thank your child, and leave the phone with them. If someone threatens your child, or an adult has asked for pictures or secrets, answer nothing, delete nothing and copy no picture, and take [the six steps](/courses/keep-going-with-screens/lessons/p3-m2-l2) today." (Safety decides.)
- (lines 93-98) Check question 2 repeats the guess of `p3-m2-l2` with the same two wrong options. If that guess changes as asked above, keep this question: it becomes the retrieval of the first sentence.

## p3-m3-l1

- (line 46) "A 2016 review, which we read as its abstract, pooled 20 studies of 125,198 children aged 6 to 19. Children with a phone or tablet in the place where they slept..." This is `p2-m4-l2` line 68, nearly word for word. Its home is p2 (rule 7). **Do:** "That the one rule should be about nights is our view too. In [the second course](/courses/set-up-screens-at-home/lessons/p2-m4-l2) you met the link between a device where a child sleeps and too little sleep, from studies that cannot show cause.[^carter-2016]"
- (line 14, the seam) Every other module opener recalls the module before it (`p3-m2-l1` line 14, `p3-m4-l1` line 14). This one starts in a new family with no bridge, at the point where the second writer takes over. **Do:** start the guess with: "The last module prepared your child to tell you about trouble. Other adults look after your child too." Then keep the question.

## p3-m3-l2

Minor:
- (lines 91-96) Check question 2 ("Screens gave him ADHD") tests the evidence passage, not the goal (the three changes). **Do:** replace it with a question on change 3: "On Thursday you decide to move Leo's screen time from 17.00 to 16.00 on Saturday. What else changes this week? (x) Nothing else: you show him the new card on Friday. / The hour and the number of episodes, so it is all new at once. / You tell him on Saturday at 15.55." The reply to the relative stays in the lesson.
- (lines 58, 127) "which we read as a news release", while the card line says "Read as the abstract". For the sources checker.
- With a teenager who finds stopping much harder, a card with drawings may not fit. **Do:** add to step 2 (line 71): "A teenager writes their own lines, on paper or as a note on the phone."

## p3-m3-l3

Minor:
- (lines 30-38) Four columns, one of them long quotations, scroll sideways on a phone (see `reviews/p1/_design-r3.md`, "Tables on a phone"). The reader must see the home and the mark together to do the count. The header "Night" holds days, while on [the screen map](/printables/screen-map) the first column is "Day" and "Night" is a slot. **Do:** three columns, "Day | Home | Night: mark and note", for example "Friday | Dani's | ★ On the shelf at 20.30."
- (line 28) "★ means "it went well"". The printed sheet says "it went well, with a screen or without". **Do:** use the printed words.
- (line 42) "The night that did not move is his own." A punchline as the last line of a paragraph. **Do:** cut it. Line 48 already shows Dani owning his Saturday.

## p3-m4-l1

Minor:
- (line 77) "For social media, the American Psychological Association (2023) advises adult monitoring from about 10 to 14, with autonomy that grows with age and skills." This is taught in `p2-m2-l1` line 75, where setting moves from parent to child by age. **Do:** end the sentence with "as in [the second course](/courses/set-up-screens-at-home/lessons/p2-m2-l1)."
- (line 88, step 4) "on the day when you look at it together". p2's review tells the parent to bring the weekly check-in. **Do:** "at your next [weekly check-in](/courses/set-up-screens-at-home/lessons/p2-m1-l3), or on a day you set".
- (lines 108-113) Option 2 of check question 2, "I knew it. You are not mature enough for this yet.", is a strawman. **Do:** "We go back now. We can talk about it again when things are calmer."

## p3-m4-l2

- (line 42) "If something is unsafe or frightening, on the screen or in the room, step in the same day." The same wording is at line 75 ("I step in the same day") and line 83. The standard (Safety) says "step in at once". So does the notice sheet that this lesson hands to the child: "If anything is unsafe or frightening, step in at once." **Do:** in all three places, "same day" → "at once". Keep "Say what you do and why" and "set a day to try again" as they stand.

## p3-m4-l3

- (frontmatter, whole lesson) There are 1,231 words to read: 6.2 minutes at 200 words a minute, and the limit is 6. The two changes below cut about 55 words. Then cut (line 65) "Write the dates 30 and 60 days from today on the paper. On each date, count again and choose one thing." It repeats Try it step 2.
- (lines 26-35) The recall of the four modules is one prompt ("Say aloud one sentence...") followed by a table that gives every answer. The review should make the reader retrieve each module. **Do:** line 28: "Before you read on, write one line for each of the four modules, from memory: something you say or do now that you did not six weeks ago. Then compare with the table." Make the table two columns, "Module | One sentence from it", with each module name linked to its first lesson, as `p2-m4-l3` does. Cut the column "What you practised". The reader's own lines replace it, and the table then fits a phone.
- (lines 65, 80, Try it step 2) p2's review asked the reader to count the six set-ups in 30 and 60 days, at the weekly check-in, and to count p1's two numbers too. This review sets two more dates and never mentions them. The parent leaves the pathway with three measures on three sets of dates. **Do:** step 2: "Write the dates for 30 days and 60 days from today. If you count the six set-ups of [the second course](/courses/set-up-screens-at-home/lessons/p2-m4-l3), count them on the same days, at your weekly check-in." In the loop figure, note of item 1: "On a fixed date, at the weekly check-in."
- (lines 100-105) Check question 2 ("an adult in a game asked him for pictures") tests a case that no lesson teaches as its home. It passes once the bullet asked for in `p3-m2-l2` is added.

Minor:
- (line 83) [The screen-free week chart](/printables/screen-free-week) has seven days and four fixed habits. It does not fit "two weeks" with "each person names their own cut". **Do:** "...keeps the days (print it twice)", or link only the challenge tool. The tool's navigation and dashboard labels on the site still read "Detox challenge". Tell the lead.
- (line 16) Option 1, "The details of every lesson, if you read them all again", is a strawman. **Do:** "The sheet of rules you wrote in the second course, on the wall."

## The course as a whole

- **One idea, one home.** Within the course this mostly holds. "Never punish for telling" is one sentence with a link each time. Warnings and routines get two sentences with a link in `p3-m3-l2`. Bradshaw has one sentence with a link in `p3-m4-l1`. Two lapses are listed above: carter-2016 in `p3-m3-l1`, and APA monitoring in `p3-m4-l1`. The six steps of module 2 have one home, `p3-m2-l2`. Recalls in `p3-m1-l1`, `p3-m1-l3`, `p3-m2-l1` and `p3-m4-l2` are short. `p3-m2-l4` (line 76) and two check explanations are long, which is Minor. The real gap is contact from an adult, which has no home (`p3-m2-l2`).
- **The seam.** Module 2 ends cleanly ("The next module brings in the other adults"). Module 3 opens with a new family and no recall. The cast changes entirely at the seam (Omar's and Nour's families in modules 1 and 2, Dani's in modules 3 and 4). The review brings Nour back, which helps. The one-line bridge asked for in `p3-m3-l1` is enough. Voice, the "our view" passages and the help sections read the same on both sides.
- **Ages.** The parent of a 15-year-old is served throughout (Maya 14, Adam 15, Sam 16). The parent of a 6-year-old gets lines in `p3-m1-l1`, `p3-m1-l2`, `p3-m2-l1` (under 8), `p3-m2-l4` (under 9), `p3-m4-l1` (at 5) and `p3-m4-l2` (under 10), and Leo is 9. The gaps are the wrong printable in `p3-m1-l1` and the case of an adult asking a young child for pictures (`p3-m2-l2`). `p3-m2-l3` has nothing for a child who uses no chatbot beyond steps 3 and 4. That is acceptable.
- **Dialogues.** The four skill lessons each have a parent's wrong turn and its repair, in voices that hold: "Whatever." "Dad. Really? We did this at school." "He is a good boy here. He eats, and he is quiet." Every speaker is in `_cast.md`. The experiment dialogues (`p3-m2-l4`, `p3-m3-l3`, `p3-m4-l2`) have the other person's hard turn and a repair, which is enough.
- **Printables.** The notice sheet's four columns are exact in `p3-m1-l3` and `p3-m4-l2`. The screen map's "One week of marks", its "Night" slot and its marks ●, × and ★ are right in `p3-m3-l3`, apart from the shortened ★ label and the table header noted above.
- **Pathway cast (Minor, for the editor).** Every name in p3 belongs to a different person in p1 or p2. The sharpest case: in p2, Omar and Lina are the parents and keep their phones on "the shelf in the hall". In p3, Omar is again the father with "the shelf in the hall", and Lina is his 12-year-old daughter. `p3-m3-l1` also names Leo's mother Sara, and links to `p1-m4-l1`, where Sara is the mother of Adam and Sam. The writer brief allows only ten names, so collisions cannot all be avoided. **Do (cheapest):** swap Lina and Ines in p3. Omar's daughter becomes Ines, 12, and Maya's friend in `p3-m1-l3` line 30 becomes Lina. This removes the Omar-and-Lina couple.
- **Tables on a phone.** The notice-sheet tables (`p3-m1-l3`, `p3-m4-l2`) copy the printed sheet's four columns, as p1 does. That is left to the site fix proposed in p1. Two tables need a change of their own: `p3-m3-l3` (to three columns) and `p3-m4-l3` (to two).
