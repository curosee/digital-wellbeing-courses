# s2: fa fixes after language check r1

The corrections come from `reviews/s2/_language-fa-r1.md`. Every **Write:** and every Minor point uses the checker's wording, with the footnote marks kept in their sentences. Only `translations/fa/s2/` changed.

## Applied

- course.yml: m3 challenge description: «…ساعت رفتن به رختخواب را یادداشت کنید، و به اینکه چقدر احساس می‌کنید استراحت کرده‌اید از ۰ تا ۱۰ نمره بدهید.»
- s2-m1-l1: iPhone path «Scheduled Summary (خلاصهٔ زمان‌بندی‌شده) … Settings (تنظیمات) و بعد Notifications (اعلان‌ها)». Takeaway «بگذارید تماس‌ها همچنان زنگ بخورند». Minor: «یا هرگز». «بی‌صدا» is unchanged.
- s2-m1-l2: Minor: «سر کار هستم.»
- s2-m1-l3: «هر دو دربارهٔ کاری در همان روزی بودند که رسیدند» in the lesson (line 40) and in question 1 (line 75). The right answer, a call for same-day matters, still follows from it.
- s2-m2-l2: «در بخش Playback settings (تنظیمات پخش) در وب‌سایت». «پیمایش خودکار» is unchanged.
- s2-m2-l3: grey-screen words: «در منوی انگلیسی Grey، Greyscale یا Grayscale، Colour Filters یا Color Filters، و در منوی فارسی واژه‌ای مثل «خاکستری» یا «فیلتر رنگ».» A right-to-left mark (U+200F) follows the two Persian commas that stand between Latin words, so that the list displays in reading order. Explanation of question: «عدد هر روز به‌تنهایی…».
- s2-m3-l2: «حالت وقت خواب» (Android) and «Focus (حالت تمرکز)» (iPhone). Minor: «تماس‌گیرندگان تکراری» at lines 34 and 69. Minor: «چون در جایی که می‌خوابید».
- s2-m4-l1: question 3 «چه چیزی آن را به یک پیشنهاد تبدیل می‌کند، و نه یک اعلام؟». Minor: «از اول پاییز», so the wording works for readers in Iran and in Afghanistan.
- s2-m4-l3: table «جواب پیام‌هایی که بعد از ساعت ده شب می‌رسند صبح روز بعد می‌آید.» Minor: the next-course title is now «تغییرهایتان را نگه دارید». The Persian s3 must use the same title.

The iPhone settings are now named the same way everywhere: Scheduled Summary, Settings and Notifications in s2-m1-l1, and Focus in s2-m3-l2. No other lesson, table, plan line or question names an iPhone menu. The general «حالت خواب», defined at first use, and «حالت شب» (night mode, s2-m3-l1) stay, as the checker ruled.

## Not applied

Nothing. Every correction fits the format and says what the English says.

No name, no person and no weekday was changed. The `## Get help` sentences were not touched.

## Check

`node scripts/check.mjs --course s2 --translations`: 0 errors, 0 warnings, and no line for `fa`. The 7 notes are `card.abstract-cited` on the English files.
