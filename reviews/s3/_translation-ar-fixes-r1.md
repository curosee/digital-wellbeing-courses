# s3: ar fixes after language check, round 1

Applied from `_language-ar-r1.md`, including its rulings, safety sentences first. Kept as ruled: «ابنة خالتها» for Ines (إيناس); «صنّفوا استخدامكم» as the shortened title of `s1-m1-l2` inside a sentence (now with «درس» before it); «شاشة الحدّ», «زر الوقت الإضافي» and «يطلب وقتًا إضافيًا»; «يراقب» at `s3-m4-l1` line 76, where the UN Women sign says "monitors". No name and no person changed. The fixed sentences under `## Get help` were not touched (compared before and after by tool); the opening `## Get help` block of `s3-m4-l1` stays first and complete, in four short sentences plus the fixed ones.

`node scripts/check.mjs --course s3 --translations`: no line about `ar` (the 2 errors left are in `translations/fa/s3/`; 14 notes on English source cards).

## Global 1: the doctor rule

The sentence is not in `docs/help-wording.md` (checked: neither «صداقاتكم» nor «علاقاتكم» occurs there), so no fixed sentence was involved. «صداقاتكم» became «علاقاتكم» in all 13 places, and only that word changed: s3-m1-l1:123, s3-m1-l2:113, s3-m1-l3:111, s3-m2-l1:68 and 119, s3-m2-l2:109, s3-m2-l3:107, s3-m3-l1:119, s3-m3-l2:110, s3-m3-l3:118, s3-m4-l1:76, s3-m4-l2:109, s3-m4-l3:124. `course.yml` has no doctor rule. No condition of time or frequency was added; s3-m4-l3 keeps «الآن، ولا تنتظروا تاريخًا مكتوبًا على ورقتكم». No «صداقاتكم» is left in the course.

## Global 2: "routine" and "habit"

«روتين» (masculine, pronouns changed with it) for "routine" in all 15 places: s3-m1-l1 (lines 50, 58 twice, 79, 103 to 105, 108, 119), s3-m3-l1 (25, 92, 95, 97), s3-m3-l2 (12), s3-m3-l3 (48, 75), s3-m4-l3 (37). s3-m3-l1 line 65 ("a changed routine", a schedule) became «تغيّرًا في نظام أيامكم», as the checker wrote. «عادة» is left only where the English says "habit" (s3-m1-l1 14, 54, 110, 115, 123; s3-m1-l3 48; s3-m2-l1 117; s3-m2-l3 50; s3-m3-l1 31, 119; s3-m3-l2 54; s3-m4-l3 57), checked line by line against the English. No figure or table held the word. The definitions (s3-m1-l1 line 58, s3-m3-l1 line 25, s3-m3-l3 line 48, s3-m4-l3 line 37) and the right answers (s3-m1-l1 check 2: «توقّف», 3 of 7 is under four; s3-m3-l1 check 1: «تعثّرين»، 5 of 7 is above four) still follow from the lessons.

## Applied, by file

- course.yml: «سبق أن غيّروا شيئًا»; «حين تكونون في حالة نفسية سيئة أو تشعرون بالوحدة»; «وتجدان مكانهما في أسبوع مهمّتها».
- s3-m1-l1: doctor rule; «روتين» (above); «ألّا يتجاوز وقتهم على الهاتف ساعتين»; «تجدان مكانهما»; «لا ثقة إطلاقًا ... ثقة تامة»; «إشارة ثانية».
- s3-m1-l2: doctor rule; «بين حال أسوأ وتحسّن واضح».
- s3-m1-l3: doctor rule; «خذوا من قائمتكم في الدرس الأول التغييرات التي ما زالت قائمة»; «لا يصمد بعد المناوبات المتأخرة».
- s3-m2-l1: doctor rule (body and `## Get help`); «طريقة مقبولة» (lines 4, 58, 98); «الذين يكون مزاجهم منخفضًا» (line 30, the checker's wording, which matches «انخفاض المزاج» in the same sentence); «من درس [صنّفوا استخدامكم]». Line 64 keeps Hana's «وحيدة», as ruled.
- s3-m2-l2: doctor rule; «أنكم تتحدّثون إلى روبوت محادثة»; «رشا، وهي صديقة له من العمل»; figure caption «أما الأخيرتان فاكتفتا بمراقبة أشخاص اختاروا استخدامهم بأنفسهم»; «أنه يعادل شخصًا».
- s3-m2-l3: doctor rule; step 1 «ثم الشعور الذي وجدتموه ...، مثل «حين أشعر بالوحدة» أو «حين أشعر بالغضب»» (both words come from the course itself: Hana's card and s3-m2-l1 check 3; no fact added).
- s3-m3-l1: doctor rule; «روتين» (above); «خمسين امرأة»; «كما في الدراسة السابقة»; «نظام أيامكم»; plan line «ضعف» / «كسل».
- s3-m3-l2: doctor rule; «روتينها الليلي توقّف».
- s3-m3-l3: doctor rule; «روتين» (above); «لكي يمكن أن يوضع رقم اليوم بجانب رقمكم الأول»; «لكي تجد مكانها في نهاية يوم كهذا».
- s3-m4-l1: `## Get help` «يطّلع على هاتفكم ... لا يطّلع عليه»; doctor rule; «بين متساوين».
- s3-m4-l2: doctor rule.
- s3-m4-l3: doctor rule; «روتين» (above); «في السطر الثاني، 0 تعني لا ثقة إطلاقًا، و10 تعني ثقة تامة»; «كم كان شعورها جيدًا في الأسبوع الأول»; «ولا يُعرف أيّهما سبّب الآخر»; «لكي تبدؤوا بداية جديدة من أول الأسبوع».

## Not applied, or adjusted, and why

- Nothing refused. One adjustment: the task named «في حالة نفسية سيئة» for "feel low" in both `course.yml` and s3-m2-l1. It is used in `course.yml`; in s3-m2-l1 line 30 the checker's own wording «يكون مزاجهم منخفضًا» was used, because the same sentence already says «انخفاض المزاج» and the checker wrote it for that line.
- s3-m4-l3 line 42: the checker's Minor gave «هنا 0 تعني ...» for s3-m1-l1; in s3-m4-l3 the sentence keeps its own opening «في السطر الثاني،», as the English does ("In the second line").
