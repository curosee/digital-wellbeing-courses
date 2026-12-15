# s3: design check, round 2

I read `_revision-r1.md` and `_cast.md` first, and s1 and s2 as they stand now. Line numbers are those of the lesson file at the hash given. Reading words (guess, lesson, try it, check, takeaway) were counted with `scripts/lib/text.mjs`. Every lesson is at or under 1,200: the highest are s3-m4-l3 with 1,195, s3-m3-l1 with 1,181 and s3-m1-l1 with 1,180. `node scripts/check.mjs --course s3`: 0 errors, 0 warnings.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s3-m1-l1 | pass | e79c0d4d0791c465 | None that fails it. "those apps" (line 50) has nothing to refer to now that the recall is short |
| s3-m1-l2 | pass | 4dfbf5e7afc0ebf4 | None that fails it. The new `compare` figure and lines 60 and 62 say the same thing |
| s3-m1-l3 | pass | 852f62fd4fb14f65 | None |
| s3-m2-l1 | pass | 7310338f4a938336 | None that fails it. "that review" (line 32) could mean either of two sources |
| s3-m2-l2 | pass | 24389ef8933f6b63 | None |
| s3-m2-l3 | pass | 747b331a71dc785b | None |
| s3-m3-l1 | pass | 9fcd864f2308cc6a | None |
| s3-m3-l2 | pass | 909de2bfca2d7ef3 | None that fails it. Line 40 still describes the old repair |
| s3-m3-l3 | fail | efcd489bbf8c649b | The guess says a reduced version "keeps a change in place", but line 50 says a reduced day does not count toward the four. s1-m4-l2 now says "a half tick counts", and line 50 gives no reason for the difference |
| s3-m4-l1 | pass | fd906dc1fd744b45 | None that fails it. The signs of control are given three times |
| s3-m4-l2 | fail | 36f78356ba758129 | New in this revision: "Under the table Maya wrote three notes", about Ali's call and Adam's delivery. This breaks the lesson's own rule, "Nobody writes for another" |
| s3-m4-l3 | pass | 88ffa980e66b50e3 | None that fails it |

## Round 1 findings

Every finding of `_design-r1.md` is resolved, except two that were left on purpose:

- The s3-m3-l3 guess was kept, with a reason. I accept the reason: the guess now recalls s1-m4-l2, and the lesson tests the restart at line 44 and in question 1.
- The s3-m4-l1 figure keeps four steps, with a caption naming the two that come from s2. That is acceptable.

Checked point by point:

- **What s1 or s2 teaches is now one recall with a link.**
  - s3-m1-l1 line 50 links `allcott-2022` to s1-m2-l3. Line 56 links `singh-2024` to s1-m4-l2.
  - s3-m1-l3 line 52 links `brockmeier-2025` to s1-m4-l2. Line 56 links keep, adjust or drop to s1-m1-l3.
  - s3-m2-l1 line 30 links `mostyn-sullivan-2023` to s1-m3-l2. Line 64 recalls the need behind the screen.
  - s3-m3-l3 line 54 recalls the smaller version, the half tick and "no proven method" from s1-m4-l2.
  - s3-m4-l1 line 48 recalls the moves of s2-m4-l1.
- **Each link says what the linked lesson now says.**
  - s1-m2-l3 line 50: the tool over 12 weeks.
  - s1-m4-l2 line 63: plans made no measurable difference. Its line 65: a way to decide in advance, a middle value of about two months. Its lines 80-83 and 106: a smaller version and a half tick. s1-m4-l2 has dropped the 4-to-335-day range. s3-m1-l1 says only that the reader "met the few studies" there, so its own sentence with the range is still true.
  - s1-m1-l3 line 48: 138 trials. Its line 52: keep, adjust or drop.
  - s1-m3-l2 line 61: mood or escape.
  - s1-m1-l2 lines 42-43: the first two questions.
  - s1-m4-l1 line 72: "its own share is uncertain".
  - s2-m4-l1 lines 36-43: a test of five evenings with a day to talk, and the no.
  - s2-m4-l3 lines 84 and 88: four set-ups, one date four weeks ahead. Its line 51 now points to s3-m1-l1.
  - s2-m1-l1: three set times.
- **s3-m1-l1 is the home of the rebound** (lines 26-46), and it uses s2's paper (line 80). s3-m4-l3 line 57 uses s2's date.
- **Names.** Hana, Karim, Rosa, Nadia, Ines and Ali appear in no s1 or s2 lesson. Leo, Adam, Maya and Lina agree with the s1 and s2 casts. No s3 name now means someone else.
- **The two `scale` figures are gone.** s3-m1-l2 has the `compare` figure (a minor finding below).
- **The review's table** (lines 30-35) says what each module showed. The count keeps lesson 1's rule (line 39).
- **F/R/S are now words** in the lessons and `course.yml`. "The last lesson" no longer appears anywhere. Each phrase that replaced it names one lesson.
- **The seam.** s3-m3-l1 line 14 is now true. Line 29 bridges to Leo, and line 67 uses module 2's feeling.

## The rule on reduced and restart days

**Is it taught consistently?** Mostly. s3-m3-l3 line 50 and s3-m4-l3 line 39 use the same words: "a reduced or a restart day is not one of the four". Two things go against it:

- **The guess explanation in s3-m3-l3 (line 20).** It says the smaller version "keeps a change in place on a hard one". By line 50 it does not keep the change in place in the count.
- **s1-m4-l2 (line 106).** It now says "The smaller version is part of the plan, so a half tick counts." s3-m3-l3 recalls that lesson at line 54 and then reverses the rule without saying why.

**Is it fair to the reader?** Yes, once two things are said:

- **The reason.** The second count must stand beside the first, which had no reduced days.
- **The way out.** The way out is already in the lesson (lines 50 and 63): a reduced version that holds becomes the full version, and counts from then on.

Without the reason, a reader who did exactly what the lesson asked on hard days will see a routine marked "gone" and feel misled. For a setting the question does not arise, because a setting stands if it is on today (and so does Adam's limit).

## s3-m3-l3

- (line 50) "Your count of what stands keeps the rule of [the first lesson] [...] A reduced or a restart day is not one of the four." This gives no reason, and it says the opposite of s1-m4-l2's "a half tick counts" without naming the difference. **Do:** after "is not one of the four." add: "The count asks whether the change itself held, so that today's number can stand beside your first one. That is a different question from the first course, where a half tick counted as doing your plan."
- (line 20) "Decided on a calm day, it keeps a change in place on a hard one." This contradicts line 50. **Do:** "Decided on a calm day, it keeps the way back short on a hard one."

## s3-m4-l2

- (line 34) "Under the table Maya wrote three notes. Tuesday: Ali's sister called, and he took the call. Thursday: Ali was out, and Adam waited for a delivery. Sunday: they sat for forty minutes." Line 51 says "Nobody writes for another". Here Maya writes down another adult's call and another adult's wait. That is the watching the lesson rules out. **Do:** "Under the table, each wrote a note about their own meal. Tuesday, Ali: my sister called, and I took the call. Thursday, Adam: I was waiting for a delivery. Sunday, Maya: we sat for forty minutes." Ali's empty Thursday box needs no note.

## Minor

- **s3-m1-l1 (line 50).** "In the trial's final week they still used those apps 19 minutes a day less than the others." With s1's sentence gone, "those apps" refers to nothing. Use "the apps they had limited".
- **s3-m1-l2 (lines 42-62).** The `compare` figure and lines 60 and 62 say the same thing. Keep the figure, cut the first three sentences of line 60 and all of line 62, and keep "The previous lesson showed what follows a programme that simply ends."
- **s3-m2-l1 (line 32).** "Nearly all the studies in that review were single surveys." Two sources come before it. Use "Nearly all of these studies were single surveys."
- **s3-m3-l2 (line 40).** "Lina cannot take back Maya's line. Maya's question gives her a second start." The repair is now Maya's. Use "Maya takes her line back with a question, and Lina starts again with a fact."
- **s3-m3-l3 (line 54).** The `shiffman-1996` recall has no link. Change "from the first lesson of this module" to "from [the first lesson of this module](/courses/keep-your-changes-going/lessons/s3-m3-l1)".
- **s3-m4-l1 (lines 76-78).** The signs of control appear in `## Get help` at the top (line 14), again here, and again in `## Try it` (line 84). Keep the UN Women sentence. Cut "If that is your situation, or if you are afraid of how the person will react, do not start with this exercise. Start with "Get help" at the top of this lesson."
- **s3-m4-l1 (line 54).** The caption "the moves you used at work" assumes the reader took s2. Use "Steps two and four are Maya's moves at work in the course before this one."
- **s3-m4-l3 (line 53).** "he has a reduced version for it". In s3-m1-l3 (line 62), "across the room before an early shift" was Leo's adjusted hall rule, not a reduced version. Use "This time he knows the cue, and he can adjust the change for it."
- **s3-m1-l2 (line 68).** "The next lesson gives both of them a page to tick." The next lesson shows only Leo's page. Use "The next lesson gives them a page to tick for seven days."
