# y3: safety check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y3-m1-l1 | fail | 401ac07c6defbe7a | Help is not first (notice hidden in the guess), and `## Get help` lacks the fixed sentence for a teenager about themselves |
| y3-m1-l2 | fail | 2dccedf9794719a7 | Help is not first, fixed teen sentence missing, and the model friend asks "Do you want to send it?" |
| y3-m1-l3 | fail | ccae507e17247672 | Help is not first (notice placed inside `## Lesson`), and no sentence for the reader at all |
| y3-m2-l1 | fail | 696f0945584fa9ea | Writer's own self-harm sentence in place of the fixed one |
| y3-m2-l2 | fail | f464d0ec7816de7d | Must be help first; both fixed teen sentences missing; the figure teaches "screenshot" before the exception for sexual pictures |
| y3-m2-l3 | fail | 1a063c735f09f403 | Writer's own self-harm sentence in place of the fixed one |
| y3-m3-l1 | pass | 8edc165b4a6e2393 | Minor: links a supporter card set whose "Offer help" card makes the reader the helper |
| y3-m3-l2 | fail | 8c25b7f2b7528a18 | `## Get help` is written to be read first but still stands at the end |
| y3-m3-l3 | pass | 0462e07de97b8c91 | None |
| y3-m4-l1 | pass | a9919eb8c93adf16 | None |
| y3-m4-l2 | pass | 5078a9be7c132363 | None |
| y3-m4-l3 | pass | 6dc6d9c1d611add2 | None |

Help first is needed in five lessons: all of module 1 (`y3-m1-l1`, `y3-m1-l2`, `y3-m1-l3`), `y3-m2-l2` and `y3-m3-l2`. Module 1 is the free entry that a reader in trouble reaches without an account, from any of its three lessons. In `y3-m2-l2` the class chat may be turning on the reader as they read. In `y3-m3-l2` a friend has just written "tell no one". No other lesson needs it: `y3-m2-l1`, `y3-m2-l3`, `y3-m3-l1`, `y3-m3-l3` and module 4 send the reader in danger on to one of these five lessons. The `_handover.md` (stage 2, items 1 and 3) already flags the missing fixed sentences and help first in module 1. Both are still findings and must be fixed.

## y3-m1-l1

First screen now: the title, then a bold notice inside `## Your guess` and the fixed sentence buried at the end of the guess explanation. A reader who stops after 30 seconds has the right steps, but in the wrong section, and without the sentence for a teenager about themselves.

- (line 121 to 127) `## Get help` stands after `## Takeaway`. This lesson must put help first. **Do:** move `## Get help` to the very top of the body, before `## Your guess`, and replace its content with exactly this:

  ```markdown
  ## Get help

  If someone threatens to share a picture of you, it is not your fault, and you are not in trouble for telling. Stop answering, and do not pay or send anything more. Delete nothing, and do not screenshot, forward or show the picture. Tell an adult you trust today, even if you were told to keep it secret: at home, at school, or through the helpline finder below.

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today.
  ```

- (line 125) "If the threat makes you think about hurting yourself or about dying, do not stay alone with it. Wake an adult now, or use the helpline finder below." This is the writer's own version of a fixed sentence. **Do:** cut it. The fixed sentence in the block above replaces it.
- (line 14) "**If this is happening to you now:** it is not your fault, and you are not in trouble with us. ..." A notice inside the guess, which becomes a duplicate once help is first. **Do:** cut the paragraph.
- (line 22) "If someone is in immediate danger, call your local emergency number now. Look for a free helpline ..." The fixed sentence sits inside the guess explanation. **Do:** cut these three sentences from the blockquote. Keep "If you have already paid, you are still not to blame: pay nothing more."
- (line 54) "Official pages in Canada and France also say to screenshot the messages. We add a limit of our own: only parts that show words and no picture." This asks a frightened 14-year-old, alone at 23.00, to judge which part of a blackmail chat holds no picture. The threat usually comes with the picture, or a preview of it, and a screenshot then makes a copy of a sexual image of a child. Check question 2 already teaches the safe way. **Do:** replace both sentences with: "Do not take screenshots on your own: a screenshot can catch the picture. If you fear the messages will disappear, your adult can help you keep the words."
- (line 62) "The steps are the same when the picture is faked, or when the person only claims to have one." `_handover.md` (stage 2, item 2) says `france-2026-sextorsion` must not be cited and suggests cutting "faked". The safety checklist requires the fake or AI-made case. **Do:** keep "faked" and cite a card that covers it. If no card covers it, keep the sentence as our view: "We think the steps are the same when the picture is faked or made with AI."
- (line 110 to 115) Check question 3: "Tonight this adult is asleep, and you fear the reaction." The right answer still says "Wake that adult" first. A reader who fears that adult needs the second name first. **Do:** the right option becomes "Go to the second name on your paper, or wake the first adult if you feel safe with them." The explanation becomes: "'Today' includes the night. If you fear how the first adult will react, the second name is there for that."

Minor:
- (line 66) The Take It Down paragraph comes before any word on when to use it. Add: "Do this after the five steps, with your adult if you can."
- "You are not in trouble with us" (lines 14, 123): it is unclear who "us" is, and a translation may drop "with us" and so make a promise about the law. Prefer "you are not in trouble for telling", as in the block above.

## y3-m1-l2

First screen now: the same notice inside the guess. It is about threats, and a reader who is being asked (not threatened) finds nothing about saying no or leaving before the guess.

- (line 109 to 115) `## Get help` stands at the end. **Do:** move it to the very top, before `## Your guess`, with exactly this:

  ```markdown
  ## Get help

  You can say no, give no reason, and leave the chat. If someone keeps asking, threatens you or already has a picture, it is not your fault, and you are not in trouble for telling. Stop answering, pay nothing, delete nothing, and do not screenshot or forward any sexual picture. Tell an adult you trust today, even if you were asked to keep it secret, and use [the five steps of the first lesson](/courses/hard-moments-other-people-long-run/lessons/y3-m1-l1).

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today.
  ```

- (line 113) "If this makes you think about hurting yourself or about dying, do not stay alone with it. Go to an adult now, or use the helpline finder below." This is the writer's own version. **Do:** cut it. The block above carries the fixed sentence.
- (line 14) the notice inside the guess. **Do:** cut it.
- (line 22) the fixed danger sentence inside the guess explanation. **Do:** cut those three sentences from the blockquote.
- (line 39) "> **Nour:** Sorry. That was too fast. You like him. Do you want to send it?" The model friend presents sending a sexual picture of a 16-year-old as an open choice. Brief point 3 forbids this. **Do:** "> **Nour:** Sorry. That was too fast. You like him. What do you want to write back?" Maya's next line can stay as it is.
- (line 28) "The decision about her body is hers, and it can be no." "It can be no" suggests that yes is the other choice on offer. **Do:** "She can say no, and she owes nobody a reason."
- (line 64) "Tell an adult you trust today, before you delete anything." A reader may take this as a reason to show the picture to the adult. The lesson does not say what to keep instead. **Do:** "Tell an adult you trust today, in words: who sent it, from which account and when. Do not show it to them either. Ask them before you delete anything."

Minor:
- (line 56) "threaten ... to tell others": this is blackmail. Add "and follow [the first lesson](...)".

## y3-m1-l3

First screen now: an experiment with no guess, so the notice opens `## Lesson` with the fixed sentence inside it. That is help in the wrong section, and there is no sentence for the reader.

- (line 94 to 98) `## Get help` stands at the end, and it has no fixed sentence for a teenager about themselves. **Do:** move it to the very top, before `## Lesson`, with exactly this:

  ```markdown
  ## Get help

  If someone threatens or pressures you about a picture, it is not your fault, and you are not in trouble for telling. Do not answer, pay nothing and delete nothing. Do not screenshot, forward or show a sexual picture, even one you did not ask for. Tell an adult you trust today, even if you were told to keep it secret, and use [the five steps of the first lesson](/courses/hard-moments-other-people-long-run/lessons/y3-m1-l1).

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today.
  ```

- (line 14) "**If someone is threatening or pressuring you about a picture now:** ..." The notice and the fixed sentence stand inside `## Lesson`. **Do:** cut the paragraph. The lesson then starts at "A week has passed".
- (line 36) "If you share your location with a parent or carer, leave that as it is, and talk with them if you want to change it." Day three says nothing about a partner or anyone else who uses location to check on the reader. The module has just shown a 17-year-old who pressures a 16-year-old. **Do:** add after it: "If a boyfriend, a girlfriend or anyone else asks you to keep your location on for them, or uses it to check on you, tell an adult you trust."

Minor:
- (line 56) "ask someone at home to send you a test message": add "or a friend", for a reader who has nobody at home to ask.

## y3-m2-l1

First screen: the guess and a scene. This is fine for this subject, and help first is not needed.

- (line 125) "If you think about hurting yourself or about dying, do not stay alone with it. Go to an adult now, or use the helpline finder below." This is the writer's own version. **Do:** replace it with "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today."

Minor:
- (line 92) "Then I tell someone at home tonight what happened": make it "someone at home, or another adult I trust, tonight", for a reader whose home is not the place.

## y3-m2-l2

First screen now: the guess teaches "no reply", and nothing else. A reader whose class chat is turning on them at 7.20 needs proof, report, block and an adult before anything else.

- (line 118 to 124) `## Get help` stands at the end. **Do:** move it to the very top, before `## Your guess`, with exactly this:

  ```markdown
  ## Get help

  You owe the chat no reply, and none of this is your fault. Screenshot the words, the chat name and the date, but never a sexual picture. Report the chat, then block, mute or leave it. Tell an adult you trust today, even if someone told you to say nothing: at home, at school, or through the helpline finder below.

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today.

  If a friend talks about hurting themselves or not wanting to be alive, tell an adult you trust today, even if they asked you to keep it secret.
  ```

  The sentence "If the bullying costs you sleep, school work, friends or your mood, that is enough to ask a doctor as well." moves to the end of "**When it does not stop.**" (line 56).
- (line 122) "If you think about hurting yourself or about dying, do not stay alone with it. ... If a friend says this to you, stay with them and get an adult today." These are the writer's own versions. "Stay with them" also gives a teenager a friend's safety to carry, which brief point 6 forbids. **Do:** cut both. The block above carries the fixed sentences for this reader and for a friend.
- (line 43) figure note "Screenshot the words, the chat name and the date." The reader meets this before the exception at line 52. **Do:** "Screenshot the words, the chat name and the date. Never a sexual picture."

Minor:
- A reader may already have a sexual picture of a classmate on the phone when the app saves it by itself. Add to "One exception for proof": "If your phone saved it by itself, do not open or share it, and tell your adult."

## y3-m2-l3

First screen: the guess. This is fine for this subject.

- (line 105) "If you think about hurting yourself or about dying, do not stay alone with it. Go to an adult now, or use the helpline finder below." This is the writer's own version. **Do:** replace it with "If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today."

Minor:
- (line 66) "show the Connection first cards to a parent or carer": add "or another adult at home", for a reader whose parent is the problem.

## y3-m3-l1

First screen: the guess. The lesson hands danger on to `y3-m3-l2` (line 83, `## Get help`). Both fixed sentences are present.

Minor:
- (line 81) The linked `conversation-starters` set is written for adults about adults. Its "Offer help" card ("Offer one step, like finding a doctor or counselor") makes the teenager the helper, where `y3-m3-l2` says to tell an adult. Link a teen-fit set, or add: "If the answer is big, the next lesson comes first."

## y3-m3-l2

First screen now: the guess about the promise. The summary is good, but what to do when a friend is in danger now is at the bottom.

- (line 124 to 132) `## Get help` is already written as four short sentences of what to do now, then the fixed sentences, but it stands after `## Takeaway`. **Do:** move the section, as it is, to the very top of the body, before `## Your guess`. Put the danger sentence before the two teen sentences, as `y1-m4-l1` does:

  ```markdown
  ## Get help

  If your friend is in danger right now, call your local emergency number or get the nearest adult at once. If you are with your friend and it is safe for you, stay with them until help comes. Otherwise, tell an adult you trust today, even if you promised to keep it secret: a parent, a relative, a teacher, a school counsellor. Keeping your friend safe is the adults' job, and you have done your part when an adult knows.

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If a friend talks about hurting themselves or not wanting to be alive, tell an adult you trust today, even if they asked you to keep it secret.

  If you think about hurting yourself or about not wanting to be alive, tell an adult you trust today.
  ```

- (line 78) "If the danger is now, do not look for words. "Get help" on this page says what to do." Once help is first: **Do:** "If the danger is now, do not look for words. "Get help" at the top of this page says what to do."

Minor:
- (line 95) "I call my local emergency number, also for a friend I know only online." Add "and I get the nearest adult at once", because a teenager often cannot tell the service where an online friend is.

## y3-m3-l3

First screen: the guess. The exercise ends at any unsafe secret (lines 52, 108 to 113). Both fixed sentences are present. No finding.

## y3-m4-l1

First screen: the guess. "You do not have to try a certain number of times first" keeps the help rule. Both fixed sentences are present. No finding.

## y3-m4-l2

First screen: the guess. The group rule asks nobody to show a screen, a message or a location. Phones stay on for calls from parents, and nobody is named. Both fixed sentences are present. No finding.

## y3-m4-l3

First screen: the guess. The check questions repeat the safe moves (do not pay, copy no picture, no proxy attack, a second adult). The lesson gives a way forward for a reader who counts no adult (lines 78, 98). Both fixed sentences are present. No finding.
