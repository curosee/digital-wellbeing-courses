# p1: language check fa, round 1

Checked against the English lessons and `course.yml`, `docs/standard.md`, `docs/help-wording.md`
and the site's `messages/fa.json`. `node scripts/check.mjs --course p1 --translations` reports no
line for `fa`.

What is right everywhere: the fixed help sentences under `## Get help` are word for word those of
`docs/help-wording.md` in all 13 lessons, and stand where the English has them (the self-harm
sentence in the same 6 lessons as the English). Every number, year, percentage, footnote mark,
link, figure value and right answer matches the English, and the option order is kept. No "was
linked with" became "causes", and every "we found no study" survives. Letters (no ي ك), Persian
digits, ٫ and ٬ and ٪, «» quotes, ، and ؛, the ezafe written هٔ (332 times, no ۀ or ه‌ی) and
half-spaces are correct throughout. No exclamation marks, no dashes, no stray English. The
register is the polite شما of the fixed sentences, side by side with the parent. The names (علی،
سام، سارا، نگار، رضا، مریم، آرین، مینا، امید، نرگس) are the same person in every lesson.

The fails come from three things that repeat. Fix them together:

- **The doctor rule says «لطمه به … مدرسه»** (10 places in 8 lessons). «لطمه به مدرسه» reads as
  harm done to the school. A Persian writer says «درس و مدرسه». Everywhere, replace
  «خواب، مدرسه، رابطه با دوستان یا حال روحی» with «خواب، درس و مدرسه، رابطه با دوستان یا حال
  روحی». The rest of the sentence stays (see the translator's questions).
- **"We would …" became the past imperfect** («ما یک قدم زودتر شروع می‌کردیم»، «ما دیگر دنبال
  یک عدد درست نمی‌گشتیم»، «ما پیش از تیتر به سام نگاه می‌کردیم»، «می‌پرسد او چه چیزی را امتحان
  می‌کرد»، «او می‌نوشت»). With no «اگر» before it, this form reads as "we used to / we were
  doing". The sentences that mark our view then read as a story about the past, and the view is
  lost. Use «پیشنهاد می‌کنیم» or a present form, as written below.
- **"The tasks at home" is «کارهای خانه»**, which means household chores (course.yml and m1-l1).
  Write «تمرین‌های خانه».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | «کارهای خانه» reads as household chores |
| p1-m1-l1 | fail | «کارهای خانه» reads as household chores |
| p1-m1-l2 | fail | «ما یک قدم زودتر شروع می‌کردیم» loses our view; doctor rule with «لطمه به مدرسه» |
| p1-m1-l3 | fail | Doctor rule with «لطمه به مدرسه» (3 places) |
| p1-m1-l4 | fail | Doctor rule with «لطمه … به مدرسه» in Get help |
| p1-m2-l1 | fail | «ما دیگر دنبال یک عدد درست نمی‌گشتیم» reads as "we were no longer looking" |
| p1-m2-l2 | fail | Guess question «این درس اول …» reads as "this first lesson"; three "would" calques |
| p1-m2-l3 | fail | «او می‌نوشت» / «شما می‌نوشتید» read as past; doctor rule in Get help |
| p1-m3-l1 | fail | «در سه تا بایستید» is not Persian for "stop at three" |
| p1-m3-l2 | pass | Minor only |
| p1-m3-l3 | pass | Minor only |
| p1-m4-l1 | fail | «شاید این را انتقاد بشنود» is a calque |
| p1-m4-l2 | fail | «پژوهش‌های جاافتاده» can read as "established studies"; doctor rule |
| p1-m4-l3 | fail | Doctor rule with «لطمه به … مدرسه» in Get help |

## course.yml

- (line 4) "کارهای خانه یادداشت‌های کوتاهی روی کاغذ است، در طول چهار تا پنج هفته و تقریباً هر هفته یک ماژول، و سه کار اول در همان یک هفته جا می‌شوند." English: "The tasks at home are short notes on paper over four to five weeks, …". «کارهای خانه» is housework. **Write:** «تمرین‌های خانه یادداشت‌های کوتاهی روی کاغذند، در طول چهار تا پنج هفته و تقریباً هر هفته یک ماژول، و سه تمرین اول در همان یک هفته جا می‌شوند.»
- (line 48) "هفت روز، هر شب صفحه‌نمایش‌ها را روی نقشهٔ خانه‌تان علامت بزنید و دور دو لحظه دایره بکشید." English: "your household map". «نقشهٔ خانه» reads as a floor plan, and the printable on the site is «نقشهٔ صفحه‌نمایش‌ها». **Write:** «هفت روز، هر شب صفحه‌نمایش‌ها را روی نقشهٔ صفحه‌نمایش‌های خانه‌تان علامت بزنید و دور دو لحظه دایره بکشید.»

## p1-m1-l1

- (line 76) "کارهای خانه یادداشت‌های کوتاهی روی کاغذ است، تقریباً هر هفته یک ماژول، و سه کار اول در همان یک هفته جا می‌شوند." Same problem as course.yml. **Write:** «تمرین‌های خانه یادداشت‌های کوتاهی روی کاغذند، تقریباً هر هفته یک ماژول، و سه تمرین اول در همان یک هفته جا می‌شوند.»
- Minor: (line 22) "سارا از خودش می‌پرسد مشکل از علی است یا از خود او." «خود او» can point back to Ali. **Write:** «سارا از خودش می‌پرسد مشکل از علی است یا از خودش.»
- Minor: (line 46) "علی بچهٔ سرسختی نیست". English: "He is not difficult". «سرسخت» is stubborn, a trait. **Write:** «علی بچهٔ بدقلقی نیست و سارا هم کوتاهی نکرده است: …»
- Minor: (line 50) "ما یک آزمون دربارهٔ خاموش کردن پخش خودکار پیدا کردیم … هیچ آزمونی با کودکان، نوجوانان یا فید پیدا نکردیم." «آزمون» first reads as an exam. **Write:** «ما یک آزمایش دربارهٔ خاموش کردن پخش خودکار پیدا کردیم.» and «هیچ آزمایشی با کودکان، نوجوانان یا فید پیدا نکردیم.»
- Minor: (line 96) "از نوجوانم می‌پرسم خودش برای خودش چه نقطهٔ توقفی می‌گذاشت." Reads as past. **Write:** «اگر فرزندم نوجوان است، از او می‌پرسم اگر تصمیم با خودش بود، چه نقطهٔ توقفی برای خودش می‌گذاشت.»

## p1-m1-l2

- (line 24) "ما یک قدم زودتر شروع می‌کردیم، با یک حدس و یک پرسش." English: "We would start one step earlier, with a guess and a question." Reads as "we used to start"; the lesson's view is lost. **Write:** «ما پیشنهاد می‌کنیم یک قدم زودتر شروع کنید، با یک حدس و یک پرسش.»
- (line 116) "لطمه به خواب، مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک فرزندتان مشورت کنید." English: "A cost to sleep, school, friends or mood is enough to ask your child's doctor." «لطمه به مدرسه» is harm to the school. **Write:** «لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک فرزندتان مشورت کنید.»
- Minor: (line 22) "دو ساعت است در یک بازی آنلاین ساخت‌وساز است، هدست روی گوش، و می‌خندد." Two «است» in a row. **Write:** «دو ساعت است که سرگرم یک بازی آنلاین ساخت‌وساز است، هدست روی گوش، و می‌خندد.»
- Minor: (line 55) "آنچه را شنیدید بازگو کنید، و همان‌جا بایستید." «بایستید» is "stand". **Write:** «**آنچه را شنیدید بازگو کنید، و همان‌جا دست نگه دارید.**»
- Minor: (line 61) "در بیانیهٔ خبریِ گزارش سال ۲۰۲۴ خود". The other lessons say «اطلاعیهٔ خبری» for "news release". **Write:** «آکادمی‌های ملی آمریکا در اطلاعیهٔ خبریِ گزارش سال ۲۰۲۴ خود، …»
- Minor: (line 63) "بعضی جواب‌ها پدر یا مادر را نگران می‌کند". **Write:** «بعضی جواب‌ها پدر یا مادر را نگران می‌کنند، …»

## p1-m1-l3

- (lines 64, 77, 118) The doctor rule with «لطمه به … مدرسه». **Write:** (64) «قاعده: لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک فرزندتان مشورت کنید.» (77) «4. در بخش «چه لطمه‌ای»، زیر هر لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی خط بکشید.» (118) «لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک فرزندتان مشورت کنید.»
- (line 56) "از جملهٔ آن‌هاست: استفاده کردن وقتی می‌خواهید دست بکشید، …". English: "using when you want to stop" (a sign in the adolescent). With شما, the sign points at the parent. **Write:** «از جملهٔ آن‌هاست: ادامهٔ استفاده با اینکه نوجوان خودش می‌خواهد دست بکشد، دروغ گفتن برای حفظ دسترسی، و از دست دادن رابطه‌های مهم یا تحصیل.»
- Minor: (line 28) "باید روزی به همان انصافِ بازی طبقه‌بندی شوند". **Write:** «… باید روزی با همان انصافی طبقه‌بندی شوند که دربارهٔ بازی رعایت شد.»
- Minor: (line 62) For the same word as the rule. **Write:** «3. **چه لطمه‌ای؟** از وقتی شروع شده چه چیزی تغییر کرده است: خواب، درس و مدرسه، دوستان، حال روحی، وقت با خانواده؟»

## p1-m1-l4

- (line 106) "اگر یادداشت‌هایتان لطمه‌ای به خواب، مدرسه، رابطه با دوستان یا حال روحی نشان می‌دهد، …". Same problem. **Write:** «اگر یادداشت‌هایتان لطمه‌ای به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی نشان می‌دهد، یا کودکی را که وقتی صفحه‌نمایش باید خاموش شود پرخاشگر می‌شود، منتظر تمام شدن پنج روز نمانید.»
- Minor: (line 51) "در چه وقت بسته شد، چه وقت باز شد". «در» reads first as the preposition. **Write:** «اگر فرزندتان نوجوانی است پشت درِ بسته، هر چه می‌توانید یادداشت کنید: کِی درِ اتاق بسته شد، کِی باز شد، و حال‌وهوای وعدهٔ غذای بعدی.»

## p1-m2-l1

- (line 46) "ما دیگر دنبال یک عددِ درست نمی‌گشتیم." English: "We would stop looking for the one right number." Reads as "we were no longer looking", a fact about the past, and the advice is lost. **Write:** «به نظر ما بهتر است دیگر دنبال آن یک عددِ درست نگردید.»
- (line 90) Right answer of question 3: "یک لطمه به خواب، مدرسه، رابطه با دوستان یا حال روحی." **Write:** «- [x] یک لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی.»
- Minor: (lines 24, 31, 33, 48, 50) "انجمن اطفال کانادا / اسپانیا". «انجمن اطفال» reads as a children's association. «آکادمی اطفال آمریکا» is the usual Persian name and stays. **Write:** «انجمن پزشکان کودکان کانادا» and «انجمن پزشکان کودکان اسپانیا» (and «انجمن پزشکان کودکان کانادا» for «انجمن کانادا» on line 48).
- Minor: (line 32) "(سند سالی چاپ نکرده است)". **Write:** «(سال در خود سند چاپ نشده است)»

## p1-m2-l2

- (line 12) "این درس اول به کدام‌یک نگاه می‌کرد؟" English: "Which of the two would this lesson look at first?" «این درس اول» reads as "this first lesson", and the verb as past. **Write:** «این درس پیشنهاد می‌کند اول به کدام‌یک نگاه کنید؟»
- (line 58) "ما پیش از تیتر به سام نگاه می‌کردیم." English: "We would look at Sam before the headline." **Write:** «ما پیشنهاد می‌کنیم پیش از تیتر، به خود سام نگاه کنید.»
- (lines 63, 74, 95) "می‌پرسد او چه چیزی را امتحان می‌کرد". English: "asks what he would try". Reads as "what he was trying". **Write:** (63) «امشب به سام می‌گوید چه دیده است و از او می‌پرسد دوست دارد چه چیزی را امتحان کند.» (74) «اگر نشانه‌ای دیدید، بپرسید خودش دوست دارد چه چیزی را امتحان کند.» (95) «- [x] یک نشانه، از دست رفتن کنترل. آن را نام می‌برم و می‌پرسم خودش دوست دارد چه چیزی را امتحان کند.»
- (line 48) "یک پژوهش آمریکایی با این عدد ۶٬۵۹۵ نوجوان ۱۲ تا ۱۵ ساله را دنبال کرد." «با این عدد ۶٬۵۹۵ نوجوان» can be parsed as "with this number of 6,595 adolescents". **Write:** «یکی از پژوهش‌هایی که این عدد را دارد، پژوهشی آمریکایی است که ۶٬۵۹۵ نوجوان ۱۲ تا ۱۵ ساله را دنبال کرد.»
- (line 80) "«اگر می‌توانستی یک چیز را دربارهٔ گوشی‌ات عوض کنی، چه بود؟»" «چه بود» does not answer «اگر می‌توانستی». This is a sentence the parent will say aloud. **Write:** «**Then:** یک پرسش می‌پرسم: «اگر می‌توانستی فقط یک چیز را در گوشی‌ات عوض کنی، چه چیزی را عوض می‌کردی؟»»
- (line 113) Doctor rule. **Write:** «لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک نوجوانتان مشورت کنید.»
- Minor: (line 101) "می‌پرسید دربارهٔ گوشی‌اش کدام یک چیز را عوض می‌کرد." **Write:** «- [x] می‌پرسید اگر می‌توانست فقط یک چیز را در گوشی‌اش عوض کند، چه چیزی را عوض می‌کرد.»

## p1-m2-l3

- (line 54) "در «جایگزینی» او می‌نوشت «هیچ»." English: "At "Crowding out" he would have written "nothing"." Without a condition it reads "he was writing". **Write:** «اگر به رضا بود، در «جایگزینی» می‌نوشت «هیچ».»
- (line 102) Stem of question 3: "در «محتوا» شما می‌نوشتید «بازی‌ای که تنها بازی می‌کند»." Same problem. **Write:** «3. جواب شما در «محتوا» این است: «بازی‌ای که تنها بازی می‌کند». پسرتان می‌گوید: «یک بازی تیمی با دوستانم.» چه چیزی روی برگه می‌رود؟»
- (line 115) "شاید جوابی روی برگه‌تان لطمه‌ای به خواب، مدرسه، رابطه با دوستان یا حال روحی نشان بدهد." **Write:** «شاید جوابی روی برگه‌تان لطمه‌ای به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی نشان بدهد.»
- Minor: (line 36) "همراه با آنچه پدر هر دختر می‌نوشت". **Write:** «… همراه با آنچه پدر هر دختر می‌نویسد.»
- Minor: (line 18) "دو درس قبل نشان دادند" can mean "two lessons back". **Write:** «دو درس گذشته نشان دادند که ساعت‌ها به‌تنهایی چقدر کم می‌گویند.»

## p1-m3-l1

- (line 76) "در سه تا بایستید." English: "Stop at three." «بایستید» is "stand", and the sentence is not Persian. **Write:** «سه لحظه که نوشتید، بس است. یادداشت‌ها برای خود شماست، و لازم نیست کس دیگری آن‌ها را بخواند.»
- Minor: (line 5) "که گوشی‌تان وسط وقتتان با فرزندتان آمد". **Write:** «سه لحظه از این هفته را نام ببرید که گوشی‌تان وقتتان با فرزندتان را قطع کرد.» (and the same words in m4-l3, line 32).
- Minor: (lines 30, 52) "یک مرور در سال ۲۰۲۱، ۴۷ گزارش را گرد آورد" and "یک مرور در سال ۲۰۲۵، ۲۱ پژوهش". Two numbers side by side. **Write:** «در مروری از سال ۲۰۲۱، پژوهشگران ۴۷ گزارش را گرد آوردند که …» and «در مروری از سال ۲۰۲۵، پژوهشگران ۲۱ پژوهش دربارهٔ کودکان زیر ۵ سال را با هم ترکیب کردند.»

## p1-m3-l2

- Minor: (line 26) "درست مثل وقتی است که من بازی می‌کنم." **Write:** «من از کجا بدانم؟ شکلش درست مثل وقتی است که من بازی می‌کنم.»
- Minor: (line 65) "کمتر می‌بیند بزرگسالی دست بکشد". English: "seldom sees". **Write:** «… و به‌ندرت می‌بیند بزرگسالی دست بکشد، …»
- Minor: (line 111) "سکوت دست کشیدن را نادیده باقی می‌گذارد". «نادیده» also means "ignored". **Write:** «… و سکوت باعث می‌شود دست کشیدنتان دیده نشود.»

## p1-m3-l3

- Minor: (line 88) "حالتش را." «حالت» suggests the silent mode. **Write:** «- [ ] جهتش را. گوشی را رو به پایین روی میز می‌گذارید، و همان‌جا رهایش می‌کنید.»

## p1-m4-l1

- (line 69) "پدربزرگ یا مادربزرگ شاید این را انتقاد بشنود." English: "A grandparent may hear criticism." A calque. **Write:** «پدربزرگ یا مادربزرگ شاید این کار را انتقاد از خودش بداند.»
- Minor: (line 57) "دو چیز روی برگه سارا را غافلگیر می‌کند." Can be read as «برگهٔ سارا». **Write:** «دو چیز روی برگه‌اش سارا را غافلگیر می‌کند.»
- Minor: (line 90) "فقط نقشهٔ خانهٔ خودم را می‌کشم." Reads as a floor plan. **Write:** «فقط خانهٔ خودم را روی نقشه می‌آورم.»
- Minor: (line 63) "یک مرور در سال ۲۰۲۰ بر ۴۲ پژوهش دریافت". **Write:** «مروری که در سال ۲۰۲۰ روی ۴۲ پژوهش انجام شد دریافت که …»

## p1-m4-l2

- (line 64) "بعد از تصحیح برای پژوهش‌های جاافتاده کوچک‌تر". English: "smaller after a correction for missing studies". «جاافتاده» usually means "well established", the opposite sense. **Write:** «اثر کوچک تا متوسط بود، و بعد از تصحیح برای پژوهش‌هایی که احتمالاً از قلم افتاده بودند، کوچک‌تر.»
- (line 121) "اگر برگه لطمه‌ای به خواب، مدرسه، رابطه با دوستان یا حال روحی نشان می‌دهد، …". **Write:** «اگر برگه لطمه‌ای به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی نشان می‌دهد، منتظر تمام شدن هفت روز نمانید.»
- (line 4) "نقشهٔ خانه‌تان را علامت بزنید". As in course.yml. **Write:** «هفت روز، هر شب دو دقیقه نقشهٔ صفحه‌نمایش‌های خانه‌تان را علامت بزنید، بعد دور دو لحظه دایره بکشید. …»

## p1-m4-l3

- (line 134) "لطمه به خواب، مدرسه، رابطه با دوستان یا حال روحی کافی است تا …". **Write:** «لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک فرزندتان مشورت کنید، و کودکی که اغلب نمی‌تواند دست بکشد هم همین‌طور.»
- Minor: (line 18) "بقیه مشاهده، پرسیدن و کشیدن بود." «کشیدن» alone is vague. **Write:** «بقیه مشاهده، پرسیدن و نقشه کشیدن بود.»
- Minor: (line 54) "یک روالِ پایان می‌سازید". **Write:** «… یک روال برای تمام کردن صفحه‌نمایش می‌سازید.»
- Minor: (line 130) "نقشه‌ای از خانه‌تان". **Write:** «… نقشه‌ای از صفحه‌نمایش‌های خانه‌تان و یک لحظه برای شروع.»

## Translator's questions

1. **Scenes moved to the Iranian week.** Consistent everywhere. The mapping is one day back
   across the whole course: Monday → شنبه, Tuesday → یکشنبه, … Saturday → پنجشنبه, Sunday → جمعه.
   The boys are at their father's on پنجشنبه in m4-l1 (scene), m4-l2 (text and the only
   half-empty row of the table) and m4-l3 (question 5, stem and wrong option). Sara's week on the
   map runs شنبه to جمعه, and every claim about it still holds: crosses in the evening on four days
   (شنبه، دوشنبه، سه‌شنبه، جمعه), squares in the morning on five, the star at the meal on دوشنبه
   (the neighbour) and in the evening on چهارشنبه. m3-l3 (story table شنبه to چهارشنبه) and its
   question 1 (دوشنبه in the pocket, then سه‌شنبه) agree. m1-l4 (شنبه Adam, یکشنبه Sam) and m3-l1
   (یکشنبه, 19.10, in the scene and in question 1) agree with themselves and do not clash with
   پنجشنبه at the father's. m1-l3's example "Tuesday, awake until 1.00" became یکشنبه, still a
   school night in Iran and Afghanistan. No right answer, count or number depends on a weekday:
   m4-l2 question 1 (two forgotten days) and m4-l3 question 5 work with any day. "Weekday" is
   «روز غیرتعطیل» in m4-l1, m4-l2 and m4-l3, the same each time. For readers in Europe or North
   America, پنجشنبه at the father's is an ordinary weeknight, which changes nothing in any lesson.
   Keep it.
2. **The doctor rule.** The wording is the same in all ten places, and it uses «لطمه» each time,
   never «بها» or «هزینه», so it does not have the French and Spanish problem: «لطمه به خواب»
   reads naturally. The noun form «X کافی است تا با پزشک … مشورت کنید» is plain Persian. One word
   is wrong: «لطمه به مدرسه» is harm done to the school. Replace «مدرسه» with «درس و مدرسه» in
   all ten places (m1-l2:116, m1-l3:64, 77, 118, m1-l4:106, m2-l1:90, m2-l2:113, m2-l3:115,
   m4-l2:121, m4-l3:134), as written above, and keep everything else. «رابطه با دوستان» and «حال
   روحی» are right. Elsewhere, "what stopping costs" is «بها», a different sense, and correct.
3. **The fixed help sentences.** Each one stands as the last paragraph of `## Get help`, or as the
   last two where the English has the self-harm sentence, after the lesson's own advice. That is a
   natural place. Nothing near them repeats or contradicts them. m1-l2 («همان روز کمک بخواهید: از
   پلیس … یک خط کمک») and m4-l2 («با پزشک فرزندتان یا یک خط کمک صحبت کنید») use the same «خط
   کمک» as the fixed sentence and point the same way. m1-l1 («به کسی که به او اعتماد دارید زنگ
   بزنید») is about the parent losing control, and does not compete. In m2-l2 the added sentence
   «مستقیم از او بپرسید منظورش چیست، و به جوابش گوش کنید.» follows the self-harm sentence, as in
   the English.
4. **"5 Cs" and "Crowding out".** Keep «پنج C در استفاده از رسانه» with the gloss «پنج واژه که در
   انگلیسی با حرف C آغاز می‌شوند». The single Latin letter sits safely between Persian words, and
   the gloss explains a name that cannot be translated. Keep کودک، محتوا، آرامش، جایگزینی و
   گفت‌وگو. «جایگزینی» (replacement) always stands next to its question «این یک ساعت جای چه
   چیزی را گرفت؟», and it is the same in course.yml, the table and question 1. The site uses
   «جایگزینی» in a tool for a swap the family tries, but no reader meets that tool in this
   course.
5. **"feed".** Keep «فید». It is the word Persian users of these apps use, and m1-l1 line 28
   explains it the first time in the body. It is the same in all 10 places.
6. **The site's own terms.** All match `messages/fa.json`: «برگهٔ مشاهده» and its four columns
   (روز و ساعت، چه اتفاقی افتاد، چه کردم یا چه گفتم، متوجه چه چیزی شدم), «ادامه، تغییر یا کنار
   گذاشتن», «نقشهٔ صفحه‌نمایش‌ها» and its five columns, five slots (صبح، بعد از مدرسه یا کار،
   وقت غذا، سر شب، شب), five marks, «یک روز معمولی», «یک هفته علامت‌گذاری», «یک چیز که متوجهش
   شدم», «دو لحظه که اول به آن‌ها نگاه می‌کنم», «محاسبه‌گر زمان صفحه», «برنامه‌ریز زمان صفحه
   برای خانواده» and «کمک بگیرید». The plan labels stay in English, as the format asks. One
   exception: "household map" became «نقشهٔ خانه‌تان» in course.yml and in the m4-l2 summary.
   This is fixed above. «کارت‌های شروع گفت‌وگو» (m1-l2) has no entry in `messages/fa.json` to
   compare with. Check it against the printable's own title when that page is translated.
7. **«ماژول» for "module".** Used in every lesson and in course.yml, never «بخش». It matches the
   course pages (`courseDetailPage.moduleLabel`, `lessonDetailPage.position`). For the site team,
   not this course: `courseChallenges.*` and `print.courseSheets.*` still say «بخش» for the same
   module, so a reader sees both words.
