# y3: design check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y3-m1-l1 | pass | ce584115f8c03510 | Minor: "We would" three times; line 34 switches from Omar to "you" mid-paragraph |
| y3-m1-l2 | pass | 8cc9e77789c85520 | Minor: the help block opens with a rule ("Send no sexual picture of yourself") |
| y3-m1-l3 | pass | 5e847007a9f4560a | Minor: the help block about pictures is not tied to the privacy checks |
| y3-m2-l1 | pass | 0bc5e7cc35d4a6f5 | none |
| y3-m2-l2 | fail | f23720338c5805cf | "borrow Lina's third line" points to the screenshots line, not the line that keeps the phone |
| y3-m2-l3 | pass | cba24b1f7fa858ca | none |
| y3-m3-l1 | pass | b841fd5f826d01ea | none |
| y3-m3-l2 | pass | e1aa9eac177177fc | none |
| y3-m3-l3 | pass | 8ffb13b0286fa8f8 | Minor: Leo's card has a "With" column that the reader's card lacks |
| y3-m4-l1 | pass | a32ae1b35fe6bdae | Minor: "most people never got there at all" next to a middle value of 59 days |
| y3-m4-l2 | pass | e6a98c761bd32dc1 | Minor: "I was. Me too." says the same thing twice (my round 1 wording) |
| y3-m4-l3 | pass | f5c5495fe5597c5d | none |

Reading words (guess, lesson, try it, check, takeaway, without the figure): 1,188 / 1,052 / 998 /
1,037 / 1,181 / 978 / 1,054 / 1,191 / 1,095 / 1,005 / 1,113 / 1,192. Every lesson is within
1,200. `node scripts/check.mjs --course y3`: 0 errors, 0 warnings.

## Round 1 findings

All the round 1 findings are resolved, apart from the item below where safety overruled me. I
checked them against the text:

- **Help-first lessons and their guesses.**
  - **y3-m1-l1:** the guess asks what happens after a payment, and the block says only "do not pay".
  - **y3-m1-l2:** the block says nothing about how to word a no.
  - **y3-m1-l3:** the block says nothing about which app to start in.
  - **y3-m2-l2:** the new guess asks about the school, and the block names no school.
  - **y3-m3-l2:** the block says "even if you promised" and does not say "do not promise".
  - In all five, no guess carries the notice or the fixed sentences.
- **Help first for y3-m1-l3 and y3-m2-l2.** My round 1 advised against it. Safety and the lead decided otherwise, and I accept that.
- **Length.** y3-m1-l1 has 1,188 words and y3-m4-l3 has 1,192.
- **The review.** y3-m4-l3 line 28 asks the reader to say aloud the three practised sentences without looking. Line 58 says "The two dates are our choice."
- **Ideas from y1, recalled with a link and not taught again.**
  - Keep, adjust or drop links to `y1-m1-l3` in y3-m1-l3 (line 56), y3-m2-l3, y3-m3-l3 and y3-m4-l2. `y1-m1-l3` line 63 holds it.
  - The adult, the second adult and "I need help, not a punishment" link to `y1-m1-l1`. Its lines 119-121 hold all three and the help rule.
- **"You are not in trouble."** It now appears once per lesson, as "for telling", only in module 1. "With us" is gone.
- **Lines and names.**
  - Nour's line is now "I know you are angry".
  - Leo's line is now "playing so late". The lecturing repair now belongs to Leo alone.
  - Jonas, Rana and the cousin Ines appear in the text. Ages match y1: Adam 14, Lina 15, Maya 16. Leo's age (13) and Nour's (17) are not stated in y3, so nothing contradicts y1.
- **Links into y2.** Each link says what that lesson now says:
  - `y2-m1-l2`: the sentence "I answer at seven", from y3-m2-l1 and y3-m4-l1.
  - `y2-m2-l1`: a place for the night, from y3-m4-l1.
  - `y2-m4-l1`: a trial and a date, from y3-m4-l2.
- **`## Get help`.** One order in all twelve lessons: danger, then teen, then friend.

## y3-m2-l2

- (line 79) "If your adult's first idea is to take your phone, borrow Lina's third line." Lina's third line (line 74) is "Screenshots, with the date. I reported the chat and muted it." The line meant is her second one (line 72). I missed this in round 1. **Do:** "If your adult's first idea is to take your phone, say what Lina says: "Please do not take it. If you take it, I cannot tell you the next time.""

Minor:
- (line 30) "When other students are doing it, UNICEF says to report it to the school." This explanation repeats line 40 word for word, and the lesson has nothing left to say there. **Do:** in line 40, keep the footnoted sentence. Make the explanation "The people writing are its students, so the school can act where an app cannot. UNICEF advises it.[^unicef-2026-cyberbullying]" (the sources check to confirm), or cut line 40's last sentence instead.
- (lines 44-46) "### Four steps" is followed first by "One exception for proof", so the reader meets the exception before the steps. **Do:** heading "### Four steps, and one exception first".
- (line 66) "we would report again … we would not answer them either: add them to your proof" switches from "we" to an order to "you" in one sentence. **Do:** "If a report gets no answer, report again, and ask your adult to report too. If a new chat or new accounts appear, do not answer them either. Add them to your proof, and tell your adult again. (Both are our view.)"

## y3-m1-l1

Minor:
- (line 34) "Whatever Omar sent, and whoever asked for it, this holds for him and for anyone in his place. You did nothing that makes this your fault." "This holds" points forward, and the paragraph switches from Omar to "you" halfway. **Do:** "Whatever Omar sent, and whoever asked for it, it is not his fault, and it would not be yours. The person threatening is the one doing wrong."
- (lines 66, 68, 72) "We would do it the same day", "We would take the same five steps", "We would use one after the five steps" make three "We would" in one lesson. **Do:** "Do it the same day; that is our view." and "In each case, take the same five steps (our view)." Keep the third.
- (line 66) "and on Omar's sentence". `y1-m1-l1` never mentions Omar. **Do:** "and on the sentence "I need help, not a punishment"".
- The lesson still reads as one lesson. The guess picks up the block's situation ("Someone threatens to share a picture unless they are paid"), and the scene follows.

## y3-m1-l2

Minor:
- (line 14) "Send no sexual picture of yourself, and leave the chat whenever you want." These are the first words a teenager reads in the lesson, and they are a rule from above (register: "never a warning"). **Do:** keep the content and put the reader's power first: "You can leave the chat whenever you want, and you send no sexual picture of yourself."

## y3-m1-l3

Minor:
- (line 14) The block is about threats over a picture, and the guess and lesson are about settings. The page reads as a notice followed by a lesson. **Do:** "If a check shows you a threat, or someone pressures you about a picture, it is not your fault, and you are not in trouble for telling." The rest of the block stays as it is, and it still holds only what to do now.

## y3-m3-l3

Minor:
- (lines 26, 75) Leo's card has a "With" column ("A friend", "My sister"), and the reader's card has only "two boxes in each row". **Do:** "Draw a small card: five rows, one for each day. In each row, write who it was with, without a name ("a friend"), and two boxes: …"

## y3-m4-l1

Minor:
- (line 32) "In two of them the middle values were 59 and 66 days … In the 59-day study, most people never got there at all." A 12-year-old reader cannot square a middle value with "most never got there". **Do:** "In the 59-day study, most people's habit had still not formed when the study ended, and 59 days was the middle for those whose habit did." (The sources check to confirm against the card.)

## y3-m4-l2

Minor:
- (line 52) "I was. Me too." says the same thing twice. That was my wording in round 1. **Do:** "I was. So: one week, then we decide. Who is in?"

## The course as a whole

- The five help-first lessons still read as lessons. In y3-m1-l1, y3-m1-l2 and y3-m3-l2, the guess picks up the block's moment and the scene follows. y3-m2-l2 follows the same pattern. y3-m1-l3 is the one exception, fixed by the bridging sentence above. Each block holds only what to do now, in at most four sentences, before the fixed sentences.
- The youth register holds: direct, the reader decides, no slang, no lecture. The only register note is the opening order of the y3-m1-l2 block.
- The seam between modules 2 and 3 now also matches in `## Get help`: modules 1 and 2 recall the help rule from y1 in the same words as modules 3 and 4.
