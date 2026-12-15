# h3: language check ar, round 2

I checked every finding of `_language-ar-r1.md` against `translations/ar/h3/` as it stands after
`_translation-ar-fixes-r1.md`, compared each changed lesson line by line with its round-1 text,
and read the changed lessons again beside the English (`h3-m1-l1`, `h3-m1-l2`, `h3-m1-l3`,
`h3-m2-l1`, `h3-m2-l2`, `h3-m3-l1`, `h3-m3-l2`, `h3-m4-l2`, `h3-m4-l3`). Nothing else changed in
them, and `course.yml`, `h3-m2-l3`, `h3-m3-l3` and `h3-m4-l1` are unchanged.

`node scripts/check.mjs --course h3 --translations`: 0 errors, 0 warnings, 4 notes (about English
cards). Nothing about `ar`.

Checked with a tool:

- The danger sentence and row `h` are byte for byte once in each of the 12 lessons. Row `s` is
  there once, in `h3-m1-l3`. The parent sentence and the row for a child who is not the reader's
  own are there once each, in `h3-m3-l2`. These are the same counts as in the English.
- No digit under `## Get help` outside link paths. Footnote marks and `##` headings are the same as
  in the English in every lesson; `## Get help` still opens `h3-m3-l1`.
- The caption of `h3-m3-l1` is 200 characters.

Round-1 findings, each in every place it occurred:

- Cousins: «ابنة عمّ» and «ابن عمّ» are gone from the course. The cousin is «أحد أقاربي» (`h3-m1-l1` table),
  «أحد أقاربها» (`h3-m1-l3` table) and «فاتتك الوجبة عند أحد أقاربك» (`h3-m1-l2` dialogue). With
  «وأحد أقاربكم» in `h3-m4-l3`, all four now say no more than the English. Lina's list still
  counts four doors for her, and Monday's row still names three doors.
- "Already suffering": `h3-m1-l3` now reads «يتضرّر بالفعل», the same word as «دفع بالفعل» in
  `h3-m2-l2`. This sentence is not a fixed one.
- FTC (`h3-m2-l2`): «خسر من هم في الستين فما فوق مالًا في مرات أقل مما خسر البالغون الأصغر سنًّا،
  وخسروا أكثر حين خسروا.» I read it again beside the English and the card. The card says older
  adults reported losing money "at lower rates" and had a higher median loss when they did. The
  sentence now says "less often" and then "more when they did", and no reader can take the first
  half for "less money". «سبق أن أرسلوا مالًا» is right for "had already sent money".
- "From now on": «من الآن فصاعدًا» in check 2 of `h3-m2-l1` and check 3 of `h3-m2-l2`. Both are
  options in the same position as in the English, so their meaning does not change.
- "Tracks where you are" is «يتتبّع تنقّلاتكم» in `h3-m1-l1` and `h3-m4-l3`, as in the Arabic h1 and
  h2. «يراقب» is left only in `h3-m3-l2`, where it stands for "watch an adult" ("Ask no child to
  watch an adult"), which is right.
- Minor notes, all applied without breaking agreement or meaning:
  - `h3-m1-l1`: summary; «عمّه أو خاله».
  - `h3-m1-l2`: «تأتيان»; the unit «بالمئة من أصحاب مشكلة الكحول», which now matches the figure title.
  - `h3-m2-l1`: «وطلب بيانات الدخول ثمنًا للدفع مراقبة.»
  - `h3-m3-l2`: «نشرة معلومات».
  - `h3-m4-l2`: «منذ متى صرت أسمع منك مثل هذا الكلام؟». This is still the same question, and «لا شيء. أردت أن أقولها فقط.» still answers it.
  - `h3-m3-l1`, check 2: «أقول إنه لا يُقرَّر شيء بشأن الفاتورة الليلة، وأسأل من جديد، وأبقى.» It is still the right answer, and the explanation still follows from it.

Safety, read again in the changed `h3-m3-l1`:

- The opening help block is unchanged, in its place and complete: four sentences, then the
  fixed ones.
- The five steps keep the same words and order in the new caption: «اسألوا، وابقوا، وساعدوا على
  إبقائه في أمان، واطلبوا المساعدة، وابقوا على تواصل». The caption still separates what «منظمة الصحة
  العالمية والمعهد الوطني الأمريكي للصحة النفسية» say from what is ours («ورأينا: …»). The body is
  now named as in line 74.
- The steps are also unchanged in the alt text, the figure items, the Then line and the takeaway.
- The fear line («تخافون من هذا الشخص»، «تخافون من ردّة فعل هذا الشخص»، «أخاف على نفسي») is unchanged
  everywhere.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| h3-m1-l1 | pass | none |
| h3-m1-l2 | pass | none |
| h3-m1-l3 | pass | none |
| h3-m2-l1 | pass | none |
| h3-m2-l2 | pass | none |
| h3-m2-l3 | pass | none |
| h3-m3-l1 | pass | none |
| h3-m3-l2 | pass | none |
| h3-m3-l3 | pass | none |
| h3-m4-l1 | pass | none |
| h3-m4-l2 | pass | none |
| h3-m4-l3 | pass | none |

No problem remains. «عمّتكم» in `h3-m4-l3` stays as ruled in round 1.
