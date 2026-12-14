# y2: language check ar, round 1

Checked against the English of `courses/y2/` and against the Arabic of y1 (`translations/ar/y1/`).
`node scripts/check.mjs --course y2 --translations`: no line about `ar` (the 15 errors are all `fa`).

Checked by script in all 12 lessons: the fixed sentences under `## Get help` (teen danger sentence,
teen sentence about yourself, teen sentence about a friend) match `docs/help-wording.md` byte for
byte. Each stands in the same lessons and in the same order as in the English: the friend sentence
is in y2-m1-l2 and y2-m2-l1 only, and `## Get help` comes first in y2-m4-l1 only. There is no
digit under any `## Get help`, and each block has the same number of paragraphs as the English. No
exclamation mark, dash, emoji or stray English anywhere. Cast as in the Arabic y1: لينا 15, مايا
16, رامي 16 (for Dani), نور 17 with her younger sister of 11, ليث 13, سارة 14, عمر 15. Nobody's
gender, age or family differs.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| y2-m1-l1 | fail | «تطبيق للدراسة» ("a study app") reads as "an app for studying" |
| y2-m1-l2 | pass | |
| y2-m1-l3 | pass | Minor: "Across all four groups" is awkward |
| y2-m2-l1 | pass | |
| y2-m2-l2 | pass | |
| y2-m2-l3 | pass | Ruling on «في درس سابق» (see below) |
| y2-m3-l1 | fail | YouTube's "Not interested" is «لا يهمّني» on its Arabic help page, not «غير مهتم» |
| y2-m3-l2 | pass | Minor: «من قبل» for "already" |
| y2-m3-l3 | fail | Same YouTube label |
| y2-m4-l1 | pass | |
| y2-m4-l2 | pass | Minor: one word order in an explanation |
| y2-m4-l3 | pass | |

## Course-wide

- Numbers of four digits or more: y2 writes «1,185», «2,000», «125,198», «1,604» and «1,520». The
  Arabic y1 writes «6595» and «2733», with no separator. The brief asks for digits as in the
  Arabic y1. **Write:** 1185، 2000، 125198، 1604، 1520 (or settle one style for every Arabic course
  and apply it to y1 too).
- `course.yml`, module y2-m3 title: «شريط المحتوى وروبوتات المحادثة». English: "Your feed and AI
  chatbots". "AI" is dropped here, though the summary keeps it. Minor. **Write:** «شريط المحتوى
  وروبوتات المحادثة بالذكاء الاصطناعي».

## y2-m1-l1

- (lines 18, 28, 97) «في تطبيق للدراسة كان قد قفل ذلك الإعداد» / «سلّم تطبيق للدراسة إشعارات كل
  شخص». English: "in a study app that locked that setting" / "a study app delivered each person's
  notifications". In a course about exam weeks and «أيام الدراسة», «تطبيق للدراسة» reads as "an app
  for studying" (a school app), not as the researchers' app. **Write:** (18) «في تطبيق الباحثين، وكان
  قد قفل ذلك الإعداد.» (28) «سلّم تطبيقٌ أعدّه الباحثون إشعارات كل شخص بطريقة من أربع» (97) «في
  تطبيق الباحثين، وكان قد قفل ذلك الإعداد.»
- Verified on Google's Arabic help page: «عدم الإزعاج» is the Android name of Do Not Disturb (the
  page says «"الأوضاع" وميزة "عدم الإزعاج"»). «الملخّص المجدول» had already been verified.

## y2-m1-l2

- No problem. «كثيرة الإلحاح» for "needy" is right: it is a label Maya can push back on ("I asked one
  question"), and it is standard Arabic.
- Minor: (line 12) «يكتب لك أحد أصدقائك وحدك». "Writes to you alone" would read more clearly as
  «يكتب لك أحد أصدقائك في رسالة خاصة».

## y2-m1-l3

- «تجاوز الحدّ» for "lift a limit" is right in every place (lines 12, 18, 22, 30, 46, 55, 73, 77,
  81, 83, 86). The reader overrides a limit that they set, and the limit screen offers «طريقة لتجاوز
  الحدّ لهذا اليوم», so the sense of "override" is clear from the first scene. The check questions
  keep it too ("a stricter setting that cannot be lifted": «إعداد أشدّ لا يمكن تجاوزه»).
- The batching trial (line 28) says what the English says: a two-group comparison without correction
  for many tests, and a four-group test that fell just short. Minor wording: «وعلى المجموعات الأربع
  كلها، لم تبلغ المستوى المطلوب بفارق صغير.» **Write:** «وحين قورنت المجموعات الأربع كلها معًا، لم
  تبلغ النتيجة الحدّ المطلوب، بفارق صغير.»

## y2-m2-l1

- No problem. The night test (step 4: a call while the phone is in its place, heard from the bed)
  is complete, and so is "her mother calls once to test it".
- Minor: (line 34) «تستند إلى ارتباطات مثل هذا». **Write:** «تستند إلى ارتباطات مثل هذا الارتباط».

## y2-m2-l2

- No problem. «البكالوريا … الثانوية العامة أو التوجيهي» is understood from the Maghreb to the Gulf.
  «يُسمّى هذا الامتحان» makes «الثانوية العامة» read as the exam and not as the school. Nothing that
  matters is lost: the English names two national final exams as examples, and so does the Arabic.
- Minor: (line 32) «ومع ذلك فنحن ننصح بوضعه بعيدًا». English: "We would still put it out of reach".
  **Write:** «ومع ذلك نفضّل أن تضعه بعيدًا عن متناول اليد، لسبب أبسط.»

## y2-m2-l3

- (line 63) Ruling on «في درس سابق» for "if you did not test it in the last lesson". The night test
  is in y2-m2-l1, step 4 ("ask one of those people to call you once while the phone is in its place"),
  which this lesson already links as «الدرس الأول في هذه الوحدة». The lesson just before (y2-m2-l2)
  tests a call during a study block, not at night. So the English "the last lesson" is wrong, and
  «في درس سابق» is true. It is better to name the lesson, as line 22 does, without adding a link.
  **Write:** «وإن لم تختبر ذلك في الدرس الأول من هذه الوحدة، فاطلب من الشخص الذي يجب أن يصل إليك في
  الليل أن يتصل مرة واحدة والهاتف في مكانه.» Flag for the English author: "in the first lesson of
  this module".
- The before-and-after change in one group (line 26: «ومقارنةً بنومهم من قبل») stays within one
  group and does not read as a gap between groups. "The other group got no instructions, and we did
  not read how much it changed" is kept.
- `## Get help` keeps the instruction: «لا تنتظر حتى تُنهي الليالي الخمس إذا…».

## y2-m3-l1

- (line 30) «وتقول صفحة المساعدة في يوتيوب إن «غير مهتم» و«عدم اقتراح القناة» قد يُستعملان…».
  YouTube's Arabic help page (answer 6342839, hl=ar) names the control «لا يهمّني» ("يساعد إرسال
  ملاحظتَي "لا يهمني" و"عدم اقتراح القناة""). «عدم اقتراح القناة» is right. **Write:** «وتقول صفحة
  المساعدة في يوتيوب إن «لا يهمّني» و«عدم اقتراح القناة» قد يُستعملان لضبط ما تقترحه.» («غير مهتم»
  for Instagram and TikTok could not be checked: TikTok's help site refused automated reading.)
- Minor: (line 75) «فابحث في مساعدة التطبيق نفسه عن «غير مهتم» أو «كتم».» On YouTube this search
  finds nothing. **Write:** «فابحث في مساعدة التطبيق نفسه عن «غير مهتم» أو «لا يهمّني» أو «كتم».»
- Minor: (line 22) «غريبات يستعددن لحفلة». English: "strangers getting ready for a party", with no
  gender. **Write:** «أشخاص غرباء يستعدّون لحفلة».
- Minor: (line 61) «فضع عليها علامة «غير مهتم» وأغلق التطبيق». English: "mark them and close the
  app". The lesson uses "mark" for the not-interested control, so the sense holds, but the English
  names no control. **Write:** «فضع عليها علامة وأغلق التطبيق.»

## y2-m3-l2

- Safety complete: rule 2 ("Anything about hurting myself. These go to my father or my coach."),
  the If-Then to tell an adult today, step 5 (keep the chat, show it today) and `## Get help` ("stop
  the chat and do not delete it") are all there. Attribution is kept: «وتقول إن…» for Common Sense
  Media, and the reply from Meta and OpenAI. "50% more often" is «أكثر … بنسبة 50٪».
- Minor: (line 78) «إن كنت قد كتبت من قبل شيئًا من هذه القائمة». «من قبل» for "already" can be read
  as «مِن قِبَل» ("by"). **Write:** «إن سبق أن كتبت شيئًا من هذه القائمة».
- Minor: (line 94) «لو كنت مكانك لسألت إنسانًا أيضًا». English: "I would ask a person too", which is
  about the speaker, not advice to the friend. **Write:** «أنا كنت سأسأل إنسانًا أيضًا.»

## y2-m3-l3

- (line 44) «تقول صفحة المساعدة في يوتيوب إن ملاحظات «غير مهتم» «قد تُستعمل»». This is the same
  YouTube label. **Write:** «تقول صفحة المساعدة في يوتيوب إن ملاحظات «لا يهمّني» «قد تُستعمل»، ولا
  تذكر أي مقدار.»
- Minor: (lines 28, 40) «ولا واحد» for "none" is spoken in tone. **Write:** «لا شيء».

## y2-m4-l1

- The help-first block is complete: four short sentences, in the English order, then the two fixed
  sentences. "Skip the exercise" is an instruction («فاترك التمرين»), and "you are not in trouble for
  telling" is kept.
- «1,520 ثنائيًا، في كل ثنائي أحد الوالدين ومراهق» is right. It avoids «زوج», and the clause tells
  the reader pairs of what. (Separator: see Course-wide.)
- Geurts, Bradshaw, Moreno and Stoilova say what the English says, no stronger ("may run both
  ways", "not the main one", "slightly", "needs more research").

## y2-m4-l2

- No safety or fact problem. "You do not wait twelve months" is kept, in words, under `## Get help`.
- Minor: (line 94) «فلا تأتي الخطوة الأولى إشارتها أبدًا» is hard to parse. **Write:** «فلا تتلقّى
  الخطوة الأولى إشارتها أبدًا.»

## y2-m4-l3

- No problem. The two lines are word for word as in y2-m1-l1, and the numbers (88/81, 23:40/22:20,
  one hour and twenty minutes) are as in the English.
