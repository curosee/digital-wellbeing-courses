# t1: language check fa, round 2

`node scripts/check.mjs --course t1 --translations`: 0 errors, 0 warnings, 5 notes (the English lessons' abstract-only source cards); no line about `fa`.

**Fixed sentences.** Checked with `grep -F` against `docs/help-wording.md`. The danger sentence and the teacher's sentence about a pupil are byte for byte in all 15 lessons. The sentence for an adult about another adult is only in `t1-m2-l1`. The adult's own sentence is only in `t1-m4-l2`, `t1-m4-l3` and `t1-m4-l4`. These are the same lessons as in the English.

**`## Get help`.** No digit (Persian, Arabic or Latin) appears in any `## Get help` section once link targets are left out. The help block that opens `t1-m4-l1` stands first and is complete: listen, ask nothing more, look at no phone or image, promise no secrecy, stay with the pupil and send for the lead or the head, tell the lead at once, then write.

**Leftovers.** None remains of «نیازمود/نیازموده», «حتی عکس از صفحه», «به عنوان مدرک», «به‌طور متوسط», «دورهٔ اول متوسطه», «بهبود یافته‌اند», «همین حالا پنج», «نخواهید … ببینید» or «صفحه» for a paper page.

**Retraction.** My round-1 Minor point on «دم در» was a false hit: both hits were inside other words. The editor was right to change nothing.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None (unchanged) |
| t1-m1-l1 | pass | None |
| t1-m1-l2 | pass | None |
| t1-m1-l3 | pass | None |
| t1-m2-l1 | pass | None |
| t1-m2-l2 | pass | None |
| t1-m2-l3 | pass | None |
| t1-m2-l4 | pass | None |
| t1-m3-l1 | pass | None |
| t1-m3-l2 | pass | None |
| t1-m3-l3 | pass | None |
| t1-m3-l4 | pass | None |
| t1-m4-l1 | pass | None |
| t1-m4-l2 | pass | None |
| t1-m4-l3 | pass | None |
| t1-m4-l4 | pass | None |

## The three image sentences, verb by verb

- **t1-m1-l3, line 109.**
  - English: look at, copy, forward, keep, show to anyone / do not delete / do not ask the pupil to delete / tell the lead at once.
  - Persian: «نگاه نکنید، از آن نسخه‌ای برندارید، آن را برای کسی نفرستید، نگهش ندارید و به هیچ‌کس نشانش ندهید. آن را پاک نکنید، و از دانش‌آموز هم نخواهید پاکش کند. بی‌درنگ به مسئول حمایت از کودکان خبر دهید.»
  - Every verb is there, in the same order. Nothing is added, nothing is narrowed, and all are instructions.
- **t1-m3-l1, line 108.**
  - English: do not ask to see it / look at, copy, forward, keep, show to anyone / do not delete / do not ask the pupil to delete / the same day, or at once for an image.
  - Persian: «از او نخواهید آن را نشانتان دهد. به چنین تصویری نگاه نکنید، از آن نسخه‌ای برندارید، آن را برای کسی نفرستید، نگهش ندارید و به هیچ‌کس نشانش ندهید. آن را پاک نکنید، و از دانش‌آموز هم نخواهید پاکش کند. همان روز …، و اگر پای تصویری در میان است، بی‌درنگ.»
  - Every verb is there, in the same order, and nothing is added.
- **t1-m4-l1, line 68.**
  - English: never view, copy, share or save / never ask a child to share it / do not delete / do not ask the pupil to delete / report at once, also when seen by accident.
  - Persian: «هرگز … نبینند، از آن نسخه‌ای برندارند، آن را به اشتراک نگذارند یا ذخیره نکنند، و هرگز از کودک نخواهند آن را به اشتراک بگذارد. کارکنان آن را پاک نمی‌کنند، و از دانش‌آموز هم نمی‌خواهند پاکش کند. آن‌ها بی‌درنگ … گزارش می‌دهند، حتی وقتی تصویر را تصادفی دیده‌اند.»
  - Every verb is there, in the same order. «به عنوان مدرک» and the "show or send" wording are gone.

## Round-1 findings, each place checked

- **"Do not ask to see."** This is now a plain prohibition in four places:
  - t1-m1-l3, line 47: «از کسی نخواهید گفت‌وگویی را نشانتان دهد»
  - t1-m3-l1, line 57: «از کسی نمی‌خواهید آن را نشانتان دهد»
  - t1-m3-l1, line 108: «از او نخواهید آن را نشانتان دهد»
  - t1-m3-l4, line 43: «از کسی نخواهید گروه گفت‌وگو را نشانتان دهد»
- **«نیازمود/نیازموده».** All nine places now read «آزمایش نکرد / هیچ‌کس … آزمایش نکرده است»: m1-l1 line 53; m2-l3 lines 18, 30 (twice) and 99; m3-l2 line 42; m3-l3 lines 18 and 34; m4-l2 line 28. Each still says what its English says ("did not test", "neither trial tested", "nobody has tested"). The "we found no" sentences are untouched.
- **t1-m1-l2.**
  - «ظاهراً» is back for "seemed to dip".
  - Norway reads «مدرسه‌های دورهٔ میانیِ تحصیل در نروژ». It names no country's stage and gives no ages, as the card requires.
  - The Takeaway reads «بعضی از آن‌ها بهبودهایی یافته‌اند».
  - «کامران از پریسا می‌پرسد» is fixed.
- **t1-m4-l2.**
  - Line 26: the four groups are «مثل همیشه، ساعتی یک بار یا روزی سه بار دریافت کردند، یا اصلاً اعلانی دریافت نکردند». This matches the English and the `fitz-2019` card.
  - Line 28: "moderately linked" is «ارتباطی متوسط داشت».
- **t1-m3-l3.**
  - Lines 69 and 77 now say «یک برگه کاغذ» and «این برگه». The «این» keeps the planning sheet apart from the sheet that goes home in Try it item 4.
  - Step 1 «موافقت مدیر مدرسه را بگیرید» now matches the figure («مدیر با تاریخ‌ها موافقت می‌کند»).
- **t1-m4-l1.**
  - The figure label and its `alt` both read «به مسئول حمایت از کودکان خبر دهید». The `alt` change is right, because the `alt` repeats the labels.
  - Check 3, option 1, reads «چون مسئول حمایت از کودکان دارد …».
  - The heading on line 74 reads «مدرسه مسئول حمایت از کودکان یا دستورالعملی ندارد».
- **Minor points.** All are applied as written:
  - m1-l1: line 53
  - m1-l3: lines 35 and 53
  - m2-l1: lines 57 and 59
  - m2-l2: lines 22 and 120
  - m2-l4: line 22
  - m3-l2: line 42
  - m4-l3: lines 50 and 65
  - m4-l4: line 50

## Changed lessons read again beside the English

No correction breaks the sentences around it.

- **Right answers.** Each right answer still follows from its lesson:
  - m1-l3 check 1 ("looking at a chat is investigating") matches line 47.
  - In m3-l1 check 3, the right answer is still "give the class time to write its own chat rules". Its explanation (reading along or asking pupils to show messages makes you an investigator) still matches lines 57 and 108.
  - m4-l1 check 3 still has its right answer in the third option.
  - m2-l3 check 3 still has its right answer in the first option, and its explanation now ends in «آزمایش نکرد».
- **Structure.** Option counts and the position of each `[x]` are unchanged; the check script confirms this.
