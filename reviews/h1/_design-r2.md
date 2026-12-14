# h1: design check, round 2

Words are counted with `scripts/lib/text.mjs` as `scripts/check.mjs` counts them (reading = Guess, Lesson, Try it, Check, Takeaway at 200 a minute; figures and `## Get help` not counted). `node scripts/check.mjs --course h1`: 0 errors, 0 warnings, 5 notes. Line numbers are those of the lesson file at the hash given.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| h1-m1-l1 | pass | 51eab42572ccb943 | None that fails it. The fear sentence stands twice (lines 59 and 81) |
| h1-m1-l2 | fail | 47fb8c7d9edd8704 | The help block now opens the lesson with "ask them in plain words: "Are you thinking about ending your life?"", so the guess just below it (line 22) is answered before it is asked |
| h1-m1-l3 | pass | f74e9c76aff77c6e | None |
| h1-m2-l1 | pass | cd5019b8ab2a77ac | None that fails it. The link sentence in `## Get help` (line 116) lost the clause it belonged to |
| h1-m2-l2 | pass | b9f0c896aef5475f | None that fails it. Same orphaned link sentence (line 121) |
| h1-m2-l3 | pass | 146cb05c1029507b | None |
| h1-m3-l1 | pass | bc1218cc89032bb3 | None that fails it. M, T and O are English initials |
| h1-m3-l2 | pass | 0e0c220dacf4ab69 | None that fails it |
| h1-m3-l3 | pass | fac23bbf78c5cca7 | None that fails it. "One thing you stop" (line 42) is now one paragraph of nine sentences |
| h1-m4-l1 | pass | 64f6226ff22cb28e | None |
| h1-m4-l2 | pass | d95d2b7fd8db4e43 | None that fails it. Care and phone sentences stand twice (lines 61 and 73) |
| h1-m4-l3 | pass | 2a7352aaa80754a3 | None that fails it. 1,200 reading words: exactly at the limit |

## Round 1 findings

All resolved, except one new problem that a fix made (h1-m1-l2, below).

- h1-m4-l3, length: 1,315 to 1,200 reading words (6.0 minutes). Resolved, with no word to spare.
- h1-m4-l3, recall table: now "What to keep", with the ideas of each module (lines 30 to 35). Resolved.
- Worry line: h1-m1-l1 line 88 says "No number on the worry line means "too much"." The review repeats it word for word in line 44 and in the explanation of question 5 (line 130). The summary no longer gives a third wording. The two measure lines (h1-m1-l1 lines 85 and 86, h1-m4-l3 lines 41 and 42) are still identical. Resolved.
- h1-m3-l2, CRAFT: one sentence with three footnotes (line 57) and a link to h2-m4-l1, which holds the full account. Resolved.
- h1-m3-l2, dialogue: a new arc ("Maybe. At seven.", a no-show, the bad turn afterwards, the repair the next day at lunch). The lines sound like people ("It was a bit much.", "We will see."). "There it is." and the "starts well" opening are gone. Resolved.
- h1-m3-l3, table: three columns, shorter cells. Resolved.
- The minor points were taken, or declined with a reason I accept: h1-m2-l2 line 62 stays for the sources check, and the h1-m4-l3 figure stays without a threshold caption.

## h1-m1-l1

Minor:
- (line 59 and line 81) The same exception appears twice, 22 lines apart: "If you are afraid of what they would do on finding it, do not write it, and read the next lesson first" and "If you are afraid of what the person would do on finding this page, do not write it: read the next lesson first." The standing rule wants it at the head of `## Try it`. **Do:** cut it from line 59.
- (line 118) My round-1 wording for question 3 was not a good case: a game "during the family visit" plausibly pushed out the visit. That makes the wrong option ("Our visit") arguable. **Do:** "Sunday, 15.00, a game on the phone on the bus home." Make the first option ""Our talk on the bus", because we could have talked."

## h1-m1-l2

- (lines 12 to 26) The help block that now opens the lesson says: "If someone talks about dying, ask them in plain words: "Are you thinking about ending your life?"" Four lines later, the guess asks what Dani does when Sam writes "Nobody will miss me", and its right answer is to ask that question. The guess is answered before the reader reaches it, so it no longer tests anything. The block must stay first, so the guess changes. **Do:** ask about the point that the block does not give, which is recognising a warning sign that has no word about dying. "Tonight Sam writes: "You can have my guitar. Nobody will miss me." Is this talk of dying?" Options:
  - "No. He does not say that he wants to die."
  - "Only if he has said something like it before."
  - (right) "Yes. Giving away a valued thing and "Nobody will miss me" are both warning signs."

  Explanation: "Both are on a list of warning signs of the World Health Organization.[^who-2026-suicide-qa] The lesson says what Dani does next."

Minor:
- The reader now reads the help block (126 words) before 1,197 reading words, about 6.6 minutes in all. The block is required. Nothing else is to be added to this lesson.

## h1-m1-l3

No finding. The fear exception at the head of `## Try it` (line 82) is one short sentence and reads well there.

## h1-m2-l1

Minor:
- (line 116) "[The lesson on what cannot wait](...) gives the words to ask with." It follows a sentence about low mood and a doctor, so "the words to ask with" has nothing to refer to once the writer's clause about dying was cut. **Do:** move the link sentence after the fixed sentence ("...get help today and stay with them.") where it reads as the way to do it: "[The lesson on what cannot wait](...) gives the words to ask with."

## h1-m2-l2

Minor:
- (line 121) The same orphaned paragraph. **Do:** as in h1-m2-l1, move it after the fixed sentence.

## h1-m2-l3

No finding. The new question 3 tests the reader's own guess against a sentence of their own.

## h1-m3-l1

Minor:
- (lines 61 and 82) "write M (mine), T (theirs) or O (ours)" and "Maya marks it T". These are English initials. In French, Arabic and Persian they will not be the first letters of the three words, and a translator has to invent letters. **Do:** "Next to each line, write "mine", "theirs" or "ours"." In line 61: "so Maya puts it in "theirs"." In h1-m3-l3 line 42: "Choose a line from your "theirs" pile."

## h1-m3-l2

Minor:
- (line 57) "[What these listening skills were tested for](...), in the next course, says more." The reader of h1 has learned no listening skills, so "these" points at nothing. **Do:** "The last module of [the next course](/courses/talking-with-an-adult-about-screens/lessons/h2-m4-l1) says more about what CRAFT was tested for."

## h1-m3-l3

Minor:
- (line 42) The paragraph "One thing you stop" now holds nine sentences of 120 words, with the safety additions in the middle. On a phone it is a wall. **Do:** split it after "You do not stop it to teach the person something." Open the second paragraph with "It is a habit of yours." No word changes.

## h1-m4-l1

No finding. Lina's coffee with Nour now fits the river walk of h1-m4-l2.

## h1-m4-l2

Minor:
- (lines 61 and 73) "If you care for a child, or for an adult who cannot be alone, arrange their care first... Keep your phone with you" stands in the Lesson and again at the head of `## Try it`. With the fear exception, the exercise now opens with five sentences of conditions. **Do:** cut the paragraph at line 61, and carry its "or choose something at home" into the Try it opener (line 73), which the standing rule makes the home of both sentences.

## h1-m4-l3

Minor:
- 1,200 reading words is exactly the limit. Any later fix to this lesson must take out as many words as it adds.
- (lines 125 to 130) Question 5 no longer has a wrong option that reads the number as a threshold. The safety fix replaced it with "A worry of 8 shows that the person's use has become a disorder.", so the first sentence of the explanation ("No number on the worry line means "too much".") answers an option that is not there. It still teaches the rule, so this may stand. If the safety checker allows it, the better wrong option is "A worry of 8 is too much, so I must see a doctor now."

## The course as a whole

- **The safety additions.** Nine `## Try it` sections now open with a fear exception. Most are one sentence and read as part of the setup. Two places are heavy because the same sentence also stands in the Lesson: h1-m1-l1 and h1-m4-l2 (above). h1-m1-l2's help block works in its place, but it took the guess's answer with it (the one fail).
- **Hand-overs.** All checked again and true:
  - h1-m1-l1's page is used in h1-m2-l1, h1-m2-l2 and the review.
  - h1-m2-l2 promises the sort, and h1-m3-l1 gives it.
  - h1-m3-l1 now recalls both module-2 pages.
  - h1-m3-l2's invitations feed h1-m3-l3.
  - h1-m4-l1's listener returns in h1-m4-l2.
  - The review's next-course description matches h2's subtitle.
  - The links from h2 to h1-m1-l1, h1-m1-l2 and h1-m4-l1 still say what those lessons say.
- **Goals, exercises and checks** line up in every lesson. Each module has one question on the reader's own page: h1-m1-l1 question 3, h1-m2-l3 question 3, h1-m3-l3 question 3, h1-m4-l2 question 3.
- **Voice.** The ages are gone except Leo's. No dashes, no "This is not X. It is Y." The dialogues of h1-m2-l3, h1-m3-l2 and h1-m4-l1 now have three different arcs.
