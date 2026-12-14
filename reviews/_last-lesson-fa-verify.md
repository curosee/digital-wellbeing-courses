# Check of the 17 Persian "last lesson" changes (ebe44bb)

Lines checked: 17 changed lines in 11 courses. For each one I read the English sentence and the lesson list in `course.yml`. Every one points to the final lesson or module of the course. None stands under `## Get help`. The address (شما or تو) is unchanged, and nothing was doubled or dropped. «درس/ماژول آخر دوره» is written without a kasra, the same as the unchanged «درس آخر دوره» lines in h2, h3, s2, s3, t1 and y3.

Lines sampled: 12 rows marked "right" as previous (درس قبل / ماژول قبل), in 12 courses: h1-m1-l3:64, h2-m2-l1:26, h3-m3-l2:28, p1-m1-l3:78, p2-m3-l1:14, p3-m2-l3:14, s1-m3-l2:69, s2-m2-l2:57, t1-m2-l4:14, y1-m4-l2:43, y2-m4-l2:67, and y3-m3-l3:121 (under Get help, no digit). All 12 match the English.

`node scripts/check.mjs --translations`: 0 errors, 0 warnings, and no line about `fa`.

## Line to correct

| File | Line | Problem | Corrected sentence |
| --- | --- | --- | --- |
| `translations/fa/t1/lessons/t1-m4-l3.md` | 56 | This is the trap found in the French. The sentence just before uses «سر درس‌ها» for school lessons. In school use, «دوره» also means a school term or stage. So «به درس آخر دوره بیاورید» can be read as "bring it to the last class of the term". «همین دوره» points to the course being read. | این پنج روز می‌تواند همان پنج روزِ قانون کلاستان باشد. یک تمرین سر درس‌ها اجرا می‌شود، و دیگری شب. برگه‌تان را با ردیف ب به درس آخر همین دوره بیاورید. |

The other 16 lines are right. In t1-m1-l1:74 and t1-m1-l3:59, the subject is «درس آخر دوره … می‌پرسد/می‌خواهد», a lesson that asks for something, which a school class does not do. They can stay as they are.
