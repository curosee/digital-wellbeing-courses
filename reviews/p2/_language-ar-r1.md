# p2: language check ar, round 1

Checked: `translations/ar/p2/course.yml` and the 12 lessons beside `courses/p2/`, with `docs/standard.md`, `docs/help-wording.md`, `docs/format.md` (Translations), `translations/ar/p1/` and the site's `messages/ar.json`.

`node scripts/check.mjs --course p2 --translations`: no line about `ar` (0 errors, 0 warnings; the 13 notes are `card.abstract-cited` on the English files).

Checked with a tool in all 12 lessons: the danger sentence and the parent's sentence under `## Get help` match `docs/help-wording.md` byte for byte, and `## Get help` stands after `## Takeaway` as in the English. The doctor rule is the Arabic p1 sentence («إذا تضرّر نوم طفلكم أو دراسته أو صداقاته أو مزاجه، فهذا يكفي لتسألوا طبيبه») in every lesson, with no condition of frequency, and m1-l1 keeps "no second sign, no waiting". The other safety sentences are complete, in order and instructions: no device taken from a child's hands (m1-l1, m2-l3 twice, m3-l1, m4-l2 twice), never on a teenager's own phone (m3-l1 «ولا أفعل ذلك أبدًا على الهاتف الخاص بمراهق»), the one exception that needs no asking (m4-l2, body, Try it, Check 3 and Get help), "you can wake us at any hour" (m4-l2), help from outside the family when anyone at home is afraid (m1-l2, m1-l3), and the threat steps "the same day" (m2-l1). "Another person there" is «شخص آخر فيه» (m1-l2, m1-l3): a person in the home, not narrowed to those who live there. Pass.

People: هناء (mother), كريم («زوجها» in m1-l2 and m3-l3), إلياس (12), صوفيا (9), نادية (mother), رامي (13), يارا (5), «والد نادية». Ages, family and links as in the English in every lesson; each name for one person; no English name left. None is a person of the Arabic p1 (سارة، آدم، سامي، لينا، هاني، عمر، نور، مايا، إيناس). رامي is a person of the Arabic h1, which is another pathway: allowed. Site names match `messages/ar.json` and the Arabic p1: «ورقة الملاحظة» and its four columns («اليوم والساعة»، «ماذا حدث»، «ماذا فعلت أو قلت»، «ماذا لاحظت»), «خريطة الشاشات», «أين يقضي الليل», «خطة الإعلام العائلية», «الاتفاق العائلي حول الشاشات», «نقطة التوقف», «التشغيل التلقائي», «اطلب المساعدة». Plural address throughout, Western digits, «٪», Arabic comma, «» quotes, decimals with a point (6.8, 1.79) and thousands with a comma (1,000) as in the Arabic p1. No exclamation marks, no dashes, no dialect.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| p2-m1-l1 | fail | Fact: «مخطوطة مؤلفيه» reads as a handwritten manuscript |
| p2-m1-l2 | pass | Minor only |
| p2-m1-l3 | fail | Meaning reversed: «أو أن قاعدة أخرى تؤدي عملها» hangs on «لا أحد يستطيع أن يقول» |
| p2-m2-l1 | fail | «ولا يقرأ أي ترتيب الرسائل»: «ترتيب» cannot stand for a device's settings |
| p2-m2-l2 | pass | Minor only |
| p2-m2-l3 | fail | Fact: «مخطوطة مؤلفيها», as in m1-l1 |
| p2-m3-l1 | pass | Minor only |
| p2-m3-l2 | fail | «لعب مبارياته الأربع من قبل»: «من قبل» for "already" reads "on an earlier occasion" |
| p2-m3-l3 | pass | No problem found |
| p2-m4-l1 | pass | Minor only |
| p2-m4-l2 | fail | Fact: «احتمال ذلك ... أعلى بمقدار 1.79 مرة» turns the odds ratio into a risk, and "higher by 1.79 times" |
| p2-m4-l3 | pass | No problem found |

## Rulings on the translator's unsure points

**1. «صديقتي» for Sofia's "my friend" (m1-l1).** Keep it. Arabic must give the friend a gender. Nothing in p2 or `courses/p3/` says anything about Sofia's friend: the cast lists the friend without a name or gender, and the male friend of m2-l3 and m3-l2 ("until he leaves") is Elias's, another person. A wording that states less would change the number («رفاقي في اللعبة ما زالوا متصلين») and costs Hana's line «مع صديقتك»; not worth it.

**2. «ابن عمّه» for Elias's "cousin's" (m2-l1).** Acceptable, and nothing in p2 or p3 contradicts it: the cousin appears once and never again. It does add a gender and the father's side. If the team wants it to state no more than the English, write «كان لأحد أقاربه حتى الأسبوع الماضي»; the scene loses nothing that matters.

**3. «جلسة المراجعة» for the check-in.** Reads at once and is used for every "check-in" in the course, including the course goals, the badge and the challenge. Keep.

**4. «ترتيب» for a set-up, «إعداد» for a setting.** The pair works and the two are never mixed for the six set-ups (m1-l1, m4-l3, course.yml). Two places strain it. In m2-l1 the English "set-up" means a device's configuration, and «ترتيب» cannot read, or be read, there (see m2-l1). And «ترتيب» also stands for "order" in a few lines («هذا الترتيب رأينا» in m1-l2 and m1-l3, «ترتيب الحديث» in m3-l2, «ترتيب الملاعق» in m3-l1): give those another word so that «ترتيب» keeps one meaning (Minor lines below).

**5. «الإبقاء أو التعديل أو التخلّي».** Keep. The bridge in m1-l3 («استخدمت الدورة الأولى هذه الخيارات الثلاثة، بكلمات «أستمر، أو أعدّل، أو أتوقف».») names the p1 words once, in the same order, so the reader knows they are the same three. That matters because the printed `ورقة الملاحظة`, which m1-l3 and m2-l3 send the reader to, prints «بعد الأسبوع: أستمر أو أعدّل أو أتوقف». The nouns fit p2 better than the p1 verbs: a rule is "kept" or "dropped", and «أتوقف» would read "I stop".

**6. Search terms in m2-l2.** «قفل الملف الشخصي» is the name Arabic interfaces of streaming services give to a profile code: keep. «قفل الهاتف على تطبيق واحد» will not match a menu word, but the English "lock to one app" is no menu word either, and the lesson says that we read no such page. Keep it. Do not use «تثبيت التطبيق» (Android's word for pinning): in Arabic it also means "install the app", and a search would find installation pages.

## course.yml

- Minor: (goals, line 12) «شحن كل جهاز يشارك في التجربة في مكان واحد بعيد عن الأسرّة لسبع ليالٍ» can read "a device that takes part in the experiment in one place". **Write:** «شحن كل جهاز يشارك في التجربة، في مكان واحد بعيد عن الأسرّة، لسبع ليالٍ». The same in the goal of p2-m4-l2.

## p2-m1-l1

- (line 55) «جمع تحليلٌ نُشر عام 2025، وقرأناه في مخطوطة مؤلفيه، نتائج 238 دراسة من 38 بلدًا.» English: "A 2025 analysis, which we read as the authors' manuscript, pooled 238 studies from 38 countries." For a lay reader «مخطوطة» is a handwritten document; the source is the authors' accepted manuscript, a typed version before the journal's layout. **Write:** «جمع تحليلٌ نُشر عام 2025، وقرأناه في النسخة التي أعدّها مؤلفوه قبل نشره في المجلة، نتائج 238 دراسة من 38 بلدًا.»
- Minor: (line 30) «كل من في صفّي يلعبون بعد العشاء.» «كل من» takes the singular in careful writing. **Write:** «كل من في صفّي يلعب بعد العشاء.»

## p2-m1-l2

- Minor: (line 83) «هذا الترتيب رأينا.» English: "This order is our view." «ترتيب» is the course's word for a set-up. **Write:** «هذا التسلسل رأينا.»

## p2-m1-l3

- (line 67) «- **التخلّي:** لا أحد يستطيع أن يقول ما الغرض من القاعدة، أو أن قاعدة أخرى تؤدي عملها أصلًا. اشطبوها.» English: "Drop: nobody can say what the rule is for, or another rule already does its job." The «أنّ» clause can only hang on «يقول», so it reads "nobody can say ... or [can say] that another rule does its job": the second reason to drop a rule is reversed. «أصلًا» for "already" is also colloquial. **Write:** «- **التخلّي:** لا يستطيع أحد أن يقول ما الغرض من القاعدة، أو هناك قاعدة أخرى تؤدي عملها بالفعل. اشطبوها.»
- Minor: (line 71) «وقال كريم إن قاعدة 18:30 تحمي المساء أصلًا.» **Write:** «وقال كريم إن قاعدة 18:30 تحمي المساء بالفعل.»
- Minor: (line 79) «ابدؤوا في اليوم الذي توقّعون فيه الصفحة.» Unvowelled, «توقّعون» first reads as a form of "expect". **Write:** «ابدؤوا في اليوم الذي تُوقِّعون فيه الصفحة.»
- Minor: (line 102) «هذا الترتيب رأينا.» As in m1-l2. **Write:** «هذا التسلسل رأينا.»

## p2-m2-l1

- (line 71) «وقاعدتان من قواعد هذه الدورة هما رأينا: لا يُخفى أي إعداد عن الطفل، ولا يقرأ أي ترتيب الرسائل الخاصة لمراهق.» English: "no setting is hidden from the child, and no set-up reads a teenager's private messages." Here "set-up" is the device's configuration; «ترتيب» (an arrangement at home) cannot read messages, and a native reader stops on it. **Write:** «وقاعدتان من قواعد هذه الدورة هما رأينا: لا يُخفى أي إعداد عن الطفل، ولا يُضبط أي جهاز بحيث تُقرأ الرسائل الخاصة لمراهق.»
- (line 110) «قولوا فقط ما يصدق على ترتيبكم أنتم.» English: "Say only what is true of your own set-up." Same problem. **Write:** «قولوا فقط ما يصدق على ما ضبطتموه أنتم.»
- Minor: (line 22) «كان لابن عمّه حتى الأسبوع الماضي» See ruling 2; optional «كان لأحد أقاربه حتى الأسبوع الماضي».

## p2-m2-l2

- Minor: (line 88) «تعطونها إياه بضع دقائق فقط، لأن القليل يمكن أن يحدث في وقت قصير كهذا.» «القليل يمكن أن يحدث» can read "a little can happen". **Write:** «تعطونها إياه بضع دقائق فقط، لأن ما قد يحدث في وقت قصير كهذا قليل.»

## p2-m2-l3

- (line 54) «في تجربة أُجريت عام 2022 في الولايات المتحدة، وقرأناها في مخطوطة مؤلفيها، شارك نحو 2,000 بالغ.» English: "In a 2022 experiment in the United States, which we read as the authors' manuscript, about 2,000 adults took part." As in m1-l1: the source is the authors' typed manuscript of 7 March 2022, not a handwritten one. **Write:** «في تجربة أُجريت عام 2022 في الولايات المتحدة، وقرأناها في النسخة التي أعدّها مؤلفوها قبل نشرها في المجلة، شارك نحو 2,000 بالغ.»

## p2-m3-l1

- Minor: (line 69) «مثل ترتيب الملاعق أو اختيار القصة.» Keeps «ترتيب» for the set-ups, and the figure says «تضع الملاعق». **Write:** «مثل وضع الملاعق أو اختيار القصة.»

## p2-m3-l2

- (line 33) «note: لعب مبارياته الأربع من قبل.» English: "His four are already played." «من قبل» reads "he played them on an earlier occasion", not "by now" (a trap found in earlier Arabic checks). **Write:** «note: انتهت مبارياته الأربع.»
- Minor: (line 18) «ترتيب الحديث مستعار» English: "The order of the talk is borrowed." **Write:** «تسلسل الحديث مستعار».
- Minor: (line 79) «أنت لست في ورطة.» English: "You are not in trouble." A calque; in Arabic «ورطة» is a predicament, not a punishment. **Write:** «لن تُعاقَب على شيء.»

## p2-m3-l3

No problem found.

## p2-m4-l1

- Minor: (line 95) «فلا «الضوء غير ضارّ» أمر معروف، ولا «ثبت أن الضوء ضارّ».» The second half lacks its verb. **Write:** «فلا نعرف أن الضوء غير ضارّ، ولم يثبت أنه ضارّ.»

## p2-m4-l2

- (line 64) «وتذكر المراجعة أن احتمال ذلك عندهم كان أعلى بمقدار 1.79 مرة.» English: "The review gives the odds as 1.79 times as high." «احتمال» is a probability, so the odds ratio becomes a risk, and «أعلى بمقدار 1.79 مرة» can be read as 2.79 times. «أرجحيّة» is the Arabic word for odds (نسبة الأرجحية = odds ratio), and «ضعف» says "times as high". **Write:** «وتذكر المراجعة أن أرجحيّة قلة النوم عندهم كانت 1.79 ضعف أرجحيّتها عند غيرهم.»
- Minor: (line 46) the label «في آخر الغرفة، بعيدًا عن متناول اليد» and the alt (line 37) «في الطرف الآخر من الغرفة» name the same point twice in two ways. **Write** in the label: «في الطرف الآخر من الغرفة، بعيدًا عن متناول اليد».
- Minor: (goal, line 5) as in course.yml. **Write:** «شحن كل جهاز يشارك في التجربة، في مكان واحد بعيد عن الأسرّة، لسبع ليالٍ، وكتابة رقم واحد كل صباح.»

## p2-m4-l3

No problem found. «فسجّلوهما من جديد» (line 41) for "count them again" follows the Arabic p1-m4-l3, which says «سجّلوا الرقمين من جديد»: keep.
