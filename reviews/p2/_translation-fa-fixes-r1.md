# p2: fa fixes after language check, round 1

Applied from `_language-fa-r1.md`, with its six rulings: «پسرخالهٔ الیاس» stays (ruling 1); «جلسهٔ بازبینی» stays (ruling 3); «خیلی غمگین» stays beside «نگران» in m4-l1 (ruling 4); the 18:30 dinner and the Saturday week stay (rulings 5, 6). Safety first: «از فرد دیگری که آنجاست» in both places where the English "another person there" occurs (m1-l2, m1-l3), with the same words. The whole course was searched afterwards: no «در همان خانه», «دست‌نوشته», «بخت», «هنوز انجام نشده», «سر ساعتِ مقرر», «شش چیز» or «خیلی غمگین» in m4-l2 is left. No name or person changed. The fixed sentences under `## Get help` are byte for byte as in `docs/help-wording.md`, and no digit stands under `## Get help` (outside link paths). Only `translations/fa/p2/` was touched.

`node scripts/check.mjs --course p2 --translations`: 0 errors, 0 warnings, no line about `fa` (13 notes on English source cards).

## Applied

- course.yml: "set-up" as «مورد»: «شش مورد را در خانه راه می‌اندازید، یکی پس از دیگری.» and «… یکی از این شش مورد را دارد.» (ruling 2).
- p2-m1-l1: «که ما متن نویسندگانش را پیش از چاپ در مجله خواندیم» for "the authors' manuscript" (the English text says "manuscript" only, the footnote "accepted manuscript"; the checker's wording names neither, so nothing is added); Minor summary «شش موردی را هم که در خانه راه می‌اندازید می‌شمارید: نخستین شمارش این دوره.», guess option «… که ساعت‌ها بازی کردن چه اثری روی بچه‌ها دارد.», «یکی از شش موردِ این دوره», «بعد قانونِ مربوط به لحظه‌ای را بردارید که در دورهٔ اول روی خطتان نوشتید.»
- p2-m1-l2: «اگر کسی در خانه از فرد دیگری که آنجاست می‌ترسد» (safety); Minor link text «توافق‌نامهٔ رسانه‌ای خانواده، نسخهٔ خالی».
- p2-m1-l3: «اگر کسی در خانه از فرد دیگری که آنجاست می‌ترسد» (safety, same words as m1-l2).
- p2-m2-l1: Minor «لوت‌باکس» یا جعبهٔ جایزهٔ تصادفی; the tool named as the site names it, «برنامه، بازی و سریال مناسب سن». «پسرخاله» kept (ruling 1).
- p2-m2-l2: Minor «تبلت مشترک برای کدام‌یک کمتر مناسب است؟», «اما با خاموش بودنش در شب نه».
- p2-m2-l3: «که ما متن نویسندگانش را پیش از چاپ در مجله خواندیم». Checked against the English footnote: it says "the authors' manuscript of 7 March 2022", not "accepted", so no word for "accepted" is written.
- p2-m3-l2: Minor: the English name in parentheses dropped.
- p2-m4-l1: Minor «در یک ساعتِ آخرِ پیش از خواب», «در یک ساعتِ پیش از وقت خواب», «پس نه می‌دانیم که نور بی‌ضرر است، و نه ثابت شده که نور ضرر دارد.»
- p2-m4-l2: the odds ratio in the checker's wording («نسبت شانس» … «پس این عدد نمی‌گوید که ۱٫۷۹ برابر کودکان کم می‌خوابیدند.»; the check questions and Takeaway carry no number); «و هم اینکه کارآزمایی‌ای سراغ نداریم» for "the missing trial", matching the right answer «کارآزمایی‌ای سراغ ندارم»; the night exception «حالش خیلی بد است/بود» at all five places (lines 30, 70, 105, 115 twice; the check question's explanation included, the Takeaway has none); Minor «تا ساعتِ مقرر خودشان» (lines 54, 75), «مهلت یک ساعت دیرتر است», «مهلت را یک ساعت عقب می‌اندازیم».
- p2-m4-l3: Minor «امشب شش موردی را که در خانه راه انداخته‌اید دوباره می‌شمارید.», «از عهدهٔ آن‌ها برنمی‌آیند»; ruling 2 «چیز» → «مورد» at lines 18, 43 (heading), 47, 49.

## Beyond the listed lines (errors I can name)

- p2-m4-l3 goal: «شش موردتان» stood alone, as the guess did (ruling 2): now «شش موردی را که در خانه راه انداخته‌اید دوباره بشمارید، …».
- p2-m4-l2 Try it step 3: «سر ساعت توافق کنید» reads as "agree on the dot" (the idiom «سر ساعت»): now «دربارهٔ ساعت توافق کنید» for "Agree on the hour".

## Not applied, and why

- Nothing refused. One note for the editor: in p2-m4-l2 the checker's gloss of «شانس» and the sentence «پس این عدد نمی‌گوید که ۱٫۷۹ برابر کودکان …» are not word for word in the English ("The review gives the odds as 1.79 times as high"). They explain the English term "odds", add no number or finding, and match what the fr, es and ar fixes wrote, so they were applied.
- The site title «توافق‌نامه‌ی رسانه‌ای خانواده (خالی)» writes «‌ی» where other titles write «هٔ» (checker's note for the site, outside this repo).
