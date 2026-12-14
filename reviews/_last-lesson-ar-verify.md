# "The last lesson" in Arabic: independent check

Checked against the English body and each `course.yml`: the 16 changed lines (all point to the final lesson or module of the same course; none stands under `## Get help`: 4 are under `## Try it`, 12 under `## Lesson`), 6 places with «الدرس الماضي» / «الوحدة الماضية» (t1-m2-l2, t1-m3-l1, y1-m1-l2, y1-m4-l2, y2-m1-l3, y2-m4-l2: each can only mean the lesson or module just before), and 8 places with «الدرس السابق» / «الوحدة السابقة» in 7 courses (h1-m4-l1, h2-m2-l2, h3-m3-l3, p1-m1-l3, p2-m3-l1, p3-m2-l2, s1-m4-l2, s2-m3-l3: all right). Agreement, article, idafa and address (plural for adults, singular in y1 and y2) are right in all 16 changed lines.

`node scripts/check.mjs --translations`: 0 errors, 0 warnings, no line about `ar`.

One line to change:

- `translations/ar/t1/lessons/t1-m4-l3.md`, line 56 (English line 58). This is the trap found in the French version. The sentence comes straight after «صفّكم» and «الحصص», and «أحضروا ... إلى الدرس» sounds like going to a class. So a teacher can take «الدرس الأخير من الدورة» for a last class session, and in school use «الدورة» can also mean a term or exam session. «هذه الدورة» ties it to this course. Corrected sentence: «وأحضروا ورقتكم التي فيها السطر (ب) إلى الدرس الأخير من هذه الدورة.»
