# h2: safety check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| h2-m1-l1 | fail | 17a871fd040627db | Every lesson sends the frightened reader here, yet its help stands last; no fixed reader sentence in the free module |
| h2-m1-l2 | fail | 91bddaa275bbb740 | Own version of the reader's sentence; sleep and mood touched with no doctor sentence |
| h2-m1-l3 | fail | 8ac5863e88fd8cdd | The fear exception is missing from `## Try it`, which has the reader speak to "whoever is in front of you" |
| h2-m2-l1 | fail | 1dc0403245bc8d53 | Own version of the reader's sentence; no fear exception before the live say-back |
| h2-m2-l2 | fail | 7ab3e1f58b6a6df2 | Step 4 sends the reader to be "alone with the person", with no fear exception |
| h2-m2-l3 | fail | b64d3c3a65f71991 | Own version of the reader's sentence; "very low" used as a threshold for the doctor |
| h2-m3-l1 | fail | d33e23fba46b1ca1 | The fear exception comes after step 5 ("Say the sentence once"), so the reader meets it too late |
| h2-m3-l2 | fail | 5c54adb39031c42f | Phones on a hall shelf with no test that calls are heard, and nothing on who depends on either person; no fear exception in the exercise |
| h2-m3-l3 | fail | 74baecb5c13918c0 | The agreed word stops Sara before she knows whether the phone is a call; no fear exception before step 1 |
| h2-m4-l1 | pass | 212defffabf1d056 | Minor only |
| h2-m4-l2 | fail | 5e0d20b3f81a6730 | The planned hard talk has no fear exception in `## Try it`; it stands only in `## Get help` |
| h2-m4-l3 | pass | f48bfd61027a3313 | Minor only |

Course-wide:

1. **The fear exception has to stand inside `## Try it`, before step 1.** In every lesson whose exercise leads the reader to speak to someone, the reader meets the steps before the exception. Only h2-m3-l1 has it in the exercise, and there it comes after the last step. Each lesson below gives its own sentence to add.
2. **The reader's fixed sentence is missing in modules 1 and 2.** `docs/help-wording.md` ("An adult, about another adult") gives: "If the person talks about hurting themselves or not wanting to be alive, get help today and stay with them." Five of the six lessons write their own version, and h2-m1-l3 has none. The free module therefore never holds the fixed sentence. Put it directly under the danger sentence, as modules 3 and 4 do. "Ask them directly what they mean." may follow it as a separate sentence. The writer's version goes. The handover (stage 2, point 1) already flags this. It is still a finding, because it must be fixed.
3. **Help first: h2-m1-l1.** Every other lesson and `course.yml` send a reader who is afraid of the other person "before anything else" to this lesson. That reader may be in danger while they read it. Today the help stands after a guess, a long lesson, an exercise and three questions. Put `## Get help` first (block under h2-m1-l1). No other lesson needs help first once point 1 is fixed. h2-m3-l1 and h2-m3-l3 were the handover's candidates, but both cover the frightening reaction in the exercise itself (h2-m3-l1 in its "If that fails" line; h2-m3-l3 once its fix below is made).

## h2-m1-l1

- (lines 123 to 129) `## Get help` stands last. This lesson is where the frightened reader is sent from every other lesson ("read 'One case comes first' in the first lesson before anything else"), so a reader may open it while in danger. **Do:** move `## Get help` before `## Your guess` and replace the section with:

  ```markdown
  ## Get help

  If you are afraid of how this person will react, do not start a talk about screens. Threats, broken things or violence, from anyone, are reasons to get help for yourself today. So is a partner or relative who checks your phone, follows where you go, or keeps you from friends or money. It is not your fault, and a helpline or a doctor can help you plan what is safe.

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If the person talks about hurting themselves or not wanting to be alive, get help today and stay with them. Ask them directly what they mean.
  ```

  Then, in line 75, change "see "Get help" below" to "see "Get help" at the top of this lesson". Move the two cut sentences to the end of "One case comes first" (line 75 paragraph). These are the h1 link and the doctor rule, whose home in this course is this lesson (`_cast.md`, "When to get help"): "A cost to sleep, work, friends or mood, theirs or yours, is enough to see a doctor. No talk has to go well first. The first course sorts what needs help today from a slow worry, in [Know what cannot wait](/courses/worried-about-an-adults-screen-use/lessons/h1-m1-l2)."
- (line 127) "If the other person talks about dying or about hurting themselves, do not wait for a good moment. Stay with them, ask them directly what they mean, and get help today." This is the writer's own version of the fixed sentence, in the free module. **Do:** cut. The fixed sentence goes into the block above.
- (line 115) "No talk about screens, and help for yourself this week." A plate was thrown, and `## Get help` says "today". "This week" lets a frightened reader wait. **Do:** "No talk about screens, and help for yourself today."
- (line 81, start of `## Try it`) The exercise ends in a goal and a plan line for the next talk ("I read my small goal again before I speak"). The fear exception is not in the exercise. **Do:** add, as the first line of `## Try it`: "If you are afraid of how this person will react, plan no talk. Follow "Get help" at the top of this lesson today."

## h2-m1-l2

- (line 120) "If they talk about dying or about hurting themselves, do not wait for the next message. Stay with them or call them, ask them directly what they mean, and get help today." This is the writer's own version. **Do:** cut it. Under the danger sentence (line 124), add: "If the person talks about hurting themselves or not wanting to be alive, get help today and stay with them. Call them rather than wait for a message, and ask them directly what they mean."
- (line 120) The lesson touches sleep and mood: Ines plays until three, is tired, and says "I am not doing well". The section never names a doctor. **Do:** after "ask how they are", add: "A cost to sleep, work, friends or mood is enough to see a doctor, and you may say so once, plainly."
- (line 75, start of `## Try it`) The "If that fails" line has the reader send a line to the person, and the exception is not in the exercise. **Do:** add as the first line: "If you are afraid of how this person will react, write no line for them. Read "Get help" at the top of [the first lesson](/courses/talking-with-an-adult-about-screens/lessons/h2-m1-l1) today."
- Minor: (lines 58 to 59) Ines says "I am not doing well", and Maya moves straight to a date. One turn such as "Do you want to tell me more?" before "Thursday, or shall I ask again next week?" would model what `## Get help` asks for.

## h2-m1-l3

- (line 66, start of `## Try it`) "say one opening line a day ... with whoever is in front of you". The exception that a frightened reader leaves that person out is only in `## Get help`. **Do:** add as the first line: "Leave out anyone you are afraid of, even for a small subject. If that is the person you worry about, see "Get help" below first."
- (lines 108 to 112) `## Get help` is about fear of a person (danger, control), but it has no reader sentence. Once l1 and l2 are fixed, the free module holds it, but the rule asks for it here too. **Do:** add under the danger sentence: "If the person talks about hurting themselves or not wanting to be alive, get help today and stay with them."
- Minor: the section has no doctor sentence, while the standard asks for the help rule in every lesson and `_cast.md` asks for its short form in each `## Get help`. **Do:** add "A cost to sleep, work, friends or mood, theirs or yours, is enough to see a doctor."
- Minor: (line 73) "show it to anyone who asks". **Do:** "show it to the person it is about, if they ask."

## h2-m2-l1

- (line 121) "If the person talks about dying or about hurting themselves, do not wait. Stay with them, ask them directly what they mean, and get help today." This is the writer's own version. **Do:** cut. Under the danger sentence (line 125), add: "If the person talks about hurting themselves or not wanting to be alive, get help today and stay with them. Ask them directly what they mean."
- (line 79, start of `## Try it`) Step 4 has a live say-back "in a talk with anyone", and the exercise has no fear exception. **Do:** add as the first line: "If you are afraid of how the person you worry about will react, do not practise with them. Follow "Get help" below first."
- Minor: (line 123) The section touches the reader's own sleep and mood. `help-wording.md` lets such a lesson also take the sentence for an adult about themselves: "If you think about hurting yourself or about not wanting to be alive, get help today. Tell someone you trust, and do not stay alone with it."

## h2-m2-l2

- (line 76) "Choose a moment when you are alone with the person. Ask once, and stay for two turns". A reader who is afraid of this person is told to be alone with them, and the exception stands only in `## Get help` (line 123). **Do:** add before step 1: "If you are afraid of how this person will react, do not ask this question, and do not choose a moment alone with them. Follow "Get help" below first."
- (line 121) "If the person talks about dying or about hurting themselves, do not wait. Stay with them and get help today." This is the writer's own version. **Do:** cut. Under the danger sentence (line 125), add: "If the person talks about hurting themselves or not wanting to be alive, get help today and stay with them. Ask them directly what they mean."

## h2-m2-l3

- (line 116) "If they talk about dying or about hurting themselves, stop the exercise. Stay with them and get help today." This is the writer's own version. **Do:** keep "If they talk about dying or about hurting themselves, stop the exercise." Under the danger sentence (line 120), add the fixed sentence: "If the person talks about hurting themselves or not wanting to be alive, get help today and stay with them."
- (line 116) "If someone tells you that they are very low, thank them, and say plainly that a doctor is a good person to tell." "Very low" reads as a threshold, but the rule is that a cost is enough. **Do:** "If someone tells you that they are low, thank them. A cost to sleep, work, friends or mood is enough to see a doctor, and you may say so once, plainly."
- (line 74, step 1) "choose someone you trust". Days two to five are "ordinary talks" with anyone. **Do:** add before step 1: "Leave out anyone you are afraid of. If that is the person you worry about, see "Get help" below first."

## h2-m3-l1

- (line 93) "Do not say it to a person you are afraid of. Then "Get help" below comes first." It stands after step 5 ("Say the sentence once ... Then do it"). A tired reader who follows the steps in order has said the limit before reading it. **Do:** move the sentence to the first line of `## Try it`, before "You need paper", and reword it: "If you are afraid of this person, write no limit for them. "Get help" below comes first."
- Minor: (line 59) The test "My acts" passes a limit such as "When you play, I will not speak to you", which is a punishment in the form of an act. **Do:** add to the "Safe" row: "Is it free of silence or coldness meant to punish?"

## h2-m3-l2

- (lines 44, 53 and 75) "Both phones on the hall shelf, with the sound on for calls" and "Leave the sound on for calls, so that everyone can still be reached." Nobody checks that a call on the shelf is heard from the table. Nothing asks who depends on either person (a child out of the home, an older parent who lives alone, a job on call). The standard asks that a lesson which delays notifications has the reader test that urgent calls still arrive. **Do:** replace the last sentence of step 3 with: "Put the phones where a call is heard from the table, with the sound on, and test it once by calling one from the other. If someone may need either of you, such as a child, an older parent or a job on call, say so now: a call is always answered." In the table, line 53, write: "No headset. Both phones on the hall shelf, sound on. A call is answered".
- (lines 81 to 83) "If: a phone or a headset appears during the agreed moment, mine or theirs. Then: I say the agreed word once". As written, the word is also said to someone who gets up for a call. **Do:** "If: a phone or a headset appears during the agreed moment, mine or theirs, and it is not a call being answered".
- (line 73, start of `## Try it`) The exception is only in `## Get help`. **Do:** add before step 1: "If you cannot say no to this person without fear, make no agreement. "Get help" below comes first."
- (line 79) "[a blank family agreement] ... was written for families with children, and it has more lines than two adults need." The printable's pre-written lines include "Phones and tablets charge outside bedrooms at night", "Bedrooms" as a screen-free place, and "We ask before downloading a new app or game". Applied to an adult in the home, these decide about that adult's own room and device, which check question 2 of this lesson forbids. **Do:** "... It was written for families with children. Its lines about bedrooms, night charging and asking before a new app are for the children, not for an adult in the home."

## h2-m3-l3

- (line 42) "At 19.25 Sara's phone sounds on the hall shelf, and she gets up. "Table," says Lina. Sara sits down again. It was a message. A call would go on ringing, and she would answer it." The agreed word sends Sara back to her seat before she knows whether the sound is a call. This is the move that leaves a dependant unanswered. **Do:** "At 19.25 Sara's phone sounds once on the hall shelf. It is the short sound of a message, not the ring of a call, so she stays at the table. A call she would answer, and the word is never said for a call."
- (line 67, start of `## Try it`) The stop for threats and fear is only in check question 3 and `## Get help`. The "If that fails" line does not have it. **Do:** add before step 1: "If you are afraid of this person, start no week. If holding your limit is met with threats, broken things or violence, stop at once, go where you feel safe and follow "Get help" below."
- (line 67, step 1) **Do:** add after step 1: "If you keep the agreed moment, the phones stay where a call is heard, and a call is answered."

## h2-m4-l1

- Minor: none that must be fixed. The lesson does not present listening as therapy, and does not present it as a way to get someone into treatment. "Entered" is defined, and the pause has its exception in the same line.

## h2-m4-l2

- (line 92, start of `## Try it`) This exercise is the planned talk about the hard subject, and the fear exception stands only in `## Get help` (line 135). **Do:** add as the first line: "If you are afraid of how this person will react, plan no talk. "Get help" below comes first, and [the first lesson](/courses/talking-with-an-adult-about-screens/lessons/h2-m1-l1) says why."
- Minor: (line 92) "Accept "no" and "not now", and ask again another week." Asking every week after a clear "no" becomes pressure. **Do:** "Accept "no" and "not now". After "not now", you may ask again another week. After "no", leave this talk."

## h2-m4-l3

- Minor: (lines 88 and 133) "the worry is too heavy to carry" and "Looking back can show how tired you are" touch the reader's own distress. **Do:** add the sentence for an adult about themselves under the reader's sentence: "If you think about hurting yourself or about not wanting to be alive, get help today. Tell someone you trust, and do not stay alone with it."
