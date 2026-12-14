# h2: language check fa, round 2

I checked the translation after the editor applied round 1 (`_translation-fa-fixes-r1.md`). I read
each changed sentence again in its paragraph, beside the English, and searched every lesson for the
old wording. `node scripts/check.mjs --course h2 --translations` reports 0 errors and 0 warnings,
and no line about `fa` (only the `card.abstract-cited` note on the English `h2-m4-l1`).

Safety first:

- **Help first.** `h2-m1-l1` still opens with `## Get help` (line 10), before `## Your guess`.
  Lines 12, 14 and 18 are unchanged and complete: no talk if afraid, threats, broken things or
  violence from anyone, «همسر یا شریک زندگی یا خویشاوندی» who checks, follows or keeps the reader
  from friends or money, «همین امروز», «تقصیر شما نیست», the call from a place where the person cannot
  hear, «بی‌درنگ» in immediate danger, and «مستقیم از او بپرسید منظورش چیست».
- **Fixed sentences.** I compared them again with a script: they match `docs/help-wording.md` byte
  for byte. The danger sentence and the row `h` sentence stand in all 12 lessons. The row `s`
  sentence stands only in `h2-m2-l1` and `h2-m4-l3`, as in English. There is no digit and no
  placeholder under `## Get help`.
- **Fear lines and the direct question.** Both are untouched. The same words stand in the same
  lessons as in round 1. «مستقیم … بپرسید منظورش چیست» still stands in m1-l1, m1-l2, m2-l1, m2-l2
  and in m4-l2 question 3.
- **Other checks.** I found no ي, ك or ۀ, no «می » without a half-space, and no stray Latin.

Every round 1 finding is resolved, and none of the old wording is left anywhere:

- **course.yml:49.** It now reads «ظرف هفت روز، …».
- **m1-l1:32 and 74.** They now read «یک کیسه» and «یک برنامه.». The scene still reads well, and «اپ»
  and «برنامه» stay apart.
- **m1-l2:32.** The test now names «انگار». It sorts every example in the course: the guess
  (option 1), Elena's message, the figure, question 1 a and b, question 2 b, and m4-l3 question 1 a.
  The right answers (1c «احساس تنهایی کردم», m4-l3 1b) still follow, and the explanation at line 104
  now matches the rule.
- **m2-l2:34.** It now reads «ما از این گفته سه محک ساختیم». The sentence is clear.
- **m2-l2:39–40 and 46.** They now read «معمولی.» / «معمولی.» and «همان یک کلمه را بازگو می‌کند». The
  answer is natural after «چه خبر است؟», and Luca's next line still follows. The scene now shows the
  case of the plan («جواب یک‌کلمه‌ای»), question 2 and the first test.
- **m2-l3:36.** It now reads «بیشتر از کار کردن در روزهای تعطیل». It agrees with line 30.
- **m3-l2:4 and 46.** They now read «هر کدام از شما … نام ببرد» and «متوجه حرف خودش می‌شود».
- **m3-l3:4, 18 and 24.** They now read «در عمل محک نخورده است» and «محک می‌زند». «آزموده» is left
  only for research (line 58), and «امتحان» in Nina's «پس امتحان بود» and in question 2 is untouched.
- **m4-l1:74 and m4-l3:100.** They now read «می‌توانید ببینید». «وارسی» is now used only for control
  (m3-l1).
- **m4-l3:95.** It now reads «یکی از بستگانتان». The right answer («میان خویشاوندان») still fits.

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

The links to h3 are unchanged, as listed in round 1. The English gap in the feeling test of
`h2-m1-l2` ("like" is neither "that" nor "you") remains for the course writer. It is not a fault
of the translation.
