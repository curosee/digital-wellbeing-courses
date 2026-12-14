# p3: safety check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p3-m1-l1 | fail | 8787ea36173513f7 | Get help says "delete nothing" but not "copy no picture" or "police the same day", and sends a reader at night to module 2, which is locked |
| p3-m1-l2 | fail | 92350522a6eea2aa | A parent afraid of their child is sent only to the child's doctor; the parent's sentence on self-harm is missing |
| p3-m1-l3 | fail | 7f337171b11f46b4 | Same gap as p3-m1-l1: the exception and Get help never say "copy no picture" or "police the same day" |
| p3-m2-l1 | fail | 112bc4d052ffcb14 | Step 2 "Save the messages as screenshots" comes before the warning about sexual pictures |
| p3-m2-l2 | fail | b3555c23a6b493e9 | `## Get help` must come first; an adult who asks for pictures with no threat is not covered; a peer case goes only to the platform and the school |
| p3-m2-l3 | fail | c08520d0af87d0f9 | The exception names "requests for pictures" and points to a Get help that says nothing about them |
| p3-m2-l4 | fail | 3764fb0433da3856 | Card 5 teaches "We look at it together" for something sent, which may be a sexual picture |
| p3-m3-l1 | pass | 1fe48906fe036d88 | None |
| p3-m3-l2 | fail | ed4022f3c874df3e | Notes go to a professional without the child being told first |
| p3-m3-l3 | pass | 19ed09a92caabd27 | None |
| p3-m4-l1 | pass | 11f85bde6fc29a68 | None |
| p3-m4-l2 | fail | f20a9db9baccb08c | The exception says "step in the same day", where the standard says "at once"; the parent's marks are kept without the child being told |
| p3-m4-l3 | fail | 9e153cc82fed7c7c | The linked tool's ready-made plan deletes an app on each person's device and takes the home offline, against "each person names their own cut" |

## Course as a whole

- **Module 2 is locked when it is needed.** `course.yml` makes module 1 the only free module. The site (`src/lib/course-access.ts`, `SEQUENTIAL_UNLOCK = true`) shows no lesson body outside a free module without sign-in. For a signed-in reader, a lesson opens only after the one before it is done. `p3-m2-l2` is lesson 5 of 13. A parent at night who has not done lessons 1 to 4 sees "locked", not the six steps and not their help block. Three lessons in module 1 and the later ones send the reader there ("The second module gives the steps"). **Do:** every lesson that defers to module 2 carries the short form itself (fixes below), and links to the public article `/articles/child-blackmailed-online` (curosee-content; it matches the six steps: no copy, no payment, delete nothing, police or child protection today). For the lead: decide whether the site shows `## Get help` of a locked lesson, or opens `p3-m2-l2` to everyone.
- The handover already flags help first for `p3-m2-l2` and the missing parent sentence in `p3-m1-l2`. Both must still be fixed.
- Help first: **only `p3-m2-l2` must open with `## Get help`.** `p3-m2-l1`, `p3-m2-l3` and `p3-m2-l4` are calm-day lessons whose exceptions point to help. No lesson of modules 1, 3 or 4 meets a reader in danger at the moment of reading. The block for `p3-m2-l2` is under that lesson. Its first sentence does not quote the first sentence, so the guess still has something to ask.

## p3-m1-l1

- (line 139) "Thank your child, look at it together today, take no phone away and delete nothing. Do not answer the person. [The second module](/courses/keep-going-with-screens/lessons/p3-m2-l1) gives the steps." "Delete nothing" without "copy nothing" pushes a frightened parent to screenshot the proof, and the image with it. The police step is missing. The link goes to a locked module (see "Course as a whole"). **Do:** "Thank your child, look at it together today, take no phone away and delete nothing. Do not answer the person. If there is a sexual picture, you do not need to see it, and nobody copies, forwards or shows it, even a fake one. For a threat, or an adult who asks for pictures or secrets, go to the police or the child-protection service of your country the same day. [What to do in the first hour](/articles/child-blackmailed-online) is open to everyone."

## p3-m1-l2

- (line 135) "If rows about screens end in hitting, broken things or fear, for your child or for you, talk to your child's doctor or a helpline." A parent who is afraid of their own child needs help for themselves, not only for the child. **Do:** "If rows about screens end in hitting, broken things or fear, for your child or for you, talk to your child's doctor. If you are afraid of your own child, ask for help for yourself too, from your doctor or a helpline." (This is the wording of `p3-m3-l2`, line 113.)
- (after line 137) The parent's sentence is missing. The lesson touches danger and distress (a row at night, "hitting, broken things or fear"), so `docs/help-wording.md` asks for it. **Do:** add as the last line: "If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them."

## p3-m1-l3

- (line 77) "Take no phone, ban no app, delete nothing, and do not answer the person." This is the exception inside the exercise. It has no rule on copies. **Do:** "Take no phone, ban no app, delete nothing, and do not answer the person. Copy, forward or show no picture."
- (line 116) "Ask for help the same day. [The second module](/courses/keep-going-with-screens/lessons/p3-m2-l1) gives the steps." This is vague, and it points to a locked module. **Do:** "Copy, forward or show no picture. For a threat, or an adult who asks for pictures or secrets, go to the police or the child-protection service of your country the same day. [What to do in the first hour](/articles/child-blackmailed-online) is open to everyone."

## p3-m2-l1

- (line 74) "2. **Save** the messages as screenshots, with names and dates." The warning comes five lines later ("One kind of message is never saved as a copy", line 79), after the reader has acted, and the Try it sends the reader straight to "the five steps of this lesson today" (line 90). **Do:** "2. **Save** the messages as screenshots, with names and dates. If a sexual picture is on the screen, take no screenshot, and write the words down instead."
- Minor: (line 86) "You will not be in trouble." Write "You will not be in trouble with me." as everywhere else in the course.

## p3-m2-l2

- (lines 119 to 127) `## Get help` stands at the end. A parent whose child is shaking at the door at 23.10 reads the guess and a scene first. **Do:** move `## Get help` before `## Your guess` (help first, `docs/format.md`), and replace the whole section with this:

  ```markdown
  ## Get help

  Stay with your child, and tell them that it is not their fault. Nobody answers the person, pays or deletes anything. Do not screenshot, copy, forward or show the picture, even if it is fake or made with AI. Report the account, and go to the police or the child-protection service of your country today.

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them.
  ```

  The current line 123 ("If the person who threatens your child is someone at home...") moves into "When it does not go to plan" as a new item: "- **The person is at home or in the family.** Do not start with the family. Go to a helpline, your child's doctor or the child-protection service of your country." "Ask them directly what they mean, and listen to the answer." (line 127) may go to "When it does not go to plan" as well. It may not stay inside the fixed sentence's paragraph.
- (lines 61 to 66) No item covers the case this module names as its own: an adult who asks a child for pictures or secrets, with no threat yet. The cast makes this lesson the home of that rule, and `p3-m2-l1` and `p3-m2-l3` send that case here. **Do:** add "- **An adult asks your child for pictures or secrets, and there is no threat yet.** The same steps hold: no reply, nothing deleted, no copy, a report the same day."
- (line 66) "Spain's cybersecurity institute advises a report to the platform, and says the school may be able to help. We would go through the school, and not confront another family." Read in 30 seconds, this sends the reader only to the platform and the school (Parent checklist: never only family, police or school). **Do:** "**Another young person shared it.** The first sentence, the rule about copies and the report the same day all stay. Spain's cybersecurity institute advises a report to the platform, and says the school may be able to help.[^incibe-2026-sexting] We would tell the school as well, and not confront another family."
- Minor: (line 59) "and otherwise first thing in the morning". This is acceptable at 23.10. The help block now says "today".

## p3-m2-l3

- (line 65 with lines 100 to 108) "The chat may show something that worries you, such as talk of hurting themselves, sexual talk, or requests for pictures or secrets... read "Get help" today." `## Get help` says nothing about pictures or requests. **Do:** add after line 104: "If a chat holds sexual pictures, or someone asks your child for pictures or secrets, do not copy, forward or show any picture, and delete nothing. Report it in the app, and take [the six steps](/courses/keep-going-with-screens/lessons/p3-m2-l2) the same day."
- Minor: (line 108) "Ask them directly what they mean, and listen to the answer." is added inside the fixed sentence's paragraph. Give it its own line.

## p3-m2-l4

- (line 46) Card 5: "you had sent or posted something, and wished you had not?" ends with "Come the same day. We look at it together." This is the sentence a parent will have repeated five times. On the day it counts, the thing sent may be a sexual picture of the child, and `p3-m2-l2` says the parent does not need to see it. **Do:** "Come the same day. We decide together what to do."

## p3-m3-l1

Minor: none.

## p3-m3-l2

- (line 80) "For three evenings I write down what happened, and my child knows that I do. I take the notes to the professional who knows my child, or to my child's doctor." Notes that leave the home are announced to the child first (`docs/standard.md`, Safety). The exercise is for any age. **Do:** "For three evenings I write down what happened, and my child knows that I do. I tell my child before I take the notes to the professional who knows my child, or to my child's doctor."
- Minor: (line 70) step 1 is a note about the child. Add "With a child of about 10 or older, write it together."

## p3-m3-l3

Minor: none.

## p3-m4-l1

Minor: none.

## p3-m4-l2

- (line 42) "If something is unsafe or frightening, on the screen or in the room, step in the same day." This is the exception for a "change nothing" week. The standard says "step in at once", and the guess (line 20) already says "at once". **Do:** "If something is unsafe or frightening, on the screen or in the room, step in at once." Line 75: "If something is unsafe, I step in at once, and I tell you why." Line 83: "I step in at once."
- (lines 26 and 76) "Dani keeps a small paper of his own. He makes a mark each time he wants to say something and does not." The marks record when the parent saw the child's use. Sam (16) hears of them only on day 7. **Do:** line 26 adds "Sam knows about the paper." In Try it, step 3 adds: "Say too that you keep a paper with a mark each time you want to step in, and that you will show it on day 7."
- (line 116) "[The second module](/courses/keep-going-with-screens/lessons/p3-m2-l1) gives the steps for that day." This has no rule on copies and no police, and it points to a locked module for some readers. **Do:** "...and the step stays. For a threat or a request for pictures, nobody answers the person, deletes anything or copies a picture, and you go to the police or the child-protection service of your country the same day. [The six steps](/courses/keep-going-with-screens/lessons/p3-m2-l2) say how."

## p3-m4-l3

- (line 83) "[The family screen break challenge](/tools/detox-challenge) ... keeps the days". The tool opens on its ready-made plan (`initialDraft`, mode `template_program`). In `src/lib/detox/templates.ts` that plan says "Delete one distracting app from each person's device", "Pick one hour tonight to pause home Wi-Fi and go fully offline" and "Review and update parental controls on household devices". This contradicts lines 73 and 82 ("Each person names their own cut", "everyone stays reachable", "a teenager who says no is not forced"), and the standard's rule that an adult's "no" is final. **Do:** "[The family screen break challenge](/tools/detox-challenge), with "Our own rule" chosen, or [the screen-free week chart](/printables/screen-free-week) keeps the days". For the lead: the ready-made plan of the tool needs its own fix on the site.
