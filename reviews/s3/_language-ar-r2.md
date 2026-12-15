# s3: language check ar, round 2

I checked the record `_translation-ar-fixes-r1.md` against the files. Then I read each changed line again
beside the English, with the sentences around it.

**Safety first.** Both fixed sentences match `docs/help-wording.md` exactly (`grep -xF`). Each appears once,
in this order, in all 12 lessons. `s3-m4-l1` still opens with `## Get help` before the guess. Its block
still has four complete sentences in the English order, and now says «يطّلع على هاتفكم ... لا يطّلع عليه»
for "checks". «يراقب» is left only at line 76, where the UN Women sign says "monitors". Every sentence about
a crisis and a chatbot or companion app is unchanged and complete:

- `s3-m2-l2`, the APA sentence (line 48). The ability is limited and unpredictable, not the crisis.
- `s3-m2-l2`, "Thoughts of hurting yourself always go to a person, today" (line 67).
- `s3-m2-l2`, "A chatbot is not the place to take a crisis" (line 111).
- `s3-m2-l3`, the card is no tool for a crisis (line 46), and check question 3.

The doctor rule says «علاقاتكم» in all 13 places, and no «صداقاتكم» is left. Only that word changed, so
there is still no condition of time. Footnote marks are still the same as in the English.
`node scripts/check.mjs --course s3 --translations` shows 0 errors and 0 warnings, with no line about `ar`.

**Round 1 findings, every place.**

- «بالحزن» is gone from `course.yml` («في حالة نفسية سيئة») and from `s3-m2-l1`.
- «طريقة عادلة» is gone from `s3-m2-l1` lines 4, 58 and 98 («مقبولة»).
- The pronoun «إليه» in `s3-m2-l2` now reads «إلى روبوت محادثة».
- All other Write and Minor points stand as written. None of them broke agreement around it.

**"Routine" and "habit".** «روتين» stands in the 15 places where the English says "routine".
«عادة» is left only where the English says "habit". I checked each one: `s3-m1-l1` lines 14, 54, 110,
115 and 123; `s3-m1-l3` 48; `s3-m2-l1` 117; `s3-m2-l3` 50; `s3-m3-l1` 31 and 119; `s3-m3-l2` 54;
`s3-m4-l3` 57.

- In `s3-m1-l1`, the definition (line 58), try-it step 2 (79), check question 2 and its explanation
  (103 to 108), and the takeaway (119) all say «روتين». Their pronouns agree in the masculine
  («التزمت به», «تتركونه»). The friend's «فتكوّنت العادة» (110) is the habit, as in the English.
- In `s3-m3-l1`, the definition of a return (line 25) now keeps the kept routine apart from the old
  pattern. Check question 1 and its explanation (92 to 97) say «روتين». The schedule sense at line 65
  is now «تغيّرًا في نظام أيامكم». The right answers still follow from the lessons: 3 of 7 is «توقّف»,
  and 5 of 7 is «تعثّرين».

**Ruling on `s3-m2-l1` line 30: accept «الذين يكون مزاجهم منخفضًا».** It says "low mood", not sadness.
It also repeats the «انخفاض المزاج» of the same sentence, so the two halves name one thing. That is
better there than «في حالة نفسية سيئة», which stays right for `course.yml`.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| s3-m1-l1 | pass | |
| s3-m1-l2 | pass | |
| s3-m1-l3 | pass | |
| s3-m2-l1 | pass | |
| s3-m2-l2 | pass | |
| s3-m2-l3 | pass | |
| s3-m3-l1 | pass | |
| s3-m3-l2 | pass | |
| s3-m3-l3 | pass | |
| s3-m4-l1 | pass | |
| s3-m4-l2 | pass | |
| s3-m4-l3 | pass | |

No problem found.
