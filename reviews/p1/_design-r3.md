# p1: design check, round 3

Read fresh and in order, then set against `_design-r2.md` and `_revision-r2.md`. Line numbers are those of the lesson file at the hash given. `node scripts/check.mjs`: for p1, 1 error (the link to the next course in p1-m4-l3, line 56), 0 warnings. No lesson fails. Everything below is under `Minor:`.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p1-m1-l1 | pass | 84f43a07dfb780eb | None that fails it. "pushes back" (line 68) is an idiom |
| p1-m1-l2 | pass | 47e20bcb04189e4e | None |
| p1-m1-l3 | pass | bea880e836b1ed3d | None |
| p1-m1-l4 | pass | 8200e23e7acbc116 | None that fails it. "at the end of every task in this course" (line 57) is true of three of the nine lessons that follow |
| p1-m2-l1 | pass | 4e0f57ea888e45ea | None that fails it. The table is about 2,000 px tall on a 360 px screen |
| p1-m2-l2 | pass | 342ed2e4c3e67ec4 | None |
| p1-m2-l3 | pass | 62e514d957bc9910 | None that fails it. The five questions are given only in the parent's voice, for a sitting in which the child answers. Dani's answer under "Crowding out" is "Nothing she missed" in the table (line 45) and "homework" in the text (line 56) |
| p1-m3-l1 | pass | cba083d5a2095c00 | None |
| p1-m3-l2 | pass | e069402a8ef66858 | None that fails it. Line 41 says what the figure under it shows |
| p1-m3-l3 | pass | ab2bc5be102b5051 | None that fails it. The guess asks what brings the phone into your hand, and the right option is "Your own hand" |
| p1-m4-l1 | pass | 2fd5cfc55570c7b7 | None that fails it. The weekday table has five columns and one row: two slots are off the screen of a phone. The tablet is missing from it |
| p1-m4-l2 | pass | 07ffc8d0eb4ca743 | None that fails it. A square after school means "nobody was watching", and p1-m4-l1 has the television on for the grandmother in that slot |
| p1-m4-l3 | pass | 4e7c3200b52805d7 | None that fails it. The link to the next course (line 56) is still the one error of `scripts/check.mjs`: for the lead |

## p1-m1-l1

Minor:
- (line 68) "Sara starts well, and Adam still pushes back." A phrasal verb used as an idiom. **Do:** "Sara starts well, and Adam still protests."
- (line 72) "Tonight Adam presses stop, and a minute later he says he is bored." The section is "Adam, the next evening", the paragraph before it is "On another evening", and `## Try it` (line 82) uses "tonight" for the reader's own evening. **Do:** "That evening Adam presses stop, and a minute later he says he is bored."

## p1-m1-l2

No problem.

## p1-m1-l3

No problem.

## p1-m1-l4

Minor:
- (line 57) "You will meet the same three choices at the end of every task in this course." Three of the nine lessons that follow have them (p1-m2-l3, p1-m3-l3, p1-m4-l2). **Do:** "You will meet the same three choices again in each of the next three modules."
- (line 57) "On day five, read the five lines together." Since the revision, "together" means "with your child" in the next module (p1-m2-l3, title and line 52). A translator will read it that way here. **Do:** "On day five, read all five lines.", the words of step 3 (line 71).
- (lines 46-49) The table: see "Tables on a phone" below. No change to the text asked.

## p1-m2-l1

Minor:
- (line 93, question 3) "The number for a 4-year-old, doubled, as a careful guess of your own." No parent doubles a number. **Do:** "The number for the nearest age that has one, as a starting point." In the explanation (line 96), "A doubled number would be your own invention" becomes "A number written for another age is not advice for your child's age".
- (line 44) "The Royal College said in 2019 that the evidence for a threshold was weak. It has since archived that guide. In February 2026, answering a UK government call for evidence, it supported WHO's hour for ages 2 to 4. For older children, its position today may differ from 2019." The row of line 38 already gives the three dated positions. If a cut is wanted (597 words, and three paragraphs of limits after the table): "The Royal College said in 2019 that the evidence for a threshold was weak. It has since archived that guide, so its position for older children may differ today.[^rcpch-2019-screen-time][^rcpch-2026-screen-time-resources]"
- (lines 30-38) The table: see "Tables on a phone". If the site is not changed, put the two age columns in one cell for each body ("Young children: [...]. Older children: [...].").

## p1-m2-l2

No problem. Round 2's failing point is resolved (line 65): Sara tells Sam, asks what he would try, and asks for the appointment in the same week.

## p1-m2-l3

The new shape holds: one sitting, a worked example, the sheet of p1-m1-l4, a fallback for a reader without a sheet and for a child who walks away.

Minor, in the order of their use to the reader:
- (lines 42-46, 74-76) The five questions exist only as a parent's questions ("who is my child, and how does this activity affect them?", "have we talked about it?"). Line 60 says "ask in your child's words" and gives none, and the example shows one question of the five being answered. This is now a lesson of words to say. **Do:** add to step 3 of `## Try it` (139 words, so it fits): "With a child, ask plainly: "How do you feel while you play, and after?" "What is it?" "Do you use it to calm down, or to fall asleep?" "What would you do in that hour without it?" "Have we talked about it before?""
- (line 56) "At "Crowding out" he would have written "homework"." The table (line 45) says that Lina's father would write "Nothing she missed". The two are about different days, and the reader still sees one father with two answers to one question. **Do:** "At "Crowding out" he would have written "nothing"." The table and the sitting then show the same thing: his answer, and hers beside it.
- (lines 54, 76) "the answers go on the same sheet"; "Write one line for each". The sheet of p1-m1-l4 has five of its seven rows full. **Do:** line 54: "and the answers go on the back of the same sheet"; line 76: "Write one line for each on the back of the sheet, in your child's words."
- (line 66) "To adjust is to keep the one or two that told you most." "Keep" and "drop" came from a five-day task (p1-m1-l4, lines 59-61) and are not said for one sitting. **Do:** "To keep is to ask the five again about another moment. To adjust is to keep the one or two that told you most."
- (line 74) "I have five questions about your game." The line that repeated may be videos or a series. **Do:** "I have five questions about what you do on the screen."
- (line 48) The module's experiment uses the two lessons before it in substance and does not say so. If words allow (600 now, 650 allowed), add after line 48: "You have met two of the five. "Crowding out" is what the screen replaces, from the first lesson of this module. "Calm" touches the sleep sign of the second."

## p1-m3-l1

No problem.

## p1-m3-l2

Minor:
- (line 41, figure of lines 43-61) "A bill, a message from the school, work and idle scrolling all look the same, and none of them has an end that the child can see." The figure under it shows the same four tasks and the same point. Keep the figure and shorten the sentence. **Do:** "From where a child stands, a phone is a closed object, and nothing on it has an end that the child can see."
- (line 77) "and make nothing special of it"; (line 110) "and make no subject of it". Neither is plain English, and a translator has to guess. **Do:** line 77: "say it once, in your normal voice, and add nothing."; line 110: "Nothing. You put it back quietly and do not mention it."

## p1-m3-l3

Minor:
- (lines 14, 18) "What is most likely to bring it into your hand?" with the right option "Your own hand, with no alert before it." The answer repeats the question. **Do:** "You, with no alert before it."
- (line 16) "A notification that lights the screen and catches your eye." An idiom. **Do:** "A notification that lights the screen."

## p1-m4-l1

Minor:
- (lines 51-53) The weekday table has five columns and one row. On a 360 px screen it needs about 520 px, so "Evening" and "Night" are off the screen (see "Tables on a phone"). **Do:** two columns and five rows: "Slot" and "Screens that are on", one row for each slot.
- (line 53) "Sam on his phone, Sara on hers" under "Evening". The tablet is in no slot of Sara's weekday. In p1-m4-l2 it is marked every evening (the circle, lines 38-44 there), and it is the moment Sara takes to the next course (p1-m4-l3, line 54). **Do:** "Adam on the tablet, Sam on his phone, Sara on hers".
- (lines 32-37, 41-47, 75) The six steps describe a drawing by person ("Under each name", "In the middle of the page", "Draw a box"). Sara's page is a list by device with a row for the other home, and so is the printed sheet (read in the site's branch: columns Device, Whose, Where it spends the night, Who decides, Often on; "Use the last rows" for another home). A reader who prints the sheet finds no names, no middle and no box. **Do:** add to line 75, after "five slots for one weekday.": "The printed sheet has one row for each device, as on Sara's page, and its last rows are for another home."

## p1-m4-l2

The new opening holds: legend, finished page, "find two things", then the answer. The four crosses agree with Sara's count in p1-m4-l3 (line 50).

Minor:
- (lines 38-42, 44, 50) "The after-school slot has a square on six days: the television was on and nobody watched it." In p1-m4-l1 the television is on after school "for Grandmother" (line 53 there, and line 24), and it is before school that "nobody watches". **Do:** take the square out of the six after-school cells, and write in line 50: "The before-school slot has a square on five days: the television was on and nobody watched it."
- (lines 42, 50) Friday's evening has a star, and the answer names only Wednesday's meal. A reader who found Friday gets no answer. **Do:** after "and the television was off." add "Friday's evening has a star too."
- (lines 36-44) The week grid: see "Tables on a phone". No change to the text can make six columns fit. For the lead.

## p1-m4-l3

Minor:
- (lines 60-73) The timeline repeats lines 24, 50 and 58. What it adds is the look of the reader's own paper, and it does not say so. **Do:** add `caption: Your own paper will hold the same four lines. Two are filled in tonight.`
- (line 56) `/courses/set-up-screens-at-home`: unchanged, for the lead.

## Round 2, problem by problem

Every point of `_design-r2.md` is resolved in the text as `_revision-r2.md` says. Checked in the files: p1-m1-l1 (news-release sentence cut, one "our view" sentence, "keeps playing after the stop"); p1-m1-l2 (writing is step 5, the 238 studies cut); p1-m1-l3 (the 1 to 3 in 100 cut); p1-m1-l4 ("Sam's hands", "add nothing new"); p1-m2-l1 (hand-over names the next lesson); p1-m2-l2 (Sara acts on the cost, new question 2, line 26 cut); p1-m2-l3 (explanation of question 2); p1-m3-l1 (the two repeated sentences cut, "I notice that I stand up"); p1-m3-l2 ("I answered you sharply", "It is early evening"); p1-m3-l3 ("out of your reach and out of your sight"); p1-m4-l1 (the grandparents paragraph cut); p1-m4-l2 (shapes for the marks); p1-m4-l3 (line 37, the guess explanation, "on days without school").

## What this revision could have broken

- **Hand-overs to and from p1-m2-l3.** They hold. In: p1-m1-l4 line 63 ("five questions about the line that repeats most"), p1-m2-l1 line 54 and step 4 of its `## Try it`. Out: line 68 to p1-m3-l1, whose guess (line 14) takes it up. p1-m4-l3 names it correctly (lines 33, 84).
- **Hand-overs to and from p1-m4-l2.** They hold: p1-m4-l1 line 80, p1-m4-l2 line 86, p1-m4-l3 line 54. The two continuity points are under p1-m4-l1 and p1-m4-l2 above.
- **Experiments and their modules.** p1-m1-l4 uses the three lessons before it (line 26, the three questions). p1-m3-l3 uses the three notes (line 30), the place (line 32) and the sentence said aloud (line 52). p1-m4-l2 uses the map. p1-m2-l3 uses its module without naming it: see the last point there.
- **`course.yml`.** Module minutes are the sums of the lessons (23, 18, 17, 17). Titles, summaries, goals, badges and challenges match the lessons, the new challenge of module 2 included. The description and p1-m1-l1 (line 78) give the same length.
- **Figures.** Six. Four teach what the words do not (p1-m1-l1, p1-m1-l3, p1-m2-l2, p1-m3-l1). Two repeat the text near them and can earn their place with the changes named (p1-m3-l2, p1-m4-l3).
- **Check questions.** 54 with the guesses. The right answer is the single longest option in none, counted in words. One wrong option nobody would choose: p1-m2-l1 question 3.
- **Links.** No lesson is mostly links. The most are in p1-m4-l3 (five, four of them in one sentence of `## Try it`), which is right for a review.
- **Tics.** No dash as punctuation, no "This is not X. It is Y.", "We would" once in three lessons. "We found no study" (or trial, or test, or "found none") stands in nine lessons, once in each except p1-m4-l2 (two). It is the honest form of a `view` and no change is asked.

## Tables on a phone

Measured, not rendered on the site: the ten tables of the course in Chromium at 360 px wide, in a 328 px column, with the cell padding of the site's lesson table (16 px left and right, 16 px text; `LessonTree.tsx` in the site's branch). The site's own font is wider than the one used here, so the true figures are a little worse. The site lets a wide table scroll sideways.

| Table | Columns | Width needed | Result |
| --- | --- | --- | --- |
| p1-m1-l2 | 2 | 326 px | Fits |
| p1-m1-l4 | 4 | 425 px | Scrolls. The last column holds the urge, the point of the lesson |
| p1-m2-l1 | 3 | 338 px | Scrolls a little. 2,007 px tall, one row 401 px |
| p1-m2-l3 | 3 | 352 px | Scrolls a little |
| p1-m3-l3 | 4 | 443 px | Scrolls |
| p1-m4-l1, devices | 4 | 396 px | Scrolls |
| p1-m4-l1, weekday | 5 | 524 px | Scrolls. Two slots off the screen |
| p1-m4-l2, marks | 2 | 326 px | Fits |
| p1-m4-l2, week | 6 | 531 px | Scrolls. "Evening", where the crosses are, is off the screen when the reader is asked to find them |
| p1-m4-l3 | 2 | 326 px | Fits. 828 px tall |

Seven of ten scroll sideways. In a four-column table, 128 of the 326 px are cell padding, so the cause is mostly the site and not the lessons.

- **For the lead, on the site:** on narrow screens give lesson tables half the cell padding (8 px) and a smaller text size (14 px). Measured the same way, seven tables then fit and p1-m3-l3 is 14 px over. The table of p1-m2-l1 falls from 2,007 to 1,269 px in height. The week grid of p1-m4-l2 still scrolls (393 px), and its "Evening" column is then on the screen.
- **In the lessons:** only the weekday table of p1-m4-l1 needs a change of its own (two columns, five rows).

## For the lead

- The site change for tables, above.
- p1-m4-l3, line 56: the link to the next course.
- The screen map printable (site branch) names its slots "Morning" and "After school or work". The lessons say "Before school" and "After school" (p1-m4-l1 lines 51, 78; p1-m4-l2 line 36). One of the two should follow the other.
- The notice sheet has no place for the five answers of p1-m2-l3: see the third point under that lesson.
- `_revision-r2.md` says the right answer is the longest option "in 0 of 54". That is true in words. In characters it is the longest in 14, by 1 to 15 characters. The widest gap is p1-m1-l4 question 3 (84 against 69). No change asked.

## The course as a whole

- **Builds.** Each lesson takes something from the one before it, on paper: the two numbers, the note of what the app gives, the three questions, the notice sheet, the sentence with a name and a year, the three moments, the place for the phone, the map, the two circles.
- **One idea, one home.** The help rule, "never punish for showing" and "keep, adjust or drop" each have one home and one-sentence references elsewhere. "Hours say little" is reached three times from three kinds of evidence (p1-m1-l3, p1-m2-l2, p1-m2-l3), and p1-m2-l3 says so (line 20).
- **First lesson alone.** It pays off the same evening: one switch, one agreed stop, two numbers on paper.
- **Review.** It asks for recall before the table, repeats the first measure word for word (p1-m1-l1 line 76; p1-m4-l3 lines 43-44), sets it against the crosses of the map and limits what the two numbers can show.
- **Shapes.** No module has the same format three times in a row. Three paper logs remain (p1-m1-l4, p1-m3-l3, p1-m4-l2), each with a different object, and two of them now open differently.
