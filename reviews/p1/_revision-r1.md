# p1: revision, round 1

Revised on 14 December 2026 after `_sources-r1.md`, `_safety-r1.md` and `_design-r1.md`. Line references are the checkers' own (lesson files at the hashes in their tables). All thirteen lessons and `course.yml` changed. `reviewed` is 2026-12-14 in every lesson.

Decisions of the lead applied across the course:

- **One rule for help.** "A cost to sleep, school, friends or mood is enough to ask your child's doctor." It is taught in p1-m1-l3 and repeated in every `## Get help`. No lesson keeps "two of three", "for months", "for several weeks", "for weeks" or "on most days" as a condition for asking.
- **Never punish a child for showing or telling.** Home: p1-m1-l2 (`## Try it` and `## Get help`). Recalled in one sentence in p1-m1-l1, p1-m2-l2 and p1-m2-l3.
- **France.** Neither official page could be opened (see p1-m2-l1), so no card was made and the lesson uses the sentence that needs no source.
- **Cast.** Only the ten names of the brief are used, one person each (list at the end). The design check's Noah, Mona, Karim and Hana were not used for that reason.

`node scripts/check.mjs --course p1`: 1 error, 0 warnings. The error is the link to the next course (`/courses/set-up-screens-at-home`, p1-m4-l3), which does not exist yet.

Words after revision (`scripts/lib/text.mjs`):

| Lesson | `## Lesson` | Exercise | To read | minutes | Hash |
| --- | --- | --- | --- | --- | --- |
| p1-m1-l1 | 598 | 191 | 1231 | 6 | 0110039c62395915 |
| p1-m1-l2 | 596 | 175 | 1140 | 6 | 38cffcce3c6bba15 |
| p1-m1-l3 | 593 | 158 | 1203 | 6 | 70ee483223575f5a |
| p1-m1-l4 | 491 | 72 | 935 | 5 | 45596ebc19f69860 |
| p1-m2-l1 | 584 | 164 | 1136 | 6 | ba3f18ba6cab99f8 |
| p1-m2-l2 | 587 | 194 | 1216 | 6 | 2d78baf98e933a87 |
| p1-m2-l3 | 581 | 131 | 1064 | 5 | 089dc56d11abb248 |
| p1-m3-l1 | 594 | 113 | 1148 | 6 | 8e4e49c0ce9e6c77 |
| p1-m3-l2 | 468 | 98 | 971 | 5 | 678f79954f9d6fcc |
| p1-m3-l3 | 580 | 110 | 1080 | 5 | 409dbe1d6b506eb7 |
| p1-m4-l1 | 597 | 103 | 1091 | 5 | d0d232e8462beebe |
| p1-m4-l2 | 514 | 113 | 961 | 5 | caf3bd61ae8e2005 |
| p1-m4-l3 | 522 | 82 | 1230 | 6 | e5ed425fdaa9d6e5 |

## p1-m1-l1

- [sources] (line 8) fixed: `evidence: view`. The evidence passage stays, and a new sentence after it says that the stop agreed with a child, and the way to keep it, are our view.
- [sources] (line 55) fixed: the paragraph on the 133 apps is cut, as the design check asked, with its footnote. The card `radesky-2022` is corrected all the same.
- [sources] (lines 57 and 135) fixed: sentence kept; the card's `citation` and `url` now name the news release and the parent page, and the footnote repeats them.
- [sources] (Minor, line 57) fixed: "76 adults who used one series app often", "than the other group".
- [sources] (Minor, line 134) fixed: "Read as the authors' preprint, arXiv:2412.16040." in the card and the footnote.
- [sources] (Minor, line 20) fixed: "If your child's app has no such setting, this lesson covers that too."
- [safety] (line 72) fixed: new paragraph. If Adam cries, or starts the next episode anyway, Sara repeats the agreement once, then stops the app or switches the screen off herself, without pulling the tablet from his hands and with no punishment. The same move is in `## Try it` and is now tested by check question 3.
- [safety] (line 61) fixed: "Its name and its place differ by app and by language, and both change: we read the help pages in December 2026."
- [safety] (Minor, line 127) fixed: the sentence for a parent about to lose control is in `## Get help`.
- [safety] (Minor, `## Try it` length) fixed: the exercise has 191 words; the safety paragraph for the parent is in `## Get help`, not there.
- [design] (lines 76-78) fixed: `## Try it` starts with "First write your two numbers from the end of the lesson. Keep that paper, and keep every note of this course with it." The section ends "You will count both again in the last lesson of this course."
- [design] (line 55) fixed: paragraph and `radesky-2022` line cut. One evidence passage remains.
- [design] (lines 32-47, figure) fixed: left column two items, right column the stop that fits each feature, new `alt`.
- [design] (Minor, lines 55, 57, 72) fixed: "We found" in place of "we know of"; the sentence on our view stands once, after the evidence passage.
- [design] (Minor, line 74) fixed: the loop is closed in p1-m1-l2 ("Sara can ask Adam in the same way").
- Added, not asked by a check: one sentence in `## Get help` recalls the rule of p1-m1-l2, because step 1 asks the child to show an app before that lesson is read.

## p1-m1-l2

- [sources] (Minor, line 63) fixed: "children and young people whose parents listened".
- [sources] (Minor, line 63, "38 countries") not changed: the checker says the card's record is enough to keep it.
- [safety] (lines 72 to 74, line 80) fixed: "One exception" paragraph after step 4, in the words of the standard (thank, look at it together today, take no phone and ban no app on the spot, do not delete the messages). This is the home of the rule for the course.
- [safety] (line 65) fixed: the parent says the sentence back, asks "What is hard in the other places?", and is sent to "Get help". "For several weeks" is not used, under the one rule.
- [safety] (no line, `## Get help`) fixed: section added with both fixed sentences, the rule on showing and telling, and the one rule for help.
- [design] (lines 78-80) fixed: plan lines and check question 3 reworded as proposed (the shrug comes after "show me the best part"; the parent sits and watches what is on the screen).
- [design] (lines 24, 42-59) fixed: the father is Dani, the friend is Maya (one friend, "the two of you"). Names from the brief's list.
- [design] (Minor, line 14) fixed: "Sara can ask Adam in the same way."
- Terms: "We found no study"; `minutes` 5 to 6 (1140 words).

## p1-m1-l3

- [sources] (line 8) fixed: `evidence: view`. The text says that the three questions and the rule are ours and that no official body sets a threshold for asking.
- [sources] (lines 81 and 85 to 87) fixed: the "two of three" rule is gone from the text, the plan lines and the checks. The rule is the standard's: a cost is enough, no second sign, no waiting time.
- [sources] (line 116) fixed: new takeaway with no time condition.
- [sources] (line 38) fixed: "a promotion at work or new friends"; card corrected.
- [sources] (line 32) fixed: "Studies of teenagers gave higher figures than studies of adults."
- [sources] (Minor, line 34) fixed: "no diagnosis of their own exists" (also in the summary).
- [sources] (Minor, line 38) fixed: "29 international experts, 11 of them advisers to WHO on this diagnosis".
- [sources] (Minor, line 32, the 1.4%) fixed: "with the lower figures in the more careful studies" is cut; card `kim-2022` corrected.
- [safety] (line 81) fixed: one underlined cost is enough to ask; with no cost, answer again in a month "or as soon as a cost appears".
- [safety] (line 85) fixed: "**If:** I underlined a cost to sleep, school, friends or mood".
- [safety] (line 116) fixed: takeaway reworded. The proposed wording joined "cannot stop" and a cost with "and"; the new one makes the cost alone enough.
- [safety] (lines 43 to 55, figure) fixed: third point "A cost appears. Ask a doctor." (the proposed label was over the 40 characters of the format); the far end is "Lost control and damage", no "for months"; caption "Ask a doctor from the third point on."
- [safety] (Minor, line 98) fixed: "so nothing here points to a problem today".
- [safety] (Minor, line 89) fixed: both plan lines say that the child is told first; the exercise tells a child of about 10 or older that notes are written and may be read.
- [safety] (Minor, line 112) fixed: the explanation says why taking every screen away is wrong. Question 3 now tests the rule: one worrying answer, about cost.
- [design] (lines 14, 24, 68, 70) fixed: the boy is Sam, 13, Sara's older son, and the mother is Sara. The grandmother at the table is the one who lives with them in p1-m4-l1, and Sam's lost sleep in p1-m2-l2 follows from "as soon as a cost appears" here. In Sara's answers Sam now has no cost, so that the worked example does not show a parent who waits with a cost.
- [design] (line 30) fixed: "weakened", "serious damage", "lasted". Added: "The 12 months are for the diagnosis. They are not a waiting time before you ask for help."
- [design] (Minor, line 79) fixed: step 4 no longer asks for "fine" or "worries me"; the parent underlines every cost.
- [design] (Minor, figure) fixed: "On the line above, he sits near the second point."
- [design] (Minor, line 30) fixed: one sentence, "Nobody at the table can make this diagnosis, nor can an online quiz or this lesson."
- [design] (Minor, line 38) not changed: "a new interest" is not in the card. The sources check's wording is used.

## p1-m1-l4

- [sources] (Minor, line 99) fixed: the option now reads "ask your child's doctor: lost sleep is a cost".
- [safety] (no line, `## Get help`) fixed: section added, with the one rule in place of a list of signs "for weeks".
- [safety] (line 38) fixed: "If anything is unsafe or frightening, on the screen or in the room, step in at once."
- [safety] (line 99) fixed: as above, with a new explanation ("you do not need five more days").
- [safety] (Minor, line 54) fixed: line 40 (the child is told, and may read the notes) is untouched.
- [design] (Minor, line 64) fixed: "official bodies"; p1-m2-l1 now uses the line the reader brings.
- Added: the day on which Sara took the phone from her son's hands is named as what the first lesson advises against. Terms: "We found no study".

## p1-m2-l1

- [sources] (lines 38, 63 and 132) fixed: card and footnote corrected. The sentence on the replaced guidance now says "In a news release".
- [sources] (lines 30 and 127) fixed: the WHO news release is in the card's citation and in the footnote.
- [sources] (line 32) fixed: "school work and homework included".
- [sources] (Minor, line 96) fixed: "The American Academy of Pediatrics replaced its earlier guidance in 2026. Its 2026 guide for parents has no daily number."
- [sources] (Minor, line 130) fixed: the committee and the association are in the card's citation and in the footnote.
- [sources] (Minor, line 32, Saudi year) not changed: the checker says keep.
- [safety] (line 36) fixed with the lead's sentence: "These ages were proposals of a commission. Laws on children's access to social networks differ by country and change, so check the rules of your own country." "Not law" is gone. One attempt was made at each official site: legifrance.gouv.fr answered HTTP 403, and the vie-publique.fr page returned no text. No card was made, and nothing about a French law is written.
- [design] (line 24) fixed: the scene is the parents' group chat at 21.00; "The other mother quotes"; "Ines could have written".
- [design] (lines 59, 61-63) fixed: line 59, the heading and its paragraph are cut. Their point stands in "What to do meanwhile" with the WHO and Royal College footnotes. The sentence on screen-free bedrooms and mealtimes went with the paragraph. 584 words.
- [design] (line 38) fixed: "no longer apply".
- [design] (line 80, step 4) fixed: the line from the five days of noticing is taken up.
- [design] (figure) fixed: new title, each body with the ages it covers. The Academy's line says "No daily hour limit", which the parent page supports.
- [design] (Minor, line 32) fixed: one paragraph for each body.
- [design] (Minor, line 61) fixed: the heading is gone.
- Goal: "Say what one official body advises for your child's age, with its name and the year." `## Get help`: "for weeks" removed. The link to the calculator moved to `## Try it`.

## p1-m2-l2

- [sources] (Minor, line 40, size of the three-hour link) not changed: optional, and it would add two more figures to a paragraph that carries four.
- [sources] (Minor, line 34, the built-in part of the link) not changed: optional; twenty more words in a lesson at 587.
- [sources] (Minor, line 74) fixed: the sentence no longer points to the last lesson.
- [safety] (Minor, line 83) fixed: the opening sentence announces the one question and says "You can read what I write."
- [safety] (Minor, line 93) fixed: the fallback is not strengthened ("I go on with the sleep notes, and I ask again at the weekend").
- [design] (line 71) fixed: the first check points to the first question of p1-m1-l3 with a link, and line 74 is "The 2026 review points the same way".
- [design] (line 32) fixed: paragraph and `sanders-2024` line cut.
- [design] (lines 80-87) fixed: "If your child is not yet a teenager, do the sleep notes only, and keep the rest for later."
- [design] (Minor, line 14) fixed: the case of the son and the daughter is the guess; question 2 is new and tests what the three-hour study allows a parent to say.
- [design] (Minor, line 24) fixed: "her older son, Sam".
- [design] (Minor, line 46) not changed: the sources check could not reopen the card's page and found the sentence word for word in its extract, so the source's wording stays. Sources before design.
- [design] (Minor, line 93) fixed.
- [design] (Minor, line 44, "LGBTQ+") not changed: it is the term of the news release, and a gloss would define a group the card does not define. For the translators: one fixed rendering in each language.
- One rule: Sara's scene ends with "Lost sleep is a cost, and a cost is enough to ask his doctor"; `## Get help` uses the rule in place of "on most days". Recall of p1-m1-l2 in step 2: "thank them, and take no phone and ban no app because of it." Spelling: "wellbeing".

## p1-m2-l3

- [sources] (Minor, line 34) fixed: "(pages of 2026)".
- [sources] (Minor, line 130) not changed: the checker says keep. The sentence of line 36 on the lack of evidence stays, so `guideline` holds.
- [safety] (line 75) fixed: the exception is in the lesson, with the recall of p1-m1-l2 for a child who shows something unsafe.
- [safety] (lines 114 to 119) fixed: new explanation; "a cost to sleep is also enough to ask a doctor now" replaces "has lasted for weeks".
- [safety] (lines 54 and 93) fixed: `## Try it` tells a child of about 10 or older and lets them read the page.
- [safety] (Minor, line 134) fixed: second fixed sentence added; "for weeks" and "on most days" removed.
- [safety] (Minor, line 99) fixed: "the screen-time log on the family tablet".
- [design] (line 87) fixed: "The next module looks at one more screen in the room: your own phone."
- [design] (lines 107-112) fixed: question 1 is the Crowding out question.
- [design] (line 48) fixed: the paragraph of the Academy's prompts is cut.
- [design] (figure) fixed: figure removed; the day stands in the first column of the table.
- [design] (line 54) fixed: "If one activity repeated in your five days of noticing, take that one."
- [design] (Minor, line 38) fixed: "each of the five".
- [design] (Minor, line 75) fixed: "In the first module you wrote what happened. This week each day has its own question."
- Also cut: the paragraph on description and judgement (the guess keeps it), as the course-wide note on that idea asks.

## p1-m3-l1

- [sources] (Minor, line 56) fixed: "with most of the participants in China".
- [sources] (Minor, line 115) fixed: "Read as the authors' accepted manuscript." in the card and the footnote.
- [safety] (Minor, line 54) fixed: the sentence is in the lesson, and a `## Get help` section repeats it with the fixed sentence.
- [design] (lines 95-100) fixed: question 2 replaced as proposed.
- [design] (line 14) fixed: the guess starts with the bridge from the first two modules.
- [design] (line 78) fixed: "Change nothing yet." is cut.
- [design] (Minor, line 84) not changed: the charger stays as a way to notice. p1-m3-l3 recalls the three notes of this lesson and the place of p1-m3-l2.
- [design] (Minor, lines 24, 66, 98) fixed: "19.10".
- [design] (Minor, line 54) fixed: "carer".

## p1-m3-l2

- [sources] (Minor, line 41) fixed: the sentence is gone (next line).
- [design] (line 41) fixed: one sentence of recall; the footnote and `## Sources` are removed.
- [design] (line 20) fixed: both sentences cut from the guess explanation.
- [design] (idioms) fixed: "no end that a child can see", "An invented reason", "and make nothing special of it".
- [design] (Minor, line 29) fixed: "You are right, you cannot know. Thank you for telling me."
- [design] (Minor, figure) fixed: both columns say what the child sees and hears.
- [design] (Minor, line 77) fixed: "You will need a place again in the next lesson."
- Cast: the child is Lina, 11, with her father Dani, as in p1-m1-l2. "A morning without school".

## p1-m3-l3

- [sources] (Minor, line 40, "tested once") fixed: the passage is cut.
- [sources] (Minor, line 40, the study's app) fixed: the passage is cut.
- [safety] (line 34) fixed: the second option is cut, so no notification is delayed. New paragraph: the reader stays reachable, leaves the sound on for calls, tells the person to call and tests it once.
- [safety] (line 30) fixed: "Outside the home, the phone comes with you. Its place is the bottom of a closed bag, with the sound on for calls."
- [safety] (line 34, settings move) fixed: the two setting names are cut with the option.
- [safety] (Minor, line 78) fixed: "I get up for a call only" is kept.
- [safety] (Minor, line 30) fixed: the sentence on the bath is added.
- [design] (lines 34, 40) fixed: lines 34 and 40 and the three source lines are cut; "or the option" is cut from Adjust; the challenge in `course.yml` matches.
- [design] (line 30) fixed: the routine may come from the three notes of p1-m3-l1, and the place from p1-m3-l2 if it is out of reach.
- [design] (Minor, line 38) fixed: new paragraph at "We found no trial"; "Your five days are the test." is cut.
- `minutes` 6 to 5 (1080 words).

## p1-m4-l1

- [sources] (lines 64 and 126) fixed: card corrected, footnote copied, and the passage rewritten with the survey of 356 grandparents and "We read the abstract and a news release, not the paper". The sentence on half of a four-hour visit is cut for length; "By the grandparents' own account" stands with the finding that is kept.
- [sources] (Minor, line 60) fixed: "We found no study that tested a map like this one."
- [sources] (Minor, line 62) not changed: the checker says keep.
- [safety] (lines 66 to 72) fixed: paragraph on the "no" that stays a "no"; step 2 lists an adult's own device only if that adult agrees; explanation of check 3 changed as proposed.
- [safety] (line 35) fixed: "For an adult's own device, that is the adult."
- [safety] (Minor, line 62) fixed: the sentence on speech is in a new `## Get help`, with the fixed sentence.
- [safety] (Minor, lines 72 and 93) fixed: both sentences are kept.
- [design] (Minor, worked example) fixed: a table of three lines of Sara's page; steps 1 to 5 of `## Try it` are one line. The fourth line (the father's home) was left out for length; step 6 and check 1 carry the question marks.
- [design] (Minor, line 28) fixed: bridge sentence added.
- [design] (Minor, line 36) fixed: "Screens left on."
- [design] (Minor, line 62) fixed: the 2024 review and its footnote are cut.

## p1-m4-l2

- [sources] (Minor, line 52) fixed: "and smaller after a correction for missing studies".
- [sources] (Minor, line 50) not changed: the checker says keep.
- [safety] (Minor, line 70) fixed: "If a child or an adult does not want visitors to see it, keep it in a drawer."
- [design] (lines 28, 73-74) fixed: seven rows under the five slots, in the lesson and in step 2.
- [design] (line 54) fixed: the habit paragraph and `singh-2024` are cut; line 56, the summary, the third guess option, and question 2 with its explanation are changed as proposed.
- [design] (Minor, line 35) fixed: "an argument about stopping a screen", the words of the first measure; p1-m4-l3 compares with the crosses.
- `harkin-2016` footnote: "Read as the authors' accepted manuscript." "Return to them" for "come back to them".

## p1-m4-l3

- [sources] (line 37) fixed: "in its guide for parents".
- [sources] (lines 142 and 143) fixed: both footnotes copied from the corrected cards.
- [safety] (Minor, line 135) fixed: the one rule ("and so is a child who often cannot stop"), "You do not need to wait."
- [safety] (Minor, line 135) fixed: second fixed sentence added.
- [design] (Minor, line 56) not changed: the link to p2 stays, with the planned slug. For the lead.
- [design] (Minor, line 32) fixed: the five days of noticing are in the first row.
- [design] (Minor, line 96) fixed: the option names the switch.
- [design] (Minor, lines 54, 88, 125, 37, 20) fixed: "repeats most often", "recall the rest", "an honest place to start".
- [design] (Minor, line 48) fixed: "Count from memory, as you did the first time. [...] Then compare with the crosses on your map."
- [design] (Minor, lines 115-118) fixed: question 4 is the call that cannot end.
- [design] (Minor, figure) not changed: kept as the one place where the four counts are seen together, which the checker allows.
- [design] (Minor, line 3) fixed: title "Count your two numbers again, and choose one moment".
- Question 3 cites `orben-2019` in place of `sanders-2024`, which p1-m2-l2 no longer teaches. Question 2 ends on the one rule. "Official body".

## course.yml

- [design] (line 10) changed to `hours: 4`, not to 1. The brief for this revision defines hours as the honest total with exercises, rounded to the half hour: 72 minutes of reading and about three hours of exercises over five weeks (my estimate, lesson by lesson: 7, 10, 10, 15, 10, 20, 25, 12, 10, 15, 10, 24 and 10 minutes). `docs/format.md` still says "exercises not counted": for the lead to settle.
- [design] (line 71) fixed: "Keep one daily routine with your child without your phone for five days. The phone stays in a place out of your reach."
- [design] (line 54) fixed: "Answer one question a day, on paper, about one of your child's screen activities. [...]"
- [design] (line 74) fixed: "in every home where your child spends time".
- [design] (lines 15, 40) fixed: "official body", "official bodies".
- [design] (line 18) fixed: "Count the days with an argument about stopping a screen, and rate your worry, at the start and again at the end".
- [design] (Minor, line 9) fixed: "what your child sees of your own phone".
- [design] (Minor, lines 49, 83) fixed: "Careful reader", "Map maker".
- Module minutes: 23, 17, 16, 16 (each the sum of its lessons).

## The course as a whole

- [safety] (1) fixed: one rule everywhere.
- [safety] (2) fixed: p1-m1-l4 and p1-m2-l3 carry the exception "on the screen or in the room".
- [safety] (3) fixed: home in p1-m1-l2, recalled in p1-m1-l1, p1-m2-l2 and p1-m2-l3.
- [design] (hand-overs) fixed: p1-m1-l4 to p1-m2-l1 (step 4), p1-m2-l1 to p1-m2-l2, p1-m2-l3 to p1-m3-l1, p1-m3-l2 to p1-m3-l3, p1-m3-l3 to p1-m4-l1 (bridge), p1-m4-l1 to p1-m4-l2 (seven rows).
- [design] (ideas taught twice) fixed: the signs of use out of control (p1-m2-l2 links to p1-m1-l3), the 2025 review (cut from p1-m3-l2), description against count and judgement (one guess, in p1-m2-l3).
- [design] (scenes alike) fixed: p1-m2-l1 has its own scene. Minor, not changed: p1-m1-l2 and p1-m3-l2 both open on a day without school; they are now two scenes of the same father and daughter, a module apart.
- [design] (check questions of the kind "someone says X") not changed: minor; the three questions test three different facts.
- [design] (terms) fixed: "official bodies", "We found no study", the 24-hour clock, "without school", "wellbeing", "carer", "repeats".

## Cast

| Name | Who | Lessons |
| --- | --- | --- |
| Sara | Mother of Adam and Sam. Lives with her mother, who is not named | p1-m1-l1, l3, l4; p1-m2-l2; p1-m4-l1, l2, l3 |
| Adam | Sara's younger son, 8 | p1-m1-l1, l2 (guess), l4; p1-m4-l1, l2, l3 |
| Sam | Sara's older son, 13 | p1-m1-l3; p1-m2-l2; p1-m4-l1, l2 |
| Dani | Father of Lina | p1-m1-l2; p1-m3-l2 |
| Lina | Dani's daughter, 11 | p1-m1-l2; p1-m2-l3; p1-m3-l2 |
| Maya | Lina's friend, 12. Her father is not named | p1-m1-l2; p1-m1-l3 (question 1); p1-m2-l3 |
| Ines | Mother of Leo | p1-m2-l1; p1-m3-l3 |
| Leo | Ines's son, 4 | p1-m2-l1; p1-m3-l3 |
| Nour | Mother of Omar | p1-m3-l1 |
| Omar | Nour's son, 6 | p1-m3-l1 |

The boys' father has another home (p1-m4-l1, p1-m4-l3) and no name.

## Cards

Corrected as required by the sources check:

- `aap-2026-digital-ecosystems`: `citation` names the news release and the parent page; `url` is the news release; the former DOI is kept in `notes`.
- `who-2019-under5`: the news release of 24 April 2019 in `citation`.
- `elias-2019`: `citation`, `population` (online survey of 356 grandparents), one more extract (the abstract's sentence, as quoted by the sources check), `limits`, and the first `supports` line. I did not open the abstract myself: the additions are the checker's.
- `radesky-2022`: first `supports` line.
- `panova-2018`: third `supports` line.

Corrected as advised:

- `schaffner-2025`, `parry-2021`, `heitmayer-2021`, `harkin-2016`, `bradshaw-2025`: what was read is in `citation`. `dekker-2025`: "Read as Chapter 2 of the first author's 2026 University of Amsterdam thesis, which reprints the article", from the card's own notes.
- `aep-2025-plan-digital-familiar`: the committee and the association in `citation`; the checker's two observations in `notes`.
- `loid-2020`: second `supports` line cut.
- `kim-2022`: third `supports` line.

No card was added. No longer cited by p1 after the cuts: `radesky-2022`, `sanders-2024`, `singh-2024`, `fitz-2019`, `apple-2026-scheduled-summary-help`, `google-2026-android-modes-help`. `zhang-2025` and `mallawaarachchi-2024` are still cited in p1-m3-l1.

## For the second round

- p1-m1-l1 as a `view` lesson: whether the new paragraph on the hard moment and check question 3 read as an allowed move and not as permission to force a stop.
- The one rule in practice: in p1-m2-l2 Sara sees lost sleep and "a cost is enough to ask his doctor". Whether that is the right weight for three late nights.
- Sam is now the boy of p1-m1-l3 and of p1-m2-l2: whether the two scenes agree (no cost in the first, lost sleep in the second).
- `hours: 4` against `docs/format.md`.
- France: a search (not an opened page) names a law of 24 August 2026 and a decision of the Conseil constitutionnel. Nothing of it is in the lesson. If someone can open the official page, a card could replace the general sentence.
- `npm test` has one failing test, "the empty catalogue of this repository passes". It fails on the p2 link of p1-m4-l3, which was there before this revision.
