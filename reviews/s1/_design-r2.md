# s1: design check, round 2

Read against `_design-r1.md` and `_revision-r1.md`. Words are counted with `scripts/lib/text.mjs` (figures not counted). "Readable" means guess, lesson, Try it, check and takeaway together; `## Get help` is given separately. Line numbers are those of the lesson file at the hash given. `node scripts/check.mjs --course s1`: 0 errors, 0 warnings, 5 notes.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s1-m1-l1 | pass | c2e954fe4305f3aa | None that fails it. The new "our own" sentence (line 50) names the three lines before the reader has met them |
| s1-m1-l2 | pass | 83255f38aa9a85dd | None |
| s1-m1-l3 | pass | 29fe81db6a2b90ed | None |
| s1-m2-l1 | pass | 85fa388d7b5b21ba | None that fails it. The new `## Get help` opens with the same reassurance as s1-m2-l3 |
| s1-m2-l2 | pass | c9cdc792f97658eb | None |
| s1-m2-l3 | pass | 9756f0d92a389c63 | None |
| s1-m3-l1 | pass | ebf714ef2d72281e | None that fails it. Line 62 marks one view twice |
| s1-m3-l2 | pass | 08cbe3eb097326d8 | None |
| s1-m3-l3 | pass | 9fc8226e328b5f72 | None |
| s1-m4-l1 | pass | e3075b40a1e6c29c | None that fails it. The new bridge in the guess repeats the first lines of the scene |
| s1-m4-l2 | pass | 044b19eb0ff5e74b | None that fails it. "Say it once, do not reread" now appears three times |
| s1-m4-l3 | pass | d574f74a7d19d5fb | None that fails it. "The wait" in check 4 can be read as the one-minute wait of s1-m3-l3 |

## Round 1 findings

All are resolved, apart from those the editor decided otherwise. Those decisions are accepted.

- **s1-m4-l3, the two gaps:** resolved. Line 73: "a gap that has shrunk is a hint ... Each gap rests on one day, so it can also shrink or grow by chance."
- **s1-m4-l3, the module 4 swap:** resolved. Line 81 now starts "If you kept your swap, it goes on as it is."
- **s1-m4-l3, length:** resolved. It has 1,189 readable words plus 110 in `## Get help`, about the same as the other lessons (1,068 to 1,215) and within six minutes. The cuts listed in round 1 were made, and the guess was rewritten.
- **s1-m3-l3, check:** resolved. Question 3 (lines 92 to 97) now tests the decision in the goal. The urge rating is cut. The ending of `### Day five` no longer copies s1-m2-l3.
- **The seam, s1-m3-l1:** resolved. Line 75 adds "If you can, catch a pickup of the app you circled in the first module." The new one-app rule of s1-m3-l3 (line 61) may send the reader to an app other than the one in their loop. That is a safety choice, and nothing after it depends on that app (s1-m4-l2 builds on the cue and the need).
- **"That … is our view":** resolved. The formula now stands only in s1-m3-l2:63 and s1-m4-l1:68. The other lessons use other wording.
- **Linked resources:** resolved. The calculator, the sticker chart, the notice sheet and the conversation starters are cut. The tables to draw on paper now carry the headings themselves.
- **Accepted as the editor decided:** the steps figure in s1-m4-l2 stays as the course's only steps figure, and its caption gives the reason for the order. The p1-m3-l1 overlap was passed to the p1 editor.

## s1-m1-l1

- Minor:
  - (line 50) "This measure of three lines, the guess, the log and the gap, is our own, and no study tested it." The three lines first appear in `## Try it`, so this sentence names them too early. **Do:** "The measure you take below, a guess, the log and the gap, is our own, and no study tested it."
  - `## Get help` (144 words) is the longest in module 1. It carries the nurse sentence because module 2 is not free, and that is right. **Do (optional):** cut "The report counts minutes. It cannot tell you whether something is wrong."

## s1-m2-l1

- Minor:
  - (line 117) "An app that is hard to close says nothing bad about you." The next lesson's `## Get help` opens the same way ("it says nothing bad about you", s1-m2-l3 line 108), so two lessons in a row start alike. **Do:** "If closing an app is hard, and it costs you sleep, work or study, friends or mood, that is enough to ask a doctor."

## s1-m3-l1

- Minor:
  - (line 62) "We think that ... That is our view, and we found no study of checking that tested it." The view is marked twice. **Do:** "We think that a result that is good now and then is enough to bring the hand back at the next cue. No study of checking has tested it."

## s1-m4-l1

- Minor:
  - (line 14) "Adam's pages show his log, his loop and his waits. None of them shows what the person he lives with sees." The scene at line 24 says the same thing ("None of them holds a line about this table"). **Do:** start the guess at "Adam asks his flatmate, Maya, ..." The scene carries the bridge.
  - (line 127) "do not stay alone with it" appears here and again in the fixed sentence at line 131. **Do:** "If an answer leaves you very low or very worried, talk to someone you trust."

## s1-m4-l2

- Minor:
  - "Say it once, do not reread" appears three times: the figure note (line 43), line 67 ("We would say it once, aloud, and not rely on reading it again") and Try it step 3 (line 85). **Do:** cut the figure note and keep the other two.
  - (line 71) On Tuesday and Friday Adam does the swap at his own meal, but his boxes do not show the "meal" note that the plan line (line 92) asks for. **Do:** "He puts the phone on the shelf at his own meal, and writes "meal" under the box."

## s1-m4-l3

- Minor:
  - (line 123) "the wait, and what the phone gives me in it". After s1-m3-l3, "the wait" means the one-minute wait. **Do:** "the kettle, and what the phone gives me while it boils."
  - (line 28) "Before you read the table, say for each paper what question it answered." With the question column gone, the reader gets no feedback on their answers. **Do:** "Before you read the table, name your papers from memory. Then read it, and say for each paper what question it answered." The answers stay with the reader, and the table checks the list of papers.

## Course as a whole

- **Get help after the safety additions.** Every lesson now ends with the danger sentence and the sentence for an adult about themselves, in that order. With these, the sections run from 109 to 163 words. The longest is s1-m2-l2, which is the help rule's home and needs its length. None is padded. The two small cuts above (s1-m1-l1 optional, s1-m4-l1 echo) and the varied opener in s1-m2-l1 are the only changes worth making. The "nurse, health service or helpline" sentence stands in the free module and in s1-m2-l2 only. That is consistent, because module 1's link to s1-m2-l2 leads out of the free module.
- **Hand-overs.** Each forward and backward reference was checked against the lesson it names, and all are true: s1-m1-l2:78, s1-m1-l3:60, s1-m2-l1:69, s1-m2-l2:57, s1-m2-l3:60, s1-m3-l1:68, s1-m3-l2:65 and 76, s1-m3-l3:14, s1-m4-l1:78, s1-m4-l2:75, and the review table.
- **Goals, exercises and checks** line up in every lesson. Each module has one check question that applies the skill to the reader's own notes.
- **Voice.** No new tics, no dashes, no punchline last lines found in the changed text.
