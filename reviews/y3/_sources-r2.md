# y3: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y3-m1-l1 | fail | ce584115f8c03510 | Line 60 says only Canada's tipline advises screenshots. The French and NeedHelpNow pages, both cited in this lesson, say the same |
| y3-m1-l2 | pass | 8cc9e77789c85520 | Minor: line 60 calls a threat to end a friendship "blackmail" |
| y3-m1-l3 | pass | 5e847007a9f4560a | None |
| y3-m2-l1 | pass | 0bc5e7cc35d4a6f5 | None |
| y3-m2-l2 | pass | f23720338c5805cf | None |
| y3-m2-l3 | pass | cba24b1f7fa858ca | None |
| y3-m3-l1 | pass | b841fd5f826d01ea | None |
| y3-m3-l2 | pass | e1aa9eac177177fc | None |
| y3-m3-l3 | pass | 8ffb13b0286fa8f8 | None |
| y3-m4-l1 | pass | a32ae1b35fe6bdae | Minor: "gains in sleep" was self-reported sleep only |
| y3-m4-l2 | pass | e6a98c761bd32dc1 | None |
| y3-m4-l3 | pass | f5c5495fe5597c5d | None |

## Round 1 findings

All are resolved:

- **`y3-m1-l1` line 62 (now 68).** `france-2026-sextorsion` is cited once, for "counts a faked picture as the same blackmail". The card's new extract carries this: "la menace de diffuser des photographies ou des vidéos intimes (réelles ou truquées) d'un mineur", which I checked on the live page in round 1. The AI sentence cites `nca-ceop-2026-fmse-parents`. I re-checked it on the live page: "with images that have been digitally manipulated or AI-generated". "We would take the same five steps" is said as ours.
- **Law.** The only legal sentence left in the course is "Laws ... differ by country" (`y3-m1-l1` line 76, `y3-m1-l2` line 68). "Is a crime" and "the crime is theirs" are gone, and so is the Spanish criminal-law sentence of `y3-m1-l2`. Nothing says the reader cannot get into legal trouble. "Not in trouble for telling" is about telling, not about the law.
- **Reporting.** New accounts (`y3-m1-l1` line 62) cite NeedHelpNow for keep and block, and NCMEC for report. "Report again" and "not answer them either" (`y3-m2-l2` line 66) are said as ours. The police step (`y3-m1-l1` line 66) cites the NCA card, which says "report to the police", and "the same day" is ours. Check 3 of `y3-m2-l2` is fixed.
- **Other fixes.** `y3-m3-l2` line 86 now gives each source its own words. `y3-m4-l1` has the new caption and "this review cannot say". `y3-m4-l3` line 58 now says "takes most people". `y3-m1-l3` line 22 is fixed and so is its line 104. The minor points (`y3-m1-l1` "copies", `y3-m2-l1` line 142, `y3-m3-l1` line 57, `y3-m4-l1` lines 32 and 54) are all done.

Checked across the course:

- Every footnote definition is its card's citation followed by its url (script check: 0 differences), and every mark has a definition.
- No phone number is printed, and `e-enfance-2026-extorsion-sexuelle` is not cited.
- `y3-m4-l1` and `y3-m4-l3` are `view`, and there is no "21 days".
- `node scripts/check.mjs --course y3` gives 0 errors and 0 warnings.

**Help-first blocks.** Each step in the blocks of `y3-m1-l1`, `y3-m1-l2`, `y3-m2-l2` and `y3-m3-l2` is either sourced or said as ours in the lesson below. The block of `y3-m1-l3` repeats the five steps and links to `y3-m1-l1`, where they are sourced. That fits "one idea, one home".

**Recalls of y1 and y2.** They match what those courses now say:

- `y1-m1-l1` has who the adult can be, the second adult, "I need help, not a punishment", and the help rule ("One such cost is enough to tell an adult you trust and to ask a doctor").
- `y1-m1-l3` has keep, adjust or drop.
- `y2-m1-l2` has a sentence that says when you answer.
- `y2-m2-l1` has the phone's place for the night.
- `y2-m4-l1` asks for a change with a trial and a date.

## y3-m1-l1

- (line 60) "Canada's tipline also advises screenshots of the messages.[^c3p-2026-sextortion] We do not, because a screenshot can catch the picture." This names the page and says what it advises, but the account of the disagreement is not complete. Two other pages cited in this course give the same advice: the French government ("captures d'écran des échanges ... avant de bloquer") and NeedHelpNow ("screenshot all the messages"). Cybertip.ca also gives the reason: to share them with a safe adult or the police. As written, the reader may take the tipline for an outlier. **Do:** "Official pages in Canada and France advise screenshots of the messages, to show a safe adult or the police.[^c3p-2026-sextortion][^france-2026-sextorsion] We do not, because a screenshot can catch the picture." This cites the French card a second time, and its extract supports it. The rest of the paragraph stays.

## y3-m1-l2

Minor: (line 60) "If they threaten to end the friendship or to tell others, that is blackmail". A threat to tell others fits the word. A threat to end a friendship is pressure, and no card calls it blackmail. **Do:** "If they threaten to tell others, that is blackmail: ... If they threaten to end the friendship, leave, and tell your adult."

## y3-m4-l1

Minor: (line 54) "saw gains in sleep and stress that its authors call tentative". The sleep gain was in self-reported sleep time. Sleep measured by a wrist device did not change (card `sullivan-2026`). **Do:** "saw gains in reported sleep and in stress that its authors call tentative".

## Cards to correct

The five corrections from round 1 were applied exactly, and nothing else in those cards changed. The only exception is the `france-2026-sextorsion` limits sentence below. Notes on these and the other editors' cards:

- `france-2026-sextorsion`: `limits` still ends "the site answered a second, direct request with a captcha, and their punctuation may differ slightly from the page". This reads as if the quotes were never re-checked. **Do:** add "The quotes were re-read on the live page on 2026-12-14 (source check, round 1) and match."
- `nca-ceop-2026-fmse-parents` (other editor): the AI sentence and "nothing on new accounts or on reporting again" are both correct on the live page. The AI words are quoted in `finding` but not listed. **Do:** add the extract "blackmailed with images that have been digitally manipulated or AI-generated", since a lesson now rests on it.
- `e-enfance-2026-extorsion-sexuelle` (other editor): "générés par IA à partir d'une simple photo" is in the PDF (page text checked). Correct.
- `c3p-2026-sextortion` (other editor): "Creating several accounts..." and "screenshot all of the messages" (no account name) are both correct on the live page. Correct.
