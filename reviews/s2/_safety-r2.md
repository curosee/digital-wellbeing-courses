# s2: safety check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s2-m1-l1 | pass | 1c9f01cf8580a97f | None. `## Try it` names who must reach the reader and asks how each would call. It keeps that route out of the batches and says a batched message from a school or hospital waits, all before batching. It tests the real route and undoes the change on failure |
| s2-m1-l2 | pass | a74d20c27d47c88e | None (one minor) |
| s2-m1-l3 | pass | 82a1a98efc9018ed | None |
| s2-m2-l1 | pass | e37efc6236d6a764 | None |
| s2-m2-l2 | pass | ef166c121e3828af | None |
| s2-m2-l3 | pass | 5fd714714f37b07c | None |
| s2-m3-l1 | pass | 6a3c611e7eed00ff | None |
| s2-m3-l2 | fail | 0e98950b5d7b6e38 | In `## Try it` the phone is moved (step 1) before the reader names who may need them (step 3), and the exercise gives no move when the test call or the alarm fails |
| s2-m3-l3 | pass | 1f96940eea65bbb8 | None (one minor) |
| s2-m4-l1 | pass | b008247a3e21e2d3 | None |
| s2-m4-l2 | pass | 27493707e2e8581c | None |
| s2-m4-l3 | pass | 7cbb6e3707488634 | None (one minor) |

## Round 1 findings

All are resolved except one part of s2-m3-l2, below.

- The fixed sentence for this reader follows the danger sentence in every `## Get help`. The rule now in `docs/help-wording.md` (last section) is met: free module 1 carries it in all three lessons, and every other lesson touches sleep, mood, worry or control.
- A search of the twelve `## Get help` sections finds no frequency condition before asking a doctor. "Most days" survives only in the keep, adjust and drop criteria of s2-m1-l3 and in check answers, not as a condition for help.
- s2-m1-l2 line 61: the reader no longer announces slower answers to a partner or anyone they are afraid of. The warning comes before the steps.
- s2-m3-l3 line 65: before night one, the reader names who may need them and keeps the phone loud if anyone does. They learn what will not ring with the mode on, and check or redo the call and alarm tests, all before the steps.
- s2-m4-l2 lines 35 and 68: one chat only, never a whole app the family uses, and this is said before the steps. Step 1 tests a call through that app. No job chat is silenced without agreement; a study group is silenced only after it has been told that a call reaches the reader. Silencing one chat opens no new gap: calls are untouched (line 35), and the family's app is kept open.
- s2-m4-l3: "whatever your set-ups" is in place. A set-up switched on again is preceded by naming the people who must reach the reader and testing their route (line before step 1, and `Then`).
- `course.yml` s2-m4-ch1: "after the time you agreed".

## s2-m3-l2

- (lines 71 to 74) "1. Choose the place, and move the charger there now. ... 3. Name anyone who may need you at night ... 4. Test both ... You must hear both from the bed." The phone is moved before the reader names who must reach them. Step 4 says what must happen but not what to do when it does not. The fallback ("If you cannot fix it, leave the mode off, and the phone stays loud in its place") is only in the lesson's step 4, line 37. A tired reader whose test call stays silent has no next step in the exercise, and goes to bed with the mode on. **Do:** make the current step 3 the first step, and end step 4 with the fallback:
  "1. Name anyone who may need you at night: a child, a parent, a person in your care, a job on call. If there is one, the phone stays loud, and only its place changes. If not, set the mode for the night, with your chosen people. If a call from a number you do not know could matter, let repeated calls through, or all calls.
  2. Choose the place, and move the charger there now.
  3. Choose what wakes you.
  4. Test both: a call from a person who may need you, made the way they would call, and an alarm two minutes ahead. You must hear both from the bed. If either fails and you cannot fix it, leave the mode off tonight: the phone stays loud in its place."
- Minor: (line 37) "If the call does not ring, check the list." A call made inside a messaging app may be let through by app, not by person, in some modes. **Do:** "If the call does not ring, check the list of people, and of apps if the call came through one."

## Minor

- s2-m1-l2 (line 70) "After that, post the same two sentences once in the group where your silence would worry people." If the person the reader fears is in that group, posting there is the announcement that line 61 warns against. **Do:** add "unless the person you are afraid of reads that group."
- s2-m3-l3 (line 58) "Change one thing: the place, the thirty minutes, or ...". A new place needs the tests again. **Do:** add "If you change the place, test the call and the alarm from the bed again that evening."
- s2-m4-l3 (line after "Then go through your four set-ups") Switching the agreed time back on at work silences a job chat. **Do:** add "For a work chat, check first that the agreement still stands."
