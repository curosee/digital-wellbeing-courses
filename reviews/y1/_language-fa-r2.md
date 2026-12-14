# y1: language check fa, round 2

Checked: the fixes recorded in `reviews/y1/_translation-fa-fixes-r1.md`, in `translations/fa/y1/course.yml` and the 12 lessons, each changed passage read again beside `courses/y1/`. `node scripts/check.mjs --course y1 --translations`: 0 errors, 0 warnings, no line about `fa`.

Safety, checked again with a script against `docs/help-wording.md`: the teen danger sentence is byte for byte exact in all 12 lessons, the teenager's own sentence in the 10 lessons whose English has it, and the friend sentence in `y1-m4-l1`. `y1-m4-l1` still opens with `## Get help`, with its four sentences complete and in the English order, then the danger, own and friend sentences. The four sentences on pictures (`y1-m1-l1` lines 66 and 121, `y1-m4-l1` lines 12 and 67) are unchanged and can be read only one way.

Round 1 findings, each place:
- `y1-m2-l1` line 48: «برای هیچ سنی توافق نکردند که نور صفحه‌نمایش خواب را بدتر می‌کند.» Now one reading only, and it matches `evidence/sources/hartstein-2024.yml` ("did not reach consensus on whether light from screens before bedtime impairs sleep for anyone"). Resolved.
- `y1-m3-l2` line 40: «پدرش آن را علیه پارسا به کار برد». Resolved.
- «نیازمود» in every form: none is left in the course. `y1-m1-l2` caption, `y1-m3-l1` lines 57 (twice), 87 (right answer of question 1) and 90, and `y1-m4-l3` line 118 now say «آزمایش نکرد / نکردند / نکرده است». The right answer of `y1-m3-l1` question 1 still follows from line 57. Resolved.
- «بهتر / مثل قبل / بدتر»: `y1-m2-l2` goal, lines 57 and 72; `y1-m2-l3` goal, lines 28, 45, 54, 72 and 73. No bare «همان» is left as a mark. Later lessons refer back only with «بهتر یا بدتر» (`y1-m3-l1` line 63, `y1-m3-l2`, `y1-m4-l2`, `y1-m4-l3` figure), which still fits both pages. Resolved.
- «نقطهٔ توقف» replaces «جای ایستادن» in `y1-m1-l2` (lines 35, 40, 48, 94, 117) and `y1-m1-l3` (line 12). One new problem in `y1-m1-l2` line 117 (below).
- «شما» to the reader's adult in `y1-m4-l1` lines 77, 96 and 97. Sara keeps «تو» with her aunt. Resolved.
- `y1-m4-l2` line 35 «یک ساعت مشخص از روز»; line 107 keeps «منتظر روز هفتم نمان» under `## Get help`, where digits are not allowed and the English has "day seven" in words. Agreed, and resolved.
- All Minor points are applied as written. Read again in context, each sentence around them still means what the English means.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| y1-m1-l1 | pass | Minor: the goal lost the "your" of "your top three apps" |
| y1-m1-l2 | fail | The takeaway «دو تا نقطهٔ توقف را از بین می‌برند» reads "[they] remove two stopping points" |
| y1-m1-l3 | pass | None |
| y1-m2-l1 | pass | None |
| y1-m2-l2 | pass | None |
| y1-m2-l3 | pass | None |
| y1-m3-l1 | pass | None |
| y1-m3-l2 | pass | None |
| y1-m3-l3 | pass | None |
| y1-m4-l1 | pass | None |
| y1-m4-l2 | pass | None |
| y1-m4-l3 | pass | None |

## y1-m1-l1
- Minor: (line 5) «… سه اپلیکیشن پرکاربرد و نمره‌ای …». English: "your top three apps". Without the possessive, «سه اپلیکیشن پرکاربرد» can read as "three popular apps". My round-1 ruling dropped one possessive too many. **Write:** «حدس خود را از زمان استفادهٔ دیروز از گوشی بنویسید، و بعد جمع کل گزارش گوشی، سه اپلیکیشن پرکاربردتان و نمره‌ای برای اینکه چه مقدار از آن را خودتان انتخاب کردید.»

## y1-m1-l2
- (line 117) «… دو تا نقطهٔ توقف را از بین می‌برند، و چهار تا به تو دلیلی برای برگشتن می‌دهند.» English: "two take away a place to stop, and four give you a reason to come back." Here «دو تا» sits directly before a noun, so it reads as a count of that noun: "[they] remove two stopping points". That breaks the takeaway. Line 35 («دو تای اول») is not affected. **Write:** «فیدها و بازی‌ها با ویژگی‌هایی در جریان می‌مانند که می‌توانی ببینی و نامشان را بگویی: دو تا از آن‌ها نقطهٔ توقف را از بین می‌برند، و چهار تای دیگر به تو دلیلی برای برگشتن می‌دهند.»
