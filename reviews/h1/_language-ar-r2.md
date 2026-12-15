# h1: language check ar, round 2

I checked the course after the edits in `reviews/h1/_translation-ar-fixes-r1.md`, against the
English lessons and round 1 (`reviews/h1/_language-ar-r1.md`). I read every changed passage again
beside the English, with the sentences around it.
`node scripts/check.mjs --course h1 --translations`: 0 errors, 0 warnings (5 notes on English
source cards).

**Safety.**

- `h1-m1-l2` still opens with `## Get help` before `## Your guess`, and the block is complete. It
  has:
  - the question to ask
  - the safe place
  - the call for a partner's control
  - "even when you are not sure"
- The danger sentence and the row `h` sentence are byte for byte those of `docs/help-wording.md`
  in all 12 lessons. The row `s` sentence is in exactly `h1-m4-l1`, `h1-m4-l2` and `h1-m4-l3`.
- Every fear line of the English is in place, with one wording per English wording, as in round 1.
  I checked each English "afraid", "fear" and "frightens" line against the Arabic in every lesson
  that has one.
- No description of control is softened.

**Round 1 findings, resolved in every place:**

- **«زوج» in either sense.** None is left in the course: no «زوج», «زوجها», «زوجكم», «الزوج» or
  «الأزواج».
  - `h1-m4-l3` says «رقميكم الأولين / الرقمين الأولين» (lines 4, 37, 86) and «إذا لم تكتبوا الرقمين
    في البداية» (line 90).
  - `h1-m4-l1` asks «أيّ جملتين تناسبان الدرس؟», and its explanation says «الخيار الأول / الثالث /
    الثاني».
- **The three safety sentences.**
  - «شريك حياة يراقبكم أو يتحكّم فيكم» (`h1-m1-l1`, line 127; `h1-m4-l1`, line 119).
  - «أو يتحقّق من الأماكن التي كنتم فيها، فهذا تحكّم» (`h1-m4-l2`, line 115).
  - No «يفتّش عليكم / يفتّش عن» is left. The «يفتّش هاتفكم / أغراضكم» that remains in `h1-m1-l2`
    is transitive and correct.
- **The errand.** «أو شراء غرض من السوق» (`h1-m3-l2`, line 63).
- **«أما هل هذا اضطراب، فلا يقوله إلا طبيب، بالحديث معه/معها».** It is fixed in all three places
  (`h1-m2-l2`, lines 66 and 77; `h1-m4-l3`, line 102).
- **The other fixes**, each read in context and correct:
  - `h1-m1-l3`, check 2: «ستكون أفضل حالًا من دوني»
  - `h1-m2-l3`: «أسحب كلامي», «فتسحب كلامها» and «تلك الزيارة»
  - `h1-m4-l2`: «كان عدد لينا صفرًا…»
  - every Minor point, and «لا، كفى أسئلة» in all four places

**The partner wording.**

- **Natural.** «شريك الحياة» is the usual neutral Arabic for a partner. It says a shared life, so
  it is idiomatic for Lina and Omar's shared bed and table, and it states no marriage.
- **Consistent.** It has one form, «شريك الحياة», with its possessives:
  - Omar: «شريك حياتها، عمر»
  - Sara's partner: «ولشريك حياتها»
  - the reader's partner: «شريك حياتكم»
  - the control sentences of `h1-m1-l2` and `h1-m3-l1`
  - checks and Get help

  The bare word stays only where it is right:
  - the WHO category «عنف الشريك الحميم»
  - the 2025 study in `h1-m4-l1` («شريكهم», «الشريك غير السعيد»), which is about relationships
    of any kind
  - «شريكين في علاقة عاطفية» for "couples"
- **Neither stated nor denied.** Nothing now states or denies a marriage. Nothing narrows control
  to spouses. The UN Women, WHO and NSW sentences keep the English scope.

One correction broke the meaning around it:

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| h1-m1-l1 | pass | None |
| h1-m1-l2 | pass | None |
| h1-m1-l3 | pass | None |
| h1-m2-l1 | pass | None |
| h1-m2-l2 | pass | None |
| h1-m2-l3 | pass | None |
| h1-m3-l1 | pass | None |
| h1-m3-l2 | pass | None |
| h1-m3-l3 | pass | None |
| h1-m4-l1 | fail | Figure note «من دون أن تُلصقوا به لقبًا» reads "a label on it" (on the line) |
| h1-m4-l2 | pass | None |
| h1-m4-l3 | pass | None |

## h1-m4-l1

- (line 59) "سطر بسيط واحد، من دون أن تُلصقوا به لقبًا." English: "One plain line, with no label on
  the person." In this note, the only noun «به» can refer to is «سطر», so it reads "without pinning
  a label on it (the line)". The person drops out. **Write:** «سطر بسيط واحد، من دون أن تُلصقوا
  بالشخص لقبًا.»
