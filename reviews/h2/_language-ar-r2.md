# h2: language check ar, round 2

I checked the fixes recorded in `_translation-ar-fixes-r1.md` against every finding of
`_language-ar-r1.md`, in every place each one occurred. Then I read each changed lesson again beside
the English as new, and I read the three changed h1 sentences beside their English.

`node scripts/check.mjs --course h2 --translations` and `--course h1 --translations` report
nothing for `ar`: 0 errors and 0 warnings, and their notes are all about English source cards.

I ran the round 1 tool checks again on all 12 lessons:

- All 13 `source_hash` values of h2 match, and so do those of `h1-m2-l1` and `h1-m4-l2`.
- The danger sentence and the row `h` sentence match byte for byte in all 12 lessons. Row `s` is in
  `h2-m2-l1` and `h2-m4-l3` only, as in the English. No digit under `## Get help` outside link
  paths.
- `## Get help` is in the same place as in the English. The opening block of `h2-m1-l1` is
  unchanged and complete, in its place.
- Footnote marks, link targets and `[x]` positions are the same as in the English. There are no
  exclamation marks, dashes, Latin question marks, Latin commas or Latin semicolons.
- The reader's fear reads as plain fear in every place, with the same words as in the h1:
  «إذا كنتم تخافون من …», «تخافون منه», «من دون خوف», «أخافني», «أو أخاف», «تشعرون بالخوف».
  The direct question is still «اسألوه مباشرة ماذا يقصد» in `h2-m1-l1`, `h2-m1-l2`,
  `h2-m2-l1`, `h2-m2-l2` and in `h2-m4-l2` check 3.

Every finding of round 1 is resolved where it occurred:

- "Low" is «في حالة نفسية سيئة» in all six places: `h2-m1-l2`, `h2-m2-l2`, `h2-m2-l3`,
  `h2-m4-l1`, and `h2-m4-l3` twice. «حزين» is gone from h2. «الحزن» stays only where the English
  says "sad".
- The feeling test in `h2-m1-l2` is «بأنّ / أنّ / كأنّ». It sorts every case correctly:
  - the guess option «أشعر بأن تلك اللعبة…», the figure and both wrong options of check 1;
  - the option «أشعر بأن» in check 2;
  - `h2-m4-l3` check 1.

  The right answers «شعرت بالوحدة» and «شعرت بالحزن» pass the test. The explanation of check 1
  now states the same rule as the lesson.
- No line gives the reader a man's voice any more: `h2-m3-l1` check 2 is in reported speech, in
  the plural. In `h2-m4-l3` check 4, «أحد أقاربكم: «إذن لا فائدة من هذا الاستماع.»» carries no
  gender. Every option and explanation still fits these questions, and each right answer still
  follows from its lesson.
- «في الوقت المحدّد» is used in every place where the English says "on time", and no bare
  «في الوقت» is left.
- Each Minor point was applied, and none of them broke agreement around it. The table header of
  `h2-m1-l3` stays «اليوم والساعة», which I allowed.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| h2-m1-l1 | pass | None |
| h2-m1-l2 | pass | None |
| h2-m1-l3 | pass | None |
| h2-m2-l1 | pass | None |
| h2-m2-l2 | pass | None |
| h2-m2-l3 | pass | None |
| h2-m3-l1 | pass | None |
| h2-m3-l2 | pass | None |
| h2-m3-l3 | pass | None |
| h2-m4-l1 | pass | None |
| h2-m4-l2 | pass | None |
| h2-m4-l3 | pass | None |

## The three h1 sentences

In each of the three sentences, «حزين» became «في حالة نفسية سيئة» and nothing else changed.
This matches the words I quoted from these lines in round 1.

- `h1-m2-l1` line 62: «وإذا بدا لها آدم في حالة نفسية سيئة جدًّا، فإن [درس ما لا يحتمل
  الانتظار](…) يأتي أولًا.» English: "If Adam seems very low to her, [the lesson on what cannot
  wait] comes first." "Very" is kept, and «بدا … في حالة» agrees. **Pass.**
- `h1-m2-l1` line 114: «إذا بدا لكم الشخص في حالة نفسية سيئة جدًّا، فالطبيب هو من يُسأل، والشخص
  يقرّر هل يذهب إليه.» English: "If the person seems very low to you, a doctor is the one to
  ask, and the person decides whether to go." **Pass.**
- `h1-m4-l2` line 113: «… أو كنتم في حالة نفسية سيئة جدًّا أو متعبين جدًّا حتى لعشر دقائق منه،
  فأخبروا طبيبكم أنتم.» English: "or you are too low or too tired for ten minutes of it, tell
  your own doctor." «كنتم» takes both predicates, the phrase «في حالة» and the plural «متعبين».
  The "too … for" shape is the same one the line had before the fix. **Pass.**
