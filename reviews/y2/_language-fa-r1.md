# y2: language check fa, round 1

Checked: `translations/fa/y2/course.yml` and the 12 lessons, each beside `courses/y2/`, against `docs/standard.md`, `docs/help-wording.md`, `docs/format.md` (Translations) and the Persian y1 (`translations/fa/y1/`, `reviews/y1/_language-fa-r2.md`). Settings names were checked as `reviews/s2/_language-fa-r1.md` ruled. `node scripts/check.mjs --course y2 --translations`: 0 errors, 0 warnings, 12 notes (all `card.abstract-cited` on the English files). There is no line about `fa`.

**Safety, checked with a script against `docs/help-wording.md`.** The teen danger sentence and the teenager's own sentence are byte for byte exact in all 12 lessons. The friend sentence is byte for byte exact in `y2-m1-l2` and `y2-m2-l1`, the two lessons whose English has it. Each one stands in the same place as in the English. No placeholder is left, and there is no digit under `## Get help` («دوازده ماه» is in words). `y2-m4-l1` opens with `## Get help` before the guess. Its block is complete and in the English order: four sentences (the safe home, the skipped exercise, another adult today even if told to keep it secret, «به خاطر گفتن، تو در دردسر نمی‌افتی»), then the danger and own sentences. The doctor rule is as the Persian y1 writes it («یک لطمه … کافی است تا … بگویی و با پزشک مشورت کنی»). It carries no added frequency or duration. The test calls are complete instructions: `y2-m1-l1` step 4, `y2-m1-l3` step 3, `y2-m2-l1` (the mother's call, step 4), `y2-m2-l2` step 3 and `y2-m2-l3` step 2. The same holds for the chatbot rules on hurting yourself (`y2-m3-l2`), the friend sentences, and «منتظر تمام شدن … نمان» in `y2-m2-l3` and `y2-m3-l3`. There is one softened place, in `y2-m4-l2` (below).

**Facts.** The batching trial (`y2-m1-l3`) stays as careful as the English. It says: two-group comparison, «پژوهشگران آن را برای انجام آزمون‌های متعدد تصحیح نکردند», four groups «کمی با حد لازم فاصله داشت». The He 2020 change (`y2-m2-l3`) is «در مقایسه با خوابشان پیش از آن» in one group, and the other group's change is «ما نخواندیم». The New Zealand team's remark (`y2-m2-l1`) is attributed to «پژوهشگرانِ پژوهشِ وقت خواب … در نتیجه‌گیری خودشان». Every «پیدا نکردیم» survives. «نیازمود» does not occur. Numbers, years, countries and footnote marks match. Two places are wrong (`y2-m2-l1`, `y2-m3-l2`).

**People.** لیلا (15, her mother), یاسمن (16, Lina's team), دانیال (16), زهرا (17, sister of 11, her mother), سینا (13, his father, his coach), سارا (14, her mother, Grandfather), پارسا (15, two classmates). Each matches the English and the Persian y1. No name is used for two people, and no Latin name is left.

**The week.** Every weekday follows the y1 mapping: `y2-m1-l2` پنجشنبه; `y2-m1-l3` جمعه → شنبه; `y2-m3-l1` جمعه, شنبه, دوشنبه; `y2-m3-l2` پنجشنبه (twice); `y2-m3-l3` جمعه (twice); `y2-m4-l1` پنجشنبه (four times); `y2-m4-l2` یکشنبه and سه‌شنبه; `y2-m4-l3` دوشنبه, with «یکشنبهٔ معمولی» and «شب آرامِ یکشنبه» for "yesterday". School nights stay school nights and days off stay days off. The counts add up: 4+3+1+2 and 2+2+3+3 posts, 2+4+1 mood lines, 88 → 81, 23:40 → 22:20 = «یک ساعت و بیست دقیقه».

**Mechanics.** No ي or ك, no exclamation marks, no dashes, no Latin digits in the text. Half-spaces and «ـهٔ» are correct. Terms follow y1: «گزارش گوشی», «نقطهٔ توقف», «بهتر / مثل قبل / بدتر», «پرستار مدرسه», «برگه», «پرتوقع», «زنگ ساعت». «دو تا» never counts a noun.

**Settings names (rulings).**
- **iPhone «خلاصهٔ زمان‌بندی‌شده»** (`y2-m1-l1`). iPhones have no Persian menus (s2 ruling). Give the English once, in Latin, beside the Persian: «Scheduled Summary (خلاصهٔ زمان‌بندی‌شده)», with «Settings (تنظیمات)» and «Notifications (اعلان‌ها)».
- **Android «مزاحم نشوید»**. Verified on Google's Persian page (support.google.com/android/answer/9069335?hl=fa). It is under «حالت‌ها» → «مزاحم نشوید». Keep it. The sentence already says it is Android's.
- **YouTube «علاقه‌مند نیستم»**. Verified (support.google.com/youtube/answer/6342839?hl=fa). Keep it. «سابقهٔ تماشا» is also verified.
- **YouTube «این کانال را پیشنهاد نکن»**. Google's Persian label is «این کانال توصیه نشود» (same page). Change it.
- **Instagram and TikTok "Not Interested"**. These are not verified in Persian: Instagram's help page gave no text to an automated reader, and TikTok was not checked. Where the lesson names their control (`y2-m3-l1` line 30), give the English once in Latin beside «علاقه‌مند نیستم». The general term «علاقه‌مند نیستم» may stay everywhere else.
- **Limit and grey-screen search words** (`y2-m1-l3`). These are unverified. Add the English words in Latin for phones with English menus, as s2 ruled.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| y2-m1-l1 | fail | The iPhone menu is given only in Persian, and the night label «… می‌رسند» does not say that the alarm and home calls ring |
| y2-m1-l2 | fail | «گروهی که علیه یک نفر می‌شود» is not Persian |
| y2-m1-l3 | fail | «خسته‌تر از آنی که تصمیم بگیری» has no verb (summary and body). The search words work only on Persian menus |
| y2-m2-l1 | fail | «وقتی در رختخواب بودی» turns a study finding into the reader's own use |
| y2-m2-l2 | fail | «یک ساعت روی میز» reads "an hour on the desk", not "a clock" |
| y2-m2-l3 | pass | Minor: «در آن ساعت», «با پای خودت» |
| y2-m3-l1 | fail | The Instagram sentence reads "predicts how many seconds you stay or not". YouTube's label is «این کانال توصیه نشود» |
| y2-m3-l2 | fail | "a US advocacy organisation" became "a children's advocacy organisation", and the paragraph opens with Latin |
| y2-m3-l3 | fail | «ده پست اولت را رد کن» tells the reader to skip or reject the posts she must count |
| y2-m4-l1 | pass | Minor: «کار نوشتن را انجام می‌دهد» |
| y2-m4-l2 | fail | "You do not wait … twelve months" became a statement, «… نمی‌مانی، … صبر نمی‌کنی», not an instruction |
| y2-m4-l3 | fail | «یک ساعت دیرتر» reads "one hour later". The English says "a later time" |

## course.yml
- No problem. The goals are in the polite plural after the site's lead-in, as in y1. «ساعت کنار گذاشتن گوشی» is a clock time.

## y2-m1-l1
- (line 35) «مثلاً در آیفون، نامش «خلاصهٔ زمان‌بندی‌شده» است و در تنظیمات، بعد اعلان‌ها قرار دارد.» English: "On an iPhone, for example, it is called Scheduled Summary, under Settings, then Notifications." iPhones have no Persian menus, so the reader cannot find the setting by this name. **Write:** «مثلاً در آیفون، نامش Scheduled Summary (خلاصهٔ زمان‌بندی‌شده) است و در Settings (تنظیمات)، بعد Notifications (اعلان‌ها) قرار دارد.» The rest of step 2 stays: «مزاحم نشوید» is Google's Persian name.
- (line 56, figure label) «اعلان‌ها تا ۷:۳۰ صبر می‌کنند. زنگ ساعت و تماس خانه می‌رسند.» English: "Alerts wait until 7.30. The alarm and home calls ring." «می‌رسند» says only that the calls get through. It does not tell the reader that these sounds wake her at night, and an alarm does not "arrive". The caption («چه چیزی زنگ می‌خورد») and the alt text both say "ring". **Write (58 characters):** «اعلان‌ها تا ۷:۳۰ می‌مانند. زنگ ساعت و تماس خانه صدا دارند.» This is the same verb as `y2-m2-l1` («فقط زنگ ساعت و تماس‌های مادرش صدا دارند»).
- Minor: (line 28) «… در سه نوبت در روز، یا اصلاً.» Without a negative verb, «یا اصلاً» is incomplete (the same ruling as s2). **Write:** «مثل همیشه، ساعتی یک بار، در سه نوبت در روز، یا هرگز.»
- Minor: (line 42, alt) «… در هر ساعتی زنگ می‌خورند.» This has «ساعت» twice in one line, once as the alarm and once as "hour". **Write:** «تماس از خانه و زنگ ساعت هر وقت که باشد به صدا درمی‌آیند.»

## y2-m1-l2
- (line 126) «گروهی که علیه یک نفر می‌شود چیز دیگری است.» English: "A chat that turns on a person is another." «علیه … شدن» is not idiomatic and reads unfinished. **Write:** «گروهی که در آن همه به یک نفر حمله می‌کنند چیز دیگری است.»
- Minor: (line 106) «عموزاده‌ها و خاله‌زاده‌هایت». English: "Your cousins", on any side of the family. The Persian names only the children of a father's brother and of a mother's sister. It is not wrong for the question, but it narrows the English. **Write:** «خانواده‌ات در یک گروه می‌گویند چه کسی کی به خانه می‌آید. بچه‌های فامیل هم روزی چهل جوک در آن می‌فرستند.»
- Minor: (lines 18 and 118) «جواب اول ساعت‌های بی‌صدایت را از دست می‌دهد» and «روشن کردن دوبارهٔ گروه ساعت‌هایی را … از دست می‌دهد». In both, the reply itself "loses" the hours. **Write:** «با جواب اول، ساعت‌های بی‌صدایت را از دست می‌دهی، و جواب دوم دربارهٔ دوستت قضاوت می‌کند.» and «با روشن کردن دوبارهٔ گروه، ساعت‌هایی را که انتخاب کرده بودی از دست می‌دهی، و نصیحتی که کسی نخواسته بود دعوای دومی را شروع می‌کند.»
- Minor: (line 56, alt) «در سر تند» is not idiomatic. **Write:** «تماس از خانه نزدیک «همین حالا» است، خبر مدرسه و دوستی که می‌نویسد «زنگ بزن» در وسط، و حرف‌های گروه در سر دیگر خط.»

## y2-m1-l3
- (line 4, summary) «یک تنظیم در شب‌هایی هم کار می‌کند که خسته‌تر از آنی که تصمیم بگیری.» English: "A setting keeps working on the evenings when you are too tired to decide." The clause has no verb, so a native reader stops on it. **Write:** «یک تنظیم در شب‌هایی هم کار می‌کند که آن‌قدر خسته‌ای که نمی‌توانی تصمیم بگیری.»
- (line 24) The same fault. **Write:** «یک تنظیم در شب‌هایی کار می‌کند که آن‌قدر خسته‌ای که نمی‌توانی تصمیم بگیری. هر تنظیمی یک نقطهٔ ضعف هم دارد.»
- (line 65) «در تنظیمات گوشی‌ات دنبال «محدودیت» یا «زمان‌سنج» بگرد، و دنبال «خاکستری» یا «رنگ».» English: "Search your phone's settings for "limit" or "timer", and for "grey" or "colour"." On a phone with English menus, every iPhone among them, these words find nothing. **Write:** «در تنظیمات گوشی‌ات دنبال «محدودیت» یا «زمان‌سنج» بگرد، و دنبال «خاکستری» یا «رنگ». اگر منوی گوشی‌ات انگلیسی است، دنبال Limit یا Timer بگرد، و دنبال Grey یا Gray یا Colour یا Color.»

## y2-m2-l1
- (line 26) «… دیدی که استفاده از صفحه‌نمایش وقتی در رختخواب بودی با خواب کمتر ارتباط داشت.» English: "you saw that screen use once in bed was linked with less sleep". «بودی» makes it the reader's own use, but the English reports a study finding about people in general. **Write:** «در [دورهٔ اول](/courses/see-what-your-phone-does/lessons/y1-m2-l1) دیدی که استفاده از صفحه‌نمایش پس از رفتن به رختخواب با خواب کمتر ارتباط داشت.»
- Minor: (line 74) «از او بپرس» has no antecedent. **Write:** «اگر اتاقت مشترک است، از هم‌اتاقی‌ات بپرس چه چیزی برایش کمک است.»
- Minor: (line 79) «با پای خودم» means "of my own accord", not "I walk it". **Write:** «می‌نویسم «شب بخیر، فردا جواب می‌دهم»، و خودم گوشی را می‌برم و سر جایش می‌گذارم.»

## y2-m2-l2
- (lines 99 and 102) «برای چه: ماشین‌حساب، فرهنگ لغت، ساعت.» and «… یک ماشین‌حساب، یک فرهنگ لغت و یک ساعت روی میز.» English: "the time" and "a clock on the desk". «یک ساعت روی میز» reads first as "an hour at the desk", which is the ambiguity the course must avoid. **Write:** «نوشته: «سه بار رفتم گوشی را آوردم. برای چه: ماشین‌حساب، فرهنگ لغت، دیدن ساعت.»» and «آن سه چیز را به گام اول اضافه می‌کنی: یک ماشین‌حساب، یک فرهنگ لغت و یک ساعت رومیزی.»

## y2-m2-l3
- Minor: (line 26) «پژوهشگران بیشتر گوشی‌ها را در آن ساعت قفل کرده بودند». "For that time" is the half hour before bed (`evidence/sources/he-2020.yml`: a bedtime lock). **Write:** «پژوهشگران بیشتر گوشی‌ها را در آن نیم ساعت قفل کرده بودند، و هر شب برای بررسی زنگ می‌زدند.»
- Minor: (line 91) «با پای خودت». **Write:** «کار را بلند بگویی، فقط برنامهٔ کلاس‌ها را نگاه کنی، و خودت گوشی را سر جایش ببری.»

## y2-m3-l1
- (line 28) «اینستاگرام در سال ۲۰۲۳ نوشت که رتبه‌بندی‌اش پیش‌بینی می‌کند چند ثانیه روی یک پست می‌مانی یا نه.» English: "predicts whether you will stay a few seconds on a post". «چند ثانیه» reads as "how many seconds", so the sentence says that Instagram predicts a duration. **Write:** «اینستاگرام در سال ۲۰۲۳ نوشت که رتبه‌بندی‌اش پیش‌بینی می‌کند که آیا چند ثانیه‌ای روی یک پست می‌مانی یا نه.»
- (line 30) «… از «علاقه‌مند نیستم» و «این کانال را پیشنهاد نکن» می‌شود …». YouTube's Persian label is «این کانال توصیه نشود» (support.google.com/youtube/answer/6342839?hl=fa). Instagram's and TikTok's Persian labels could not be verified. **Write:** «صفحهٔ سال ۲۰۲۳ اینستاگرام بی‌صدا کردن، لغو دنبال کردن، Not Interested («علاقه‌مند نیستم») و نمایی را نام می‌برد که فقط حساب‌هایی را که دنبال می‌کنی، به ترتیب زمان، نشان می‌دهد. صفحهٔ سال ۲۰۲۰ تیک‌تاک نگه داشتن انگشت روی یک ویدیو و بعد Not Interested («علاقه‌مند نیستم») را توصیف می‌کند. صفحهٔ راهنمای یوتیوب می‌گوید که از «علاقه‌مند نیستم» و «این کانال توصیه نشود» می‌شود برای تنظیم پیشنهادهایش استفاده کرد.» (Keep the three footnote marks where they are.)
- Minor: (line 100) «چون هدف پست‌های بد کمتر است» can read "the aim of bad posts is less". **Write:** «سه تای دیگر را حذف می‌کنی، چون هدف این است که پست‌های بد کمتر شوند.»

## y2-m3-l2
- (line 40) «Common Sense Media، سازمانی مدافع کودکان در آمریکا، …» English: "Common Sense Media, a US advocacy organisation". "Of children" is added. Also, the paragraph opens with Latin, so a renderer that sets direction from the first letter shows it left to right. **Write:** «سازمان Common Sense Media، یک گروه مدافع در آمریکا، در یک اطلاعیهٔ خبری در نوامبر ۲۰۲۵ از آزمایش‌هایی گزارش داد که با آزمایشگاهی در دانشکدهٔ پزشکی استنفورد و با حساب‌های نوجوانان انجام داده بود.»
- Minor: (line 76) «هر چیزی دربارهٔ خیلی حال بد داشتن» is awkward. **Write:** «هر چیزی دربارهٔ اینکه حالت خیلی بد است، می‌ترسی یا به خودت آسیب می‌زنی را هم در آن بگذار.»

## y2-m3-l3
- (lines 26 and 66) «ده پست اول را رد می‌کند» and «ده پست اولت را رد کن». English: "scrolls through the first ten posts". «رد کردن» reads as "skip" or "reject", but the reader must look at each post to name its kind. **Write:** «یاسمن اپلیکیشن را باز می‌کند و ده پست اول را یکی‌یکی نگاه می‌کند.» and «**روز ۱.** ده پست اولت را یکی‌یکی نگاه کن.»

## y2-m4-l1
- Minor: (line 115) «… بین ساعت نه و ده کار نوشتن را انجام می‌دهد.» is stiff. **Write:** «گروه پروژهٔ فیزیک ما بین ساعت نه و ده با هم می‌نویسد.»

## y2-m4-l2
- (line 116) «منتظر پایان این هفته نمی‌مانی، و دوازده ماه هم صبر نمی‌کنی.» English: "You do not wait for the end of this week, and you do not wait twelve months." The Persian indicative reads as a forecast, not as the instruction the y1 rule gives («منتظر روز هفتم نمان»). **Write:** «منتظر پایان این هفته نمان، و دوازده ماه هم صبر نکن.»
- Minor: (line 4) «… و فقط وقتی شکست یک خط بنویس.» «شکست» can be read as the noun "defeat". **Write:** «… هفت روز به آن پایبند بمان، و فقط وقتی قاعده شکست یک خط بنویس.»
- Minor: (line 32) «اگر قاعدهٔ خانه یک ساعت مشخص است» can read "one fixed hour". **Write:** «اگر قاعدهٔ خانه یک ساعت مشخص از روز است، آخرین شروعت را انتخاب کن: …» (the wording of the y1 ruling).

## y2-m4-l3
- (line 119) «می‌شود مدتی یک ساعت دیرتر را امتحان کنم …» English: "Can I try a later time for a while". «یک ساعت دیرتر» is "one hour later", an amount the English does not give. **Write:** «قول می‌دهم مراقب باشم. می‌شود مدتی ساعت دیرتری را امتحان کنم، و بعد ببینیم چطور پیش می‌رود؟»
- Minor: (line 22) «تحقیق تاریخ». **Write:** «دوشنبه است، ساعت ۱۶:۰۰، چهار هفته بعد از تحقیق درس تاریخ.» This is the term of `y2-m1-l1`.
