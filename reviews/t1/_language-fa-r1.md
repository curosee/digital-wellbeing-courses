# t1: language check fa, round 1

`node scripts/check.mjs --course t1 --translations`: 0 errors, 0 warnings, 5 notes; no line about `fa` (the 5 notes are abstract-only source cards of the English lessons).

Fixed sentences, compared with `grep -F` against `docs/help-wording.md`: the danger sentence and the teacher's sentence about a pupil stand byte for byte in all 15 lessons. The sentence for an adult about another adult stands in `t1-m2-l1` only, and the adult's own sentence in `t1-m4-l2`, `t1-m4-l3` and `t1-m4-l4` only, as in the English. No placeholder is left. `t1-m4-l1` opens with `## Get help`, which is complete and in order. No Arabic-only letters (ي ك), no Latin digits in running text, no Latin names, no exclamation marks, no dashes used as punctuation. The ezafe is written «هٔ» throughout, as in `help-wording.md`. Rows «الف / ب / ج / د» are consistent in the table, the module routes, the check questions and later lessons, and each right answer still follows. «ادامه، تغییر یا کنار گذاشتن» is consistent. The notice-sheet columns in `t1-m4-l3` match the Persian p1 and `messages/fa.json` exactly. The cast is consistent: one Persian name per person, and genders, roles, schools and pupils' ages match the English (Ines/شیرین with 9-year-olds; Maya/پریسا in another school; Lina/سیما is the lead and is not the head; Dani/بابک and Sam/مهرداد are fathers; Nour/نسرین is a mother). The safeguarding lead is «فردی که در مدرسه‌تان مسئول حمایت از کودکان است», with the short form «مسئول حمایت از کودکان», in every lesson (see the `t1-m4-l1` minor points for three shorter forms).

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| t1-m1-l1 | fail | «نیازمود» in the sentence about what the review did not test |
| t1-m1-l2 | fail | "seemed to dip" became a fact, and the Takeaway says the studies "have improved" |
| t1-m1-l3 | fail | Image sentence adds «حتی عکس از صفحه» |
| t1-m2-l1 | pass | Minor only |
| t1-m2-l2 | pass | Minor only |
| t1-m2-l3 | fail | «نیازموده» three times in "nobody has tested" sentences |
| t1-m2-l4 | pass | Minor only |
| t1-m3-l1 | fail | Image sentence adds «حتی عکس از صفحه»; "do not ask to see it" became "you do not want to see it" |
| t1-m3-l2 | fail | «نیازموده» in "Nobody has tested Adam's question" |
| t1-m3-l3 | fail | «نیازموده» twice; «صفحه» used for a paper page |
| t1-m3-l4 | fail | "Do not ask to see the chat" became "do not want to see the chat" |
| t1-m4-l1 | fail | Image guidance adds «حتی عکس از صفحه به عنوان مدرک» and turns "share" into "show or send" |
| t1-m4-l2 | fail | The negative verb covers all four trial groups; "moderately linked" became "on average linked" |
| t1-m4-l3 | pass | Minor only |
| t1-m4-l4 | pass | Minor only |

## Rulings on the translator's unsure points

- **Screenshot additions (`t1-m1-l3`, `t1-m3-l1`, `t1-m4-l1`).** Remove them. «حتی عکس از صفحه» adds a word the English does not have. In `t1-m4-l1`, «به عنوان مدرک» also narrows the ban: a reader can conclude that only copies made as proof are meant. «از آن نسخه‌ای برندارید» already covers every copy, including a screenshot. The exact sentences are below.
- **Norway, "lower secondary schools" (`t1-m1-l2`).** It misleads. In Iran «دورهٔ اول متوسطه» is grades 7 to 9, and in Afghanistan «متوسطه» is also grades 7 to 9, so a reader takes Iranian or Afghan ages and school types. The standard says "ages, never grade names". The source card (`abrahamsson-2024`) gives no ages ("the abstract gives no number of pupils or schools and no ages"; "middle schools"), so no ages can be given. Use a wording that names no country's stage (below).
- **"He is older" (`t1-m4-l1`).** Leave it unmarked. The safeguarding point is an older person who writes to a 12-year-old at night and asks for pictures. The lesson's steps are the same whoever that person is, and marking the person as a man would suggest the risk comes only from men. «از من بزرگ‌تر است … کیست؟» is right.
- **Adam says «تو» to a pupil of 16 (`t1-m3-l2`).** Keep it. It is consistent in the scene, in the opener quoted from last term, in Try it item 4 and in check 2. The pupil answers with «فکر می‌کنید». A teacher speaking privately to a pupil says «تو» in both Iran and Afghanistan, and «شما» there would sound cold or ironic.

## course.yml

Pass. Title, subtitle, description and goals match the English, and the numbers (5 to 18, an hour and a half, four to five weeks, modules 3 and 4) are intact.

## t1-m1-l1

- (line 53) «مرور، برنامه‌هایی را که والدین را هم درگیر می‌کردند شمرد، اما نیازمود که آیا بهتر جواب دادند یا نه.» English: "It did not test whether they worked better." «نیازمود» is a rare form, and a quick reader can take it as «آزمود» ("tested"), which reverses the fact. **Write:** «مرور، برنامه‌هایی را که والدین را هم درگیر می‌کردند شمرد، اما آزمایش نکرد که آیا بهتر جواب دادند یا نه.[^lai-2025]»
- Minor: (line 53) «معلم از دو راه به این بزرگسالان می‌رسد که هیچ برنامه‌ای ندارد.» The relative clause can attach to «بزرگسالان». **Write:** «معلم از دو راه به این بزرگسالان می‌رسد، دو راهی که هیچ برنامه‌ای ندارد.»

## t1-m1-l2

- (line 34) «بهزیستی‌ای که دانش‌آموزان گزارش کردند در سال اول کمی پایین آمد و در سال‌های بعد بالا رفت». English: "pupils' reported wellbeing seemed to dip in the first year and to rise in later years". Dropping "seemed" makes the claim stronger. **Write:** «در پژوهش آمریکا، بهزیستی‌ای که دانش‌آموزان گزارش کردند ظاهراً در سال اول کمی پایین آمد و در سال‌های بعد بالا رفت، و نویسندگان این را فقط یک نشانه می‌دانند.»
- (line 34) «مدرسه‌های دورهٔ اول متوسطه را پیش و پس از یک ممنوعیت مقایسه کرد.» English: "compared lower secondary schools before and after a ban". This is the name of a stage in Iran (and close to Afghanistan's «متوسطه»), so it suggests that country's grades and ages. The source card gives no ages. **Write:** «یک مقالهٔ کاری از نروژ، که ما چکیدهٔ آن را خواندیم، مدرسه‌های دورهٔ میانیِ تحصیل در نروژ را پیش و پس از یک ممنوعیت مقایسه کرد.»
- (line 107, Takeaway) «… با هم موافق نیستند و بعضی بهبود یافته‌اند.» English: "studies of wellbeing and school results disagree, some finding gains." «بهبود یافته‌اند» reads as "some [studies] have improved". **Write:** «در مدرسه‌هایی که قانون گوشی دارند استفاده از گوشی در وقت مدرسه کمتر است، استفادهٔ کمتر در خانه نشان داده نشده، و پژوهش‌های بهزیستی و نتیجه‌های درسی با هم موافق نیستند و بعضی از آن‌ها بهبودهایی یافته‌اند.»
- Minor: (line 62) «کامران می‌پرسد پس خودش چه می‌کند.» «خودش» can mean Kamran himself. **Write:** «کامران از پریسا می‌پرسد پس خودش چه می‌کند.»
- Minor: (line 26) "30 secondary schools" lost "secondary". The ages 12 to 15 are given, so nothing misleads. The added gloss «یعنی هنوز در مجله چاپ نشده» explains a technical word and may stay.

## t1-m1-l3

- (line 109) «به آن نگاه نکنید، از آن هیچ نسخه‌ای، حتی عکس از صفحه، نگیرید، آن را برای کسی نفرستید، نگهش ندارید و به هیچ‌کس نشانش ندهید.» English: "do not look at it, copy it, forward it, keep it or show it to anyone." The added «حتی عکس از صفحه» is not in the English. **Write:** «اگر دانش‌آموزی تصویری جنسی از یک دانش‌آموز به شما نشان داد، یا از چنین تصویری به شما گفت، به آن نگاه نکنید، از آن نسخه‌ای برندارید، آن را برای کسی نفرستید، نگهش ندارید و به هیچ‌کس نشانش ندهید.»
- (line 47) «نخواهید گفت‌وگویی را ببینید، و به گوشی دانش‌آموز نگاه نکنید.» English: "Do not ask to see a chat". «نخواهید … ببینید» reads as "do not want to see". It describes a wish where the English forbids a request. **Write:** «از کسی نخواهید گفت‌وگویی را نشانتان دهد، و به گوشی دانش‌آموز نگاه نکنید.»
- Minor: (line 35) «و فقط دو تا جواب لازم داشت» can read as "needed only two answers". **Write:** «و فقط دو تا از آن‌ها جواب لازم داشتند.»
- Minor: (line 53) «کسانی که چنین درخواستی نداشتند» can read as "who made no such request". **Write:** «کسانی که از آن‌ها چنین چیزی خواسته نشده بود».

## t1-m2-l1

- Minor: (line 57) «از کمک‌کننده هم می‌خواهد توصیه‌ای را که کسی نخواسته نگه دارد» can read as "keep the advice". **Write:** «این شبکه از کمک‌کننده هم می‌خواهد از دادن توصیه‌ای که کسی نخواسته خودداری کند.»
- Minor: (line 59) «و هیچ گفت‌وگویی میان معلم و پدر یا مادر را نه» is clumsy. **Write:** «این مرور فقط حوزهٔ سلامت و خدمات اجتماعی را در بر می‌گرفت، و هیچ‌کدام از پژوهش‌هایش دربارهٔ گفت‌وگوی معلم با پدر یا مادر نبود.»

## t1-m2-l2

- Minor: (line 22) «گوشی را تحویل داد» has no clear subject after «گوشی دخترش». **Write:** «دخترش گوشی را تحویل داد».
- Minor: «دمِ در» (6 times) and «دم در» (twice): use one spelling.
- Minor: (line 120) «و شما تنهایی با آن روبه‌رو نمی‌شوید» reads as a promise. English: "you do not handle them alone". **Write:** «و شما به‌تنهایی به آن رسیدگی نمی‌کنید.»

## t1-m2-l3

- (line 18) «این دیدگاه ماست: کسی آن را نیازموده است.» English: "nobody has tested it". The rare form is easily misread as «آزموده» ("someone has tested it"). **Write:** «این دیدگاه ماست: هیچ‌کس آن را آزمایش نکرده است.»
- (line 30) «هیچ‌کدام از این دو کارآزمایی برگه‌ای از طرف معلم را نیازمود.» and «هرچند کسی برگهٔ معلم را نیازموده است.» English: "Neither trial tested a sheet from a teacher." / "though nobody has tested a teacher's sheet." **Write:** «هیچ‌کدام از این دو کارآزمایی برگه‌ای از طرف معلم را آزمایش نکرد.» and «پیشنهاد ما این است که هر دو را اضافه کنید، هرچند هیچ‌کس برگهٔ معلم را آزمایش نکرده است.»
- (line 99) «کارآزمایی برنامه‌ای را که کسی به آن برگردد نیازمود.» English: "The trial did not test a plan that somebody comes back to." **Write:** «کارآزمایی برنامه‌ای را که کسی دوباره به آن سر بزند آزمایش نکرد.»

## t1-m2-l4

- Minor: (line 22) «و اگر نه خط» can be read as "nine lines". **Write:** «اگر کسی در خانه با شما از جدول استفاده کرد دایره بکشید، و اگر نه، خط.»

## t1-m3-l1

- (line 108) «به چنین تصویری نگاه نکنید، از آن هیچ نسخه‌ای، حتی عکس از صفحه، نگیرید، …» English: "Do not look at such an image, copy it, forward it, keep it or show it to anyone." The screenshot is added. **Write:** «به چنین تصویری نگاه نکنید، از آن نسخه‌ای برندارید، آن را برای کسی نفرستید، نگهش ندارید و به هیچ‌کس نشانش ندهید.»
- (line 108) «نخواهید آن را ببینید.» English: "do not ask to see it." **Write:** «از او نخواهید آن را نشانتان دهد.»
- (line 57) «شما عضو آن گروه نیستید، و نمی‌خواهید آن را ببینید.» English: "You are not in the chat, and you do not ask to see it." It reads as "you do not want to see it". **Write:** «شما عضو آن گروه نیستید، و از کسی نمی‌خواهید آن را نشانتان دهد.»

## t1-m3-l2

- (line 42) «کسی پرسش حمید را نیازموده است، پس این دیدگاه ماست.» English: "Nobody has tested Adam's question, so it is our view." **Write:** «هیچ‌کس پرسش حمید را آزمایش نکرده است، پس این دیدگاه ماست.»
- Minor: (line 42) «هشدار می‌دهند که این ابزارها را … به کار نبرید» suddenly speaks to the reader. **Write:** «هر دو گروه از نویسندگان هشدار می‌دهند که نباید این ابزارها را برای داوری دربارهٔ کار دانش‌آموزان به کار برد.»

## t1-m3-l3

- (line 18) «کسی یک هفتهٔ مدرسه‌ای را به این شکل نیازموده است.» English: "Nobody has tested a school week in this way." **Write:** «هیچ‌کس یک هفتهٔ مدرسه‌ای را به این شکل آزمایش نکرده است.»
- (line 34) «کسی نیازموده است که آیا این کار باعث می‌شود چیز بیشتری از آن هفته بماند.» English: "Nobody has tested whether that makes more of the week last." **Write:** «هیچ‌کس آزمایش نکرده است که آیا این کار باعث می‌شود چیز بیشتری از آن هفته بماند.»
- (lines 69, 77) «یک صفحه پر کنید» and «صفحه را به مدیر نشان دهید». English: "Fill one page", "Show the page to the head". In a course about «صفحه‌نمایش», «صفحه» can mean the screen. **Write:** «برای هفته‌ای که بتوانید این نیم‌سال اجرا کنید یک برگه کاغذ پر کنید.» and «پیش از آنکه به کلاس بگویید، این برگه را به مدیر نشان دهید.»
- Minor: (line 38) «با مدیر مدرسه هماهنگ کنید» is weaker than "Agree it with the head" (the figure has the head agree). **Write:** «موافقت مدیر مدرسه را بگیرید.»

## t1-m3-l4

- (line 43) «نخواهید گروه گفت‌وگو را ببینید.» English: "Do not ask to see the chat." It reads as "do not want to see". **Write:** «از کسی نخواهید گروه گفت‌وگو را نشانتان دهد.»

## t1-m4-l1

- (line 68) «… هرگز تصویر جنسی یک دانش‌آموز را نبینند، از آن هیچ نسخه‌ای برندارند، حتی عکس از صفحه به عنوان مدرک، آن را به اشتراک نگذارند یا ذخیره نکنند، و هرگز از کودک نخواهند آن را نشان دهد یا بفرستد.» English: "never to view, copy, share or save a sexual image of a pupil, and never to ask a child to share it." It adds the screenshot, and «به عنوان مدرک» narrows the ban: a reader can conclude that only copies made as proof are forbidden. "share" also became "show or send". **Write:** «راهنمای انگلستان برای مدرسه‌ها به کارکنان می‌گوید هرگز تصویر جنسی یک دانش‌آموز را نبینند، از آن نسخه‌ای برندارند، آن را به اشتراک نگذارند یا ذخیره نکنند، و هرگز از کودک نخواهند آن را به اشتراک بگذارد.»
- The other safety steps are complete and stay instructions: Get help comes first with all its sentences («قول رازداری ندهید»، «کسی را دنبال مسئول حمایت از کودکان یا مدیر مدرسه بفرستید»، «بی‌درنگ»). So do «پریسا خودش با خانواده تماس نمی‌گیرد», «تقصیر تو نیست», «کارکنان هرگز به کودک قول رازداری نمی‌دهند», the out-of-hours steps and «با کسی که تصویر را فرستاده تماس نگیرید».
- Minor: three short forms of the lead's title. **Write:** figure label «به مسئول حمایت از کودکان خبر دهید»; check 3 «صبر می‌کنید، چون مسئول حمایت از کودکان دارد به آن رسیدگی می‌کند.»; line 74 «**مدرسه مسئول حمایت از کودکان یا دستورالعملی ندارد.**»

## t1-m4-l2

- (line 26) «۲۳۷ بزرگسال در هند دو هفته اعلان‌هایشان را یا مثل همیشه، یا ساعتی یک بار، یا روزی سه بار، یا اصلاً دریافت نکردند.» English: "received theirs as usual, once an hour, three times a day, or not at all." The negative verb covers all four groups, so the sentence says that nobody received notifications. **Write:** «۲۳۷ بزرگسال در هند دو هفته اعلان‌هایشان را مثل همیشه، ساعتی یک بار یا روزی سه بار دریافت کردند، یا اصلاً اعلانی دریافت نکردند.»
- (line 28) «کار با دستگاه بعد از وقت کاری به‌طور متوسط با … مرتبط بود.» English: "was moderately linked with". «به‌طور متوسط» means "on average". **Write:** «کار با دستگاه بعد از وقت کاری با سخت‌تر رها کردن ذهن از کار، و با کشمکش بیشتر میان کار و خانه، ارتباطی متوسط داشت.»
- (line 28) «کسی پنج گام زیر را با معلمان نیازموده است.» English: "Nobody has tested the five steps below with teachers." **Write:** «هیچ‌کس پنج گام زیر را با معلمان آزمایش نکرده است.»

## t1-m4-l3

- Minor: (line 50) «دایرهٔ کم یا هیچ». **Write:** «**ادامه:** دایره‌های کم یا هیچ دایره‌ای، و شب‌هایی که امتیازشان از روز ۱ پایین‌تر نیست.»
- Minor: (line 65) «چقدر حس کردید از مدرسه آزاد است؟» **Write:** «چقدر حس کردید از مدرسه آزاد بود؟»

## t1-m4-l4

- Minor: (line 50) «و پنج روز اولِ روی کاغذش همین حالا پنج تا داشت.» «همین حالا» means "right now". English: "already held five". **Write:** «حافظهٔ شیرین در چهار هفته شش گفت‌وگو شمرده بود، و همان پنج روز اولِ روی کاغذ به‌تنهایی پنج گفت‌وگو داشت.»
