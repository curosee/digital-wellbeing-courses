# h2: Persian translation fixes, round 1

Applied from `reviews/h2/_language-fa-r1.md`. I used the checker's wording in each place. Only
`translations/fa/h2/` changed.

## Applied

- `course.yml` (line 49): «در هفت روز» → «ظرف هفت روز، یک گفت‌وگوی برنامه‌ریزی‌شدهٔ ده‌دقیقه‌ای داشته باشید.»
- `h2-m1-l1`: «در هر دست یک کیسه دارد» ("shopping" removed). «باز داری همین کار را می‌کنی. یک برنامه.» ("another" removed). The opening help block was not touched.
- `h2-m1-l2`: the feeling test now names «انگار»: «اگر بعد از «حس می‌کنم» کلمهٔ «که»، «انگار» یا «تو» بیاید، داوری‌ای در راه است.» I checked that it sorts every example: the guess options, Elena's message, the figure, check question 1 (a, b, c) and 2, and `h2-m4-l3` question 1. Only «که» and «انگار» follow «حس می‌کنم» anywhere in the course.
- `h2-m2-l2`: «ما از این گفته سه محک ساختیم». "Stuff." is now «معمولی.» in both lines of the scene. The line after the scene is now «همان یک کلمه را بازگو می‌کند و صبر می‌کند.» The plan, question 2 («خوب») and the takeaway already speak of one word, and none of them quoted «هیچی خاص».
- `h2-m2-l3`: «همین بیشتر از کار کردن در روزهای تعطیل عصبانی‌ام می‌کند.»
- `h2-m3-l2`: summary «بگذارید هر کدام از شما لحظه‌ای را نام ببرد». Line 46 «متوجه حرف خودش می‌شود».
- `h2-m3-l3`: summary and line 24 «هنوز در عمل محک نخورده است». Line 18 «این هفته جملهٔ خود شما را محک می‌زند». «آزموده» now appears only for research (line 58).
- `h2-m4-l1`: line 74 «که خودتان می‌توانید ببینید» (no «وارسی»).
- `h2-m4-l3`: question 4 «یکی از بستگانتان می‌گوید». Its explanation reads «چیزی است که خودتان می‌توانید ببینید».

## Kept, per the checker's rulings or the task

- «اپ», «هیچ» in the `h2-m3-l3` table, the link titles to h3, every name, person and weekday, the
  fixed sentences and everything under `## Get help`, and the fear lines.

## Not applied

- None.

## Check

`node scripts/check.mjs --course h2 --translations` reports 0 errors and 0 warnings, and no line
about `fa`. The only note is `card.abstract-cited` on the English `h2-m4-l1`. No ي, ك or ۀ.
