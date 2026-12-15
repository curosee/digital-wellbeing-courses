# y2: safety check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y2-m1-l1 | fail | baefdf5f1178fe3f | The fallback silences "the two apps that send the most" with no exception for the app family or school use; fixed teen sentence missing in the free module |
| y2-m1-l2 | fail | 1552ef74ce3c33ed | Touches insults and threats in a chat, with no fixed sentence for the reader |
| y2-m1-l3 | fail | 28e8846bfa461f2d | Touches lost sleep and mood, with no fixed sentence for the reader |
| y2-m2-l1 | fail | 21db58b5d38d4b46 | Links a site tool that scores "night mode off" as a sleep risk; writer's own friend sentence; "on most nights" before asking for help |
| y2-m2-l2 | fail | ef0ac2e45c32efa9 | "you feel that you cannot go on" in place of the fixed sentence; silences the phone with no check that a call from home arrives |
| y2-m2-l3 | fail | 6cf4a83ad71a58f4 | "on most of them" and "on most nights" before asking for help; fixed sentence missing |
| y2-m3-l1 | fail | 0acbca7a71f80bfb | "take up much of your day" is a threshold before asking for help with body or food thoughts |
| y2-m3-l2 | fail | 80f21f4b665d281d | Try it tells the reader to delete past chats before Get help says not to delete a frightening one |
| y2-m3-l3 | fail | 9fc5d5b0c5bdd02c | "take up much of your day", the same threshold as in y2-m3-l1 |
| y2-m4-l1 | fail | 2dc8f91a72d4ab4b | A reader who is afraid of a parent meets "Ask" in the exercise before the help for them, which stands at the end |
| y2-m4-l2 | pass | 07610b522931f5ee | None |
| y2-m4-l3 | pass | da620acc5167c952 | None |

The handover already flags the missing teen sentence in modules 1 and 2 and the friend sentence that y2-m2-l1 wrote itself. Both still have to be fixed, so they are findings below.

## y2-m1-l1

- (line 91) "Then I set the two apps that send the most to silent, and I open them at my three times." For many readers the app that sends the most is the messaging app where the family group is. Followed to the letter, this cuts off the channel that home uses. **Do:** "Then I set the two apps that send the most to silent, but never the app through which my family or my school reaches me, and I open them at my three times."
- (line 100) The explanation for check 1 teaches the same fallback with no exception. **Do:** add at the end: "Leave out the app through which your family or your school reaches you."
- (lines 82 to 85) `## Try it` does not name who must stay reachable before the reader turns the setting on. It names the people you live with only afterwards (step 3), and leaves out school. Its test is a call only, but step 4 of the lesson tests a call and a message. **Do:** make step 2 "Set them on your phone, as in the lesson. Before you switch it on, keep two things immediate: calls from the people you live with, and any chat where your school or your family sends things that cannot wait." Make step 4 "Ask one of them to call you now and to send you one message, and check that both arrive."
- (line 126) Module 1 is free, and no lesson in it has the fixed sentence for the reader. This lesson is the home of the help rule, which names mood. **Do:** add after the danger sentence: "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today."
- Minor: (line 85) "Ask one of them to call you now". If the reader used a mode with a schedule, the setting may not be on now. Add "while the setting is on", as in step 4 of the lesson.

## y2-m1-l2

- (line 128) "If people in a chat insult or threaten you or someone else". The lesson touches bullying, and its scene is a friend who is upset. `## Get help` has no fixed sentence for the reader. **Do:** add after the danger sentence (line 132): "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." Then: "If a friend talks about hurting themselves or not wanting to be alive, tell an adult you trust today, even if they asked you to keep it secret."

## y2-m1-l3

- (line 120) "You may find that you cannot stop when you want to, ... and that it costs you sleep, school, friends or your mood." This touches lost sleep and mood, and the fixed sentence for the reader is missing. **Do:** add after the danger sentence (line 122): "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today."
- Minor: the exercise can turn on delivery times or a limit, but it does not repeat the test call. Step 2 leaves out the app that home uses, which covers most of the risk. You could add to step 2: "If you choose delivery times, ask someone at home to call you once while they are on."

## y2-m2-l1

- (line 70) "If you want a picture of your evening first, [the sleep and screens check](/tools/sleep-risk-calculator) shows the gap between your last screen and your bedtime." The live tool counts "Night mode is off." as a factor that raises its "Sleep impact score". It also tips "Turn on night mode so it starts by itself every evening." (`src/lib/sleep-risk.ts` lines 154 and 173; `messages/en.json` `toolSleepRisk.result.factors.noFilter` and `tips.nightMode`). That is "never claim" 6. The tool also says "If it goes on, talk to a doctor.", which is a waiting condition that this course's help rule forbids. **Do:** cut the sentence and the link until the tool drops night mode and that condition.
- (line 111) "If you sleep badly on most nights, or the night is when you feel low, worried or afraid". "On most nights" is a frequency condition before asking a doctor. **Do:** "If you sleep badly, or the night is when you feel low, worried or afraid, the rule from [the first lesson](...) holds: ..."
- (line 113) "A friend's safety is too much for one person to carry. Tell an adult you trust today, even if your friend asked you to keep it secret." This is the writer's own version of the fixed friend sentence. **Do:** keep the first sentence of the paragraph, then use the fixed one: "You may keep your phone close because a friend might need you in the night. If a friend talks about hurting themselves or not wanting to be alive, tell an adult you trust today, even if they asked you to keep it secret."
- (line 115) The lesson touches lost sleep and feeling "low, worried or afraid" at night, and the fixed sentence for the reader is missing. **Do:** add after the danger sentence: "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today."

## y2-m2-l2

- (line 110) "If worry about exams costs you sleep or your mood, or you feel that you cannot go on". "You feel that you cannot go on" is the writer's own, vaguer form of the fixed sentence about not wanting to be alive, and the fixed sentence itself is missing. **Do:** cut ", or you feel that you cannot go on". After the danger sentence (line 112), add: "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today."
- (lines 68 to 71, and the figure at line 46) The block silences the phone ("Sound and vibration off"), but nothing in the exercise checks that a call from home still rings. A reader who uses the ring switch or a plain silent mode silences calls as well. **Do:** add a step before step 2 of `## Try it`: "Before the block, ask someone at home to call you once with the phone silenced, and check that it rings."

## y2-m2-l3

- (line 105) "Do not finish the five nights first if you sleep badly on most of them". This is a frequency condition before asking for help. **Do:** "Do not finish the five nights first if you sleep badly, or if the night is when you feel low, worried or afraid."
- (line 90) "If you sleep badly on most nights, tell an adult you trust and ask a doctor, with a plan or without one." This is the same condition, in a check answer. **Do:** "If you sleep badly, tell an adult you trust and ask a doctor, with a plan or without one."
- (line 109) The lesson touches lost sleep, feeling low and fear at night, and the fixed sentence for the reader is missing. **Do:** add after the danger sentence: "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today."

## y2-m3-l1

- (line 114) "or thoughts about your body or about food take up much of your day". "Much of your day" is a threshold of amount: a reader whose thoughts take up some of the day reads it as a reason to wait. The help rule says a cost is enough. **Do:** "or thoughts about your body or about food worry you".

## y2-m3-l2

- (line 84) "If you have already typed something from that list, look for a way to delete your past chats." Followed to the letter, this can delete a chat in which the chatbot wrote something frightening or sexual. The reader meets this before line 125 ("stop the chat and do not delete it"). **Do:** "If you have already typed something from that list, look for a way to delete those chats. Ask a parent or a carer if you cannot find it. If a chat frightened you or felt wrong, do not delete it: show it to an adult you trust first."

## y2-m3-l3

- (line 113) "or if thoughts about your body or about food take up much of your day". This is the same threshold as in y2-m3-l1. **Do:** "or if thoughts about your body or about food worry you".

## y2-m4-l1

- (line 113) "This lesson is for a home where asking is safe ... Then leave this exercise, and tell another adult you trust today". The content is right, but it is in the wrong place. A reader who is afraid of a parent reads a dialogue and an exercise that end in "Ask" (line 75) before they meet it. That reader may be in danger at the moment of reading, which is the case `standard.md` gives for help first. **Do:** move `## Get help` first, before `## Your guess`, as four short sentences followed by the fixed sentences: "This lesson is for a home where asking is safe, even when the answer is no. If you are afraid of someone at home, or someone there hurts or threatens you, skip the exercise. Tell another adult you trust today, such as an aunt or an uncle, a grandparent, a teacher or a school nurse, even if you were told to keep it secret. You are not in trouble for telling." Then the danger sentence and the teen sentence. The sentence about arguments that cost sleep or mood (line 115) can go to the last paragraph of `## Lesson`, or be cut. Open `## Try it` with: "Do this only in a home where asking is safe. If it is not, the help at the top of this lesson comes first."
- Minor: (line 62) "If one adult says no, do not ask a grandparent to get a yes." With the guess option "Then I will ask Grandfather", a frightened reader may read this as "do not go to a grandparent" when the help names one. Add: "Telling another adult that you are afraid at home is different, and the help above says how."
- Minor: (line 74) [The conversation starters](/printables/conversation-starters) are a supporter set (`persona: supporter`) for talking to someone about their screen use. Cards such as "You seem low on energy lately. How are you, really?" and "Offer help ... finding a doctor or counselor" do not fit a teenager asking a parent to change a rule. Cut the link, or quote card h1-02 ("There's something I'd like to talk about. Is this a good time?") in the step.

## y2-m4-l2

No safety problem. Gaming disorder is named and never applied ("diagnosed in health care, never by a quiz"), its twelve months are not a waiting time (line 117), and a home rule stays the parent's to decide (lines 66 and 109).

## y2-m4-l3

No safety problem. Check 1 (line 107) leaves out the app that home uses before the reader switches notifications off.
