# t1: language check ar, round 1

I checked the Arabic against the English lessons and `course.yml`, `docs/standard.md`,
`docs/help-wording.md`, the translation section of `docs/format.md`, the site's `messages/ar.json`
and the finished Arabic p1 (digits, times, thousands, the per cent sign). `node scripts/check.mjs
--course t1 --translations` gives 0 errors and 0 warnings, and no line about `ar` (its 5 notes are
`card.abstract-cited` on the English files).

**Safety, checked in all 15 lessons:**

- I compared the fixed sentences with a tool (`grep -F` with the strings of `docs/help-wording.md`).
  They match byte for byte, and they stand in the same lessons as in the English. The danger sentence
  and the teacher's sentence about a pupil are in all 15 lessons. The sentence for an adult about
  another adult is in `t1-m2-l1` only. The adult's own sentence is in `t1-m4-l2`, `t1-m4-l3` and
  `t1-m4-l4` only.
- `t1-m4-l1` opens with `## Get help`, as the English does. Its four sentences are all there, in the
  English order, and all are instructions: listen and let the pupil use their own words; ask
  nothing more, look at no phone or image, promise no secrecy; stay and send for the lead or the
  head; tell the lead at once, then write.
- The teacher's other duties are complete, in the English order, and none is softened:
  - no promise of secrecy: «ولا تعدوا بالكتمان», «ولا تعدوه بأن تُبقوا الأمر لأنفسكم»
  - no search of a phone: «لا تتصفّحوا هاتف أي تلميذ», «ولا تنظروا في أي هاتف»
  - the same day and at once: «في اليوم نفسه», «فورًا»
  - no investigating alone: «لا تتحرّوا الأمر بأنفسكم», «لا تحقّقوا بأنفسكم», «لا تستجوبوا التلميذ»
  - no deleting, and no asking the pupil to delete: «لا تحذفوها، ولا تطلبوا من التلميذ أن يحذفها»
  - the evening message: «فلا تحاولوا حلّ الأمر وحدكم تلك الليلة»
- The safeguarding lead is «الشخص المسؤول عن حماية الطفل» in all 64 places. These are the words of
  the fixed sentence. The one indefinite form, «لا يوجد شخص مسؤول عن حماية الطفل» (`t1-m4-l1`,
  line 74), is right there.

**Rulings on the translator's two open points:**

1. «لا تنسخوها ولو بلقطة شاشة» (`t1-m1-l3`, `t1-m3-l1`, `t1-m4-l1`): **accepted.** «ولو» means
   "even if only". The screenshot is the smallest case of the ban, so every other copy is still
   forbidden. "Forward", "keep" and "show" keep their own clauses in `t1-m1-l3` and `t1-m3-l1`, and
   "share" and "save" keep theirs in `t1-m4-l1`. Nothing is narrowed.
2. «ألّا يطلبوا أبدًا من طفل أن يُريهم إياها أو يرسلها» (`t1-m4-l1`): **not accepted as written.**
   It comes right after «يُريهم», so «يرسلها» reads as "send it to them". A teacher could then read
   "ask the pupil to forward it to the lead, or to anyone, as proof" as allowed. The English
   "share" covers that. One phrase fixes it (below).

**School words:**

- «أولياء الأمور» for parents: **accepted.** The English of t1 never says "parent or carer": it
  says "parent". In schools, «وليّ الأمر» is the usual word for whoever is responsible for a pupil,
  so the Arabic leaves nobody out. Where the English means the parents at home, the translator
  writes «الوالدين» or «أحد الوالدين», which also fits.
- «مدارس ما بعد المرحلة الابتدائية» (England, pupils aged 12 to 15) is true to the card
  (`goodyear-2025`: "secondary schools", Years 8 and 10). «مدارس المرحلة الوسطى من التعليم» (Norway)
  is true to the card (`abrahamsson-2024`: "middle schools"). Both are clear, and neither names one
  country's system.
- The rows (أ) to (د) are the same in the text, in every plan line and in every check question.
  Each right answer still follows (`t1-m1-l3` Q2: (أ); `t1-m3-l4`: (ب) and (ج)). The one
  exception is in the `t1-m1-l3` table, which writes «أ.» where the text writes «(أ)» (see Minor).
- The three choices are «أستمر / أعدّل / أتوقف» in all four experiment lessons, as on the site's
  sheet (`print.printables.noticeSheet.choices`).

**People:**

- Ines (إيناس) teaches 9-year-olds. Maya (مايا) and Ines are women teachers in two schools. Lina
  (لينا) is a woman, the lead of Maya's school, and is not the head. Maya's head is «المديرة».
- Dani (هاني) and Sam (سامر) are fathers. Nour (نور) is a mother. Omar (عمر) and Leo (ليث) are men.
  Sara (سارة) teaches 10-year-olds in Ines's school. Adam (آدم) teaches 16-year-olds.
- Every pupil's age is as in the English. Each name stands for one person, and no name is fused
  with a word for a relative.

**Form:**

- Western digits, «1,072» for thousands, «8:20» for times and «٪» for per cent, as in p1.
- Polite plural to parents in every scene. No dialect, no exclamation mark, no dash used as
  punctuation. The only Latin text is the Find A Helpline link and the URLs, at the ends of
  sentences.

The problems are below: a word that changes what is counted (row D and the message lessons), the
"share" clause, three grammar or spelling errors, two ambiguous phrases, and «التحرّش».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| t1-m1-l1 | fail | «التحرّش» reads as sexual harassment |
| t1-m1-l2 | pass | Minor only («كادت ... لا تتغيّر») |
| t1-m1-l3 | fail | Row D «رسالة من المدرسة» means "a message from the school" |
| t1-m2-l1 | pass | Minor only («من قبل» for "already") |
| t1-m2-l2 | fail | «تستطيعون أنتما الاثنان»: a plural verb with a dual pronoun |
| t1-m2-l3 | fail | «إذا كانت مدرستكم توافق على ما يُرسل» says the opposite of what is meant |
| t1-m2-l4 | pass | Minor only |
| t1-m3-l1 | pass | Minor only |
| t1-m3-l2 | pass | Minor only |
| t1-m3-l3 | pass | Minor only |
| t1-m3-l4 | pass | Minor only |
| t1-m4-l1 | fail | «أن يُريهم إياها أو يرسلها» does not clearly forbid forwarding |
| t1-m4-l2 | fail | Plan line «رسالة من المدرسة» leaves out messages from parents |
| t1-m4-l3 | fail | «واحضروا» (be present) for «وأحضروا» (bring); «رسالة من المدرسة» |
| t1-m4-l4 | fail | «رقم اليوم الثاني» reads as "the number of day 2"; «خمسة من قبل» |

## course.yml

- Minor: subtitle «والتزموا بقاعدة واحدة في الصف», and the same verb in goal 5, the m3 badge and
  the m3 challenge. English: "hold one class rule". «التزم بـ» first means "abide by it yourself".
  It is understood, but "keep applying it" is clearer. **Write:** «وثابروا على قاعدة واحدة في الصف»
  (and «المثابرة على قاعدة واحدة في الصف خمسة أيام دراسية» in goal 5). Change the lesson titles
  `t1-m3-l1` and `t1-m3-l4` the same way, if you change it here.

## t1-m1-l1

- (line 47) "التحرّش على الإنترنت". English: "Online harassment". In Arabic, «التحرّش» is read first
  as sexual harassment, so the figure seems to report a narrower outcome than the study measured.
  **Write:** «المضايقة على الإنترنت»
- Minor (line 112) "فالتلميذ يعرف النقاط من قبل". English: "The pupil already knows the points".
  «من قبل» is the "already" that earlier Arabic checks flagged. **Write:** «فالتلميذ يعرف النقاط أصلًا، وكذلك وليّ الأمر.»

## t1-m1-l2

- Minor (line 34) "وكادت متوسطات درجات الاختبارات لا تتغيّر." English: "Average test scores hardly
  changed." «كاد» followed by «لا» is the form careful writers avoid. **Write:** «ولم تكد متوسطات درجات الاختبارات تتغيّر.»
- Minor (line 99) "توقّفون تطبيق القاعدة الآن". English: "Stop enforcing the rule for now". Without
  vowels the reader stumbles. **Write:** «تُوقفون تطبيق القاعدة الآن، إلى أن تتّفق الدراسات فيما بينها.»

## t1-m1-l3

- (line 29) "| د. رسالة من المدرسة بعد الدوام |". English: "D. School message after hours". This
  means "a message *from* the school". Row D counts every message about school that reaches the
  teacher after hours, most of them from parents (`t1-m4-l2` opens on three of them). A teacher who
  reads this row would not count parents' messages. **Write:** «| (د) رسالة تخصّ المدرسة بعد الدوام |»
- (line 66) "فاكتبوا المكان أو الساعة، ولا تكتبوا أبدًا من." English: "write the place or the
  hour, never who". «من» at the end of a sentence reads as a broken preposition. **Write:** «فاكتبوا المكان أو الساعة، ولا تكتبوا أبدًا اسم أحد.»
- Minor (lines 26 to 29) The table writes «أ.» to «د.», and the text writes «(أ)» to «(د)».
  **Write:** «(أ) جهاز أوقف التدريس», «(ب) وليّ أمر فتح موضوع الشاشات», «(ج) خلاف بدأ في دردشة أو لعبة», «(د) رسالة تخصّ المدرسة بعد الدوام».
- Minor (line 53) "حين بقيت سرًّا". English: "when it stayed private". **Write:** «حين بقيت لصاحبها وحده»

## t1-m2-l1

- Minor (lines 4, 15, 18, 29, 36, 73, 80) «من قبل» for "already" (for example, "ماذا جرّبتم من
  قبل؟"). It is understood at the end of a sentence, but it is the word that earlier checks flagged.
  **Write:** «ماذا جرّبتم حتى الآن؟» in lines 29, 73 and 80. In line 4, «وليّ الأمر القلق سمع النصائح على الأرجح.». In line 15, «وسؤالًا عمّا جرّبته حتى الآن.». In line 18, «وما جرّبته حتى الآن يُريكم أين يمكن أن يناسب عرضٌ واحد.». In line 36, «سمعت نور ذلك كله، فأغلقت الموضوع.»

## t1-m2-l2

- (line 18) "فشيء تستطيعون أنتما الاثنان الاتفاق عليه فورًا." English: "something you can both
  agree on at once". This puts a plural verb with a dual pronoun, which is wrong, and «أنتما» does not
  fit a reader addressed in the plural. **Write:** «أما الهدف الذي تشتركون فيه فشيء تستطيعون أنتم ووليّ الأمر الاتفاق عليه فورًا.»

## t1-m2-l3

- (lines 35 and 68) "وإذا كانت مدرستكم توافق على ما يُرسل إلى البيت، فاستأذنوا أولًا." English: "If
  your school approves what goes home, ask first." The Arabic says "if your school agrees with what
  is sent home", which makes the request for permission pointless. **Write:** «وإذا كانت مدرستكم تشترط الموافقة على ما يُرسل إلى البيت، فاستأذنوا أولًا.» (line 35) and «إذا كانت مدرستكم تشترط الموافقة على ما يُرسل إلى البيت، فأروه للشخص المسؤول عن ذلك الآن.» (line 68)
- Minor (line 18) "أن الورقة رُئيت". **Write:** «أن أحدًا رأى الورقة»
- Minor (line 30) "ونحن ننصح بإضافة الاثنين". English: "We would add both". «ننصح» reads more
  firmly than the English view. **Write:** «ونحن نقترح إضافة الاثنين»

## t1-m2-l4

- Minor (line 75) "ينادي تلميذ باسم زميل له". English: "calls out the name of a classmate".
  **Write:** «يصيح تلميذ باسم زميل له "لم يفعلها".»
- Minor (line 78) "«لا نقول من.»" English: "We do not say who." **Write:** «لا نذكر أسماء. كل قصاصة تدخل مطويّة»
- Minor (line 48) "عائلة شعرت بأنها موضع حكم". English: "a family that felt judged". **Write:** «عائلة شعرت بأنها موضع لوم»

## t1-m3-l1

- Minor (line 26) "قاعدة صفّكم تعيش داخلها." English: "Your class rule lives inside it." This is a
  literal rendering. **Write:** «قاعدة صفّكم تقع ضمنها.»
- Minor (title) See course.yml: «ضعوا قاعدة للصف وثابروا عليها».

## t1-m3-l2

- Minor (line 65) "لذلك ننصح بألّا تُلصَق مقالة تلميذ". English: "So we would not paste". **Write:**
  «لذلك لا نُلصق نحن مقالة تلميذ في أداة لم توافق عليها المدرسة.»

## t1-m3-l3

- Minor (line 22) "ثلاث قصاصات فقط كانت عليها دائرة." English: "Three slips had a circle." «فقط»
  adds a judgement that the English leaves to the reader. **Write:** «وكانت على ثلاث قصاصات دائرة.»
- Minor (line 34) "ونحن ننصح بأن يُختم الأسبوع". English: "We would end the week". **Write:** «ونحن نقترح أن يُختم الأسبوع»
- Minor (line 103) "جولة يشارك فيها التلاميذ أمسية جميلة واحدة". This is a calque of "share".
  **Write:** «جولة يحكي فيها كل تلميذ عن أمسية جميلة واحدة من الأسبوع.»

## t1-m3-l4

- Minor (lines 47 and 91) "تعرف السبب من قبل" and "يعرف سببًا من قبل". English: "may already know". **Write:**
  «وقد تكون المدرسة تعرف السبب أصلًا.» and «وقد يكون الشخص المسؤول عن حماية الطفل يعرف سببًا أصلًا، مثل مرض أحد الوالدين.»

## t1-m4-l1

- (line 68) "وألّا يطلبوا أبدًا من طفل أن يُريهم إياها أو يرسلها." English: "and never to ask a
  child to share it". Because of «يُريهم», the verb «يرسلها» reads as "send it to them". Asking the
  pupil to forward it to the lead or to anyone else, "as proof", is no longer clearly forbidden.
  **Write:** «وألّا يطلبوا أبدًا من طفل أن يُريهم إياها أو يرسلها أو يعيد إرسالها إلى أي أحد.»
- Minor (lines 20 and 30) "يقول تلميذ عابرًا". English: "A classmate says in passing". «عابرًا»
  reads as "while walking past", and the classmate becomes any pupil. **Write:** «يقول زميل لها في الصف عَرَضًا» (line 20) and «والآن يقول زميل لها عَرَضًا» (line 30).
- Minor (line 45) "label: ابقوا المعلّم". English: "Stay the teacher". **Write:** «ابقوا معلّمه كما كنتم»

## t1-m4-l2

- (line 75) "**If:** رأيت رسالة من المدرسة بعد وقت التوقف". English: "I see a school message after
  my stop time". This means "a message from the school", but the messages of this lesson come from
  parents. **Write:** «**If:** رأيت رسالة تخصّ المدرسة بعد وقت التوقف»
- (line 99) "ألّا تصل أي رسالة من المدرسة إلى هاتفي". **Write:** «ألّا تصل أي رسالة تخصّ المدرسة إلى هاتفي إطلاقًا بعد وقت التوقف.»
- Minor (line 28) "ومع ذلك ننصح بتجربتها." English: "We would try them all the same." **Write:** «ومع ذلك نقترح تجربتها.»

## t1-m4-l3

- (line 56) "واحضروا ورقتكم". This is the imperative of «حضر» ("be present"), not of «أحضر»
  ("bring"). **Write:** «وأحضروا ورقتكم التي فيها السطر (ب) إلى الدرس الأخير.»
- (line 63) "كم رسالة من المدرسة وصلت خارج أوقاتكم، وكم منها لم يكن ممكنًا أن ينتظر". This is the
  same narrowing as row D. **Write:** «كم رسالة تخصّ المدرسة وصلت خارج أوقاتكم، وكم منها لم يكن ممكنًا أن تنتظر.»
- Minor (line 74) "وأبدأ من جديد في اليوم التالي". «أبدأ من جديد» can be read as restarting the five
  days, which check question 2 calls wrong. **Write:** «وأتابع في اليوم التالي.»
- Minor (line 44) "بالقدر نفسه كما من قبل". **Write:** «بالقدر الذي كنتم تمدّونها به من قبل»

## t1-m4-l4

- (line 98) "رقم اليوم الثاني أعلى منه في الدرس الأول." English: "Today's second number is higher
  than in the first lesson." This reads as "the number of day 2". **Write:** «رقمكم الثاني اليوم أعلى منه في الدرس الأول.»
- (line 50) "وأيامها الخمسة الأولى على الورق كان فيها خمسة من قبل." English: "her first five days
  on paper already held five". «من قبل» makes it "had five before". **Write:** «وأيامها الخمسة الأولى على الورق وحدها كان فيها خمسة.»
- Minor (lines 29 and 79) "ماذا جرّبتم من قبل؟" **Write:** «ماذا جرّبتم حتى الآن؟»
