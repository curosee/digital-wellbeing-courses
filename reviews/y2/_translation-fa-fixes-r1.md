# y2: fa fixes after language check, round 1

Applied from `_language-fa-r1.md`, with the checker's wording, including its settings rulings. Safety first: `y2-m4-l2` now gives the instruction «منتظر پایان این هفته نمان، و دوازده ماه هم صبر نکن.» (under `## Get help`, «دوازده ماه» in words). Unchanged as ruled: the fixed sentences under `## Get help` (no digit there), the opening help block of `y2-m4-l1` (in its place, complete), every name and person, the weekdays, the counts, Android «مزاحم نشوید», YouTube «علاقه‌مند نیستم» and «سابقهٔ تماشا», and in `y2-m2-l3` the sentence about the test call in the first lesson of the module and the `source_hash`. `course.yml` passed and was not touched.

Settings names: the iPhone menu occurs only in `y2-m1-l1` (checked with grep across the course); it now gives the English in Latin once with the Persian beside it. Instagram's and TikTok's "Not Interested" is given once each in Latin beside «علاقه‌مند نیستم» (`y2-m3-l1`), and the general term stays elsewhere. No Persian comma stands between two Latin words in the new text, so no right-to-left mark was needed; each Latin run is bounded by Persian words or brackets and displays in order.

`node scripts/check.mjs --course y2 --translations`: 0 errors, 0 warnings, 12 notes (all on the English files); no line for `fa`.

## Applied

- y2-m1-l1: Scheduled Summary (خلاصهٔ زمان‌بندی‌شده), Settings (تنظیمات), Notifications (اعلان‌ها); figure label «اعلان‌ها تا ۷:۳۰ می‌مانند. زنگ ساعت و تماس خانه صدا دارند.» (58 characters, counted); Minor «یا هرگز»; Minor alt «هر وقت که باشد به صدا درمی‌آیند».
- y2-m1-l2: «گروهی که در آن همه به یک نفر حمله می‌کنند»; Minor «بچه‌های فامیل»; Minor «با جواب اول، … از دست می‌دهی» and «با روشن کردن دوبارهٔ گروه، … از دست می‌دهی»; Minor alt «نزدیک «همین حالا»… در سر دیگر خط».
- y2-m1-l3: «آن‌قدر خسته‌ای که نمی‌توانی تصمیم بگیری» (summary and Lesson); English search words for English menus (Limit, Timer, Grey, Gray, Colour, Color).
- y2-m2-l1: «پس از رفتن به رختخواب»; Minor «از هم‌اتاقی‌ات بپرس»; Minor «خودم گوشی را می‌برم و سر جایش می‌گذارم».
- y2-m2-l2: «دیدن ساعت» and «یک ساعت رومیزی».
- y2-m2-l3: Minor «در آن نیم ساعت»; Minor «خودت گوشی را سر جایش ببری».
- y2-m3-l1: «که آیا چند ثانیه‌ای»; Instagram and TikTok Not Interested («علاقه‌مند نیستم»); YouTube «این کانال توصیه نشود» (footnote marks in place); Minor «هدف این است که پست‌های بد کمتر شوند».
- y2-m3-l2: «سازمان Common Sense Media، یک گروه مدافع در آمریکا،» (the paragraph now opens in Persian); Minor «اینکه حالت خیلی بد است، می‌ترسی یا به خودت آسیب می‌زنی».
- y2-m3-l3: «یکی‌یکی نگاه می‌کند» and «یکی‌یکی نگاه کن».
- y2-m4-l1: Minor «با هم می‌نویسد» (check option only; the help block untouched).
- y2-m4-l2: «نمان … صبر نکن»; Minor «وقتی قاعده شکست»; Minor «یک ساعت مشخص از روز».
- y2-m4-l3: «ساعت دیرتری»; Minor «تحقیق درس تاریخ».

## Not applied, and why

- Nothing. Every **Write:** and every Minor point was applied as written.
