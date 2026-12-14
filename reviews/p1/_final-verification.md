# p1: final verification of the round 3 touch-up

Checked on 14 December 2026. Read: `docs/standard.md`, the touch-up diff (859 lines), `_revision-r3.md`, `_sources-r3.md`, `_safety-r3.md`, `_design-r3.md`, then all thirteen lessons in full as they stand, `course.yml`, and the cards behind every changed claim. The thirteen file hashes are those of `_revision-r3.md`. No git command was run in this repository and no file but this one was written.

`node scripts/check.mjs --course p1`: 0 errors, 0 warnings, 13 notes (`card.abstract-cited`).

Result: 12 lessons ready, 1 fix (one sentence in p1-m4-l1).

| Lesson | Verdict | Hash | Note |
| --- | --- | --- | --- |
| p1-m1-l1 | ready | 8bd342e243dab4ef | |
| p1-m1-l2 | ready | c7e5037886e84f38 | |
| p1-m1-l3 | ready | 7f5c57d5a64af600 | |
| p1-m1-l4 | ready | 9eb65dddf03ccae0 | |
| p1-m2-l1 | ready | 671fd13ac9702ab4 | |
| p1-m2-l2 | ready | 2e12a2ae7a06e0c0 | |
| p1-m2-l3 | ready | cdce4577bbc0a5d0 | |
| p1-m3-l1 | ready | b898b57bab081635 | |
| p1-m3-l2 | ready | fb06f55d4f2ad748 | |
| p1-m3-l3 | ready | 63db6db272162eea | |
| p1-m4-l1 | fix | 2b6bdbca9909502d | Line 79 sends the weekday to the back of a printed sheet that has a row for it |
| p1-m4-l2 | ready | 12ac0999730626fa | |
| p1-m4-l3 | ready | 46853228064c2e3e | |

## Fix

### p1-m4-l1, line 79 (`## Try it`, first paragraph)

Sentence: "On the printed sheet, the last rows are for another home. Its week of marks is for the next lesson, so write your weekday in five slots on the back."

What is wrong: the printed screen map has a place for the weekday. In the site (`origin/development`, PR #123, `src/lib/pdf/templates/screen-map/template.tsx` and `printables.screenMap` in `messages/en.json`), the first row of "One week of marks" is labelled "An ordinary day", with the hint "Screens that are on", above seven numbered days. The hint is the heading of Sara's weekday table (line 51). A reader who prints the sheet finds that row and is told to write on the back. `_revision-r3.md` records the choice ("The exercise says where the weekday goes on the printed sheet (the back)"), so the sheet was probably read before the row was added.

Replacement: "On the printed sheet, the last rows are for another home, and your weekday goes in the row "An ordinary day". The seven numbered rows under it are for the next lesson."

The exercise goes from 159 to 161 words. Nothing else in the lesson or in p1-m4-l2 depends on "the back". If the lead prefers to keep the lesson and take the row out of the printable, the lesson is ready as it stands.

## What was checked

**Sources.** Each new or changed claim sentence was compared with its card.

- p1-m1-l3: "None of the three features in WHO's description is a number of hours" and "particularly when it pushes out other daily activities" are in `who-2020-gaming-disorder`. "We could not open its 2022 revision" is what `elhai-2020` records. "Hours alone cannot tell keen play from a problem" (guess, takeaway, and the recall in p1-m2-l1 question 3) is scorer A's own wording, follows from the WHO description cited beside it, and is squared with "watch the time" on line 58. Check 2 gives hours only what the card holds.
- The logs paragraph cut from p1-m1-l3: `[^parry-2021]` has no mark and no definition left there. No lesson recalls it as taught in module 1. p1-m3-l1 introduces the review as new (line 32) and now footnotes its guess (line 20). p1-m4-l3 does not mention it.
- p1-m2-l1: "no sedentary screen time", "one hour of it", "about 2021 (the document prints no year)" and "proposed in 2025" each match their card. `[^rcpch-2026-early-years-consultation]` still has its sentence (table, line 38) after the cut on line 44. The right answer of question 1 no longer dates the end of the two-hour advice.
- p1-m2-l2: the guess gives control to `tolboll-2026` and the sleep sign to `apa-2023-social-media`, both defined. Figure labels, alt and caption are the sources checker's wording, and "A small part is not proof of safety" is kept.
- p1-m3-l3: both new footnotes (lines 20, 94) match `heitmayer-2021` and `dekker-2025`.
- No number lost its footnote and no footnote lost its sentence.

**Safety.** All nine sentences asked for in `_safety-r3.md` are present, word for word, in the place named: p1-m1-l1 lines 92 and 129, p1-m1-l2 line 116, p1-m1-l3 line 81, p1-m2-l2 line 76, p1-m2-l3 lines 78 and 80 (in `## Try it`), p1-m3-l2 line 75, p1-m3-l3 line 66, p1-m4-l2 line 58. No cut removed a safety sentence: the cuts in `## Get help` of p1-m2-l1 and p1-m4-l3 are closing lines only, and the "watch, change nothing" exception of p1-m1-l4 stands on lines 38 and 75. The fixed help wording is word for word in all thirteen lessons.

**Consistency.**

- Map: the five slots are Morning, After school or work, Meal, Evening, Night in p1-m4-l1 (lines 53-57, 82) and p1-m4-l2 (line 36), and on the printed sheet. The five marks and their meanings in p1-m4-l2 are those of the sheet, in the same order. Sara's home agrees in both lessons: television with nobody watching in the morning (five squares, Monday to Friday), on for the grandmother after school (no square), on at the meal, the shared tablet in the evening, the boys at their father's home on Saturday. Three slots with the television, "nobody" twice, four crosses, two stars: each count in the text matches its table, and the four crosses match Sara's second count in p1-m4-l3.
- First measure: the two questions of p1-m4-l3 (lines 43-44) repeat p1-m1-l1 (line 76) word for word. "An hour and a quarter" is in p1-m1-l1 and `course.yml`, and the minutes add up to 75.
- Hand-overs: all twelve hold, including "That evening Adam presses stop" into p1-m1-l2 and "each of the next three modules" (p1-m2-l3, p1-m3-l3, p1-m4-l2).
- Cast: Sara, Adam 8, Sam 13, their grandmother; Dani and Lina 11; Maya 12; Ines and Leo 4; Nour and Omar 6. One age and one family for each name in every lesson.
- Retrieval questions: p1-m2-l1 question 3 asks for the rule of p1-m1-l3 (line 66: one cost, no second sign, no waiting). p1-m3-l1 question 1 asks for the line of p1-m1-l4 (a day, a time, what happened) and its right answer is the lesson's own example. p1-m3-l2 question 1 asks for "Show me the best part" from p1-m1-l2. Each was taught where the question says, and each has one right answer.

## Seen, and no change asked

- p1-m4-l1, line 41: the fifth column is "Often on with nobody watching". The printed sheet says "Often on, nobody watching". The lesson does not quote it as the sheet's label.
- p1-m4-l1: the goal and the takeaway still say "each person" and "every person", and the page is now a list by device, where a person with no device has no row. Step 1 ("Name every person") reads as the way to find the devices.
- p1-m2-l3, line 70: in "write one screen moment that repeats on the notice sheet or on paper", "on the notice sheet or on paper" belongs to "write". A note for translators is enough.
- The notice sheet printable was not compared with the lessons in this check.
