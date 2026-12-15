# h2: language check fa, round 1

I compared `course.yml` and all 12 lessons with the English source. I used `docs/standard.md`,
`docs/help-wording.md`, the translation section of `docs/format.md`, the Persian h1 and its two
language reviews, and the site's `messages/fa.json`. `node scripts/check.mjs --course h2
--translations` reports 0 errors and 0 warnings, and no line about `fa`. Its only note,
`card.abstract-cited` in the English `h2-m4-l1`, is not about the translation.

What is right everywhere:

- **Help first.** `h2-m1-l1` opens with `## Get help` (line 10), before `## Your guess` (20). The
  block is complete and in the English order. It covers fear of the reaction ("do not start a talk"),
  threats, broken things and violence from anyone, and a «همسر یا شریک زندگی یا خویشاوندی» who checks
  the phone, follows the reader or keeps them from friends or money. It says "today", «تقصیر شما
  نیست», and the helpline or doctor. Then the call from a place where the person cannot hear, and
  «بی‌درنگ» in immediate danger. Then the two fixed sentences and «مستقیم از او بپرسید منظورش چیست».
- **Fixed sentences.** I compared them with a script: they match `docs/help-wording.md` byte for byte.
  The danger sentence and the row `h` sentence stand in all 12 lessons. The row `s` sentence
  stands in `h2-m2-l1` and `h2-m4-l3` only, as in English. `## Get help` stands in the same place
  as in English in every lesson. There is no placeholder and no digit under `## Get help`.
- **Fear lines.** «اگر از واکنش آن فرد می‌ترسید» (m1-l1, m1-l2, m2-l1, m2-l2, m4-l2), «اگر از آن فرد
  می‌ترسید» (m3-l1, m3-l3), «هر کسی را که از او می‌ترسید کنار بگذارید» (m1-l3, m2-l3) and «اگر
  نمی‌توانید بدون ترس به آن فرد «نه» بگویید» (m3-l2) are the same words each time, and the same as in
  the Persian h1. The fear is always plain «می‌ترسید / ترسیده‌اید / مرا می‌ترساند». It is never made
  stronger, and each line keeps its instruction («نکنید»، «مقدم است»).
- **Control and devices.** These are complete in every place: no reading of a phone, no "last
  online", no file about the other adult, the paper shown when asked, «"نه"ی یک بزرگسال», and a limit
  that is never a threat or a punishment. "Partner" in a rule or a fact (course.yml:4, m1-l1:12, m3-l1:55
  for UN Women) reads «همسر یا شریک زندگی». In scenes it reads «شریک زندگی». The bare «همسر» appears
  only where the English says husband or wife (Sofia's husband, m4-l1 Q2 "your wife"). CRAFT's couple
  is «زن … شوهرش».
- **Facts.** Every number, year, percentage, body, footnote mark and figure value matches the
  English. "We found no…" stays «پیدا نکردیم». "Trained helpers" stays «کمک‌کنندگان آموزش‌دیده», and the
  range «از دانشجو تا روان‌شناس باتجربه» is kept. "Health and care professionals" (Frost) is
  «متخصصان». "Did no better" and "not shown to work" are not made stronger.
- **People.** The cast is as listed. No name is shared with the Persian h1, no Latin name is left,
  and every age and relationship holds (Nina 26, Laila 54, Luca 34, Elena 33, the father 79, the son 30).
- **The week.** Every weekday follows Mon → شنبه … Sun → جمعه. That covers the scenes, both tables
  (m1-l3, m3-l3), the notes under the m3-l3 table and the check questions. The counts hold. The day off
  is still a day off: «روز تعطیل هفته», the family visit on جمعه, and the dinner at the sister's on پنجشنبه.
- **Language.** I found no ي, ك or ۀ, and the ezafe is ه + ٔ as on the site. Digits and punctuation are
  Persian, and the half-spaces are correct (no «می »). I found no exclamation mark and no stray English.
  «برگه» is used for a page and «برگ کاغذ» for a sheet.

## Rulings on the translator's unsure points

- **«اپ».** Keep it. The site writes «اپ» (`home.tools.items.recommender`,
  `print.tools.recommender.balanceLead`), it is common in written Persian, and it keeps «برنامه»
  for David's plan.
- **Feeling test (m1-l2).** Your version tests the Persian examples better than a word-for-word
  translation would. «نگرانم» replaces "I feel worried", which Persian does not say. It sorts the guess,
  Elena's message, the figure, check question 1a and m4-l3 question 1a correctly. It misses
  question 1b, «حس می‌کنم انگار…», because «انگار» is neither «که» nor «تو». The English has the same
  gap ("like" is neither "that" nor "you"), so I report it to the writer too. In Persian, name
  «انگار» (see m1-l2).
- **«هیچی خاص» (m2-l2).** Saying it back works, but it is two words, and the line that follows
  changed "the one word" into «جواب کوتاه». The plan ("a one-word answer") and question 2 still speak
  of one word, so the scene no longer shows that case. Use «معمولی.» (see m2-l2).
- **«هیچ» (m3-l3).** It is complete. The line above the table defines it («"هیچ" یعنی: آن شب چیزی
  برنامه‌ریزی نشده بود»), and it reads naturally in a cell.
- **«عموزاده» (m4-l3).** The question does not need the side of the family, and «عموزاده» states
  more than "cousin". It is also bookish. Use «یکی از بستگانتان».
- **«محک» and «آزمایش».** Both are clear. «محک» is used for the tests of a question and of a limit
  (m2-l2, m3-l1, m3-l3, m4-l3), and «آزمایش / کارآزمایی / آزموده» for research. «نیازمود» does not
  appear, and the English has no "did not test". One place mixes the two: see m3-l3.

## Links to the third course (no Persian h3 yet)

| Lesson | Target | Persian link text | English |
| --- | --- | --- | --- |
| h2-m3-l1:136 | h3-m3-l1 | وقتی مرزی با تهدید روبه‌رو می‌شود، چه کنید | Act when a limit is met with a threat |
| h2-m3-l3:117 | h3-m3-l1 | وقتی مرزی با تهدید روبه‌رو می‌شود، چه کنید | Act when a limit is met with a threat |
| h2-m4-l2:102 | h3-m4-l1 | درسی دربارهٔ جواب دادن به یک عقب‌گرد | a lesson on answering a setback (description, not a title) |
| h2-m4-l3:52 | h3 (course) | موقعیت‌های دشوار و مسیر طولانی | Hard cases and the long run |

The links to h1 use the Persian h1 titles exactly.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| h2-m1-l1 | pass | Minor only |
| h2-m1-l2 | pass | The feeling test misses «انگار» (same gap in English) |
| h2-m1-l3 | pass | None |
| h2-m2-l1 | pass | None |
| h2-m2-l2 | fail | «ما از این سه محک ساختیم» reads "from these three tests we made"; «هیچی خاص» breaks the one-word example |
| h2-m2-l3 | pass | Minor only |
| h2-m3-l1 | pass | None |
| h2-m3-l2 | pass | Minor only |
| h2-m3-l3 | pass | «آزموده نشده / می‌آزماید» for the test of a limit, where the course uses «محک» |
| h2-m4-l1 | pass | Minor only |
| h2-m4-l2 | pass | None |
| h2-m4-l3 | pass | «عموزاده» narrows "cousin" |

## course.yml

- Minor: (line 49) «در هفت روز، یک گفت‌وگوی برنامه‌ریزی‌شدهٔ ده‌دقیقه‌ای داشته باشید.» English: "Within seven days, hold one planned talk". «در هفت روز» can read "on seven days", as in the m2 challenge. **Write:** «ظرف هفت روز، یک گفت‌وگوی برنامه‌ریزی‌شدهٔ ده‌دقیقه‌ای داشته باشید.»

## h2-m1-l1

- Minor: (line 32) «و در هر دست یک کیسهٔ خرید دارد». English: "with a bag in each hand". "Shopping" is added. **Write:** «و در هر دست یک کیسه دارد.»
- Minor: (line 74) «باز داری همین کار را می‌کنی. یک برنامهٔ دیگر.» English: "You are doing it again. A plan." "Another" is added. **Write:** «باز داری همین کار را می‌کنی. یک برنامه.»

## h2-m1-l2

- (line 32) «اگر بعد از «حس می‌کنم» کلمهٔ «که» یا «تو» بیاید، داوری‌ای در راه است.» English: "If 'that' or 'you' comes next, a verdict follows." Check question 1b (line 101), «حس می‌کنم انگار گوشی‌ات را به ما ترجیح می‌دهی», is a verdict, but this test does not catch it. Only the explanation names «انگار». The English has the same gap with "like", so I also report it to the writer. **Write:** «اگر بعد از «حس می‌کنم» کلمهٔ «که»، «انگار» یا «تو» بیاید، داوری‌ای در راه است.»

## h2-m2-l2

- (line 34) «ما از این سه محک ساختیم، و این محک‌ها از خود ماست.» English: "We made three tests from that, and the tests are ours." A reader takes «از این سه محک» together, as "from these three tests we made", and the sentence loses its object. **Write:** «ما از این گفته سه محک ساختیم، و این محک‌ها از خود ماست.»
- (lines 39, 40, 46) «**کاوه:** هیچی خاص.» / «**شیرین:** هیچی خاص.» … «جواب کوتاه کاوه را بازگو می‌کند و صبر می‌کند.» English: "Stuff." / "Stuff." … "She says the one word back and waits." «هیچی خاص» is two words and an unusual clipping of «هیچی خاصی نیست». The lesson's text then drops "one word", which the plan («جواب یک‌کلمه‌ای»), question 2 and the first test («یک کلمه») rely on. **Write:** «**کاوه:** معمولی.» / «**شیرین:** معمولی.» and «همان یک کلمه را بازگو می‌کند و صبر می‌کند.»

## h2-m2-l3

- Minor: (line 36) «همین بیشتر از خود تعطیلی عصبانی‌ام می‌کند.» English: "That makes me angrier than the weekend." He is angry about working the weekend, not about the weekend itself. **Write:** «همین بیشتر از کار کردن در روزهای تعطیل عصبانی‌ام می‌کند.»

## h2-m3-l2

- Minor: (line 4) «بگذارید هر کدام لحظه‌ای را نام ببرید». English: "Let each of you name a moment". «هر کدام» with «ببرید» does not agree. **Write:** «بگذارید هر کدام از شما لحظه‌ای را نام ببرد»
- Minor: (line 46) «از گوشی‌اش دفاع می‌کند، صدای خودش را می‌شنود، و دفاعش را پس می‌گیرد.» English: "She defends it, hears herself, and takes the defence back." «صدای خودش را می‌شنود» reads as hearing the sound of her voice. **Write:** «از گوشی‌اش دفاع می‌کند، متوجه حرف خودش می‌شود، و دفاعش را پس می‌گیرد.»

## h2-m3-l3

- Terms: (lines 4 and 24) «جمله‌ای که روی کاغذ از پنج محک گذشته، هنوز آزموده نشده است.» English: "A sentence that passed five tests on paper has not been tested yet." The second "tested" is the test of a limit in real life. The course uses «محک» for that and keeps «آزموده» for research (the link on line 58, «چه چیزی آزموده شده است», follows in the same lesson). **Write:** «جمله‌ای که روی کاغذ از پنج محک گذشته، هنوز در عمل محک نخورده است.»
- Terms: (line 18) «این هفته جملهٔ خود شما را می‌آزماید: آیا می‌توانید به آن پایبند بمانید؟» English: "The week tests your own sentence: can you keep it?" **Write:** «این هفته جملهٔ خود شما را محک می‌زند: آیا می‌توانید به آن پایبند بمانید؟»

## h2-m4-l1

- Minor: (line 74) «یک گفت‌وگو را با چیزی بسنجید که خودتان می‌توانید وارسی کنید.» English: "Judge a talk by what you can check yourself." Elsewhere the course uses «وارسی» for checking another adult's phone, which is control. Here the reader looks at their own talk. **Write:** «یک گفت‌وگو را با چیزی بسنجید که خودتان می‌توانید ببینید.»

## h2-m4-l3

- (line 95) «یکی از عموزاده‌هایتان می‌گوید». English: "A cousin says". «عموزاده» picks the father's side, which the English does not say and the question does not need. It is also bookish. **Write:** «یکی از بستگانتان می‌گوید»
- Minor: (line 100) «گفت‌وگوهای آرام‌تر چیزی است که خودتان می‌توانید وارسی کنید.» English: "Calmer talks are something you can check yourself." «وارسی» is the course's word for control, as in m4-l1. **Write:** «گفت‌وگوهای آرام‌تر چیزی است که خودتان می‌توانید ببینید.»
