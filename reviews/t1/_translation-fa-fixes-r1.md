# t1: fa fixes after language check, round 1

Applied from `_language-fa-r1.md`, including the rulings on the translator's questions, with the checker's wording. Kept as ruled: in t1-m4-l1 the older person stays unmarked («از من بزرگ‌تر است … کیست؟»); Hamid (Adam) keeps «تو» to his pupil of 16 in t1-m3-l2. No name and no person changed. The fixed sentences under `## Get help` were not touched, no digit was added under `## Get help`, and the help block that opens t1-m4-l1 stays first and complete. `course.yml` passed and was not changed.

`node scripts/check.mjs --course t1 --translations`: 0 errors, 0 warnings, 5 notes (abstract-only source cards of the English lessons); no line about `fa`.

## Safety: the sentences on a sexual image of a pupil

Screenshot words («حتی عکس از صفحه») and «به عنوان مدرک» removed in all three; "copy it" is «از آن نسخه‌ای برندارید / برندارند», which covers every copy. Compared with the English verb by verb:

- t1-m1-l3 (`## Get help`): look, copy, forward, keep, show to anyone / not delete, not ask the pupil to delete / tell the lead at once = «نگاه نکنید، نسخه‌ای برندارید، برای کسی نفرستید، نگهش ندارید، به هیچ‌کس نشانش ندهید / پاک نکنید، از دانش‌آموز هم نخواهید پاکش کند / بی‌درنگ … خبر دهید». Eight of eight.
- t1-m3-l1 (`## Get help`): do not ask to see it = «از او نخواهید آن را نشانتان دهد»; then the same five verbs and the two "delete" prohibitions; the same day, at once for an image, kept. Nine of nine.
- t1-m4-l1 (Lesson): view, copy, share, save / never ask a child to share it / not delete, not ask to delete / report at once, also when seen by accident = «نبینند، نسخه‌ای برندارند، به اشتراک نگذارند، ذخیره نکنند / هرگز از کودک نخواهند آن را به اشتراک بگذارد / پاک نمی‌کنند، نمی‌خواهند پاکش کند / بی‌درنگ گزارش می‌دهند، حتی وقتی تصادفی دیده‌اند». "Share" is now share, not "show or send".

None lacks a verb of the English and none adds one. "Do not ask to see" is now a plain prohibition with «از … نخواهید … نشانتان دهد» in t1-m1-l3, t1-m3-l1 (twice) and t1-m3-l4.

## «نیازمود / نیازموده»

All 9 occurrences, in 5 lessons (t1-m1-l1, t1-m2-l3 ×4, t1-m3-l2, t1-m3-l3 ×2, t1-m4-l2), now read «آزمایش نکرد / هیچ‌کس … آزمایش نکرده است»; none is left in the course. Each sentence re-read against the English: "did not test", "neither trial tested", "nobody has tested" all keep their sense. The "we found no …" sentences («… پیدا نکردیم», t1-m1-l3, t1-m3-l3) and "the review found no" (t1-m4-l2) were not changed and still say that.

## Per lesson

- t1-m1-l1: «آزمایش نکرد»; Minor «… می‌رسد، دو راهی که هیچ برنامه‌ای ندارد».
- t1-m1-l2: «ظاهراً» restored ("seemed to dip"); Norway «مدرسه‌های دورهٔ میانیِ تحصیل در نروژ»; Takeaway «بعضی از آن‌ها بهبودهایی یافته‌اند»; Minor «کامران از پریسا می‌پرسد». Minor "secondary" in line 26: no change (the checker allows it).
- t1-m1-l3: image sentence; «از کسی نخواهید گفت‌وگویی را نشانتان دهد»; Minors «دو تا از آن‌ها جواب لازم داشتند», «کسانی که از آن‌ها چنین چیزی خواسته نشده بود».
- t1-m2-l1: Minors «از دادن توصیه‌ای که کسی نخواسته خودداری کند», «هیچ‌کدام از پژوهش‌هایش دربارهٔ گفت‌وگوی معلم با پدر یا مادر نبود».
- t1-m2-l2: Minors «دخترش گوشی را تحویل داد», «به‌تنهایی به آن رسیدگی نمی‌کنید» (a lesson sentence under `## Get help`, not a fixed one). «دمِ در»: already one spelling (6 times, t1-m2-l2 only); the two «دم در» hits are inside «آدم درستی» (t1-m2-l1) and «شنیدم در» (t1-m4-l1), not this word, so nothing to change.
- t1-m2-l3: three "nobody has tested / neither trial tested" sentences and the check-1 explanation («که کسی دوباره به آن سر بزند آزمایش نکرد»).
- t1-m2-l4: Minor «و اگر نه، خط».
- t1-m3-l1: image sentence; «از او نخواهید آن را نشانتان دهد»; «از کسی نمی‌خواهید آن را نشانتان دهد».
- t1-m3-l2: «هیچ‌کس پرسش حمید را آزمایش نکرده است»; Minor «نباید این ابزارها را … به کار برد».
- t1-m3-l3: two «آزمایش نکرده است»; paper page «یک برگه کاغذ پر کنید», «این برگه را به مدیر نشان دهید»; Minor «موافقت مدیر مدرسه را بگیرید». Remaining «صفحه» in the course: «صفحه‌های اول» of a working paper (t1-m1-l2) and «یک صفحهٔ رسمی» = a web page (t1-m4-l1); neither is a sheet of paper and the checker did not flag them, so they stay.
- t1-m3-l4: «از کسی نخواهید گروه گفت‌وگو را نشانتان دهد».
- t1-m4-l1: image sentence; Minors: figure label «به مسئول حمایت از کودکان خبر دهید» (33 characters, limit 40) and the same words in the figure `alt`, which repeats the label; check 3 option «چون مسئول حمایت از کودکان دارد …»; «**مدرسه مسئول حمایت از کودکان یا دستورالعملی ندارد.**».
- t1-m4-l2: four groups now «… مثل همیشه، ساعتی یک بار یا روزی سه بار دریافت کردند، یا اصلاً اعلانی دریافت نکردند» (as the English and `fitz-2019`: four arms, one with none); "moderately" «ارتباطی متوسط داشت» (as `kuhner-2023`); «هیچ‌کس پنج گام زیر را … آزمایش نکرده است».
- t1-m4-l3: Minors «دایره‌های کم یا هیچ دایره‌ای», «آزاد بود؟».
- t1-m4-l4: Minor «و همان پنج روز اولِ روی کاغذ به‌تنهایی پنج گفت‌وگو داشت».

## Not applied

Nothing. Every **Write:** and every Minor was applied; none broke a format rule.
