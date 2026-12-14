# h3: language check fa, round 2

I checked every finding of `_language-fa-r1.md` against `translations/fa/h3/` as it stands now,
and the editor's record `_translation-fa-fixes-r1.md`. I then read each changed passage again
beside the English, together with the text around it and the questions that depend on it. I
translated none of it.

`node scripts/check.mjs --course h3 --translations`: 0 errors, 0 warnings, 4 notes, none about `fa`.

Checked with a tool, again:

- The danger sentence and row `h` are byte for byte once in each of the 12 lessons. Row `s` is
  in `h3-m1-l3` only. The two child sentences are in `h3-m3-l2`. All match the English counts.
- There is no digit under `## Get help` outside link paths. There is no placeholder, no Arabic ي
  or ك, no Latin digit in running text and no ASCII ? ; !.
- `## Get help` comes first in `h3-m3-l1` only. Its opening block has the same four sentences as
  round 1 plus the two fixed ones. It is in its place and complete.
- The fear line is unchanged: «اگر از آن فرد می‌ترسید» and «اگر از واکنش آن فرد می‌ترسید», as in
  the Persian h1 and h2.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| h3-m1-l1 | pass | None |
| h3-m1-l2 | pass | None |
| h3-m1-l3 | pass | None |
| h3-m2-l1 | pass | None |
| h3-m2-l2 | pass | None |
| h3-m2-l3 | pass | None (unchanged) |
| h3-m3-l1 | pass | None |
| h3-m3-l2 | pass | None |
| h3-m3-l3 | pass | None |
| h3-m4-l1 | pass | None |
| h3-m4-l2 | pass | None |
| h3-m4-l3 | pass | None |

## Round 1 findings, each place

- **Noah's line** (`h3-m3-l1`) reads «پس دیگر مرده و زنده‌ام فرقی نمی‌کند.» in the summary
  (line 4) and the scene (line 36). These are the only places the English quotes it. Karim's
  answer, the guess and the right answer of question 2 still follow.
- **The son's hint** (`h3-m4-l3`, question 3, line 111) reads «پس دیگر کسی مجبور نیست خیلی بیشتر
  از این تحملم کند.» The hint about not being there is back. The right answer (ask, stay, get help
  today, ask again) and its explanation («جمله را جدی می‌گیرید») follow from it.
- **"Be there"** (`h3-m3-l1`, line 74) is now «کنارش باشید و بی‌داوری گوش بدهید». The course's
  step "stay" is «کنارش بمانید» in the opening block, the alt, the figure item, the plan line, the
  takeaway and the summary, and «کنارش ماندن» in the caption. The two stay apart, as in English.
- **The five steps** have one wording and one order everywhere they appear:
  «بپرسید، کنارش بمانید، کمک کنید در امان بماند، کمک بگیرید، در تماس بمانید». Ask and get help
  share no verb. "Help keep them safe" is not "ensure their safety".
- **The caption** of the figure in `h3-m3-l1` is 199 characters long:
  «پرسیدن، کنارش ماندن، کمک به در امان ماندنش، کمک گرفتن و در تماس ماندن از سازمان جهانی بهداشت و
  مؤسسهٔ ملی سلامت روان آمریکا می‌آیند. تصمیم نگرفتن دربارهٔ پول آن شب، دوباره پرسیدن و روز آرام
  نظر ماست.» The first sentence gives the five steps in the course's words and credits them to the
  two bodies. The second gives the three points that are ours and says so. The split matches the
  English. «نظر ماست» means the same as the course's usual «دیدگاه ماست»; the shorter form is
  acceptable here because of the length limit.
- **The plan for a threat** (`h3-m3-l1`, line 82) reads «آن مرز را نگذارید تا وقتی که یک خط کمک یا
  یک پزشک به شما کمک کرده باشد برای امنیت خودتان برنامه‌ای بریزید.» It is still an instruction.
  "Or a doctor" is kept, and the plan comes before the limit.
- **The doctor rule** (`h3-m1-l1`, line 128) reads «لطمه به خواب، کار، پول، رابطه با دوستان یا حال
  روحی کافی است تا هر کسی با پزشک مشورت کند.» Against the English of h3 ("sleep, work, money,
  friends or mood"), all five items are there and «یا درس» is gone. The rest of the paragraph is
  unchanged and still reads correctly. The child's list in `h3-m3-l2` (line 112) is now «خواب،
  مدرسه، رابطه با دوستان یا حال روحی», as the English has it.
- **The FTC sentence** (`h3-m2-l2`, line 32) reads «برای بزرگسالان ۶۰ ساله و بالاتر کمتر از
  بزرگسالان جوان‌تر پیش آمد که پول از دست بدهند، و وقتی از دست دادند، مبلغ بیشتری از دست دادند.»
  It agrees with the English and with the source card `ftc-2026-older-consumers`: they lost money
  at a lower rate than younger adults, and when they did, their median loss was higher. Nothing is
  reversed, and "Scams reach every age" before it still holds.
- **Relatives**:
  - «عمویش | دخترخاله‌ام» (`h3-m1-l1`) and «دخترخاله‌اش» (`h3-m1-l3`) refer to the same cousin
    of Lina.
  - «مهمانی پسرعمویت» (`h3-m1-l2`): question 3's «چهارشنبه به مهمانی نیامدی» still points to it.
  - «خاله‌تان … پسرخاله‌تان … کارت بانکی‌اش» (`h3-m4-l3`): the right answer («پول مال خود اوست
    … پیش پزشکش») and its explanation still follow.
  - No «بستگان» wording is left in the scenes.
- **Minor points**:
  - course.yml, module h3-m2 summary: «بر سرشان با یک خویشاوند سالمند توافق شده است».
  - `h3-m1-l1`: «لیلا جدولش را می‌کشد.»
  - `h3-m2-l1`: «موجودی برای پرداخت اجاره کافی نیست».
  - `h3-m3-l3`: «همان بزرگسالی از درس قبل».
  - `h3-m4-l1`: «خودش و به‌تنهایی، تصمیم گرفت», «ساعت چهار صبح» and «یک کار فقط برای خودم».
  - `h3-m4-l3`: «عقب کشیدن کاری را که … تغییر نمی‌دهد».

  Each is in place and reads well where it stands.

## Ruling on `h3-m4-l2`, «می‌گوییم»

The editor's «ما این جمله را می‌گوییم چون راست است، …» is right, and my round 1 wording
«می‌گفتیم» was wrong. The ruling of `reviews/p1/_language-fa-r2.md` sets the rule for Persian:
"We would …" states our view in the present, never in the past imperfect. The past imperfect reads
as "we used to say it", a past habit. The present keeps the point of round 1: it drops the stronger
«باید گفت» and says what we do and why.

In context, the sentence comes after «پیشنهاد نمی‌کنیم», which is also in the present. It is
followed by «هیچ پژوهشی … سراغ نداریم», which marks the view as ours. The paragraph says the same
as the English.

No new problem was found in any changed lesson.
