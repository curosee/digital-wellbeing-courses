# y1: language check fa, round 1

Checked: `translations/fa/y1/course.yml` and the 12 lessons, each beside `courses/y1/`. The `source_hash` of every file matches the English file as it is now. `node scripts/check.mjs --course y1 --translations` gives 0 errors and 0 warnings, and no line about `fa` (its 14 notes are `card.abstract-cited` on the English files).

Fixed sentences, compared with a script against `docs/help-wording.md`: the teen danger sentence is byte for byte exact in all 12 lessons. The teenager's own sentence is exact in the 10 lessons whose English has it. The friend sentence in `y1-m4-l1` is exact. `y1-m4-l1` opens with `## Get help`: four sentences in the English order (not your fault; tell an adult today, even if told to keep it secret; a second adult the same day; do not answer, do not pay, send nothing more, delete nothing, never screenshot, forward or show), then danger, own and friend sentences, in that order. «هرگز از تصویر جنسی هیچ فرد زیر هجده سال، از جمله خودت، اسکرین‌شات نگیر، آن را برای کسی نفرست و به کسی نشانش نده، حتی برای اثبات» (`y1-m1-l1`) and «از هیچ تصویری اسکرین‌شات نگیر، کپی‌اش نکن، برای کسی نفرستش و به کسی نشانش نده، حتی برای اثبات» (`y1-m4-l1`) can be read only one way. Every help rule names sleep, school, friends and mood (or «خواب، درس و مدرسه، رابطه با دوستان یا حال روحی» in full) with no word of frequency. "I need help, not a punishment" is «من به کمک نیاز دارم، نه به تنبیه» everywhere.

People: each Persian name is used for one person only (Lina لیلا, Adam آرش, Nour زهرا, Maya یاسمن, Ines سحر, Leo سینا, Dani دانیال, Omar پارسا, Sara سارا), with the same age and family as in the English, and no Latin name is left. Gender is kept (every name is of the same sex as the English). The relatives the translator made specific contradict nothing in y1, y2 or y3, where no cousin, aunt or uncle is placed on either side:
- Ines is «دخترخاله» (female, mother's side). In y3 she is Maya's cousin and Maya's mother is named, which fits. The y2 and y3 translations must keep «سحر، دخترخالهٔ یاسمن».
- Maya's wedding cousin is «خاله‌زاده», with no sex given, as in the English.
- Sara's aunt is «خاله» and says "we tell your parents"; in y2 Sara asks her mother. No conflict.
- Dani's uncle «عمو» and older cousin «عموزاده» appear only in y1 (y2: family not described; y3: Dani absent).
- Omar's cousin is «عموزاده» (no sex). The y3 cast makes this cousin a girl, so a y3 translation should write «دخترعمو».
- Omar's breakfast bowl is «لیوان چایش» (`y1-m3-l3`, line 22). Nothing depends on the bowl: no check question, plan line or later lesson in y1, y2 or y3 mentions it.

The week: every scene, table and plan line follows Monday → شنبه … Saturday → پنجشنبه, Sunday → جمعه, as `translations/fa/p1` does. Counted per lesson, every English weekday has its mapped Persian day (`y1-m1-l3` day 0 شنبه, day 5 پنجشنبه, day 7 شنبه; weekend = پنجشنبه and جمعه; `y1-m2-l2` wedding پنجشنبه, told پنجشنبه صبح; `y1-m3-l2` سه‌شنبه then جمعه; `y1-m3-l3` five school days شنبه to چهارشنبه, guess read on چهارشنبه; `y1-m4-l2` جمعه شب; `y1-m4-l3` یکشنبه). The counts of school days, "weekend" and "day five" still add up.

Terms: «گزارش گوشی» is used for the log everywhere, as in `translations/fa/s1`; «اسکرین‌شات» everywhere; «ادامه / تغییر / کنار گذاشتن» for keep, adjust, drop in every lesson; «برگه» or «کاغذ» for a paper page, never «صفحه» (which is kept for the screen); «به‌جای گوشی» matches the pocket aid's title in `curosee-content`. Digits, «» quotes, ٪, the thousands sign ٬ and the colon in clock times are Persian. No ي or ك, no exclamation marks, no dashes, no emojis, no stray English. Half-spaces and the ezafe «هٔ» are correct throughout (no «ه‌ی» or «ه ی», no detached «می» or «ها»).

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only: «سر شب» means early evening, and the module is about late nights |
| y1-m1-l1 | pass | None |
| y1-m1-l2 | fail | «جای ایستادن را برمی‌دارند» for "take away a place to stop" is literal and odd, and the site's term is «نقطهٔ توقف» |
| y1-m1-l3 | pass | The same term in the guess must change with `y1-m1-l2` |
| y1-m2-l1 | fail | «توافق نکردند که نور صفحه‌نمایش، در هیچ سنی، خواب را بدتر می‌کند» can be read two ways |
| y1-m2-l2 | pass | Minor: a bare «همان» as a mark is incomplete |
| y1-m2-l3 | pass | Minor: a bare «همان», and the subject of «صبر کند» |
| y1-m3-l1 | fail | «نیازمود / نیازمودند» ("did not test"), a rare literary verb that a 13-year-old can misread, is in the right answer of question 1 |
| y1-m3-l2 | fail | «پدرش آن را علیه خودش به کار برد» says the father used the number against himself |
| y1-m3-l3 | pass | None |
| y1-m4-l1 | fail | Safety is complete. The reader's adult is «شما» in the exercise and «تو» in question 2, and the adult may be a teacher or a school nurse |
| y1-m4-l2 | fail | «یک مکان، یک ساعت، اتفاقی که می‌افتد» reads "one hour", not "a time" |
| y1-m4-l3 | fail | «نیازمود» again, in the explanation of question 3 |

## Rulings on the translator's open points

- **Goals in the plural.** Not a fault. The site's lead-in «در پایان این درس می‌توانید:» needs a second-person plural verb after it («بنویسید», «نام ببرید»), and the goal is part of the site's frame, which says «شما» everywhere (`lesson.goal`, «پیشرفت شما»). A goal in «تو» would not agree with the lead-in. Keep the plural verbs. Where a goal has a possessive the sentence does not need, drop it, so that the line reads neutral (for example `y1-m1-l1`: «حدس خود را از زمان استفادهٔ دیروز از گوشی بنویسید، و بعد جمع کل گزارش گوشی، سه اپلیکیشن پرکاربرد و نمره‌ای برای اینکه چه مقدار از آن را خودتان انتخاب کردید.»).
- **«بهتر / همان / بدتر» in `y1-m2-l2`.** The English compares with "the moment you opened the app" in both `y1-m2-l2` and `y1-m2-l3`, so using the same Persian words changes no fact. No check question or plan line becomes wrong: `y1-m2-l2` question 1 counts «بدتر» marks on a two-day page, and `y1-m3-l1` question 3 ("four of your seven days") and `y1-m4-l2` ("a week of") name the seven-day page. Only «برگهٔ «بهتر یا بدتر»» in `y1-m3-l1` (line 63) could point to either page, and both show mood, so it may stay. The words should be **«بهتر / مثل قبل / بدتر»** in both lessons and in both goals. A bare «همان» as a mark or a count («یک بار همان») is incomplete in written Persian.
- **«پرستار مدرسه» or «مراقب سلامت».** Keep «پرستار مدرسه». It is clear in Iran, Afghanistan and the diaspora. «مراقب سلامت» is an Iranian administrative title that readers in Afghanistan and abroad do not know, and on its own it reads as "anyone who looks after health".
- **`y1-m4-l2`, «برای این کار منتظر روز هفتم نمان».** Right. It keeps the instruction, and «این کار» points back to telling an adult and asking a doctor. For consistency with every other lesson, write the digit: «برای این کار منتظر روز ۷ نمان.»
- **The bowl.** «لیوان چایش» is fine (see People above).

## course.yml
- Minor: (line 26) «چه چیزی سر شب بیدار نگهت می‌دارد، و بعد از گشتن در فید چه حالی داری.» English: "What keeps you awake in the evening, and how you feel after scrolling." «سر شب» is early evening. The module's scenes are at 22.10 to 0.15. **Write:** «چه چیزی شب‌ها بیدار نگهت می‌دارد، و بعد از گشتن در فید چه حالی داری.»
- Minor: (line 12) «بزرگسالی را که وقتی چیزی در اینترنت نگرانتان می‌کند به او می‌گویید، و جملهٔ اولتان را انتخاب کنید». English: "Choose the adult you would tell when something online worries you, and your first sentence". The clause is a hypothetical. **Write:** «بزرگسالی را که اگر چیزی در اینترنت نگرانتان کند به او می‌گویید، و جملهٔ اولتان را انتخاب کنید»

## y1-m1-l1
- Minor: (line 22) «دوستی از او می‌پرسد هر روز چقدر با گوشی‌اش است». English: "a friend asks how long she is on her phone each day". "با گوشی بودن" is loose. **Write:** «دوستی از او می‌پرسد هر روز چقدر با گوشی‌اش وقت می‌گذراند.»

## y1-m1-l2
- (lines 35, 40, 48, 94, 117) «دو تای اول جای ایستادن را برمی‌دارند.» English: "The first two take away a place to stop." «جای ایستادن را برمی‌دارند» is a word-for-word rendering that reads oddly ("pick up the place for standing"). The Persian p1 names the same idea «نقطهٔ توقف». The term is in the takeaway and the right answer of question 1. **Write:** (35) «دو تای اول نقطهٔ توقف را از بین می‌برند. چهار تای دیگر دلیلی برای برگشتن می‌دهند.» (40, alt) «… و هیچ چیز نقطهٔ توقفی نشان نمی‌دهد.» (48, label) «هیچ نقطهٔ توقفی در کار نیست» (94) «کدام جفت، دو ویژگی را نام می‌برد که نقطهٔ توقف را از بین می‌برند؟» (117) «دو تا نقطهٔ توقف را از بین می‌برند، و چهار تا به تو دلیلی برای برگشتن می‌دهند.»
- (line 58) «در یکی از آن‌ها ارتباط بیش از دو برابرِ بزرگسالان قوی بود». English: "in one of them it was more than twice as strong as in adults". The comparison lacks its second term ("twice the adults"). **Write:** «در یکی از آن‌ها این ارتباط بیش از دو برابرِ ارتباط در بزرگسالان قوی بود.»
- Minor: (line 41) «هیچ پژوهشی کل این دایره را نیازموده است.» Correct, but see `y1-m3-l1` on «نیازمودن». **Write:** «هیچ پژوهشی کل این دایره را آزمایش نکرده است.»
- Minor: (line 60) «برای فید بی‌پایان، زنجیرهٔ روزها و رویداد زمان‌دار، هیچ پژوهشی پیدا نکردیم دربارهٔ اینکه با زمانی که آدم‌ها صرف می‌کنند چه می‌کنند.» The word order is heavy. **Write:** «دربارهٔ اینکه فید بی‌پایان، زنجیرهٔ روزها و رویداد زمان‌دار چه اثری بر زمانی دارند که آدم‌ها صرف می‌کنند، هیچ پژوهشی پیدا نکردیم.»

## y1-m1-l3
- (line 12) «… و هیچ چیز جای ایستادن را نشان نمی‌دهد. یک مکث ده‌ثانیه‌ای کجا بهتر از همه جا می‌شود؟» English: "and nothing marks a place to stop. Where does a pause of ten seconds fit best?" The term must follow `y1-m1-l2`, and «بهتر از همه جا می‌شود» can be parsed as «بهتر از همه‌جا». **Write:** «… و هیچ چیز نقطهٔ توقفی نشان نمی‌دهد. بهترین جا برای یک مکث ده‌ثانیه‌ای کجاست؟»
- Minor: (line 77) «برگه‌ای با چهار ستون بکش». English: "Draw a page with four columns". One draws a table, not a sheet. **Write:** «روی یک برگه جدولی با چهار ستون بکش، …» (the same in `y1-m2-l3` line 70 and `y1-m3-l3` line 68).

## y1-m2-l1
- (line 48) «توافق نکردند که نور صفحه‌نمایش، در هیچ سنی، خواب را بدتر می‌کند.» English: "They did not agree that the light from a screen makes sleep worse, at any age." «هیچ» normally asks for a negative verb in its own clause. Here that clause has none, so a reader can take «در هیچ سنی» with «بدتر می‌کند» ("they did not agree that light makes sleep worse at no age"). The fact must read one way only. **Write:** «برای هیچ سنی توافق نکردند که نور صفحه‌نمایش خواب را بدتر می‌کند.»
- Minor: (line 77) «دور آنچه در دیرترین شب روی صفحه بود دایره بکش.» English: "Circle what was on the screen on the latest night." «دیرترین شب» is not idiomatic. **Write:** «دور آنچه در شبی که گوشی را از همه دیرتر کنار گذاشتی روی صفحه بود دایره بکش.»
- Minor: (lines 52, 101) «جوانان بزرگسال». English: "young adults". **Write:** «بزرگسالان جوان».
- Minor: (line 116) «یا روزها خیلی خسته‌ای». English: "or feel very tired in the day". «روزها» is correct, but «در طول روز» keeps away from any reading of frequency next to the doctor rule. **Write:** «یا در طول روز خیلی خسته‌ای».

## y1-m2-l2
- Minor: (lines 5, 57, 72) «بهتر، همان یا بدتر». English: "up, the same or down". See the ruling above. **Write:** «بهتر، مثل قبل یا بدتر» (goal: «… که حالتان بهتر است، مثل قبل است یا بدتر، …»).
- Minor: (line 100) «حتماً یک جای کارم ایراد دارد.» English: "Something must be wrong with me." The idiom points at what she does, while the friend blames herself. **Write:** «حتماً یک ایرادی در من هست.»

## y1-m2-l3
- Minor: (lines 5, 28, 45, 54, 72, 73) the bare «همان». See the ruling above. **Write:** (28) «سه جواب ممکن است: بهتر، مثل قبل یا بدتر. … «بهتر» یا «مثل قبل» یعنی خودت تصمیم می‌گیری.» (45, table) «مثل قبل» (54) «سه بار بهتر، یک بار مثل قبل، سه بار بدتر.» (72) «بهتر، مثل قبل یا بدتر از وقتی که بازش کردم؟» (73) «اگر «بهتر» یا «مثل قبل» است، خودت تصمیم می‌گیری.»
- Minor: (line 103) «این بیشتر از آن است که این تمرین از پسش بربیاید، و لازم نیست تا روز ۷ صبر کند.» English: "It is more than this exercise can deal with, and it does not have to wait for day 7." The third-person «صبر کند» leaves the reader unsure who waits. **Write:** «این بیشتر از آن است که این تمرین از پسش بربیاید، و لازم نیست برایش تا روز ۷ صبر کنی.»

## y1-m3-l1
- (lines 57, 87, 90) «هیچ سقفی را نیازمودند.», «هیچ سقفی را نیازمود.», «نویسندگان نیازمودند که …» English: "They did not test a limit.", "It tested no limit.", "The authors did not test whether a limit helps". «نیازمودن» is the correct negative of «آزمودن», but it is literary and rare, and it begins like «نیاز». A 13-year-old can misread the right answer of question 1 as a positive. **Write:** (57) «هیچ سقف زمانی‌ای را آزمایش نکردند. … و نویسندگان هیچ سقفی را آزمایش نکردند.» (87) «یک پژوهش در این عدد ارتباطی پیدا کرد. هیچ سقفی را آزمایش نکرد.» (90) «نویسندگان آزمایش نکردند که یک سقف کمک می‌کند یا نه، …»
- Minor: (line 22) «مهمانی خانوادگی در خانهٔ پدربزرگ و مادربزرگ دانیال است.» English: "It is a family meal at the home of Dani's grandparents." A meal, not a party; the figure already says «سر سفره». **Write:** «سر سفرهٔ خانوادگی در خانهٔ پدربزرگ و مادربزرگ دانیال هستند.»

## y1-m3-l2
- (line 40) «یک عدد به‌تنهایی مثل اعتراف به نظر می‌رسد، و پدرش آن را علیه خودش به کار برد.» English: "A number alone sounds like a confession, and his father used it against him." «خودش» refers back to the subject, so the sentence says the father used it against himself. **Write:** «یک عدد به‌تنهایی مثل اعتراف به نظر می‌رسد، و پدرش آن را علیه پارسا به کار برد.»

## y1-m3-l3
- No problem. The bowl that became a glass of tea is safe (see above).

## y1-m4-l1
- (lines 96, 97) «تو هیچ‌وقت گوش نمی‌دهی. می‌دانستم نباید به تو می‌گفتم.» and «من به کمک نیاز دارم، نه به تنبیه. پیش تو آمدم چون به تو اعتماد دارم.» English: "You never listen. I knew that I should not have told you." and "I need help, not a punishment. I came to you because I trust you." In this question "your adult" is the reader's own adult, who may be a teacher or a school nurse. Step 5 of the exercise (line 77) speaks to the same adult with «شما». A teenager says «شما» to a teacher, and the right answer is the sentence the reader learns to say. Sara's own lines to her aunt (34, 38) may keep «تو». **Write:** (96) «شما هیچ‌وقت گوش نمی‌دهید. می‌دانستم نباید به شما می‌گفتم.» (97) «من به کمک نیاز دارم، نه به تنبیه. پیش شما آمدم چون به شما اعتماد دارم.»

## y1-m4-l2
- (line 35) «… و کس دیگری هم می‌تواند آن را ببیند: یک مکان، یک ساعت، اتفاقی که می‌افتد.» English: "and that another person could see: a place, a time, something that happens." «یک ساعت» reads first as "one hour", which is not a moment. **Write:** «… و کس دیگری هم می‌تواند آن را ببیند: یک مکان، یک ساعت مشخص از روز، اتفاقی که می‌افتد.»
- Minor: (line 107) «برای این کار منتظر روز هفتم نمان.» Right (see the ruling). **Write:** «برای این کار منتظر روز ۷ نمان.»
- Minor: (line 95) «از آزمایش سربلند بیرون آمده است». English: "has passed the test". The idiom adds praise. **Write:** «آزمایش را با موفقیت گذرانده است».

## y1-m4-l3
- (line 118) «… و پژوهشی که ارتباطی از بالای روزی سه ساعت یافت هیچ سقفی را نیازمود.» English: "and the study that found a link above three hours a day tested no limit." The same misreading risk as in `y1-m3-l1`. **Write:** «… و پژوهشی که ارتباطی از بالای روزی سه ساعت یافت هیچ سقفی را آزمایش نکرد.»
- Minor: (line 67) «دو روزِ تکی چیز زیادی نمی‌گویند.» English: "Two single days say little." **Write:** «فقط دو روز چیز زیادی نشان نمی‌دهد.»
