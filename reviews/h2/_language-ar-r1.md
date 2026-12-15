# h2: language check ar, round 1

I read every English lesson and `course.yml` beside `translations/ar/h2/`, safety sentences first,
then facts, then the Arabic on its own. I did not translate this course.

`node scripts/check.mjs --course h2 --translations` reports nothing for `ar`. Its one error is in
`translations/es/h2/course.yml`, and its one note is about an English source card (`cahill-2010`).

Checks run with a tool on all 12 lessons:

- All 13 `source_hash` values match the English files.
- The danger sentence and the row `h` sentence of `docs/help-wording.md` are there byte for byte
  in all 12 lessons. Row `s` is there byte for byte in `h2-m2-l1` and `h2-m4-l3` and nowhere else,
  as in the English. No digit under `## Get help` outside link paths.
- `## Get help` stands where the English has it: first in `h2-m1-l1`, after `## Takeaway`
  everywhere else. Headings, plan labels and figure keys stay in English; no `## Sources`.
- Footnote marks: same marks, same order, on the same sentences. Link targets identical. Same
  number of options, `[x]` in the same places.
- Every number, year, age, clock time, percentage and count matches (clock times as «19:10»,
  «1,520», «40٪», as in the Arabic h1). No exclamation mark, emoji, dash as punctuation, Latin
  comma or stray English. «CRAFT» and «Find A Helpline» display in the right order.
- People: سامر and his sister يارا (they share a flat); ريم and her friend سلمى (33); ليلى (54), her
  daughter نادين (26) and ليلى's father (79); رنا, her brother باسل (34) and «الزوج». Ages and
  relations as in the English. None of these names occurs in `translations/ar/h1/`, and no name
  stands for two people. «زوج/زوجة» only where the English says husband or wife (رنا's husband,
  CRAFT's couple, "your wife" in `h2-m4-l1`); "partner" is «شريك الحياة» everywhere.
- The fear line is the same words wherever the English repeats it, and the same as in the h1:
  «إذا كنتم تخافون من ردّة فعل هذا الشخص» / «… الشخص» / «إذا كنتم تخافون من هذا الشخص». One
  exception, in `h2-m4-l3` (below).
- Terms: «الإعادة» (say-back), «وخزة» (sting), «الحلّ الجاهز» (fixing, `h2-m1-l1` only) kept apart
  from «تصحيح» (repair, `h2-m1-l2`, `h2-m2-l1`, `h2-m3-l3`), «موعد المراجعة» (check), «كفى» ("I
  can say stop", `h2-m1-l1`, `h2-m4-l2`), «أستمر أو أعدّل أو أتوقف» and «قراري / قرارنا» as in
  the h1, «مساعدون مدرَّبون» for "trained helpers" everywhere (never «مهنيون»; «مهنيين» only where
  the English says "professionals", `h2-m2-l1`, and «المختص» for "a professional's office").
- "Checks your phone" is «يتفحّص هاتفكم» (not «يفتّش»); "follows you" «يتتبّع تنقّلاتكم»;
  "follow where you go" «يتتبّع الأماكن التي تذهبون إليها». The site's name for the help block,
  «اطلب المساعدة», is used in the text, as in the h1 and `messages/ar.json`.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Goal 7 says more than the English (minor) |
| h2-m1-l1 | pass | None; the call sentence is reordered, which I accept (below) |
| h2-m1-l2 | fail | The feeling test («بأنك» أو «كأنك») misses the lesson's own example «أشعر بأن تلك اللعبة…» |
| h2-m1-l3 | pass | Minor wording |
| h2-m2-l1 | pass | Minor wording |
| h2-m2-l2 | fail | "low" as «حزين» |
| h2-m2-l3 | fail | "low" as «حزين» |
| h2-m3-l1 | fail | Check 2 gives the reader a gender: «أنت لا تقصد هذا» |
| h2-m3-l2 | pass | Minor wording |
| h2-m3-l3 | pass | None |
| h2-m4-l1 | fail | "low in mood" as «حزينًا» in a condition that sends to help |
| h2-m4-l2 | pass | Minor wording |
| h2-m4-l3 | fail | "or I am afraid" became «أو الخوف يتملّكني», a higher bar for help; check 4 gives the reader a gender |

## Rulings on the translator's choices

- **The call sentence in `h2-m1-l1` (line 14).** English: "If you can, call from a place where
  this person cannot hear you, but in immediate danger call at once." Arabic: «في الخطر المباشر،
  اتصلوا فورًا. وفي غير ذلك، اتصلوا إن استطعتم من مكان لا يسمعكم فيه هذا الشخص.» Both
  instructions are there, both stay instructions, and the overriding one ("at once") now comes
  first, so no reader can stop at "if you can". Accepted.
- **"Low" as «حزين».** It does not cover low mood that is not sadness. This course shows the
  difference itself: نادين corrects "hard" to "empty" (`h2-m2-l1`), and an empty, flat or numb
  person is not «حزين». Where "low" is a reason to thank, to name a doctor or to put "Get help"
  first, write «في حالة نفسية سيئة» (plain, understood from the Gulf to the Maghreb, no diagnosis).
  The Arabic h1 has «حزين» too (`h1-m2-l1`, `h1-m4-l2`): align it in its next round.
- **The title of `h2-m3-l1`, «حدّ يخصّ أفعالكم أنتم».** Accepted. It says what the English says,
  and it avoids «ضعوا حدًّا لـ…», which reads as "put an end to". It is a noun phrase among
  imperative titles; if an imperative is wanted, «اختاروا حدًّا يخصّ أفعالكم أنتم» is safe.
- **The feeling test in `h2-m1-l2`.** Rendered as «وإذا جاءت بعدها «بأنك» أو «كأنك»، فهناك حكم في
  الطريق.» It sorts the lesson's examples with «أنك», but not the guess option «أشعر بأن تلك
  اللعبة تهمّك أكثر مني» (no «ك» after «بأن»), and the explanation of check 1 tests «أشعر بأن»
  and «أشعر كأن», a different rule. A test on «بأنّ / أنّ / كأنّ» sorts every example of the
  lesson and of `h2-m4-l3` check 1 correctly, and the right answers («شعرت بالوحدة»، «شعرت
  بالحزن») pass it. Fix below.
- **The three quotes turned into reported speech** (`h2-m1-l3` check 3, `h2-m3-l1` check 3,
  `h2-m4-l1` check 3). Each is still the same question with the same right answer: the partner
  asks what you write about him; the partner's "limit" is still a sentence starting with «حين» that
  says what he will do (so option 2 still makes sense); the sister still says he is not ready and
  you should say nothing. Accepted. But two quotes addressed to the reader were left in the
  masculine singular (`h2-m3-l1` check 2, `h2-m4-l3` check 4): fixed below the same way.
- **"A cousin" as «ابن عمّكم».** The question needs neither a male cousin nor the father's side:
  nothing in it or its answers depends on who the speaker is. «أحد أقاربكم» states less and
  keeps the question whole.

## Links to the third course

No Arabic h3 exists yet. Titles given by the translator, for later alignment:

- `h3-m3-l1` ("Act when a limit is met with a threat"): «تصرّفوا حين يُقابَل الحدّ بتهديد»
  (`h2-m3-l1` and `h2-m3-l3`, `## Get help`).
- `h3-m4-l1` ("a lesson on answering a setback", descriptive text, not the title): «درس عن الردّ
  على التعثّر» (`h2-m4-l2`, **If that fails**).
- The course itself, `/courses/supporting-an-adult-hard-cases` ("Hard cases and the long run"):
  «الحالات الصعبة والمدى الطويل» (`h2-m4-l3`). "Setback" is «التعثّر» in both places.

## course.yml

- Minor: (goals, 7) «عدّ الأحاديث التي انتهت بجدال أو بصمت من بين أحاديثكم الثلاثة الأخيرة، …».
  English: "Count how your last three talks ended and rate how ready you feel, …". It adds the
  measure of the lesson. **Write:** «عدّ كيف انتهت أحاديثكم الثلاثة الأخيرة، وتقدير مدى استعدادكم،
  في البداية ثم مرة أخرى في النهاية»
- Minor: (h2-m3 challenge) «سبعة أيام، حافظوا…». **Write:** «طوال سبعة أيام، حافظوا على حدّ واحد
  يخصّ أفعالكم أنتم، …»
- Minor: (h2-m4 challenge) «وتتوقفون في الوقت». English: "stop on time". **Write:** «وتتوقفون في
  الوقت المحدّد.» (same in `h2-m4-l2` and `h2-m4-l3`, below).

## h2-m1-l1

- Minor: (line 28) «لا يترك لها إلا أن تدافع عن نفسها». English: "leaves her little to do except
  defend herself". "Little" became "nothing". **Write:** «لا يكاد يترك لها شيئًا غير أن تدافع عن
  نفسها.»

## h2-m1-l2

- (line 32) «وإذا جاءت بعدها «بأنك» أو «كأنك»، فهناك حكم في الطريق.» English: "If 'that' or 'you'
  comes next, a verdict follows." The test misses the lesson's own guess option «أشعر بأن تلك
  اللعبة تهمّك أكثر مني» and differs from the test in check 1's explanation («أشعر بأن»، «أشعر
  كأن»). **Write:** «وإذا جاءت بعدها «بأنّ» أو «أنّ» أو «كأنّ»، فما يتبعها حكم.»
- (line 126) «الصديق أو القريب الذي ينسحب ويقول «لست بخير» قد يكون حزينًا.» English: "may be
  low". **Write:** «الصديق أو القريب الذي ينسحب ويقول «لست بخير» قد تكون حالته النفسية سيئة.»
- Minor: (line 89) «الدرس التالي يتدرّب على مواضيع صغيرة أولًا.» A lesson does not practise.
  **Write:** «وفي الدرس التالي تتدرّبون على مواضيع صغيرة أولًا.»

## h2-m1-l3

- Minor: (line 71) «واعرضوها على كل من تتحدث عنه إذا سأل.» «تتحدث» can read as a singular
  "you". **Write:** «واعرضوها على كل من تخصّه إذا سأل.»
- Minor: (line 30) header «اليوم والساعة». English: "Day". Harmless, since the cells and the Try it
  give the time; keep or write «اليوم».

## h2-m2-l1

- Minor: (line 113) «والسؤال عن الساعات يبدو رقابة». English: "sounds like a check". **Write:**
  «والسؤال عن الساعات يبدو تحقّقًا منها.»

## h2-m2-l2

- (line 121) «حين يخبركم شخص بأنه وحيد أو حزين، فاشكروه، ولا تصحّحوا له.» English: "that they are
  alone or low". **Write:** «حين يخبركم شخص بأنه وحيد أو بأن حالته النفسية سيئة، فاشكروه، ولا
  تصحّحوا له.»

## h2-m2-l3

- (line 116) «إذا أخبركم شخص بأنه حزين، فاشكروه.» English: "that they are low". **Write:** «إذا
  أخبركم شخص بأن حالته النفسية سيئة، فاشكروه.»
- Minor: (line 108) «صرتم قادرين على إمساك النصيحة خمس دقائق». «إمساك النصيحة» reads as holding
  on to it. **Write:** «صرتم قادرين على الإمساك عن النصيحة خمس دقائق.»

## h2-m3-l1

- (line 110) «فيقول الشخص: «أنت لا تقصد هذا.»» English: "the person says: 'You are not serious.'"
  The quote speaks to the reader in the masculine singular. **Write:** «الليلة تأتي اللحظة، فيقول
  الشخص إنكم لا تقصدون ذلك. ماذا تفعلون؟»
- Minor: (line 97) «أقول مرة واحدة «أرى أن هذا أغضبك»». English: "I hear that you are angry".
  «هذا أغضبك» names my act as the cause, which the English avoids. **Write:** «أقول مرة واحدة
  «أفهم أنك غاضب»، ولا أجادل ولا أشرح من جديد.»

## h2-m3-l2

- Minor: (line 39) «كنت أظن ذلك.» English: "I thought so." It can read "I used to think so".
  **Write:** «كما توقّعت.»
- Minor: (line 53) «تستطيع أيٌّ منا أن تغيّرها أو أن تُنهيها». **Write:** «تستطيع أيّتنا أن
  تغيّرها أو أن تُنهيها»

## h2-m3-l3

Nothing to change. «لأنهما كانا لديها من قبل» (line 24) reads correctly as "she had both before".

## h2-m4-l1

- (line 88) «ولا يسري هذا حين يكون أحد في خطر أو حزينًا». English: "in danger or low in mood".
  A condition that sends to help, narrowed to sadness. **Write:** «ولا يسري هذا حين يكون أحد في
  خطر أو في حالة نفسية سيئة: عندها يأتي قسم «اطلب المساعدة» أدناه أولًا.»
- Minor: (figure, right title and caption) «إلى مائدتكم» stands alone as a heading and reads "to
  your table". **Write:** title «على مائدتكم», caption «عمود «على مائدتكم» هو بيتكم. ومعظم أسطره
  على بُعد خطوة مما اختُبر.»
- Minor: (line 92) «إذا استمعت إليهم من دون أن تحكم عليهم» is a generic "you", but masculine
  singular. **Write:** «قرأت أن الناس يتغيّرون وحدهم إذا استمع إليهم أحد من دون أن يحكم عليهم.»

## h2-m4-l2

- Minor: (line 24) «وهو مبني من أجزاء لديكم من قبل.» English: "parts that you already have".
  **Write:** «وهو مبني من أجزاء صارت لديكم.»
- Minor: (lines 82, 96, 113, 122) «في الوقت» for "on time". **Write:** «في الوقت المحدّد» (for
  example «هل توقفت في الوقت المحدّد؟»، «أتوقف في الوقت المحدّد، كما وعدت»).

## h2-m4-l3

- (line 70) «… أو أحد في خطر أو حزين، أو الخوف يتملّكني.» English: "or someone is in danger or
  low in mood, or I am afraid." "Fear possesses me" sets a higher bar than "I am afraid" for the
  one condition that must stay low, and "low in mood" is narrowed to sadness. **Write:** «**If that
  fails:** القلق أثقل من أن أحمله شهرًا، أو أحد في خطر أو في حالة نفسية سيئة، أو أخاف. عندها لا
  أنتظر. أتّبع اليوم قسم «اطلب المساعدة» أدناه.»
- (line 53) «إذا كان أحد في خطر أو حزينًا، أو إذا كنتم تخافون». English: "low in mood".
  **Write:** «إذا كان أحد في خطر أو في حالة نفسية سيئة، أو إذا كنتم تخافون، فقسم «اطلب
  المساعدة» أدناه يأتي أولًا.»
- (line 95) «يقول لكم ابن عمّكم: «إذن استماعك بلا فائدة.»» English: "A cousin says: 'Then your
  listening is useless.'" «استماعك» gives the reader a gender, and «ابن عمّكم» adds a sex and a
  side of the family that the question does not need. **Write:** «يقول لكم أحد أقاربكم: «إذن لا
  فائدة من هذا الاستماع.»»
- Minor: (line 35, table) «وتوقف في الوقت». **Write:** «وتوقف في الوقت المحدّد».
- Minor: (line 63) «ضعوا خطًّا تحت جملة واحدة من جملكم أنتم تقولونها من جديد.» English: "that you
  would say again". **Write:** «… من جملكم أنتم تودّون أن تقولوها من جديد.»
- Minor: (goal) «كتابة رقميكم». English: "Count your two numbers". **Write:** «عدّ رقميكم من
  الدرس الأول من جديد، واختيار خطوة تالية واحدة.»
