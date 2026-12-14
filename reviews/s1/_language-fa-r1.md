# s1: language check fa, round 1

Checked against the English lessons and `course.yml`, `docs/standard.md`, `docs/help-wording.md`,
the translation section of `docs/format.md`, the site's `messages/fa.json` and the finished
`fa` translation of p1 with its two language checks. `node scripts/check.mjs --course s1
--translations`: 0 errors, 0 warnings, no line about `fa`. Every `source_hash` (12 lessons and
`course.yml`) matches `node scripts/hash.mjs` on the English file.

**Help wording.** Under `## Get help`, all 12 lessons hold the `fa` danger sentence (top table)
and the `fa` sentence for an adult about themselves (row `s`), byte for byte: `grep -F` finds
exactly one of each per file. No placeholder is left. `## Get help` stands after `## Takeaway`,
as in the English.

**Structure and facts.** In all 12 lessons the `###` headings, table rows, dialogue lines, figure
types, entries, values and `source` keys, footnote marks, internal links and the number and
order of options with `[x]` match the English. Every number, year, percentage and body is the
same (Adam's 26 / 11 / 28 of 66, Omar's 76 adults, 21 minutes and 24 seconds, the 2,000
volunteers, 22 minutes, 16% and 53 minutes, the 642 tests and 787 students). No "was linked
with" became "causes", every "we found no study" and "we read only the abstract" survives, and
our view stays our view. The doctor rule never gains a condition of number or time.

**Contamination check (shared folder).** No Latin text outside reserved headings, plan keys,
figure keys, the «Find A Helpline» link, footnote labels and «ICD-11», «DSM-5». No Arabic-only
letters (ي ك ة ى), no Arabic, French or Spanish words, no zero-width or direction marks other
than the ZWNJ, no doubled or edge ZWNJ, no `{{ }}`, `TODO` or `XXX`. No half-applied
replacement: the names match the English one for one in every file (Maya → مانی 44, in the same
5 lessons as the English; Adam → آرش; Omar → امید; Dani → دانیال; Sara and Lina kept as سارا
and لیلا), no مایا, عمر, دنی or English name is left, and the marks S/N/L are replaced
everywhere. Digits are Persian except figure values and list numbers, as in p1; ٬ ٪ « » ، ؛
are used throughout; the ezafe is written هٔ, never ۀ or ه‌ی. No exclamation marks, no dashes.

**Terms.** Same as p1 and the site: «ادامه، تغییر یا کنار گذاشتن», «زمان صفحه‌نمایش», «پخش
خودکار», «کارآزمایی», «لطمه», «بی‌درنگ», and «به‌جای گوشی» for the `micro-alternatives` pocket
aid (the title in the content repo's `index.fa.yml`). The register is the polite شما of the
fixed sentences, peer to peer; scenes and dialogues use تو between friends, as natural.

The three fails are three single phrases that a Persian reader reads as something else.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| s1-m1-l1 | fail | «گوشی‌ام را با کس دیگری شریکم» is not correct written Persian |
| s1-m1-l2 | pass | Minor only |
| s1-m1-l3 | pass | Minor only |
| s1-m2-l1 | pass | Minor only |
| s1-m2-l2 | pass | Minor only |
| s1-m2-l3 | fail | Takeaway «در پایانِ کلیپ بعدی» is the end of the *following* clip, not the next end |
| s1-m3-l1 | pass | Minor only |
| s1-m3-l2 | pass | Minor only |
| s1-m3-l3 | fail | «یک ساعت کافی است» reads as "one hour is enough"; «روی صفحه‌اش» reads as "on his screen" |
| s1-m4-l1 | pass | Minor only |
| s1-m4-l2 | fail | «گوشی کاری دستش می‌داد» is the idiom "the phone got him into trouble" |
| s1-m4-l3 | pass | None |

**One change for the whole course (Minor).** "Page", meaning the reader's sheet of paper, is
sometimes «صفحه», the same word the course uses for the phone's screen. Where both are near,
the reader cannot tell them apart (see s1-m3-l3, where it is a fail). The translator already
writes «برگه» in many places. Use «برگه» for every paper page: s1-m1-l3 (lines 22, 24, 34, 79,
82), s1-m2-l1 (12), s1-m2-l2 (59), s1-m3-l2 (46, 98, 103), s1-m3-l3 (24, 34, 36, 47, 76) and
s1-m4-l3 (32).

## s1-m1-l1

- (line 85) "خط کشیدن را فراموش می‌کنم، یا گوشی‌ام را با کس دیگری شریکم." English: "I forget the marks, or I share the phone with someone." «شریک بودن» does not take «را», and «شریکم» is spoken, not written, Persian. **Write:** «خط کشیدن را فراموش می‌کنم، یا با کس دیگری از یک گوشی استفاده می‌کنم.»
- Minor: (line 18) "حدس تقریباً همان‌قدر که کمتر از گزارش بود، بیشتر از آن هم بود." English: "the guess was too high about as often as it was too low". «همان‌قدر» first reads as an amount ("as much above as below"), and the point is how often. **Write:** «وقتی پژوهشگران میانگین حدس یک گروه را کنار میانگین گزارش آن گذاشتند، دفعه‌هایی که حدس بیشتر از گزارش بود تقریباً به اندازهٔ دفعه‌هایی بود که کمتر بود. پس پیش از نگاه کردن، حدس خودتان را بنویسید.»
- Minor: (line 68) "در همان شبی جا می‌شود که تمرین درس بعد". The comparison is left hanging. **Write:** «تمرین امروز پنج دقیقه وقت می‌گیرد. با تمرین درس بعد در یک شب جا می‌شود، و پنج شبِ درس سوم می‌تواند از فردا شروع شود.»
- Minor: (line 91) "ممکن است از هر دو طرف اشتباه کرده باشی." The lesson's phrase is «در هر دو جهت» (summary, guess, takeaway). **Write:** «همان سه ساعت را بنویس، بعد گزارش را بخوان. ممکن است حدست در هر دو جهت اشتباه باشد.»

## s1-m1-l2

- Minor: (line 22) "دانشجوست و با یک هم‌خانه زندگی می‌کند". English: "she shares a flat". «با یک هم‌خانه» fixes one flatmate, while the figure (line 66) has «گروه چت هم‌خانه‌ها». **Write:** «مانی ۲۲ ساله است، دانشجوست و در خانه‌ای مشترک زندگی می‌کند.»

## s1-m1-l3

- Minor: "page" as «صفحه» (lines 22, 24, 34, 79, 82). See the change for the whole course. **Write:** (24) «پیش از آنکه برگهٔ خودتان را شروع کنید، برگهٔ او را بخوانید.» (82) «هیچ‌کدام، چون برگه با خودش تناقض دارد.»

## s1-m2-l1

- Minor: (line 12) "در صفحه‌ای که از ماژول قبل دارید، دور یک سطر دایره کشیدید." In this lesson «صفحه» is the screen everywhere else. **Write:** «روی برگه‌ای که از ماژول قبل دارید، دور یک سطر دایره کشیدید.»
- Minor: (line 48) "بسیاری از اپلیکیشن‌ها این لحظه را حذف می‌کنند". English: "Many apps leave that moment out". «حذف می‌کنند» suggests an act by the app's makers, which the next paragraph says we cannot see. **Write:** «بسیاری از اپلیکیشن‌ها این لحظه را ندارند، به یکی از این دو شکل.»
- Minor: (line 59) "یک سرویس سریال". **Write:** «۷۶ بزرگسال که زیاد از یک سرویس پخش سریال استفاده می‌کردند»

## s1-m2-l2

- Minor: (lines 55, 102) "مرکز بهداشت دانشگاه یا محل کارتان". In Iran «مرکز بهداشت» is the public health network centre, and «مرکز بهداشت محل کار» is not said. English: "the health service of your university or workplace". **Write:** (55) «همین هفته از درمانگاه دانشگاه وقت می‌گیرد و برگه را با خودش می‌برد.» (102) «اگر به پزشک دسترسی ندارید، از یک پرستار، درمانگاه دانشگاه یا محل کارتان، یا یک خط کمک بپرسید.»
- Minor: (line 104) "… صرف شرط‌بندی، بازی یا خرید درون اپلیکیشن‌ها می‌شود، باز هم کمک بخواهید." «باز هم» reads as "even so". English: "Ask too if …". **Write:** «اگر پولی که توان خرجش را ندارید صرف شرط‌بندی، بازی یا خرید درون اپلیکیشن‌ها می‌شود، برای این هم کمک بخواهید.»

## s1-m2-l3

- (line 102) "… و دست کشیدن در پایانِ کلیپ بعدی را توقفی بدانید که سر جایش ماند." English: "count a stop at the next clip end as a stop that held". The mark «پ» (line 32) is stopping when the clip *on the screen* ends; «پایانِ کلیپ بعدی» is the end of the clip after it, one clip later. The takeaway then teaches a looser rule than the lesson. **Write:** «در فیدی که پایان ندارد، پیش از باز کردن اپلیکیشن توقفتان را نام ببرید، و اگر در پایان همان کلیپی که روی صفحه بود دست کشیدید، آن را هم توقفی بدانید که سر جایش ماند.»

## s1-m3-l1

- Minor: "drawing" as «نقاشی» (lines 36, 64, 114). «نقاشی» is a picture or painting, not a sketch of four words around a circle. **Write:** (36) «این چهار کلمه از خود ماست، و هیچ پژوهشی این شکل را نیازموده است.» (64) «این شکل دربارهٔ هیچ چیز داوری نمی‌کند، و بسیاری از چرخه‌ها همان‌طور که هستند خوب‌اند.» (114) «اگر چنین احساسی چرخه‌هایتان را شروع می‌کند، کشیدن یک دایره درمانش نمی‌کند.»
- Minor: (line 110) "پس یک بار آن را به شکل دایره بکشید". «یک بار» reads as "once". English: "so draw one as a circle". **Write:** «… پس یکی از این دفعه‌ها را به شکل دایره بکشید: نشانه، میل، اپلیکیشنی که باز کردید و آنچه پیدا کردید.»

## s1-m3-l2

- Minor: (line 22) "نقاشی آرش از چرخهٔ آسانسورش روی میز است." Same as s1-m3-l1. **Write:** «شکلی که آرش از چرخهٔ آسانسورش کشیده روی میز است.»
- Minor: (line 71) "صدایش را برای هر کسی که ممکن است لازم باشد با شما تماس بگیرد روشن نگه دارید." A heavy clause for a safety step. **Write:** «اگر ایده‌ای گوشی‌تان را شب از شما دور می‌کند، صدای آن را روشن بگذارید تا تماس هر کسی که ممکن است به شما نیاز داشته باشد برسد.»

## s1-m3-l3

- (line 64) "یک ساعت کافی است، یا شصت شمارهٔ آرام." English: "A clock will do, or sixty slow counts." «یک ساعت کافی است» first reads as "one hour is enough", in a step about a one-minute wait. **Write:** «۲. در پنج روز بعد، هر بار که می‌خواهید اپلیکیشن را باز کنید، گوشی را رو به پایین برگردانید و یک دقیقه صبر کنید. ساعت مچی یا دیواری کافی است، یا آرام تا شصت بشمارید.»
- (line 24) "هر دو لحظه روی صفحه‌اش علامتی می‌گیرند." English: "Both moments get a mark on his page." Right after «اولین ویدیو او را می‌خنداند», «صفحه‌اش» reads as his phone screen. **Write:** «هر دو لحظه روی برگه‌اش علامتی می‌گیرند.» (and «برگهٔ آرش», «برگهٔ خودتان», «برگهٔ او» on lines 34, 36, 47, 76)
- Minor: (line 22) "در سی، آسانسور به طبقهٔ همکف می‌رسد. در شصت، آرش در خیابان است." «در سی» is not how Persian says "at thirty" in a count. **Write:** «به سی که می‌رسد، آسانسور به طبقهٔ همکف رسیده است. به شصت که می‌رسد، در خیابان است.»

## s1-m4-l1

- Minor: (line 37) "«خودت پرسیدی»ِ مانی به آرش فرصت دوباره‌ای می‌دهد". An ezafe after a closing quotation mark is awkward in print and in the narration. **Write:** «جملهٔ «خودت پرسیدی» از مانی به آرش فرصت دوباره‌ای می‌دهد، و آرش از آن استفاده می‌کند.»
- Minor: (lines 15, 40) "آن یک چیزی را که …" is spoken. **Write:** (15) «از مانی تشکر می‌کند، و همان یک چیزی را که مانی دیده است نگه می‌دارد.» (40) «همان یک چیزی را که آن فرد دیده است نگه دارید.»

## s1-m4-l2

- (line 24) "سر میز، وقتی حرف قطع می‌شد، گوشی کاری دستش می‌داد، و یک پرسش هم همین کار را می‌کند." English: "At the table the phone gave him something to do when the talk stopped, and a question does that too." «کار دست کسی دادن» is the idiom "to get someone into trouble", so the sentence says the phone got Adam into trouble, and that a question does too. **Write:** «این جایگزین مال خود آرش است. سر میز، وقتی حرف قطع می‌شد، گوشی به او کاری برای انجام دادن می‌داد، و یک پرسش هم همین کار را می‌کند.»
- Minor: (line 22) "«اگر با کسی سر غذا نشستم، گوشی‌ام روی قفسه می‌رود، و از روزش می‌پرسم.»" The lesson teaches the form «اگر … آن‌گاه …» (lines 14, 92, 95); Adam's own line should show it. **Write:** «اگر با کسی سر غذا نشستم، آن‌گاه گوشی‌ام روی قفسه می‌رود و از روزش می‌پرسم.»
- Minor: (line 81) "و هیچ اگر هیچ‌کدام را انجام ندادید". **Write:** «۵. هر روز خانه را علامت بزنید: تیک برای جایگزین، نیم‌تیک برای نسخهٔ کوچک‌تر، و اگر هیچ‌کدام را انجام ندادید، خانه را خالی بگذارید. زیرش یک کلمه دربارهٔ نیاز بنویسید: برآورده شد، تا حدی، یا برآورده نشد.»

## Translator's questions

**(1) Maya became مانی, a young man.** The change is carried through everywhere Maya appears:
s1-m1-l2 (scene, scale figure and its labels, check question 1), s1-m3-l1 ("the student from the
first module", Adam's flatmate), s1-m3-l2 (scene, all 11 dialogue lines, the table, the guess,
Get help), s1-m4-l1 (guess, all 10 dialogue lines, the moves) and s1-m4-l2 (Adam tells him on
the seventh day). Maya is not in `course.yml` or in the review lesson s1-m4-l3, in English or in
Persian. No مایا or other half-replacement is left, and no Persian word marks the old gender:
«پسر کوچکش», «خواهرزاده‌ام», «خواهر بزرگ‌ترش» and «دیدی/گفتی» are the same for a man or a woman.
No fact, number or right answer depends on the gender: the 2 hours 5 minutes, 22.40 to 23.50,
"seventy minutes", the scale points (8, 30, 50, 68, 94), the exam, the voice message and Adam's
seven boxes are unchanged. The scenes read naturally with two young men: sharing a flat, meals
at 19.40 and a talk in the kitchen at 7.30 are ordinary between male flatmates in Iran and
Afghanistan.
*If it is kept:* nothing in the Persian breaks. Only the cast differs from the other four
languages (`reviews/s1/_cast.md` describes Maya as a woman), which matters only if someone
compares languages or later writes art for the course; the narration reads speaker names with
one voice, so it is not affected. The one loose end is s1-m1-l2 line 22 (see above).
*If it is reverted:* replace مانی with a woman's name in 44 places in those 5 lessons (9, 1, 16,
17 and 1), and nothing else: Persian grammar marks no gender, so no verb, pronoun or table
changes. The name must be the same in all 5 lessons, since s1-m3-l1 points back to "the student
from the first module".

**(2) The Iranian week.** Consistent in every lesson, table and question: Monday → شنبه, Tuesday
→ یکشنبه, Wednesday → دوشنبه, Thursday → سه‌شنبه, Friday → چهارشنبه, Saturday → پنجشنبه, Sunday
→ جمعه (s1-m1-l3 table and scene; s1-m2-l3 scene, table and text; s1-m3-l3 scene, table, text
and question 1 «دوشنبهٔ آرش»; s1-m4-l1 «جمعه» three times; s1-m4-l2 scene, the seven boxes and
question 3). The weekdays and weekend of the English keep their roles: Omar and Adam commute
شنبه to چهارشنبه, Adam's baseline «چهارشنبه، پیش از شروع» and «هر دو چهارشنبه» are a week apart
as in the English, his seven days run شنبه to جمعه and he reports on جمعه, as promised in
s1-m4-l1. No number or right answer depends on a day: Adam's 11 against 26 and 28 of 66, the
five ticks, one half tick and one empty box, and the 7 waits and 16 "no wait" all still add up.
«پنجشنبه سوار اتوبوس نمی‌شوید» for "On Saturday there is no bus" is fine: the cue is absent
because it is a day off, which is the point, and Thursday is a day off in Afghanistan and for
many in Iran; the wrong option «شنبه دو بار» is still "the next workday". جمعه would be the more
certain day off, but it would break the mapping that every other lesson follows, so I would keep
پنجشنبه. Two side effects, neither a fault: Sara's day off falls on دوشنبه (normal for a shift
nurse) and her cousin's wedding on a چهارشنبه evening (less usual than پنجشنبه, still possible).

**(3) S/N/L → س/پ/د.** Consistent everywhere in s1-m2-l3 (definition, table, day five, steps,
If/Then/If that fails, questions 1 and 3 and their explanations), and each letter is the first
letter of its meaning: «**س**: سر توقفم», «**پ**: پایان بعدی», «**د**: دیرتر». The sequence of
question 1 (S, N, N, L, N → س، پ، پ، د، پ) keeps its order. The only place where "N" is
misstated is the takeaway (fail above).

**(4) The doctor rule.** «لطمه به خواب، کار یا درس، رابطه با دوستان یا حال روحی» reads
naturally: «لطمه به کار یا درس» is harm to one's work or studies, with none of the "harm to the
school" problem of p1. The list is word for word the same in all 14 places where the English
gives it, in all 12 lessons (s1-m2-l2 and s1-m3-l3 twice; s1-m1-l1, m2-l1, m2-l3 and m3-l3 in the form
«اگر … به خواب، کار یا درس، رابطه با دوستان یا حال روحی‌تان لطمه می‌زند، همین کافی است تا
با پزشک مشورت کنید», as the English "If … costs you …"). The English itself is not one sentence
in all 12 lessons (s1-m4-l3 also has "one cost is enough"; s1-m3-l2 ties it to Maya's nights),
and each Persian sentence follows its own English one. No condition of number or time is added.

**(5) «زمان صفحه» and «سلامت دیجیتال».** No claim beyond the English: the sentence keeps
«اغلب» ("often") and says first that names and places differ by phone and change with updates.
«سلامت دیجیتال» is, as far as I know, the Persian name of Android's Digital Wellbeing, and
«زمان صفحه» is a short search string that also matches «زمان صفحه‌نمایش» (the site's own
term). I could not open a Persian phone to confirm the screen-time label of every maker, which
is why «اغلب» must stay. Owner's choice, not a fault: many phones of Persian readers are set to
English, and the English words would help them: «جست‌وجوی «زمان صفحه» یا «سلامت دیجیتال» در
تنظیمات، یا Screen Time و Wellbeing اگر زبان گوشی‌تان انگلیسی است، اغلب پیدایش می‌کند.»

**(6) "We would".** Every one reads as our view now, none as a past habit: «پیشنهاد
نمی‌کنیم … اضافه کنید» and «پیشنهاد ما این است که همین‌جا مکث کند» (s1-m1-l1), «پیشنهاد ما
این است که دو پرسش اول را کنار بگذارید» (s1-m1-l2), «ما پیشنهاد می‌کنیم پیش از آنکه به امید
نگاه کنید، به صفحه نگاه کنید» (s1-m2-l1), «پیشنهاد ما این است که آن را به عنوان آزمایشی از آنِ
خودتان امتحان کنید» (s1-m3-l3), «پیشنهاد ما این است که آن را یک بار بلند بگویید» (s1-m4-l2),
and «پیشنهاد می‌کنید اول کدام پرسش را از خودش بپرسد؟» (s1-m3-l2). The other "would" of the
English (conditionals and "would have") are rendered as present or «می‌توانستند», correctly. No
«می‌کردیم» or «نمی‌کردیم» is left.

**(7) «جایگزین» and «قبول. بیشتر بگو.»** «جایگزین» for "swap" reads naturally as a noun («این
جایگزین مال خود آرش است», «تیک برای جایگزین», «هفت روز با یک جایگزین») and is used the same in
`course.yml`, s1-m4-l1, s1-m4-l2 and s1-m4-l3. The site's family sheet says «یک جایگزینی که این
هفته امتحان می‌کنیم» (the act), a different place, so no change is needed. «قبول. بیشتر بگو.» is
natural for "Fair. Say more.": «قبول» grants the point without agreeing with every word, which is
what the move asks; «حق داری» would concede too much. Keep both.
