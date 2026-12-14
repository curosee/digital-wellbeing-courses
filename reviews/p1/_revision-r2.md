# p1: revision, round 2

Revised on 14 December 2026 after `_sources-r2.md`, `_safety-r2.md`, `_design-r2.md`, and the two scores `_score-r1-a.md` and `_score-r1-b.md`. Line references are the checkers' own (lesson files at the hashes in their tables). All thirteen lessons and `course.yml` changed. `reviewed` is 2026-12-14 in every lesson.

`node scripts/check.mjs --course p1`: 1 error, 0 warnings. The error is the link to the next course (`/courses/set-up-screens-at-home`, p1-m4-l3), which does not exist yet. `npm test` fails one test on that same link, as before.

Words after revision (`scripts/lib/text.mjs`):

| Lesson | `## Lesson` | Exercise | To read | minutes | Figure | Hash |
| --- | --- | --- | --- | --- | --- | --- |
| p1-m1-l1 | 598 | 199 | 1307 | 6 | timeline (new) | 84f43a07dfb780eb |
| p1-m1-l2 | 551 | 180 | 1157 | 6 | none (table) | 47e20bcb04189e4e |
| p1-m1-l3 | 600 | 157 | 1245 | 6 | scale (kept) | bea880e836b1ed3d |
| p1-m1-l4 | 549 | 78 | 1075 | 5 | none (table) | 8200e23e7acbc116 |
| p1-m2-l1 | 597 | 164 | 1217 | 6 | none (table replaces it) | 4e0f57ea888e45ea |
| p1-m2-l2 | 600 | 200 | 1273 | 6 | bars (new) | 342ed2e4c3e67ec4 |
| p1-m2-l3 | 600 | 139 | 1182 | 6 | none (table) | 62e514d957bc9910 |
| p1-m3-l1 | 568 | 113 | 1132 | 6 | bars (kept) | cba083d5a2095c00 |
| p1-m3-l2 | 531 | 98 | 1063 | 5 | compare (new content) | e069402a8ef66858 |
| p1-m3-l3 | 582 | 120 | 1181 | 6 | none (table) | ab2bc5be102b5051 |
| p1-m4-l1 | 599 | 130 | 1139 | 6 | none (two tables) | 2fd5cfc55570c7b7 |
| p1-m4-l2 | 562 | 106 | 1043 | 5 | none (two tables) | 07ffc8d0eb4ca743 |
| p1-m4-l3 | 513 | 84 | 1262 | 6 | timeline (new content) | 4e7c3200b52805d7 |

Module minutes: 23, 18, 17, 17. `hours: 1`.

## Decisions applied across the course

- **Printables.** `/printables/notice-sheet` is linked in p1-m1-l4, p1-m2-l3 and p1-m3-l3, and `/printables/screen-map` in p1-m4-l1 and p1-m4-l2, each time with "or draw it on paper". The three lessons that use the notice sheet now use its four columns (day and time, what happened, what I did or said, what I noticed). For the maker of the screen map: p1-m4-l2 uses five marks, a dot (●), a circle (○), a square (□), a cross (×) and a star (★). The legend on the sheet should match.
- **Figures.** Three `compare` figures that repeated their paragraph are gone (p1-m1-l1, p1-m2-l1, p1-m2-l2). The `compare` in p1-m3-l2 is kept as a type with new content: four different tasks on the left, "The back of a phone" four times on the right, which the text does not show. The timelines of p1-m4-l1 and p1-m4-l3 are replaced (tables) or filled with Sara's two counts and the two dates. Each module has at least one figure.
- **The four logs.** p1-m1-l4 is the only five-day watch. p1-m2-l3 is one sitting with the child, on the same sheet. p1-m3-l3 keeps five rows, on the notice sheet. p1-m4-l2 opens on Sara's finished page, and the reader looks for the pattern before marking.
- **Keep, adjust or drop.** The three bullets stand once, in p1-m1-l4. p1-m2-l3, p1-m3-l3 and p1-m4-l2 refer to it in one sentence, and keep only what is specific to them.
- **The help rule.** In full twice in p1-m1-l3 (the rule, and `## Get help`), and in the `## Get help` of p1-m1-l2, p1-m1-l4, p1-m2-l2, p1-m2-l3, p1-m4-l2 and p1-m4-l3. Elsewhere a few words, with a link or the name of the lesson (p1-m1-l4 check 3, p1-m2-l2 Sara's scene, p1-m2-l3 check 2, p1-m4-l3 check 2).
- **Never punish for showing.** The paragraph has one home, p1-m1-l2. p1-m1-l1, p1-m2-l2 and p1-m2-l3 each keep one sentence, because the standard requires it in an exercise that asks a child to show or tell.
- **Honest length.** Said in `course.yml` (description) and in p1-m1-l1 (end of the lesson): about an hour of reading, four to five weeks of short notes, about one module a week, the first three tasks in the same week.
- **Check questions.** All 54 questions (guesses included) were reviewed. Every wrong option is now a belief or a move of a caring parent. The right answer is the single longest option in 0 of 54, and its place is first 16 times, second 20 times, third 18 times. Each module has at least one question on the reader's own notes or words: p1-m1-l2 (3), p1-m1-l3 (3), p1-m1-l4 (1 to 3), p1-m2-l1 (3), p1-m2-l2 (2), p1-m2-l3 (2), p1-m3-l3 (1), p1-m4-l2 (2), p1-m4-l3 (5). No free-text question was added.

## p1-m1-l1

- [safety] (line 73) fixed: the checker's paragraph, with the limit (only without touching what Adam holds), the next step (she lets the episode end, "we talk tomorrow, before the screen goes on") and the tablet on the table the next evening.
- [safety] (line 93) fixed: the checker's wording in `## Try it`, a teenager's own phone included. The sentence "Keep that paper [...]" is cut to pay for it (199 words).
- [safety] (line 119) fixed: check 3 now puts the tablet in the child's hands. The right answer is to say the agreement once, let this episode end and talk tomorrow. The explanation carries the checker's two sentences. The option "take the tablet gently out of their hands" is a wrong answer.
- [safety] (line 132) fixed: "If stopping a screen ends in hitting, broken things or fear". No "often".
- [safety] (Minor, line 130) fixed: "and take no device away and ban no app on the spot."
- [design] (Minor, line 54) fixed: the news-release sentence and the `aap-2026-digital-ecosystems` line are cut.
- [design] (Minor, lines 54, 56) fixed: one sentence, "The stop that Sara and Adam agree on below is our view."
- [design] (Minor, line 93) fixed: "keeps playing after the stop".
- [sources] (Minor, line 54) fixed: "Over 10 to 17 days".
- [scorers] figure: `timeline` "One evening with autoplay on". It shows what the text did not say: whenever the parent calls, the child is in the middle of a story. The cards do not describe a countdown or a box over the credits, so the figure names neither.
- [scorers] punchlines (lines 50, 62) fixed: the two-minute paragraph is cut (also for length), and "When the second episode ends, the screen waits." is one sentence.
- [scorers] dialogue fixed: Sara starts well, Adam still pushes back, she gives way ("really the last"), and then takes it back.

## p1-m1-l2

- [safety] (line 115) fixed: `## Get help` says: do not answer the person, delete nothing, do not copy, forward or show a sexual picture of a child, write down names, dates and words, report the account in the app, and ask for help the same day, with the police or the child protection service of your country first.
- [safety] (line 76) fixed: "Do not answer the person." added (180 words).
- [design] (Minor, lines 76-78) fixed: the writing is step 5, then the exception, then the link to the conversation starters.
- [design] (Minor, line 63) fixed: the three sentences on the 238 studies and the `bradshaw-2025` line are cut; "One finding is close to it."
- [design] (Minor, line 59) not changed: the checker says it may stay.
- [sources] (Minor, line 63) fixed: "In the news release for their 2024 report, the US National Academies name [...]".
- [sources] (Minor, line 76) fixed: "may not show you the next time".
- [scorers] punchline (line 55) fixed: "The guess showed him what he had assumed."
- [scorers] check 2: the option "Friends in a game are not real friends" is replaced by two kind replies that still turn the answer into the parent's plan.

## p1-m1-l3

- [sources] (Minor, line 60) fixed: "neither body sets a threshold for asking".
- [safety] (Minor, line 42) fixed: caption ends "or earlier if you are worried".
- [design] (Minor, line 30) fixed: the paragraph on 1 to 3 in 100 is cut, with `stevens-2021` and `kim-2022`.
- [scorers] the question the text answered itself (line 14) is cut.
- [scorers] the "addiction" question is shown as contested: the 2020 commentary (DSM-5 of 2013; its authors argue for a wider classification) next to the 2026 evaluation.
- [scorers] the sentence on "a promotion at work" (`panova-2018`) is replaced by `parry-2021`: scores on "problematic use" questionnaires were only weakly linked with logged use, with the limit that the review had too few studies of teenagers.
- [scorers] the help rule stands in full twice (line 66 and `## Get help`). `## Try it`, the plan line, check 3 and the takeaway now say "a cost" or "one cost".
- [scorers] "Do not tell [...]. Say [...]." (line 83) rewritten. "His marks hold" is now "his school marks are the same".
- Check 3: "Wait a month" and "Take every screen away" are replaced by "talk first, and ask a doctor only if the talk does not help" and "move the phone, and look again in a month", the two waiting times the safety check names.

## p1-m1-l4

- [safety] (Minor, line 77) fixed: the plan line carries the exception.
- [safety] (Minor, line 40) fixed: "say it openly".
- [design] (Minor, line 54) fixed: "from Sam's hands"; the table now names the child in each row.
- [design] (Minor, line 26) fixed: "you add nothing new".
- [design] (Minor, line 58) fixed: "read the five lines together".
- [scorers] the line now has the four columns of the notice sheet, with two of Sara's days as rows. "Keep, adjust or drop" is explained in full here, and the lesson says that the same three choices return.
- Checks: "Which punishment fits?" and "Decide that your child has gaming disorder" are replaced.

## p1-m2-l1

- [design] (Minor, line 73) fixed: the hand-over names the next lesson and the last one.
- [sources] (Minor, line 115) fixed: "In 2019 the UK's Royal College pointed to what a screen replaces".
- [scorers] the seven paragraphs and the `compare` figure are one table: body and year, young children, older children.
- [scorers] Royal College: its page was opened once (new card `rcpch-2026-early-years-consultation`). In February 2026 the College supported WHO's hour for ages 2 to 4. The table and the text date its three positions (2019 guide, archived; February 2026 response), and the text says that its position for older children may differ today from 2019.
- [scorers] "From age 6, most of these bodies give no number" is replaced by the count: two stop before that age, two give a number, two give none, and the Royal College's archived guide gave none.
- Not taken (a scorer's note, not one of the twenty): "proposed revisions" for Spain. The sources check of round 1 found the same lines on the association's own site, and the sentence was cut again for length.

## p1-m2-l2

- [safety] and [design] (line 74) fixed: Sara's two lines now show a cost on its face (three school nights, two hard mornings). She does two things in the same week: the talk, and an appointment with Sam's doctor, with Sam told why.
- [safety] (line 85) fixed: the checker's paragraph in `## Try it`.
- [safety] (Minor, line 87) fixed: a child of about 10 or older is told about the sleep notes.
- [design] (line 26) fixed: the sentence is cut.
- [design] (Minor, question 2) fixed: the checker's question on the reader's own notes, with the options brought to the same length.
- [design] (Minor, line 14) fixed: "According to what large studies found".
- [sources] (Minor, lines 36 and 42) fixed: "we read its news release"; "The same news release names benefits."
- [sources] (Minor, lines 20 and 109) fixed: `[^tolboll-2026]` in the guess explanation, `[^riehm-2019]` in the explanation of question 1 (question 2 is new).
- [sources] (Minor, line 26) moot: the sentence is cut.
- [scorers] the caution on the measure is added and marked as ours, because the card gives it as the card writer's caution, not the author's.
- [scorers] "the study behind the three hours" is now "One US study with this figure", compared with teenagers "who reported no use at all".
- [scorers] Orben: "technology use in general, not social media alone".
- [scorers] figure: `bars` from `orben-2019`: at most 0.4 parts of 100, and the remainder. The caption says that the second bar is 100 minus 0.4 and that a small part is not proof of safety. For the sources check: 99.6 is arithmetic, not a number of the card.
- [scorers] "at the weekend" is "on a day without school". The sign is called "lost control" in the goal, the list, the checks and the takeaway, as in p1-m1-l3.
- Cut for length: the second mention of the 2026 review (line 72).

## p1-m2-l3

- [sources] (line 42) fixed: the checker's row, word for word, numbered "1." in place of "Day 1." because the five days are gone. `evidence: guideline` stays.
- [design] (Minor, line 100) fixed: the explanation of the new question 2 has two messages: describe first, and asking a doctor about sleep does not wait.
- [scorers] rewritten as one sitting with the child, on the sheet of p1-m1-l4, about the line that repeated most. Worked example: Dani and Lina, with the two answers under "Crowding out". Ages: under about 6 the parent answers alone; a teenager may write alone or refuse.
- Title, summary, goal, challenge and badge text follow. `minutes` 5 to 6.
- For the lead: `docs/curriculum/parent.md` still names this lesson "Five questions in five days".

## p1-m3-l1

- [safety] (Minor, line 84) fixed: a high shelf in the same room, with the sound on for calls.
- [design] (Minor, line 32) fixed: the two sentences that the figure repeats are cut.
- [design] (Minor, line 84) fixed: "Then I have to stand up for each pickup, and I notice that I stand up."
- [scorers] Zhang: "The link was moderate, and most of the studies asked their questions once."
- [scorers] two source lines now say "Read as the abstract." "The work that followed her home" is "messages from work".

## p1-m3-l2

- [design] (Minor, line 91) fixed: "I answered you sharply."
- [design] (Minor, line 24) fixed: "It is early evening." "This morning he told Lina to stop her game."
- [sources] (Minor, line 43) fixed: "We think that a child is told to stop [...]".
- [scorers] dialogue: Dani's first repair fails ("You said that last time"), Lina leaves, and he tries again ten minutes later, with the message sent and the phone on the shelf.
- [scorers] "five words are enough" is "keep it very short".
- [scorers] and [safety, course]: short `## Get help` added.

## p1-m3-l3

- [safety] (line 82) fixed: the checker's plan line, with the bath.
- [safety] (line 34) fixed: the checker's two sentences.
- [design] (Minor, line 32) fixed: "out of your reach and out of your sight".
- [scorers] Ines's five rows are on the notice sheet. The three bullets are one sentence with a link, plus Ines's own adjustment.
- [scorers] guess: the right option no longer states one study of 37 as a fact ("Your own hand, with no alert before it").
- [scorers] check 3 recalls the lesson on asking (module 1). "The experiment needs honest lines, not a perfect week." is gone with its question.
- Short `## Get help` added. `minutes` 5 to 6.

## p1-m4-l1

- [safety] (Minor, line 86) fixed: "If you draw alone, show the page to everyone who is on it before you hang it up."
- [design] (Minor, line 72) fixed: the Elias paragraph and its source line are cut; one sentence says that we found no study of a map or of two homes.
- [sources] (Minor, line 72, both points) moot: the passage is cut. The card is corrected all the same.
- [scorers] Sara's page is the worked example: five lines of devices, the father's home with question marks, and one weekday with the five slots across. The timeline figure is gone.
- [scorers] "A question mark is true. A wished rule is not." is replaced.
- `madigan-2020` line: "Read as the abstract." `minutes` 5 to 6.

## p1-m4-l2

- [safety] (Minor, line 38) fixed: "An adult who stayed off the map stays off the marks too."
- [safety] (Minor, no line) fixed: `## Get help` added, with what to do if the marking leads to arguments or someone feels watched.
- [design] (Minor, lines 33-34, 44) fixed: a circle and a square in place of "S" and "N".
- [scorers] the lesson opens on Sara's finished week (legend, then seven days by five slots). The reader is asked to find a slot that went badly more than once and one that went well, before the text says what Sara circled. Her four crosses agree with her count of four days in p1-m4-l3.
- [scorers] check 2 recalls the first lesson of the course from the reader's own crosses.
- `loid-2020` line: "Read as the abstract." `minutes` 6 to 5.

## p1-m4-l3

- [design] (Minor, line 37) fixed: the checker's sentence; the two footnotes and their source lines are gone.
- [design] (Minor, line 20) fixed: the checker's explanation.
- [design] (Minor, line 101) fixed: "on days without school".
- [design] (Minor, line 56) not changed: the link to p2 stays, for the lead.
- [sources] (Minor, line 113) fixed: "In a news release for their 2024 report [...] across the whole population."
- [sources] (Minor, line 120) fixed: "This is our view. We found no study that tested it."
- [scorers] "One week was a look" is "This course was a few weeks of looking"; the scene says "five weeks ago".
- [scorers] the timeline shows Sara's two counts (5 of 7 and worry 7; 4 of 7 and worry 6) and the two dates.
- [scorers] the fallback names one experiment: the five days of noticing, on the slot with the most crosses.

## course.yml

- Description: the honest length. Challenge of module 2: "Five questions in one sitting". Badge of module 2 and challenge of module 1 reworded. Module minutes 23, 18, 17, 17.
- [sources] (outside its role, `hours`) : `hours: 1` stays, as the lead decided.

## The twenty changes of the scorers

Applied: A1, A2, A3, A4, A5, A7, A8, A9, A10, B1, B2, B3, B5, B6, B7, B8, B9, B10.

Applied in part:

- **A6.** Plausible options and one retrieval question in p1-m3-l3 and in p1-m4-l2: done. "One question per module where the parent writes the sentence": not done. The format has no free-text question, and the lead decided against adding one. Questions on the reader's own notes take its place.
- **B4.** Zhang: done. Bradshaw ("a moderate link"): not done. The design check asked to cut the finding (p1-m1-l2, line 63), and the lesson no longer cites it.

## Cast

| Name | Who | Lessons |
| --- | --- | --- |
| Sara | Mother of Adam and Sam. Lives with her mother, who is not named | p1-m1-l1, l3, l4; p1-m2-l2; p1-m4-l1, l2, l3 |
| Adam | Sara's younger son, 8 | p1-m1-l1, l2 (guess), l4; p1-m4-l1, l2, l3 |
| Sam | Sara's older son, 13 | p1-m1-l3, l4; p1-m2-l2; p1-m4-l1, l2 |
| Dani | Father of Lina | p1-m1-l2; p1-m2-l3; p1-m3-l2 |
| Lina | Dani's daughter, 11 | p1-m1-l2; p1-m2-l3; p1-m3-l2 |
| Maya | Lina's friend, 12. Her father is not named | p1-m1-l2; p1-m1-l3 (question 1); p1-m2-l3 |
| Ines | Mother of Leo | p1-m2-l1; p1-m3-l3 |
| Leo | Ines's son, 4 | p1-m2-l1; p1-m3-l3 |
| Nour | Mother of Omar | p1-m3-l1 |
| Omar | Nour's son, 6 | p1-m3-l1 |

The boys' father has another home (p1-m4-l1, l2, l3) and no name. Ines's sister (p1-m3-l3) has no name.

## Cards

Added:

- `rcpch-2026-early-years-consultation`: the College's own page, opened once on 14 December 2026 through an automated reader. It returned the sentences in short segments, so the extracts are segments. The card supports one claim: in February 2026 the College supported WHO's hour for ages 2 to 4.

Citation corrected, so that the footnote says what was read:

- "Read as the abstract." added to `stevens-2021`, `kim-2022`, `wegmann-2026`, `orben-2019`, `toledo-vargas-2025`, `mallawaarachchi-2024`, `madigan-2020`, `loid-2020`.
- "Read as the summary only." added to `us-surgeon-general-2023-social-media`.

Corrected as the sources check advised:

- `elias-2019`: the abstract's sentence as an extract, the limit on non-interactive use, the note on where the abstract was opened.
- `aap-2026-five-cs`: the second extract completed, and one `supports` line for "Child". Both are the checker's quotations; I did not open the page.
- `us-surgeon-general-2023-social-media`, `panova-2018`, `bradshaw-2025`: a note that the extracts were verified on 14 December 2026.
- `rcpch-2026-screen-time-resources`: the note on the consultation response now points to the new card.

No finding, number or older extract of a card was changed. Newly cited by p1: `parry-2021` in p1-m1-l3, `rcpch-2026-early-years-consultation` in p1-m2-l1. No longer cited by p1: `stevens-2021`, `kim-2022`, `panova-2018`, `bradshaw-2025`, `elias-2019`. `aap-2026-digital-ecosystems` is now cited in p1-m2-l1 only, and `who-2019-under5` in p1-m2-l1 only.

## For the scorers and a last check

- p1-m2-l2, the bars figure: whether 0.4 against 99.6 reads as "small" and not as "safe". The caption and the paragraph after it both say that it is not proof of safety.
- p1-m2-l1, the table: footnote marks stand in the first cell of each row. Whether the site renders them there.
- p1-m4-l2, the marks: five symbols in two tables. Whether the site's fonts and a screen reader carry them.
- p1-m2-l3 is an `experiment` in format and one sitting in shape. The format's "5 to 7 days" is not met, by the lead's decision.
- Three lessons sit at 600 words and three at 597 to 599.
