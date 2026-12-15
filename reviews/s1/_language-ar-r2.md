# s1: language check ar, round 2

Checked after the edits recorded in `reviews/s1/_translation-ar-fixes-r1.md`, against the English
lessons and round 1 (`reviews/s1/_language-ar-r1.md`). The five lessons where Adam is restored
(m3-l1, m3-l2, m3-l3, m4-l1, m4-l2) were read again in full, beside the English. The other changed
lines were read in their paragraphs. `node scripts/check.mjs --course s1 --translations` reports
no line for `ar`.

**Safety and facts.**

- **Help sentences.** All 12 lessons still hold the danger sentence and the row `s` sentence byte
  for byte, in the same place.
- **The doctor rule.** «إذا تضرّر نومكم أو عملكم أو دراستكم أو صداقاتكم أو مزاجكم... فهذا يكفي
  لتسألوا طبيبًا» is unchanged in all 12 lessons.
- **Numbers and answers.** No number, right answer, link or footnote mark moved. The changed
  figures still add up: the m2-l3 marks (ع، ل، ت، ع، ت in the table; four of five held in
  question 1), the m3-l3 page (66 waits, 28 left, 11 against 26) and the m4-l2 boxes (five ticks,
  one half, one empty; four ticks, a half tick on two days and one empty box in question 2, so six
  days).
- **Clean text.** No exclamation mark, dash, Persian letter, ZWNJ or stray Latin was added.

**The three sentences that misread are resolved:**

- m3-l3, line 64: «يكفي أن تنظروا إلى ساعة، أو أن تعدّوا ببطء حتى الستين.»
- m4-l1, line 49: «السطر الأخير في كل عمود يبيّن ما يفوته.»
- m4-l2, line 99: «ونصف علامة في يومين»

**The marks in m2-l3.** ل replaces ب in all five places: the definition «**ل**: توقفت لاحقًا»,
the Tuesday row, Try it step 3, the If that fails line and question 1 («ع، ت، ت، ل، ت»). The
definition of ت now reads «مع النهاية التالية». No ب is left as a mark, and the marks occur in no
other lesson.

**Every minor of round 1 is applied as written:**

| File | Applied |
| --- | --- |
| course.yml | «المجرِّب الأول» |
| m1-l1 | Goal «حساب»; «كم من الوقت»; «تستحقّ ذلك» |
| m1-l2 | «وتسكن في شقة مشتركة» (the reverted form, which says no more than the English) |
| m2-l1 | «ما مدى جودة» |
| m2-l2 | «في موعدك» |
| m2-l3 | «2000»; «الالتزام بعشرين منشورًا أسهل من الالتزام بعشرة» |
| m3-l2 | All five sentences |
| m4-l2 | «وفي بعض هذه الأسطر تبقى الشاشة» |

**Adam restored.**

- **Name.** «ريم», «زميلة» and «صديقة» occur nowhere in `translations/ar/s1`. «آدم» stands in
  every place where the English has Adam.
- **Forms for Maya stay feminine.** The editor is right, and my round 1 list was wrong on four
  forms. «احذفي التطبيق إذن» and «تبحثين عن أختك، فتجدين غرباء» (m3-l2), and «متى ترينني» and
  «أخبريني أكثر» (m4-l1), are Adam speaking to Maya, so they stay feminine. So do «وأنتِ أيضًا على
  هاتفك» and «أنتِ أيضًا» (m4-l1).
- **Forms for Adam are masculine:**
  - Maya's lines to him: «أنتَ لا تفهم», «وتنظر إليه», «أنتَ سألتَ», «قلتَ... وواصلتَ»,
    «تستطيع أن تتركه... كما تعرف», «اتركه في غرفتك».
  - His own lines: «آسف» twice.
  - The narration, the guess and its options, the figures, the tables and the check questions of
    all five lessons.
- **Other forms.** The friend is «صديق» again (m3-l1 note and line 60, m4-l2 line 67). The m3-l3
  column headers read as first person, as before.

One feminine form for Adam is left. It came from the ريم version, and the editor's list does not
mention it.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| s1-m1-l1 | pass | None |
| s1-m1-l2 | pass | None |
| s1-m1-l3 | pass | None |
| s1-m2-l1 | pass | None |
| s1-m2-l2 | pass | None |
| s1-m2-l3 | pass | None |
| s1-m3-l1 | fail | A figure note still refers to Adam in the feminine |
| s1-m3-l2 | pass | None |
| s1-m3-l3 | pass | None |
| s1-m4-l1 | pass | None |
| s1-m4-l2 | pass | None |
| s1-m4-l3 | pass | None |

## s1-m3-l1

- (line 50) "note: نصف دقيقة بلا شيء تفعله." English: "Half a minute with nothing to do." This is the
  note of Adam's cue in his loop figure. «تفعله» was ريم's verb, and now reads as "she does".
  Every other part of the figure is masculine («قبل أن يقرّر», «رسمه آدم»). **Write:** «note: نصف
  دقيقة بلا شيء يفعله.»
