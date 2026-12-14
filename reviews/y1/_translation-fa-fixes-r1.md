# y1: Persian translation fixes, round 1

Applied from `reviews/y1/_language-fa-r1.md`: every **Write:** correction and every Minor point, in
the checker's wording, with one exception (below). Cast unchanged (no name, person, relative or
weekday changed). Fixed sentences under `## Get help` untouched; the help block that opens
`y1-m4-l1` is in its place and complete. No `source_hash` changed (the English did not change).
Rulings kept: goals in the polite plural after the site's lead-in, «پرستار مدرسه».

## Applied

- `course.yml`: module 2 summary «شب‌ها بیدار نگهت می‌دارد»; goal «بزرگسالی را که اگر چیزی در
  اینترنت نگرانتان کند به او می‌گویید».
- `y1-m1-l1`: goal without the needless possessives, as the ruling writes it; «هر روز چقدر با
  گوشی‌اش وقت می‌گذراند».
- `y1-m1-l2`: «نقطهٔ توقف» for "a place to stop" in the body, figure alt and label, question 1 and
  takeaway; «این ارتباط بیش از دو برابرِ ارتباط در بزرگسالان»; caption «آزمایش نکرده است»; the
  sentence on the endless feed, streaks and timed events turned round.
- `y1-m1-l3`: guess «نقطهٔ توقفی نشان نمی‌دهد. بهترین جا برای یک مکث ده‌ثانیه‌ای کجاست؟»; «روی
  یک برگه جدولی با چهار ستون بکش».
- `y1-m2-l1`: «برای هیچ سنی توافق نکردند که نور صفحه‌نمایش خواب را بدتر می‌کند»; «در شبی که
  گوشی را از همه دیرتر کنار گذاشتی»; «بزرگسالان جوان» (2 places); «در طول روز خیلی خسته‌ای».
- `y1-m2-l2`: «بهتر، مثل قبل یا بدتر» in the goal, the lesson and step 2; «حتماً یک ایرادی در من
  هست».
- `y1-m2-l3`: «مثل قبل» for the bare «همان» in the goal, the rule, the table, Leo's count (سینا),
  step 3 and step 4; «روی یک برگه جدولی با هفت سطر و چهار ستون بکش»; «لازم نیست برایش تا روز ۷
  صبر کنی». No later lesson used the bare «همان» as a mark.
- `y1-m3-l1`: «آزمایش نکردند / آزمایش نکرد» for every form of «نیازمودن» (body twice, right answer
  of question 1, its explanation); «سر سفرهٔ خانوادگی … هستند».
- `y1-m3-l2`: «پدرش آن را علیه پارسا به کار برد».
- `y1-m3-l3`: «روی یک برگه جدولی با پنج سطر و سه ستون بکش» (the checker's table correction).
- `y1-m4-l1`: question 2 options in «شما» to the reader's adult; goal «اگر چیزی در اینترنت
  نگرانتان کند», the same wording as the course goal.
- `y1-m4-l2`: «یک ساعت مشخص از روز»; «آزمایش را با موفقیت گذرانده است».
- `y1-m4-l3`: «فقط دو روز چیز زیادی نشان نمی‌دهد»; «هیچ سقفی را آزمایش نکرد».

## Not applied

- `y1-m4-l2` (line 107) «منتظر روز ۷ نمان»: the sentence is under `## Get help`, where the rule
  `help.number` allows no digit (the check gave an error with it). The English also writes "day
  seven" in words there. Kept «برای این کار منتظر روز هفتم نمان», which the checker ruled right.
- Possessives in other goals (`پرکاربردترین اپلیکیشنتان`, `استفاده‌تان`, ...): kept, as they
  carry the English "your"; the ruling gave only `y1-m1-l1` as wording.

## Check

`node scripts/check.mjs --course y1 --translations`: 0 errors, 0 warnings, no line about `fa`.
