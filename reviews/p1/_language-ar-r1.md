# p1: language check ar, round 1

Checked against the English lessons and `course.yml`, `docs/standard.md`, `docs/help-wording.md`,
the translation section of `docs/format.md` and the site's `messages/ar.json`.
`node scripts/check.mjs --course p1 --translations` reports no line for `ar`.

The fixed help sentences under `## Get help` are word for word those of `docs/help-wording.md` in
all 13 lessons. They stand where the English has them, and the self-harm sentence appears exactly
where the English has it. Numbers, years, footnote marks, links, right answers and option order
match the English everywhere. No "not", "never", "today", "the same day" or "stay with them" is lost
or weakened. "Was linked with", "we found no study", "our view" and "read as a news release"
survive in every lesson. The register is the parent pathway's plural «أنتم» throughout, and
children's quoted speech to one parent is singular, as it should be. Letters, hamzas, Western
digits, ٪, the Arabic comma and question mark are correct; there are no exclamation marks, no
dashes as punctuation and no stray English apart from two Latin names. The site's terms are used as
on the site: «ورقة الملاحظة» with its four columns, «خريطة الشاشات» with its columns, slots and
marks, «أسبوع من العلامات», «شيء واحد لاحظته», «لحظتان أنظر إليهما أولًا», «يوم عادي»,
«اطلب المساعدة», «حاسبة وقت الشاشة», «مخطط وقت الشاشة للعائلة», and the notice sheet's
«أستمر أو أعدّل أو أتوقف».

The fails come mostly from one sentence that repeats across the course. One pass fixes it:

- **«أيّ ثمن يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج»** (9 lessons). The rule reads as
  a price "paid out of" school and out of friends. Arabic says «دفع الثمن من صحته», so the image
  can stay, but only when the price belongs to the child, and "school" here means schoolwork
  («دراسته»), not the building. The rule sentence becomes: «إذا تضرّر نوم طفلكم أو دراسته أو
  صداقاته أو مزاجه، فهذا يكفي لتسألوا طبيبه.» Where «ثمن» is the concept (the third question
  «بأي ثمن؟», the figure in m1-l3, «ثمن واحد يكفي», «النوم الضائع ثمن») keep it: those read
  well. Where a cost is named with its object, use «ثمن يدفعه طفلكم من نومه أو دراسته أو صداقاته
  أو مزاجه». Each instance is given below.

Other phrases that repeat:

- **«قولوا الاتفاق» / «قلت الاتفاق»** (m1-l1, m1-l4). One does not "say" an agreement in Arabic.
  Write «ذكّروه بالاتفاق» / «ذكّرته بالاتفاق».
- **«منذ هذه الليلة»** for "from tonight" (m1-l2, m1-l4). «منذ» looks back in time. Write
  «ابتداءً من هذه الليلة».
- **«عدّوا رقميكم» / «ستعدّون الرقمين»** (m1-l1, m4-l3). «عدّ» counts things, not numbers. Write
  «سجّلوا رقميكم من جديد».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only: «إبقاء روتين» for "keep a routine" |
| p1-m1-l1 | fail | «فقولوا الاتفاق مرة واحدة», and «أستمر، أو أعدّل، أو أتوقف» unclear about the stop point |
| p1-m1-l2 | fail | Help rule «أيّ ثمن يُدفع من النوم أو المدرسة أو الأصدقاء» |
| p1-m1-l3 | fail | The rule sentence (three times), and the guess asks «هل هذا كثير» for "too much" |
| p1-m1-l4 | fail | «وقائع منذ الآن» says "from now on" for "already" |
| p1-m2-l1 | fail | The rule sentence in a right answer and in Get help |
| p1-m2-l2 | fail | The rule sentence; «إلى لا أحد منهما»; «العلامتين معًا» in the wrong case |
| p1-m2-l3 | fail | «5 Cs» shows as "Cs 5" in a right-to-left line; «بنت مع صديقة» reads "a girl with a friend" |
| p1-m3-l1 | pass | Minor only |
| p1-m3-l2 | fail | «هذه رسالة للكبار» reads as "an adults-only message" |
| p1-m3-l3 | pass | Minor only |
| p1-m4-l1 | fail | «أرسمنا جميعًا» reads as the question "did we draw?" |
| p1-m4-l2 | fail | The rule sentence |
| p1-m4-l3 | fail | The rule sentence; «عدّوا رقميكم» in the title |

## course.yml

- Minor: (line 9) "إبقاء روتين يومي واحد بلا هاتفكم". English: "Keep one daily routine without your
  own phone". «إبقاء روتين» is "leaving a routine in place"; to keep a routine is «الالتزام به».
  **Write:** «الالتزام بروتين يومي واحد بلا هاتفكم».
- Minor: (line 36) **Write:** «التزمتم بروتين يومي واحد بلا هاتفكم.»
- Minor: (line 39) **Write:** «التزموا بروتين يومي واحد مع طفلكم بلا هاتفكم لخمسة أيام. يبقى الهاتف
  في مكان بعيد عن متناول يدكم.»

## p1-m1-l1

- (line 90) "إذا واصل طفلكم المشاهدة بعد نقطة التوقف، فقولوا الاتفاق مرة واحدة." English: "If
  your child keeps playing after the stop, say the agreement once." «قولوا الاتفاق» is a calque,
  and «المشاهدة» narrows "playing" (the stop may be "one match"). **Write:** «إذا واصل طفلكم بعد
  نقطة التوقف، فذكّروه بالاتفاق مرة واحدة.»
- (line 90, last sentence) "أبقوا نقطة التوقف نفسها ثلاث أمسيات، ثم قرّروا: أستمر، أو أعدّل، أو
  أتوقف." English: "Keep the same stop for three evenings, then decide: keep, adjust or drop."
  The decision is about the stop point, and in a lesson about stopping «أتوقف» reads as "I stop
  the screen". The switch to "I" in a plural text adds to it. The notice sheet's labels fit in
  m1-l4, where they are explained, not here. **Write:** «أبقوا نقطة التوقف نفسها ثلاث أمسيات، ثم
  قرّروا: تُبقونها، أو تعدّلونها، أو تتخلّون عنها.»
- (line 119) "يُقال الاتفاق مرة واحدة." English: "The agreement is said once." **Write:** «تذكّرون
  طفلكم بالاتفاق مرة واحدة.»
- (line 74) "ستعدّون الرقمين من جديد في الدرس الأخير". English: "you will count both again in the
  last lesson". «عدّ» counts things, not numbers. **Write:** «احتفظوا بالورقة: ستسجّلون الرقمين من
  جديد في الدرس الأخير، بعد أربعة إلى خمسة أسابيع من الآن.»
- Minor: (line 46) "لا شيء على شاشته قال له أن يتوقف". **Write:** «لم يطلب منه شيء على شاشته أن
  يتوقف.»
- Minor: (line 22) "إنها «الحلقة الأخرى» الرابعة هذه الليلة." **Write:** «إنها المرة الرابعة هذه
  الليلة التي يقول فيها «حلقة أخرى».»
- Minor: (line 88) "مع طفل دون سن 5 سنوات تقريبًا". **Write:** «مع طفل دون الخامسة تقريبًا».
- Minor: (line 96) "أي نقطة توقف كان سيختارها لنفسه". **Write:** «أي نقطة توقف يختارها لنفسه».
- Minor: (line 109) "حين يطول الوقت". English: "when it has been long enough" (your call, as the
  explanation says). **Write:** «تجلسون بجانب طفلكم، وتقولون «يكفي» حين ترون أن الوقت صار كافيًا.»
- Minor: (line 127) "[الدرس التالي] يقول أكثر عن هذا." **Write:** «[الدرس التالي] يتناول هذا بتفصيل
  أكبر.»

## p1-m1-l2

- (line 116) "أيّ ثمن يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج يكفي لتسألوا طبيب طفلكم.
  والطفل الذي يبدو حزينًا جدًّا أو قلقًا جدًّا سبب كافٍ." English: "A cost to sleep, school,
  friends or mood is enough to ask your child's doctor. A child who seems very low or very worried
  is reason enough." See the note at the top; also, a child is not "a reason". **Write:** «إذا
  تضرّر نوم طفلكم أو دراسته أو صداقاته أو مزاجه، فهذا يكفي لتسألوا طبيبه. وأن يبدو طفلكم حزينًا
  جدًّا أو قلقًا جدًّا سبب كافٍ أيضًا.»
- (line 94) "«هناك يوجد أصدقائي.»" English: "It is where my friends are." «هناك يوجد» with a plural
  subject is a calque no child would say. **Write:** «يقول طفلكم: «أصدقائي هناك.» ماذا تقولون
  بعدها؟»
- (line 104) "تعطونه خيارات أكثر في البيت منذ هذه الليلة، تعويضًا له." English: "from tonight".
  **Write:** «تعطونه خيارات أكثر في البيت ابتداءً من هذه الليلة، تعويضًا له.»
- Minor: (line 75) "الطفل الذي يُعاقَب لأنه أرى أهله شيئًا قد لا يريهم في المرة القادمة." «أرى»
  without vowels is first read as "I see". **Write:** «الطفل الذي يُعاقَب لأنه أطلعكم على شيء قد لا
  يُطلعكم على شيء في المرة القادمة.»
- Minor: (line 24) "وما الذي يمكن أن يعطيه الشيء نفسه". English: "what else could give the same
  thing". **Write:** «وما الذي يمكن أن يعطيه الشيء نفسه غير الشاشة.»
- Minor: (line 83) "وإذا رفض ابني المراهق مرة أخرى". English "my teenager" includes daughters.
  **Write:** «وإذا كان طفلي مراهقًا ورفض مرة أخرى، أسأل عن التطبيق لا عنه هو: …»
- Minor: (line 90) "وعد بأن لا قاعدة ستتبع الحوار." **Write:** «وعد بألّا تتبع الحوارَ أيُّ قاعدة.»

## p1-m1-l3

- (line 12) "أي معلومة تخبركم أكثر من غيرها هل هذا كثير؟" English: "Which fact tells you most
  about whether that is too much?" «كثير» means "a lot": the lesson's point is that a lot is not
  yet too much. The construction «تخبركم … هل» is also a calque. **Write:** «أيّ معلومة تساعدكم أكثر
  من غيرها على معرفة هل هذا أكثر من اللازم؟»
- (line 64) "القاعدة: أيّ ثمن يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج يكفي لتسألوا طبيب
  طفلكم." **Write:** «القاعدة: ثمن واحد يكفي لتسألوا طبيب طفلكم، أي أن يتضرّر نومه أو دراسته أو
  صداقاته أو مزاجه. لا تحتاجون إلى علامة ثانية، و«منذ متى» ليس أبدًا سببًا للانتظار.»
- (line 77) "تحت «بأي ثمن»، ضعوا خطًّا تحت كل ثمن يُدفع من النوم أو المدرسة أو الأصدقاء أو
  المزاج." **Write:** «تحت «بأي ثمن»، ضعوا خطًّا تحت كل ثمن يدفعه طفلكم من نومه أو دراسته أو
  صداقاته أو مزاجه.»
- (line 118) "أيّ ثمن يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج يكفي لتسألوا طبيب
  طفلكم." **Write:** «إذا تضرّر نوم طفلكم أو دراسته أو صداقاته أو مزاجه، فهذا يكفي لتسألوا طبيبه.»
- (line 46, and alt line 39) "يصعب التوقف كثيرًا، ولا ثمن بعد". English: "Often hard to stop, no
  cost yet". After the verb, «كثيرًا» reads as "very hard", not "often". **Write:** label «كثيرًا ما
  يصعب التوقف، ولا ثمن حتى الآن»; alt «كثيرًا ما يصعب عليه التوقف، ولا ثمن حتى الآن.»
- Minor: (line 32) "ليست أيٌّ من السمات الثلاث … عددًا من الساعات." **Write:** «ليست أيّ سمة من
  السمات الثلاث في وصف منظمة الصحة العالمية عددًا من الساعات.»
- Minor: (line 26) "ومدة الـ12 شهرًا". **Write:** «ومدة الاثني عشر شهرًا».
- Minor: (line 87) "الذي يرعى في المدرسة سلامة التلاميذ". «سلامة» is safety; the English is
  wellbeing. **Write:** «أو على الشخص البالغ الذي يُعنى في المدرسة براحة التلاميذ النفسية.»

## p1-m1-l4

- (line 98) "والسطور الخمسة تعطي الطبيب وقائع منذ الآن." English: "Five lines already give the
  doctor facts." «منذ الآن» means "from now on", which changes the point (the facts are already
  enough). **Write:** «والسطور الخمسة تعطي الطبيب وقائع بالفعل.»
- (line 22, and table line 46) "قلت الاتفاق مرة واحدة." English: "I said the agreement once."
  **Write:** «ذكّرته بالاتفاق مرة واحدة.» (both places).
- (line 106) "إذا أظهرت ملاحظاتكم ثمنًا يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج، أو
  طفلًا يصير عدوانيًا…" **Write:** «لا تنتظروا حتى تنتهي الأيام الخمسة إذا أظهرت ملاحظاتكم أن نوم
  طفلكم أو دراسته أو صداقاته أو مزاجه قد تضرّر، أو أن طفلكم يصير عدوانيًا حين يجب إطفاء شاشة. ثمن
  واحد يكفي لتسألوا طبيبه.»
- (line 95) "تأخذون الهاتف عند 22:00 منذ هذه الليلة". **Write:** «تأخذون الهاتف عند 22:00 ابتداءً
  من هذه الليلة، وتسألون طبيبًا إن لم ينجح ذلك.»
- Minor: (line 15) "تتجاوزون ذلك اليوم" reads as "you get past that day". **Write:** «لا تدوّنون
  شيئًا ذلك اليوم، وتدوّنون غدًا لحظة أهدأ.»
- Minor: (line 38) "قولوها صراحة" has no feminine antecedent. **Write:** «قولوا ذلك صراحة».

## p1-m2-l1

- (line 90) "ثمن واحد يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج." **Write:** «ثمن واحد يدفعه
  طفلكم من نومه أو دراسته أو صداقاته أو مزاجه.»
- (line 102) "وافعلوا الشيء نفسه إذا كان طفلكم ينام نومًا سيئًا: ثمن يُدفع من النوم يكفي للسؤال."
  English: "a cost to sleep is enough to ask". **Write:** «وافعلوا الشيء نفسه إذا كان طفلكم ينام
  نومًا سيئًا: فالضرر الذي يلحق بنومه يكفي للسؤال.»
- Minor: (line 61) "ضعوا علامة عند كل كلمة سارت جيدًا مع طفلكم اليوم." A word does not "go
  well". **Write:** «ضعوا علامة عند كل واحد من الثلاثة كان جيدًا عند طفلكم اليوم.»
- Minor: (line 48) "من سن 6 سنوات". **Write:** «من سن السادسة».
- Minor: (line 46) "بحثنا عن نصيحة وطنية من إيران ولم نجد." **Write:** «بحثنا عن نصيحة وطنية من
  إيران فلم نجد أيّ نصيحة.»
- Minor: (lines 22, 30, 32, 50, 85) «لا يزيد عن» is common; careful usage is «لا يزيد على».

## p1-m2-l2

- (line 113) "أيّ ثمن يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج يكفي لتسألوا طبيب ابنكم
  المراهق." **Write:** «إذا تضرّر نوم ابنكم المراهق أو دراسته أو صداقاته أو مزاجه، فهذا يكفي
  لتسألوا طبيبه.»
- (line 16) "إلى لا أحد منهما، لأن الارتباط صغير في المتوسط." Not grammatical Arabic. **Write:**
  «لا إلى هذا ولا إلى تلك، لأن الارتباط صغير في المتوسط.»
- (line 96) "العلامتين معًا، لأن…" The answers to «ماذا ترون؟» are nominative («لا علامة»,
  «علامة واحدة»). **Write:** «العلامتان معًا، لأن المراهق الذي لا يستطيع التوقف لا بد أنه يفقد
  شيئًا من نومه أيضًا.»
- (line 4) "ثم تحقّقوا من علامتين عند ابنكم المراهق أنتم." The final «أنتم» is not Arabic word
  order. English: "in your own teenager". **Write:** «ثم تحقّقوا من علامتين عند ابنكم المراهق
  نفسه.»
- Minor: (line 58) "ونأخذ نقطتَي تحقّق من النشرة الإرشادية". **Write:** «ونأخذ من النشرة
  الإرشادية للجمعية الأمريكية لعلم النفس (2023) أمرين نتحقّق منهما.»
- Minor: (line 101) "ما الشيء الواحد الذي كان سيغيّره في هاتفه". **Write:** «تسألونه ما الشيء
  الواحد الذي يودّ أن يغيّره في هاتفه.»
- Minor: (line 67) "ونومي أنا أيضًا". **Write:** «سأنظر هذا الأسبوع إلى النوم في بيتنا، ومنه نومي
  أنا.»
- Minor: «ابنكم المراهق» for "your teenager" is the accepted generic masculine; at its first use
  (line 5) «ابنكم أو ابنتكم المراهقة» would include daughters, as the guess question does.

## p1-m2-l3

- (line 32) "(صفحات عام 2026، واسمها بالإنجليزية 5 Cs)". In a right-to-left line, a digit after
  Arabic letters is placed as an Arabic number, so "5 Cs" is displayed as "Cs 5". Start the Latin
  run with a letter. **Write:** «(صفحات عام 2026، واسمها بالإنجليزية The 5 Cs)».
- (line 15) "«بنت مع صديقة، لم تتكلم، بكت حين انتهت.»" Without vowels «بنت» is read as "a girl",
  and "built" is lost. **Write:** «كانت تبني مع صديقة، لم تتكلم، بكت حين انتهت.»
- (line 100) "والعجز عن النوم من دون شاشة ثمن يُدفع من النوم". **Write:** «والعجز عن النوم من دون
  شاشة ثمن يدفعه طفلكم من نومه، وسؤال الطبيب لا يحتاج إلى انتظار: اقرؤوا «اطلب المساعدة» أدناه.»
- (line 115) "قد يُظهر جواب في ورقتكم ثمنًا يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج."
  **Write:** «قد يُظهر جواب في ورقتكم أن نوم طفلكم أو دراسته أو صداقاته أو مزاجه قد تضرّر. وهذا
  يكفي لتسألوا طبيبه.»
- Minor: (lines 58, 78) "دون 6 سنوات تقريبًا" / "من نحو 6 سنوات". **Write:** «دون السادسة
  تقريبًا» / «من نحو السادسة».

## p1-m3-l1

- Minor: (line 18) "قريبًا من عدد التي خمّنت أقل منه". **Write:** «قريبًا من عدد تلك التي خمّنت أقل
  منه.»
- Minor: (line 52) "حيث كان الوالدان يستخدمان الأجهزة أكثر" uses «حيث» for "where" in the sense of
  "in cases where". **Write:** «وحين كان الوالدان يستخدمان الأجهزة أكثر في حضور الطفل، …»
- Minor: (line 54) "أكثر عرضة لأن يكون لديهم هم ما تسمّيه الدراسات". **Write:** «كانوا أكثر عرضة
  لأن يظهر عندهم هم أيضًا ما تسمّيه الدراسات «استخدامًا إشكاليًا للوسائط».»

## p1-m3-l2

- (line 69) "«هذه رسالة للكبار. ستأخذ دقيقتين.»" English: "This is a message for an adult." «رسالة
  للكبار» is how Arabic labels adults-only content, which is the opposite of what the parent means.
  **Write:** «هذه رسالة في أمر من أمور الكبار. ستأخذ دقيقتين.»
- Minor: (line 22) "قال للينا أن توقف لعبتها" and (line 65) "الطفل يُقال له أن يتوقف" are calques.
  **Write:** «طلب من لينا أن توقف لعبتها» / «نرى أن الطفل يُطلب منه أن يتوقف مرات كثيرة في اليوم».
- Minor: (line 75) "لائموا الكلمات مع العمر." **Write:** «اختاروا كلمات تناسب العمر.»
- Minor: (line 12) "أي ردّ هو الأرجح أن ينفع؟" **Write:** «أيّ ردّ يُرجَّح أن ينفع أكثر من غيره؟»

## p1-m3-l3

- Minor: (line 34) "وقولوا لذلك الشخص أن يتصل لا أن يكتب". **Write:** «واطلبوا من ذلك الشخص أن يتصل
  لا أن يكتب.»

## p1-m4-l1

- (line 69) "«أرسمنا جميعًا، وأبدأ بنفسي.»" Without vowels this is first read as «أَرَسَمْنا؟»,
  "did we draw?". English: "I am drawing all of us, and I start with me." **Write:** «أرسم كل من في
  البيت، وأبدأ بنفسي.»
- Minor: (line 22) "يكتب واجباته". **Write:** «يحلّ واجباته».
- Minor: (line 67) "«لن تكتبوا هاتفي في هذه.»" **Write:** «لن تكتبوا هاتفي في هذه الورقة.»
- Minor: (line 113) "فاتركوا هاتفها خارج الصفحة الآن". English: "for now". **Write:** «فاتركوا
  هاتفها خارج الصفحة في الوقت الحالي.»

## p1-m4-l2

- (line 121) "إذا أظهرت الصفحة ثمنًا يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج." **Write:**
  «لا تنتظروا حتى تنتهي الأيام السبعة إذا أظهرت الصفحة أن نوم طفلكم أو دراسته أو صداقاته أو مزاجه
  قد تضرّر. ثمن واحد يكفي لتسألوا طبيبه.»
- Minor: (line 110) "…من تلقاء نفسه، وسنرى ذلك." «وسنرى» often means "we'll see" in doubt.
  English: "you will see". **Write:** «تدوين كل شيء سيخفض وقت الشاشة عندنا من تلقاء نفسه، سترى.»

## p1-m4-l3

- (line 134) "أيّ ثمن يُدفع من النوم أو المدرسة أو الأصدقاء أو المزاج يكفي لتسألوا طبيب طفلكم،
  وكذلك الطفل الذي لا يستطيع التوقف في كثير من الأحيان." **Write:** «إذا تضرّر نوم طفلكم أو دراسته
  أو صداقاته أو مزاجه، فهذا يكفي لتسألوا طبيبه، وكذلك إذا كان كثيرًا ما يعجز عن التوقف. لا حاجة
  إلى أن تنتظروا.»
- (line 3) "عدّوا رقميكم من جديد، واختاروا لحظة واحدة". «عدّ» counts things, not numbers.
  **Write:** title «سجّلوا رقميكم من جديد، واختاروا لحظة واحدة»; (line 5) goal «تسجيل مقياسيكم من
  جديد، واختيار لحظة واحدة محاطة بدائرة في خريطتكم تأخذونها إلى الدورة التالية.»; (line 79) «سجّلوا
  المقياسين للأيام السبعة الأخيرة. اكتبوهما مع التاريخ.»
- (line 12) "تعدّون رقميكم من جديد الليلة، ولم يتحرّكا." Numbers do not "move" in Arabic.
  **Write:** «تسجّلون رقميكم من جديد الليلة، فتجدونهما لم يتغيّرا. ماذا يقول لكم ذلك؟»; and (line
  85) «لم يتغيّر رقماي، أو ارتفع أحدهما».
- Minor: (line 32) "سمّيتم ثلاث لحظات قاطع فيها هاتفكم." «قاطع» needs its object. **Write:**
  «سمّيتم ثلاث لحظات قاطع فيها هاتفكم وقتكم مع طفلكم.»
- Minor: (line 115) "«ليس الآن، عندي شغل.»" «شغل» leans to dialect. **Write:** «ليس الآن، عندي عمل.
  سآتي إليك قريبًا.»
- Minor: (line 54) "وتبنون روتينًا للختام". **Write:** «وتبنون روتينًا لإنهاء وقت الشاشة».

## For the site (outside this repository)

- The notice sheet says «أستمر / أعدّل / أتوقف» (first person singular), and the challenge tracker
  says «نحافظ عليه / نعدّله / نجرّب شيئًا آخر». The lessons follow the notice sheet, which is
  right for the course. The two printables could share one set.
- The goal label `lesson.goal` is «في نهاية الدرس تستطيع:» (singular), while the course goals
  address the reader in the plural («طفلكم»). «تستطيعون:» would match.

## Translator's questions

- **"feed" as «شريط المحتوى».** Keep. There is no settled Arabic word (apps use «الصفحة الرئيسية»,
  «آخر الأخبار», «لك»), and the lesson defines the term at its first use (m1-l1, line 28). It is
  used the same way in every lesson.
- **"as an LGBTQ+ teenager" as «من مجتمع الميم».** Keep. It is the neutral term of Arabic media and
  keeps the whole group. Do not use «المثليين» (it drops part of the group) or any pejorative word,
  and do not add "LGBTQ+" in Latin: in a right-to-left line the "+" moves to the wrong side, and it
  would be stray English. The fact stays: «أو حين يكون المراهق من مجتمع الميم».
- **The "5 Cs" as «العناصر الخمسة لاستخدام الوسائط (5 Cs)»; «الإزاحة»; «الحوار».** Keep the Arabic
  names. The five C's cannot survive in Arabic, and the lesson turns each one into a question, so
  «العناصر الخمسة» is enough. Fix only the display of the Latin name (see m2-l3, line 32: «The 5
  Cs»). «الإزاحة» is the research term ("displacement") and the table explains it with «ما الذي حلّت
  هذه الساعة محلّه؟», so it can stay. «الحوار» is the right choice: «التواصل» would clash with
  «وسائل التواصل الاجتماعي».
- **Ages "under 1", "under 2" written as words.** Correct. Arabic expresses one and two by the
  noun itself («سنة», «سنتين»); «1 سنة» and «2 سنتين» are wrong. Digits from 3 up, and digits in
  ranges («من 2 إلى 4 سنوات»), as the translation already does.
- **"a series ends" as «تنتهي حلقة من مسلسل».** Keep. It still marks the stopping point, and it is
  clearer than the English: the end of an episode is the place to stop, and the next one starts by
  itself.
- **«أيّ ثمن يُدفع من النوم…».** Arabic needs a change, but a smaller one than French and Spanish.
  «دفع الثمن من صحته» is native, so «ثمن» can stay as the concept («بأي ثمن؟», «ثمن واحد يكفي»).
  The rule sentence itself must name the child and say «دراسته» for "school". Write it everywhere
  as «إذا تضرّر نوم طفلكم أو دراسته أو صداقاته أو مزاجه، فهذا يكفي لتسألوا طبيبه.» Each place is
  listed above.
- **Goals as verbal nouns after «في نهاية الدرس تستطيع:».** Keep. «تستطيع تسميةَ…» is correct
  Arabic, and the verbal noun also reads well under the course page's «ماذا ستتعلّم». The label
  is singular and the goals say «طفلكم». That is a site label to change, not the goals (see "For
  the site").
- **Western digits and ٪.** Correct, as the site uses them («{percent}٪»). The decimal point
  (0.4٪) and the group comma (355,358) are what the site's number format gives for Arabic with
  Western digits. Times with a colon (19:40) match the site («19:00-20:00»).
- **Latin names inside Arabic lines.** Keep Latin only where needed: «Find A Helpline» in the fixed
  sentence, «DSM-5», and the name of the 5 Cs. A Latin run that starts with a letter displays
  correctly («DSM-5» does). One that starts with a digit or ends with "+" does not, so start it
  with a letter («The 5 Cs») and avoid a trailing sign.
