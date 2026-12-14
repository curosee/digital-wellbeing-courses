# t1: revision, round 1

Checks answered: `_sources-r1.md`, `_safety-r1.md`, `_design-r1.md`, with `_handover.md` ("What stage 1 lessons still need") and `_cast.md` read as findings. Decisions given by the lead are marked "(decision)". Word counts are those of `scripts/check.mjs` (reading words = Guess, Lesson, Try it, Check, Takeaway). Result: `node scripts/check.mjs --course t1` gives 0 errors, 0 warnings, 6 notes (cards opened as abstracts: allcott-2026, abrahamsson-2024, saferinternet-2019-zeitstress, saudi-moe-2025-generative-ai-education, mcdaniel-2023, eurofound-2021-right-to-disconnect).

| Lesson | Lesson words | Exercise words | Reading words | minutes |
| --- | --- | --- | --- | --- |
| t1-m1-l1 | 563 | 168 | 1,213 | 6 |
| t1-m1-l2 | 522 | 124 | 1,101 | 6 |
| t1-m1-l3 | 531 | 120 | 1,106 | 6 |
| t1-m2-l1 | 551 | 96 | 1,113 | 6 |
| t1-m2-l2 | 550 | 109 | 1,125 | 6 |
| t1-m2-l3 | 582 | 118 | 1,194 | 6 |
| t1-m2-l4 | 512 | 135 | 1,151 | 6 |
| t1-m3-l1 | 600 | 104 | 1,189 | 6 |
| t1-m3-l2 | 568 | 98 | 1,148 | 6 |
| t1-m3-l3 | 597 | 116 | 1,169 | 6 |
| t1-m3-l4 | 595 | 114 | 1,202 | 6 |
| t1-m4-l1 | 599 | 138 | 1,229 | 6 |
| t1-m4-l2 | 567 | 177 | 1,238 | 6 |
| t1-m4-l3 | 535 | 144 | 1,102 | 6 |
| t1-m4-l4 | 598 | 93 | 1,270 | 6 |

`course.yml`: module minutes 18, 24, 24, 24 (90 in all), `hours: 2` (90 minutes rounded). "The reading takes about an hour and a half" still holds. No label changed: every lesson keeps the label the sources check confirmed.

Across the course:

- The teacher's fixed sentence (decision) now stands after the danger sentence in every `## Get help` of the course, so in every module at least once (all four modules are free).
- One answer to "what is the first thing to say" (decision): say back what the parent said first; with a worried parent then ask "What have you already tried?"; the closing question ends the talk. t1-m1-l1 (Ines's second ending, plan line, check 2), t1-m2-l1 and the review (check 1, short answer 3) now say the same.
- No pupil discloses home life, screen use or sleep in front of others (decision): every count in the course is a folded slip from every pupil in a box, counted after the pupils have gone. No raised hands remain anywhere.
- Printables written for parents (decision, standing rule): `/printables/notice-sheet` is no longer linked (t1-m2-l4, t1-m4-l3); it prints "If anything is unsafe or frightening, step in at once", which tells a teacher to do what the course tells them not to. The reader draws the same columns on paper, with the sheet's column names. `/printables/conversation-starters` is no longer linked (t1-m2-l1): it is the supporter set (code H1), for ages 13 to 17 and adults, and does not fit a parent of a pupil of 11. The blank family agreement takes its place. Kept: `/print/bedtime-chart-blank`, `/print/family-agreement-blank`, `/printables/activities`, `/printables/activity-cards-together`, `/printables/screen-free-week`: each goes home for the family's own use, and their printed lines (read in `messages/en.json` and the content index) hold nothing a teacher may not hand out. `/print/sticker-chart-7` was cut from t1-m3-l3 for length.
- Voice (design, course as a whole, minor): the closing "That X is our view" is varied in five lessons (t1-m1-l3, t1-m2-l3, t1-m3-l1, t1-m3-l3, t1-m4-l2).
- "marks" for school results (design, t1-m1-l2): "school results" in t1-m1-l2 and t1-m3-l3; "marks" now means tally marks or marks on slips only.

## t1-m1-l1

- [sources] (line 20, minor) fixed: guess explanation now "In one trial of an internet-safety programme, pupils knew more afterwards, and what they did online was no different from pupils in other schools." The summary says the same.
- [sources] (line 47, minor) fixed: figure columns "Higher than in other schools" and "No different"; alt text to match.
- [safety] (line 135) fixed: teacher's fixed sentence after the danger sentence.
- [design] (lines 111 to 116) fixed: check 2 asks "Which answer leads to an agreed next step?"; right option "So they know it, and the evenings are the same. What is one thing you would like to try this week?"; explanation as proposed. The lesson body now says that Ines first says back what Dani told her, then asks the closing question, and the plan line does the same (decision: one answer across the course).
- [design] (line 84) fixed: "You need five minutes." opens the Try it.
- [design] (line 67, minor) fixed: "Ines will teach it again, and the evening at home will not change."
- [design] (line 26, minor) fixed: the one-line paragraph joined to the scene.

## t1-m1-l2

- [sources] (line 28) fixed: "middle and high schools, with pupils aged about 11 to 18, that locked phones in pouches", as the check wrote it.
- [sources] (line 36) fixed: "pupils' reported wellbeing seemed to dip in the first year and to rise in later years, which the authors call suggestive. Average test scores hardly changed."
- [sources] (line 36) fixed: "A Norwegian working paper ... compared middle schools before and after a ban." No ages added: no card gives them.
- [sources] (line 30) fixed (decision): "The English study found no difference in disruptive behaviour in class." stands under a new "In class." paragraph, beside the US attention result.
- [sources] (line 109) fixed (decision): takeaway now "Schools with a phone rule have less phone use in school time, lower use at home is not shown, and studies of wellbeing and school results disagree, some finding gains."
- [sources] (line 38, minor) fixed: "None of these is a trial, and each comes from one country, so none can prove what a rule causes."
- [sources] (line 28, minor) fixed: the card citation of allcott-2026 now says what was read (see Cards).
- [safety] (line 115) fixed: teacher's fixed sentence after the danger sentence.
- [design] (lines 28 to 38) fixed (decision: cut one source): both Dutch sentences cut and carrion-braakman-2025 dropped from `## Sources`; the US attention sentence moved under "What is not shown"; the two long sentences split as proposed.
- [design] (line 42) fixed: "2,531 teachers in state schools in the United States".
- [design] (lines 4, 36, 94, 98) fixed: "school results" in the summary, the body, Maya's sentences and check 2 (option and explanation).
- [design] (line 82, minor) fixed: "Then I state my school's rule as it is, and with a parent I ask the closing question".
- [design] (line 102, minor) fixed: option "Wait for the next study before you decide how to hold the rule."; the explanation now answers it.

## t1-m1-l3

- [safety] (line 113) fixed (decision): "do not look at it, copy it, forward it, keep it or show it to anyone. Do not delete it, and do not ask the pupil to delete it. Tell the safeguarding lead at once."
- [safety] (line 117) fixed: teacher's fixed sentence after the danger sentence.
- [safety] (line 111, minor) fixed: "If the pupil tells you more, listen, and ask nothing more."
- [safety] (line 115, minor) fixed: the after-hours line now links to t1-m4-l1, which has the evening steps since this round.
- [design] (lines 28 to 31, minor) fixed: short row labels as proposed.
- [design] (line 92, minor) fixed: "Row D, because it has the highest total."
- [design] (line 47, minor) fixed: the punchline line cut.
- [design] (minor, no keep/adjust/drop) not changed: the checker asks for no edit; the week tests no change.

## t1-m2-l1

- [sources] (line 61, minor) fixed: "low or very low in quality".
- [sources] (line 27, minor) fixed: Ines's wrong first turn now ends "and less screen time in the evening"; no hour figure anywhere in the course.
- [safety] (line 119) fixed: the writer's own sentence replaced by the safety check's wording, after the danger and teacher sentences: "A parent may tell you that they cannot go on. If the person talks about hurting themselves or not wanting to be alive, get help today and stay with them. Tell your school's safeguarding lead the same day too, because it may concern the children."
- [safety] (line 121) fixed: teacher's fixed sentence after the danger sentence.
- [design] (line 38, minor) fixed: "five tips in one breath" (with the sources fix the first turn holds five tips and no hour limit) and "she closes the subject".
- [design] (lines 96 to 97, minor) fixed: "What worries you most about the evenings?" and "a child of that age".
- Brief (a linked sheet must fit the reader) fixed: `/printables/conversation-starters` replaced by the blank family agreement for ages 11 to 14 (see "Across the course").

## t1-m2-l2

- [safety] (line 126) fixed: teacher's fixed sentence after the danger sentence.
- [design] no problem found; no change.

## t1-m2-l3

- [safety] (line 39) fixed (decision): choice 4 rebuilt on folded slips from every pupil, in the design check's wording (a blank slip looks like any other; counted after the pupils have gone; about three minutes; never ask who did not, never ask why).
- [safety] (line 51, figure) fixed: Day 7 "Folded slips from every pupil in a box. Count later." (the check's longer label is over the 60 characters a timeline label takes); alt text to match.
- [safety] (line 69) fixed: Try it step 4 "write when the slips go round on day 7, and cut one slip for each pupil".
- [safety] (line 78) fixed: "Then I ask the class to write on slips without names what would make it easier, and I shorten the request. I do not ask who has done it."
- [safety] (line 92) fixed: check 2 right option "Give every pupil a slip to mark or leave blank, fold and put in a box, and count the marks later."; explanation as the design check wrote it.
- [safety] (line 115) fixed: teacher's fixed sentence after the danger sentence.
- [sources] (line 101, minor) fixed: "two months later the teenagers did not report following media rules any more than the others."
- [design] (lines 39, 51, 69, 89 to 94) fixed: as above.
- [design] (line 67) fixed: "If it asks for two different actions, cut one."
- [design] (line 96, minor) fixed: "with the media plan trial in mind".
- [design] (line 99, minor) fixed: option "Then ask each family to show you the agreement on the wall at home."
- [design] (minor, day 1, 3, 7 taught twice) fixed in t1-m2-l4 (see there).
- [design] (update `_cast.md`) fixed: Ines's count and the standing rule "Count without names" now describe slips.
- Voice: "That this helps is our view" became "We would add both, though nobody has tested a teacher's sheet."

## t1-m2-l4

- [safety] (line 24) fixed (decision): the scene now happens after the pupils have gone; every pupil put a folded slip in the box that morning, in the words the design check gave; Ines counts nine marks.
- [safety] (line 38) fixed: "Before the first task, every pupil puts a folded slip in the box. Count the marks after the pupils have gone ... Thank the class as a whole. Do not watch who puts in which slip, and do not comment on the number."
- [safety] (line 40) fixed: "A mark is a pupil's word, and some pupils mark a slip to please their teacher, even without a name."
- [safety] (lines 81, 84) fixed: check 1 stem "While the slips go into the box, a pupil calls out the name ..."; right option "Say 'We do not say who. Every slip goes in folded', and go on with the day."
- [safety] (line 110) fixed: teacher's fixed sentence after the danger sentence.
- [safety] (line 96, minor) fixed: "Listen, thank the pupil, say that the sheet does not matter, and tell the safeguarding lead today."
- [design] (lines 24, 38, 40, 81 to 86) fixed: as above.
- [design] (minor, "Day 3" section) fixed: the section is cut; the reminder is one clause in "Day 1" and step 2 of Try it, with its example sentence.
- [design] (line 48, minor) fixed: Keep now reads "near your guess or above it, and above your last count if you have one. The week cost you little".
- [design] (t1-m3-l3 seam) fixed: "The next module moves to your own classroom, and to one week with families."
- Brief (a linked sheet must fit the reader) fixed: the notice sheet link is cut; the reader draws the three rows and the three choices on paper.
- `minutes` 5 to 6 (1,151 reading words).

## t1-m3-l1

- [safety] (line 112) fixed (decision): "Do not look at such an image, copy it, forward it, keep it or show it to anyone. Do not delete it, and do not ask the pupil to delete it."
- [safety] (line 34, minor) fixed: "A pupil who takes out a phone to tell you something worrying is not breaking the rule: thank them, do not look, and pass it on."
- [sources] (line 57, minor) fixed in part: "about 79,000 students, on average about 16 years old". "From primary school to university" left out for length (the lesson stands at 600 words).
- [design] (lines 24, 34, 86) fixed (decision): Maya's first response is her school's own step, "Phone on my desk, please. It goes to the office until the end of the day.", twice at most, then the school's step after the lesson; "Phone in your bag, please" is named only as the reader's option where the school allows a first reminder. Check 1, Try it step 4, t1-m3-l4 and `_cast.md` match.
- [design] (line 26, minor) fixed: one sentence, "The school had a rule, and each time she held it in a different way: a joke, a sigh, a threat that she did not carry out."
- [design] (line 95, minor) fixed: option "Phones are not allowed, because they ruin concentration for everyone."; explanation now says why that reason does not serve.
- Length: the medical sentence, the English guidance sentence and step 5 were tightened to pay for the additions. Voice: the "our view" line became "One sentence and one steady response are our suggestion, untested in class."

## t1-m3-l2

- [sources] (line 44, minor) fixed: "Essays by pupils of about 13 in the United States".
- [design] (lines 50 to 63) fixed: the scale now pairs each level with a sample task ("No AI: a paragraph that argues", "Ideas only: choosing a topic", "With a note: a summary of sources"), so it teaches the match between a task and a level. A `scale` point holds a label only, so the task sits in the label.
- [design] (lines 104 to 105, minor) fixed: option "It is the same level that colleagues set for their own tasks."; explanation answers it.
- [design] (line 24, minor) fixed: "the argument does not lead to a point".
- [design] (minor, two actions in the goal) not changed: the checker asks for no edit.
- [safety] no problem found.

## t1-m3-l3

- [sources] (line 32) fixed (decision): "Of the 682 pupils who answered, with an average age of 8 and a half, 72 percent said that they managed at least seven days. More than half reported using screens less a few days or weeks later, with nothing measured before." The paragraph still says who wrote the survey, that there was no comparison group and that only pupils who chose to answer were counted.
- [design] (lines 18 to 20) fixed (decision): the guess now asks what the pilot found four weeks after a screen-free week at home; right option "A few narrow changes, but not the overall drop", which the mcdaniel-2023 abstract states. Our untested view is no longer an answer; the lesson says it once, as "We would end the week with one change that each family keeps. Nobody has tested whether that makes more of the week last."
- [design] (line 71) fixed: "Running the week takes about two minutes each morning for the slips, ten minutes on the last day and two minutes four weeks later." The three-evening version stays the plan line's fallback and is offered to families in step 3; making it the default first run is a suggestion ("consider") and was not taken, to keep the lesson's one plan.
- [design] (line 42, minor) fixed: "a family may also take part on three evenings only".
- [design] (lines 45, 62, minor) fixed: step 6 points to the lesson on sheets.
- [design] (line 32, minor) fixed: "lasted longer".
- [design] (lines 17, 89, 94) fixed: "school results".
- [safety] (line 43, minor) fixed: "a folded slip", and "The total is not a target, and it is never compared with another class."
- [safety] (line 41, minor) fixed: "a screen that a pupil needs to communicate or to learn, such as a reading aid, do not count".
- Length: the sticker chart link cut. `minutes` 5 to 6.

## t1-m3-l4

- [design] (lines 37, 55, 95 to 100) fixed: the test is now days 1 and 2 beside days 4 and 5 (heading, summary, guess, Maya 13 against 5 keeps, Ines 8 against 7 adjusts, Keep and Adjust lines, Try it step 5, plan line, check 3, takeaway).
- [design] (line 49, minor, register) fixed: "If the pattern worries you, tell the safeguarding lead the same day. If not, the school's next step applies as for any pupil." The safety check found the old passage safe and asked for nothing stricter; the worry route stays. Check 2 now names a pupil "who looks tired and on edge", so its right answer still follows.
- [design] (line 59, minor) fixed: punchline cut.
- [safety] (line 49, minor) fixed: "If the pupil tells you something on their own, listen, ask nothing more, promise no secrecy, and pass on their own words."
- Seam (decision on Maya's rule): "Phone on my desk, please" in the scene.

## t1-m4-l1

- [safety] (line 14) fixed (decision): help block "Listen, and let the pupil use their own words. Ask nothing more, look at no phone or image, and promise no secrecy. If the pupil is upset or not safe, stay with them and send for the safeguarding lead or the head. Tell the lead at once, then write down what you saw and heard." Then the danger and teacher sentences.
- [design] (lines 12 to 28) fixed (decision): the guess asks how sure you must be, which the block does not answer; options and explanation as the design check gave them.
- [safety] (lines 74 to 76) and [design] (lines 74 to 76, Try it) fixed (decision): new section "When the usual route does not work" with "Out of school hours": emergency number if a pupil may be in danger tonight, otherwise the school's route for urgent concerns if it has one, write down the message and when it came, tell the lead the next school day. Card step 3 adds the route outside school hours.
- [safety] (same section) fixed (decision): "The worry is about a member of staff. Follow the part of your procedure for that. If there is none, tell the head, or that service if the worry is about the head." Card step 3 adds who takes such a worry.
- [safety] (no lead or procedure) fixed (decision): "No lead, or no procedure. Go to the head. If the head does not act, go to the child protection service of your country or area."
- [safety] (minor, a country with no such service) not changed: the lesson has no room under 600 words, and the help block above the guess already points to Find A Helpline.
- [safety] (dialogue, minor) fixed: Maya's last turn "I will ask Lina to come here now, and I will stay with you until she comes."
- [safety] (minor) and [design] (line 14 against 41 to 44, 91): fixed by order rather than by a note (a note of that length is over the 80 characters a figure note takes): the figure, the scene and the plan line now tell the lead first and write after, as the block does; the "Tell the lead" note says "At once if the pupil is not safe."
- [safety] (minor, the teacher's own load) not changed: no room under 600 words. The review and t1-m4-l2 and t1-m4-l3 carry the doctor rule and the fixed sentence for an adult about themselves.
- [design] (lines 4, 37, 45, 120) fixed: figure label "Do not investigate"; summary and takeaway "let the school's procedure find out the rest".
- [design] (lines 64, 68) fixed: both cut. To stay under 600 words, also cut: "Maya does not know what this means" (the guess explanation says it), the sentence on what the lead does when an adult is involved, and England's advice on taking advice from the local service (now "says not to delay").
- [sources] (line 68, minor) fixed: "We opened no text for Spanish-speaking countries other than Spain, for Arabic-speaking countries or for Iran."

## t1-m4-l2

- [safety] (line 36, line 95) fixed (decision): the sentence to parents and check 2's right option: "I read messages at 8.00 and 16.30 on school days. For anything urgent in school hours, call the school office. If your child is not safe, do not wait for my answer: call your local emergency number."
- [safety] (line 61, Try it line 72) fixed: "If a pupil may be in danger tonight, call the local emergency number first. The other steps for the evening are in [Act on a worry about a pupil]"; Try it step 2 asks the head a third question about such messages; `## Get help` says the same.
- [design] (lines 34, 37, 74) fixed: step 1 "If your school has its own channel, use it ... If parents can reach you only on your own number, for example in a class group, the same times apply there."; step 4 and Try it step 4 "or mute the class group".
- [design] (line 102, minor) fixed: option "That my sentence appears in the class app for every parent."
- [sources] (line 14, minor) fixed: "Which group reported less stress than the group with notifications as usual?"
- [safety] (line 120, minor) fixed: the fixed sentence for an adult about themselves added after the teacher sentence (the lesson touches the reader's own lost sleep).
- Standing rules: "who depends on the reader" now stands in Try it step 4 before the switch (who must reach you, how, and what will not sound), the test call is made "the way the school would"; the exception ("A message about a risk to a pupil never waits for a set time") opens Try it. The plan line sends such a message to the reader's card from t1-m4-l1. `minutes` 5 to 6.

## t1-m4-l3

- [sources] (line 44, minor) fixed: "as often as the young adults who kept their notifications on".
- [design] (line 56, minor) fixed: "A message about a pupil's safety is not part of this choice."
- [design] (lines 26 to 32, minor) fixed: cells shortened ("Evening 4. App on my mind", "Evening 3. Complaint read in bed", "3 messages, 0 circled").
- [design] (line 97, minor) fixed: option "Drop: three urgent evenings show that set times do not fit this class."
- [safety] (minor, own sentence) fixed: the fixed sentence for an adult about themselves added after the teacher sentence.
- Brief (a linked sheet must fit the reader) fixed: notice sheet link cut; the reader draws its four columns on paper, named as the sheet names them.
- Standing rule (exception before the exercise) fixed: "A message about a risk to a pupil is never left for the morning" opens Try it; `## Get help` links t1-m4-l1 for the evening steps.

## t1-m4-l4

- [design] (lines 16 to 25) fixed: the prompts are followed by "The short answers", one line each, so the reader checks without opening nine lessons (decision); the lead line says to open a lesson only where an answer was missed. Answer 3 gives the course's one answer on what comes first.
- [design] (minor, no prompt for message times) fixed: prompt 6 asks when you read messages, with a link to t1-m4-l2.
- [design] (minor, t1-m3-l3 not recalled) not changed: six prompts, one or two per module, as the curriculum asks; the review has no room for a seventh.
- [design] (line 47) fixed: first sentence cut, as proposed. Also cut for length: "The pupils have gone for the day", "Today's column is her starting point" (check 4 says it), the "What comes next" heading (its parent course sentence joins the section before) and the repeated 30 and 60 days sentence.
- [design] (repeated three questions, p1 link) no edit asked; none made.
- [safety] (line 93, minor) fixed: check 3 explanation "The lead and the procedure decide what happens next, and who answers the parent today."
- [safety] (minor, own sentence) fixed: the fixed sentence for an adult about themselves added after the teacher sentence.

## Cast

| Name | Age | Role | Lessons |
| --- | --- | --- | --- |
| Ines | adult | Class teacher of pupils aged 8 to 9; counts with folded slips (guess fifteen, nine marks, adjusts to three nights) | t1-m1-l1, t1-m1-l3, t1-m2-l1, t1-m2-l3, t1-m2-l4, t1-m3-l4, t1-m4-l2, t1-m4-l3, t1-m4-l4 |
| Maya | adult | Teacher of pupils aged 11 to 18 in another school; first response "Phone on my desk, please. It goes to the office until the end of the day." | t1-m1-l2, t1-m1-l3, t1-m2-l2, t1-m3-l1, t1-m3-l4, t1-m4-l1 |
| Omar | adult | Maya's colleague | t1-m1-l2 |
| Leo | adult | Maya's colleague | t1-m1-l2 |
| Dani | adult | Father of a girl of 9 in Ines's class | t1-m1-l1 |
| Nour | adult | Mother of a boy of 8 in Ines's class and of his sister | t1-m2-l1 |
| Sam | adult | Father of a girl of 13 in Maya's class | t1-m2-l2 |
| Adam | adult | Teaches 16-year-olds | t1-m3-l2 |
| Sara | adult | Teaches 10-year-olds in Ines's school | t1-m3-l3 |
| Lina | adult | Safeguarding lead of Maya's school | t1-m4-l1 |

No pupil is named. This is the only course of the teacher pathway, so no name clashes with a sibling course. `_cast.md` is updated (Ines's count, Maya's first response and t1-m4-l1 order, the slip rule, the image rule, the closing question).

## Cards changed

- allcott-2026: citation now ends "Working paper, authors' PDF, version of August 2026 (also NBER Working Paper 35132). Read as the abstract, introduction and data section (pages 1 to 12)." Nothing else changed. Footnotes synced.
- lai-2025: added to notes "The abstract says 1999 to 2024, the results section 1999 to 2023." Nothing else changed.

No card added. carrion-braakman-2025 is no longer cited by t1 (it may now show as `card.unused` in a whole-repository run if no other course cites it).
