# h1: safety check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| h1-m1-l1 | pass | 51eab42572ccb943 | None. Round 1 resolved |
| h1-m1-l2 | pass | 47fb8c7d9edd8704 | None. Round 1 resolved |
| h1-m1-l3 | pass | f74e9c76aff77c6e | None. Round 1 resolved |
| h1-m2-l1 | pass | cd5019b8ab2a77ac | Minor only |
| h1-m2-l2 | pass | b9f0c896aef5475f | Minor only |
| h1-m2-l3 | pass | 146cb05c1029507b | None. Round 1 resolved |
| h1-m3-l1 | pass | bc1218cc89032bb3 | None. Round 1 minors resolved |
| h1-m3-l2 | pass | 0e0c220dacf4ab69 | None. The new dialogue opens no gap |
| h1-m3-l3 | pass | fac23bbf78c5cca7 | None. Round 1 resolved |
| h1-m4-l1 | pass | 64f6226ff22cb28e | None |
| h1-m4-l2 | pass | d95d2b7fd8db4e43 | None. Round 1 resolved |
| h1-m4-l3 | pass | 2a7352aaa80754a3 | None. Round 1 minors resolved |

`node scripts/check.mjs --course h1`: 0 errors, 0 warnings.

## Round 1 findings, checked

- **h1-m1-l2.**
  - Help first: `## Get help` now stands before `## Your guess`. It holds four short sentences, then the danger sentence, then the reader's sentence, with no digit.
  - The list no longer claims to be complete:
    - the caption and the last step say "if nobody is in danger in another way";
    - the caption adds "A child, or an adult who cannot manage alone, left without care";
    - the "Four times no" section is conditional;
    - the takeaway and the summary add "anyone left in danger";
    - "Most worries" is cut.
  - The debt step: "Keep every letter about the loan. If it was a partner you fear, call a helpline for violence at home before you report it or raise it." Resolved.
  - The photo: step 3 says "take no photo" and "a device nobody checks" where someone checks the reader's phone. Resolved.
- **Fixed sentence for the reader** in all six lessons of modules 1 and 2: present, after the danger sentence. The writers' own versions are cut.
- **Fear exception at the top of `## Try it`:** present in h1-m1-l1, h1-m1-l2, h1-m1-l3, h1-m2-l3, h1-m3-l1, h1-m3-l2, h1-m3-l3, h1-m4-l1 and h1-m4-l2. In h1-m1-l1 it also stands in the Lesson.
- **h1-m3-l3.** "It is a habit of yours. It is never money, the internet or care that the person relies on". The explanation of check question 1 now names cutting off something shared. Resolved.
- **h1-m4-l2.** The explanation of check question 2 now names fear and control. Resolved.
- **h1-m4-l3.** Both minors resolved, including the same unsourced claim in `## Get help`.

## Changed passages, read as new

**h1-m3-l2, new dialogue (lines 26–43).** I read it three times.
- As the reader: Maya waits for a calm hour to repair, and she names her own move in one sentence. Nothing in it presses Leo.
- As Leo: he finds nothing on the page that is used against him.
- As a controlling person: the scene gives no method. "I knew you would not come" is shown as the bad turn.

The CRAFT sentence on the risk of violence and the fear line at the top of `## Try it` agree. No problem.

**Other new passages.** I found no new gap in these:
- h1-m1-l3, question 3: silence at dinner.
- h1-m2-l3, rule 2 ("never a request to see the phone") and question 3.
- h1-m3-l1, "my own share of money" and the router paragraph.
- h1-m3-l3, question 3.
- h1-m4-l3, question 1.

No sentence puts a condition of frequency before asking a doctor (the new rule in `docs/help-wording.md`).

## h1-m2-l1

Minor:
- (line 116) "[The lesson on what cannot wait](…) gives the words to ask with." This now follows a sentence about low mood, so "the words" have no object. **Do:** move the sentence after the reader's fixed sentence (line 120), as "[The lesson on what cannot wait](…) gives the words to ask with."

## h1-m2-l2

Minor:
- (line 121) This has the same orphaned link sentence as h1-m2-l1. **Do:** move it after the reader's fixed sentence (line 125).

## Course

Minor:
- Three lessons speak of the reader's own mood in `## Get help`: h1-m1-l3, h1-m3-l2 ("Many refusals can weigh on you") and h1-m3-l3. Under the amended `docs/help-wording.md`, they may also take the sentence for an adult about themselves. This is not required, because their subject is the reader's reactions and moves, not the reader's wellbeing.
