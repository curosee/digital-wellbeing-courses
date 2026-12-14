# p2: language check fa, round 1

Checked: `translations/fa/p2/course.yml` and the 12 lessons beside `courses/p2/`, with `docs/standard.md`, `docs/help-wording.md`, `docs/format.md` (Translations), the Persian p1 (`translations/fa/p1/`) and the site's `messages/fa.json`.

`node scripts/check.mjs --course p2 --translations`: 0 errors, 0 warnings, no line about `fa`. The 13 notes are `card.abstract-cited` on the English files.

Checked with a tool in all 12 lessons:

- Under `## Get help`, the danger sentence and the parent's sentence match `docs/help-wording.md` byte for byte. Each stands once, in the English place. No placeholder is left.
- The footnote marks and the internal links are the same as the English, in the same order.
- No Latin digit appears in the text, no Arabic-only letter (ي ك), no exclamation mark and no dash. No stray ZWNJ problem was found («می‌», «‌ها», «‌تر»), and every ezafe is «هٔ».
- The doctor rule is the Persian p1 sentence word for word: «لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک فرزندتان مشورت کنید». It stands in all 12 lessons, with no condition of frequency.
- The other safety rules are complete, in order and given as instructions:
  - No device is taken from a child's hands (m1-l1, m2-l3, m3-l1, m4-l2).
  - «هرگز روی گوشیِ خودِ نوجوان» (m3-l1).
  - «گوشی‌اش را خاموش نکنید و اینترنت را قطع نکنید» (m3-l1).
  - Help comes from outside the family (m1-l2, m1-l3).
  - The sextortion steps and «همان روز» (m2-l1).
  - «هر ساعتی که باشد، می‌توانید ما را بیدار کنید» (m4-l2).

People:

- هانیه (mother), کریم (her husband), الیاس (12), نازنین (9), ندا (mother), رامین (13), یاسمن (5), and Nadia's father. Each name stands for one person in every scene, table, figure and question, with the English age, family and relationships.
- No Latin name is left.
- None of these names is used in the Persian p1 (سارا، علی، سام، رضا، نگار، مریم، امید).
- The check questions say «پسرتان» and «دخترتان».

Site words match `messages/fa.json`:

- «برگهٔ مشاهده», and its columns «روز و ساعت، چه اتفاقی افتاد، چه کردم یا چه گفتم، متوجه چه چیزی شدم».
- «نقشهٔ صفحه‌نمایش‌ها», and its column «شب را کجا می‌گذراند».
- «ادامه، تغییر یا کنار گذاشتن», «کمک بگیرید» and «برنامهٔ رسانه‌ای خانواده».

«جلسهٔ بازبینی» stands for every "check-in" (the counts match the English in each file). The p1 links say what the Persian p1 says: «کلید» for autoplay, «واحدهای خود اپلیکیشن», «بدون دست زدن به چیزی که در دست … است», the one line «کی، کجا، چه کسی، کدام صفحه‌نمایش».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only ("set-up" is «چیز» here, «مورد» elsewhere) |
| p2-m1-l1 | fail | «نسخهٔ دست‌نوشتهٔ نویسندگانش»: "the authors' manuscript" read as a handwritten copy |
| p2-m1-l2 | fail | Safety: «از فرد دیگری در همان خانه» narrows "another person there" to the household |
| p2-m1-l3 | fail | Safety: the same narrowing |
| p2-m2-l1 | pass | Minor only (see ruling 1) |
| p2-m2-l2 | pass | Minor only |
| p2-m2-l3 | fail | «نسخهٔ دست‌نوشتهٔ نویسندگانش» again |
| p2-m3-l1 | pass | None |
| p2-m3-l2 | pass | Minor only |
| p2-m3-l3 | pass | None |
| p2-m4-l1 | pass | Minor only (an ambiguous «ساعت») |
| p2-m4-l2 | fail | Fact: «این بخت را ۱٫۷۹ برابر», after «احتمال», reads as a risk; "the missing trial" became a trial "not yet done" |
| p2-m4-l3 | pass | Minor only |

## Rulings on the translator's unsure points

**1. «پسرخالهٔ الیاس» (p2-m2-l1, line 22).** This is not a fail.

- The cousin appears only in this sentence. The p2 cast (`reviews/p2/_cast.md`) gives him no gender and no side. `courses/p3/` has no "cousin" in Hana's family: the only "cousins" (p3-m1-l3) belong to Rosa's family.
- So nothing contradicts «پسرخاله». Persian has no common word for "cousin" without gender and side. «عموزاده» and «خاله‌زاده» still name a side. «یکی از اقوامش» states less, but it loses "cousin".
- Keep «پسرخالهٔ الیاس». It is the everyday default, and the French and Spanish translations keep a masculine "cousin" too. If the editor wants to state less: «تا هفتهٔ پیش مال یکی از اقوامش بود، و حالا مال خود الیاس ۱۲ ساله است.»

**2. «شش مورد» for the six set-ups.** It reads at once where the list is near: m1-l1 Try it, the m4-l3 table and Try it, the course goal «از شش مورد این دوره». Standing alone it does not. Examples: «شش مورد خانه‌تان» (m1-l1 summary), «امشب شش موردتان را» (m4-l3 guess).

"Set-up" is not always the same word:

- «شش چیز» in course.yml (description) and m1-l1 line 72.
- «چیزی که در خانه راه می‌اندازید» in m4-l3 (lines 18, 43, 47, 49).
- «هیچ تنظیمی» in m2-l1 line 71, which is right there because it means a setting.

Keep «مورد» as the one noun. At a first mention or a mention that stands alone, say once what the six are: «شش موردی که در خانه راه می‌اندازید». See the Minor lines.

**3. «جلسهٔ بازبینی» for the weekly check-in.** Keep it. It is clear and defined in m1-l3, and it is used for every "check-in" in all 13 files. «جلسهٔ خانوادگی» (m1-l3 line 124, "a family meeting") and «گفت‌وگوی خانوادگی» (m1-l1 line 66, "our next family talk") follow other English words, and they are right.

**4. «خیلی غمگین» for "very low".** Beside «نگران», as in p1, it is right: m4-l1 line 117, about a child who lies awake.

In the night exception of m4-l2 (lines 30, 70, 105, 115) it is too narrow. «غمگین» names sadness only. A child who is frightened, threatened or feels very bad in another way reads that the phone may not be taken. That narrows a safety rule. Use «حالش خیلی بد است» there. It covers feeling very low, and it does not let a frightened child read themselves out.

**5. Dinner at 18:30.** Nothing contradicts the hour. It is always «شام». The evening around it is «شب» or «سر شب» (m1-l2 line 47 «دیروقتِ شب», m1-l3 line 71 «از شب محافظت می‌کند»), which is normal Persian for 18:30. No «عصرانه» or «ناهار» appears.

**6. The Iranian week.** The English has two weekdays, both "Monday" (m1-l3 lines 73 and 108). Both are «شنبه», as in p1.

With day 1 on Saturday, days 1 to 5 fall from Saturday to Wednesday, and days 6 and 7 fall on Thursday and Friday, without school. «از شنبه» is the day after day 7. The marks still add up:

- three circles on the 18:30 rule, and two on Hana's phone rule;
- Elias: 4 of 7, with no school on day 6;
- 4, 4, 3, 4, 4, 4, 4 on the night shelf;
- Hana's count of 4.

«شب‌هایی که فردایش مدرسه است» and «شب‌هایی که فردایش تعطیل است» render "school nights" and "nights before a free day" exactly.

## course.yml

- Minor: (line 4) "You set up six things at home … each module has seven days of trying one set-up". «شش چیز … یکی از این شش چیز» uses another word than the «شش مورد» of the goals and lessons. **Write:** «شش مورد را در خانه راه می‌اندازید، یکی پس از دیگری.» and «… چون هر ماژول هفت روز امتحان کردن یکی از این شش مورد را دارد.»

## p2-m1-l1

- (line 55) «یک تحلیل از سال ۲۰۲۵، که ما نسخهٔ دست‌نوشتهٔ نویسندگانش را خواندیم». English: "A 2025 analysis, which we read as the authors' manuscript". To a parent, «دست‌نوشته» is a handwritten text, so this says we read the authors' handwriting. The English means the authors' own version of the article before the journal's edit (an accepted manuscript). **Write:** «یک تحلیل از سال ۲۰۲۵، که ما متن نویسندگانش را پیش از چاپ در مجله خواندیم، نتایج ۲۳۸ پژوهش از ۳۸ کشور را با هم ترکیب کرد.»
- Minor:
  - (line 4) «شش مورد خانه‌تان را هم می‌شمارید: نخستین سنجهٔ این دوره» does not say what the six are, and «سنجه» is a technical word. **Write:** «شش موردی را هم که در خانه راه می‌اندازید می‌شمارید: نخستین شمارش این دوره.»
  - (line 16) «توضیح بدهم ساعت‌ها بازی با بچه‌ها چه می‌کند» can first be read as "playing with the children for hours". **Write:** «بنشین تا یک بار دیگر توضیح بدهم که ساعت‌ها بازی کردن چه اثری روی بچه‌ها دارد.»
  - (line 72) «یکی از این شش چیز» points back to something not yet named. **Write:** «هر ماژول هفت روز برای امتحان کردن یکی از شش موردِ این دوره دارد.»
  - (line 87) «قانونِ لحظه‌ای» reads as "a momentary rule". **Write:** «بعد قانونِ مربوط به لحظه‌ای را بردارید که در دورهٔ اول روی خطتان نوشتید.»

## p2-m1-l2

- (line 56) «اگر کسی در خانه از فرد دیگری در همان خانه می‌ترسد». English: "If anyone at home is afraid of another person there". «در همان خانه» reads as a member of the household. A visitor, a partner who lives elsewhere or another relative then falls outside the rule. This is the narrowing that the French and Spanish checks found. **Write:** «اگر کسی در خانه از فرد دیگری که آنجاست می‌ترسد، این برگه را با هم ننویسید: اول از بیرون از خانواده کمک بگیرید، همان‌طور که بخش «کمک بگیرید» می‌گوید.»
- Minor: (line 64) The printable is named on the site «توافق‌نامه‌ی رسانه‌ای خانواده (خالی)», and the Persian t1 links it as «توافق‌نامهٔ رسانه‌ای خانواده، نسخهٔ خالی». **Write:** «می‌توانید [توافق‌نامهٔ رسانه‌ای خانواده، نسخهٔ خالی](/print/family-agreement-blank) را چاپ کنید، …». (For the site: this one title writes the ezafe as «‌ی» where every other printable title writes «هٔ».)

## p2-m1-l3

- (line 79) «اگر کسی در خانه از فرد دیگری در همان خانه می‌ترسد، این جلسهٔ بازبینی را برگزار نکنید». English: "If anyone at home is afraid of another person there, do not hold this check-in". This is the same narrowing as m1-l2. **Write:** «اگر کسی در خانه از فرد دیگری که آنجاست می‌ترسد، این جلسهٔ بازبینی را برگزار نکنید: اول از بیرون از خانواده کمک بگیرید، همان‌طور که بخش «کمک بگیرید» می‌گوید.»

## p2-m2-l1

- Minor:
  - (line 22) «پسرخاله». See ruling 1.
  - (line 49) «جعبهٔ غنیمت» is a word-for-word coinage that parents and players do not use. **Write:** «بعضی بازی‌ها پاداش‌های تصادفی می‌فروشند که به آن‌ها «لوت‌باکس» یا جعبهٔ جایزهٔ تصادفی می‌گویند.»
  - (line 86) The site calls this tool «برنامه، بازی و سریال مناسب سن». **Write:** «برای سطح محتوا، ابزار [«برنامه، بازی و سریال مناسب سن»](/tools/content-recommender) پیشنهاد می‌کند چه چیزی با هر سن جور است.»

## p2-m2-l2

- Minor:
  - (line 12) «از همه کمتر» does not fit a choice between two children. **Write:** «تبلت مشترک برای کدام‌یک کمتر مناسب است؟»
  - (line 57) «و با شب نه» is elliptical. **Write:** «پدرش با آن یک ساعت موافقت می‌کند، اما با خاموش بودنش در شب نه.»

## p2-m2-l3

- (line 54) «که ما نسخهٔ دست‌نوشتهٔ نویسندگانش را خواندیم». English: "which we read as the authors' manuscript". This is the same problem as m1-l1. **Write:** «در یک آزمایش در ایالات متحده در سال ۲۰۲۲، که ما متن نویسندگانش را پیش از چاپ در مجله خواندیم، حدود ۲٬۰۰۰ بزرگسال شرکت کردند.»

## p2-m3-l2

- Minor: (line 46) The English name in parentheses is the only Latin text in the course outside links. Drop it unless the editor wants it there for searching. **Write:** «روش «راه‌حل‌های مشارکتی و پیش‌دستانه» را راس گرین پیشنهاد کرده است.»

## p2-m4-l1

- Minor:
  - (line 54) «در ساعت آخر» can read as "at the last hour". **Write:** «… یا در یک ساعتِ آخرِ پیش از خواب اصلاً از گوشی استفاده نکردند.»
  - (line 60) «در ساعت پیش از وقت خواب» has the same problem. **Write:** «راهنمای سال ۲۰۱۹ کالج سلطنتی توصیه می‌کرد در یک ساعتِ پیش از وقت خواب از صفحه‌نمایش استفاده نشود، …»
  - (line 95) «پس نه «نور بی‌ضرر است» را می‌دانیم و نه «ثابت شده که نور ضرر دارد» را» is hard to follow. **Write:** «پس نه می‌دانیم که نور بی‌ضرر است، و نه ثابت شده که نور ضرر دارد.»

## p2-m4-l2

- (line 64) «کودکانی که … بیشتر احتمال داشت کم بخوابند … مرور این بخت را ۱٫۷۹ برابر گزارش می‌کند.» English: "The review gives the odds as 1.79 times as high." «این بخت» points back to «احتمال», so a parent reads that the chance (the risk) was 1.79 times as high. To a lay reader, «بخت» also means luck. The measure is an odds ratio, which is larger than the risk ratio when short sleep is common, so the sentence makes the link look stronger. Name the measure and say in plain words what it does not mean. **Write:** «مرور این ارتباط را با «نسبت شانس» نشان می‌دهد، و این نسبت ۱٫۷۹ است. «شانس» در اینجا یعنی شمار کودکانی که کم می‌خوابیدند در برابر شمار کودکانی که کافی می‌خوابیدند. پس این عدد نمی‌گوید که ۱٫۷۹ برابر کودکان کم می‌خوابیدند.»
- (line 91) «جواب صادقانه هم ارتباط را نام می‌برد و هم کارآزمایی‌ای را که هنوز انجام نشده است.» English: "names both the link and the missing trial". The right answer says «کارآزمایی‌ای سراغ ندارم»: we know of none. «هنوز انجام نشده» says that none exists, which is a stronger claim. **Write:** «جواب صادقانه هم ارتباط را نام می‌برد و هم اینکه کارآزمایی‌ای سراغ نداریم.»
- (lines 30, 70, 105, 115) «خیلی غمگین» in the night exception. English: "feels very low". See ruling 4. **Write:**
  - (line 30) «یک استثنا اجازه لازم ندارد: هر کسی که شب حالش خیلی بد است، هر ساعتی که باشد، می‌تواند گوشی‌اش را از روی قفسه بردارد تا کمک بخواهد یا با کسی که به او اعتماد دارد تماس بگیرد.»
  - (line 70) «در روز، پیش از شب اول، به فرزندتان بگویید: اگر شب حالش خیلی بد بود، هر ساعتی که باشد می‌تواند بدون اجازه گوشی‌اش را بردارد.»
  - (line 105) «اگر گوشی را برداشته چون حالش خیلی بد است، این مجاز است.»
  - (line 115) «فرزندتان می‌تواند هر ساعتی که باشد، بدون اجازه، گوشی‌اش را از آن جا بردارد تا وقتی حالش خیلی بد است کمک بخواهد یا با کسی که به او اعتماد دارد تماس بگیرد. … کودکی که شب حالش خیلی بد است به کمکی فراتر از این درس نیاز دارد: با پزشک فرزندتان صحبت کنید.»
- Minor:
  - (lines 54 and 75) «سر ساعتِ مقرر خودشان» says "at" the hour. The English says "by". **Write:** «چند دستگاه از چهار دستگاه تا ساعتِ مقرر خودشان روی قفسه بودند» (line 54) and «… چند دستگاه تا ساعتِ مقرر خودشان در آن جا بودند» (line 75).
  - (line 60) «ساعت یک ساعت دیرتر است» uses «ساعت» twice, as the clock time and as the hour. **Write:** «در شب‌هایی که فردایش تعطیل است، مهلت یک ساعت دیرتر است، و جا همان می‌ماند.»
  - (line 82) The same. **Write:** «آن‌وقت در روز و با هم، از شب بعد مهلت را یک ساعت عقب می‌اندازیم.»

## p2-m4-l3

- Minor:
  - (line 12) «امشب شش موردتان را دوباره می‌شمارید» stands alone (see ruling 2). **Write:** «امشب شش موردی را که در خانه راه انداخته‌اید دوباره می‌شمارید.»
  - (line 53) «کارهایی است که این شش مورد از عهده‌اش برنمی‌آیند»: the pronoun does not agree with the plural. **Write:** «دربارهٔ کارهایی است که این شش مورد از عهدهٔ آن‌ها برنمی‌آیند: …»
