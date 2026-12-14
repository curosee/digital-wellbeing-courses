# s2: language check fa, round 1

`node scripts/check.mjs --course s2 --translations` printed no line about `fa`: 0 errors, 0 warnings, and 7 `card.abstract-cited` notes on the English files.

I checked these with a script in all 12 lessons:
- **Help sentences.** Under `## Get help`, the danger sentence and the sentence for an adult about themselves are byte-identical to `docs/help-wording.md`. Each appears once, with no placeholder.
- **Footnotes.** The marks are the same and in the same order.
- **Numbers.** Every number, time, count and year in the text, tables, figures, dialogues and questions matches the English. Leading zeros are dropped («۸:۰۰» for 08.00), which is fine.
- **Nine.** "Nine" is «ساعت نه» wherever it is the hour, and «۹» for Lina's tally. No «نه» can be read as nine.
- **Mechanics.** No Arabic-only letters, no exclamation marks, no dashes, no stray English, no Latin digits or punctuation in the text. Half-spaces and «ـهٔ» are correct throughout.

**Safety.** These sentences are complete, in order, and still instructions:
- the test call before relying on the batches (s2-m1-l1), before the first night (s2-m3-l2, s2-m3-l3) and before switching anything on again (s2-m4-l3);
- "on call or a person in your care: the phone stays loud";
- money that the reader cannot afford to lose, or a cost to sleep, work or mood, is a reason to see a doctor (s2-m2-l1);
- the doctor rule as the Persian s1 has it.

Unlike es, no duration was added: "lie awake" is «بیدار دراز می‌کشید» everywhere.

**Site terms.** These match `messages/fa.json`:
- «برگهٔ مشاهده», with its four columns;
- «نقشهٔ صفحه‌نمایش‌ها», «یک هفته علامت‌گذاری», and the slots «صبح، سر شب، شب»;
- «ادامه، تغییر یا کنار گذاشتن»;
- the s1 titles «پنج شب با گزارش گوشی», «پنج روز با توقف خودتان» and «پنج روز با یک دقیقه صبر».

**People.** Everyone matches `translations/fa/s1/` and the English:
- لیلا (19), امید (27), his mother نسرین, and his aunt (خاله, unnamed);
- سارا (34) and her husband دانیال;
- کاوه (31) and آرش (24);
- مایا (22), آرش's flatmate;
- نیما, her manager. Persian marks no gender; the cast allows the translator to choose the name.

Each name is used for one person only.

**Week.** Every weekday is mapped Monday → شنبه … Sunday → جمعه:
- Omar's visit and Maya's talk with Sam are on چهارشنبه;
- Maya works «پنجشنبه‌ها»;
- Lina's quiet days are پنجشنبه and جمعه, and her exam falls on چهارشنبه;
- Adam's morning four is سه‌شنبه;
- Lina's review is جمعه.

All counts add up. «از مهر» is right for October in Iran: it is the first month of the academic year, which fits a student's first job.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor: the m3 challenge description |
| s2-m1-l1 | fail | The iPhone setting and its path are given only in Persian, and iPhones have no Persian menus |
| s2-m1-l2 | pass | Minor: «کار دارم» |
| s2-m1-l3 | fail | «هر دو دربارهٔ همان روز بودند» points to the exam day. The right answer of question 1 rests on this sentence |
| s2-m2-l1 | pass | None |
| s2-m2-l2 | fail | Netflix's "Playback settings" is given only in Persian |
| s2-m2-l3 | fail | The grey-screen search words are given only in Persian. «هر روز تنها» reads as "every day only" |
| s2-m3-l1 | pass | None («حالت شب» is generic, as in the English) |
| s2-m3-l2 | fail | Android's «حالت زمان خواب» is not Google's «حالت وقت خواب». The iPhone's «تمرکز» is not on any iPhone menu |
| s2-m3-l3 | pass | None |
| s2-m4-l1 | fail | «چه چیزی آن را پیشنهاد می‌کند» reads as "what proposes it" |
| s2-m4-l2 | pass | None |
| s2-m4-l3 | fail | «جواب‌های بعد از ساعت ده صبح روز بعد می‌آیند» reads as "after 10 a.m." |

## Rulings on the names of settings (makers' help pages, read 14 December 2026)

- **iPhone (all settings).** Apple's iOS feature-availability page does not list Persian among the system languages. A reader's iPhone therefore shows its menus in English or another language. Rule: give the English menu name once, in Latin script, beside a Persian description. This applies to "Scheduled Summary", "Settings", "Notifications", "Focus", "Grayscale" and "Color Filters".
- **Android "Silent".** «بی‌صدا» is verified (support.google.com/android/answer/9079661?hl=fa: «بی‌صدا», «هشدار»). Keep it.
- **Android "Bedtime mode".** Google's Persian page (answer/9069335?hl=fa) calls it «حالت وقت خواب», under «حالت‌ها» → «وقت خواب». The repeat-callers setting is «اجازه دادن به تماس‌گیرندگان تکراری». Use «حالت وقت خواب» where the Android setting is named. The course's general term «حالت خواب», defined at first use as «حالتی برای شب», may stay: it keeps the night-time mode apart from «حالت شب» (night mode).
- **YouTube "Autoscroll".** «پیمایش خودکار» is verified (answer/6327615?hl=fa). That page gives the same defaults as the English. Keep it.
- **Night mode.** The English names no menu, so the generic «حالت شب» is right. Add no maker's name.
- **Netflix "Playback settings"** and **grey-screen words on Android**: not verified in Persian. Give the English once in Latin script beside the Persian.

## course.yml

- Minor: (s2-m3 challenge.description) «…ساعت رفتن به رختخواب و اینکه چقدر احساس می‌کنید استراحت کرده‌اید را از ۰ تا ۱۰ یادداشت کنید.» The 0-to-10 scale attaches to both items, so the bedtime also reads as a score. **Write:** «هفت شب، ۳۰ دقیقه پیش از خاموش کردن چراغ، گوشی را سر جایش بگذارید، ساعت رفتن به رختخواب را یادداشت کنید، و به اینکه چقدر احساس می‌کنید استراحت کرده‌اید از ۰ تا ۱۰ نمره بدهید.»

## s2-m1-l1

- (line 43) «در آیفون، این تنظیم «خلاصهٔ زمان‌بندی‌شده» نام دارد و در تنظیمات، بعد اعلان‌ها است.» English: "On an iPhone, the setting is called Scheduled Summary, under Settings, then Notifications." iPhones have no Persian menus, so the reader cannot find a setting by this name. **Write:** «در آیفون، این تنظیم Scheduled Summary (خلاصهٔ زمان‌بندی‌شده) نام دارد و در Settings (تنظیمات) و بعد Notifications (اعلان‌ها) است.»
- (line 122) «…تماس‌ها را با زنگ نگه دارید…» English: "keep calls ringing". The Persian is not idiomatic: it reads "keep the calls with a ring". **Write:** «بگذارید اعلان‌هایتان در سه زمانی که خودتان انتخاب کرده‌اید برسند، بگذارید تماس‌ها همچنان زنگ بخورند، و با یک تماس واقعی بیازمایید که هنوز می‌شود به شما رسید.»
- Minor: (line 28) «…سه بار در روز، یا اصلاً.» Without a negative verb, «یا اصلاً» is incomplete. **Write:** «مثل همیشه، ساعتی یک بار، سه بار در روز، یا هرگز.»

## s2-m1-l2

- Minor: (line 27) «کار دارم.» This means "I am busy". English: "I have a job." **Write:** «نمی‌توانم تمام روز گوشی دستم باشد. سر کار هستم.»

## s2-m1-l3

- (line 40) «…دو پیام نمی‌توانستند منتظر بمانند، و هر دو دربارهٔ همان روز بودند.» English: "…both were about the same day." The sentence before it ends on «شب پیش از امتحان», so «همان روز» points to the exam day. The English means that each message concerned the day it arrived. **Write:** «در هفت روز، دو پیام نمی‌توانستند منتظر بمانند، و هر دو دربارهٔ کاری در همان روزی بودند که رسیدند.»
- (line 75) «هر دو دربارهٔ همان روز بودند.» This is the same problem, and the right answer of question 1 (a call for same-day matters) depends on it. **Write:** «هر دو دربارهٔ کاری در همان روزی بودند که رسیدند.»

## s2-m2-l2

- (line 30) «…یا در بخش تنظیمات پخش در وب‌سایت.» English: "under Playback settings on the website". This is the maker's menu name, not verified in Persian. **Write:** «در نتفلیکس، پخش خودکار قسمت بعد برای هر پروفایل جداگانه خاموش می‌شود، در تنظیمات پروفایل در اپلیکیشن یا در بخش Playback settings (تنظیمات پخش) در وب‌سایت.»

## s2-m2-l3

- (line 59) «…دنبال کلمه‌ای بگردید که گوشی به کار می‌برد: «خاکستری»، «مقیاس خاکستری» یا «فیلترهای رنگ».» English: "grey", "greyscale" or "grayscale", "colour filters" or "color filters". An iPhone shows none of the Persian words, and they are not verified on Android. **Write:** «اگر صفحهٔ خاکستری را انتخاب می‌کنید، در تنظیمات گوشی‌تان دنبال کلمه‌ای بگردید که گوشی به کار می‌برد: در منوی انگلیسی Grey، Greyscale یا Grayscale، Colour Filters یا Color Filters، و در منوی فارسی واژه‌ای مثل «خاکستری» یا «فیلتر رنگ».»
- (line 107) «هر روز تنها با یک شب آزاد یا یک مسابقه بالا و پایین می‌رود.» English: "Single days move with a free evening or a match." The Persian reads "every day moves only with…". **Write:** «عدد هر روز به‌تنهایی با یک شب آزاد یا یک مسابقه بالا و پایین می‌رود. عدد میانی هر ردیف روز معمولی شما را نشان می‌دهد.»

## s2-m3-l2

- (line 34) «صفحهٔ راهنمای اندروید «حالت زمان خواب» را توصیف می‌کند… راهنمای آیفون از «تمرکز» نام می‌برد…» Google's Persian name is «حالت وقت خواب». Focus appears on no iPhone in Persian. **Write:** «صفحهٔ راهنمای اندروید «حالت وقت خواب» را توصیف می‌کند که طبق برنامه روشن می‌شود، و می‌توانید انتخاب کنید کدام افراد و کدام زنگ‌های هشدار از آن رد شوند. راهنمای آیفون از Focus (حالت تمرکز) نام می‌برد، که اعلان‌ها را نگه می‌دارد، اما نمی‌گوید چه کسی از آن رد می‌شود.»
- Minor: (line 34 and line 69) «تماس‌های تکراری». Google's setting is «اجازه دادن به تماس‌گیرندگان تکراری». **Write:** «اجازه دهید تماس‌گیرندگان تکراری، یا همهٔ تماس‌ها، رد شوند.»
- Minor: (line 114) «…چون جایی که می‌خوابید احساس امنیت نمی‌کنید…» This is missing «در». **Write:** «اگر شب‌ها گوشی را نزدیک خودتان نگه می‌دارید چون در جایی که می‌خوابید احساس امنیت نمی‌کنید، نزدیک نگهش دارید، و برای خودتان کمک بگیرید.»

## s2-m4-l1

- (line 104) «پیشنهادی را که نوشتید بخوانید. چه چیزی آن را پیشنهاد می‌کند، و نه اعلام؟» English: "What makes it a proposal, and not an announcement?" «آن را پیشنهاد می‌کند» means "proposes it". **Write:** «پیشنهادی را که نوشتید بخوانید. چه چیزی آن را به یک پیشنهاد تبدیل می‌کند، و نه یک اعلام؟»
- Minor: (line 22) «از مهر». This is right for October in Iran. Readers in Afghanistan call this month میزان. **Write**, if one word for all readers is wanted: «از اول پاییز».

## s2-m4-l3

- (line 45) «روشن. در گروه درسی‌اش، جواب‌های بعد از ساعت ده صبح روز بعد می‌آیند.» English: "On. In her study group, answers after ten come the next morning." «ساعت ده صبح» reads as 10 a.m. the next day. **Write:** «روشن. در گروه درسی‌اش، جواب پیام‌هایی که بعد از ساعت ده شب می‌رسند صبح روز بعد می‌آید.»
- Minor: (line 70) The next-course title «تغییرهایتان را ادامه دهید» reads as "continue your changes". Align it with the Persian s3 when that is translated. **Write:** «تغییرهایتان را نگه دارید».
