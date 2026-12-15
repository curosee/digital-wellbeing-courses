# p1: fa fixes after language check, round 1

Applied from `reviews/p1/_language-fa-r1.md`. Every **Write:** and every Minor point is applied, with
the Persian copied from the checker's file. The fixed sentences under `## Get help` are untouched.
`node scripts/check.mjs --course p1 --translations`: 0 errors, 0 warnings, no line for `fa`.

The doctor rule now reads «خواب، درس و مدرسه، رابطه با دوستان یا حال روحی» in all 10 places
(m1-l2, m1-l3 ×3, m1-l4, m2-l1, m2-l2, m2-l3, m4-l2, m4-l3). `course.yml` has no doctor rule.

| File | Applied |
| --- | --- |
| course.yml | «تمرین‌های خانه … سه تمرین اول»; m4-l2 description «نقشهٔ صفحه‌نمایش‌های خانه‌تان» |
| p1-m1-l1 | «تمرین‌های خانه … سه تمرین اول»; «از خودش»; «بدقلقی»; «آزمایش» ×2; teen stop in If that fails |
| p1-m1-l2 | «ما پیشنهاد می‌کنیم یک قدم زودتر شروع کنید»; doctor rule; «که سرگرم»; «دست نگه دارید»; «اطلاعیهٔ خبری»; «نگران می‌کنند» |
| p1-m1-l3 | doctor rule ×3 (64, 77, 118); APA sign «ادامهٔ استفاده با اینکه نوجوان خودش می‌خواهد دست بکشد»; «با همان انصافی … رعایت شد»; «درس و مدرسه» in question 3 of the guide |
| p1-m1-l4 | doctor rule; «کِی درِ اتاق بسته شد، کِی باز شد» |
| p1-m2-l1 | «به نظر ما بهتر است دیگر دنبال آن یک عددِ درست نگردید»; doctor rule in question 3; «انجمن پزشکان کودکان» ×4 and «انجمن پزشکان کودکان کانادا» (line 48); «(سال در خود سند چاپ نشده است)» |
| p1-m2-l2 | guess question; «ما پیشنهاد می‌کنیم پیش از تیتر، به خود سام نگاه کنید»; «دوست دارد چه چیزی را امتحان کند» ×3 (63, 74, 95); 3-hour study sentence; Then question; question 4 answer; doctor rule |
| p1-m2-l3 | «اگر به رضا بود، … می‌نوشت «هیچ»»; question 3 stem; doctor rule; «می‌نویسد»; «دو درس گذشته» |
| p1-m3-l1 | «سه لحظه که نوشتید، بس است»; goal «وقتتان با فرزندتان را قطع کرد»; 2021 and 2025 reviews with «پژوهشگران» |
| p1-m3-l2 | «شکلش درست مثل …»; «به‌ندرت»; «سکوت باعث می‌شود دست کشیدنتان دیده نشود» |
| p1-m3-l3 | «جهتش را» |
| p1-m4-l1 | «انتقاد از خودش بداند»; «روی برگه‌اش»; «خانهٔ خودم را روی نقشه می‌آورم»; 2020 review sentence |
| p1-m4-l2 | summary «نقشهٔ صفحه‌نمایش‌های خانه‌تان»; «پژوهش‌هایی که احتمالاً از قلم افتاده بودند»; doctor rule |
| p1-m4-l3 | doctor rule; «نقشه کشیدن»; «یک روال برای تمام کردن صفحه‌نمایش»; «نقشه‌ای از صفحه‌نمایش‌های خانه‌تان»; table row «وقتتان با فرزندتان را قطع کرد» |

## Not applied

Nothing. No correction broke a format rule or said something the English does not.

Left as it is, not raised by the checker: m4-l2 line 64 «یک مرور در سال ۲۰۱۶، ۱۳۸ کارآزمایی …»
has the same two numbers side by side that the checker fixed in m3-l1. For the next round.

Round 2 (`_language-fa-r2.md`): both Minor points applied as written, m4-l2 line 64 (2016 review with «پژوهشگران») and m4-l3 line 54 («روالی برای پایان دادن به وقت صفحه‌نمایش»); check 0 errors, 0 warnings.
