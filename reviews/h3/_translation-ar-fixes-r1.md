# h3: Arabic translation, fixes after language check r1

Source: `reviews/h3/_language-ar-r1.md`. Files touched: 9 lessons in `translations/ar/h3/lessons/`
(`h3-m1-l1`, `h3-m1-l2`, `h3-m1-l3`, `h3-m2-l1`, `h3-m2-l2`, `h3-m3-l1`, `h3-m3-l2`, `h3-m4-l2`,
`h3-m4-l3`). `course.yml`, `h3-m2-l3`, `h3-m3-l3` and `h3-m4-l1` unchanged (no point raised).
Rulings kept as written: «إذن لا فرق لو متّ»، «لا تبقوا»، «يتفحّص»، the agreed sentence in the
feminine, the three quotes in reported speech, «لا داعي للاتصال كل يوم»، «أيام العمل»، the five steps
of `h3-m3-l1` and the sentence on waiting for a safety plan. No name and no person changed. No
fixed sentence of `docs/help-wording.md` touched (each changed sentence under `## Get help` was
checked first: none is in that file); the opening help block of `h3-m3-l1` is in place and
complete; the fear line is unchanged everywhere.

## Applied, by lesson

- h3-m1-l3 (safety): `## Get help` «يتضرّر من الآن» → «يتضرّر بالفعل» ("already suffering"). Lina's
  week: «وابنة عمّها» → «وأحد أقاربها».
- h3-m2-l2 (fact): FTC sentence → «خسر من هم في الستين فما فوق مالًا في مرات أقل مما خسر البالغون
  الأصغر سنًّا، وخسروا أكثر حين خسروا.» Minor: «سبق أن أرسلوا مالًا في عمليات احتيال بالبريد».
  Check 3, option 2: «من الآن فصاعدًا أحتفظ أنا ببطاقتك.» (the same "From now on" as the
  `h3-m2-l1` point, same fix).
- h3-m1-l1: table «ابنة عمّي» → «أحد أقاربي»; Minor «عمّه» → «عمّه أو خاله»; summary «خفّف العلاج
  النفسي مشكلات القمار عند نهاية العلاج»؛ `## Get help` «يتتبّع تنقّلاتكم» (the control sentence of
  the Arabic h1 and h2).
- h3-m1-l2: dialogue «فاتتك الوجبة عند أحد أقاربك»؛ Minor «تأتيان قبل أي عرض»، unit «بالمئة من أصحاب
  مشكلة الكحول» (28 characters, limit 30).
- h3-m2-l1: Minor «من الآن فصاعدًا تبقى بطاقتك معي.»، «وطلب بيانات الدخول ثمنًا للدفع مراقبة.»
- h3-m3-l1: Minor caption in the checker's words (200 characters, the limit); check 2 «أقول إنه لا
  يُقرَّر شيء بشأن الفاتورة الليلة، وأسأل من جديد، وأبقى.»
- h3-m3-l2: Minor «نشرة معلومات».
- h3-m4-l2: Minor «منذ متى صرت أسمع منك مثل هذا الكلام؟»
- h3-m4-l3: Minor `## Get help` «أو يتتبّع تنقّلاتكم».

## Not applied

- h3-m4-l3 «عمّتكم» for "Your aunt": the checker rules it acceptable and gives no wording; kept.

Re-read each changed lesson beside the English: agreement, grammar and register hold.
`node scripts/check.mjs --course h3 --translations`: 0 errors, 0 warnings (4 notes, about English
cards).
