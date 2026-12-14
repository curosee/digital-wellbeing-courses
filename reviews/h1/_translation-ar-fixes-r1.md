# h1: ar fixes after language check, round 1

Applied from `_language-ar-r1.md`, including the rulings on the translator's questions, safety sentences first. Kept as ruled: «أستمر أو أعدّل أو أتوقف», «أكفّ عن», «لقب» (with «تُلصقوا به لقبًا» where the checker named it), «لا، كفى أسئلة» (comma, no full stops, inside a sentence), «قراري / قراره / قرارنا», «قلق يحتمل الانتظار», the doctor rule (unchanged), the oud, the Friday lunch and the names (رامي، كريم، منى، يوسف، الخالة سعاد). The fixed sentences under `## Get help` and the help block that opens h1-m1-l2 were not touched (that block stays first and complete).

`node scripts/check.mjs --course h1 --translations`: 0 errors, 0 warnings (5 notes on English source cards).

## Safety sentences

- h1-m1-l1, line 127 (Get help, lesson sentence): «شريك حياة يراقبكم أو يتحكّم فيكم».
- h1-m4-l1, line 119 (Get help, lesson sentence): «شريك حياة يراقبكم أو يتحكّم فيكم».
- h1-m4-l2, line 115 (Get help, lesson sentence): «أو يتحقّق من الأماكن التي كنتم فيها، فهذا تحكّم».

## People restored as the English has them (partner, not spouse)

Rule: one word for "partner", «شريك الحياة» (with its possessive forms «شريك حياتها / حياتكم / حياتي»), which says a shared life and not marriage. It was already the word for the reader's partner and for UN Women, WHO, check 3 and the figure in h1-m1-l2.

- h1-m1-l1, line 12: «لزوجها عمر» → «لشريك حياتها عمر».
- h1-m1-l1, line 22: «زوجها عمر يشاهد» → «شريك حياتها، عمر، يشاهد».
- h1-m2-l1, line 24 (Sara's partner): «ولزوجها» → «ولشريك حياتها».
- h1-m4-l1, line 28: «كانت هذه الدراسات عن الأزواج» → «عن شريكين في علاقة عاطفية» (checker's wording; "couples").
- h1-m4-l1, lines 90 and 95: «زوج» for "pair" removed: «أيّ جملتين تناسبان الدرس؟», «الخيار الأول / الثالث / الثاني».
- h1-m4-l3, lines 4, 37, 86, 90: «زوج» for "pair" removed, one wording: «الرقمين الأولين / رقميكم الأولين»; line 90 «إذا لم تكتبوا الرقمين في البداية».
- Control sentences aligned on «شريك الحياة» (bare «الشريك» before):
  - h1-m1-l2, line 70: «منها شريك حياة يراقب»; WHO sentence «سلوكيات التحكّم التي يمارسها شريك الحياة شكلًا من أشكال عنف الشريك الحميم» (checker's Minor with «شريك الحياة» for the actor; «عنف الشريك الحميم» is the name of the category).
  - h1-m1-l2, line 119: «مراقبة مكان شريك الحياة ومن يكون معه».
  - h1-m3-l1, line 69 (NSW): «العنف من جانب شريك الحياة».
- Checked and already right: h1-m1-l2 help block, figure label, check 1 and check 3; h1-m1-l1 and h1-m4-l1 Get help; h1-m3-l1 check 3; h1-m3-l3 check 2; h1-m4-l3 guess, check 3, Get help; `course.yml`. No «زوج», «زوجها» or «الأزواج» is left in the course.
- Left as is, on purpose: the 2025 study in h1-m4-l1, line 28 («شريكهم», «الشريك غير السعيد») and «شركاء الحياة» (line 30). The study is about adults in romantic relationships of any kind, so the bare word inside «علاقات عاطفية» is the accurate one.
- Lina's shared bed, Omar's mother and Nour's «اتركيه» are in the English and stay.

## Applied, by lesson

- course.yml: badge «الرغبة في الفهم»; «ودوّنوا ما عرفتموه».
- h1-m1-l1: safety and people (above); «أما أن هذه الجملة تنجح أكثر فهو رأينا»; «وشاشاته»; «ليس على خط القلق رقم…»; «وأكتفي بهذا اليوم»; «إنه يدلّكم على اللحظات…».
- h1-m1-l2: people (above); «أو تفتحوا الموضوع معه»; plan «أسأله: «هل تفكر في إنهاء حياتك؟» أبقى معه…».
- h1-m1-l3: check 2 «ستكون أفضل حالًا من دوني»; ruling 3: explanation of check 1 «من دون أن تُلصقوا بأنفسكم لقبًا».
- h1-m2-l1: people (above); figure title «نموذجنا: الاستخدام الكثيف وسيلةً للتعامل مع الضغوط»; «ولا يحسم ملخّص المراجعة الشاملة…».
- h1-m2-l2: «أما هل هذا اضطراب، فلا يقوله إلا طبيب، بالحديث معه» (lines 66 and 77); «يغيب عن غداء العائلة يوم الجمعة منذ الربيع»; «رقمًا عن ذلك، ولا وعدًا».
- h1-m2-l3: «كان هذا ظلمًا مني، وأنا أسحب كلامي»; «فتسحب كلامها»; «ولم تكن تلك الزيارة فشلًا»; «كم صار الوضع سيئًا»; «لا، كفى أسئلة» (lines 46, 74 «توقفت», 83); «رقابة».
- h1-m3-l1: people (above); «ضعوا خطًّا تحت سطر واحد من خانة «قرارنا»»; «أو إلى قابس الراوتر».
- h1-m3-l2: «أو شراء غرض من السوق»; «أما «لا، كفى أسئلة» فنهائية».
- h1-m3-l3: «لم تحتج أيٌّ منها إلى موافقته»; «بصيغة» (lines 48, 67); «تُبقي منى على موعد الشاي».
- h1-m4-l1: safety and people (above); «لينا وعمر جالسان إلى المائدة… ويقرأ فيه وهو يأكل»; «لقد خسرت أصدقائي بسببها»; «أما أن البدء بمن يستمع… فهو رأينا»; ruling 3: figure note «من دون أن تُلصقوا به لقبًا».
- h1-m4-l2: safety (above); «كان عدد لينا صفرًا قبل الأسبوع، وثلاث مرات بعده. تُبقي على الاثنين والسبت»; «على تلك الساعة في صفحتها».
- h1-m4-l3: people (above); «أما هل هذا اضطراب… معها»; «وشاشاته»; «ليس على خط القلق رقم…» (lines 42, 133); «يبقيان قراره»; «أن يحتفظ بها لنفسه».

## Not applied

- None. Every **Write:** and Minor point fits the format (check clean).
