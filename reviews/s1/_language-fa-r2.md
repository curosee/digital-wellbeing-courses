# s1: language check fa, round 2

I checked the lessons after the editor applied round 1 (`_translation-fa-fixes-r1.md`). The
round also restored Maya as a woman, مایا, because every person in the English stays the same in
every language. I read each changed sentence in its paragraph, beside the English, and read the
three lessons in which Maya speaks (s1-m1-l2, s1-m3-l2, s1-m4-l1) again from start to end.
`node scripts/check.mjs --course s1 --translations` reports 0 errors and 0 warnings. Every
`source_hash` still matches its English file.

Safety and facts first:

- The fixed help sentences are still byte for byte those of `docs/help-wording.md`. Each of
  the 12 lessons holds the `fa` danger sentence once and the `fa` sentence for an adult about
  themselves (row `s`) once (`grep -F`). The doctor rule «لطمه به خواب، کار یا درس، رابطه با
  دوستان یا حال روحی» is unchanged in all 14 places.
- Each lesson still has the same headings, table rows, dialogue lines (11 and 10), footnote
  marks and links as the English, and the same number and order of options with `[x]`. No
  correction changed a number, a day, a body or a right answer.
- The files contain no Arabic-only letters, no direction or zero-width marks other than the
  ZWNJ, no doubled or edge ZWNJ and no exclamation marks.

The round 1 findings are resolved:

- **s1-m2-l3, Takeaway (line 102).** «اگر در پایان همان کلیپی که روی صفحه بود دست کشیدید، آن
  را هم توقفی بدانید که سر جایش ماند» now says what the mark «پ» means on line 32: you stopped
  when the clip on the screen ended.
- **s1-m3-l3, line 64.** «ساعت مچی یا دیواری کافی است، یا آرام تا شصت بشمارید» no longer reads
  as "one hour".
- **s1-m3-l3, line 24.** «روی برگه‌اش» is his paper, and the paragraphs around it now say «برگهٔ
  آرش» (lines 34, 36, 47, 76, 81).
- **s1-m4-l2, line 24.** «گوشی به او کاری برای انجام دادن می‌داد» is literal, and «یک پرسش هم
  همین کار را می‌کند» still follows from it.
- **s1-m1-l1, line 85.** «یا با کس دیگری از یک گوشی استفاده می‌کنم» is correct written Persian.
- **Every Minor point** is applied as written. Paper pages are «برگه» everywhere, including the
  editor's two extra places (s1-m1-l2 line 82, s1-m3-l3 line 81), which are both paper pages in
  the English. «صفحه» is left only for the phone's screen, for scrolling, for help pages and for
  the feed's "last page".

**Maya (مایا).** No مانی is left. مایا stands in all 44 places, in the same 5 lessons as the
English: s1-m1-l2 has 9, s1-m3-l1 has 1, s1-m3-l2 has 16, s1-m4-l1 has 17 and s1-m4-l2 has 1.
After the final «ا», «مایاست» is written correctly. No word for a relation or a role reads as a
man's where she is meant: «هم‌خانه», «دانشجو», «خواهر بزرگ‌ترش», «خواهرزاده‌ام» and «آن فرد» mark no
gender, and no verb or pronoun in Persian does. s1-m3-l1 ("the student from the first module")
points back to the same name. The scenes read as before. The dialogue is between two flatmates,
with nothing in it that assumes they are a couple or the same sex.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| s1-m1-l1 | pass | None |
| s1-m1-l2 | pass | None |
| s1-m1-l3 | pass | None |
| s1-m2-l1 | pass | None |
| s1-m2-l2 | pass | None |
| s1-m2-l3 | pass | None |
| s1-m3-l1 | pass | None |
| s1-m3-l2 | pass | None |
| s1-m3-l3 | pass | None |
| s1-m4-l1 | pass | None |
| s1-m4-l2 | pass | None |
| s1-m4-l3 | pass | None |

Not applied, as the editor recorded: adding the English "Screen Time" to the settings search in
s1-m1-l1. In round 1 this was the owner's choice, not a fault. The sentence still says «اغلب»
and makes no claim beyond the English.
