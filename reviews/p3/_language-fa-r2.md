# p3: language check fa, round 2

Checked: the 12 lessons changed after `reviews/p3/_language-fa-r1.md` (record: `reviews/p3/_translation-fa-fixes-r1.md`), each read again beside the English, and `p3-m4-l3` and `course.yml` for the module titles and the cross-references.

`node scripts/check.mjs --course p3 --translations`: 0 errors, 0 warnings, no line about `fa`; the 5 notes are `card.abstract-cited` on the English files.

Safety, checked again with a tool in all 13 lessons. The danger sentence and the parent's sentence under `## Get help` match `docs/help-wording.md` byte for byte, in every lesson whose English has them. `## Get help` stands first only in `p3-m2-l2`. There is no digit under any `## Get help`. Reserved headings, `[x]` positions and footnote marks are the same as in the English.

The opening block of `p3-m2-l2` is unchanged and still matches the English step by step. It is four sentences, with every verb in order:

- کنار فرزندتان بمانید، بگویید تقصیر او نیست
- هیچ‌کس نباید جواب بدهد، پول بپردازد یا پاک کند
- اسکرین‌شات نگیرید، کپی نکنید، نفرستید، نشان ندهید، «حتی اگر ساختگی باشد یا با هوش مصنوعی ساخته شده باشد»
- حساب را گزارش کنید، همین امروز مراجعه کنید

The four exceptions in `p3-m1-l1`, `p3-m1-l3`, `p3-m2-l3` and `p3-m2-l4` are word for word the same after their opening clause.

Round 1 findings, each place:

- «شب مدرسه / شب‌های مدرسه» is gone from the course. The new wording is used in these places:
  - `p3-m1-l2` l.22: «شبی که فردایش مدرسه است».
  - `p3-m4-l1` l.30 (caption): «شب‌هایی که لیلا فردایش مدرسه دارد».
  - `p3-m4-l1` l.51 (table): «شب‌هایی که فردایش مدرسه است، تا وقتی گوشی به جای شبش برود».
  - `p3-m4-l2` l.12 and l.22.

  All of them say a night before a school day, in a parent's words. The plan line «اگر این شب‌ها به خوابت یا درس و مدرسه‌ات لطمه بزند» (m4-l1 l.67) refers back to those nights and no longer reads «درست». The week still fits: Laila's lock on جمعه before the شنبه exam, her lines on شنبه, دوشنبه and سه‌شنبه, and homework for چهارشنبه.
- `p3-m4-l1` l.77: «در همین پژوهش» now carries the Geurts null for the whole study.
- `p3-m3-l2` l.30: «یکدست‌تر بودند تا برای وقت صفحه‌نمایش» now compares the links with each other, as the English does.
- `p3-m2-l2` l.32: «گوشی‌اش را در دست دارد، و خودش می‌لرزد».
- `p3-m4-l2` l.50: «۹ علامت … ۹ بار». This is the only nine in the course. The other «نه» in the course are negations.
- `p3-m2-l3` l.40: the caption now reads «همان پژوهش انجام‌شده در چین که بالاتر آمد».
- `p3-m2-l4` l.71: «پشتش بنویسید: روز، و یک کلمه». Day 5 («پشت کارت‌ها را با هم بخوانید») still follows from it.
- Minor points, all applied:
  - «روبه‌راه» (2 places).
  - «بچه‌های فامیل».
  - «به آن خندیده‌اند».
  - The alt «محروم شدن از یک پلتفرم».
  - «خیلی غمگین» in `p3-m2-l1` and `p3-m2-l3`.
  - «۶۸٪ از جوانان».
  - «چهار شیفت تا دیروقت», which still fits «این چهار شب» later in the scene.
  - «بی‌آنکه» twice.
  - «از چهار شب، هیچ شبی» and «هیچ شبی در هفتهٔ پیش». The counts are still ۳ از ۴ and ۲ از ۳.

Every right answer still follows from its lesson. In `p3-m4-l1` this includes question 1 (روزهای بدون مدرسه), question 2 and question 3. In `p3-m4-l2` it includes the guess and question 3. No new problem was found.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| p3-m1-l1 | pass | |
| p3-m1-l2 | pass | |
| p3-m1-l3 | pass | |
| p3-m2-l1 | pass | |
| p3-m2-l2 | pass | |
| p3-m2-l3 | pass | |
| p3-m2-l4 | pass | |
| p3-m3-l1 | pass | |
| p3-m3-l2 | pass | |
| p3-m3-l3 | pass | |
| p3-m4-l1 | pass | |
| p3-m4-l2 | pass | |
| p3-m4-l3 | pass | |
