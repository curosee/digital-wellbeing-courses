# s1: design check, round 1

Words of `## Lesson` are counted with `scripts/lib/text.mjs` (figures not counted). Readable words are guess, lesson, Try it, check, takeaway and Get help together. Line numbers are those of the lesson file at the hash given. Site tools and printables were read in the site repository (`messages/en.json`, `src/lib/tools/screen-time-score.ts`, `src/lib/pdf/templates/sticker-chart/template.tsx`, `.content/compiled/index.json`).

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s1-m1-l1 | fail | 27dc0ba7db21c33a | The linked screen time calculator grades the reader's minutes ("Time for a change"), the verdict the lesson stops Sara from making |
| s1-m1-l2 | pass | c4fc5475ef5fc5ff | None that fails it. A punchline closes check 3 |
| s1-m1-l3 | pass | 077aff26752b5e62 | None that fails it. "The day's total so far" sits against s1-m1-l1 check 2 |
| s1-m2-l1 | pass | dffc3fc764ffdb07 | None that fails it. The third "way" repeats the second |
| s1-m2-l2 | fail | a4d3db84875d8567 | The self-harm sentence is the writer's own, not the fixed one (flagged in `_handover.md`, still to fix) |
| s1-m2-l3 | pass | d63f317c9b1dd051 | None that fails it. The steps figure repeats the Try it steps |
| s1-m3-l1 | pass | a04a57c45f0452ac | None that fails it. A second evidence passage (posting study) not needed for the goal |
| s1-m3-l2 | pass | 6bcd454997f46096 | None that fails it. The abstract-only review paragraph says nothing the goal needs |
| s1-m3-l3 | fail | d03edfc345c8fccf | No check question tests the decision of the goal; question 3 tests a figure ("more than half") that the lesson never gives |
| s1-m4-l1 | pass | 32c6bf1288c7934c | None that fails it |
| s1-m4-l2 | fail | 658912fc6086a42c | The linked chart is "Our screen-free challenge" with "Our team" and stickers: it contradicts the swap that keeps the screen and the tick / half tick marks |
| s1-m4-l3 | fail | 8b942efdc730c723 | A smaller gap is read as insight and a larger one as chance; the module 4 swap is missing from "What comes next"; about 1,360 readable words |

## s1-m1-l1

Judged as the entry lesson for every adult. It pays off alone: a five-minute task, a number the reader owns, an honest passage, and the turn "Four hours is a count" (line 66) that stops a verdict. One link undoes that turn, and one sentence would give a reader who stops here a use for the gap.

- (line 83) "If you want to set your total beside sleep, movement and time with other people, [the screen time calculator](/tools/screen-time) does that. It is optional." The tool asks for "Hours on screens" on "an ordinary day" ("Rough numbers are fine"), which is a guess and not the log. For an adult it scores screens for fun as a share of waking hours, and above about 20% it shows "Worth a look" or "Time for a change" with a "Screen balance score". Sara's 4 h 10 min would get a verdict from minutes alone. That is the thought the lesson stops at line 66, and that s1-m1-l2 says minutes cannot give. **Do:** cut the paragraph.
- Minor:
  - (line 17) "Dani is closer, because a person who admits to a high figure is being honest." This is a strawman. **Do:** "Both are close, because people know their own evenings."
  - (line 52) "Your own report can." This is a punchline, and the report alone cannot show your error. **Do:** "Your own guess, set beside your own report, can."
  - (line 81) The lesson never says what the gap is for if the reader stops here. **Do:** after "Keep the paper.", add "Whatever your gap, start from the log, not from memory, the next time you judge your phone use."
  - (line 89) "If I live alone, I write the clock time of each pickup that I catch." This is the same marking that has just failed. **Do:** "If I live alone, I try again tomorrow evening, with the paper under the phone."
  - Cross-course (the bars figure and "Guesses set beside logs" against p1-m3-l1, lines 14 to 50): the guess, the data, the figure and two sentences are nearly word for word the same in both. The curriculum makes s1-m1-l1 the home of this idea ("Memory misjudges use; read the log | s1-m1-l1 | all"), and here it is the lesson's one idea and the course's first measure. That makes it a fair parallel in s1. The repeat is in p1-m3-l1, where the same passage is a step toward another goal (three moments with the child). y1-m1-l1 carries it a third time. Nothing to change in s1. **For the editor:** when p1 is next revised, cut p1-m3-l1's bars figure and its "Your guess and the log" passage down to one sentence and a link to s1-m1-l1.

## s1-m1-l2

- Minor:
  - (line 118) "The minutes cannot sort anything." This is a punchline as the last line of the explanation. **Do:** cut.
  - (line 78) The bridge sentence fits. No change.

## s1-m1-l3

- Minor:
  - (line 67) "Copy the day's total so far". s1-m1-l1 teaches the opposite (line 64, "Today's total is still growing"), and its check 2 marks "Today's total so far" as the wrong answer. **Do:** "Copy the day's total at that moment. The same late hour each evening keeps the five days fair to compare."
  - (line 64) The notice sheet prints "Day and time, What happened, What I did or said, What I noticed". The lesson gives those four columns other jobs (the writer flagged this). On the entry module, a reader who prints the sheet meets headings that do not fit. **Do:** "Draw four columns and five rows on paper, or print [the notice sheet](/printables/notice-sheet) and write your own headings over its columns."
  - (lines 28 to 34) Four columns, the last holding sentences. This is wide on a phone. **Do:** shorten the last column to "Worth it: team, mother", "Worse after: bed, late shift", "Neutral: drive to her aunt", and so on.
  - (line 50) "So these five evenings promise a clearer look. They do not promise less phone time." This is the "not X, Y" shape, as the last line of the section. **Do:** "So these five evenings promise a clearer look, and no fall in phone time."
  - Cross-course (the "What a record can and cannot do" passage against p1-m4-l2, lines 62 to 68): the same two cards with nearly the same sentences. Each is the evidence passage for the action of its own lesson (keeping a record), and the honest promise of each experiment depends on it. A link from a self course into a parent course would not serve this reader. It is a fair parallel. `loid-2020` studied adults tracking their own phones, so s1 is the better home. No change in s1.

## s1-m2-l1

- Minor:
  - (lines 50 to 54) "in one of three ways": "Short videos in a row ... the next one comes with one swipe or by itself" repeats the autoplay bullet. **Do:** say "in one of two ways", and end the autoplay bullet with "In short-video apps, one swipe does the same."

## s1-m2-l2

- (line 108) "If you have thoughts of hurting yourself, or of not wanting to be alive, tell someone you trust today, and contact a doctor or a helpline today." This is the writer's own sentence. The writer of modules 3 and 4 flagged it in `_handover.md`, and it must still be fixed. **Do:** "If you think about hurting yourself or about not wanting to be alive, get help today. Tell someone you trust, and do not stay alone with it." (from `docs/help-wording.md`)
- Minor:
  - (line 73) "a friend who has asked 'How is it going with your phone?'" assumes that such a friend exists. **Do:** "Then I write to a friend, as if they had asked: 'How is it going with your phone?'"

## s1-m2-l3

- Minor:
  - (lines 36 to 50) The steps figure gives the same order as Try it steps 1 to 3 (lines 84 to 86), and it teaches nothing that the steps do not. **Do:** remove it. The sentence "Each kind works in the same order, and the order is the point of the test." then goes too.
  - (line 70) "That your stop helps at all is our view, and your five marks are the test." Across the course this is one of five sentences of the same shape (see "Course as a whole"). **Do:** "Whether your own stop helps is our guess. Your five marks will show it."

## s1-m3-l1

- Minor:
  - (line 64) The posting study is a second evidence passage. By its own wording it measured neither checking nor opening an app, and the goal (draw one loop) does not need it. **Do:** cut the paragraph. Line 62 already says that this is our view.
  - (line 77) Seam: "Wait for a pickup that no call and no message asked for." The reader's thread from the first half (the circled line, the "no stop" app) is dropped here, but s1-m4-l3 question 5 assumes that the loop and the circled line meet. **Do:** add "If you can, catch a pickup of the app you circled in the first module."

## s1-m3-l2

- Minor:
  - (line 61) "A 2021 review collected 318 articles on it. Its abstract, which is all we read, gives no verdict on whether it helps or harms." It adds no fact the goal needs, and line 65 already says that nothing shows good or bad. **Do:** cut the paragraph (about 40 words) and keep `mostyn-sullivan-2023`.
  - (line 24) Maya is introduced again from scratch, though this is the same late hour she sorted as "worse after" in s1-m1-l2. **Do:** "Maya is 22. Last night was another of the late hours she sorted as worse after in the first module: she was in her video app until nearly one."

## s1-m3-l3

- (lines 95 to 100) Question 3, "A study proved that a pause before an app cuts its use by more than half", tests a figure that the lesson never gives (it gives 36% closed), and the design of a study, not the goal. None of the three questions tests the decision that the goal names ("decide what to do with the wait"). **Do:** replace it with:

  ```markdown
  3. On four of your five days, "no wait" is the longest column. What do you decide?
     - [ ] Keep it for five more days, and try harder to wait.
     - [ ] Adjust it to a wait of two minutes, so that the urge has longer to pass.
     - [x] Drop it, and add it to your two lines under "hard to control".

     > When the hand is quicker than the plan on most days, the minute did not hold, and that is a fact about control. Trying harder is the part that did not work, and a longer wait is harder still.
  ```

- Minor:
  - (line 51 and Try it step 4, line 68) The urge rated from 0 to 10 at the start and end of a minute is not used on day five (lines 55 to 57). **Do:** cut both. This saves about 45 words from a 561-word lesson and one step from the exercise.
  - (lines 53 to 59) "### Day five ... Adam keeps the wait for the lift. The next module starts from ..." copies s1-m2-l3 lines 72 to 78 in shape and in its last line. **Do:** end with Adam's decision and its reason ("... for the lift, where the cue is the same every morning"), and move the bridge into the guess of s1-m4-l1.

## s1-m4-l1

- Minor:
  - (line 30, line 42) "Fair. Say more." "Fair" as a reply is English idiom. **Do:** keep it, and note it for the translators as "You are right to say it. Tell me more."

## s1-m4-l2

- (line 85) "Print [the seven-day chart](/print/sticker-chart-7), or draw seven boxes on paper. Write the line above the boxes." The printable is headed "Our screen-free challenge", has a write-in for "Our team", a sticker slot per day ("One sticker for every day you try"), a sticker legend ("Screen-free day", "Family time") and "When we finish, we'll celebrate by…". This contradicts line 61 ("Some lines keep the screen") and the tick / half tick / empty marks, it has no place for the line, and it is a child's chart for an adult reader. **Do:** "Draw seven boxes on paper, and write the line above them."
- Minor:
  - (line 52) "I sit down to eat with someone | Company | the phone goes on the shelf". This meets no need, against the lesson's own rule (check 1 explanation: "one action that meets a need"). **Do:** "the phone goes on the shelf, and I ask about their day".
  - (line 93, questions at lines 113 to 118) "I do the swap at a meal on that day" moves the swap to another cue without saying so. **Do:** "I do the swap at a meal that day, as a second cue, and I write 'meal' under the box." In the explanation of question 3, add "It tests the swap, not the cue."
  - (lines 30 to 45) The steps figure repeats Try it steps 1 to 4. **Do:** remove it.
  - Length (567 words): no paragraph has to go. If the editor wants words, cut row 2 of the samples (Adam's own line stands above it).

## s1-m4-l3

Judged as the review. It recalls the course through its papers and four check questions, and it repeats the first measure word for word, with the pickups variant. Three things keep it under the bar.

- (line 73) "In our view, a gap that has shrunk means that your picture of your day is closer to the log." Line 75 then explains Dani's larger gap away ("One day can mislead"). Both gaps rest on one day each, so the lesson credits one direction and calls the other chance. **Do:** "In our view, a gap that has shrunk is a hint that your picture of your day is closer to the log. Each gap rests on one day, so it can also shrink or grow by chance."
- (line 81) "What comes next" names one line for the next course and says nothing about the swap that the reader has just kept, adjusted or dropped. Of module 4, the table at line 35 is all that remains. **Do:** before "Choose one line", add "If you kept your swap, it goes on as it is."
- Length: about 1,360 readable words (lesson 509, check 450), above six minutes with the table and the figure. **Do:** cut:
  - (lines 30 to 35) the column "The question". Line 28 already asks the reader to say each question, and with the column there the answer is printed beside the prompt. Cutting it makes the recall real and the table fit a phone.
  - (line 119) "Neither of the two diagnostic manuals has a diagnosis for phone overuse.[^elhai-2020]", with its footnote. The rest of the explanation stands.
  - (line 20) the last sentence of the guess explanation.
- Minor:
  - (line 14) "Your guess is closer to the log than it was ... What has changed?" The stem gives the right option away. **Do:** "Tonight your log shows the same total as four weeks ago. Has this course done anything?" Options: "No, the total did not fall." / [x] "Compare the two gaps: this course aimed at your picture of your day." / "Yes, four weeks of reading the log prove that I use the phone better."
  - (line 107) "You open a feed ... What do you do before you open it?" **Do:** "You are about to open a feed ..."

## Course as a whole

- **Builds and recalls.** Every lesson recalls the one before it. Each idea has one home inside the course, and later lessons give it a sentence and a link (keep, adjust or drop; the help rule; the three questions; control and cost). Module 3 builds on module 2's promise, and module 4 on module 3's need.
- **The seam (s1-m2-l3 to s1-m3-l1).** The handover was kept: s1-m3-l1's guess picks up "the second in which a hand takes the phone out". Keep, adjust or drop is linked and not taught again. The help rule is one sentence and a link. The three lines return word for word, with the pickups variant, and the smaller gap is called our view. Three weak points:
  - The reader's own thread breaks. The first half ends on a circled line and a "no stop" app, and s1-m3-l1 draws any pickup (fix above).
  - The experiment lessons on both sides share one skeleton and one closing formula (s1-m2-l3 lines 72 to 78, s1-m3-l3 lines 53 to 59; fix above).
  - "That ... is our view" returns five times across both halves: s1-m2-l1:64, s1-m2-l3:70, s1-m3-l2:65, s1-m3-l3:34, s1-m4-l1:68, twice ending "and your ... is the test". **Do:** keep it in two places and vary the rest ("We think ...", "No study tested this; we would try it.").
- **Cast (minor).** The second half is five lessons of Adam and Maya, aged 24 and 22, in one flat. The shift worker and the husband return only in the review. If any example changes, give one to Sara or Dani (for example a sample line in s1-m4-l2: "If I come home from a late shift ...").
- **Figures.** The six figure types are used. Two `steps` figures repeat their own Try it steps (s1-m2-l3, s1-m4-l2). The others teach: the bars carry the evidence, the scale shows one app at both ends, the timeline is the scene, the loop is the drawing to copy, the compare shows the blind spots, and the review scale shows a gap changing sides.
- **Length.** Every `## Lesson` is 476 to 567 words. Readable words run from 1,074 to 1,305, except the review. In modules 3 and 4, the cuts named above (s1-m3-l1 line 64, s1-m3-l2 line 61, s1-m3-l3 line 51 and step 4) take out what the goals do not need. s1-m4-l2 needs no cut.
- **Translation.** No idioms beyond "Fair. Say more.". The examples travel (a lift, a bus, a cousin's wedding, a sister abroad, a kettle).
