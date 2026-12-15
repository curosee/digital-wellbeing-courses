# p1: language check fa, round 2

I checked the lessons after the editor applied round 1 (`_translation-fa-fixes-r1.md`). Each
changed sentence was read again in its paragraph, beside the English.
`node scripts/check.mjs --course p1 --translations` reports 0 errors and no line for `fa`.

Safety and facts first:

- The fixed help sentences are still word for word those of `docs/help-wording.md`. The danger
  sentence is in all 13 lessons, and the self-harm sentence is in the same 6 lessons as the
  English.
- The footnote marks, the internal links, and the number and order of the options with `[x]`
  match the English in every lesson.
- No correction changed a number, a year, a body or a right answer. The new answer in m2-l1
  question 3 is the doctor rule word for word.

The round 1 findings are resolved in every place:

- **Doctor rule.** «خواب، درس و مدرسه، رابطه با دوستان یا حال روحی» stands in all 10 places:
  m1-l2:116, m1-l3:64, 77, 118, m1-l4:106, m2-l1:90, m2-l2:113, m2-l3:115, m4-l2:121 and
  m4-l3:134. It is also in the m1-l3 question list (line 62). «مدرسه، رابطه» without «درس و» is
  left nowhere.
- **"We would".** These sentences now state our view or speak in the present:
  - «ما پیشنهاد می‌کنیم یک قدم زودتر شروع کنید» (m1-l2)
  - «به نظر ما بهتر است دیگر دنبال آن یک عددِ درست نگردید» (m2-l1)
  - «این درس پیشنهاد می‌کند اول به کدام‌یک نگاه کنید؟» and «ما پیشنهاد می‌کنیم پیش از تیتر، به
    خود سام نگاه کنید» (m2-l2)
  - «دوست دارد چه چیزی را امتحان کند» three times (m2-l2)
  - «اگر به رضا بود، … می‌نوشت» and «جواب شما در «محتوا» این است» (m2-l3)
  - the teen sentence in m1-l1

  No «می‌کردیم», «نمی‌گشتیم», «امتحان می‌کرد», «او می‌نوشت» or «شما می‌نوشتید» is left.
- **«تمرین‌های خانه … سه تمرین اول»** is in course.yml and m1-l1. «کارهای خانه» is left nowhere.
- **Other round 1 findings.** «نقشهٔ صفحه‌نمایش‌های خانه‌تان», «جاافتاده» (now «از قلم افتاده»),
  «انتقاد از خودش بداند», «سه لحظه که نوشتید، بس است» and «اطلاعیهٔ خبری» are fixed. The
  Minor points are applied as written.

No correction breaks agreement or meaning around it. I read again the passages around each
change: «که سرگرم» in m1-l2, the WHO and APA paragraph in m1-l3, the new «انجمن پزشکان کودکان»
in five places of m2-l1, and the 2021 and 2025 reviews in m3-l1. In m1-l2 «آسان است که از
محدودیت شروع کنیم» is now followed by «ما پیشنهاد می‌کنیم … شروع کنید». The general "we" before
"we suggest you" is natural Persian, so it stays.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| p1-m1-l1 | pass | None |
| p1-m1-l2 | pass | None |
| p1-m1-l3 | pass | None |
| p1-m1-l4 | pass | None |
| p1-m2-l1 | pass | None |
| p1-m2-l2 | pass | None |
| p1-m2-l3 | pass | None |
| p1-m3-l1 | pass | None |
| p1-m3-l2 | pass | None |
| p1-m3-l3 | pass | None |
| p1-m4-l1 | pass | None |
| p1-m4-l2 | pass | Minor only |
| p1-m4-l3 | pass | Minor only |

## p1-m4-l2

- Minor: (line 64) "یک مرور در سال ۲۰۱۶، ۱۳۸ کارآزمایی دربارهٔ هدف‌های سلامت مثل وزن و ورزش را با هم ترکیب کرد." This has two numbers side by side, as m3-l1 had. I missed it in round 1. **Write:** «در مروری از سال ۲۰۱۶، پژوهشگران ۱۳۸ کارآزمایی دربارهٔ هدف‌های سلامت مثل وزن و ورزش را با هم ترکیب کردند.»

## p1-m4-l3

- Minor: (line 54) "یک روال برای تمام کردن صفحه‌نمایش می‌سازید". This is my own round 1 wording. «تمام کردن صفحه‌نمایش» reads as finishing the screen itself. **Write:** «آنجا، با شروع از همین لحظه، یک توافق می‌نویسید، دستگاه‌ها را تنظیم می‌کنید و روالی برای پایان دادن به وقت صفحه‌نمایش می‌سازید.»
