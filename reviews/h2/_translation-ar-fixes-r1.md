# h2: ar fixes after language check, round 1

Applied from `_language-ar-r1.md`, including the rulings on the translator's questions. Kept as ruled: the order of the call sentence in the opening help block of h2-m1-l1, the three quotes put into reported speech, and the title of h2-m3-l1 («حدّ يخصّ أفعالكم أنتم»). The link titles to h3 are unchanged, to be aligned when the Arabic h3 exists. No name and no person changed. The fixed sentences under `## Get help`, the opening help block of h2-m1-l1 (in its place and complete) and the fear line («إذا كنتم تخافون من …») were not touched.

Safety first: in h2-m4-l3 "or I am afraid" is now the plain «أو أخاف» (first person, no gender), in place of «أو الخوف يتملّكني». I checked every other place in the course where the reader's fear is the condition for help (h2-m1-l1, h2-m1-l2, h2-m1-l3, h2-m2-l1, h2-m2-l2, h2-m2-l3, h2-m3-l1 «وإذا أخافني غضب الشخص», h2-m3-l2 «من دون خوف», h2-m3-l3, h2-m4-l1, h2-m4-l2, h2-m4-l3, course.yml): all plain fear («تخافون»، «أخافني»، «خوف»), none a strong fear.

"Low" (mood) is «في حالة نفسية سيئة» in every place the English h2 says "low" about mood (h2-m1-l2, h2-m2-l2, h2-m2-l3, h2-m4-l1, h2-m4-l3 twice); «حزين» no longer occurs in h2. «الحزن» stays where the English says "sad" (h2-m1-l2 list of feelings, h2-m4-l3 check 1 «شعرت بالحزن»).

`node scripts/check.mjs --course h2 --translations`: 0 errors, 0 warnings (1 note, on the English source card `cahill-2010`).
`node scripts/check.mjs --course h1 --translations`: 0 errors, 0 warnings (5 notes, on English source cards).

## Applied

- course.yml: Minor goal 7 «عدّ كيف انتهت أحاديثكم الثلاثة الأخيرة، وتقدير مدى استعدادكم، في البداية ثم مرة أخرى في النهاية»; Minor h2-m3 challenge «طوال سبعة أيام، حافظوا…»; Minor h2-m4 challenge «وتتوقفون في الوقت المحدّد.»
- h2-m1-l1: Minor line 28 «لا يكاد يترك لها شيئًا غير أن تدافع عن نفسها.»
- h2-m1-l2: the feeling test «وإذا جاءت بعدها «بأنّ» أو «أنّ» أو «كأنّ»، فما يتبعها حكم.»; `## Get help` «قد تكون حالته النفسية سيئة.»; Minor «وفي الدرس التالي تتدرّبون على مواضيع صغيرة أولًا.» Checked that the test sorts every example: the guess option «أشعر بأن تلك اللعبة…», Rim's «أشعر بأنك مدمنة», the figure's «أشعر بأنك لا تهتمين», check 1's «أشعر بأنك…» and «أشعر كأنك…» all fall under it; «أشعر بالوحدة» and the right answer «شعرت بالوحدة» pass; check 1's explanation («أشعر بأن»، «أشعر كأن») and check 2's option now say the same rule; h2-m4-l3 check 1 («أشعر بأنك…» fails, «شعرت بالحزن» passes) too.
- h2-m1-l3: Minor «واعرضوها على كل من تخصّه إذا سأل.»
- h2-m2-l1: Minor «والسؤال عن الساعات يبدو تحقّقًا منها.»
- h2-m2-l2: «حين يخبركم شخص بأنه وحيد أو بأن حالته النفسية سيئة، فاشكروه، ولا تصحّحوا له.»
- h2-m2-l3: «إذا أخبركم شخص بأن حالته النفسية سيئة، فاشكروه.»; Minor «صرتم قادرين على الإمساك عن النصيحة خمس دقائق.»
- h2-m3-l1: check 2 «الليلة تأتي اللحظة، فيقول الشخص إنكم لا تقصدون ذلك. ماذا تفعلون؟» (plural address, no gender); Minor **Then:** «أقول مرة واحدة «أفهم أنك غاضب»، ولا أجادل ولا أشرح من جديد.»
- h2-m3-l2: Minor «كما توقّعت.»; Minor «تستطيع أيّتنا أن تغيّرها أو أن تُنهيها».
- h2-m4-l1: **If that fails:** «ولا يسري هذا حين يكون أحد في خطر أو في حالة نفسية سيئة: عندها يأتي قسم «اطلب المساعدة» أدناه أولًا.»; Minor figure title «على مائدتكم» and caption «عمود «على مائدتكم» هو بيتكم. …»; Minor check 1 «إذا استمع إليهم أحد من دون أن يحكم عليهم.»
- h2-m4-l2: Minor «وهو مبني من أجزاء صارت لديكم.»; Minor «في الوقت المحدّد» for "on time" in all five places (table, Try it step 5, check 2 and its two options).
- h2-m4-l3: **If that fails:** «القلق أثقل من أن أحمله شهرًا، أو أحد في خطر أو في حالة نفسية سيئة، أو أخاف. عندها لا أنتظر. …»; the pause «إذا كان أحد في خطر أو في حالة نفسية سيئة، أو إذا كنتم تخافون، …»; check 4 «يقول لكم أحد أقاربكم: «إذن لا فائدة من هذا الاستماع.»» (no gender for the reader, no side of the family); Minor table «وتوقف في الوقت المحدّد», «تودّون أن تقولوها من جديد», goal «عدّ رقميكم من الدرس الأول من جديد، واختيار خطوة تالية واحدة.»

## Changed in the first course (h1), for the checker to read again

"Low" was «حزين» in the Arabic h1 as well. Changed only where the English h1 says "low" (the English h1 never says "sad"); every other line of h1 is unchanged.

- `translations/ar/h1/lessons/h1-m2-l1.md` line 62 ("If Adam seems very low to her"): «وإذا بدا لها آدم في حالة نفسية سيئة جدًّا، فإن [درس ما لا يحتمل الانتظار](…) يأتي أولًا.»
- `translations/ar/h1/lessons/h1-m2-l1.md` line 114 ("If the person seems very low to you"): «إذا بدا لكم الشخص في حالة نفسية سيئة جدًّا، فالطبيب هو من يُسأل، …»
- `translations/ar/h1/lessons/h1-m4-l2.md` line 113 ("or you are too low or too tired for ten minutes of it"): «أو كنتم في حالة نفسية سيئة جدًّا أو متعبين جدًّا حتى لعشر دقائق منه، فأخبروا طبيبكم أنتم.»

## Not applied, and why

- h2-m1-l3, table header «اليوم والساعة» (Minor, "keep or write «اليوم»"): kept, as the checker allows; the cells hold a day and a time.
