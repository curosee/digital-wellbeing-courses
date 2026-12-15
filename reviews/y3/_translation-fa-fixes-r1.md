# y3: Persian fixes after the language check, round 1

Applied from `reviews/y3/_language-fa-r1.md`, with the checker's wording. Only `translations/fa/y3/` changed (`course.yml` and eleven lessons; `y3-m2-l3` and `y3-m3-l3` needed nothing). No name and no person changed. The fixed sentences under `## Get help` are untouched, no digit was added there, and no `##` heading moved: the five help-first lessons still open with their complete block. In `y3-m1-l2` the opening block keeps four sentences of its own plus the fixed ones.

`node scripts/check.mjs --course y3 --translations`: 0 errors, 0 warnings, 3 notes (all `card.abstract-cited` on English lessons). No line about `fa`.

## Applied, by lesson

- **course.yml:** «یا در آن همه به تو حمله می‌کنند» → «یا در آن به تو حمله می‌کنند», in the module y3-m2 summary and in the description (same words).
- **y3-m1-l1:** «در درس آخر دوره» (final lesson of the course); count line «از یک قرار یا یک گروه کنار گذاشته می‌شوم»; count line «در یک گروه به من حمله می‌کنند»; screenshot rule «هرگز اسکرین‌شات نگیر، کپی نکن و برای کسی فوروارد نکن».
- **y3-m1-l2:** «یکی از بچه‌های فامیل که بزرگسال است» for "a cousin"; Get help first sentence joined with «، و» (imperative kept, ruling); summary «ولی یک «نه»ی کوتاه این کار را نمی‌کند».
- **y3-m1-l3:** followers row «خیلی از حساب‌ها مال کسانی است که هرگز ندیده‌ام»; goal «و برای هر تنظیم تازه یکی از ادامه، تغییر یا کنار گذاشتن را علامت بزنید»; «و گروهی که در آن به تو حمله می‌کنند». Also the takeaway, which had the same collision («ادامه، تغییر یا کنار گذاشتن هر تغییر»): now «هر تنظیم تازه», the checker's term.
- **y3-m2-l1:** «قرار» for "plan" in the title, line 78 and the `**If:**` line; «دربارهٔ گروهی است که در آن به یک نفر حمله می‌کنند»; «و لازم نیست تنهایی حلش کنی».
- **y3-m2-l2:** «در صفحه‌های راهنمای اپلیکیشن دنبال «گزارش» یا Report بگرد» (ruling); «امروز می‌خواهیم معلمت را خصوصی ببینیم»; check question 3 «در یک گروه به دوستت حمله می‌کنند».
- **y3-m3-l1:** «سؤالی با «چطور» یا «چه» است» (Lesson) and «سؤالی با «چطور» یا «چه» باشد» (Try it); «(motivational interviewing)» dropped. Re-checked against the corrected rule: the guess answer, Leo's question, the plan line and check answer 1 all contain «چطور» or «چه»; the wrong options («چرا…», a yes/no guess) do not.
- **y3-m3-l2:** «فکرها و احساس‌های یک دوست دربارهٔ خودکشی».
- **y3-m4-l1:** summary «و این زمان برای آدم‌های مختلف از چند روز تا نزدیک یک سال بود» (the body, figure and check question give the number as ۳۳۵ روز and need no change; "most of a year" occurs only in the summary); «ببین چرا»; «که نویسندگانش آن‌ها را هنوز قطعی نمی‌دانند».
- **y3-m4-l2:** «جمله‌ای که کارساز است پیشنهاد را تکرار می‌کند»; «یا بعد از یک پیشنهاد به تو حمله می‌کنند».
- **y3-m4-l3:** count line «در یک گروه به من حمله می‌کنند» (table, list, Yasaman's paragraph); «از یک قرار یا یک گروه کنار گذاشته می‌شوم» (table, list), the same line as `y3-m1-l1`; «ببین چرا، یک چیز را تغییر بده، و در فرصت بعدی دوباره شروع کن».

## Not applied, and why

- **y3-m4-l1, «شرایط» for "set-up":** the checker allows it to stay and asks for alignment only if the team wants one term across the pathway. Kept.
- **«برنامه» left where it is a verb phrase:** `y3-m1-l3` «برنامه‌ای که بدون تو چیده می‌شود» and `y3-m2-l1` guess «برنامه‌اش را چیده بودند» read as "planned" (not "app") and the checker did not list them. Kept.
