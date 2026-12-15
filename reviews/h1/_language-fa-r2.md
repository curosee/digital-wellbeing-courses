# h1: language check fa, round 2

I checked the lessons after the editor applied round 1 (`_translation-fa-fixes-r1.md`). I read
each changed sentence again in its paragraph, beside the English. `node scripts/check.mjs --course h1
--translations` reports 0 errors and 0 warnings, and no line for `fa`.

Safety first:

- **Help first.** `h1-m1-l2` still opens with `## Get help` (line 10), before `## Your guess` (18).
  The block is complete and unchanged, apart from «همسر یا شریک زندگی‌تان», which it already had.
- **Fixed sentences.** These still match `docs/help-wording.md` byte for byte. The danger
  sentence and the row `h` sentence are in all 12 lessons, and the row `s` sentence is in
  `h1-m4-l1`, `h1-m4-l2` and `h1-m4-l3` only.
- **Fear lines.** All nine are untouched and complete.
- **Direct question.** «به پایان دادن به زندگی‌ات فکر می‌کنی؟» stands three times in `h1-m1-l2`,
  unchanged.
- **Other checks.** There is no bare «همسر» and no «شریک» on its own. I found no stray Latin
  outside names (GambleAware, the English name of CRAFT), no ي, ك or ۀ, and no doubled word left by
  an edit.

The round 1 findings are resolved in every place:

- **Partner.** These sentences now read «همسر یا شریک زندگی»: the rules, safety and fact
  sentences in m1-l1:127, m1-l2:43, 50, 70, 76, 114 and 119, m3-l1:114, and m4-l1:30 and 119.
  WHO's "partner violence" is «خشونت از سوی همسر یا شریک زندگی». Scenes say «شریک زندگی».
  m4-l1:28 keeps «همسر یا شریک عاطفی» for the 2025 study, which is right for "adults in romantic
  relationships". The new wording reads correctly in the sentences around it. In m1-l2 question 3,
  «از سر دلسوزی این کار را می‌کند» and «هر دلیلی که بیاورد» still point to the partner. In m1-l2:70,
  «دلیلی که او می‌آورد» follows on clearly.
- **Lina and Behzad (m1-l1:12, 22).** «لیلا … شریک زندگی‌اش، بهزاد، کنارش دراز کشیده» reads
  naturally. In current written Persian «شریک زندگی» is a common, respectful way to name the
  person one lives with, married or not, and the sentence does not stop the reader. No change.
- **"No hours" (m1-l3:89).** It now reads «ننویسید آن فرد چند ساعت پای صفحه‌نمایش بود», so it no
  longer clashes with the «روز و ساعت» column.
- **Invitation (m3-l3:28).** It now reads «می‌آیی سالادش را درست کنی؟», an invitation that is easy
  to refuse. Line 34 («کوکو را پخت») still agrees with it.
- **m2-l3.** «در این برنامه» stands at 63 and 72. The right answer of question 3
  («شاید جایی هم به او می‌دهد …») now completes the guess, and «خوشم می‌آید» reads naturally.
- **Caption (m1-l2:44).** It now reads «کودک یا بزرگسالی هم که … اگر بی‌مراقبت مانده باشد، کمکِ همین
  امروز لازم دارد». The sentence is clear, and «بی‌مراقبت» is also used in m3-l1:71.
- **CRAFT (m3-l2:53).** The English name appears once, between Persian words, so it displays in
  order. The later mentions use the acronym.
- **NSW body (m3-l1:69).** It is named by its service and given its English name from the card.
  The meaning is now right. See the one Minor point below.
- **"Assess a diagnosis".** The fix is in course.yml:10 and m2-l2 lines 4 (both sentences), 5 and
  30. m2-l2:32 keeps «سارا نمی‌تواند او را ارزیابی کند», which is right: there, "assess" is
  about the person.
- **Minor points.** All are applied as written, and none broke the sentence around it:
  m1-l1:105, m1-l2:62, 68 and 110, m1-l3:72, m2-l1:39, m2-l2:26, m3-l1:71 and 73, m3-l2:39,
  m3-l3:50, m4-l1:28 and 49, and m4-l3:75.
- **«نگرانی آهسته».** It is not changed. This was a suggestion, not a fault, and the term is the
  same everywhere.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| h1-m1-l1 | pass | None |
| h1-m1-l2 | pass | None |
| h1-m1-l3 | pass | None |
| h1-m2-l1 | pass | None |
| h1-m2-l2 | pass | None |
| h1-m2-l3 | pass | None |
| h1-m3-l1 | pass | Minor only |
| h1-m3-l2 | pass | None |
| h1-m3-l3 | pass | None |
| h1-m4-l1 | pass | None |
| h1-m4-l2 | pass | None |
| h1-m4-l3 | pass | None |

## h1-m3-l1

- Minor: (line 69) "GambleAware، سرویس دولت ایالت نیو ساوت ولز در استرالیا برای کمک به کسانی که از قمار آسیب دیده‌اند، برای خویشاوندان کسی که قمار می‌کند مطلب می‌نویسد." The meaning is right, but two «برای» in one sentence make it heavy. **Write:** «GambleAware، سرویس دولت ایالت نیو ساوت ولز در استرالیا که به آسیب‌دیدگان از قمار کمک می‌کند، برای خویشاوندان کسی که قمار می‌کند مطلب می‌نویسد.»
