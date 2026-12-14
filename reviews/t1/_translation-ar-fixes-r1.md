# t1: ar fixes after language check, round 1

Applied from `_language-ar-r1.md`, including the rulings on the translator's questions, safety sentences first. Kept as ruled: «أولياء الأمور» for parents, «الشخص المسؤول عن حماية الطفل» (64 places), «أستمر / أعدّل / أتوقف», the school-level glosses for England and Norway, Western digits, «٪», polite plural. No name and no person changed (إيناس، مايا، لينا، هاني، سامر، نور، عمر، ليث، سارة، آدم). The fixed sentences under `## Get help` were not touched, and the help block that opens t1-m4-l1 stays first and complete.

`node scripts/check.mjs --course t1 --translations`: 0 errors, 0 warnings (5 notes on English source cards); no line about `ar`.

## The three sentences on a sexual image of a pupil

Ruling 1 («ولو بلقطة شاشة») is overridden by the task owner: the phrase is not in the English and is removed in all three places; «تنسخوها / ينسخوها» ("copy") covers every kind of copy. Ruling 2: "never to ask a child to share it" is now «وألّا يطلبوا أبدًا من طفل أن يشاركها مع أي أحد», the shorter wording the task allows (it says "share it with anyone", the same verb as staff's «ولا يشاركوها», and drops «يُريهم إياها أو يرسلها», which read as "send it to them"). Compared word by word with the English; none lacks a verb, none adds one, the order is the English order:

- t1-m1-l3, line 109 (EN 111): look «فلا تنظروا إليها»، copy «ولا تنسخوها»، forward «ولا تعيدوا إرسالها»، keep «ولا تحتفظوا بها»، show to anyone «ولا تُروها لأحد». delete «لا تحذفوها»، ask the pupil to delete «ولا تطلبوا من التلميذ أن يحذفها». tell at once «أخبروا الشخص المسؤول عن حماية الطفل فورًا».
- t1-m3-l1, line 108 (EN 110): ask to see «فلا تطلبوا رؤيتها». look «لا تنظروا إلى صورة كهذه»، copy «ولا تنسخوها»، forward «ولا تعيدوا إرسالها»، keep «ولا تحتفظوا بها»، show to anyone «ولا تُروها لأحد». delete «لا تحذفوها»، ask the pupil to delete «ولا تطلبوا من التلميذ أن يحذفها». (Then tell the lead the same day, or at once for an image, as in English.)
- t1-m4-l1, line 68 (EN 70): never view «ألّا ينظروا أبدًا إلى صورة جنسية لتلميذ»، copy «ولا ينسخوها»، share «ولا يشاركوها»، save «ولا يحفظوها»، never ask a child to share it «وألّا يطلبوا أبدًا من طفل أن يشاركها مع أي أحد». do not delete «ولا يحذفها العاملون»، do not ask the pupil to delete «ولا يطلبون من التلميذ أن يحذفها». report at once, also by accident «ويبلغون ... فورًا، حتى لو رأوها مصادفة». Do not contact the sender «ولا تتواصلوا مع الشخص الذي أرسلها».

## Course-wide wordings

- "A message about school" (row D): «رسالة تخصّ المدرسة» in every singular place: t1-m1-l3 table row (د), t1-m4-l2 plan line and check option, t1-m4-l3 task step 2. No «رسالة من المدرسة» is left. The plural «رسائل المدرسة» was not flagged and stays.
- "Hold one class rule": «ثابروا على / المثابرة على / ثابرتم على» in course.yml (subtitle, description, goal 5, m3 summary, m3 badge, m3 challenge title), the titles of t1-m3-l1 «ضعوا قاعدة للصف وثابروا عليها» and t1-m3-l4 «المثابرة على قاعدة واحدة في الصف خمسة أيام دراسية» (same as the m3 challenge title, as in English), the t1-m3-l4 goal (same as goal 5), and the link text to t1-m3-l1 in t1-m1-l2. No «التزم» for the class rule is left (t1-m4-l3 «التزموا بوقتيكم» is about message times and stays).
- "What have you tried so far?": «ماذا جرّبتم حتى الآن؟» in t1-m2-l1 (3) and t1-m4-l4 (2). No «من قبل» for "already" is left; the remaining «من قبل» mean "before" (t1-m1-l1 guess, t1-m4-l3 line 44, t1-m4-l4 check 4).
- "We would": «نقترح» / «لا نُلصق نحن» in t1-m2-l3, t1-m3-l2, t1-m3-l3, t1-m4-l2. No «ننصح» is left.

## Per lesson

- course.yml: "hold" wording (above).
- t1-m1-l1: figure item «المضايقة على الإنترنت»; «فالتلميذ يعرف النقاط أصلًا، وكذلك وليّ الأمر.»
- t1-m1-l2: «ولم تكد متوسطات درجات الاختبارات تتغيّر.»; «تُوقفون تطبيق القاعدة الآن»; link text.
- t1-m1-l3: table rows «(أ)» to «(د)», row D «رسالة تخصّ المدرسة بعد الدوام»; «حين بقيت لصاحبها وحده»; «ولا تكتبوا أبدًا اسم أحد.»; image sentence (above).
- t1-m2-l1: summary «سمع النصائح على الأرجح.»; «حتى الآن» (lines 15, 18, 29, 73, 80); «سمعت نور ذلك كله، فأغلقت الموضوع.»
- t1-m2-l2: «تستطيعون أنتم ووليّ الأمر الاتفاق عليه فورًا.»
- t1-m2-l3: «تشترط الموافقة على ما يُرسل إلى البيت» (lines 35 and 68); «أن أحدًا رأى الورقة»; «ونحن نقترح إضافة الاثنين».
- t1-m2-l4: «موضع لوم»; «يصيح تلميذ باسم زميل له»; «لا نذكر أسماء. كل قصاصة تدخل مطويّة».
- t1-m3-l1: title; «قاعدة صفّكم تقع ضمنها.»; image sentence (above).
- t1-m3-l2: «لذلك لا نُلصق نحن مقالة تلميذ في أداة لم توافق عليها المدرسة.»
- t1-m3-l3: «وكانت على ثلاث قصاصات دائرة.»; «ونحن نقترح أن يُختم الأسبوع»; «جولة يحكي فيها كل تلميذ عن أمسية جميلة واحدة من الأسبوع.»
- t1-m3-l4: title and goal; «تعرف السبب أصلًا»; «يعرف سببًا أصلًا، مثل مرض أحد الوالدين».
- t1-m4-l1: image sentence (above); «والآن يقول زميل لها عَرَضًا»; figure label «ابقوا معلّمه كما كنتم»; guess stem, see below.
- t1-m4-l2: «ومع ذلك نقترح تجربتها.»; plan «رأيت رسالة تخصّ المدرسة بعد وقت التوقف»; check option «ألّا تصل أي رسالة تخصّ المدرسة ...».
- t1-m4-l3: «بالقدر الذي كنتم تمدّونها به من قبل»; «وأحضروا ورقتكم»; «كم رسالة تخصّ المدرسة ... أن تنتظر»; plan «وأتابع في اليوم التالي.»
- t1-m4-l4: «حتى الآن» (lines 29, 79); «وأيامها الخمسة الأولى على الورق وحدها كان فيها خمسة.»; «رقمكم الثاني اليوم أعلى منه في الدرس الأول.»

## Not applied as written

- t1-m4-l1, line 20 (guess stem): the checker's «يقول زميل لها في الصف عَرَضًا إن ... لتلميذة» puts the pronoun «لها» before the girl it refers to, who is named only later in the sentence (a pronoun referring forward in word and rank). Written instead with the checker's two changes (a classmate, «عَرَضًا»): «يقول عَرَضًا زميلٌ لتلميذة عمرها 12 سنة في صفّها إن شخصًا أكبر سنًّا يكتب لها في الليل.»
- t1-m4-l1, line 68: the checker's «أن يُريهم إياها أو يرسلها أو يعيد إرسالها إلى أي أحد» replaced by the shorter «أن يشاركها مع أي أحد», which says exactly the English "share it" and adds no verb (task decision b).
- Ruling 1 on «ولو بلقطة شاشة» (accepted by the checker): overridden, the phrase is removed (task decision a).
