# s1: safety check, round 1

Checked on 14 December 2026, lesson files first (records not opened before the verdicts), then
`_handover.md`, `_cast.md`, `docs/help-wording.md` and the printables the lessons link to. Self
pathway (adults from 18; young adults of 18 to 25 are sent here too). 11 fail, 1 pass. Most fails
are one fix repeated across lessons: the fixed sentence for this reader is missing from `## Get
help` (it is in only 2 of 12 lessons, and in none of free module 1).

The fixed sentence for this reader, quoted below as **[S]**, is from `docs/help-wording.md`
("An adult, about themselves"):

> If you think about hurting yourself or about not wanting to be alive, get help today. Tell someone you trust, and do not stay alone with it.

It goes after the danger sentence, as in s1-m3-l2 and s1-m4-l3.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s1-m1-l1 | fail | 27dc0ba7db21c33a | `## Get help` lacks [S]; module 1 is the only part read without an account, and its help link leads to a locked lesson |
| s1-m1-l2 | fail | c4fc5475ef5fc5ff | "If you feel low, anxious or unable to sleep on most days ... talk to a doctor": a time condition for asking; no [S] |
| s1-m1-l3 | fail | 077aff26752b5e62 | "a low mood on most days" as the condition; no [S] |
| s1-m2-l1 | fail | dffc3fc764ffdb07 | No `## Get help`, in a lesson that raises "Am I addicted to my phone?" and an app that is "hard most of the time" to close |
| s1-m2-l2 | fail | a4d3db84875d8567 | The self-harm sentence is the writer's own, and it stands before the danger sentence (writer 2 already flags it) |
| s1-m2-l3 | fail | d63f317c9b1dd051 | `## Get help` lacks [S] |
| s1-m3-l1 | fail | a04a57c45f0452ac | "If the same feeling stands at the start of most of your loops": a count as condition, on loneliness and low mood; no [S] |
| s1-m3-l2 | fail | 6bcd454997f46096 | "If you feel lonely, low or anxious on most days, talk to a doctor": a time condition |
| s1-m3-l3 | fail | d03edfc345c8fccf | The wait applies "each time" to any chosen app, messages app included; the exception for calls comes after the steps and covers only messages "someone is waiting for" |
| s1-m4-l1 | fail | 32c6bf1288c7934c | "If an answer leaves you very low or very worried, do not stay alone with it" with no [S] |
| s1-m4-l2 | fail | 658912fc6086a42c | "you feel alone on most days" as the condition; no [S] |
| s1-m4-l3 | pass | 8b942efdc730c723 | None |

## s1-m1-l1

- (lines 120 to 122) `## Get help` has the danger sentence and no [S]. The brief makes both binding under every `## Get help`. Module 1 is free and read without an account, so a reader who never signs in never meets [S] anywhere in this course. **Do:** add [S] after the danger sentence (line 122).
- (line 120) "[The lesson on control and cost](/courses/see-your-screen-use/lessons/s1-m2-l2) says more." The help rule's home is in module 2. That module needs sign-in, and lessons open in order (`src/lib/course-access.ts`), so for this reader the link leads to a locked page. What `## Get help` holds must be complete here. **Do:** after "you do not need to finish this course first.", add: "You do not need to be sure that the phone is the cause. If no doctor is within reach, ask a nurse, a health service or a helpline." The link may stay as extra reading.

## s1-m1-l2

- (line 126) "If you feel low, anxious or unable to sleep on most days, with or without your phone, talk to a doctor." "On most days" makes a time the condition for asking (standard, Safety: "No lesson makes a number of signs, or a time ... the condition for asking"). A reader who feels low on two days a week reads that they do not qualify yet. p1 removed every "most days" in round 2. **Do:** "If you feel low or anxious, or cannot sleep, with or without your phone, talk to a doctor."
- (line 128) No [S] after the danger sentence. The lesson's `## Get help` is about low mood. **Do:** add [S].
- (line 126) Help link to the locked lesson s1-m2-l2, as in s1-m1-l1. **Do:** add "If no doctor is within reach, ask a nurse, a health service or a helpline." before the link.

## s1-m1-l3

- (line 108) "less time with friends, or a low mood on most days." Same time condition as in s1-m1-l2. **Do:** "less time with friends, or a low mood."
- (line 110) No [S]. This is the last page of the free module. **Do:** add [S] after the danger sentence.
- (line 108) Help link to the locked lesson, as in s1-m1-l1. **Do:** add "If no doctor is within reach, ask a nurse, a health service or a helpline." before the link.

## s1-m2-l1

- (no line; line 70) "If that is hard most of the time, you may ask yourself: "Am I addicted to my phone?" The next lesson takes that question." The lesson raises compulsive use and "Omar is angry with himself all morning" (line 44), then sends the reader on with no route to help. Self checklist: compulsive use treated as a habit problem only needs "when to see a doctor, in `## Get help`". It is the only lesson of the course without the section. **Do:** add after `## Takeaway`:

  ```markdown
  ## Get help

  An app that is hard to close says nothing bad about you. If closing it is hard, and it costs you sleep, work or study, friends or mood, that is enough to ask a doctor. [The lesson on control and cost](/courses/see-your-screen-use/lessons/s1-m2-l2) says more.

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If you think about hurting yourself or about not wanting to be alive, get help today. Tell someone you trust, and do not stay alone with it.
  ```

## s1-m2-l2

Special point. The lesson describes and does not diagnose: gaming and gambling disorder are named and not applied (line 32: "A quiz cannot do that, and neither can this lesson"), the borrowed WHO features are named as borrowed and "no test" (line 46), and check 1 marks "you are fine" as ruling a problem out (line 82). The one-cost rule (line 55) and the money/betting line (line 106) are right. Its problems are in `## Get help`.

- (line 108) "If you have thoughts of hurting yourself, or of not wanting to be alive, tell someone you trust today, and contact a doctor or a helpline today." The writer's own version, and it comes before the danger sentence. Writer 2 flags it in `_handover.md`; it is still a finding. **Do:** cut line 108, and put [S] after the danger sentence (line 110).
- (line 106) "Ask if you feel low or anxious on most days, whatever your phone use is." A time condition in the lesson that is the home of the rule "you do not need to wait". **Do:** "Ask if you feel low or anxious, whatever your phone use is."

Minor:
- (line 32) "For a diagnosis, the pattern must seriously damage areas such as family, study or work." A worried reader may take "seriously damage" as the bar for asking. **Do:** add: "That is the bar for a diagnosis. It is not the bar for asking a doctor."
- (line 73) "**If that fails:** every line still turns into a verdict on me." A reader whose every line becomes a verdict on themselves may be low. **Do:** add at the end: "If the verdicts on myself do not stop, that is a cost to mood, and I read "Get help" below."

## s1-m2-l3

- (line 128) No [S] after the danger sentence. **Do:** add [S].

## s1-m3-l1

- (line 118) "A cue can be a feeling: worry, loneliness or a low mood. If the same feeling stands at the start of most of your loops, a drawing does not treat it." "Most of your loops" makes a count the condition, on loneliness and low mood. **Do:** "A cue can be a feeling: worry, loneliness or a low mood. If a feeling like this starts your loops, a drawing does not treat it."
- (line 120) No [S], in a section about loneliness and low mood. **Do:** add [S] after the danger sentence.

## s1-m3-l2

- (line 115) "If you feel lonely, low or anxious on most days, talk to a doctor." Time condition. The lesson's own text (line 57) names "Without it I feel very low" as an answer, and that reader should not wait for "most days". **Do:** "If you feel lonely, low or anxious, talk to a doctor. You do not need to wait."

`## Get help` otherwise complete: the danger sentence and [S] are intact, in order.

## s1-m3-l3

Special point: a wait at every opening of an app.

- (lines 63 to 71) "Choose one app, if you can the one in your loop." / "each time you are about to open the app, turn the phone face down and wait one minute." / "Calls are outside the test, and so are messages that someone is waiting for. Answer them." The app in the course's own loop is "messages, then videos" (s1-m3-l1, line 55), so a reader who follows "the one in your loop" may choose the messages app. The steps then delay every opening of it, a new message from a relative or a colleague included. The exception comes after the steps, so the reader meets the rule first and the exception last. It also covers only messages "someone is waiting for": the urgent message nobody announced (a relative in trouble, a change at work) is not covered, and the reader cannot know which message is waiting before opening the app. Self checklist: keep a way to reach and be reached. **Do:** cut line 71 and put this before step 1, after "Choose one app, if you can the one in your loop.": "Choose an app you do not need to reach people or to be reached: a video, game or social app, not your messages, calls, work, maps or bank. Calls and messages from people are never part of the test. Answer them at once, without a wait."
- (line 110) No [S], in a section about strong restlessness and anxiety. **Do:** add [S] after the danger sentence.

Minor:
- (line 66) The linked "Ride the urge" cards (`curosee-content/content/pocket-aids/urge-surfing`) say on card s1-08 "If it often feels out of control, talk to someone you trust or a professional": "often" is a condition the course does not set. Card s1-06 puts the phone "in another room ... for ten minutes", ten times the lesson's minute, with no word on calls. **Do:** in the lesson, add after the link: "Keep the phone within hearing for calls." Report the card wording to the content repository (see the end of this file).
- (line 108) "If it brings strong restlessness or anxiety, stop the test." **Do:** add: "If the anxiety stays after you stop, that is a cost to mood."

## s1-m4-l1

- (line 127) "If an answer leaves you very low or very worried, do not stay alone with it." Distress, with no [S] after the danger sentence (line 129). **Do:** add [S].

Minor:
- (line 76) "Ask someone who is mostly on your side and whom you see often". The lesson then has the reader report back to that person on a set day (line 87, and s1-m4-l2 step 5). Read by someone who controls a partner, a promised Sunday report is something to demand. `## Get help` (line 125) names control well, but only at the end. **Do:** add after the first sentence of line 76: "Do not ask a person who checks your phone or decides who you may write to."

## s1-m4-l2

- (line 126) "If the need you named was company, and you feel alone on most days, tell a doctor or a person you trust." Time condition. **Do:** "If the need you named was company, and you feel alone, tell a doctor or a person you trust. You do not need to wait."
- (line 128) No [S], in a section about loneliness and low mood. **Do:** add [S] after the danger sentence.

## s1-m4-l3

Pass. The second measure judges nothing (line 20, line 77), check 3 marks "That illness does not exist, so you have nothing to worry about" as wrong (line 116), and `## Get help` carries the rule, "you do not need to start the next course first", and both fixed sentences in order.

## The course as a whole (self checklist)

| Ask | Finding |
| --- | --- |
| Low mood, anxiety, sleep loss or compulsive use treated as a habit problem only? | Every `## Get help` says the course does not treat it, but s1-m2-l1 has none, and five lessons make "most days" or "most loops" the condition. Fix as above |
| A change of habit promised to treat something? | No. s1-m1-l3 line 50, s1-m4-l2 line 69 promise no drop in phone time |
| An exercise that cuts the reader off? | s1-m3-l3 (above). s1-m4-l2 line 89 has the call test, keep it. s1-m2-l3 and s1-m2-l1 use an outside timer and silence nothing |
| Shame for time spent? | No. "Screens meet real needs" (s1-m1-l2 line 76, s1-m3-l2 line 65); labels replaced by facts (s1-m2-l2 line 71) |
| Diagnosis? | No. s1-m2-l2 describes, names gaming and gambling disorder and applies neither |
| Medicine, melatonin, therapy instructions, hour limits, numbers? | None |
| Control by a partner or relative | Named in s1-m4-l1 line 125 as a reason to seek help for oneself. Right for the young adults who live with their parents (Lina) |

**Help pointer design (`_cast.md`, "The help rule").** Every `## Get help` links to s1-m2-l2 as the rule's home. For a reader of module 1, without an account, that page is locked. The fixes in s1-m1-l1 to s1-m1-l3 make the module 1 sections complete without it.

**For the content repository (not this course):** pocket aid `urge-surfing`, card s1-08 back: replace "If it often feels out of control, talk to someone you trust or a professional." with "If it costs you sleep, work or study, friends or mood, talk to a doctor or someone you trust." Card s1-06 back: add "Keep it within hearing for calls."
