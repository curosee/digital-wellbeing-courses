# s2: language check ar, round 1

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor: badge «صانع العائق» reads as "maker of the obstacle" |
| s2-m1-l1 | pass | Minor: caption «أقرب الأوقات الثلاثة» for "the next of the three times" |
| s2-m1-l2 | pass | Minor: plan line «يتأذّى الشخص» can read as "the person is injured" |
| s2-m1-l3 | pass | none |
| s2-m2-l1 | pass | Minor: «وقفة باليد» |
| s2-m2-l2 | fail | The YouTube setting is named «التمرير التلقائي»; YouTube's Arabic help page calls it «التنقّل التلقائي» |
| s2-m2-l3 | pass | Minor: try-it step 3 drops "how the evening felt" |
| s2-m3-l1 | fail | Summary «ولم تجد تجربة واحدة أي فائدة» reads as "not a single trial found any benefit" |
| s2-m3-l2 | pass | none |
| s2-m3-l3 | pass | none |
| s2-m4-l1 | pass | Minor: «مجموعة تُكتم سرًّا» can read as "a group kept secret" |
| s2-m4-l2 | pass | none |
| s2-m4-l3 | pass | none |

`node scripts/check.mjs --course s2 --translations`: 0 errors, 0 warnings; the 7 notes are about English source cards (abstract-only citations). No line about `ar`.

Checked by tool in every lesson: one `## Get help`, the danger sentence and the row `s` sentence of `docs/help-wording.md` byte for byte, once each, as the last two paragraphs; footnote marks and internal links identical in order to the English; every number matches the English (45,000 → «45 ألف», 122,000 → «122 ألف», 39,000 → «39 ألف», all right); no Arabic-Indic digits, no Latin `?` `;` or comma, no exclamation marks, no dashes. The doctor rule in s2-m1-l1 is word for word the Arabic s1 rule, with no condition of frequency. Footnotes, table cells (Lina, Leo, Adam, Maya pages) and figure values agree cell by cell.

People: لينا 19، عمر 27 and his mother نور، سارة 34 and her husband رامي، آدم 24، مايا 22 «زميلة آدم في السكن»، ليث 31، سلمى (Maya's manager, feminine throughout s2-m4-l1 and s2-m4-l2, including the duals «اتفقتا» and «أيّ منهما»). All consistent with the English and the Arabic s1.

Settings names, checked against the makers' Arabic help pages (December 2026):

- iPhone scheduled summary: «الملخص المجدول» under «الإعدادات» then «الإشعارات», and «تسليم فوري»: right (Apple also writes «المجدوّل» / «المُجدول»).
- iPhone Focus: «التركيز»: right.
- Android Bedtime mode: Google writes «وضع "وقت النوم"» inside «الأوضاع»: the translator's «وضع وقت النوم» is right.
- Android Silent: «صامت»: right.
- YouTube "Autoscroll" for Shorts: wrong, see s2-m2-l2.

## course.yml

- Minor: badge `title: صانع العائق`. English: "Friction builder". Reads as "maker of the obstacle", which sounds like blame. It also stands beside «هاتف أهدأ», «حارس الليل» and «حارس المساء». **Write:** `title: خطوة قبل الفتح`

## s2-m1-l1

- Minor: (line 51) "وكل ما عداها ينتظر أقرب الأوقات الثلاثة." English: "Everything else waits for the next of the three times." «أقرب» can mean "nearest", which may be one that has already passed. **Write:** وكل ما عداها ينتظر الوقت التالي من الأوقات الثلاثة.
- Minor: (line 81) «فعدّوا غدًا باليد». **Write:** فعدّوا غدًا على الورق: علامة لكل تنبيه، وعلامة لكل التقاط للهاتف. (The same applies to s2-m4-l3 line 80.)

## s2-m1-l2

- Minor: (line 72) "**If:** يتأذّى الشخص، أو يقول «يعني عليّ أن أنتظرك الآن»". English: "the person is hurt". Without «من» or «مشاعره», «يتأذّى» can read as "is injured". **Write:** **If:** يستاء الشخص، أو يقول «يعني عليّ أن أنتظرك الآن»

## s2-m2-l1

- Minor: (line 60) «وهو وقفة باليد لم تختبرها هذه الدراسات». **Write:** وهو وقفة يدوية لم تختبرها هذه الدراسات.

## s2-m2-l2

- (line 43) "إحدى صفحات المساعدة التي قرأناها تصف مفتاحًا كهذا، اسمه هناك «التمرير التلقائي»". English: "One help page we read describes one, called Autoscroll there". This sentence gives the setting's name on that page. YouTube's Arabic help page (support.google.com/youtube/answer/6327615?hl=ar) calls it «التنقّل التلقائي» (once «الانتقال التلقائي»), so an Arabic reader would search for a name that does not exist. **Write:** إحدى صفحات المساعدة التي قرأناها تصف مفتاحًا كهذا، اسمه هناك «التنقّل التلقائي»: حين يكون مفعّلًا، يبدأ الفيديو القصير التالي من تلقاء نفسه.
- Minor: (line 100) «تطفئونه حين لا يكون يشاهد». **Write:** تطفئونه حين لا يشاهد.

## s2-m2-l3

- Minor: (line 77) "إن شئتم، أضيفوا كلمة واحدة عن الأمسية." English: "add one word for how the evening felt". **Write:** إن شئتم، أضيفوا كلمة واحدة عن شعوركم في تلك الأمسية.

## s2-m3-l1

- (line 4, summary) "ولم تجد تجربة واحدة أي فائدة للوضع الليلي." English: "one trial found no gain from night mode." In Arabic, «لم تجد تجربة واحدة أي فائدة» reads first as "not a single trial found any benefit", which claims more than the English. The lesson cites one trial, and its body says so correctly. **Write:** ووجدت تجربة واحدة أن الوضع الليلي لم يأتِ بأي فائدة.
- Minor: (line 5, goal) «تسمية الادعاء الذي يجد ما يدعمه». English: "Say which claim … has support". **Write:** goal: أن تقولوا أيّ ادعاء عن الهواتف ونوم البالغين له ما يدعمه، وأن تدوّنوا آخر ما فعلتموه على هاتفكم في ثلاث ليالٍ.
- Compare figure: the alt «في الأول … وفي الثاني» matches the block column by column (left = «الهاتف يأتي أولًا», right = «النوم السيئ يأتي أولًا»; items in the same order).

## s2-m4-l1

- Minor: (line 102) «أما مجموعة تُكتم سرًّا فقد تكلّفكم مناوبة». With «سرًّا», «تُكتم» can read as "a group kept secret". **Write:** أما كتم إشعارات المجموعة سرًّا فقد يكلّفكم مناوبة، أو ثقة مديركم.

## Terms

- «عائق» for friction: keep. It is defined where it first appears (s2-m2-l1 «العائق هو كل ما يجعل فتح تطبيق أبطأ») and used the same way in every lesson, plan line, check question and course.yml. «احتكاك» would read as physical rubbing.
- «الموعد الفاصل» for the cut-off: keep. It is defined in s2-m4-l1 («ونسمّيه «الموعد الفاصل»») and used the same way in s2-m4-l2 and in the course.yml challenge.
- «دفعة» for a batch: reads at once, is defined in s2-m1-l1 and is used the same way everywhere.
- «مجموعة المادة» for Lina's course chat: introduced as «مجموعة المحادثة الخاصة بمادتها», then used the same way in s2-m1-l1 and s2-m1-l3.
- The s1 terms are kept: «الإبقاء / التعديل / التخلّي»، «نقطة توقف»، «ورقة الملاحظة» (columns as on the site), «أسبوع من العلامات» in «خريطة الشاشات» with «الصباح» «المساء» «الليل»; «اطلب المساعدة» is the site's own label.
- None of the earlier pitfalls is present («زوج» is used only for Sara's husband, and «من قبل» only in the sense "as before"). Latin names (Find A Helpline, National Sleep Foundation, Eurofound) stand in parentheses or links and display in the right order.
