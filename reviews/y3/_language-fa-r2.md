# y3: language check fa, round 2

Read beside the English and beside round 1 and `reviews/y3/_translation-fa-fixes-r1.md`: `course.yml` and every lesson the editor changed. I read the changed passages again together with their paragraph, the check questions that rest on them and the right answers.

`node scripts/check.mjs --course y3 --translations`: 0 errors, 0 warnings, 3 notes (`card.abstract-cited`, English lessons). No line about `fa`.

Checked again with a tool:
- The danger sentence (teen form), the teen sentence about themselves and the teen sentence about a friend are byte-identical to `docs/help-wording.md` in all twelve lessons.
- They come in the same lessons and order as the English.
- `## Get help` is first in `y3-m1-l1`, `y3-m1-l2`, `y3-m1-l3`, `y3-m2-l2` and `y3-m3-l2`, and after `## Takeaway` in the others.
- No digit appears under `## Get help` outside link paths.
- No round 1 wording is left: «همه به … حمله», «دخترخاله یا پسرعمو», «بیشتر یک سال», «دلیل را بخوان», «شروع می‌شود» in the question rule, «ندیده‌ام» for accounts, «جواب می‌دهد پیشنهاد», «تنها ببینیم», «motivational interviewing», «احتمالی».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none («همه» gone from the module summary and the description) |
| y3-m1-l1 | pass | none |
| y3-m1-l2 | pass | none |
| y3-m1-l3 | pass | none |
| y3-m2-l1 | pass | none |
| y3-m2-l2 | pass | none |
| y3-m2-l3 | pass | none (unchanged) |
| y3-m3-l1 | pass | none |
| y3-m3-l2 | pass | none |
| y3-m3-l3 | pass | none (unchanged) |
| y3-m4-l1 | pass | none |
| y3-m4-l2 | pass | none |
| y3-m4-l3 | pass | none |

## What I verified, by place

- **y3-m1-l1, opening block:** unchanged and complete. It says: not your fault, and no trouble for telling. Stop answering, and do not pay or send more. Delete nothing. No screenshot, forward or showing of the picture. An adult today, even if told to keep it secret. The screenshot rule (line 58) reads «هرگز اسکرین‌شات نگیر، کپی نکن و برای کسی فوروارد نکن». The rule now covers the act the English names and no more. The other parts hold in their places and with the English force: a screenshot of messages and account name is proof where no picture shows; when unsure, none, and the chat is kept and written down on paper. No sentence permits copying a picture or forbids the allowed proof. Count lines «در یک گروه به من حمله می‌کنند» and «از یک قرار یا یک گروه کنار گذاشته می‌شوم»; «در درس آخر دوره».
- **y3-m1-l2, opening block:** «هر وقت بخواهی می‌توانی از گفت‌وگو بیرون بروی، و هیچ تصویر جنسی‌ای از خودت نفرست.» It is still four sentences of its own plus the two fixed ones. The rule on sending is a plain prohibition, as strong as the English "you send no sexual picture of yourself", and no stronger. The next sentence (already sent: not your fault) still follows it. Line 56, «یکی از بچه‌های فامیل که بزرگسال است», names no gender and no side, like "a cousin".
- **y3-m1-l3:** «خیلی از حساب‌ها مال کسانی است که هرگز ندیده‌ام»; the goal and takeaway say «هر تنظیم تازه»; «هر تغییر یک آزمایش است» (line 54) stays and matches "Each change is a trial". Check question 1 still follows from the three choices.
- **y3-m2-l1:** «قرار» in the title, Try it and `**If:**` line; «برنامه‌اش را چیده بودند» in the guess reads as "planned" and may stay; «و لازم نیست تنهایی حلش کنی».
- **y3-m2-l2, opening block:** unchanged and complete, with the friend sentence in place. «دنبال «گزارش» یا Report بگرد» keeps the English step (help pages, the word "report"). «امروز می‌خواهیم معلمت را خصوصی ببینیم». Check question 3 has no «همه», and its right answer still follows from the Sam paragraph.
- **y3-m3-l1:** the rule «سؤالی با «چطور» یا «چه» است، و با «آره» یا «نه» نمی‌شود جوابش را داد» fits every open question in the lesson: the guess answer, Leo's question, the plan line and the answer to check question 1. Leo's «می‌خواهی بشنوی من چه فکر می‌کنم؟» contains «چه» but is a yes/no question, as in the English. It is the ask-before-advice step, and the second half of the rule keeps it apart. Dropping the Latin leaves the sentence whole.
- **y3-m3-l2, opening block:** unchanged and complete. «فکرها و احساس‌های یک دوست دربارهٔ خودکشی» reads naturally and says no more than "a friend's suicidal feelings".
- **y3-m4-l1:** the summary «از چند روز تا نزدیک یک سال» agrees with the 335 days of the body, figure and check question 1; «ببین چرا»; «هنوز قطعی نمی‌دانند». «شرایط» is kept, as allowed.
- **y3-m4-l2:** «جمله‌ای که کارساز است» now points to Omar's repeated offer, and the help block has no «همه».
- **y3-m4-l3:** the table, the count list and Maya's paragraph use the same words as `y3-m1-l1`. The table links still name the right lessons. The answer to check question 5 matches «ببین چرا» in `y3-m4-l1`.

No new problem found.
