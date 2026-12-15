# s3: language check fa, round 2

Checked against `_language-fa-r1.md` and the editor's record `_translation-fa-fixes-r1.md`. I read
every changed lesson again beside its English (`s3-m1-l1`, `s3-m1-l2`, `s3-m1-l3`, `s3-m2-l1`, `s3-m2-l2`,
`s3-m3-l1`, `s3-m3-l2`, `s3-m3-l3`, `s3-m4-l1`, `s3-m4-l3`).

Every finding and Minor note of round 1 is applied where it occurred. The wording was also carried over
to `s3-m3-l3` line 58 (labels in quotes) and line 64 («دو روزِ نسخهٔ کوچک»). The two «تغییر» collisions
are gone (`s3-m1-l3` line 89, `s3-m3-l3` line 4). The idiom names the change at its first two uses in
`s3-m3-l1` (lines 39 and 67), and the check questions keep the short form, which reads clearly after
those two lines. «فراتحلیل» is explained where it first appears (`s3-m2-l1` line 28). The longer
sentence there still holds every number and the right footnote.

Each right answer still follows from its lesson. `s3-m1-l3` question 1 now explains «تغییر» without the
collision. In `s3-m3-l2`, Lina's «قدم بعدی‌ام را از قبل انتخاب کرده‌ام» matches line 48 ("chose the third
sentence before she spoke"). Lines 77 and 93 rightly keep «یک قدم بعدی دارم». `s3-m3-l3` question 2 and
`s3-m4-l3` question 5 read correctly with the new wording.

YAML: the front matter of all 12 lessons parses (checked with the `yaml` package). The summary of
`s3-m3-l3` is now a quoted string. It reads as the English does, and its colon and guillemets come
through intact.

Safety: the fixed sentences under `## Get help` match `docs/help-wording.md` byte for byte (tool
check). Each appears once, in every lesson, in the English order. There is no digit under any `## Get
help`. The opening block of `s3-m4-l1` is unchanged: first, before the guess, four sentences, complete.
The crisis and chatbot sentences are unchanged and correct: `s3-m2-l2` line 48, where «محدود و
غیرقابل پیش‌بینی» describes the chatbots' ability; line 111; Try it step 2; and `s3-m2-l3` question 3.

`node scripts/check.mjs --course s3 --translations`: 0 errors, 0 warnings, 14 notes, none about `fa`.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| s3-m1-l1 | pass | none |
| s3-m1-l2 | fail | Staying reachable: «تا پایان این ماه» reads as the calendar month, not the end of Nadia's break |
| s3-m1-l3 | pass | none |
| s3-m2-l1 | pass | none |
| s3-m2-l2 | pass | none |
| s3-m2-l3 | pass | none |
| s3-m3-l1 | pass | none |
| s3-m3-l2 | pass | none |
| s3-m3-l3 | pass | none |
| s3-m4-l1 | pass | none |
| s3-m4-l2 | pass | none |
| s3-m4-l3 | pass | none |

## s3-m1-l2

- (line 62) «… و به خواهرش می‌گوید که تا پایان این ماه، هر وقت کارش داشت، به او زنگ بزند.» English: "and she tells her sister to call her until then". The wording comes from my round 1 file and is my error. «این ماه» first reads as the current calendar month. Nadia's month of break need not end with it, so the sister's calls could stop before the break does. "Then" is the last day of the break, which the same sentence has just named. **Write:** …، و به خواهرش می‌گوید که تا روز آخر وقفه، هر وقت کارش داشت، به او زنگ بزند.
