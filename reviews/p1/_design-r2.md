# p1: design check, round 2

Words of `## Lesson` are counted with `scripts/lib/text.mjs` (figure not counted). Line numbers are those of the lesson file at the hash given. `scripts/check.mjs --course p1`: 1 error (the p2 link in p1-m4-l3), 0 warnings.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p1-m1-l1 | pass | 0110039c62395915 | None that fails it. 598 words: the cut is the news-release sentence of line 54 |
| p1-m1-l2 | pass | 38cffcce3c6bba15 | None that fails it. The safety paragraph now stands between step 4 and the writing that the goal asks for. 596 words: the cut is in line 63 |
| p1-m1-l3 | pass | 70ee483223575f5a | None that fails it |
| p1-m1-l4 | pass | 45596ebc19f69860 | None that fails it. "her son" (line 54) no longer says which son |
| p1-m2-l1 | pass | ba3f18ba6cab99f8 | None that fails it. Its last line skips p1-m2-l2 |
| p1-m2-l2 | fail | 2d78baf98e933a87 | Line 74: Sara sees a cost, the text states the rule, and she "keeps her notes". In p1-m1-l3 she said she would ask the doctor as soon as a cost appeared |
| p1-m2-l3 | pass | 089dc56d11abb248 | None that fails it. The explanation of question 2 carries four messages |
| p1-m3-l1 | pass | 8e4e49c0ce9e6c77 | None that fails it. 594 words: line 32 repeats the figure number for number |
| p1-m3-l2 | pass | 678f79954f9d6fcc | None that fails it. One idiom left (line 91) |
| p1-m3-l3 | pass | 409dbe1d6b506eb7 | None that fails it. "Out of your reach" (line 32, first sentence) and "out of your sight" (last sentence) do not agree for a shelf the child can see |
| p1-m4-l1 | pass | d0d232e8462beebe | None that fails it. 597 words: the cut is line 72 |
| p1-m4-l2 | pass | caf3bd61ae8e2005 | None that fails it. The marks "S" and "N" are English initials |
| p1-m4-l3 | pass | e5ed425fdaa9d6e5 | None that fails it. The link to p2 (line 56) is still the one error of `scripts/check.mjs`: for the lead |

## p1-m1-l1

No problem that fails the lesson.

Minor:
- (line 54) "In a 2026 news release, the American Academy of Pediatrics asked companies to switch autoplay off by default." The lesson has 598 words. The goal is to name two features and add one stop at home; a request to companies does nothing for it. **Do:** cut the sentence (19 words) and the `aap-2026-digital-ecosystems` line under `## Sources`.
- (lines 54, 56) "We found no test with children, teenagers or a feed." and "We found no study of ways to keep an agreed stop with a child." Two paragraphs end on the same kind of sentence. **Do:** make line 56 one sentence: "The stop that Sara agrees with Adam below is our view: we found no study of it either."
- (line 93) "If your child plays on past the stop". A phrasal verb. **Do:** "If your child keeps playing after the stop".

## p1-m1-l2

No problem that fails the lesson.

Minor:
- (lines 76-78) "One exception. Your child may show you something unsafe [...]" stands between step 4 and "Afterwards, write your child's answer next to your guess, in your child's words." The goal is to ask and to write down. A reader who stops at the paragraph about threats never writes. **Do:** make the writing step 5 of the list ("5. Afterwards, write your child's answer next to your guess, in your child's words."), then the "One exception" paragraph, then "You can find more questions in [the conversation starters](/printables/conversation-starters)." as the last line.
- (line 63) "And an analysis of 238 studies from 38 countries found [...] Those studies were about parenting in general, not screens. Most asked their questions once, so they cannot show which comes first." The lesson has 596 words. One finding with two limits after it (50 words), about parenting and not about this conversation. The goal does not need it. **Do:** cut the three sentences and the `bradshaw-2025` line, and change "Two findings stand near it." to "One finding is close to it."
- (line 59) "Sara can ask Adam in the same way." The guess (line 14) asks what the app gave Adam, and this is all the reader gets. It may stay; the loop is closed in form only.

## p1-m1-l3

No problem that fails the lesson. Sam is 13 and Sara's older son in lines 14 and 24, and the grandmother is the one of p1-m4-l1.

Minor:
- (line 30) "Two analyses of surveys from many countries put gaming disorder at about 1 to 3 people in 100. [...] These figures count answers to questionnaires, not diagnoses." If a cut is wanted (593 words), this is the paragraph that the three questions do not need (40 words, with `stevens-2021` and `kim-2022`).

## p1-m1-l4

No problem that fails the lesson.

Minor:
- (line 54) "Sara took the phone from her son's hands". Since the revision Sara has two sons, and day two of the table ("short videos", "the phone", "went to his room") is not Adam's tablet. **Do:** "Sara took the phone from Sam's hands".
- (line 26) "and you change nothing new". **Do:** "and you add nothing new", the words of the summary and of step 3.
- (line 58) "read the five lines in one go". An idiom. **Do:** "read the five lines together".

## p1-m2-l1

No problem that fails the lesson.

Minor:
- (line 73) "The last lesson of this module gives five questions to use where there is no number." The hand-over skips p1-m2-l2, which opens with no recall of this lesson. Round 1 removed a false reference there and left nothing in its place. **Do:** "The next lesson looks at a number you may hear about teenagers: three hours of social media. The last lesson of this module gives five questions to use where there is no number."

## p1-m2-l2

- (line 74) "Lost sleep is a cost, and a cost is enough to ask his doctor, so she keeps her notes." The reviser asks whether this is the right weight. It is not, as worded: the sentence gives the rule and then has Sara do something else. In p1-m1-l3 (line 70) "she will ask his doctor as soon as a cost appears", and question 3 there sends a parent to the doctor for four late school nights. Here the cost appears, for the same boy, and the model parent stops at her notes. The facts of the two scenes agree (no cost then, lost sleep now, Sam 13 in both); the action does not. **Do:** "Tonight she tells Sam what she saw and asks what he would try. Lost sleep is a cost, so she also asks for an appointment with his doctor. She tells Sam why, and she brings her notes." To pay for the words, cut line 26 ("The claim, as most parents hear it, is that social media causes depression and anxiety in teenagers."): the headline of line 24 already is the claim.

Minor:
- (lines 104-109, question 2) "What does the study behind the three hours allow you to say?" Written in round 1 to replace the case that moved to the guess. It tests the same point as question 1, whose explanation (line 102) already gives its answer: "the study with the three hours did not test a limit". No question after the lesson tests the goal, the two signs. **Do:** replace it: "After three school nights your notes say: light off before 23.00, mornings easy. At a calm moment your teenager says: "I meant to stop. It took longer than I wanted, most nights." What do you see?" Options: "Neither sign, because the sleep notes are good." / "One sign: use that is hard to control. I name it in one sentence and ask what they would try." (right) / "Both signs, because a teenager who cannot stop must be losing sleep." Explanation: "You check the two signs one by one. "Longer than I wanted" is the first sign, even when sleep is good. You name what you heard, and you take no phone because of it."
- (line 14) "Going by what large studies found". **Do:** "According to what large studies found".

## p1-m2-l3

No problem that fails the lesson.

Minor:
- (line 100) "This week you describe. Moving the tablet out of the bedroom is not wrong. It can be your decision on day 6, said to your child before bedtime and not in the middle of it. A cost to sleep is also enough to ask a doctor now: read "Get help" below." Four messages after one question, the second of them a double negative, and the reader who chose the right answer ("change no rule this week") is told last that something should happen now. **Do:** "This week you describe, and a decision about the bedroom can wait for day 6. Asking a doctor about sleep does not have to wait: read "Get help" below."

## p1-m3-l1

No problem that fails the lesson.

Minor:
- (line 32) "In 49 comparisons of a group's average estimate with its average log, the estimate came within 5% of the log in 3. In 23 it was higher than the log, and in 23 it was lower." The lesson has 594 words. The figure (lines 34-48) shows these three numbers and its caption gives the 49, so the reader gets them twice. **Do:** cut the two sentences (37 words) and end the paragraph at "The two matched only moderately.[^parry-2021]" The next paragraph (line 50) already says that the guesses went both ways.
- (line 84) "Each pickup then takes a walk, and a walk is easy to notice." "Takes a walk" reads as "goes for a walk", and the line ends on a punchline. **Do:** "Then I have to walk to the phone each time, and I notice the walk."

## p1-m3-l2

No problem that fails the lesson.

Minor:
- (line 91) "I was short with you." An idiom. **Do:** "I answered you sharply."
- (line 24) "It is a morning without school." Same opening as p1-m1-l2 ("It is a day without school"), with the same father and daughter. Not changed in round 1. **Do,** if wanted: "It is early evening." and in the same line "This morning he told Lina to stop her game."

## p1-m3-l3

No problem that fails the lesson.

Minor:
- (line 32) "Then take the place you chose in the last lesson, if it is out of your reach during the routine." and, four sentences on, "the phone must be out of your sight and out of your reach." The place of p1-m3-l2 was one "that your child can see", so it passes the first test and may fail the second. **Do:** "if it is out of your reach and out of your sight during the routine".

## p1-m4-l1

No problem that fails the lesson.

Minor:
- (line 72) "So has the other home. We found one study: an online survey of 356 grandparents in Israel [...] We read the abstract and a news release, not the paper, and they cannot say why. We found none on two homes after a separation." The lesson has 597 words. Six sentences, three of them limits, for a finding about rules that step 6 does not use: the reader draws a box and writes question marks either way. The subject is p2's (other carers). **Do:** replace the paragraph with "We found no study of a child's screens across two homes after a separation." and cut the `elias-2019` line (about 60 words less).

## p1-m4-l2

No problem that fails the lesson.

Minor:
- (lines 33-34, 44) "S: The screen was shared or lent", "N: It was on and nobody was watching", "has an N every day". Two marks are English initials, next to three shapes (dot, cross, star). In four languages the letters mean nothing or change. **Do:** shapes: "A circle" for shared or lent, "A square" for on with nobody watching; line 44: "has a square every day".

## p1-m4-l3

No problem that fails the lesson. The first measure is word for word that of p1-m1-l1 (line 79 there, lines 43-44 here): "had an argument about stopping a screen", "about your child and screens, from 0 (not at all) to 10 (very)".

Minor:
- (line 37) "Keep one line from the second module for the day a relative quotes a number. WHO (2019) gives figures for children under 5 only, and the American Academy of Pediatrics (2026) gives no daily hour limit [...]" In a section called "First, from memory", this teaches again, and with two bodies the reader may not have chosen in p1-m2-l1 (a reader in Spain wrote the Spanish advice). **Do:** "Then say aloud the sentence you wrote in the second module: one official body's advice for your child's age, with its name and its year. The questions at the end recall the rest." The two footnotes and their `## Sources` lines go.
- (line 20) "You were asked to notice, to ask and to draw, not to change your household." The reader added a stop in p1-m1-l1 and moved a phone in p1-m3-l3. **Do:** "You made two small changes, a stop and a place for your phone. The rest was noticing, asking and drawing. Numbers that stay the same are an honest place to start."
- (line 101) "at weekends". The course says "days without school" everywhere else, and the days of a weekend differ by country. **Do:** "on days without school".
- (line 56) `/courses/set-up-screens-at-home`: unchanged, for the lead.

## Round 1, problem by problem

Every failing problem of `_design-r1.md` is resolved in the text as the revision note says. Checked in the files: the two numbers at the top of `## Try it` (p1-m1-l1, line 85); plan line and question 3 of p1-m1-l2; "weakened", "serious damage", "lasted" (p1-m1-l3, line 28); the group-chat scene and step 4 of p1-m2-l1; the link to p1-m1-l3 and the sentence for younger children in p1-m2-l2 (lines 69, 87); the bridge, question 1 and the table with days in p1-m2-l3; question 2 and the bridge in p1-m3-l1; the recall sentence and the three idioms of p1-m3-l2; the second option gone from p1-m3-l3 and from `course.yml`; seven rows in p1-m4-l2 (lines 28, 71). `course.yml`: every wording change is in.

Left open, and acceptable: "a promotion at work" (p1-m1-l3, line 36; the card's words), the Surgeon General's sentence and "LGBTQ+" (p1-m2-l2, lines 44, 42; one fixed rendering per language for the translators), the charger in p1-m3-l1 (line 84), the figure of p1-m4-l3.

Changed by the revision for the worse, all listed above: p1-m2-l2 line 74 and question 2; p1-m2-l1 line 73; p1-m1-l4 line 54; p1-m2-l3 line 100; p1-m1-l2 lines 76-78.

## The course as a whole

**Names.** Each of the ten names has one age and one family in every lesson. Sara with Adam (8), Sam (13) and her mother: p1-m1-l1, l3, l4, p1-m2-l2, p1-m4-l1 to l3. Dani and Lina (11): p1-m1-l2, p1-m3-l2, and Lina in p1-m2-l3. Maya (12): p1-m1-l2, p1-m1-l3 (question 1), p1-m2-l3. Ines and Leo (4): p1-m2-l1, p1-m3-l3. Nour and Omar (6): p1-m3-l1. Sam is the same person in p1-m1-l3 and p1-m2-l2: "Sara's older son", 13 in both, same mother. The scenes agree in fact (no cost in the first, lost sleep three nights in the second, phone beside his bed in p1-m4-l1). They disagree in what Sara does: see p1-m2-l2.

**Hand-overs.** All hold except p1-m2-l1 to p1-m2-l2 (none; see p1-m2-l1). p1-m3-l2 to p1-m3-l3 holds once "out of your sight" is added (see p1-m3-l3).

**First measure.** Same wording in p1-m1-l1 and p1-m4-l3. The review has the reader guess first, count from memory and compare with the crosses of the map.

**After the revision.**
- Safety text: in place and short in the lessons. Only p1-m1-l2 (`## Try it`) lets it cut the exercise in two.
- The one rule ("a cost [...] is enough to ask") now stands in seven `## Get help` sections, and in the body or the checks of p1-m1-l3, p1-m1-l4, p1-m2-l2, p1-m2-l3 and p1-m4-l3. That is the lead's decision and each use is one sentence. No change asked, apart from p1-m2-l3 line 100.
- "We found no study" (or trial, or test): seven lessons, and twice in the body of p1-m1-l1 and of p1-m4-l1. The changes named above leave one in each.
- Dialogues and scenes: none flattened. The three repairs now differ ("I said that badly", "That was unfair", "You are right, you cannot know").
- Length: the four lessons at 594 to 598 words each have a cut named above (p1-m1-l1 line 54, p1-m1-l2 line 63, p1-m3-l1 line 32, p1-m4-l1 line 72). All four are evidence sentences beside the lesson's action, not teaching.
- Check questions of the kind "someone says X, which reply fits": p1-m2-l1 question 1, p1-m2-l2 questions 1 and 2, p1-m3-l1 question 3. The new question 2 for p1-m2-l2 takes one out.
