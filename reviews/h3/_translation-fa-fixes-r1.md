# h3: Persian translation, fixes after language check r1

Source: `reviews/h3/_language-fa-r1.md`. Files touched: `course.yml` and 11 lessons in
`translations/fa/h3/lessons/` (all but `h3-m2-l3`, where the checker found no problem). Rulings
kept as written: «اسفند»; «آنجا نمی‌مانید.» for "You do not stay"; the five steps of `h3-m3-l1`
in the figure items, alt, plan line and takeaway unchanged (only the institute's "be there" and
the caption changed). No name, no person and no weekday changed. No fixed sentence under
`## Get help` touched, no digit added there, the opening help block of `h3-m3-l1` in its place and
complete, the fear line unchanged everywhere. The doctor rule is not a fixed sentence of
`docs/help-wording.md` (checked).

## Applied, by lesson

- h3-m3-l1 (safety first): Noah's line «پس دیگر مرده و زنده‌ام فرقی نمی‌کند.» in the scene and the
  summary, the only two places the English quotes it; NIMH's "be there" «کنارش باشید»; caption
  «پرسیدن، کنارش ماندن، …»; Minor: «آن مرز را نگذارید تا وقتی که یک خط کمک یا یک پزشک به شما کمک
  کرده باشد …».
- h3-m4-l3 (safety first): question 3 «… خیلی بیشتر از این تحملم کند.»; question 2 «خاله‌تان، که ۷۷
  سال دارد، … پسرخاله‌تان …»; Minor: «عقب کشیدن کاری را که … تغییر نمی‌دهد.»
- h3-m1-l1: the doctor rule without «یا درس», the checker's sentence byte for byte (the only full
  list in h3; the shorter doctor sentences of the other lessons have no «درس» and match their
  English); table «عمویش | دخترخاله‌ام»; Minor «لیلا جدولش را می‌کشد.»
- h3-m2-l2 (fact): «برای بزرگسالان ۶۰ ساله و بالاتر کمتر از بزرگسالان جوان‌تر پیش آمد که پول از دست
  بدهند، و وقتی از دست دادند، مبلغ بیشتری از دست دادند.»
- h3-m1-l2: Minor «مهمانی پسرعمویت».
- h3-m1-l3: Minor «دخترخاله‌اش» (same person as in `h3-m1-l1`).
- h3-m2-l1: Minor «و موجودی برای پرداخت اجاره کافی نیست.»
- h3-m3-l2: Minor child's doctor list «لطمه به خواب، مدرسه، رابطه با دوستان یا حال روحی …».
- h3-m3-l3: Minor «با همان بزرگسالی از [درس قبل](…)».
- h3-m4-l1: Minor «خودش و به‌تنهایی، تصمیم گرفت …», «ساعت چهار صبح», link «[یک کار فقط برای خودم](…)».
- course.yml: Minor module h3-m2 summary «… در سهم خودتان از پول، یا بر سرشان با یک خویشاوند سالمند
  توافق شده است.»

## Not applied as written, and why

- h3-m3-l1, caption: with «کنارش ماندن» the caption reached 205 characters (limit 200). Shortened
  the second sentence without changing its meaning: «تصمیم نگرفتن دربارهٔ پول آن شب، دوباره پرسیدن
  و روز آرام نظر ماست.» («در آن شب» → «آن شب», «دیدگاه ماست» → «نظر ماست»). Now within the limit.
- h3-m4-l2, Minor: the checker's «ما این جمله را می‌گفتیم» is the past imperfect, which the binding
  p1 ruling on "We would" forbids (it reads as "we used to say it"). Applied its point (drop the
  stronger "should be said") in the present, as p1 r2 settled: «ما این جمله را می‌گوییم چون راست
  است، و چون …».

## Check

`node scripts/check.mjs --course h3 --translations`: 0 errors, 0 warnings, 4 notes (all
`card.abstract-cited` on English files, none about `fa`). Only `translations/fa/h3/` and this file
changed.
