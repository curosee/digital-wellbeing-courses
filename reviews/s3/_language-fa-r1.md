# s3: language check fa, round 1

Checked: `translations/fa/s3/course.yml` and the 12 lessons, each beside its English. I compared the fixed
sentences under `## Get help` with `docs/help-wording.md` by tool (exact substring match on the Persian
danger sentence and the sentence for an adult about themselves). Each appears once, under `## Get help`,
in all 12 lessons, in the English order. No placeholder, and no digit under any `## Get help` (the only
digits there are in link paths). `s3-m4-l1` opens with `## Get help` before the guess, as the English
does: four sentences, complete and in the English order. "Checks" is «وارسی می‌کند» (not «زیر نظر
دارد»); "a phone or computer they do not check, such as a friend's, when it is safe" is complete. The
fear is plain fear («ترس», «می‌ترساند») in `s3-m4-l1`, `s3-m4-l2` and `s3-m2-l1`. "Stop if it
frightens you" (`s3-m4-l2`) is an instruction («متوقفش کنید»). "Thoughts of hurting yourself" keep the
thinking («فکر آسیب زدن به خودتان»). No condition of frequency or duration is added before a doctor.

The doctor rule: "relationships" is «رابطه با دیگران» in every lesson, and the sentence is the same
wherever the English sentence is the same («لطمه به خواب، کار یا درس، رابطه با دیگران یا حال روحی
کافی است تا با پزشک مشورت کنید»). It reads naturally. The APA sentence (`s3-m2-l2`, line 48) calls the
ability of the chatbots to help someone in a crisis «محدود و غیرقابل پیش‌بینی», as the source card does.

Facts: every number, year, country and footnote mark matches, in the same order. The 1994 study names
women with «حمله‌های پرخوری» and «پرخوری افراطی» (binge eating), not bulimia, as the card `grilo-1994`
says. "We found no…" stays «پیدا نکردیم»; "did not test" is «آزمایش نکرد/نکرده است», and «نیازمود»
does not occur. «۹ بار» and «۹ سنت» are digits, and every «نه» in the course reads only as "no/not".

People: کاوه 31 (supermarket, as in the Persian s2), آرش 24, مایا 22 (a woman, a student, Adam's
flatmate and Lina's friend, as in the Persian s1 and s2), لیلا 19 (lives with her parents), علی 27 (the
third flatmate, a new name; نیما stays Maya's manager in s2 and does not appear here), نادیا 34, نگار
24, شبنم (Hana's cousin), کریم 38, مژگان (a woman, Karim's friend from work). No name means someone
else in the Persian s1 or s2, and no Latin name is left. The mixed flat and Karim writing at night to a
woman friend from work stand as in the English: nothing added, nothing softened.

The week: every weekday follows Monday → شنبه … Sunday → جمعه, in scenes, tables, plan lines and
questions. The counts hold (`s3-m3-l1`: Saturday to Tuesday of the next week is ten days; `s3-m3-l3`:
four «کامل», two «کوچک», one «شروع دوباره»; `s3-m2-l3`: 3 + 2 + 1 + 3 = ۹). Workdays and days off
make sense (calls to a brother and to Ines on Friday, the sitting on Friday, the weekend breakfast on
Thursday).

Terms: "routine" is «روال» and "habit" is «عادت» in every lesson (same counts as the English in each
lesson), so the definitions of `s3-m1-l1` and `s3-m3-l1` hold. «برگه» for the paper page, «چیدمان» for a
set-up, «لغزش», «بازگشت به الگوی قدیمی», «پابرجا» / «رفته», «برگشتم», «کامل» / «کوچک» / «شروع
دوباره», and «نسخهٔ کوچک‌تر» for the s1 smaller version are the same throughout. The label for "Get
help" is «کمک بگیرید», as on the site. «به‌جای گوشی» is the site's name of `micro-alternatives`.

Links: every s1 and s2 link text matches the Persian title of the lesson it points to («پنج روز با
توقف خودتان», «هفت روز با یک جایگزین», «پنج شب با گزارش گوشی», «بپرسید اپلیکیشن چه چیزی به شما
می‌دهد», «از یک نفر بپرسید متوجه چه چیزی می‌شود», «توافق کنید پیام‌های کار و درس از چه ساعتی منتظر
بمانند»), or paraphrases it as the English does (s1-m1-l2, s2-m1-l1). The course title is «تغییرهایتان
را نگه دارید», as the Persian `s2-m4-l3` calls it.

Language: Persian digits and punctuation throughout, no «ي» or «ك», half-spaces correct, the ezafe
written as «هٔ» and the kasra used sparingly, as in the Persian s1 and s2. No exclamation mark, no dash
as punctuation. The only Latin text is the fixed link «Find A Helpline».

`node scripts/check.mjs --course s3 --translations`: 0 errors, 0 warnings, 14 notes, all
`card.abstract-cited` on the English files. No line about `fa`.

## Rulings

**Months as seasons.** I accept the seasons for the whole course. I checked every month in the English
(`s3-m1-l1`: March, April, May, July; `s3-m2-l1`: September; `s3-m3-l1`: October; `s3-m4-l3`: July,
August). Each lesson keeps its order of events (early, middle, late spring; then mid summer; then late
summer). No lesson, table, figure, check question or right answer counts weeks or months between two
named months. The one gap the course relies on, about a month between Leo's first and second count,
follows from «وسط تابستان» → «آخر تابستان» and from the "date four weeks ahead" of `s3-m1-l2`. Iranian
month names would not serve readers in Afghanistan, whose solar months have other names, so seasons are
the right choice. Dates of sources (November 2025, December 2026) stay in the Gregorian calendar, which
is right. No change needed.

**«دخترخاله».** Keep it. Persian has no everyday word for "cousin" that leaves out the side of the
family. «دختر فامیل» is colloquial and vaguer, and it loses "cousin". Nothing in the course (cast: 26,
lives in another city) is contradicted by a cousin on the mother's side.

**«تغییر» as the label for "adjust".** The reader is almost never unsure: the label is bold in its
definition, in quotes in prose, and the verb "change one thing" is «عوض کنید», which keeps the two
apart. Two places collide and should be reworded (below, `s3-m1-l3` and `s3-m3-l3`).

**«پرونده را می‌بندد».** In everyday Persian «پروندهٔ چیزی را بستن» means to treat a matter as over
and write it off, which is what the English "closes the matter" means here. Without its object it sounds
bureaucratic. Name the object at the first two uses (below, `s3-m3-l1`); the check questions may keep
the short form.

**The week.** All correct; no change.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| s3-m1-l1 | pass | Minor: «دو تا از سه تغییرش» and «از ۵۸ نفری که این از آن‌ها خواسته شد» read colloquial and clumsy |
| s3-m1-l2 | fail | Staying reachable: Nadia's sister "to call her until then" reads as "to call her by that day" |
| s3-m1-l3 | pass | Minor: «این تغییر … این یعنی «تغییر»» makes the label and the noun collide |
| s3-m2-l1 | pass | Minor: "meta-analysis" rendered as «تحلیل»; "each" added to "after the session" |
| s3-m2-l2 | pass | Minor: «در عوض» ("instead") for "back" |
| s3-m2-l3 | pass | none |
| s3-m3-l1 | pass | Minor: «پرونده را می‌بندد» without its object; «برگرداند» for "undo" |
| s3-m3-l2 | pass | Minor: "already" dropped from Lina's "I have a next step already" |
| s3-m3-l3 | pass | Minor: «محدودیت یک ساعت روشن است» can read "the limit is on for an hour" |
| s3-m4-l1 | pass | Minor: «عصرها» for "in the evening" |
| s3-m4-l2 | pass | none |
| s3-m4-l3 | pass | Minor: «روز کوچک» for "a reduced day" |

## s3-m1-l1

Minor:
- (line 5) «بشمارید چند تا از تغییرهایتان …». «چند تا» is spoken Persian. **Write:** بشمارید چه تعداد از تغییرهایتان در استفاده از صفحه‌نمایش هنوز پابرجاست، و از ۰ تا ۱۰ نمره بدهید که چقدر مطمئنید می‌توانید دوباره شروع کنید.
- (line 68) «دو تا از سه تغییرش پابرجاست.» English: "Two of his three changes stand." **Write:** از سه تغییرش، دو تغییر پابرجاست.
- (line 44) «از ۵۸ نفری که این از آن‌ها خواسته شد، …» is a calque. **Write:** از ۵۸ نفری که چنین درخواستی از آن‌ها شده بود، فقط ۲۴ نفر در هر سه هفته زیر دو ساعت ماندند.

## s3-m1-l2

- (line 62) «… و به خواهرش می‌گوید تا آن روز به او زنگ بزند.» English: "and she tells her sister to call her until then." With a one-time verb, «تا آن روز … زنگ بزند» reads first as "to call her by that day", and the point of the sentence (stay reachable during the break: call, since the feed is off) is lost. **Write:** …، و به خواهرش می‌گوید که تا پایان این ماه، هر وقت کارش داشت، به او زنگ بزند.
- (line 32) «یک پژوهش در آلمان دیرتر را هم سنجید.» English: "One study in Germany looked later." «دیرتر را سنجیدن» is not Persian. **Write:** یک پژوهش در آلمان اثرها را دیرتر هم سنجید.

## s3-m1-l3

Minor:
- (line 89) «این تغییر به شکلی که هست دوام نیاورد، و هنوز آن را می‌خواهید. این یعنی «تغییر».» English: "The change did not hold as it is, and you still want it. That is "adjust"." The noun and the label collide. **Write:** این تغییر به شکل فعلی‌اش دوام نیاورد، و هنوز آن را می‌خواهید. جوابش «تغییر» است.
- (line 72) «… زیر هر ستون بنویسید ادامه، تغییر یا کنار گذاشتن.» Put the three labels in quotes, as in line 60. **Write:** روز هفتم، زیر هر ستون بنویسید «ادامه»، «تغییر» یا «کنار گذاشتن».

## s3-m2-l1

Minor:
- (line 28) «تحلیلی بر ۲۷ پژوهش …» English: "A meta-analysis of 27 studies". Keep the design. **Write:** یک فراتحلیل، یعنی تحلیلی که نتایج ۲۷ پژوهش را با حدود ۱۲۱٬۰۰۰ نفر با هم ترکیب کرد، ارتباطی متوسط میان استفادهٔ مشکل‌ساز از گوشی و نشانه‌های افسردگی و اضطراب یافت. (Line 30 then: «و آن فراتحلیل ارتباط‌ها را با هم ترکیب می‌کند».)
- (line 62) «در دورهٔ اول، بعد از هر استفاده پرسیدید …» English: "after the session"; "each" is added. **Write:** در دورهٔ اول، بعد از استفاده پرسیدید که یک اپلیکیشن چه چیزی به شما می‌دهد.

## s3-m2-l2

Minor:
- (line 22) «چت‌بات فوراً جواب می‌دهد و در عوض از او پرسشی می‌پرسد.» English: "It answers at once and asks him a question back." «در عوض» first reads "instead". **Write:** چت‌بات فوراً جواب می‌دهد و از او هم پرسشی می‌پرسد.
- (line 52) «دو تا از آن‌ها» is spoken Persian. **Write:** دو مورد از آن‌ها از توصیهٔ انجمن روان‌شناسی آمریکا پیروی می‌کنند، …

## s3-m2-l3

No problem found.

## s3-m3-l1

Minor:
- (line 39) «… جمله‌ای است که پرونده را می‌بندد: …» English: "The sentence to catch is the one that closes the matter". **Write:** جمله‌ای که باید متوجهش شوید، جمله‌ای است که پروندهٔ این تغییر را می‌بندد: «به هر حال خاموش است»، «حالا دیگر چرا بس کنم»، «از پسش برنمی‌آیم».
- (line 67) «… برعکس جمله‌ای است که پرونده را می‌بندد.» **Write:** آن را می‌پرسیم چون درست برعکس جمله‌ای است که پروندهٔ تغییر را می‌بندد.
- (line 59) «آرش نمی‌تواند هفتهٔ کار تا دیروقت را برگرداند.» English: "Adam cannot undo the week of late work." «برگرداند» also reads "bring back". **Write:** آرش نمی‌تواند آن هفتهٔ کار تا دیروقت را پاک کند.
- (line 35) «کسانی که کوشیدند به مسیر برگردند، کمتر احتمال داشت همان روز دوباره بلغزند.» The subject does not agree with «احتمال داشت». **Write:** احتمال اینکه کسانی که کوشیدند به مسیر برگردند همان روز دوباره بلغزند کمتر بود. (Same sentence in `s3-m3-l3`, line 52.)

## s3-m3-l2

Minor:
- (line 32) «شاید. یک قدم بعدی دارم.» English: "Maybe. I have a next step already." The "already" carries the point of the table below (the step was chosen before she spoke). **Write:** شاید. قدم بعدی‌ام را از قبل انتخاب کرده‌ام.

## s3-m3-l3

Minor:
- (line 26) «محدودیت یک ساعت روشن است.» English: "The limit of one hour is on." It can read "the limit is on for one hour". **Write:** محدودیت یک‌ساعته روشن است.
- (line 4) «… بعد تصمیم بگیرید که تغییر را ادامه دهید، تغییر دهید یا کنار بگذارید.» English: "then decide whether to keep, adjust or drop the change." The noun and the label collide. **Write:** …، بعد برای آن تغییر یکی از این سه را انتخاب کنید: «ادامه»، «تغییر» یا «کنار گذاشتن».
- (line 54) «بعضی‌ها دوست دارند شنبه یا اول ماه دوباره شروع کنند. پژوهشی از سال ۲۰۱۴ … بعد از چنین تاریخ‌هایی …» The study looked at the start of the week in the United States. Saying "the start of the week" keeps the finding true for every reader. **Write:** بعضی‌ها دوست دارند اول هفته یا اول ماه دوباره شروع کنند.
- (line 103) «پنج روز کوچک» reads "five small days". **Write:** پنج روزِ نسخهٔ کوچک نشان می‌دهد چه اندازه‌ای در زندگی فعلی‌تان دوام می‌آورد.

## s3-m4-l1

Minor:
- (line 110) «از این به بعد این خانه عصرها بی گوشی است.» English: "in the evening". «عصر» is late afternoon. **Write:** «از این به بعد این خانه شب‌ها بی گوشی است.»
- (line 30) «قاعدهٔ خود آرش برای وقت غذا، که از بهار مانده بود، …» English: "from the spring" (made in spring). **Write:** قاعده‌ای که آرش خودش بهار برای وقت غذا گذاشته بود کم‌رنگ شده است.

## s3-m4-l2

No problem found.

## s3-m4-l3

Minor:
- (line 32, line 37) «روز کوچک یا روز شروع دوباره» English: "a reduced or a restart day". **Write:** روزِ نسخهٔ کوچک یا روزِ شروع دوباره (as in `s3-m3-l3`, line 48).
- (line 22) «… که دو تا از سه تغییر پابرجاست …» **Write:** وسط تابستان روی آن نوشته بود که از سه تغییر، دو تغییر پابرجاست، و نمره‌اش ۴ بود.
- (line 111) «سه تا از چهار … دو تا از چهار» **Write:** در درس اول، از چهار تغییرتان سه تغییر پابرجا بود، و نمره‌تان ۶ بود. امروز از چهار تغییر دو تغییر پابرجاست، و نمره‌تان ۸ است. چه می‌کنید؟
- (line 32) «فکری که باید متوجهش شد، فکری است که دست می‌کشد.» English: "The thought to catch is the one that gives up." **Write:** فکری که باید متوجهش شد، فکری است که می‌گوید دست بکش.
