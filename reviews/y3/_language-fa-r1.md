# y3: language check fa, round 1

Read beside the English: `course.yml` and all twelve lessons. Also read: `docs/standard.md`, `docs/help-wording.md`, the translation section of `docs/format.md`, the Persian y1 and y2 (`y1-m1-l1`, `y1-m1-l3`, `y1-m4-l1`, `y2-m1-l2`, `y2-m1-l3`, `y2-m4-l2`, `y2-m4-l3`, the names and cousins of every y1 and y2 lesson), `reviews/y3/_cast.md`, `reviews/y2/_language-fa-r1.md` and the site's `messages/fa.json`.

`node scripts/check.mjs --course y3 --translations`: 0 errors, 0 warnings, 3 notes. All three are `card.abstract-cited` on English lessons (`y3-m2-l1`, `y3-m2-l3`, `y3-m4-l1`). No line about `fa`.

Checked with a script: under `## Get help`, the danger sentence (teen form), the teen sentence about themselves and the teen sentence about a friend are byte-identical to `docs/help-wording.md` in all twelve lessons. They come in the same lessons and order as the English: own sentences, then danger, then self, then friend (`y3-m2-l2`, `y3-m3-l1`, `y3-m3-l2`, `y3-m3-l3`, `y3-m4-l3`). `## Get help` stands first in the five help-first lessons and after `## Takeaway` in the others. No placeholder is left. No digit appears under `## Get help` outside link paths. No Arabic ي or ك anywhere, no Latin comma, semicolon or question mark, no exclamation mark, no dash used as punctuation. The only Latin text is figure keys, link paths, footnote marks, Find A Helpline, National Crime Agency, Take It Down, Kids Helpline, motivational interviewing and Report. Every Latin run sits mid-sentence or before a full stop, and it displays in the right order.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| y3-m1-l1 | pass | Minor only (the help block is complete and exact) |
| y3-m1-l2 | fail | "a cousin" made into «یک دخترخاله یا پسرعموی بزرگسال», which adds a gender and a side of the family |
| y3-m1-l3 | fail | «خیلی از حساب‌ها را هرگز ندیده‌ام» says he never saw the accounts, not that he never met their owners |
| y3-m2-l1 | pass | Minor only |
| y3-m2-l2 | pass | The added «Report» is allowed. Cut it to the shortest form (ruling below) |
| y3-m2-l3 | pass | none |
| y3-m3-l1 | fail | An open question "starts with" «چطور» or «چه»: not true of Persian word order, and the lesson's own examples break the rule |
| y3-m3-l2 | pass | Minor only |
| y3-m3-l3 | pass | none |
| y3-m4-l1 | fail | Summary «تا بیشتر یک سال» reads as "more than a year". The longest was 335 days |
| y3-m4-l2 | fail | «جمله‌ای که جواب می‌دهد», just after «سینا ... جواب می‌دهد», points to Leo's line, not the one that works |
| y3-m4-l3 | pass | Minor only |

## Rulings on the translator's open points

- **`y3-m1-l2`, «هیچ تصویر جنسی‌ای از خودت نفرست».** The English "and you send no sexual picture of yourself" is a rule given to the reader in the declarative, the way the lessons state rules ("You share nothing"). It is not a forecast. The Persian imperative is the same prohibition: it covers the same act and is no stronger. Keep it. Restore the English join, which is one sentence with "and", not a semicolon: «هر وقت بخواهی می‌توانی از گفت‌وگو بیرون بروی، و هیچ تصویر جنسی‌ای از خودت نفرست.» The next sentence ("If you already sent one… it is not your fault") is in place, so the rule cannot read as blame.
- **`y3-m2-l2`, the added «Report».** This is the same case as an English menu word given beside the Persian one. The finished Persian y2 has exactly this addition, ruled in `reviews/y2/_language-fa-r1.md` for `y2-m1-l3` («اگر منوی گوشی‌ات انگلیسی است، دنبال Limit یا Timer بگرد»). It may stay. As written, though, it moves the search from the help pages to "the app's menu", and the English step says help pages. The shortest form keeps the English step: **Write:** «اگر یکی را پیدا نکردی، در صفحه‌های راهنمای اپلیکیشن دنبال «گزارش» یا Report بگرد.»
- **Lina's «نگیریدش… به شما» to her mother.** This matches the Persian y1, where the sentence the reader takes away and says to any adult is in «شما» (`y1-m4-l1`, check question 2 and step 5: «پیش شما آمدم چون به شما اعتماد دارم»). Many teenagers also address a parent with «شما». Keep it.
- **«مصاحبهٔ انگیزشی» (motivational interviewing), `y3-m3-l1`.** The Latin is not needed. «مصاحبهٔ انگیزشی» is the established Persian name of the method, and the English names it only once, as a method, not as a service to look up. Minor: drop the parenthesis.
- **People.** Each name matches the Persian y1 and y2: پارسا, یاسمن, سحر («دخترخالهٔ یاسمن», 24, as in `y1-m2-l2`), زهرا, آرش, سینا, لیلا. بهراد appears nowhere else in the Persian courses, so no sympathetic character carries it. رعنا appears only here. سامان is a boy, as Sam is. Elsewhere it appears only in `h1-m1-l2`, another pathway. Omar's cousin as «دخترعمو» is right: the English cousin is a girl, and nothing depends on the side of the family. It also fits the Persian y1, where Omar's cousin is «عموزاده» (`y1-m3-l3`). Adam has no cousin in y1 or y2, so «خاله‌زاده» clashes with nothing. «یکی از بچه‌های فامیل که از تو بزرگ‌تر است» for the older cousin (`y3-m4-l3`) and «یکی از بچه‌های فامیل» for "a cousin" (`y3-m2-l3`, `y3-m3-l1`) are good. "A partner or a former partner" as «دوست‌پسر یا دوست‌دختر فعلی یا سابقش» is the closest plain Persian for a teenager's partner. It names no gender for the young person, and «فعلی» only spells out the contrast with "former". Keep it. Scenes kept as in the English: nothing is added or softened, and nothing blames anyone.
- **"Turns against" as «همه … حمله می‌کنند».** The finished Persian y2 already uses «گروهی که در آن همه به یک نفر حمله می‌کنند» for "a chat that turns on a person" (`y2-m1-l2`), so keep «حمله» for the pathway. «همه» adds "everyone", and in the scene of `y3-m2-l2` Sam writes nothing. Minor: drop «همه» where it stands alone (listed below). Change the count line of `y3-m1-l1` and `y3-m4-l3` together, because the review asks for the same words.

## Links between the courses

| Link | What it calls the target | Title of the target | Align? |
| --- | --- | --- | --- |
| `y1-m4-l1` → `y3-m1-l1` | «[دورهٔ سوم] ساعت اول را کامل توضیح می‌دهد» | «ساعت اول، وقتی کسی تهدید می‌کند عکسی از تو را پخش کند» | no change |
| `y2-m1-l2` → `y3-m2-l2` | «گروهی که در آن همه به یک نفر حمله می‌کنند… [درسی با گام‌های این کار]» | «وقتی دیگران در اینترنت به تو حمله می‌کنند: مدرک نگه دار، گزارش کن، مسدود کن، بگو» | no change |
| `y2-m4-l2` → `y3-m4-l1` | «[درسی در دورهٔ سوم]» about what to do after a slip | «آیا یک عادت تازه در سه هفته شکل می‌گیرد؟» | no change (the English link is generic too) |
| `y2-m4-l3` → course | «[دورهٔ بعد] دربارهٔ لحظه‌های سخت است… فشار برای عکس‌ها، کنار گذاشته شدن یا آزار دیدن، کمک به یک دوست…» | «لحظه‌های سخت، دیگران و ادامهٔ راه». Modules: «…فشار و باج‌گیری», «وقتی کنارت می‌گذارند یا آزارت می‌دهند», «کمک به یک دوست», «لغزش‌ها…» | no change |
| y3 → `y1-m1-l1`, `y1-m1-l3`, `y2-m1-l2`, `y2-m2-l1`, `y2-m4-l1` | «دورهٔ اول», «سه انتخابِ دورهٔ اول», «درس دربارهٔ گروه‌ها», «جایی که برایش انتخاب کرده بود», «دورهٔ دوم» | «یک گروه را بی‌صدا کن و بگو کی جواب می‌دهی», «برای گوشی‌ات جایی برای شب انتخاب کن» | no change |

Weekdays follow the Persian y1 everywhere (Monday → شنبه … Sunday → جمعه): `y3-m2-l1` (Friday, Saturday), `y3-m3-l1` (Friday), `y3-m3-l3` (Friday, Wednesday), `y3-m4-l1` (Saturday, Thursday, Friday), `y3-m4-l2` (Monday to Friday, figure and check question 2), `y3-m4-l3` (Sunday). The counts add up: eleven phones = 8 + 3; four lunches from Tuesday to Friday; Leo asked first on 4 days of 5, and his view was wanted on 2; Maya has four yes and one no.

"The last lesson" is right everywhere («درس قبل» in `y3-m1-l3`, `y3-m2-l3`, `y3-m3-l2`, `y3-m3-l3`, `y3-m4-l2`) except one clarity point in `y3-m1-l1` (below). Terms match the Persian y1 and y2: «ادامه، تغییر یا کنار گذاشتن», «اسکرین‌شات», «برگه», «جست‌وجوی خط کمک», «من به کمک نیاز دارم، نه به تنبیه», «با پزشک مشورت کنی». «کمک بگیرید» matches the site's `lesson.help.title`. «مشاور مدرسه» is used throughout for the school counsellor. y3 has no school nurse, and y1 and y2 keep «پرستار مدرسه» for that other person.

## course.yml

Minor: (module y3-m2, summary; description) «یا در آن همه به تو حمله می‌کنند». English: "or turns against you". **Write:** «یا در آن به تو حمله می‌کنند».

## y3-m1-l1

The help block is complete and in order: it is not your fault and you are not in trouble for telling; stop answering, do not pay or send more; delete nothing, and no screenshot, forward or showing of the picture; tell an adult today even if told to keep it secret. The screenshot rule (line 58) has every part in the English place and force. That covers never when the picture is on screen or may be in the shot, the screenshot of messages and account name as proof where no picture shows, and when unsure none, keeping the chat and writing in words on paper. No sentence permits copying a picture or forbids the proof the English allows. The y1 sentences are reused word for word («تقصیر تو نیست», «حتی اگر به تو گفته‌اند آن را راز نگه داری», «اسکرین‌شات نگیر، آن را برای کسی نفرست و به کسی نشانش نده», «من به کمک نیاز دارم، نه به تنبیه»). Take It Down, the National Crime Agency and the UK and Spanish services are named as in the English, and none is presented as available everywhere beyond what the English says.

Minor:
- (line 90) «هر دو شمارش را در درس آخر دوباره انجام می‌دهی.» English: "in the last lesson", meaning the final lesson of the course. **Write:** «هر دو شمارش را در درس آخر دوره دوباره انجام می‌دهی.»
- (line 86, same line in `y3-m4-l3`) «از یک برنامه یا یک گروه کنار گذاشته می‌شوم.» On a phone, «برنامه» can read as "app". **Write:** «از یک قرار یا یک گروه کنار گذاشته می‌شوم.» (Also the `y3-m2-l1` title and its line 78 and plan line.)
- (line 85, same line in `y3-m4-l3` lines 21, 37, 46) «در یک گروه، همه به من حمله می‌کنند.» **Write:** «در یک گروه به من حمله می‌کنند.»
- (line 58) «هرگز اسکرین‌شات نگیر، کپی نکن و چیزی را برای کسی نفرست.» English: "a forward". "Send nothing to anyone" is broader than a forward. **Write:** «هرگز اسکرین‌شات نگیر، کپی نکن و برای کسی فوروارد نکن.»

## y3-m1-l2

- (line 56) «یک دخترخاله یا پسرعموی بزرگسال، پدر یا مادرت، یک مشاور مدرسه.» English: "a cousin, a parent, a school counsellor." The Persian names a girl on the mother's side or a boy on the father's side, and leaves out every other cousin. **Write:** «یکی از بچه‌های فامیل که بزرگسال است، پدر یا مادرت، یک مشاور مدرسه.»

Minor:
- (line 12) The semicolon replaces the English "and" (ruling above). **Write:** «هر وقت بخواهی می‌توانی از گفت‌وگو بیرون بروی، و هیچ تصویر جنسی‌ای از خودت نفرست.»
- (line 4) «دلیل آوردن بحث را باز می‌کند، ولی یک «نه»ی کوتاه نه.» The closing «نه» doubles the quoted one. **Write:** «دلیل آوردن بحث را باز می‌کند، ولی یک «نه»ی کوتاه این کار را نمی‌کند.»

## y3-m1-l3

- (line 45) «خیلی از حساب‌ها را هرگز ندیده‌ام». English: "Many accounts I have never met". The Persian says he has never seen the accounts, yet they are in his list. The English means people he has never met. `y3-m2-l3` line 34 has the right turn. **Write:** «خیلی از حساب‌ها مال کسانی است که هرگز ندیده‌ام»

Minor:
- (line 5) «هر تغییر را با ادامه، تغییر یا کنار گذاشتن علامت بزنید.» The y1 term «تغییر» (adjust) collides with "each change". **Write:** «و برای هر تنظیم تازه یکی از ادامه، تغییر یا کنار گذاشتن را علامت بزنید.»
- (line 62) «و گروهی که در آن همه به تو حمله می‌کنند.» **Write:** «و گروهی که در آن به تو حمله می‌کنند.»

## y3-m2-l1

Minor:
- (line 74) «دربارهٔ گروهی است که در آن همه به یک نفر حمله می‌کنند.» **Write:** «دربارهٔ گروهی است که در آن به یک نفر حمله می‌کنند.»
- (line 113) «حل کردنش تنها کار تو نیست» can read as "solving it is not only your job". English: "it is not yours to solve alone". **Write:** «و لازم نیست تنهایی حلش کنی.»

## y3-m2-l2

The help block is complete: not your fault, you owe no reply; write down chat name, date and what was said; never copy a sexual picture; block, mute or leave; tell an adult today even if told to say nothing, including one outside your home. "One exception for proof" (line 44) keeps every verb and the order.

- (line 91) The added «Report»: allowed, in the shortest form. **Write:** «اگر یکی را پیدا نکردی، در صفحه‌های راهنمای اپلیکیشن دنبال «گزارش» یا Report بگرد.»

Minor:
- (line 75) «امروز می‌خواهیم که معلمت را تنها ببینیم.» Here «تنها» can mean "we alone". English: "We ask to see your teacher alone, today." **Write:** «امروز می‌خواهیم معلمت را خصوصی ببینیم.»
- (line 115) «می‌بینی که در یک گروه همه به دوستت حمله می‌کنند.» **Write:** «می‌بینی که در یک گروه به دوستت حمله می‌کنند.»

## y3-m2-l3

No problem found.

## y3-m3-l1

- (line 73) «با «چطور» یا «چه» شروع می‌شود، و با «آره» یا «نه» نمی‌شود جوابش را داد.» English: "It starts with 'how' or 'what'". In Persian the question word usually stands inside the sentence, and the lesson's own open questions break the rule («الان برایت چطور است؟», «الان این برایت چه حسی دارد؟»). **Write:** «سؤالی با «چطور» یا «چه» است، و با «آره» یا «نه» نمی‌شود جوابش را داد.»
- (line 83) «با «چطور» یا «چه» شروع می‌شود.» **Write:** «سؤالی با «چطور» یا «چه» باشد.»

Minor: (line 53) Drop «(motivational interviewing)» (ruling above).

## y3-m3-l2

The help block is complete: if in danger now, emergency number or the nearest adult at once; otherwise an adult today even if you promised; the adults' job, and your part is done when an adult knows. Kids Helpline is introduced as Australian every time, and nothing presents it as available everywhere.

Minor: (line 28) «احساس‌های خودکشی یک دوست» is not everyday Persian. English: "a friend's suicidal feelings". **Write:** «فکرها و احساس‌های یک دوست دربارهٔ خودکشی»

## y3-m3-l3

No problem found.

## y3-m4-l1

- (line 4) «و آدم‌ها از چند روز تا بیشتر یک سال با هم فرق داشتند.» English: "people differed from a few days to most of a year". Without an ezafe, «بیشتر یک سال» reads as "more than a year", and the slowest person needed 335 days. **Write:** «و این زمان برای آدم‌های مختلف از چند روز تا نزدیک یک سال بود.»

Minor:
- (line 58, also `y3-m4-l3` line 109) «دلیل را بخوان». "Read why" is figurative, and the literal Persian sounds foreign. **Write:** «ببین چرا.» and in `y3-m4-l3`: «ببین چرا، یک چیز را تغییر بده، و در فرصت بعدی دوباره شروع کن.»
- (line 52) «که نویسندگانش آن‌ها را احتمالی می‌دانند». English: "tentative". **Write:** «که نویسندگانش آن‌ها را هنوز قطعی نمی‌دانند».
- (lines 59, 67, 78, 105) «شرایط» for "set-up". The Persian y2 says «چیدمان» (`y2-m2-l1`, `y2-m4-l3`). «شرایط» fits "an exam, a visit" here, so it may stay. Align only if the team wants one term across the pathway.

## y3-m4-l2

- (line 56) «جمله‌ای که جواب می‌دهد پیشنهاد را تکرار می‌کند». English: "The line that works repeats the offer". Just after «سینا به همان سرزنش جواب می‌دهد», «جواب می‌دهد» reads as "the line that answers", which is Leo's. **Write:** «جمله‌ای که کارساز است پیشنهاد را تکرار می‌کند»

Minor: (line 127) «یا بعد از یک پیشنهاد همه به تو حمله می‌کنند». **Write:** «یا بعد از یک پیشنهاد به تو حمله می‌کنند».

## y3-m4-l3

Minor: the count line «در یک گروه، همه به من حمله می‌کنند» (lines 21, 37, 46) changes together with `y3-m1-l1` line 85. Line 109 «دلیل را بخوان» changes with `y3-m4-l1`.
