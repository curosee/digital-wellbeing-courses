# p2: language check fa, round 2

I checked the course after the editor applied round 1 (`_translation-fa-fixes-r1.md`). I read each changed sentence again in its paragraph, beside the English.

Since round 1, only one English file changed: `p2-m4-l2`, where the 1.79 sentence now has its second half. Every `source_hash` matches its English file. `node scripts/check.mjs --course p2 --translations` gives 0 errors, 0 warnings and no line about `fa`.

## Safety first

I checked these with a tool in all 12 lessons.

- **Fixed sentences.** Under `## Get help`, the danger sentence and the parent's sentence match `docs/help-wording.md` byte for byte. Each stands once.
- **Digits.** No digit stands under `## Get help`, outside link paths.
- **Doctor rule.** It is p1's sentence word for word in every lesson: «لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک فرزندتان مشورت کنید». No condition of frequency is added.
- **Device in a child's hands.** No adult takes a device from a child's hands, and the wording is unchanged where it occurs.
- **A teenager's own phone.** «هرگز روی گوشیِ خودِ نوجوان» and «گوشی‌اش را خاموش نکنید و اینترنت را قطع نکنید» still stand in m3-l1.
- **Night exception.** It now reads «حالش خیلی بد است/بود» in all five places of m4-l2 (lines 30, 70, 105, and twice in 115), the check-question explanation among them. It keeps «هر ساعتی که باشد», «بدون اجازه» and «تا کمک بخواهد یا با کسی که به او اعتماد دارد تماس بگیرد».
- **Help from outside.** m1-l2 (line 56) and m1-l3 (line 79) now say, in the same words, «اگر کسی در خانه از فرد دیگری که آنجاست می‌ترسد … اول از بیرون از خانواده کمک بگیرید».

## Round 1 findings

Each one is resolved in every place it occurred. A search of the whole course finds none of these left:

- «در همان خانه»
- «دست‌نوشته»
- «بخت»
- «هنوز انجام نشده»
- «سر ساعت»
- «شش چیز»
- «غنیمت»
- «ابزار پیشنهاد محتوا»
- the Latin method name
- «خیلی غمگین» in m4-l2

«خیلی غمگین» stays only in m4-l1, line 117, beside «نگران», as ruled.

- **Manuscript.** «متن نویسندگانش را پیش از چاپ در مجله» (m1-l1, m2-l3) fits both sources: the "accepted manuscript" of m1-l1 and the "manuscript of 7 March 2022" of m2-l3. It adds nothing.
- **The missing trial.** «و هم اینکه کارآزمایی‌ای سراغ نداریم» (m4-l2, line 91) now matches the right answer, «کارآزمایی‌ای سراغ ندارم».
- **"Set-up" as «مورد».** It is consistent in course.yml, m1-l1 and m4-l3. Where «مورد» stands alone, it now carries «که در خانه راه انداخته‌اید». The editor's extra change to the m4-l3 goal reads well. So does «دربارهٔ ساعت توافق کنید» (m4-l2, line 74).
- **Ambiguous «ساعت».** «مهلت» (m4-l2, lines 60 and 82) and «در یک ساعتِ … پیش از خواب» (m4-l1, lines 54 and 60) remove it.

## The new 1.79 sentence

This is m4-l2, line 64. English: "The review gives the odds as 1.79 times as high, which is not the same as 1.79 times as many children."

The Persian gives the measure as an odds ratio and says that 1.79 does not mean 1.79 times as many children: «پس این عدد نمی‌گوید که ۱٫۷۹ برابر کودکان کم می‌خوابیدند». It defines «شانس» correctly. It does not strengthen the link. The sentences before and after (the «بیشتر احتمال داشت» sentence, «ما چکیده‌اش را خواندیم», the one point in time) are intact.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| p2-m1-l1 | pass | None |
| p2-m1-l2 | pass | None |
| p2-m1-l3 | pass | None |
| p2-m2-l1 | pass | None |
| p2-m2-l2 | pass | None |
| p2-m2-l3 | pass | None |
| p2-m3-l1 | pass | None (unchanged) |
| p2-m3-l2 | pass | None |
| p2-m3-l3 | pass | None (unchanged) |
| p2-m4-l1 | pass | None |
| p2-m4-l2 | pass | Minor only |
| p2-m4-l3 | pass | None |

## p2-m4-l2

- Minor: (line 64) «مرور این ارتباط را با «نسبت شانس» نشان می‌دهد، و این نسبت ۱٫۷۹ است.» This is correct. The English, though, says "1.79 times as high", and a parent learns from it that the comparison is with other children. «این نسبت ۱٫۷۹ است» does not say what is compared. A closer version follows the English order, then gives the gloss. **Write:** «مرور می‌گوید «شانسِ» کم خوابیدن در این کودکان ۱٫۷۹ برابر کودکان دیگر بود. این با ۱٫۷۹ برابر بودنِ شمار کودکانی که کم می‌خوابیدند یکی نیست. «شانس» در اینجا یعنی شمار کودکانی که کم می‌خوابیدند در برابر شمار کودکانی که کافی می‌خوابیدند.»
