# p2: design check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p2-m1-l1 | fail | 0a70b6f6d1ceff12 | Links the calm-limit cards, whose "Five-minute bridge" card teaches the warning that p2-m3-l1 advises against; the exercise drops the reader's line from p1 |
| p2-m1-l2 | pass | 0619ee0d35baf1ad | Minor only |
| p2-m1-l3 | fail | ab15510f7cd542cb | Table of eight columns, too wide for a phone |
| p2-m2-l1 | fail | a6e7267d778a3f89 | No words to search for on the maker's help page, so the six settings cannot be found in ten minutes; "Your child finds each one" contradicts "Under about 10, you set" |
| p2-m2-l2 | pass | ca72292c44873ff8 | Minor only |
| p2-m2-l3 | pass | 568c4150316db3cd | Minor only |
| p2-m3-l1 | fail | 8913bb5ca157d5d7 | The hard-moment paragraph repeats p1-m1-l1 almost word for word; the seam ignores the whole-match limit of p2-m2-l3; no teenager version of the steps in the exercise |
| p2-m3-l2 | pass | 3e29707a693b85f2 | Minor only |
| p2-m3-l3 | fail | d5e48287fc746494 | "If that fails" moves the stop earlier mid-week after tears, against "crying does not move the stop" (p2-m3-l1) and "change nothing before day 7" (p2-m1-l3) |
| p2-m4-l1 | pass | 53e39647f665b03c | Minor only |
| p2-m4-l2 | fail | 0bcfc9a53ca5453f | Worked example counts 3 on the third morning, but Leo's phone did spend that night on the shelf: the count rule is unclear |
| p2-m4-l3 | pass | a0cce5ae9586824d | Minor only |

## p2-m1-l1

- (line 91) "[The calm limit setter](/printables/calm-limit-setter) is a set of eight pocket cards with more sentences for a limit." Card p1-02 of that set, "Five-minute bridge", says "Five more minutes, then we stop", which is the warning that `p2-m3-l1` reports went with more upset and tells the reader not to build on. A linked printable must not contradict the course. The handover already flags this; it still has to be fixed. **Do:** cut the line.
- (line 89) "Then take the screen rule you repeat most often." Line 24 sets up the reader's one line from `p1-m4-l3` ("If not, write yours now"), and the exercise then ignores it. p1's review sends the reader here with that line. **Do:** "Then take the rule for the moment on your line. If you have no line, take the screen rule you repeat most often."
- Minor: the "say once, stay near, talk tomorrow" move in "If that fails" (line 97) has its first home in `p1-m1-l1` (Sara and Adam). `_cast.md` names `p2-m1-l1` as its home. The plan line can stay, but the editor should know that this move now appears in three lessons (see `p2-m3-l1`).

## p2-m1-l2

- Minor: (line 37) "**Write one rule for yourself.** Choose one that your child can see you keep." A reader of p1 already kept a routine without their phone (`p1-m3-l3`). Lina's own rule (line 52) is that same routine. Give the recall in one sentence: "If you kept a routine without your phone in [the first course](/courses/see-screens-in-your-family/lessons/p1-m3-l3), that routine can be your rule."

## p2-m1-l3

- (lines 36-42) The table has eight columns (rule plus seven days). On a phone the rule names wrap into tall cells, or the table scrolls sideways. **Do:** use two columns, with the marks in one cell:

  ```markdown
  | Rule | Days 1 to 7 |
  | --- | --- |
  | A started round may be finished | ● ● ● ● ● ● ● |
  | Nobody looks without asking | ● ● ● ● ● ● ● |
  | The game ends at 18.30 | ● ○ ○ ● ○, days 6 and 7 empty |
  | Homework before the game | ○ ● ○ ○ ●, days 6 and 7 empty |
  | Lina's phone on the shelf at meals | ● ● ○ ● ● ○ ● |
  ```

- Minor: nothing says how a ten-minute check-in works with a child under about 6 (`p2-m1-l2` line 70 covers writing the page, not the check-in). **Do:** after line 46 add: "With a child under about 6, your child takes the first part only: one thing that went well."

## p2-m2-l1

- (line 47) "Search the maker's help page for each of the six." The reader is given the six labels of the figure ("Night", "Content level") but none of the words they will meet on a device or a help page, so the ten-minute action stalls at the first search. Generic words are not brands. **Do:** after that sentence add: "On many devices these settings sit together, under a name such as "family", "parental controls" or "screen time". Search the help page for that name and the setting, for example "parental controls purchases"."
- (line 34) "With your child's real age. Empty a used device first." "Empty" is unclear, and it matters here: the phone was a cousin's. **Do:** "With your child's real age. Reset a used device first, so that the last owner's account is gone."
- (line 82) "Your child finds each one." This contradicts line 75, "Under about 10, you set", and a child of 5 cannot do it. **Do:** "Your child finds each one. Under about 10, you find it while your child watches."
- Minor: (line 43) autoplay was taught in `p1-m1-l1`. A link from the figure's step is enough, for example in line 47: "Autoplay is the switch from [the first course](/courses/see-screens-in-your-family/lessons/p1-m1-l1)."

## p2-m2-l2

- Minor: (line 67) "use [the screen map](/printables/screen-map), or draw it on paper." A reader of p1 already drew it (`p1-m4-l1`). **Do:** "use the map from [the first course](/courses/see-screens-in-your-family/lessons/p1-m4-l1), or [the screen map](/printables/screen-map)."
- Minor: (line 57) the recall of background television links the course root. **Do:** link `/courses/see-screens-in-your-family/lessons/p1-m4-l1`.
- Minor: (line 53) "Your phone may be able to stay locked on one app. ... check the maker's own." The reader gets no words to search for. **Do:** add "Search its help page for "lock to one app"."

## p2-m2-l3

- Minor: (line 87) "Use the seven rows of [the notice sheet](/printables/notice-sheet)". The sheet's columns are Day and time, What happened, What I did or said, What I noticed. None of them is a box for ● or ○. **Do:** "Use the seven rows of the notice sheet: the mark goes under What happened."
- Minor: (lines 58-78) The app-review figure and its two paragraphs are about how children feel about controls, which is `p2-m2-l1`'s subject. They do not help the reader run a setting the child chose. If the lesson needs room, cut them first.
- Minor: (lines 82-85) "Your child holds the pen" and "writes three lines" do not fit a child of 4. **Do:** in step 1, after "let them choose one", add "and you write their words".

## p2-m3-l1

- (line 65) "If Nour starts another episode, Ines ends screen time herself, calmly. She stops the app or switches the screen off, if she can do that without touching what Nour holds. If Nour holds the tablet, Ines does not reach for it. She lets the episode end ... "We talk tomorrow, before the screen goes on." Tomorrow the tablet plays on the table, not in Nour's hands". This is `p1-m1-l1` line 74 almost word for word: "Then she stops the app herself, if she can do it without touching what Adam holds. If he holds the tablet away from her, she does not reach for it. She lets the episode end, says "we talk tomorrow, before the screen goes on" ... The next evening the tablet stands on the table while it plays." Line 63, "repeats ... once. She stays near", is also `p2-m1-l1`'s plan line. An idea whose home is p1 gets one sentence and a link. **Do:** replace line 65 with: "If Nour starts another episode, Ines does what [the first course](/courses/see-screens-in-your-family/lessons/p1-m1-l1) showed. She stops the app only if she can do it without touching what Nour holds. Otherwise she lets the episode end and starts the meal." In line 63, after "once", add: ", as with a limit in [the first lesson](/courses/set-up-screens-at-home/lessons/p2-m1-l1)".
- (line 57) "A game that cannot pause needs its stop in whole matches or rounds." `p2-m2-l3` already put Leo's limit in whole matches and moved it to fit them. This first lesson of the second writer uses nothing from module 2, and it switches to the second family with no bridge. **Do:** "A game that cannot pause needs its stop in whole matches or rounds, as Leo found with his limit in [the last module](/courses/set-up-screens-at-home/lessons/p2-m2-l3)." Keep the sentence about 18.15.
- (lines 73-79) The exercise is written for a young child: come close, sit beside, put the device in its place. A parent of a 15-year-old gets only line 59 of the lesson, and step 3 read literally means sitting beside a teenager during the last match. **Do:** add before line 79: "With a teenager, your teenager says the stop and you say what comes next. Step 3 means being in the room at that time, not beside the screen."
- Minor: the evidence sentence says "We read the university's news release, not the paper", and the footnote says "Read as the abstract". The same mismatch is in `p2-m3-l3`. This is for the source checker.

## p2-m3-l2

- Minor: (line 44) "Saying the limit once is right in the moment". This recalls `p2-m1-l1` with no link. **Do:** link "Saying the limit once" to `/courses/set-up-screens-at-home/lessons/p2-m1-l1`.
- Minor: (line 76) "Her concern does not go to a vote. An idea that leaves the meal out is not chosen." The section ends on a punchline that repeats line 74. **Do:** cut line 76.

## p2-m3-l3

- (line 76) "**If that fails:** two endings in a row go badly, although the steps were done. Then the stop comes one round or one episode earlier." This changes the rule mid-week, alone, because of tears. Two lessons of the course say the opposite. `p2-m3-l1` line 63 says "Crying is allowed, and it does not move the stop". `p2-m1-l3` line 93 says "I change nothing on the page before day 7". A tired reader who follows this line punishes crying. **Do:** "**If that fails:** two endings in a row go badly, although the steps were done. Then I keep the steps and the stop until day 7, and I write one line about what came just before. On day 7 we adjust the one thing those lines point to."
- (line 82) "That your child did not try hard enough on four days." This strawman option blames the child, which the register forbids, and nobody would choose it. **Do:** "That from now on the sticker goes only to the calm days." In the explanation (line 85), add: "A sticker only for calm days would pay for a calm face."
- Minor: (line 57) The "What is known" passage restates `hiniker-2016` from `p2-m3-l1` in three sentences. **Do:** "The one study we found, of children under 6, is in [the first lesson of this module](/courses/set-up-screens-at-home/lessons/p2-m3-l1). Nobody has tested the same four steps for seven days, or studied a child of Maya's age. That the same ending every day is easier is our view." The missing figure is right: the before-and-after table does the job, and a figure would teach nothing more.
- Minor: (line 66) "The printed title names a screen-free challenge: write "our endings" above it." The lesson fixes a printable that does not fit. Ask the site for a sticker chart without that heading, or link only the drawn boxes.
- Minor: (line 51) "It shows Lina where to look next." This is a punchline last line. **Do:** cut.

## p2-m4-l1

- Minor: (line 76) "Take [the screen map](/printables/screen-map), or draw it on paper. For each device, fill in the column "Where it spends the night"". The column name is exact. A reader of p1 already filled that column (`p1-m4-l1`, step 3). **Do:** "If you drew the map in [the first course](/courses/see-screens-in-your-family/lessons/p1-m4-l1), read its column "Where it spends the night" and correct it for last night. If not, take the screen map, or draw it on paper."
- Minor: (line 101) "Where they are now: the advice is meant for homes with more rooms." Nobody would choose this option. **Do:** "Beside the parents' bed, so that an adult can hear them."

## p2-m4-l2

- (lines 56, 58) The number is "how many of the four devices spent the night on the shelf", and on the third morning it is 3. Yet at 22.10 "Leo carried the phone to the shelf", so it spent the night there. The worked example teaches the reader to count something the rule does not say. **Do:** line 56: "how many of the four devices were on the shelf by their hour". In Try it, step 5 (line 84): "how many devices were in the place by their hour".
- Minor: (line 91) "Then we move the hour one hour later for the rest of the week". This is the second mid-week change in the course. **Do:** make it the planned change, as in `p2-m2-l3`: "Then, by day and together, we move the hour one hour later from the next night. That is our one change before day 7, and we keep the place."
- Minor: (line 64) "She can say where the devices were." This is a punchline last line. **Do:** cut.
- Minor: the `scale` figure repeats what `p2-m4-l1` already said in words: out of reach of the bed is the fallback. Remove it if the lesson needs room.

## p2-m4-l3

- Minor: (line 28) "turn your own paper over. Write the six set-ups of this course from memory." The first paper holds only a number. The six labels appear in the table four lines below and again in Try it, so recall is weak. `p2-m2-l3` (the child's own setting) is the one lesson recalled nowhere in the review. **Do:** "Before you read on, say aloud one thing from each module: the reason in your rule, the setting your child chose and its count, your two lines for the ending, and your number on the seventh morning. Then compare with Lina's table." The measure repeats `p2-m1-l1` word for word (checked by diff). p3 is linked by its slug `keep-going-with-screens` (line 55). The dates at 30 and 60 days are there.
- Minor: (line 78) "Then I keep one thing, the place for the night, and I fix the day of one check-in." This is two things. **Do:** "Then I keep the place for the night and fix the day of one check-in."

## Course as a whole

- **Re-teaching p1.** Most p1 ideas are recalled in one sentence with a link: the stop in the app's own units (`p2-m3-l1` line 52), background television (`p2-m2-l2`), the p1 numbers (`p2-m4-l3` line 43). The exception is the hard moment of an ending: it is taught in full in `p1-m1-l1` and again in `p2-m3-l1`. The parent's own phone, the household map and advice from named bodies are used and not re-taught, but three uses lack the recall link (`p2-m1-l2`, `p2-m2-l2`, `p2-m4-l1`). The reader's line from `p1-m4-l3` opens the course (`p2-m1-l1` line 24) and returns in `p2-m3-l3`, but no exercise asks the reader to use their own line.
- **Device lessons.** The lessons on settings are concrete enough once the search words are added to `p2-m2-l1`. They say what to set, in what order, with the child, and test a call. The shared-device steps (`p2-m2-l2`) can be done in ten minutes.
- **Seam.** `p2-m2-l3` promises the next module; `p2-m3-l2` and `p2-m3-l3` pick up Leo's thread and Lina's 18.15 rule well. `p2-m3-l1` is the weak joint: a new family, no use of module 2, and p1's paragraph instead.
- **Ages.** The main children are 9 and 12. Under-5s are well served: `p2-m2-l2`, `p2-m3-l1`, and lines in `p2-m1-l1`, `p2-m1-l2`, `p2-m4-l2`. Parents of 15 to 17-year-olds get the age lines of `p2-m2-l1`, the alarm in `p2-m4-l1` and `p2-m4-l3`, and single sentences in modules 1 and 3. Module 3 (sticker chart, sitting beside the screen) leans young. The teenager line asked for in `p2-m3-l1` fixes the worst gap.
- **Names.** Minor: p1 used Lina (a girl of 11) with her father Dani, and Ines with her son Leo (4). In p2, Lina is a mother, Leo is 12 and Lina's son, and Dani is Ines's son of 13. A reader who goes from p1 to p2 meets the same names in other families. Consider other names for the second family (Ines, Dani).
- **Handover items.** The calm-limit link is a finding above. The missing second fixed sentence in `p2-m1-l3` and `p2-m2-l2` belongs to the safety check.
- **Voice.** No dashes, no "not X, it is Y", no exclamation marks. The few punchline last lines are listed above. All `## Lesson` sections are 487 to 571 words. The tables have three columns or fewer, apart from `p2-m1-l3`.
