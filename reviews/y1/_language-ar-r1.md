# y1: language check ar, round 1

Checked: `translations/ar/y1/course.yml` and the 12 lessons, each beside `courses/y1/`. The `source_hash` of every file matches the English file as it is now. `node scripts/check.mjs --course y1 --translations` (also with `--strict`) gives no line about `ar`. Its errors are all in `es`, `fr` and `fa`.

Fixed sentences, compared with a script: the teen danger sentence is byte for byte the one in `docs/help-wording.md` in all 12 lessons. The teenager's own sentence is exact in the 10 lessons whose English has it. The friend sentence in `y1-m4-l1` is exact. `y1-m4-l1` opens with `## Get help` in Arabic too, with the same four paragraphs in the same order. Every other `## Get help` has the same number of paragraphs as the English. Under `## Get help` the only digits are inside link paths.

People: each Arabic name is used for one person only (لينا، آدم، نور، مايا، إيناس، ليث، رامي، عمر، سارة). The relatives the translator made specific contradict nothing in y1, y2 or y3:
- Sara's «خالتها» lives one floor below and says "we tell your parents", and in y2 Sara lives with her mother.
- Ines is female and Maya's cousin in y3.
- Dani's uncle and older cousin appear only in y1.
- Omar's cousin in y3 has no gender, so the y3 translation must keep «ابن عمّه».
- Nour's younger sister is 11 in y2.
- Adam's grandmother and father in y1, and his mother in y3, fit together.

Terms:
- «الإبقاء / التعديل / التخلّي» is used consistently in every lesson, check question and figure.
- «أعلى / كما هو / أدنى» (`y1-m2-l2`) and «أفضل / كما كنت / أسوأ» (`y1-m2-l3`) are kept apart.
- The plan labels match the site (`lesson.plan`: إذا / عندها / وإن لم ينجح ذلك), and «بدل التصفّح» matches the pocket aid's title.
- "Your adult" is «الشخص البالغ الذي اخترته» everywhere, except in two places in `y1-m4-l1` (see below).

Digits, «» quotes, the ٪ sign and the colon in clock times follow `translations/ar/p1` and `s1`. There are no exclamation marks, no dashes and no emojis.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| y1-m1-l1 | fail | «حتى لو كانت صورتك أنت، وحتى لتكون دليلًا»: complete but clumsy, and "your picture" can be read as "a picture you own" |
| y1-m1-l2 | fail | «أيّ زوج» for "which pair" reads as "which husband" |
| y1-m1-l3 | fail | "Do not pause" is «لا تتوقف» ("do not stop"), the opposite of what day 0 asks |
| y1-m2-l1 | pass | Minor only |
| y1-m2-l2 | pass | Minor only |
| y1-m2-l3 | pass | Minor only |
| y1-m3-l1 | fail | «في بيت جدّي رامي» reads as "at my grandfather Rami's house" |
| y1-m3-l2 | pass | Minor only |
| y1-m3-l3 | pass | Minor only |
| y1-m4-l1 | fail | «حتى لتكون دليلًا» (same as y1-m1-l1); "My adult" in Sara's table is not the course term |
| y1-m4-l2 | pass | Minor only |
| y1-m4-l3 | pass | Minor only |

## course.yml

- Minor: (y1-m2 challenge) «ضع الجواب على الورق». English: "Mark the answer on paper." «ضع الجواب» is literal. **Write:** «دوّن الجواب على الورق، واخرج من التطبيق إن كان أسوأ.»

## y1-m1-l1

- (line 121) «لا تلتقط أبدًا لقطة شاشة لصورة جنسية لأي شخص دون الثامنة عشرة، ولا تُعِد إرسالها، ولا تُرِها لأحد، حتى لو كانت صورتك أنت، وحتى لتكون دليلًا.» English: "Never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included, even as proof." Every step is there, in the same order, and «أبدًا» carries through the «ولا» chain. Two problems:
  - «صورتك أنت» can mean a picture that belongs to you or that you took, not only a picture of you.
  - «وحتى لتكون دليلًا» is not natural Arabic, and a 13-year-old may not understand it as "not even to keep as proof".

  **Write:** «لا تلتقط أبدًا لقطة شاشة لصورة جنسية لأي شخص دون الثامنة عشرة، ولا تُعِد إرسالها، ولا تُرِها لأحد، حتى لو كنت أنت من في الصورة، ولا حتى لإثبات ما حدث.»
- Minor: (line 26) «كانت مدرسة واحدة، وهواتف أندرويد فقط.» English: "It was one school, and Android phones only." The subject is missing. **Write:** «شملت الدراسة مدرسة واحدة، وهواتف أندرويد فقط.»
- Minor: (line 66) «وعبارة «لا تردّ، ولا تدفع، ولا ترسل أي شيء آخر» والشخص البالغ الثاني مأخوذة من مركز كندي.» The verb has two subjects but is singular. **Write:** «أما عبارة «لا تردّ، ولا تدفع، ولا ترسل أي شيء آخر» وفكرة الشخص البالغ الثاني فمأخوذتان من مركز كندي.»

## y1-m1-l2

- (line 94) «أيّ زوج يسمّي خاصيتين تُلغيان موضع التوقف؟» English: "Which pair names two features that take away a place to stop?" Without vowels, «زوج» reads first as "husband". This is the same trap that earlier checks found. **Write:** «أيّ خيار يسمّي خاصيتين تُلغيان موضع التوقف؟»

## y1-m1-l3

- (line 44) «اليوم 0 هو اليوم، ولا تتوقف فيه بعد.» and (line 78) «اليوم هو اليوم 0. لا تتوقف.» English: "Day 0 is today, and you do not pause yet." and "Today is day 0. Do not pause." The course's word for the pause is «الوقفة». «لا تتوقف» means "do not stop", which a reader may take as "keep using the app". Also, «اليوم 0 هو اليوم» is circular. **Write:** (44) «اليوم 0 هو يومك هذا، ولا تأخذ فيه الوقفة بعد.» and (78) «اليوم هو اليوم 0. لا تأخذ الوقفة بعد. ضع علامة عند كل مرة تفتح فيها التطبيق.»
- Minor: (line 99) «ليكون الأسبوع نظيفًا» is a literal rendering of "so that the week is clean". **Write:** «ليكون الأسبوع كاملًا بلا أخطاء.»
- Minor: (line 22) «وإبهامها على تطبيق الفيديو من قبل أن تنتبه» adds "before she notices". English: "her thumb is already on the video app". **Write:** «وإبهامها على تطبيق الفيديو من قبل.»

## y1-m2-l1

- Minor: (line 50) «79 من الأطفال والمراهقين». English: "79 young people aged 11 to 14". This is acceptable, because the ages that follow keep the fact.

## y1-m2-l2

- Minor: (line 82) «وإذا كان الشعور ثقيلًا، أخبر اليوم شخصًا بالغًا أثق به.» This is a first-person plan line. Without «ف», «أخبر» reads as an imperative. **Write:** «وإذا كان الشعور ثقيلًا، فأنا أخبر اليوم شخصًا بالغًا أثق به.»
- Minor: (lines 49, 95, 98) «العبارات التي تقول إن الصورة معدّلة» for "labels". **Write:** «التنبيهات المكتوبة التي تقول إن الصورة معدّلة» at the first mention.
- Maya's two cousins, the one getting married (line 21) and Ines (line 65), are both «ابنة خالتها». This does not contradict the English or y3.

## y1-m2-l3

- Minor: "feel low" and "a low mood" are «الحزن» here (lines 98, 103, 111), «مزاج منخفض» in `y1-m2-l2` and «مزاج سيئ» in `y1-m1-l1` and `y1-m3-l1`. One term would be clearer. **Write:** (98) «صفحتك تقول «أسوأ»، ومزاجك سيئ أيضًا في المدرسة.» and (103) «المزاج السيئ ضرر، وضرر واحد يكفي لتسأل.»

## y1-m3-l1

- (line 22) «وجبة عائلية في بيت جدّي رامي.» English: "It is a family meal at the home of Dani's grandparents." Without vowels, «جدّي رامي» reads as "my grandfather Rami". That makes the grandfather Rami and puts a narrator into the scene. **Write:** «وجبة عائلية في بيت جدّ رامي وجدّته.»
- Minor: (line 32) «وعندنا ملاحظة حذر من عندنا» says "ours" twice. **Write:** «ونضيف نحن ملاحظة حذر:»
- Minor: (line 22) «رامي عمره 16 سنة». The same «X عمره N سنة» pattern gives «عمر عمره 15 سنة» in `y1-m3-l2` line 22, which reads awkwardly. **Write** there: «عمر في الخامسة عشرة، يجلس على الأريكة ومعه هاتفه.»
- «المؤلفة» (lines 32, 97) is right: the source card names Katrine Tølbøll.

## y1-m3-l2

- Minor: (line 46) «لأنك قد تتخلّى عنه بعد.» A final «بعد» reads as "yet". **Write:** «لأنك قد تتخلّى عنه لاحقًا.»
- Minor: (line 62) «ليس عند عمر جواب عن معظمه.» The antecedent is unclear. **Write:** «ليس عند عمر جواب عن معظم وقته على الهاتف.»
- Minor: (line 58) «الأطفال الذين كان والداهم يستمعان» uses a dual for a general plural. **Write:** «الأطفال الذين كان أهلهم يستمعون إلى رأيهم ويشرحون أسباب القواعد».

## y1-m3-l3

- Minor: (line 95) «هو ما يجعله سطر الغاية مرئيًا» is clumsy. **Write:** «لأن النصف الثاني من الملاحظة هو ما يُظهره سطر الغاية.»

## y1-m4-l1

- (line 67) «ولا تُرِها لأحد، حتى لتكون دليلًا.» English: "Do not screenshot, copy, forward or show any picture, even as proof." The phrasing is the same unnatural one as in `y1-m1-l1`. **Write:** «لا تلتقط لقطة شاشة لأي صورة، ولا تنسخها، ولا تُعِد إرسالها، ولا تُرِها لأحد، ولا حتى لإثبات ما حدث.»
- (line 53) «| الشخص البالغ الذي أخبره | خالتي |». English: "My adult". The course term is «الشخص البالغ الذي اخترته», as in lines 65, 67, 81, 83 and 89 and in `y1-m4-l3`. **Write:** «| الشخص البالغ الذي اخترته | خالتي |»
- (line 94) «يمدّ الشخص البالغ يده إلى هاتفك». English: "Your adult reaches for your phone". **Write:** «يمدّ الشخص البالغ الذي اخترته يده إلى هاتفك ويقول: «انتهى أمرك مع هذا التطبيق.» ماذا تقول؟»
- Safety otherwise complete:
  - The help-first block keeps "not your fault" and the same-day second adult, as instructions.
  - It keeps do not answer / do not pay / send nothing more / delete nothing / never screenshot, forward or show, yourself included, in the English order.
  - "Even if you were told to keep it secret" and "I need help, not a punishment" are both there.
- Sara's school nurse is «ممرّضة» here, while the generic is «ممرّض المدرسة». That is fine for one named person.

## y1-m4-l2

- Minor: (line 31) «شاهد البالغون الذين أطفؤوا التشغيل التلقائي ... أقل من غيرهم.» English: "watched less". This is acceptable, because the trial compared the two groups.

## y1-m4-l3

- Minor: (line 22) «مرّت خمسة أسابيع على رحلة الحافلة.» «رحلة» suggests an outing. **Write:** «مرّت خمسة أسابيع على ذلك الصباح في الحافلة.»

## Rulings on the translator's open points

1. «حتى لو كانت صورتك أنت، وحتى لتكون دليلًا»: complete, but not unmistakable. Use «حتى لو كنت أنت من في الصورة، ولا حتى لإثبات ما حدث» in `y1-m1-l1`, and «ولا حتى لإثبات ما حدث» in `y1-m4-l1`.
2. Specific relatives (ابنة خالتها، خاله، ابن عمّه، خالتها): accepted. Nothing in y1, y2 or y3 contradicts them. Fix the «جدّي رامي» reading. The y3 translation must keep Ines as «ابنة خالتها» and Omar's cousin as «ابن عمّه».
3. Gender for unnamed friends and strangers (غريبات، صديقاتي، صديقة، صديق): accepted. It contradicts nothing.
4. Names: accepted. Each is used for one person, and gender and age hold across y1 to y3 (Leo/ليث a boy of 13; Dani/رامي a boy of 16).
