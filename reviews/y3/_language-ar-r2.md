# y3: language check ar, round 2

Checked: the record `reviews/y3/_translation-ar-fixes-r1.md`; every finding of
`_language-ar-r1.md` in every place it occurred; each changed lesson read again beside its
English.

`node scripts/check.mjs --course y3 --translations`: no line about `ar`.

**Safety, compared with a script.** In all 12 lessons the paragraphs of `## Get help` match the
English one for one: the teen danger sentence, the sentence for the reader and, in `y3-m2-l2`,
`y3-m3-l1`, `y3-m3-l2`, `y3-m3-l3` and `y3-m4-l3`, the sentence about a friend. All are byte for
byte those of `docs/help-wording.md`, in the English order. `## Get help` comes first in the five
help-first lessons and after `## Takeaway` in the others. No digit under `## Get help` outside link
paths. The five opening blocks have not changed, and each is still complete step by step against
its English. The screenshot rule of `y3-m1-l1` (line 58) is unchanged, with every part present and
nothing made stronger or weaker. «ولا حتى لإثبات ما حدث» stands in `y3-m1-l2` as in the Arabic y1,
and so does «ولا حتى للمساعدة» in `y3-m1-l1` and `y3-m4-l3`.

**Round 1 findings, every place:**

- The doctor-rule sentence now reads «وإذا تضرّر نومك أو دراستك أو صداقاتك أو مزاجك بسبب عادة ما»
  in `y3-m3-l1` and `y3-m4-l1`, and «… بسبب شيء ما» in `y3-m4-l3`. Each says what its English
  says ("If a habit costs you…", "If something costs you…"). These are not fixed sentences.
- «لا تردّ الهجوم بهجوم» is in `y3-m2-l2` (heading; explanations of checks 2 and 3) and in
  `y3-m4-l3` (question 3, option 1 and its explanation). No «انتقام» or «تنتقم» is left. The
  sentences around it agree, and each right answer still follows from the lesson.
- Omar's cousin is a girl in `y3-m1-l3`: «أضفت ابنة عمّي» in the table, and «لم تعد ابنة عمّ عمر
  تستطيع أن ترى منشوراته. لم يتخلَّ عمر عن الإعداد، بل عدّله.» Verbs and pronouns agree.
  «ابن عمّي» is left only in `y3-m2-l3`, where it is Adam's cousin, unmarked in the English: right.
- «زلّة» and «ترتيبك / ترتيبي» are in place everywhere. No «تعثّر» and no «الترتيبات» are left. The
  feminine agreement is right («ليست حكمًا»، «كيف تبدو الزلّة»، «أن تُنهي الزلّةُ التالية
  التغييرَ»). This matches y2 («زلّة»، «ترتيب»). The forward links from `y2-m4-l2` and
  `y2-m4-l3` now match their targets, and the m2 title «الاستبعاد أو المضايقة» matches y2's
  description of this course.
- `y3-m4-l3`: «ثلاثة أشخاص بالغين: ابنة خالتها إيناس، وأمها، ومرشد المدرسة» now names three
  people. The two places where Maya says «إيناس، ابنة خالتي» (`y3-m1-l2`, `y3-m3-l2`) are single
  appositions, not lists: right.
- `y3-m1-l3` «ليتفقّد أين أنت»; `y3-m3-l2` «قد يبدو كأنه نقضٌ للثقة», «شخص بالغ ثانٍ», «خدمة
  Kids Helpline الأسترالية»: all resolved. Every Minor point was applied as written.
- "Last lesson" and "last module": `y3-m1-l1` «في الدرس الأخير من الدورة» and `y3-m3-l3`
  «الوحدة الأخيرة من الدورة» point to the final lesson and the final module, as the English
  does. Every other one says «السابق» or «السابقة»: right.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| y3-m1-l1 | pass | none |
| y3-m1-l2 | pass | none |
| y3-m1-l3 | pass | none |
| y3-m2-l1 | pass | none |
| y3-m2-l2 | pass | none |
| y3-m2-l3 | pass | none |
| y3-m3-l1 | pass | none |
| y3-m3-l2 | pass | none |
| y3-m3-l3 | pass | none |
| y3-m4-l1 | pass | none |
| y3-m4-l2 | pass | none |
| y3-m4-l3 | pass | none |

No problem found in round 2.
