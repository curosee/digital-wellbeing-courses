# p1: language check ar, round 2

Checked after the edits recorded in `reviews/p1/_translation-ar-fixes-r1.md`, against the English
lessons and round 1 (`reviews/p1/_language-ar-r1.md`). The changed lessons were read again in
full, beside the English. `node scripts/check.mjs --course p1 --translations` reports no line for
`ar`.

**Round 1 findings, all resolved in every place:**

- The doctor rule. No «يُدفع من» is left anywhere. The rule reads «إذا تضرّر نوم طفلكم أو دراسته أو
  صداقاته أو مزاجه، فهذا يكفي لتسألوا طبيبه» (m1-l2, m1-l3 Get help, m4-l3; m2-l2 with «ابنكم
  المراهق»). The other places carry the variants from round 1: m1-l3 rule and Try it, m1-l4,
  m2-l1, m2-l3 and m4-l2. «ثمن» stays only as the concept. In every place the verb agrees, and
  «طبيبه» has its antecedent. "School" is «دراسته» everywhere. Nothing is weakened: "is enough",
  "you do not need to wait" and "you do not need to be sure" are all there.
- The phrases that misread are gone:
  - «وقائع بالفعل» (m1-l4)
  - «أرسم كل من في البيت» (m4-l1)
  - «في أمر من أمور الكبار» (m3-l2)
  - «كانت تبني مع صديقة» (m2-l3)
  - «لا إلى هذا ولا إلى تلك» and «العلامتان معًا» (m2-l2)
  - «ابنكم المراهق نفسه» (m2-l2)
  - «أكثر من اللازم» and «كثيرًا ما يصعب» (m1-l3)
  - «ذكّروه بالاتفاق» and «تُبقونها، أو تعدّلونها، أو تتخلّون عنها» (m1-l1)
  - «ذكّرته بالاتفاق» (m1-l4, both places)
  - «ابتداءً من هذه الليلة» (m1-l2, m1-l4)
  - «سجّلوا» and «لم يتغيّر» (m1-l1, m4-l3)
- «The 5 Cs» (m2-l3, line 32) now starts with a Latin letter. It displays in the right order in a
  right-to-left line, and the parenthesis and colon after it stay on the Arabic side.

**The editor's own edits** are correct:

- «التزمتم بروتين واحد» (m4-l3 table) matches the `course.yml` badge.
- «فقدان السيطرة على الاستخدام» (m2-l2 goal) keeps the meaning of "over their use" and agrees with
  «ابنكم أو ابنتكم المراهقة».
- The m1-l1 link sentence keeps its path.

Safety sentences, numbers, footnote marks, right answers and the fixed help wording are unchanged
and correct.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| p1-m1-l1 | pass | Minor only |
| p1-m1-l2 | pass | None |
| p1-m1-l3 | pass | None |
| p1-m1-l4 | pass | None |
| p1-m2-l1 | pass | None |
| p1-m2-l2 | pass | None |
| p1-m2-l3 | pass | None |
| p1-m3-l1 | pass | None |
| p1-m3-l2 | pass | None |
| p1-m3-l3 | pass | None |
| p1-m4-l1 | pass | None |
| p1-m4-l2 | pass | None |
| p1-m4-l3 | pass | Minor only |

## p1-m1-l1

- Minor: (line 90) "إذا واصل طفلكم بعد نقطة التوقف، فذكّروه بالاتفاق مرة واحدة." My round 1
  wording leaves «واصل» without the object it usually takes. English: "If your child keeps playing
  after the stop, say the agreement once." **Write:** «إذا لم يتوقف طفلكم عند نقطة التوقف، فذكّروه
  بالاتفاق مرة واحدة.»

## p1-m4-l3

- Minor: (line 56) "عدّوا من جديد في التاريخين." The title, goal and Try it now say «سجّلوا» for the
  two numbers. **Write:** «سجّلوا الرقمين من جديد في التاريخين.»
