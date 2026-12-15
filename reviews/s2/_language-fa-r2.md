# s2: language check fa, round 2

The editor applied `reviews/s2/_translation-fa-fixes-r1.md`. I read each changed passage again beside the English, in course.yml, s2-m1-l1, s2-m1-l2, s2-m1-l3, s2-m2-l2, s2-m2-l3, s2-m3-l2, s2-m4-l1 and s2-m4-l3, and ran the round 1 scripts on all twelve lessons once more. `node scripts/check.mjs --course s2 --translations` prints no line about `fa`: 0 errors, 0 warnings, and 7 notes `card.abstract-cited` on the English files.

## What the scripts and the reading confirm

**Help sentences.** The danger sentence and the sentence for an adult about themselves are byte-identical to `docs/help-wording.md`. Each appears once, under `## Get help`, in all 12 lessons. No `## Get help` has a digit in its text. The only digits there are in the link path `s2-m1-l1`, as in the English.

**Safety.** These sentences still stand, and each is still an instruction:
- the test before the first night («پیش از شب اول بیازماییدش», s2-m3-l2), and its repeat before night one (s2-m3-l3);
- when on call or caring for someone, the phone stays loud ("the phone stays loud" appears twice in s2-m3-l2);
- in both cases, talk to a doctor (s2-m2-l1);
- the help rule of s2-m1-l1, with no duration and no frequency.

**Numbers and footnotes.** Every number in every table, figure, dialogue and question matches the English. The only extra is «۹» for Lina's tally, which is intended. The footnote marks are the same and in the same order.

**Round 1 findings, all resolved wherever they occurred:**
- s2-m4-l3: the time now reads «بعد از ساعت ده شب».
- s2-m4-l1, question 3: «آن را به یک پیشنهاد تبدیل می‌کند».
- s2-m1-l3: «همان روزی … که رسیدند» is fixed in the lesson and in question 1. The right answer, «کارهای همان روز», and its explanation still follow from it.
- Setting names:
  - iPhone: Scheduled Summary, Settings and Notifications (s2-m1-l1), and Focus (s2-m3-l2).
  - Android: «حالت وقت خواب» and «تماس‌گیرندگان تکراری», the latter at both places.
  - Other apps: Playback settings (s2-m2-l2).
- None of the old wording is left (I searched for each phrase).
- The general term «حالت خواب», defined at first use, is used the same way everywhere.

**Grey-screen list (s2-m2-l3).** An RLM (U+200F) follows «،» after Grey and after Grayscale, and nowhere else. Each Persian comma therefore takes the paragraph's direction, and the line displays in reading order:

Grey، Greyscale یا Grayscale، Colour Filters یا Color Filters، و در منوی فارسی…

There are no other invisible direction marks in the course.

**Editor's choices.** «از اول پاییز» works for readers in Iran and Afghanistan, and the month is a scene detail, not a taught fact. The next-course title «تغییرهایتان را نگه دارید» reads well. The Persian s3 must carry it.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| s2-m1-l1 | pass | None |
| s2-m1-l2 | pass | None |
| s2-m1-l3 | pass | None |
| s2-m2-l1 | pass | None |
| s2-m2-l2 | pass | None |
| s2-m2-l3 | pass | None |
| s2-m3-l1 | pass | None |
| s2-m3-l2 | pass | None |
| s2-m3-l3 | pass | None |
| s2-m4-l1 | pass | None |
| s2-m4-l2 | pass | None |
| s2-m4-l3 | fail | «تماس‌ها با زنگ», the problem fixed in the takeaway of s2-m1-l1, is still in the set-up table |

## s2-m4-l3

- (line 42) «نوبت‌ها در زمان‌های ثابت، تماس‌ها با زنگ، یک تماس آزموده‌شده». The English is "Batches at set times, calls ringing, a tested call". This is the same unidiomatic «با زنگ» ("with a ring") that round 1 corrected in s2-m1-l1. I missed this occurrence in round 1. **Write:** «نوبت‌ها در زمان‌های ثابت، تماس‌هایی که همچنان زنگ می‌خورند، یک تماس آزموده‌شده»
