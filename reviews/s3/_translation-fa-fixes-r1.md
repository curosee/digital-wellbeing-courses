# s3: fa fixes after language check, round 1

Applied from `_language-fa-r1.md`, the safety sentence first. Kept as ruled: the seasons for the months, «دخترخاله», «روال» for a routine and «عادت» for a habit, the label «تغییر», the weekdays, both scenes as in the English, every name and person. The fixed sentences under `## Get help` and the opening help block of `s3-m4-l1` were not touched (it stays first and complete; no digit under any `## Get help`). `course.yml`: the check gives no point for it, and none of the corrected wordings occurs there; unchanged.

`node scripts/check.mjs --course s3 --translations`: 0 errors, 0 warnings, 14 notes (all `card.abstract-cited` on English source cards); no line about `fa`.

## Per lesson

- s3-m1-l1: goal «چه تعداد از تغییرهایتان» (line 5); «از ۵۸ نفری که چنین درخواستی از آن‌ها شده بود» (44); «از سه تغییرش، دو تغییر پابرجاست.» (68).
- s3-m1-l2 (fail → fixed): safety, line 62, Nadia's sister now calls her for the whole break: «و به خواهرش می‌گوید که تا پایان این ماه، هر وقت کارش داشت، به او زنگ بزند.»; line 32 «یک پژوهش در آلمان اثرها را دیرتر هم سنجید.»
- s3-m1-l3: line 89 «این تغییر به شکل فعلی‌اش دوام نیاورد، … جوابش «تغییر» است.»; line 72, the three labels in quotes.
- s3-m2-l1: «یک فراتحلیل، یعنی تحلیلی که نتایج ۲۷ پژوهش را … با هم ترکیب کرد» (28) and «آن فراتحلیل» (30); "each" removed, «بعد از استفاده» (62).
- s3-m2-l2: «و از او هم پرسشی می‌پرسد» (22); «دو مورد از آن‌ها» (52).
- s3-m3-l1: «پروندهٔ این تغییر را می‌بندد» (39) and «پروندهٔ تغییر را می‌بندد» (67), the check questions keep the short form as ruled; «آن هفتهٔ کار تا دیروقت را پاک کند» (59); «احتمال اینکه کسانی که کوشیدند به مسیر برگردند همان روز دوباره بلغزند کمتر بود.» (35).
- s3-m3-l2: Lina, «شاید. قدم بعدی‌ام را از قبل انتخاب کرده‌ام.» (32). Lines 77 and 93 keep «یک قدم بعدی دارم»: the English has no "already" there.
- s3-m3-l3: summary (4) «… بعد برای آن تغییر یکی از این سه را انتخاب کنید: «ادامه»، «تغییر» یا «کنار گذاشتن».», now in double quotes because the new colon would break the YAML; «محدودیت یک‌ساعته» (26); the smoking sentence as in s3-m3-l1 (52); «اول هفته یا اول ماه» (54); «پنج روزِ نسخهٔ کوچک» (103).
- s3-m4-l1: «… این خانه شب‌ها بی گوشی است.» (110); «قاعده‌ای که آرش خودش بهار برای وقت غذا گذاشته بود کم‌رنگ شده است.» (30).
- s3-m4-l3: «از سه تغییر، دو تغییر پابرجاست» (22); «فکری است که می‌گوید دست بکش» and «روزِ نسخهٔ کوچک یا روزِ شروع دوباره» (32, 37); question 5 as written by the checker (111).
- s3-m2-l3, s3-m4-l2: no point; unchanged.

## Same wording carried to other places

- s3-m3-l3 line 64: «دو روز کوچک» → «دو روزِ نسخهٔ کوچک», the same "reduced day" wording as line 103 and s3-m4-l3.
- s3-m3-l3 line 58: the three labels in quotes («ادامه»، «تغییر» یا «کنار گذاشتن»), as in s3-m1-l3 line 72.

## Not applied

Nothing. Note for a reader of line 62 of s3-m1-l2: «هر وقت کارش داشت» ("whenever she needs her") is the checker's wording; it makes "until then" read as a standing arrangement for the whole break and adds no condition beyond it. The other Persian "keep, adjust or drop" sentences (s3-m1-l3 summary and goal, s3-m4-l2 goal) were left as they are: the checker found the collision only in s3-m1-l3 line 89 and s3-m3-l3 line 4.
