# y1: design check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y1-m1-l1 | fail | 8481aeff35214253 | "thirteen short lessons" (the course has twelve); the free module never gives the teenager's self-harm sentence |
| y1-m1-l2 | pass | bed46b4b404e0ea3 | Minor only |
| y1-m1-l3 | fail | 9d8e196d36079ab2 | `## Get help` makes "often" the condition for asking |
| y1-m2-l1 | fail | 6fb91a8d8d5ea5b2 | `## Get help`: "If you often lie awake" is a frequency condition, and the reader's sentence is missing on a sleep lesson |
| y1-m2-l2 | fail | aa06dc28772a9b58 | The reader's sentence is missing on a body-image and eating lesson |
| y1-m2-l3 | fail | 531a4eafbb134849 | The writer's own self-harm sentence and "on most days"; check 3 stacks three signs against the rule that one cost is enough |
| y1-m3-l1 | fail | bef1e1afeb030d10 | `## Get help`: "you often want to stop" is a frequency condition |
| y1-m3-l2 | pass | 77b188ae1c7546f4 | Minor only |
| y1-m3-l3 | pass | 7fd2b909767b705f | Minor only |
| y1-m4-l1 | fail | 272dd943d9524a77 | Try it step 1 sends a reader with no name to a help block that names nobody; the scene shows a three-day wait that check 1 marks as wrong |
| y1-m4-l2 | fail | 765b0fa4da4790cf | The linked `/print/sticker-chart-7` prints "Our screen-free challenge"; the `steps` figure repeats the text |
| y1-m4-l3 | pass | a973f29e045a0776 | Minor only |

The help-wording items below (frequency words, missing or rewritten reader's sentence) belong to the safety check. They are listed here because they must be fixed. The handover already flags the missing and rewritten sentences of stage 1, but not the frequency words.

## Course

- **Shared ideas and their homes.** Keep, adjust or drop has a clear single home in a free lesson (y1-m1-l3, "Day 7: keep, adjust or drop"). Who the trusted adult can be, and "one cost is enough", have a free home in y1-m1-l1 `## Get help`. The second adult and "I need help, not a punishment" are taught clearly and only once, but only in y1-m4-l1. That lesson needs sign-in and opens only after ten finished lessons (`src/lib/course-access.ts`, `SEQUENTIAL_UNLOCK = true`), so a y2 or y3 link to it is locked for most readers. y3-m1-l1, a free lesson, already teaches both ideas again. The free module of y1 also says "tell an adult you trust today" with no move for when that adult reacts badly. **Do:** make y1-m1-l1 `## Get help` the free home by adding one sentence after "...a teacher or a school nurse.": "If that adult reacts badly, say "I need help, not a punishment", and go to a second adult the same day, for example one at school if the first is at home." y1-m4-l1 stays the lesson where the skill is practised, and links back. Tell the y2 and y3 writers to link to y1-m1-l1 for these ideas.
- **The seam between the two writers** (y1-m2-l3 to y1-m3-l1) is clean. The promise at y1-m2-l3 line 66 is kept by y1-m3-l1 and y1-m3-l2. The cast, the fixed terms and the evidence voice carry over, and the second half recalls the first half's papers (y1-m3-l1 line 65, y1-m3-l2 line 48, y1-m4-l2 lines 24 and 28 to 33). The one visible seam is in `## Get help`: modules 3 and 4 carry the reader's sentence and modules 1 and 2 do not. This is fixed by the items below.
- **Register.** The course speaks to the teenager as the one who decides, and uses no slang. The phrase "is your decision / yours to judge" closes a paragraph in nine of the twelve lessons (for example y1-m1-l1 line 60, y1-m1-l3 line 71, y1-m2-l1 line 68, y1-m2-l2 line 79, y1-m4-l3 line 71), so it has become a formula. Minor: keep it in y1-m1-l1, y1-m1-l3 and y1-m4-l3, and cut it elsewhere.
- **Ages given twice.** Minor: "X, who is N" appears in both the guess and the scene of y1-m1-l1, y1-m1-l2, y1-m2-l1, y1-m2-l2 and y1-m2-l3. Give the age once, in the scene.

## y1-m1-l1
- (line 64) "Reading this course takes about an hour, in thirteen short lessons." The course has twelve lessons. **Do:** "Reading this course takes about an hour, in twelve short lessons." (flagged in the handover)
- (line 115 to 121) `## Get help` has no reader's sentence, and no lesson in the free module has one (help-wording, "at least once in every free module"). This lesson names mood (line 117). **Do:** before the danger sentence, add "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." (flagged in the handover)
- (line 117) The free home of the trusted adult lacks the second adult and the repair sentence. **Do:** add the sentence given under "Course".
- Minor: (line 32) "Your own guess may be wrong in either direction, like Lina's." Lina's guess was wrong in one direction. **Do:** "Your own guess may be too high or too low. Lina's was too low. The log shows which."
- Minor: (line 43) "Do not try to guess a code, and do not look for a way around it." This is the most parental sentence in the course. **Do:** "The code belongs to the adult who set it."

## y1-m1-l2
Minor:
- (lines 81, 103) "boxes with a random content", "a box with a random content". **Do:** "boxes with random contents", "a box with random contents".
- (line 24) "At no point did the screen ask him to decide." This is a punchline at the end of the scene, and the same "never decided" beat comes back in y1-m1-l3 line 24 and y1-m2-l1 line 46. **Do:** cut the sentence.

## y1-m1-l3
- (line 122) "If you often want to stop and cannot, or the app costs you..." help-wording forbids "often" as a condition. **Do:** "If you want to stop and cannot, or the app costs you sleep, school, friends or your mood, ..."
- Minor: (line 24) "Monday, 7.35. ... This week she tries one thing: before the app opens, she counts to ten." By the table, Monday is day 0, with no pause. **Do:** "Monday, 7.35. Lina is on the bus, and her thumb is already on the video app. She did not decide to open it. Today she only counts how often she opens it. From tomorrow, she counts to ten first."
- Minor: (line 85) "the cards for riding an urge". The phrase comes from a counselling method, and the first card says "wait thirty seconds" where this lesson teaches ten. **Do:** "If the ten seconds feel long, [these cards](/printables/urge-surfing) give you something to do with them. Your count stays at ten."
- Minor: Lina adjusts by splitting school days and weekend (line 71), check 3 tests the same split (line 109), and Leo makes the same kind of adjustment in y1-m2-l3 line 64. **Do:** in y1-m2-l3, let Leo adjust a different part, for example the time ("at 10 minutes instead of 15").

## y1-m2-l1
- (line 118) "If you often lie awake, wake up in the night or feel very tired in the day" puts a frequency before asking a doctor. **Do:** "If you lie awake, wake up in the night or feel very tired in the day, ..."
- (lines 116 to 122) The lesson touches lost sleep, but the reader's sentence is missing. **Do:** add "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." before the danger sentence. (flagged in the handover)
- Minor: (line 56) "From 23.50 to 6.30 is less than seven." This is a punchline as the last line of the section. **Do:** "Nour's night, from 23.50 to 6.30, was shorter than that."

## y1-m2-l2
- (lines 114 to 120) The lesson touches body image and eating, but the reader's sentence is missing. **Do:** add "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." before the danger sentence. (flagged in the handover)
- Minor: (line 24) "Nothing about Maya has changed in twenty minutes." This is a punchline last line. **Do:** cut it. Line 56 already makes the point.
- Minor: (line 91) Option "The things about yourself that you would like to change." is a strawman, since step 3 forbids it. **Do:** "The time of day when each 'down' came."

## y1-m2-l3
- (line 113) "If you feel low on most days" uses "on most days", the very example of a frequency condition in help-wording. Also, "If you have thoughts of hurting yourself, tell an adult you trust now, and do not stay alone." is the writer's own version of a fixed sentence. **Do:** "If you feel low, with your phone or without it, tell an adult you trust today, such as a parent, an older relative or a teacher, and ask a doctor. If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." (the second point is flagged in the handover)
- (line 100) "Your page says "worse" on most days, whatever you open. You also feel low at school and with your friends." The question stacks three signs, and the explanation (line 105) speaks of "several parts of your life". This teaches the opposite of the course's own rule that one cost is enough (y1-m1-l1). **Do:** question "Your answer is "worse" whatever you open, and the low feeling stays after you put the phone away. What do you do?"; explanation "A mood that stays low is a cost, and one cost is enough to ask. It is more than this exercise can deal with, and it does not have to wait for day 7."
- On the view the lesson rests on: it is stated honestly (lines 36 to 38), and its move from body image to mood is named as ours. Two sentences say more than a view can carry. Minor: (line 30) "If the answer is "worse", close the app. If it is "better" or "the same", you decide." The first sentence takes the decision away in a course built on "you decide". **Do:** "The rule of this test: "worse" means you close the app. "Better" or "the same" means you decide." Minor: (line 109) Takeaway "only your own answer ... tells you which sessions to keep". **Do:** "The log counts your minutes, and your own answer, better or worse, tells you which sessions are worth keeping."

## y1-m3-l1
- (line 114) "or you often want to stop using an app and cannot" is a frequency condition. **Do:** "or you want to stop using an app and cannot".
- Minor: (line 20) The guess explanation ends "A link is there, it is small on average, and researchers do not all read it the same way." That is the whole verdict, and line 32 then repeats the first two sentences of the explanation. **Do:** cut the last sentence of the explanation.
- Minor: (line 88) "you are on the safe side" is an idiom. **Do:** "you are safe".

## y1-m3-l2
Minor:
- (line 28) "Do not turn this around." is an idiom. **Do:** "Do not change the subject."
- (line 75) The linked conversation starters are cards for an adult who is worried about another person ("I miss spending time with you. Shall we have a coffee or tea this week?", "You seem low on energy lately"). They do not help a teenager answer a complaint. **Do:** cut the line.

## y1-m3-l3
Minor:
- (lines 24, 50) "agreeing the parts with the physics group" uses "agree" with an object, which is British usage and hard to translate. **Do:** "deciding who does which part of the physics project".
- (lines 48 to 54) The table has four columns, each holding a phrase of four to seven words, which is too wide for a phone. **Do:** drop "Day and time" into the first cell of "What I did or said" ("Monday, 7.05: ..."), so the table has three columns.

## y1-m4-l1
- (line 75) "If no name comes, read "Get help" at the top of this lesson." The block at the top names no adult. It only links to the first lesson (line 14). The reader with no name is the one this exercise most needs to help. **Do:** "If no name comes at home, choose one at school, such as a teacher or the school nurse."
- (line 14) "[The first lesson names who that adult can be]". A frightened reader at the top of the page is sent to another lesson to learn who to tell. **Do:** fold the list into the first sentence and drop the link: "If something online frightens you now, tell an adult you trust today, such as a parent, a relative, a teacher or a school nurse, even if you were asked to keep it secret." The block stays within four sentences.
- (line 34) "For three days an account that she does not know has been writing to her. Today's message names her school". The model waits three days, and check 1 (lines 89 to 94) marks waiting as the wrong answer. **Do:** "This afternoon an account that she does not know wrote to her for the first time. The message names her school and says: "I know where you are.""
- (lines 22 to 30) The guess still works after the help block, because the block does not answer it. But its point ("You do not have to decide alone whether something is big enough to tell") appears only in the explanation and in check 1, never in `## Lesson`. **Do:** add to "What is official advice, and what is ours", after line 61: "In the survey from the guess, most young people who told nobody felt that it was not a big deal. You do not have to judge that alone: telling is how you find out.[^thorn-2021-responding-online-threats]"
- Minor: (lines 65 to 67) This section teaches the blackmail steps in full, but sexual blackmail has its home in y3-m1-l1 (curriculum, "Ideas I claim"). Sara's scene is a threat, not blackmail, and the help block already says "Do not answer, do not pay, and delete nothing". Safety decides how much stays. If it stays, link y3-m1-l1 as the home once that course is published.
- Minor: (line 49) "suggests a moment when the adult can give you full attention, and telling them" is not parallel, which makes it hard to translate. **Do:** "suggests choosing a moment when the adult can give you full attention, and telling them how serious the problem is for you."

## y1-m4-l2
- (line 84) "Print [the seven-day chart](/print/sticker-chart-7)". That sheet is a family sticker chart: "Our screen-free challenge", "One sticker for every day you try", "Our team", "When we finish, we'll celebrate by…". It contradicts the lesson (the change is not screen-free, and "not done" and "no moment" have no place on it), and it is childish for a reader aged 13 to 17. **Do:** "Use [the notice sheet](/printables/notice-sheet), or draw seven boxes on paper."
- (lines 47 to 60) The `steps` figure (choose, plan, mark, decide) repeats the sections "Choose one", "From a wish to a plan" and "A test, and no promise", Adam's table and Try it steps 1 to 5. It teaches nothing the text does not. **Do:** remove.
- (line 122) "If you often want to stop and cannot" is a frequency condition. **Do:** "If you want to stop and cannot".
- Minor: (line 43) Three studies sit in one paragraph of about 115 words. **Do:** start a new paragraph at "A 2016 review of 138 trials".

## y1-m4-l3
The review recalls all four modules by asking: line 28 asks the reader to say aloud one thing from each module, and checks 1 to 4 test modules 1 to 4 in order. It repeats the guess line and the three lines of the first measure, and the fallback, word for word (lines 85 to 89 and 99 against y1-m1-l1 lines 72 to 77 and 86).

Minor:
- (line 28) "say aloud one thing that you kept from each of the four modules". "Keep" is a fixed term in this course, and some papers ended in "drop" (line 50). **Do:** "say aloud one thing that you remember from each of the four modules: something you saw, wrote or decided."
- (lines 36 to 43) The answer key lists the papers (the tasks), so the reader cannot check a recalled idea against it. **Do:** give each module the idea with its paper, for example "Module 1: what keeps you on an app, and a pause before it"; "Module 2: what your nights and your mood show"; "Module 3: what studies found, and your three facts"; "Module 4: your adult, and one change with a plan".
- (line 71) "Two days are a small base." **Do:** "Two single days say little."
- (lines 95 to 99) The fallback under "If that fails" (no log) does not answer the If and Then above it (papers that show no change). **Do:** change the If and Then, and keep the fallback word for word: "**If:** I sit down tonight with the paper from the first lesson" / "**Then:** I write my guess first, then the three lines from the log, and I read the two papers side by side." Move "no change, or a total that went up" into the lesson, after line 67, if it is still wanted.
