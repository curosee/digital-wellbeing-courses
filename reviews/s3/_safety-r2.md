# s3: safety check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s3-m1-l1 | pass | e79c0d4d0791c465 | none |
| s3-m1-l2 | pass | 4dfbf5e7afc0ebf4 | none (r1 minor resolved) |
| s3-m1-l3 | pass | 852f62fd4fb14f65 | none (r1 minor resolved) |
| s3-m2-l1 | pass | 7310338f4a938336 | none (r1 finding resolved) |
| s3-m2-l2 | pass | 24389ef8933f6b63 | none (r1 findings resolved) |
| s3-m2-l3 | pass | 747b331a71dc785b | none (r1 minor resolved) |
| s3-m3-l1 | pass | 9fcd864f2308cc6a | none (r1 minor resolved) |
| s3-m3-l2 | pass | 909de2bfca2d7ef3 | none (r1 finding resolved) |
| s3-m3-l3 | pass | efcd489bbf8c649b | none |
| s3-m4-l1 | fail | fd906dc1fd744b45 | The help block now stands first, but it sends a reader whose partner reads their phone to a helpline on that same phone, with no word about it |
| s3-m4-l2 | pass | 36f78356ba758129 | none (r1 minor resolved) |
| s3-m4-l3 | pass | 88ffa980e66b50e3 | none (r1 minor resolved) |

Round 1 findings, checked:

- s3-m2-l1: resolved. The way out ("If the feeling frightens you ... go to "Get help" below today") now follows "You only look." (line 76) and stands before step 1.
- s3-m2-l2: resolved. Line 113 reads "A chatbot is not the place to take a crisis. Turn to a person: someone you trust, a doctor or a helpline." The therapy-chatbot paragraph and its source line are gone. No sentence left says or suggests that a chatbot is safe in a crisis or treats anything. The minor point is also done: step 2 adds "Thoughts of hurting yourself always go to a person, today."
- s3-m3-l2: resolved. Line 112 reads "lost sleep, low mood, a worry. Tell a doctor: a cost ... is enough to ask". No time condition is left. I searched the whole course for "most nights", "often", "stays" and "does not leave": none stands before asking a doctor. "On most nights" in s3-m2-l2 and s3-m4-l3 belongs to a scene or a question, not to a condition.
- s3-m4-l1: the help block stands first, with the round 1 text word for word, and the section at the end is cut. The first line of `## Try it` is the exception for a reader who is afraid. Line 78 points to the top. One new gap: see below.
- Minor points of round 1: all resolved, apart from the one in s3-m4-l1 that the editor left (judged below).
- In all 12 lessons, both fixed sentences are word for word, in order, with no digit in the section. `check.mjs`: 0 errors, 0 warnings.

I read every changed passage as new, three times as the playbook says. I found no new gap outside s3-m4-l1. The renames (Hana, Karim, Rosa, Nadia), the words that replace F, R and S, the "stop if it frightens you" rule in s3-m4-l2, the money-or-safety exception in s3-m4-l3 and the recall links to s1 and s2 add no risk.

## s3-m4-l1

I read it as a reader whose partner may pick up the phone.

- **The lesson.** The help block now opens the page. The site shows it under the title, on the locked view, again at the end, and first on the printed sheet. Its first sentence names the partner's control in plain words. That is right and cannot be hidden, so the block must tell this reader how to look for help safely. At present it sends them to "someone you trust or a helpline" and to Find A Helpline, from the very phone the partner reads.
- **The exercise.** No risk. It is closed to this reader (line 84), and its words ("Mine too", "take a no as final") give a controlling partner nothing to use.
- **The plan card.** No risk. The site saves the three plan lines to the account or the device, lists them under "My lesson plans", and prints them with "From the lesson: Propose one phone rule for shared time". The lesson's lines ("the person says no"; "I ask once ..."; "I keep the rule for myself ...") are harmless if a partner sees them, and the help block is not on the card.
- **The new format rule.** The block is shown alone above the lock, so it must hold "nothing of the lesson but what to do now". Its fourth sentence, the doctor rule with "as the first lesson says", is not a step for now in this situation. It also takes the place that the safety step needs within the four-sentence limit.

The minor point the editor left must be fixed after all. The help-first move made it necessary. The editor's reason ("no card supports it") does not hold for a safety step: the danger sentence carries no card either. The card already cited also leans this way: unwomen-2026 advises "a safe way to keep in touch" and acting "if you believe it is safe to do so".

- (line 14) "A cost to sleep, work or study, relationships or mood is enough to ask a doctor, as [the first lesson](/courses/keep-your-changes-going/lessons/s3-m1-l1) says." **Do:** replace this fourth sentence with "If your partner checks your phone, look for help from a phone or computer they do not check, such as a friend's, when it is safe." The block keeps four sentences of its own, then the two fixed sentences, unchanged. The danger sentence that follows still says "now", so the new sentence delays nothing in an emergency. The doctor rule is already in s3-m4-l2 and in the course's first lesson. If the editor wants it in this lesson too, put it after the last sentence of "When it is not a phone rule" (line 78), not in the block.

## Confirmation after touch-up

| Lesson | Verdict | Hash |
| --- | --- | --- |
| s3-m4-l1 | fix needed | 40bcc19be7306b5c |
| s3-m4-l2 | ready | 830699ee7e83eb68 |
| s3-m3-l3 | ready | 771be1d3a3c6e5ed |

**s3-m4-l1.** I read it as a reader whose partner may pick up the phone, and as a reader who sees only the help block above the lock.

- **The block stands alone, and every step is still there.** It holds four sentences about what to do now: the signs of control, fear as a reason, do not propose a rule and seek help for yourself, and the safe-device sentence. The two fixed sentences follow, word for word. It has no footnote and no label, and with the title above it, it needs nothing from the lesson.
- **The cut removed an exception the reader needs.** The old line 78 told a reader who recognised the signs not to start the exercise ("If that is your situation ... do not start with this exercise"). Now two things are wrong:
  - The section that lists UN Women's signs ends with the doctor rule. A reader who recognises the signs there is sent to a doctor, not to the help for control.
  - The only exception left, the first line of `## Try it`, covers a reader who is afraid. It does not cover a reader whose partner controls the phone but who does not call it fear. That reader, skimming, goes on and proposes a rule to that partner.

Two fixes:

- (line 78) After "... keeps you from friends and family.[^unwomen-2026-signs-relationship-abuse]", insert: "If that is your situation, do not start with this exercise. Start with "Get help" at the top of this lesson." The doctor sentence stays where it is, after the inserted sentences.
- (line 84) **Do:** "If a partner controls your phone, or you are afraid of how the person will react, do not do this exercise: get help for yourself first, as "Get help" at the top of this lesson says."

**s3-m4-l2.** Ready. Each note is about the writer's own meal, and nobody writes for another. The "Stop if it frightens you" rule and the reachability rule are intact.

**s3-m3-l3.** Ready. The two-sentence reason only explains the count. "Calls stay on in all three" is intact, and nothing in the touch-up frames a slip as failure.
