# t1: language check ar, round 2

I read the editor's record `_translation-ar-fixes-r1.md`, and then every changed line in its
lesson, beside the English. `node scripts/check.mjs --course t1 --translations` gives 0 errors,
0 warnings and no line about `ar`.

**Safety:**

- **Fixed sentences.** I compared them with a tool (`grep -F` with the strings of
  `docs/help-wording.md`), and they match byte for byte. They stand in the same lessons as in the
  English: the danger sentence and the teacher's sentence in all 15, the sentence about another
  adult in `t1-m2-l1` only, and the adult's own sentence in `t1-m4-l2`, `t1-m4-l3` and `t1-m4-l4`
  only.
- **Opening help block of `t1-m4-l1`.** It is still first. Its four instructions are complete and
  in the English order.
- **The three sentences on a sexual image**, compared with the English verb by verb. There is no
  screenshot clause left, and «تنسخوها / ينسخوها» stands alone for "copy".
  - `t1-m1-l3` (line 109): look, copy, forward, keep, show to anyone; do not delete; do not ask
    the pupil to delete; tell the lead at once. All are present, in the English order, and nothing
    is added.
  - `t1-m3-l1` (line 108): do not ask to see it; look, copy, forward, keep, show to anyone; do not
    delete; do not ask the pupil to delete; the same day, or at once for an image. All are present,
    in the English order, and nothing is added.
  - `t1-m4-l1` (line 68): view, copy, share, save; "never ask a child to share it" is «وألّا
    يطلبوا أبدًا من طفل أن يشاركها مع أي أحد»; not deleting; not asking the pupil to delete;
    report at once, even when seen by accident; do not contact the sender. «مع أي أحد» only spells
    out that the English "share it" names no recipient. It adds no action and narrows nothing, and
    the verb is now the same as the staff's «ولا يشاركوها». The forwarding gap of round 1 is closed.

**Round 1 findings, each resolved wherever it occurred:**

- «رسالة تخصّ المدرسة» is in all four singular places: `t1-m1-l3` row (د), `t1-m4-l2` plan line and
  check option, and `t1-m4-l3` task step 2. No «رسالة من المدرسة» is left. In step 2, «أن تنتظر» now
  agrees with «رسالة».
- `t1-m2-l3`: «تشترط الموافقة على ما يُرسل إلى البيت» is in both places (lines 35 and 68), and both
  sentences now make sense.
- The three grammar errors are fixed:
  - «تستطيعون أنتم ووليّ الأمر» (`t1-m2-l2`)
  - «وأحضروا» (`t1-m4-l3`)
  - «رقمكم الثاني اليوم» (`t1-m4-l4`, check 4); the right answer, "my first count from paper",
    still follows.
- Other fixes:
  - «المضايقة على الإنترنت» (`t1-m1-l1`)
  - «ولا تكتبوا أبدًا اسم أحد» and the rows «(أ)» to «(د)» in the `t1-m1-l3` table, which now
    match the text and the check questions
  - «وحدها كان فيها خمسة» (`t1-m4-l4`)
- «من قبل» for "already" is gone. The «من قبل» left in `t1-m1-l1` (guess), `t1-m4-l3` (line 44)
  and `t1-m4-l4` (check 4) all mean "before", which is right.
- "Hold" is «ثابروا / المثابرة» in `course.yml`, in the titles of `t1-m3-l1` and `t1-m3-l4`, in the
  goal of `t1-m3-l4` and in the link text in `t1-m1-l2`. It reads well and agrees everywhere.
  «يُلتزم بها» (the `t1-m3-l1` figure) and «يلتزم بالقاعدة» (`t1-m3-l4`, check 3) remain. Both
  are natural, and round 1 did not flag them.
- «نقترح» or «لا نُلصق نحن» now stands for "we would" in `t1-m2-l3`, `t1-m3-l2`, `t1-m3-l3` and
  `t1-m4-l2`.

**Changes I did not ask for:**

- `t1-m4-l1` guess stem: «يقول عَرَضًا زميلٌ لتلميذة عمرها 12 سنة في صفّها إن شخصًا أكبر سنًّا
  يكتب لها في الليل.» It is correct. The classmate, the girl of 12, "at night" and "someone older"
  are all as in the English, the pronoun now follows its noun, and the right answer still follows.

Every changed sentence agrees with its neighbours, and each right answer still follows from its
lesson.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| t1-m1-l1 | pass | none |
| t1-m1-l2 | pass | none |
| t1-m1-l3 | pass | none |
| t1-m2-l1 | pass | none |
| t1-m2-l2 | pass | none |
| t1-m2-l3 | pass | none |
| t1-m2-l4 | pass | none |
| t1-m3-l1 | pass | none |
| t1-m3-l2 | pass | none |
| t1-m3-l3 | pass | none |
| t1-m3-l4 | pass | none |
| t1-m4-l1 | pass | none |
| t1-m4-l2 | pass | none |
| t1-m4-l3 | pass | none |
| t1-m4-l4 | pass | none |
