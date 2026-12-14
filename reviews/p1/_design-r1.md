# p1: design check, round 1

Words of `## Lesson` are counted with `scripts/lib/text.mjs` (figure not counted). Line numbers are those of the lesson file at the hash given.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p1-m1-l1 | fail | 8abfe930ff8747ca | The first measure is only at the end of `## Lesson`; `## Try it` never asks for it, and the review depends on it. Lesson 624 words |
| p1-m1-l2 | fail | 94605b26acd27c6b | The plan line sends the reader back to step 2 of the exercise. Omar and Nour are other people in p1-m3-l1 |
| p1-m1-l3 | fail | e412a7bb6387138e | Leo is 14 here and 4 in p1-m2-l1 and p1-m3-l3, with the same mother. Source terms left unexplained |
| p1-m1-l4 | pass | 832ff4284feac193 | None that fails it. Its hand-over (line 64) is only true if p1-m2-l1 uses the line |
| p1-m2-l1 | fail | cec553d32f366623 | Same opening scene as p1-m1-l3. Lesson 631 words. Nothing takes up the line that p1-m1-l4 told the reader to bring |
| p1-m2-l2 | fail | b1537386de3aa9e3 | "Use out of control" is taught a second time (home: p1-m1-l3), and "the advice in the last lesson" is not in the last lesson. Lesson 625 words |
| p1-m2-l3 | fail | e5a945d7ccb5a032 | "What to change comes in the next course" skips modules 3 and 4. Question 1 repeats the guess. Lesson 592 words |
| p1-m3-l1 | fail | e4baba27233a48a3 | Question 2 is the third copy of "count, judgement, description" in three lessons. No bridge from module 2 |
| p1-m3-l2 | fail | 5ae6f6dee7ec55ed | The study passage of line 41 repeats p1-m3-l1 line 56 almost word for word. Three idioms |
| p1-m3-l3 | fail | 2a88747fa50e61fc | The second option (notifications three times a day) goes against the lesson's own evidence and cannot be noted on its tracker. Lesson 615 words |
| p1-m4-l1 | pass | c51bbb99f5a04721 | None that fails it. The reader never sees a filled map |
| p1-m4-l2 | fail | 77a450beb87db6a4 | The map has one row of five slots: seven days of marks have nowhere to go. The habit paragraph is a second idea |
| p1-m4-l3 | pass | 125ed8c29aa035ca | None that fails it. The first measure is repeated word for word. (The one error of `scripts/check.mjs` is its link to p2, line 56: for the lead) |

## p1-m1-l1

- (lines 76-78) "### Two numbers before tonight [...] Keep the paper. Both numbers come back at the end of this course." The first measure stands after the story has closed, and `## Try it` (line 82) does not ask for it. A reader who goes from the dialogue to the exercise never writes it, and p1-m4-l3 opens with "the paper from the first lesson". **Do:** keep lines 76-78, and add as the first sentence of `## Try it`: "First write your two numbers from the end of the lesson. Keep that paper, and keep every note of this course with it." In line 78 replace the last sentence with "You will count both again in the last lesson of this course." (Exercise goes from 153 to about 176 words.)
- (line 55) "Researchers in the United States looked at 133 apps: [...] We know of no such count for the apps of older children." The lesson has 624 words. This paragraph (82 words) is about countdowns and purchase prompts in apps for ages 3 to 5: a third kind of feature, in a lesson whose goal is to name two. **Do:** cut the paragraph and the `radesky-2022` line under `## Sources`. That leaves 542 words and one evidence passage, the autoplay trial.
- (lines 32-47, figure) It repeats lines 28-30 and adds nothing ("One film. It ends."). **Do:** keep the type, and let the right column carry what the text spreads over three sections, the stop that fits each feature. Left items: "One episode. It ends with the credits." and "One match in a game. It ends with a result." Right items: "A series with autoplay on. Switch it off, and agree on a number of episodes." and "A feed of short videos. Agree on a timer that your child sets." Change the `alt` to match.

Minor:
- (lines 55, 57, 72) "we know of" four times, and line 72 is a second evidence passage ("We know of no study that compared ways to keep an agreed stop, so this is our view."). Move that sentence to the end of line 57 as "The agreement in the next part is our view: we know of no study that compared ways to keep an agreed stop." and cut it from line 72.
- (line 74) "The next lesson asks what the screen was giving him." p1-m1-l2 recalls Adam in its guess and then never says what the series gave him. Either close it there in one clause or end line 74 at "he says he is bored".

## p1-m1-l2

- (lines 78-80) "**If:** my child shrugs or says "I don't know"" / "**Then:** I ask to be shown, "show me the best part", and I watch without comment." In the exercise, "Show me the best part" is step 2, before the open question of step 3. A child who says "I don't know" to step 3 has already been asked to show. Check question 3 (line 100) has the same order. **Do:** "**If:** I say "show me the best part", and my child shrugs or says "I don't know"" / "**Then:** I sit down beside them and watch what is already on the screen for two minutes, without comment." Question 3: "You ask to be shown the best part. Your child shrugs. What do you do?" with the right option "Sit beside them and watch for two minutes, without comment." Its explanation: "A shrug can mean "not now". Watching what is already on the screen asks for nothing, from a child of 6 or from a teenager."
- (lines 24, 42-59) "Her father, Omar" and (line 47) "Nour, Maya and I built it". In p1-m3-l1 Omar is a boy of 6 and Nour is his mother (the curriculum fixes "Omar, 6" there). **Do:** rename here: the father becomes Karim, the friend becomes Hana.

Minor:
- (line 14) The guess takes up Adam ("what the app was giving him") and the lesson moves to Lina for good. One clause after line 59 would close it: "Sara can ask Adam in the same way."

## p1-m1-l3

- (lines 14, 24, 68, 70) "Leo, who is 14", "his mother, Ines". In p1-m2-l1 (line 24) and p1-m3-l3 (line 24) Leo is 4 and Ines is his mother. **Do:** rename here, in one lesson and not in two: the boy becomes Noah, the mother becomes Mona. Keep this scene (the grandmother at the table); p1-m2-l1 changes its own.
- (line 30) "Control over gaming is impaired." / "the pattern must cause significant impairment in areas such as family, school or work, and would normally have been evident for at least 12 months." Three words of the source that a 12-year-old reader does not have, in the paragraph the whole verdict rests on. The standard asks for the source's sense, not its wording. **Do** (to be confirmed by the source checker): "Control over gaming is weakened." / "the pattern must do serious damage in areas such as family, school or work, and would normally have lasted for at least 12 months."

Minor:
- (line 79) "Next to each answer, write "fine" or "worries me"." The decision of line 85 (a doctor this week) rests on these two words, and the exercise gives no guide for them. Echo line 70 here: "An answer worries you when it shows lost control on most days, or a lasting cost."
- (lines 40-56, figure) The text never uses it. One sentence after line 70 would: "On the line above, Noah sits near the second point."
- (line 30) "A grandmother cannot make this diagnosis. An online quiz cannot, and this lesson cannot." Three beats and a punchline at the end of the paragraph. "Nobody at the table can make this diagnosis, and neither can an online quiz or this lesson."
- (line 38) "more time on a phone can also mean a new job or new friends": an adult's example in a lesson about a child. "new friends or a new interest", if the card allows it.

## p1-m1-l4

No problem that fails the lesson.

Minor:
- (line 64) "Bring the line that repeats most to the next module. It sets what named bodies advise next to what you saw." Nothing in p1-m2-l1 or p1-m2-l2 uses that line: see p1-m2-l1, fourth problem, which makes the sentence true. "Named bodies" is our working term; p1-m2-l1 says "official bodies". Use "official bodies" here.

## p1-m2-l1

- (line 24) "It is a family meal. [...] His aunt says: "No screens at all up to the age of six. The doctors say so."" Three lessons earlier, p1-m1-l3 opens at the family table with a relative who pronounces on the child. The curriculum asked for "two parents, two numbers". **Do:** keep Ines and Leo, 4 (they return in p1-m3-l3) and move the scene: "It is 21.00, and Leo, who is 4, is asleep. In the group chat of the parents in his class, one mother writes: "No screens at all up to the age of six. The doctors say so." Leo's mother, Ines, answers: "Up to one hour is allowed. The World Health Organization says so."" Line 26: "The other mother quotes". Line 69: "Ines could have written:".
- (lines 59, 61-63) The lesson has 631 words. **Do:** cut line 59 ("All of these are positions of expert bodies. This lesson does not judge the studies behind each number.", 18 words). Cut the heading of line 61 and the paragraph of line 63 (77 words) and carry their point in line 67, where the last sentence becomes: "From age 6, most of these bodies give no number. Several point to the same things in its place: sleep, movement and time with people.[^who-2019-under5][^rcpch-2019-screen-time] So look first at what the screen replaces." With the new scene that leaves about 555.
- (line 38) "so its hour limits of 2016 are history". An idiom. **Do:** "so its hour limits of 2016 no longer apply."
- (line 80, step 4) The lesson recalls nothing, and p1-m1-l4 (line 64) told the reader to bring the line that repeats most to this module. **Do:** add to step 4: "Then take the line that repeated most in your five days of noticing, and write which of the three words it touches, if any."
- (lines 40-57, figure) It repeats the two `###` headings, and its right column names "A family plan" and "Questions for the family", which the text never explains. The goal is advice for the child's age, and the figure does not help to find it. **Do:** give each line the ages the body speaks about, in words (and with a full stop, as now: a colon breaks the YAML). Left: "WHO (2019). Children under five.", "Canada's paediatric society (2023). Children under five.", "Saudi Arabia's Public Health Authority (2021). Up to seventeen.", "Spain's paediatric association (2025). Up to sixteen." Right: "French commission (2024). Ages for a first phone, no hours.", "American Academy of Pediatrics (2026). No hour limit at any age.", "UK's Royal College (2019). No cut-off." Title: "Who gives a number, and for which ages".

Minor:
- (line 32) One paragraph of 97 words holds three bodies. Give each body its own paragraph: a reader looks for one country.
- (line 61, if the heading stays) "What comes back in these documents": "What several of these documents share".

## p1-m2-l2

- (line 71) "1. **Use out of control.** The advisory lists signs of this. They include using when you want to stop, often spending longer than intended, and use that gets in the way of necessary tasks." This is the first question of p1-m1-l3, taught there from the same advisory (p1-m1-l3, line 60). One idea, one home. (line 74) "the advice in the last lesson": the last lesson, p1-m2-l1, is about hours by age and says nothing about signs of problematic use. **Do:** line 71 becomes "1. **Use out of control.** This is the first question of [the lesson on heavy use](/courses/see-screens-in-your-family/lessons/p1-m1-l3): how often could your teenager not stop when they had to?" Line 74 becomes "The 2026 review points the same way: signs of problematic use deserve more attention than the total time.[^tolboll-2026]"
- (line 32) "A 2024 review brought together 102 meta-analyses [...] at medium-to-high risk of bias." The lesson has 625 words. This paragraph (44 words) is a third study for the point that line 30 already makes, and "risk of bias" stays unexplained. **Do:** cut it, and the `sanders-2024` line under `## Sources`. With the change above the lesson has about 555 words. (p1-m4-l3 cites the same card with its own footnote and is not affected.)
- (lines 80-87) The exercise is for the parent of a teenager, and the course is for parents of children from 0 to 17. A parent of a child of 6 has nothing to do here. **Do:** add after line 87: "If your child is not yet a teenager, do the sleep notes only, and keep the rest for later."

Minor:
- (line 14) The title printed above the guess gives its answer. A case would test more: move check question 2 (the son with more hours, the daughter who cannot stop at night) to the guess, and write a new question 2.
- (line 24) "her son Sam, who is 13": the reader knows Sara with Adam, 8, and learns only in p1-m4-l1 that she has two sons. "her older son, Sam, who is 13".
- (line 46) "robust independent safety analyses of the impact of social media on young people have not yet been conducted": the source's register. If the source checker agrees: "independent researchers have not yet tested thoroughly how safe social media is for young people".
- (line 93) "I note their sleep for three school nights": this is step 1 of the exercise, not a fallback. "I stop asking for today. I go on with the sleep notes, and I ask again at the weekend."
- (line 44) "LGBTQ+": an English abbreviation with no explanation. The translators need one fixed rendering per language.

## p1-m2-l3

- (line 87) "The underlined line is a place to look. What to change comes in the next course." Two modules of this course follow, and p1-m3-l1 opens with no bridge. **Do:** "The underlined line is a place to look. The next module looks at one more screen in the room: your own phone."
- (lines 107-112, question 1) The same test as the guess of line 14, with the same three kinds of option (a count, a judgement, a description). p1-m3-l1 asks it once more. **Do:** replace it with a question that applies one of the five: "It is day 4, Crowding out. Which line answers the day's question?" Options: "One hour of videos after school." / "Videos after school, in place of the walk to her grandmother's." (right) / "Too much again." Explanation: "The day's question is what the hour replaced. A count and a judgement do not say."
- (line 48) "The Academy's own prompts are short. [...] "Talk about media early and often."" The lesson has 592 words. These 69 words repeat the table in the source's words, and line 38 already says that the questions are "in our words". **Do:** cut the paragraph. That leaves 523.
- (lines 56-73, figure) It repeats the first column of the table and the list of `## Try it`. Its only new content ("Sit beside them", "Ask to be shown one thing") is in line 75. **Do:** remove the figure, and put the day in the first column of the table: "Day 1. Child: how is my child today?" and so on.
- (line 54) "Choose one screen activity that your child does on most days." The second note-taking week of the course starts from nothing. **Do:** add: "If one activity repeated in your five days of noticing, take that one."

Minor:
- (line 38) "The table puts each C as a question": the letter works in English only. "The table puts each of the five as a question". For the translators: "5 Cs" stays once as the Academy's name, and the five words are translated.
- (line 75) "You are describing, as in the five days of noticing in the first module." The lesson and p1-m1-l4 have the same shape (five evenings, one line, no new rule, underline, decide). Say what is new in one sentence: "In the first module you wrote what happened. This week each day has its own question."

## p1-m3-l1

- (lines 95-100, question 2) ""I am on my phone too much." / "Three hours of screen time on Tuesday." / "Tuesday, 7.10. Omar showed me his tower. [...]"" Third copy of the question "judgement, count or description" (p1-m2-l3: the guess and question 1), and it does not test this lesson's goal. **Do:** replace it: "Which of these is a moment to note this week?" Options: "You answered a call while your child was at school." / "Your child said "look" twice, and you answered without looking up from your phone." (right) / "You read the news for an hour after your child's bedtime." Explanation: "Note the moments when your child wanted your eyes and the phone had them. Phone use away from your child is not what this lesson counts."
- (line 14) The module opens with no word on why the course turns from the child's screen to the parent's phone, and with no recall. **Do:** start the guess with: "The first two modules looked at your child's screens. This one looks at your own phone."
- (line 78) "Stop at three. Change nothing yet." The plan line 82 has the reader say "I picked up my phone" and put it down, and line 84 moves the charger out of the room. **Do:** cut "Change nothing yet."

Minor:
- (line 84) "I move my charger out of the room where my child plays, and I leave the phone on it." This is the action of p1-m3-l3, two lessons early. It may stay as a way to notice, if p1-m3-l3 recalls it (see there).
- (lines 24, 66, 98) "7.10 in the evening": the other modules write "19.40", "17.30". "19.10".
- (line 54) "a caregiver's screen use": the course says "carer".

## p1-m3-l2

- (line 41) "In a 2025 review of 53 studies, young people whose parents' device use often interrupted time together were more likely to have what the studies call "problematic media use" themselves. The average age was about 14, most studies were in China, and the review cannot say which comes first." The reader read this one lesson earlier (p1-m3-l1, lines 56-58), nearly in the same words. **Do:** line 41 becomes "In the last lesson you noted moments like this one, and you read what studies of parents' phone use found." Cut the footnote and `## Sources` (a `view` lesson with no footnote needs none).
- (line 20) "This is our view. We found no study that tested it." Said again in line 43, under a heading that says it a third time. **Do:** cut both sentences from line 20.
- Idioms that will not survive translation. (line 100) ""A minute" and "nearly" have no edge that a child can see. One message has an edge": **do** "have no end that a child can see. One message has an end". (line 107) "A cover story": **do** "An invented reason". (line 71) "without a show": **do** "and make nothing special of it".

Minor:
- (line 29) "Sorry. That was unfair." The same words as p1-m1-l2, line 46, and close to p1-m1-l1, line 68. Three dialogues, one repair. Here Maya's line 28 offers a better one: "You are right, you cannot know. Thank you for telling me."
- (lines 45-61, figure) The title promises the child's view, and the right column is the list "Three moves" of lines 65-67 in the parent's words. Write both columns as what the child sees and hears. Left: "A face turned down" / "No word about what, or for how long" / "The phone stays in the hand". Right (in quotes, as now, because of the colon): "Hears: one message to my manager" / "Hears: then the phone goes on the shelf" / "Sees: the phone on the shelf".
- (line 77) "The next lesson uses the same place.": not as p1-m3-l3 is written. See p1-m3-l3, second problem.

## p1-m3-l3

- (lines 34, 40) "Then take the second option. Your notifications arrive three times a day [...]" and "The second option was tested once. [...]" The lesson has 615 words, and the second option works against it. The guess (line 17), line 38 and question 3 (line 99) all say that notifications do not start most pickups and that switching them off changed nothing. The tracker asks "Phone in its place?", which the option cannot answer. It is offered to the parent "a relative may need", whose messages it would hold back. Line 78 already serves that parent better (the phone can ring, out of reach). **Do:** cut lines 34 and 40 and the three `## Sources` lines that go with them (`apple-2026-scheduled-summary-help`, `google-2026-android-modes-help`, `fitz-2019`). That leaves about 467 words and one idea. Change the challenge text in `course.yml` to match (see below). If the lead keeps the option because the curriculum names it: cut line 40 only (542 words), and add to line 34 that calls still ring.
- (line 30) "Choose a routine that already exists [...] Then choose a place for the phone, such as a shelf in another room [...] The place must be out of sight and out of reach." The experiment does not use the module: not the three moments of p1-m3-l1, and not the place of p1-m3-l2, which had to be one "that your child can see" and which "the next lesson uses". **Do:** after the list of routines add "If your three notes from the first lesson of this module fall in one routine, take that one." Replace the two sentences on the place with: "Then take the place you chose in the last lesson, if it is out of your reach during the routine. If it is not, choose another, such as a shelf in another room or a bag by the door." and "During the routine, the phone must be out of your sight and out of your reach."

Minor:
- (line 38) One paragraph of 116 words, three studies and our view. Start a new paragraph at "We found no trial". "Your five days are the test." is a punchline; cut it.

## p1-m4-l1

No problem that fails the lesson.

Minor:
- The reader never sees a filled map: the figure shows the weekday, and the six steps stay abstract. A table of four lines from Sara's page would be the worked example. Columns: Device, Whose, Night place, Who decides. Lines: "Television / everybody / living room / nobody", "Tablet / shared, Adam knows the code / sofa / nobody", "Sam's phone / Sam / beside his bed / Sam", "Father's home / ? / ? / ?". To pay for it, replace steps 1 to 5 of `## Try it` (lines 78-82), which repeat lines 32-37, with "Follow the six steps above on your own page."
- (line 28) No bridge from the first three modules. Add: "So far you looked at one app, one child and one phone. The map puts the whole household on one page."
- (line 36) "**Television left on.** Mark every screen that is often on": "**Screens left on.**"
- (line 62) "A 2024 review of studies of children under 6 found a similar small link with thinking and language skills." A second review for the same small link, in a `view` lesson. Cut the sentence.

## p1-m4-l2

- (lines 28, 73-74) "Go through the five slots of the day that just ended. In each slot, make the marks that fit." The map of p1-m4-l1 has one row of five slots, already filled with words. Seven days of marks have nowhere to go, and Sara's page (line 44: "Wednesday's meal has a star") needs a row for each day. **Do:** in line 28, after the first sentence: "Under the five slots on your map, draw seven rows, one for each day." Step 2 of `## Try it`: "Under the five slots, draw seven rows. Choose your two minutes, at the same point of every evening."
- (line 54) "A week is also short. A 2024 review found only four studies that timed how long adults take to form a new health habit. [...]" A second idea. The reader marks a page for a week and builds no habit, and nobody in the lesson says otherwise. **Do:** cut the paragraph and the `singh-2024` line (leaves about 500 words with the sentence on rows). Line 56: "Seven days give you a look at your household. We do not promise less screen time from marking alone." Summary (line 4): "A week shows a pattern. It does not change it by itself." Guess, third option (line 18): "Show who in the family uses screens too much." Question 2, third option (line 98): "It will show who is to blame for the arguments.", and its explanation (line 100): "We found no trial in which a record alone reduced screen use. The page shows where to look, and it judges nobody."

Minor:
- (line 35) "A cross: There was an argument about stopping". This is the first measure of the course, now on paper for seven days. p1-m4-l3 could use it (see there).

## p1-m4-l3

No problem that fails the lesson. The two questions of lines 43-44 are those of p1-m1-l1, line 78, word for word. The recall table matches what the twelve lessons ask ("five questions" is p1-m2-l3, "two signs" is p1-m2-l2, "three questions" is p1-m1-l3).

Minor:
- (line 56) `/courses/set-up-screens-at-home` is the one error of `scripts/check.mjs`: p2 is not in the repo yet. The slug is the planned one. For the lead.
- (line 32) The table leaves out one experiment. Add to the first row: "You noted one screen moment a day for five days."
- (line 96, question 1) In p1-m1-l1 the first change was the switch; here it is the agreed stop, and no option names the switch. "Agree on the stop before anything plays, for example "two episodes", and switch autoplay off if the app has the switch."
- (lines 54, 88, 125) "comes back most often": "repeats most often", the verb of p1-m1-l4. (line 37) "bring back the rest": "recall the rest". (line 20) "an honest starting line", a sports image: "an honest place to start".
- (line 48) The first count was from memory. Add: "Count from memory, as you did the first time. Then compare with the crosses on your map."
- (lines 115-118, question 4) The guess of p1-m3-l2 with the same three options: recognition, not recall. Change the case (for example the call that cannot end).
- (lines 60-73, figure) It repeats line 58 and adds only "read the four pairs together". Put those words in line 58 and remove the figure, or keep it as the one place where the four counts are seen together.
- (line 3) "What you see now" does not say what the lesson does. "Count your two numbers again, and choose one moment".

## The course as a whole

**Does each lesson build on the last?** Hand-overs, in order:

| From | To | State |
| --- | --- | --- |
| p1-m1-l1 | p1-m1-l2 | Holds (Adam is bored). The loop is opened and not closed: minor, see p1-m1-l2 |
| p1-m1-l2 | p1-m1-l3 | Holds |
| p1-m1-l3 | p1-m1-l4 | Holds (line 26 of p1-m1-l4 recalls all three) |
| p1-m1-l4 | p1-m2-l1 | Broken: "Bring the line that repeats most to the next module". Fix in p1-m2-l1, step 4 |
| p1-m2-l1 | p1-m2-l2 | Loose: "the advice in the last lesson" is not there. Fix in p1-m2-l2, line 74 |
| p1-m2-l2 | p1-m2-l3 | Holds (guess explanation) |
| p1-m2-l3 | p1-m3-l1 | Broken: "What to change comes in the next course". Fix in p1-m2-l3, line 87, and p1-m3-l1, line 14 |
| p1-m3-l1 | p1-m3-l2 | Holds |
| p1-m3-l2 | p1-m3-l3 | Contradicts: a place "your child can see" becomes a place "out of sight". Fix in p1-m3-l3, line 30 |
| p1-m3-l3 | p1-m4-l1 | None. Minor, one sentence in p1-m4-l1, line 28 |
| p1-m4-l1 | p1-m4-l2 | Holds, but the page has no room for the marks. Fix in p1-m4-l2 |
| p1-m4-l2 | p1-m4-l3 | Holds (two circles, "Adam gives the tablet back") |

**Is each idea taught once?** Three are taught twice or more:

- Use that is hard to control, with the APA's signs: p1-m1-l3 (home) and p1-m2-l2, line 71.
- The 2025 review of parents' device use and children's "problematic media use": p1-m3-l1, line 56, and p1-m3-l2, line 41, in the same words.
- "Write a description, not a count or a judgement": p1-m1-l3 (line 77), p1-m2-l3 (guess, line 77, question 1) and p1-m3-l1 (line 66, question 2). Three questions out of the six in two neighbouring lessons test it. Keep the guess of p1-m2-l3; replace the two check questions as written above.

"Hours say little" is the conclusion of four lessons in a row (p1-m1-l3 to p1-m2-l3). Each comes to it from another side (the diagnosis, official advice, the studies, the five questions), so this is the course's line and not a repeat. It needs no change once p1-m2-l2 points back to p1-m1-l3.

**Does the first lesson pay off alone?** Yes: two features, one action tonight, a dialogue with the bad turn and the repair. Its weak point is the first measure, which is easy to miss (p1-m1-l1, first problem).

**Does the review recall the course and repeat the first measure?** Yes. The two questions are identical in p1-m1-l1 and p1-m4-l3, the reader guesses before counting, and the table and five questions cover all four modules. Nothing in it refers to something another lesson does not say.

**Names.** Sara, her sons Adam (8) and Sam (13) and their grandmother hold through six lessons (p1-m1-l1, p1-m1-l4, p1-m2-l2, p1-m4-l1 to l3). Lina (11) and Maya (12) hold through p1-m1-l2, p1-m1-l3 (question 1), p1-m2-l3 and p1-m3-l2. Two clashes:

| Name | Where | Who |
| --- | --- | --- |
| Leo, Ines | p1-m1-l3 | A boy of 14 and his mother |
| Leo, Ines | p1-m2-l1, p1-m3-l3 | A boy of 4 and his mother |
| Omar, Nour | p1-m1-l2 | Lina's father; Lina's friend |
| Omar, Nour | p1-m3-l1 | A boy of 6; his mother |

Both are fixed in module 1 (Noah and Mona in p1-m1-l3; Karim and Hana in p1-m1-l2).

**Scenes and lessons that feel alike.**

- p1-m1-l3 and p1-m2-l1: a relative speaks at the family table. Fix in p1-m2-l1.
- p1-m1-l2 and p1-m3-l2: both open on "a day without school" / "a morning with no school", and both repairs are "Sorry. That was unfair." Minor, see p1-m3-l2.
- p1-m1-l4 and p1-m2-l3: five evenings, one line, no new rule, underline, decide. With p1-m4-l2, three of the four experiments ask the reader to note the child's screens and change nothing. That is the promise of this course, but each week should start from the last one's page: p1-m2-l3, line 54, and p1-m2-l1, step 4, as written above.
- Check questions of the kind "someone says X, which reply fits": p1-m2-l1 question 1, p1-m2-l2 question 1, p1-m3-l1 question 3. Three lessons in a row. Minor.

**The papers.** By the review the reader holds about ten loose sheets (two numbers, the stop, three questions, five days, one body's advice, five questions, three moments, the routine, the map). Only p1-m1-l1 can say where they go: the sentence proposed for its `## Try it` does.

**Terms, for the translators.** One word for one thing, in every lesson:

| Now | Use |
| --- | --- |
| "named bodies" (p1-m1-l4 line 64, p1-m2-l1 goal, p1-m4-l3 line 33, `course.yml`) and "official bodies" (p1-m2-l1) | "official bodies". Goal of p1-m2-l1: "Say what one official body advises for your child's age, with its name and the year." |
| "We know of no study" (module 1) and "We found no study" (modules 2 to 4) | "We found no study" |
| "19.40", "17.30" and "7.10 in the evening" (p1-m3-l1) | The 24-hour clock |
| "a day without school" (p1-m1-l2, p1-m1-l3) and "a morning with no school" (p1-m3-l2) | "without school" |
| "wellbeing" (p1-m1-l2, p1-m1-l3) and "well-being" (p1-m2-l2) | One spelling |
| "carer" (`course.yml`) and "caregiver" (p1-m3-l1) | "carer" |
| "comes back" for "repeats" or "returns" (p1-m1-l1, p1-m2-l1, p1-m4-l3) | "repeats", "you will count again" |

## course.yml

- (line 10) `hours: 3`. The four modules add up to 71 minutes of reading (21 + 17 + 17 + 16, each equal to the sum of its lessons). `format.md` defines hours as "the time the whole course takes, exercises not counted". **Do:** `hours: 1`.
- (line 71) "Keep one daily routine without your phone. The phone stays in another room, or its notifications arrive three times a day." No length, and "another room" leaves out the home with one room that the lesson provides for. **Do,** if the second option goes (p1-m3-l3): "Keep one daily routine with your child without your phone for five days. The phone stays in a place out of your reach." If it stays: "[...] for five days. The phone stays in a place out of your reach, or its notifications arrive three times a day."
- (line 54) "Ask one question a day about one screen activity." The parent answers the question on paper and asks nobody; "ask" reads as questioning the child. **Do:** "Answer one question a day, on paper, about one of your child's screen activities. The five are child, content, calm, crowding out and communication."
- (line 74) "in every home your child lives in". The lesson says "every home where your child spends time" (a grandfather's home, two afternoons a week). **Do:** "Who uses which screen, where and when, in every home where your child spends time."
- (lines 15, 40) "named body", "named bodies". **Do:** "Say what one official body advises for your child's age" and "Advice by age from official bodies, [...]".
- (line 18) "Count arguments about screens and your worry at the start, and again at the end". The measure is arguments about stopping a screen, and worry is rated, not counted. **Do:** "Count the days with an argument about stopping a screen, and rate your worry, at the start and again at the end".

Minor:
- (line 9) "what your own phone does": "what your child sees of your own phone", as in the summary of module 3.
- (lines 49, 83) "Careful Reader", "Map Maker": the example in `format.md` writes badge titles in sentence case ("First agreement"). "Careful reader", "Map maker".
- Titles, subtitle, summaries, badge and challenge texts are plain. No hype found. The title of each experiment lesson equals its challenge title.
