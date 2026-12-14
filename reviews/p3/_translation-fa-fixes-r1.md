# p3: translation fixes fa, round 1

Applied from `reviews/p3/_language-fa-r1.md`. Files touched: 12 lessons in `translations/fa/p3/lessons/` (`course.yml` and `p3-m4-l3` had no finding). The rulings stand: «هیچ‌کس نباید…», «از طرف من هیچ دردسری برایت پیش نمی‌آید», «اول / اول؟», step 4 of the scale and «کارت» for the three cards are unchanged. No name, person or weekday changed. Nothing under `## Get help` was changed except the two "seems very low" sentences, which are not fixed sentences; the fixed sentences, the opening help block of `p3-m2-l2` and the four exceptions are untouched, and no digit stands under `## Get help`.

## Applied

- p3-m1-l1: «رو به راه» → «روبه‌راه» (lesson text and the figure, 2 places).
- p3-m1-l2: «ساعت ۲۳:۵۰ است، شبی که فردایش مدرسه است.»
- p3-m1-l3: «فیلم با بچه‌های فامیل بهترین قسمتش بود.» (the only place "cousins" occurs).
- p3-m2-l1: «و بقیه هم به آن خندیده‌اند.»; alt «محروم شدن از یک پلتفرم، ۱۵.»; «یا خیلی غمگین به نظر می‌رسد».
- p3-m2-l2: «گوشی‌اش را در دست دارد، و خودش می‌لرزد.»
- p3-m2-l3: caption «… ستون دیگر، همان پژوهش انجام‌شده در چین که بالاتر آمد.»; «یا خیلی غمگین به نظر می‌رسد».
- p3-m2-l4: «بعد از هر کارت، پشتش بنویسید: روز، و یک کلمه: …»; «۶۸٪ از جوانان گفتند».
- p3-m3-l1: «مسعود چهار شیفت تا دیروقت کار کرده است».
- p3-m3-l2: «… یکدست‌تر بودند تا برای وقت صفحه‌نمایش.»; «بی‌آنکه» twice in the summary.
- p3-m3-l3: «از چهار شب، هیچ شبی.»; «در برابر هیچ شبی در هفتهٔ پیش».
- p3-m4-l1: «در همین پژوهش، اینکه والدین …» (Geurts); «اگر این شب‌ها به خوابت یا درس و مدرسه‌ات لطمه بزند، …»; caption «شب‌هایی که لیلا فردایش مدرسه دارد روی پلهٔ ۱ است.»; table row «شب‌هایی که فردایش مدرسه است، تا وقتی گوشی به جای شبش برود».
- p3-m4-l2: «۹ علامت … ۹ بار …» (the only "nine" in the course); «شب‌هایی را که فردایش مدرسه دارد» (Your guess) and «شب‌هایی که فردایش مدرسه است مال خود لیلاست» (lesson).

Searched the whole course after the edits: no «شب مدرسه» / «شب‌های مدرسه», no «نه تا» / «نه بار» for nine, no «خاله‌زاده», no «بی آنکه». The other «نه» in the course are negations ("no").

## Not applied

None.

## Check

`node scripts/check.mjs --course p3 --translations`: 0 errors, 0 warnings; the 5 notes are `card.abstract-cited` on the English files. No line about `fa`.
