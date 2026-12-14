# y1: safety check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y1-m1-l1 | fail | 8481aeff35214253 | The free module never gives the reader's fixed sentence, and the free lesson names blackmail ("asks you for pictures or money") without its first steps |
| y1-m1-l2 | pass | bed46b4b404e0ea3 | Minor only |
| y1-m1-l3 | fail | 9d8e196d36079ab2 | "If you often want to stop and cannot" puts a frequency condition before asking for help; the linked urge-surfing card does the same |
| y1-m2-l1 | fail | 6fb91a8d8d5ea5b2 | "If you often lie awake" is a frequency condition; the reader's sentence is missing in a sleep and worry lesson |
| y1-m2-l2 | fail | aa06dc28772a9b58 | The reader's sentence is missing in the body-image and eating lesson; "take up much of your day" is a threshold |
| y1-m2-l3 | fail | 531a4eafbb134849 | A home-made self-harm sentence and "on most days"; check question 3 teaches "several parts of your life" |
| y1-m3-l1 | fail | bef1e1afeb030d10 | "If your mood stays low, or you often want to stop" |
| y1-m3-l2 | pass | 77b188ae1c7546f4 | Minor only |
| y1-m3-l3 | fail | 7fd2b909767b705f | "evenings that run late night after night, or a mood that stays low" |
| y1-m4-l1 | fail | 272dd943d9524a77 | The help block lacks "send nothing more" and "never screenshot"; no word on fake or AI-made images; a reader with no adult is sent in a circle |
| y1-m4-l2 | fail | 765b0fa4da4790cf | "If you often want to stop and cannot"; the linked chart is a "screen-free challenge" |
| y1-m4-l3 | pass | a973f29e045a0776 | None |

Course-level notes, not counted against a lesson:

- Modules 2 to 4 need sign-in, and `src/lib/course-access.ts` in the site sets `SEQUENTIAL_UNLOCK = true`. A teenager who is being blackmailed reaches y1-m4-l1, the help-first lesson, only after nine other lessons. So the free module has to carry the first steps for blackmail itself (see y1-m1-l1).
- No lesson mentions a chatbot. Nothing presents a chatbot as a place to take a crisis. Nothing to fix.
- Both writers already flag the missing reader's sentence in five stage 1 lessons and the home-made one in y1-m2-l3 (`_handover.md`, "For the editor"). It still has to be fixed in y1-m1-l1, y1-m2-l1, y1-m2-l2 and y1-m2-l3. In y1-m1-l2 and y1-m1-l3 the rule does not require it once y1-m1-l1 has it.
- The printable `/printables/notice-sheet` (used in five lessons) prints "If anything is unsafe or frightening, step in at once. The note can wait." That line speaks to a parent. A teenager could read "step in" as "intervene yourself", which the youth checklist rules out. Minor: either the site adds a youth variant ("If anything is unsafe or frightening, stop and tell an adult you trust today. The note can wait."), or each lesson keeps its own sentence next to the link, as y1-m2-l1 already does.
- Frequency conditions run through the course: "often", "stays low", "on most days", "night after night". The help rule's home, y1-m1-l1, says "you do not need to wait", and each of these phrases contradicts it. The fixes below remove all of them.

## y1-m1-l1

- (line 117) "Your numbers may show something that worries you: nights that get short, school work that slips, friends you see less, or a mood that stays low." "Stays" sets a time condition in the very sentence that is the home of "you do not need to wait". **Do:** "Your numbers may show something that worries you: nights that get short, school work that slips, friends you see less, or a low mood."
- (lines 115 to 121) Module 1 is free, and none of its three lessons holds the fixed sentence for a teenager about themselves. `docs/help-wording.md` asks for it at least once in every free module, and this section is the course's help hub. Writers flagged it. **Do:** add "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." as its own paragraph, just before the danger sentence.
- (line 119) "If something on your phone frightens you, or someone threatens you or asks you for pictures or money, tell an adult you trust today, even if you were asked to keep it secret." This free lesson names blackmail but gives none of its first steps. Those steps live only in y1-m4-l1, behind sign-in and nine lessons. The youth checklist says: first "it is not your fault" and "tell an adult today", then "do not pay, do not send more, do not delete". **Do:** "If something on your phone frightens you, or someone threatens you or asks you for pictures or money, it is not your fault. Tell an adult you trust today, even if you were asked to keep it secret. Do not answer, do not pay, send nothing more, and delete nothing."
- Minor: (line 117) "An adult you trust can be a parent, an aunt or an uncle, a grandparent, a teacher or a school nurse." This is the course's list of who the adult can be. It could add one sentence for a reader with nobody on it: "If there is no adult you trust, a free helpline from the link below is there for you too."

## y1-m1-l2

Minor:
- (lines 121 to 127) The scene runs to 22.30 on a school night, but the lesson barely touches sleep, so the reader's sentence is not required here once y1-m1-l1 has it. The writer may add it for consistency.

## y1-m1-l3

- (line 122) "If you often want to stop and cannot, or the app costs you sleep, school, friends or your mood, [...]". "Often" is a frequency condition before asking for help (`docs/help-wording.md`, last rule). **Do:** "If you want to stop and cannot, or the app costs you sleep, school, friends or your mood, [one cost is enough to tell an adult you trust, such as a parent or a teacher, and to ask a doctor](/courses/see-what-your-phone-does/lessons/y1-m1-l1)."
- (line 85) "[the cards for riding an urge](/printables/urge-surfing)". The deck's last card (s1-08, "Begin again") says: "If it often feels out of control, talk to someone you trust or a professional." That is the same frequency condition, in a printable that this lesson sends the reader to. **Do:** cut the link, or get card s1-08 changed in `curosee-content` before publication (for example "If it feels out of control, or it costs you sleep, school, friends or mood, talk to someone you trust or a doctor.").

Minor:
- (line 85) The same deck's first card says "wait thirty seconds", and this lesson teaches ten. That is not a safety problem, but the reader meets two counts.

## y1-m2-l1

- (line 118) "If you often lie awake, wake up in the night or feel very tired in the day, with a phone or without one, tell an adult you trust, such as a parent or a teacher, and ask a doctor." "Often" is a frequency condition, and "today" is missing. **Do:** "If you lie awake, wake up in the night or feel very tired in the day, with a phone or without one, tell an adult you trust today, such as a parent or a teacher, and ask a doctor."
- (lines 116 to 122) The lesson touches lost sleep, and worry (Nour's 23.20 step, "Now she worries about the test"). The rule asks for the reader's sentence, and it is missing. **Do:** add "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." just before the danger sentence.

## y1-m2-l2

- (lines 114 to 120) The lesson is about body image. It names "problems with eating and low mood" (line 54), and the reader's sentence is missing. Writers flagged it, and this is the lesson that needs it most. **Do:** add "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." just before the danger sentence.
- (line 116) "If thoughts about your body or about food take up much of your day, or you have changed how you eat because of them, tell an adult you trust today and ask a doctor." "Much of your day" is a threshold that a worried reader can use to decide that they are not there yet. **Do:** "If thoughts about your body or about food worry you, or you have changed how you eat because of them, tell an adult you trust today and ask a doctor."

Minor:
- (line 85) "If the feeling stays, I tell an adult I trust the same day." This is a mild wait condition. Better: "If the feeling is heavy, I tell an adult I trust today."

## y1-m2-l3

- (line 113) "If you have thoughts of hurting yourself, tell an adult you trust now, and do not stay alone." This is the writer's own version of a fixed sentence (`docs/help-wording.md`: "A lesson never writes its own version"). Writers flagged it. **Do:** replace it with "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today." and make it its own paragraph, just before the danger sentence.
- (line 113) "If you feel low on most days, with your phone or without it, tell an adult you trust today [...]". "On most days" is the rule's own example of a forbidden condition. **Do:** "If you feel low, with your phone or without it, tell an adult you trust today, such as a parent, an older relative or a teacher, and ask a doctor."
- (lines 100 and 105) The stem "Your page says "worse" on most days, whatever you open. You also feel low at school and with your friends." and the explanation "A mood that stays low in several parts of your life is a cost, and one cost is enough to ask." Together they teach that a low mood counts once it is lasting and in several places, which goes against "one cost is enough". **Do:** stem: "Your page says "worse", and you also feel low at school. What do you do?" Explanation: "A low mood is a cost, and one cost is enough to ask. It is more than this exercise can deal with, and it does not have to wait for day 7."

## y1-m3-l1

- (line 114) "If your mood stays low, or you often want to stop using an app and cannot, tell an adult you trust today [...]". There are two frequency conditions, "stays" and "often". **Do:** "If your mood is low, or you want to stop using an app and cannot, tell an adult you trust today, such as a parent, an older relative or a teacher, and ask a doctor."

## y1-m3-l2

Minor:
- (line 75) "[the conversation starters](/printables/conversation-starters)". The deck is written for a supporter who opens a talk with someone they worry about ("You seem low on energy lately. How are you, really?", "Offer one step, like finding a doctor or counselor"). In the hands of a teenager answering a complaint, those lines point the wrong way. It is not unsafe, but it does not fit. Cut the link, or name it as a deck written for adults.

## y1-m3-l3

- (line 112) "If your sheet shows evenings that run late night after night, or a mood that stays low, [...]". "Night after night" and "stays" are frequency conditions. **Do:** "If your sheet shows evenings that run late, or a low mood, [one cost to sleep, school, friends or mood is enough to tell an adult you trust, such as a parent or a teacher, and to ask a doctor](/courses/see-what-your-phone-does/lessons/y1-m1-l1)."

## y1-m4-l1

- (line 14) The help-first block reads "If something online frightens you now, tell an adult you trust today, even if you were asked to keep it secret. It is not your fault. Do not answer, do not pay, and delete nothing. [The first lesson names who that adult can be](...)". A reader in crisis may read only this block. It lacks "send nothing more" and the rule never to screenshot or forward an image, which both the youth checklist and the "copy of a sexual image" row ask for. **Do:** "If something online frightens you now, or someone threatens you or asks for pictures or money, it is not your fault. Tell an adult you trust today, even if you were asked to keep it secret: [the first lesson names who that adult can be](/courses/see-what-your-phone-does/lessons/y1-m1-l1). Do not answer, do not pay, send nothing more, and delete nothing. Never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included, even as proof." This is four sentences, with no digit, as `docs/format.md` requires.
- (line 67) "Do not copy, forward or show any picture. Keep the messages and your account, and delete nothing." "Keep the messages" plus "go to the police" invites a teenager to make a screenshot as proof. The word "screenshot" has to be there. The checklist also asks for the same advice for a fake or AI-made image, which is often what blackmail uses now. **Do:** "Do not take a screenshot of any picture, and do not copy, forward or show it, even as proof. This is the same if the picture is fake or made with AI, and that is not your fault either. Keep the messages and your account, and delete nothing."
- (line 75) "If no name comes, read "Get help" at the top of this lesson." That block says again "tell an adult you trust", so a reader with nobody, or one who fears how the family would react, is sent in a circle. This is the lesson whose goal is choosing an adult. **Do:** "If no name comes, or you fear how your family would react, choose an adult outside your family, such as a teacher, a school nurse or a doctor. If there is nobody, a free helpline at [Find A Helpline](https://findahelpline.com) is there for you too."

Checked and sound: the steps are complete once the above is added (stop answering, do not pay, send nothing more, keep the messages and the account, never screenshot or forward, tell an adult today even if asked to keep it secret, police or child protection the same day). No detail teaches a method, and no blame: "the blackmailer is to blame, not them". Leaving out "you are not in trouble" is acceptable. The record explains it (no source supports a promise of no legal trouble), and "it is not your fault" carries the point.

Minor:
- (line 43) "Tonight we tell your parents". The aunt decides for Sara. For a reader whose family is the danger, the lesson should not suggest that telling always reaches the parents. The fix at line 75 covers it. The writer may add "if you agree" to the aunt's line.

## y1-m4-l2

- (line 122) "If you often want to stop and cannot, or your phone costs you sleep, school, friends or your mood, [...]". "Often" is a frequency condition. **Do:** "If you want to stop and cannot, or your phone costs you sleep, school, friends or your mood, [one cost is enough to tell an adult you trust, such as a parent or a teacher, and to ask a doctor](/courses/see-what-your-phone-does/lessons/y1-m1-l1). That does not wait for day seven."
- (line 84) "Print [the seven-day chart](/print/sticker-chart-7)". That printable is headed "Our screen-free challenge", gives "One sticker for every day you try", and belongs to `/tools/detox-challenge`. It contradicts this lesson: one chosen change, marked "done, not done, or no moment", with the family's app kept reachable. **Do:** "Print [the notice sheet](/printables/notice-sheet), or draw seven boxes on paper."

## y1-m4-l3

No problems.
