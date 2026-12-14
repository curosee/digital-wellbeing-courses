# s3: language check ar, round 1

Checked: `translations/ar/s3/course.yml` and the 12 lessons, each beside its English. I compared the fixed
sentences under `## Get help` with `docs/help-wording.md` by tool (exact line match, `grep -xF`). The
danger sentence and the sentence for an adult about themselves each appear once, in that order, in all
12 lessons, as in the English. `s3-m4-l1` opens with `## Get help` before the guess, as the English
does. Its own block has four short sentences, all complete and in the English order. There is no digit
under any `## Get help` (the only digits are in link paths). Footnote marks: the same marks in the same
order in every lesson. Numbers: all match. Some are written as words in Arabic ("day 7" as «اليوم السابع»,
121,000 as «121 ألف»).

People: ليث 31 with the same job as in the Arabic s2 («متجر كبير للمواد الغذائية»). آدم 24 is a man.
مايا 22 is a woman and a student. لينا 19 lives with her parents. علي 27 is a man, the third flatmate. Maya's
manager is still «مديرتها» (سلمى of s2), and no «سام» appears. نادية, هناء, إيناس (a woman), كريم and رشا (a
woman) each name one person. None of the s3 names means someone else in the Arabic s1 or s2. No name is
joined to a word for a relative. Links: every link title equals the Arabic title of its target, and the
course title «حافظوا على تغييراتكم» equals the one in the Arabic `s2-m4-l3`. Terms: «الإبقاء / التعديل /
التخلّي», «تعثّر», «الرجوع إلى النمط القديم», «عدت», «قائم / توقّف», «كاملة / مخفّفة / استئناف», «يستحق / لا
فرق / كلّفني» and «إشارة» are used the same way in every lesson, table, plan line and check question. The
one term that breaks is "routine" (see Global 2). The binge-eating study names what the source card names
(«نوبات أكل بشراهة», women who binge ate and did not purge), not bulimia. The APA sentence (`s3-m2-l2`
line 48) makes the chatbots' ability limited and unpredictable («وتصف قدرتها ... بأنها محدودة ولا يمكن
توقّعها»), as the English does.

`node scripts/check.mjs --course s3 --translations`: 0 errors, 0 warnings, 14 notes, all
`card.abstract-cited` on English files. No line about `ar`.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | «من قبل» for "already"; "feel low" as «تشعرون بالحزن»; «تتّسعان» for "fit" |
| s3-m1-l1 | fail | Doctor rule «صداقاتكم»; "routine" as «العادة» in the definition of "stands" |
| s3-m1-l2 | fail | Doctor rule; "from worse to clearly better" became «بين الأسوأ» (the worst) |
| s3-m1-l3 | fail | Doctor rule; «التغييرات القائمة في قائمتكم» (list/stands clash) |
| s3-m2-l1 | fail | Doctor rule (also in the body); "fair way to cope" as «طريقة عادلة»; "feel low" as «بالحزن» |
| s3-m2-l2 | fail | Doctor rule; «تتحدّثون إليه» points to the person, not the chatbot; «صديقته» can read as "girlfriend" |
| s3-m2-l3 | fail | Doctor rule only |
| s3-m3-l1 | fail | Doctor rule; "routine" as «العادة» in the definition of a return; «ضعيف» / «كسول» give the reader a gender |
| s3-m3-l2 | fail | Doctor rule; "night routine" as «عادتها الليلية» |
| s3-m3-l3 | fail | Doctor rule; "a routine stands" as «تكون العادة قائمة» |
| s3-m4-l1 | fail | Doctor rule; "checks your phone" as «يراقب» in `## Get help` |
| s3-m4-l2 | fail | Doctor rule only |
| s3-m4-l3 | fail | Doctor rule; "routine" as «العادة» in the count rule |

## Global 1: the doctor rule

**Ruling: «علاقاتكم», in all 13 places.** The English of s3 says "relationships" in all 13 places. The
Arabic copied «صداقاتكم» ("friendships") from the Arabic s1 and s2, where the English says "friends" and
"friendships". "Friendships" says less than the English. It leaves out a partner and the family, and this
course names control by a partner. As in the French check, s3 follows its own English.

**Write**, in every lesson: «إذا تضرّر نومكم أو عملكم أو دراستكم أو علاقاتكم أو مزاجكم، فهذا يكفي لتسألوا
طبيبًا». In the sentences built differently, change only that word: «يضرّ بنومكم أو عملكم أو دراستكم أو
علاقاتكم أو مزاجكم».

Places: s3-m1-l1:123, s3-m1-l2:113, s3-m1-l3:111, s3-m2-l1:68 and 119, s3-m2-l2:109, s3-m2-l3:107,
s3-m3-l1:119, s3-m3-l2:110, s3-m3-l3:118, s3-m4-l1:76, s3-m4-l2:109, s3-m4-l3:124.

The rest of each doctor sentence is an instruction, with no time or number of signs before asking.
`s3-m4-l3` keeps "now, and do not wait for a date on your paper".

## Global 2: "routine" and "habit"

The English keeps two words apart. A **routine** is a change made on purpose (the phone outside the
bedroom). A **habit**, or **the old pattern**, is what the change works against. The Arabic gives both as
«عادة». The two meet in the definitions of "stands" (`s3-m1-l1` line 58) and of a return to the old pattern
(`s3-m3-l1` line 25): «الرجوع إلى النمط القديم ... أو التزمتم بالعادة في أقل من أربعة أيام». There the reader
cannot tell the kept «عادة» from the old one. The Arabic catalogue already says «روتين» for "routine" (the
p1 title «روتين واحد بلا هاتفكم», the p2 course title, t1). Use «روتين» in all 15 places where the English
says routine, and keep «عادة» for "habit". «روتين» is masculine, so the pronouns change with it
(«التزمتم به»). Each corrected sentence is under its lesson.

## Rulings on the translator's open points

- **«صداقاتكم»: change it to «علاقاتكم»** (Global 1).
- **«يراقب» for "checks your phone" (`s3-m4-l1` line 12): change it.** «يراقب» means "monitors" or "keeps
  under watch". That is ongoing surveillance, which says more than "checks". The same lesson already says
  «يطّلع على» for "looks into" (line 66) and «اطّلاعًا على هاتف بالغ آخر» for "checking another adult's
  phone" (line 106). Use the same verb (corrected sentence below). «يفتّش» stays ruled out.
- **«ابنة خالتها» for Ines: keep it.** Arabic has no word for a female cousin that names no side of the
  family. «قريبتها» names no side, but it also drops "cousin", so it says less than the English. Nothing
  in the course needs the side, and nothing contradicts it.
- **«صنّفوا استخدامكم» for `s1-m1-l2` inside a sentence: acceptable.** The English shortens it too ("sorting
  your use"), and the shortened title is the start of the real one. Minor: write «درس» before it, as
  `s3-m1-l3` does.
- **The limit screen and the "more time" button: faithful, keep them.** «شاشة الحدّ» and «زر الوقت
  الإضافي» / «يطلب وقتًا إضافيًا» describe without naming. They match the Arabic s2-m2-l1 («الزر الذي يعطيه
  وقتًا إضافيًا»).

## course.yml

- (line 4) "الذين غيّروا من قبل شيئًا". English: "who have already changed something". «من قبل» is the
  reading an earlier Arabic check ruled out for "already": it can also be read as «مِن قِبَل» ("by").
  **Write:** «دورة ثالثة للبالغين الذين سبق أن غيّروا شيئًا في استخدامهم للشاشات.»
- (line 4) "حين تشعرون بالحزن أو بالوحدة". English: "when you feel low or alone". Low mood is not sadness.
  **Write:** «وتنظرون في ما تغطّيه جلسة طويلة حين تكونون في حالة نفسية سيئة أو تشعرون بالوحدة».
- (line 4) "وتتّسعان في أسبوع مهمّتها ذات الأيام السبعة". English: "fit in the week of its seven-day task".
  «اتّسع» means "to widen" or "to have room for", so the sentence says the tasks widen in the week.
  **Write:** «وفي كل وحدة، تأخذ المهمّتان الأوليان بضع دقائق، وتجدان مكانهما في أسبوع مهمّتها ذات الأيام
  السبعة.»

## s3-m1-l1

- (line 123) Doctor rule. See Global 1.
- (line 58) "وكذلك العادة الثابتة ... أو إذا التزمتم بالعادة في أربعة أيام". English: "So is a routine ... if
  you kept the routine". See Global 2. **Write:** «وكذلك الروتين، مثل إبقاء الهاتف خارج غرفة النوم في
  الليل. في هذه الدورة، يبقى التغيير قائمًا إذا كان الإعداد مفعّلًا اليوم، أو إذا التزمتم بالروتين في أربعة
  أيام على الأقل من الأيام السبعة الأخيرة.»
- (line 50) **Write:** «لم نجد تجربة اختبرت هل يمنع إعداد واحد أو روتين واحد، إذا بقيا في مكانهما، الرجوع
  إلى ما كان.»
- (line 79) **Write:** «يكون قائمًا إذا كان الإعداد مفعّلًا اليوم، أو إذا التزمتم بالروتين في أربعة أيام على
  الأقل من الأيام السبعة الأخيرة.»
- (lines 103 to 105) **Write:** «في ورقتكم روتين مكتوب هكذا: «لا هاتف في أوقات الطعام، التزمت به في ثلاثة
  أيام من السبعة الأخيرة.» بماذا تعلّمونه؟», with the options «لأنكم ما زلتم تنوون الالتزام به» and
  «تتركونه خارج القائمة، لأنه لم يكن إعدادًا قط».
- (line 108) **Write:** «قاعدة هذه الدورة أربعة أيام من سبعة، فالروتين اليوم يُعدّ متوقّفًا.»
- (line 119) "أيّ إعداداتكم وعاداتكم". **Write:** «في تجربتين ارتفع وقت الهاتف من جديد بعد انتهاء
  البرنامج، فعدّوا ما بقي في مكانه من إعداداتكم ومن روتينكم قبل أن تغيّروا أي شيء.»
- (line 70) "وتتّسعان في أسبوع مهمّتها". See course.yml. **Write:** «والمهمّتان الأوليان في كل وحدة
  تأخذان بضع دقائق، وتجدان مكانهما في أسبوع مهمّتها ذات الأيام السبعة.»
- Minor: (line 44) "أن يُبقوا وقتهم على الهاتف عند ساعتين". English: "keep their phone time to two hours"
  (at most). «عند ساعتين» reads as exactly two hours. **Write:** «طُلب من بعضهم ألّا يتجاوز وقتهم على
  الهاتف ساعتين في اليوم لثلاثة أسابيع».
- Minor: (line 84, also s3-m4-l3 line 42) "0 تعني لا أبدًا". English: "0 means not at all". **Write:** «هنا
  0 تعني لا ثقة إطلاقًا، و10 تعني ثقة تامة.» (No adjective, so the reader is given no gender.)
- Minor: (line 123) "لا تحتاجون إلى علامة ثانية". In this course «علامة» is a tick. The s1 and s2 sentence
  uses it, but here a reader may read "a second tick". **Write:** «لا تحتاجون إلى إشارة ثانية».

## s3-m1-l2

- (line 113) Doctor rule. See Global 1.
- (line 28) "تراوحت نتائج التجارب المنفردة بين الأسوأ والأفضل بوضوح". English: "single trials ranged from
  worse to clearly better". With the article, «الأسوأ» means "the worst", which makes the claim stronger.
  **Write:** «وفي الثاني، تراوحت نتائج التجارب المنفردة بين حال أسوأ وتحسّن واضح.»

The sentences about staying reachable (lines 60, 74, 101 and 105) are complete and in the English order.

## s3-m1-l3

- (line 111) Doctor rule. See Global 1.
- (line 68) "خذوا التغييرات القائمة في قائمتكم من الدرس الأول". English: "Take the changes that stand on your
  list". «القائمة في قائمتكم» puts «قائمة» (stands) next to «قائمة» (list), so it reads as "the list
  changes in your list". **Write:** «خذوا من قائمتكم في الدرس الأول التغييرات التي ما زالت قائمة، والانقطاع
  أو التقليل الذي اخترتموه في الدرس السابق.»
- Minor: (line 60) "ويكتب أنه يسقط بعد المناوبات المتأخرة". English: "notes that it fails". The course word
  for holding is «صمد». **Write:** «ويكتب أنه لا يصمد بعد المناوبات المتأخرة.»

## s3-m2-l1

- (lines 68 and 119) Doctor rule, in the body and under `## Get help`. See Global 1. **Write** (line 68):
  «إذا كان الشعور الذي تجدونه يضرّ بنومكم أو عملكم أو دراستكم أو علاقاتكم أو مزاجكم، فخذوه إلى طبيب.»
- (lines 4, 58, 98) "طريقة عادلة للتعامل مع الشعور". English: "a fair way to cope". «عادلة» means "just" or
  "equitable", not "acceptable". **Write** (line 58): «يوم الجمعة كانت الأجوبة الثلاثة «نعم»، وكانت الشاشة
  طريقة مقبولة للتعامل مع الشعور.» Line 4: «ثلاثة أسئلة تميّز طريقة مقبولة للتعامل مع الشعور من غطاء له.»
  Line 98: «طريقة مقبولة للتعامل مع الشعور: اختارها، وانتهت، وكانت طريقة واحدة بين عدّة.»
- (line 30) "أم أن الذين يشعرون بالحزن يلجؤون إليه أكثر". English: "people who feel low". Low mood is not
  sadness, and the same sentence has just said «انخفاض المزاج». **Write:** «أم أن الذين يكون مزاجهم
  منخفضًا يلجؤون إليه أكثر.»
- Minor: (line 34) "السؤالان الأولان من [صنّفوا استخدامكم] في الدورة الأولى". **Write:** «السؤالان الأولان
  من درس [صنّفوا استخدامكم] في الدورة الأولى».
- Minor: (line 64) Hana's word is the adjective «وحيدة». The five words of the plan (line 84) and the
  card in `s3-m2-l3` use nouns («وحدة», «بالوحدة»). Line 64 can keep the adjective because it is her own
  line. See `s3-m2-l3` for the instruction.

## s3-m2-l2

- (line 109) Doctor rule. See Global 1.
- (line 54) "أن يعرف شخص واحد في حياتكم أنكم تتحدّثون إليه". English: "one person in your life knows that
  you talk to it". «إليه» takes «شخص واحد» as its antecedent, so the sentence says that the person knows
  you talk to them. **Write:** «ونحن نذهب أبعد: أن يعرف شخص واحد في حياتكم أنكم تتحدّثون إلى روبوت محادثة.»
- (line 58) "يكتب كريم إلى رشا، صديقته من العمل". English: "Rosa, a friend from work". After a man's name,
  «صديقته» is often read as "his girlfriend", a relationship the English does not give. **Write:** «يكتب
  كريم إلى رشا، وهي صديقة له من العمل:»
- (line 34) "والأخيرتان من مراقبة أشخاص اختاروا استخدامهم بأنفسهم فقط". English: "The last two only
  observed people who chose their own use". At the end of the sentence, «فقط» attaches to «بأنفسهم», and
  the point about study design is lost. **Write:** «ثلاث أوراق. النتيجتان الأوليان من تجارب. أما الأخيرتان
  فاكتفتا بمراقبة أشخاص اختاروا استخدامهم بأنفسهم.»
- Minor: (line 85) "وجدت دراسة أنه جيد كشخص". «كشخص» reads as "good, as a person". **Write:** «إذن تستطيع
  أن تعتمد عليه. وجدت دراسة أنه يعادل شخصًا.»

The safety sentences are complete and are instructions. «وأفكار إيذاء أنفسكم تذهب دائمًا إلى شخص، اليوم»
(line 67) has no condition, and «روبوت المحادثة ليس المكان الذي تأخذون إليه أزمة» (line 111) keeps its
three people.

## s3-m2-l3

- (line 107) Doctor rule. See Global 1.
- Minor: (line 64) "اكتبوا «حين أشعر بـ» والكلمة". With the noun form the word needs the article
  («بالوحدة», «بالغضب»), and a reader who found an adjective («وحيدة») cannot fill the slot. **Write:** «في
  أعلاها، اكتبوا «حين أشعر بـ» ثم الشعور الذي وجدتموه في الدرس الأول من هذه الوحدة، مثل «حين أشعر بالوحدة»
  أو «حين أشعر بالغضب».»

## s3-m3-l1

- (line 119) Doctor rule. See Global 1.
- (line 25) "الإعداد مطفأ، أو التزمتم بالعادة في أقل من أربعة أيام". English: "or the routine was kept on
  fewer than four". See Global 2. In the Arabic definition, the old pattern and the kept routine are now the
  same word. **Write:** «الإعداد مطفأ، أو التزمتم بالروتين في أقل من أربعة أيام من الأيام السبعة الأخيرة.»
- (lines 92, 95, 97) **Write:** «روتينكم هو «لا هاتف في أوقات الطعام». هذا الأسبوع التزمتم به في خمسة
  أيام، وأكلتم والهاتف معكم في يومين.», «تغييرًا توقّف، لأن الروتين يجب أن يصمد كل يوم.», «خمسة أيام من سبعة
  فوق الحدّ الفاصل، وهو أربعة، فالروتين قائم.» Each right answer still follows from the lesson.
- (line 84) "بكلمات مثل «ضعيف» أو «كسول»". The plan line is in the reader's own voice, and masculine
  adjectives give the reader a gender. **Write:** «**If:** تتحوّل أسطري إلى حكم عليّ، بكلمات مثل «ضعف» أو
  «كسل»»
- (line 33) "تابعت دراسة نُشرت عام 1994 50 امرأة". Two numbers stand side by side ("1994 50"), and in a
  right-to-left line they can display as one figure. **Write:** «تابعت دراسة نُشرت عام 1994 خمسين امرأة
  كنّ يمررن بنوبات أكل بشراهة.»
- Minor: (line 65) "أو روتينًا تغيّر". Once «روتين» is the course word for a change made on purpose, this
  schedule sense would clash with it. **Write:** «نتوقّع أن يكون أسبوعًا صعبًا، أو تغيّرًا في نظام أيامكم،
  مثل مناوبة جديدة أو سفر أو ضيوف في البيت.»
- Minor: (line 35) "لم يتنبّأ ... بالرجوع، مرة أخرى". **Write:** «وفي عام 2012، بين 203 أشخاص، لم يتنبّأ
  الشعور بالذنب ولوم النفس والثقة بعد التعثّر الأول بالرجوع، كما في الدراسة السابقة.»

## s3-m3-l2

- (line 110) Doctor rule. See Global 1.
- (line 12) "تريد لينا أن تخبر صديقة أن عادتها الليلية توقّفت". English: "her night routine has stopped". A
  habit that stops is good news, and a routine that stops is the slip. **Write:** «تريد لينا أن تخبر صديقة
  أن روتينها الليلي توقّف.»

## s3-m3-l3

- (line 118) Doctor rule. See Global 1.
- (line 48) "تكون العادة قائمة إذا التزمتم بها". English: "a routine stands". **Write:** «يكون الروتين
  قائمًا إذا التزمتم به في أربعة أيام على الأقل من الأيام السبعة الأخيرة.»
- (line 75) **Write:** «وإذا كان روتين قد صمد في بعض الأيام فقط، فاكتبوا ما الذي جمع بين تلك الأيام.»
- (line 96) "لكي تتّسع لنهاية يوم كهذا". English: "so that it fits at the end of a day like this one".
  «تتّسع لـ» says that the version has room for the end of the day, which is the wrong way round.
  **Write:** «ونسخة الاستئناف تأخذ نحو دقيقة، لكي تجد مكانها في نهاية يوم كهذا.»
- Minor: (line 48) "لكي يقف رقم اليوم بجانب رقمكم الأول". **Write:** «لكي يمكن أن يوضع رقم اليوم بجانب
  رقمكم الأول.»

## s3-m4-l1

- (line 12) "وإذا كان شريك حياتكم يراقب هاتفكم، فابحثوا عن المساعدة من هاتف أو حاسوب لا يراقبه". English:
  "If your partner checks your phone, look for help from a phone or computer they do not check". See
  rulings. **Write:** «وإذا كان شريك حياتكم يطّلع على هاتفكم، فابحثوا عن المساعدة من هاتف أو حاسوب لا
  يطّلع عليه، مثل هاتف صديق، حين يكون ذلك آمنًا.» The other three sentences of the block are complete and
  in the English order. «يراقب» stays at line 76, where the UN Women sign says "monitors".
- (line 76) Doctor rule. See Global 1.
- Minor: (line 46) "بين أنداد". «أنداد» can mean rivals. **Write:** «أما في البيت، بين متساوين، فخطوتان
  جديدتان».

## s3-m4-l2

- (line 109) Doctor rule. See Global 1.

## s3-m4-l3

- (line 124) Doctor rule. See Global 1.
- (line 37) "أو إذا التزمتم بالعادة في أربعة أيام". English: "if you kept the routine". **Write:** «يكون
  التغيير قائمًا إذا كان الإعداد مفعّلًا اليوم، أو إذا التزمتم بالروتين في أربعة أيام على الأقل من الأيام
  السبعة الأخيرة.»
- Minor: (line 84) "مدى جمال الأسبوع الأول". English: "How good the first week felt". **Write:** «كم كان
  شعورها جيدًا في الأسبوع الأول.»
- Minor: (line 95) "والسبب غير معروف". English: "cause unknown", meaning that nobody knows which causes
  which. **Write:** «ارتبط الاستخدام الأكثر بوحدة أكبر قليلًا، ولا يُعرف أيّهما سبّب الآخر.»
- Minor: (line 98) "لكي تكون البداية الجديدة نظيفة". A calque. **Write:** «لكي تبدؤوا بداية جديدة من أول
  الأسبوع.»
