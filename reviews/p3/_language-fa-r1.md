# p3: language check fa, round 1

Checked: `translations/fa/p3/course.yml` and the 13 lessons beside `courses/p3/`, with `docs/standard.md`, `docs/help-wording.md`, `docs/format.md` (Translations), `translations/fa/p1/`, `translations/fa/p2/`, the site's `messages/fa.json` and the compiled content index (pocket aid `connection-first`, article `child-blackmailed-online`).

`node scripts/check.mjs --course p3 --translations`: no line about `fa`. The 5 errors are on `ar` files; the 5 notes are `card.abstract-cited` on the English files.

Checked with a tool in all 13 lessons: the danger sentence and the parent's sentence under `## Get help` match `docs/help-wording.md` byte for byte, in every lesson whose English has them. `## Get help` stands first only in `p3-m2-l2`, as in the English. No digit under any `## Get help`, no placeholder. Reserved headings, `[x]` positions, option counts, table rows, dialogue lines and footnote marks are the same as the English in every lesson. No Arabic-only letters (ي ك), no Latin digits or punctuation in the prose, no exclamation marks or dashes, no spaced «می» or plural suffix; the ezafe is written «هٔ» throughout, as `messages/fa.json` writes «برگهٔ مشاهده».

Safety, word by word, all exact: the opening block of `p3-m2-l2` (four sentences, every verb in order: کنار فرزندتان بمانید، بگویید تقصیر او نیست؛ هیچ‌کس نباید جواب بدهد، پول بپردازد یا پاک کند؛ اسکرین‌شات نگیرید، کپی نکنید، نفرستید، نشان ندهید «حتی اگر ساختگی باشد یا با هوش مصنوعی ساخته شده باشد»؛ حساب را گزارش کنید و همین امروز مراجعه کنید). The four exceptions of `p3-m1-l1`, `p3-m1-l3`, `p3-m2-l3`, `p3-m2-l4` are identical after their opening clause; «نخواهید که آن را ببینید» is a plain prohibition. The free-module block of `p3-m1-l1` and `p3-m1-l3` is identical, with «حتی اگر عکس ساختگی باشد» and «حساب کاربری را گزارش کنید». The screenshot rule in `p3-m2-l1` (step 2) and `p3-m2-l2` says what the English says. The six steps, their note lines, the sources sentence ("most of these steps", "are ours") and the cases "at home or in the family / police not safe" are complete. The doctor rule is the sentence of the Persian p1 («لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک فرزندتان مشورت کنید»).

Facts: Smahel (۲۵٬۱۰۱، ۹ تا ۱۶، ۱۹ کشور، ۲۰۱۷ تا ۲۰۱۹، ۱۵ کشور، چهار از ده، یک از پنج); Thorn (۲۰۲۰، داوری همتا نشده، ten reasons, the two at ۱۵٪ named in the caption, ۶۸٪ and ۴۱٪); Frost (۱۰۴ مرور، ۱۱ از ۱۵۵); Pew, Common Sense (۱٬۰۶۰، ۱۲٪، دو از سه); Huang («نمرهٔ بالا برای تکیه بر ابزارهای هوش مصنوعی», «در همین یک پژوهش»); Sharma («تمایل داشتند», «آزمایش کرد»); «آزمایش نکرد» for "did not test"; Bradshaw as in the Persian p2 (no «دست‌نوشته»); Geurts «کارآزمایی نبود». All as in the English, except the two lines below (`p3-m3-l2`, `p3-m4-l1`).

People: پروانه and ترانه (۱۴), آیدا; فرهاد (father), آرش (۱۵) and پریا (۱۲), his son and daughter, brother and sister; مسعود, بردیا (۹), مادربزرگ (مسعود's mother, «مسعود و مادرش»), مهتاب (بردیا's mother), لیلا (۱۶, بردیا's older sister). Same ages, families and links as the English; none of these names occurs in the Persian p1 or p2; each name is one person; no Latin name left. مسعود says شما to his mother in every line.

The week: every weekday follows the Persian p1 (Monday → شنبه … Sunday → جمعه): Rosa's table (جمعه، شنبه، یکشنبه; read on دوشنبه), Amina's جمعه and شنبه, the grandmother's four nights from شنبه, the fetch on چهارشنبه, Luca's پنجشنبه card shown on چهارشنبه, the check question (سه‌شنبه → پنجشنبه), the seven-night table (چهارشنبه to سه‌شنبه) with its counts ۳ از ۴ and ۲ از ۳, Laila's جمعه call before the شنبه exam, her شنبه، دوشنبه، سه‌شنبه lines and the homework for چهارشنبه, Rosa's یکشنبه‌ها و سه‌شنبه‌ها. «یک آخر هفته در میان» for "every second weekend". Every count adds up.

Terms: «ادامه، تغییر یا کنار گذاشتن», «جلسهٔ بازبینی», «برگهٔ مشاهده» with its four columns, «نقشهٔ صفحه‌نمایش‌ها» with its marks and «یک هفته علامت‌گذاری» / «شب», «اول با هم باشیم», «برنامهٔ رسانه‌ای خانواده», «توافق‌نامهٔ رسانه‌ای خانواده، نسخهٔ خالی» (as the Persian p2), «فرد کم‌سن‌وسال», «گروه مدافع» (as the Persian y2). The article title in `p3-m2-l2` is the site's Persian title.

Links: no link to a p1 or p2 lesson quotes a lesson title; each link text is a phrase, as in the English, and fits its target. The four module links of `p3-m4-l3` carry the module titles of the Persian `course.yml`. None differs.

Rulings on the translator's open points:

- «هیچ‌کس نباید …» for "Nobody answers the person, pays or deletes anything": right force. «نباید» is the plain Persian rule for everybody; keep it.
- «از طرف من هیچ دردسری برایت پیش نمی‌آید» for "You are not in trouble with me": natural from a parent to a child, used the same in all six places, and it promises what the English promises: nothing from this parent, nothing about other people. Keep.
- «اول گوشی‌ات را نمی‌گیرم», آرش's «اول؟» and فرهاد's «اول. گوش می‌کنم، و بعد با هم تصمیم می‌گیریم»: "first" still means "not the first thing", not "never", and `p3-m4-l3` («"اول" یعنی …») reads the same. Keep.
- «خاله‌زاده‌هایت»: nothing depends on the mother's side, and the English does not say it. Write «بچه‌های فامیل» (see `p3-m1-l3`, Minor).
- Step 4, «تصمیم با فرزندتان، با هم نگاه می‌کنید»: it keeps both halves of the step (the child decides; you look together) and stays distinct from step 5 «تصمیم با فرزندتان است». Keep.
- The three cards: all three are «کارت», as all three are "card" in the English. Each lesson has one kind only, and the one later mention (`p3-m4-l3`, question 3) is about endings, so it can only be بردیا's card. Nothing is confused. Keep.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| p3-m1-l1 | pass | Minor: «رو به راه» without its half-space |
| p3-m1-l2 | fail | «یک شب مدرسه» is not Persian for "a school night" |
| p3-m1-l3 | pass | Minor: «خاله‌زاده‌هایت» adds the mother's side |
| p3-m2-l1 | pass | Minor: «با او خندیده‌اند» can read as laughing with پریا |
| p3-m2-l2 | fail | «گوشی‌اش در دستش است، و می‌لرزد» reads as the phone vibrating |
| p3-m2-l3 | fail | The caption «پژوهشی که بالاتر از چین آمد» misreads |
| p3-m2-l4 | fail | «پشت آن روز را بنویسید» reads as "behind that day" |
| p3-m3-l1 | pass | Minor: "late shifts" became night shifts |
| p3-m3-l2 | fail | "more consistent for problematic use than for screen time" compares the links with screen time |
| p3-m3-l3 | pass | Minor: «هیچ شب از چهار شب» is stiff |
| p3-m4-l1 | fail | «در این سن» narrows the Geurts null to ages 16 and over; the English means "in that study" |
| p3-m4-l2 | fail | «نه تا علامت … نه بار» can read as "no" |
| p3-m4-l3 | pass | |

## course.yml

No problem.

## p3-m1-l1

- Minor: (lines 22, 39) «رو به راه». **Write:** «در مدرسه همه چیز روبه‌راه است؟»

## p3-m1-l2

- (line 22) «ساعت ۲۳:۵۰ یک شب مدرسه است.» English: "It is 23.50 on a school night." «شب مدرسه» is a calque; a Persian reader does not say it, and the Persian p1 writes «شبی که فردایش مدرسه بود». **Write:** «ساعت ۲۳:۵۰ است، شبی که فردایش مدرسه است.»

## p3-m1-l3

- Minor: (line 26) «فیلم با خاله‌زاده‌هایت بهترین قسمتش بود.» English: "The film with your cousins was the best part." "Cousins" says no side of the family, and nothing later depends on it. **Write:** «فیلم با بچه‌های فامیل بهترین قسمتش بود.»

## p3-m2-l1

- Minor: (line 22) «و بقیه هم با او خندیده‌اند.» English: "and others have laughed along." «او» can be پریا. **Write:** «و بقیه هم به آن خندیده‌اند.»
- Minor: (line 44, alt) «اجازه ندادن به استفاده از یک پلتفرم، ۱۵.» English: "Not being allowed to use a platform, 15." The verb has the wrong person, and the bar label already says it well. **Write:** «محروم شدن از یک پلتفرم، ۱۵.»
- Minor: (line 127) «یا حالش خیلی بد به نظر می‌رسد». English: "or seems very low". «حالش خیلی بد» also reads as physically ill; the Persian p1 has «خیلی غمگین». **Write:** «یا خیلی غمگین به نظر می‌رسد»

## p3-m2-l2

- (line 32) «گوشی‌اش در دستش است، و می‌لرزد.» English: "He holds his phone, and he is shaking." The second verb keeps the subject of the first, so a reader sees the phone vibrating, not the frightened boy. **Write:** «گوشی‌اش را در دست دارد، و خودش می‌لرزد.»

## p3-m2-l3

- (line 40, caption) «ستون دیگر، پژوهشی که بالاتر از چین آمد.» English: "Right, the study from China above." It reads as "the study that came higher than China". **Write:** «ستون «آنچه پیمایش‌ها می‌شمارند»، دو پیمایش آمریکایی بالا. ستون دیگر، همان پژوهش انجام‌شده در چین که بالاتر آمد.»
- Minor: (line 120) «یا حالش خیلی بد به نظر می‌رسد». English: "or seems very low". **Write:** «یا خیلی غمگین به نظر می‌رسد»

## p3-m2-l4

- (line 71) «بعد از هر کارت، پشت آن روز را بنویسید و یک کلمه: رد، کوتاه یا طولانی‌تر.» English: "After each card, write on its back the day and one word: pass, short or longer." «پشت آن روز» reads as "behind that day". **Write:** «بعد از هر کارت، پشتش بنویسید: روز، و یک کلمه: رد، کوتاه یا طولانی‌تر.»
- Minor: (line 57) «۶۸٪ جوانان گفتند». **Write:** «۶۸٪ از جوانان گفتند»

## p3-m3-l1

- Minor: (line 22) «مسعود چهار شیفت شب کار کرده است». English: "David has worked four late shifts". A late shift is not a night shift. **Write:** «مسعود چهار شیفت تا دیروقت کار کرده است»

## p3-m3-l2

- (line 30) «این ارتباط‌ها برای استفادهٔ مشکل‌ساز یکدست‌تر از وقت صفحه‌نمایش بودند.» English: "The links were more consistent for problematic use than for screen time." As written, the links are compared with screen time itself, not with the links for screen time. **Write:** «این ارتباط‌ها برای استفادهٔ مشکل‌ساز یکدست‌تر بودند تا برای وقت صفحه‌نمایش.»
- Minor: (line 4) «بی آنکه» twice; the course writes «بی‌آنکه» elsewhere. **Write:** «یا بی‌آنکه نامی برایش باشد … بی‌آنکه علت را نشان دهد»

## p3-m3-l3

- Minor: (line 24) «مادربزرگ نوشته بود هیچ شب از چهار شب.» **Write:** «مادربزرگ نوشته بود از چهار شب، هیچ شبی.» Also (line 40) «در برابر هیچ شب در هفتهٔ پیش» → **Write:** «در برابر هیچ شبی در هفتهٔ پیش».

## p3-m4-l1

- (line 77) «در این سن، اینکه والدین نوجوان را در گذاشتن قانون‌ها شریک می‌کردند یا نه، هیچ تفاوت قابل‌اندازه‌گیری‌ای در اثر قانون‌ها نداشت.» English: "There, whether parents involved the teenager …". "There" is the study (`_sources-r2.md`: "In the same study"), not ages 16 and over; «در این سن» narrows the finding. **Write:** «در همین پژوهش، اینکه والدین نوجوان را در گذاشتن قانون‌ها شریک می‌کردند یا نه، هیچ تفاوت قابل‌اندازه‌گیری‌ای در اثر قانون‌ها نداشت.»
- (line 67) «اگر این شب‌ها به خواب یا درست لطمه بزند». English: "If the evenings cost you sleep or school". «درست» reads first as "right, correct". **Write:** «اگر این شب‌ها به خوابت یا درس و مدرسه‌ات لطمه بزند، دو هفته به پلهٔ ۳ برمی‌گردیم.»
- (line 30, caption, and line 51, table) «شب‌های مدرسهٔ لیلا» and «شب‌های مدرسه». English: "school evenings". Same calque as `p3-m1-l2`; «شب‌های مدرسهٔ لیلا» reads as "the nights of Laila's school". **Write:** «شب‌هایی که لیلا فردایش مدرسه دارد روی پلهٔ ۱ است. برای یک هفته به پلهٔ ۴ می‌رود.» and in the table «شب‌هایی که فردایش مدرسه است، تا وقتی گوشی به جای شبش برود».

## p3-m4-l2

- (line 50) «نه تا علامت روی کاغذم دارم. نه بار خواستم چیزی بگویم.» English: "I have nine marks on my paper. Nine times I wanted to say something." In writing, «نه» reads first as "no". **Write:** «۹ علامت روی کاغذم دارم. ۹ بار خواستم چیزی بگویم. سه تایش مال دوشنبه است.»
- (lines 12, 22) «شب‌های مدرسه‌اش» and «شب‌های مدرسه». English: "her school evenings". **Write:** «این هفته دخترتان شب‌هایی را که فردایش مدرسه دارد خودش اداره می‌کند.» and «این هفته شب‌هایی که فردایش مدرسه است مال خود لیلاست، تا وقتی گوشی ساعت ۲۲:۳۰ به جای شبش برود، مثل گوشی همهٔ اهل خانه.»

## p3-m4-l3

No problem.
