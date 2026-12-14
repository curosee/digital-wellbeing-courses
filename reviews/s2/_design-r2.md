# s2: design check, round 2

Words of `## Lesson` are counted with `scripts/lib/text.mjs` (figure not counted). Line numbers are those of the lesson file at the hash given. `node scripts/check.mjs --course s2`: 0 errors, 0 warnings, 7 notes. Read against `_design-r1.md`, `_revision-r1.md` and `courses/s1/` as it stands now.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s2-m1-l1 | pass | 1c9f01cf8580a97f | None that fails it. 600 words, within the limit. The plan line now repeats step 1 of the exercise |
| s2-m1-l2 | pass | a74d20c27d47c88e | None that fails it. Omar's "A call always rings" sits beside the new advice for phones locked away at work |
| s2-m1-l3 | pass | 82a1a98efc9018ed | None that fails it. Question 1's right answer is not the change Lina made |
| s2-m2-l1 | pass | e37efc6236d6a764 | None that fails it. The title still promises "a pause", which the lesson now leaves to an unnamed app or to the hand |
| s2-m2-l2 | fail | ef166c121e3828af | Step 2 of `## Try it` defers the outside stop when the feed is the app of the last lesson, and for most readers it is. Half the goal is then not practised this week |
| s2-m2-l3 | pass | 5fd714714f37b07c | None that fails it. A reader who picks the grey screen now has no "before" for the whole phone |
| s2-m3-l1 | pass | 6a3c611e7eed00ff | None |
| s2-m3-l2 | fail | 0e98950b5d7b6e38 | Two rules for who reaches you at night. The lesson puts those people on the mode's list (and Adam's parents and sister). The exercise says that if a parent may need you, there is no mode and the phone stays loud |
| s2-m3-l3 | fail | 1f96940eea65bbb8 | Same rule as s2-m3-l2's exercise ("a parent ... may need you, the phone stays loud"). Five sentences of rules before the exercise repeat the last lesson |
| s2-m4-l1 | pass | b008247a3e21e2d3 | None |
| s2-m4-l2 | pass | 27493707e2e8581c | None that fails it. The rule about silencing one chat, never a whole app, is said three times |
| s2-m4-l3 | pass | 7cbb6e3707488634 | None that fails it. The test-call rule is said twice in `## Try it` |

## Round 1 findings

Resolved:

- **Ideas whose home is s1.** Each is one sentence of recall with a link:
  - s2-m2-l1 lines 52 to 53: the limit and the pause.
  - s2-m2-l2 lines 26, 39 and 61: the stopping point, the autoplay trial and the timer.
  - s2-m1-l3 line 50: keep, adjust or drop.
  - s2-m1-l1 line 34: pickups.
- **The old questions.** s2-m2-l2's question that copied s1-m2-l3 is replaced by the shared-profile question (lines 101 to 106). Question 2 now tests the order of the stops.
- **Links into s1.** Every one now says what its s1 lesson says:
  - s1-m1-l1: the report.
  - s1-m1-l3: "Every task in this course ends with the same three choices".
  - s1-m2-l1: no stopping point, and the 76-adult autoplay trial.
  - s1-m2-l3: the 12-week trial of limits, and a timer where you must stand up.
  - s1-m3-l1: no fewer pickups.
  - s1-m3-l3: the pause came from an app, about one time in three.
  - s1-m4-l2: the swap.
  - s1-m4-l3: "choose one line from your papers for the next course".
- **The line s1-m4-l3 hands on** is used in s2-m2-l1 step 1 (line 60).
- **s2-m4-l3** now only points to s3-m1-l1 (line 53), and pieh-2025 is gone. The link text "what happens when a change ends" fits that lesson.
- **The settings steps:**
  - The pause: s2-m2-l1 line 62 and `course.yml`; the challenge no longer offers it.
  - The grey screen: s2-m2-l3 line 61.
  - Who gets through at night on an iPhone: s2-m3-l2 line 36. The generic list sentence is enough for an iPhone reader.
- **s2-m1-l3's worked example** now has one change to the set-up (line 56), and adjust and drop no longer share a missed message (lines 53 to 54).
- **s2-m2-l1:** the guess (line 20) and question 2 (line 97) now agree.
- **s2-m3-l2's view** now has its reason and takes up the promise of s2-m2-l2 (line 30).
- **Guess-explanation tic:** now in two lessons only.
- **Batches and the cut-off:** joined in s2-m4-l2 line 35.

Still open (minor): s2-m2-l1 line 62 names "the first course" without a link. The link sits nine lines up (line 53), so this is acceptable.

## s2-m1-l1

Length: 600 words, within 350 to 650. If a cut is wanted, the weak unlock result (line 32, 31 words) is not needed for the goal. s2-m4-l3 line 36 carries it where pickups are read. Keeping it is the sources decision, so no change is asked.

Minor:
- (line 95) "**Then:** I let one person through. They call me, or the one app they write in stays outside the batches." Steps 1 and 2 of the exercise (lines 87 to 88) already do this, so the plan line no longer adds a move. **Do:** "**Then:** For this week I take the one app I worry about out of the batches, and I note each day whether I needed it at once."
- (line 87) "Ask how each would reach you in a hurry". This reads as contacting each person before you start. **Do:** "Write how each would reach you in a hurry". Step 4 already has the call.

## s2-m1-l2

Minor:
- (line 55 against lines 33 and 35) The new sentence says: "If your phone is locked away at work, give the people who depend on you the number of your workplace." Omar's phone is in a locker, yet his sentence is "A call always rings". **Do:** line 35: "If I am at work, call the warehouse, or I call back in my next break."
- (line 94) "The fast route answers that question, and the test proves it. A study does not answer that question." Says the same thing twice. **Do:** "The fast route answers it, and the test proves it. A study does not."

## s2-m1-l3

Minor:
- (lines 77 to 82) Question 1's right answer is "ask people to call about today's matters", and its explanation says a call "covers both messages". Lina's change (line 56) is a fourth batch, which shows the 09.20 seminar message before 11.00. Her mother's call covers only the bread. **Do:** explanation: "A batch at 10.45 would have shown the room change before the seminar, and a call covers the bread. The rest of the chat can still wait." Right answer: "Keep the chat batched, add a batch in the long morning gap, and ask her mother to call about same-day matters."

## s2-m2-l1

Minor:
- (title) "Put a pause or a limit on one app." The lesson now sets a pause only by hand, and the challenge left it out. **Do:** "Make one app harder to open."

## s2-m2-l2

- (line 74) "If it is the app of the last lesson, keep the timer for after the seven days of the next lesson." Step 2 says "Take the feed you find hardest to close", and s2-m2-l1 step 1 chose "the one you find hardest to close". For most readers they are the same app. They then set no outside stop today, step 3 and the plan lines have nothing to mark, and half the goal waits two weeks. (My round 1 wording caused this.) **Do:** "2. **One outside stop.** Take a feed that has no switch, other than the app of the last lesson. If you have none, use the timer for the series app of part 1 on the evenings you watch." Keep step 3 as it is.

Minor:
- (line 45) "The page says it is off by default on phones, and on by default for most adults on computers and televisions." The defaults are not needed to switch it off. **Do:** cut the sentence. Keep "One help page we read describes one, called Autoscroll there: when it is on, the next short video starts by itself."

## s2-m2-l3

Minor:
- (line 75) "or choose the grey screen described above". Line 61 says to copy the phone's total minutes, but the reader's "before" numbers are one app's. **Do:** add "If you choose the grey screen, first copy the phone's total minutes for the last three days as your "before"."

## s2-m3-l2

- (line 73 against lines 36, 62 and 65) There are two rules for the same people:
  - The lesson (step 3, line 36): "look in the mode for the list of people and calls it lets through, and add the people who must reach you". Adam's parents and sister get through this way (line 65, figure).
  - The exercise (line 73): "Name anyone who may need you at night: a child, a parent, a person in your care, a job on call. If there is one, the phone stays loud, and only its place changes."
  - Line 62 says the same as the exercise ("or someone may need you").

  Nearly every reader has a parent, so the exercise sends almost everyone to a loud phone. A message at 0.15 then rings, against the reason given at line 30, and the "If not" branch leaves no one to make the test call of step 4. **Do:** Keep "loud" for a duty that needs an answer at any hour, and put everyone else on the list:
  - Line 73: "3. Name who may need you at night. If you are on call, or someone in your care may need you at any hour, the phone stays loud, and only its place changes. Otherwise, set the mode for the night and put those people on its list. If a call from a number you do not know could matter, let repeated calls through, or all calls."
  - Line 62: "**You are on call, or someone in your care may need you at any hour.** The phone stays loud, and only its place changes."
  - Line 74: "a call from a person on your list, or who may need you, made the way they would call".

Minor:
- (line 36) Step 3 is now nine sentences. The iPhone sentence "The page we read does not say what passes it." is answered by the generic sentence that follows. **Do:** "The iPhone guide calls such a mode Focus.[^apple-2026-scheduled-summary-help]" Then go on with "Phones differ. On either phone, ...".

The exercise can still be done in about ten minutes, if someone can make the test call that evening. Line 69 already allows starting tomorrow.

## s2-m3-l3

- (line 65) "Before night one: if you are on call, or a child, a parent or a person in your care may need you, the phone stays loud on those nights. Mark them as usual. With the mode for the night on, a call from a number that is not on your list may not ring, unless you let repeated calls or all calls through. Check that the call and the alarm of the last lesson both rang. If you have not tested them, test them tonight before lights out."
  - It carries the same rule as s2-m3-l2's exercise.
  - It repeats that lesson's unknown-number rule, which has its home there.
  - Five sentences stand before a seven-night exercise of 188 words.

  **Do:** "Before night one, check that the call and the alarm of [the last lesson](/courses/set-up-your-phone-and-night/lessons/s2-m3-l2) both rang. If you have not tested them, test them tonight before lights out. On nights when you are on call, or someone in your care may need you at any hour, the phone stays loud: mark them as usual."

## s2-m4-l2

Minor:
- (lines 35, 64 and 68) "Silence only the one chat, never a whole app ..." is said in the lesson (line 35), again before the steps (line 64), and again in step 1. **Do:** cut the last sentence of line 64 ("Silence only the one chat, never a whole app that your family or a person in your care uses: their messages would wait too."). Line 35 is its home, and step 1 keeps the test.
- (line 35) "If these messages are in your batches, your last batch may already come before your time." It stands between the chat settings and "Menus differ", and it never says what follows. **Do:** move it after "use that." and complete it: "If these messages are in your batches and your last batch comes before your time, they already wait, and you need to silence nothing."

## s2-m4-l3

Minor:
- (line 81 against line 91) `## Try it` asks for a test "that day" before switching a set-up on again, and the plan line asks for it again. **Do:** keep line 81, and end the plan line after "whether I switch it on again."

## The course as a whole

- **Safety additions.** The rule "name who must reach you, and test their route" now has a home (s2-m1-l1 step 2 and "Before you rely on it"). It returns before the exercise in s2-m1-l3, s2-m3-l2, s2-m3-l3, s2-m4-l2 and s2-m4-l3. Where it is one sentence with a link, it reads well (s2-m1-l3 line 63, s2-m4-l3 line 81). Where it is re-explained (s2-m3-l3 line 65, s2-m4-l2 line 64), it makes the opening heavy. Five exercises now stand at 183 to 191 words, near the 200 limit. Each is still doable in about ten minutes; s2-m1-l1 (measure, names, five apps, call) is nearer fifteen.
- **Hand-overs.** All are true:
  - s2-m1-l2 to s2-m4-l1.
  - s2-m2-l2 to s2-m3-l2.
  - s2-m3-l1's three numbers to s2-m3-l3.
  - The first measure, word for word in s2-m1-l1 and s2-m4-l3.
  - s2-m4-l3 to s3-m1-l1.
- **Voice.** Clean. There are no new tics, idioms, dashes or punchline lines in the changed text.
