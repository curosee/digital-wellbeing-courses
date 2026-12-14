# h1: language check ar, round 1

I checked the Arabic against the English lessons and `course.yml`, `docs/standard.md`,
`docs/help-wording.md`, the translation section of `docs/format.md`, the site's `messages/ar.json`,
the Arabic `conversation-starters` pocket aid, and the finished Arabic p1 with its two language
reviews. `node scripts/check.mjs --course h1 --translations` reports no line for `ar` (its 8 errors
are all `fa`, `help.wording`).

**Safety, checked in all 12 lessons:**

- `h1-m1-l2` opens with `## Get help` before `## Your guess`, as the English does, and the section
  is complete. It has the question to ask, the safe place and the call for a partner's control,
  plus "even when you are not sure".
- Under `## Get help`, the danger sentence and the row `h` sentence are byte for byte those of
  `docs/help-wording.md` in all 12 lessons. The row `s` sentence is present, byte for byte, in
  exactly `h1-m4-l1`, `h1-m4-l2` and `h1-m4-l3`.
- The fear lines are complete, and they use one wording for each English wording:
  - «إذا كنتم تخافون من الشخص» for "afraid of the person"
  - «تخافون من ردّة فعل الشخص» for "afraid of how the person reacts"
  - «تخافون ممّا قد يفعله الشخص لو وجد…» for "what the person would do on finding…"
  - «إذا أخافكم أي شيء» for "if anything frightens you"
- Nothing softens the other adult's choice:
  - «إنه شخص بالغ»
  - «يبقى له، حتى حين ترون أنه يختار اختيارًا سيئًا»
  - «رفض الشخص البالغ نهائي»
- The UN Women, WHO and NSW passages keep the generic «الشريك / شريك الحياة», so they are not
  narrowed to husbands. Every description of control stays a reason to seek help for oneself:
  - checking a phone
  - tracking
  - keeping someone from friends or money
  - "also when you do it out of care" («حتى حين تفعلونه بدافع الاهتمام»)

  None of it becomes advice or something normal between spouses.
- The doctor rule always names whose sleep, work, friendships or mood (see question 8). No number
  of signs and no time is a condition anywhere. "The twelve months are not a waiting time" survives.

**Facts.** All of these match the English:

- numbers, years and ages: 2014, 2016, 138, 44, 26, 12 months, 108, 29, 642, 52, 19,700, 58, five
  of seven, 27, 74, 24
- times, footnote marks, links, figure keys and values
- right answers and option order

"Read as the abstract", "accepted manuscript", "our view", "we found no study" and "did not show
that they work" all survive.

**Contamination.** There is no text in another language in any `ar` file: no Persian letters, no
ZWNJ and no Eastern digits. There is no placeholder (only the `___` blanks of the English) and no
half-applied replacement. The only Latin is Find A Helpline, Citizens Advice, CRAFT and DSM-5, and
each run starts with a letter. There are no exclamation marks, no dashes as punctuation and no
emojis. Names are the same in every place: no Latin name, and no transliteration of an English name
that was changed, is left anywhere.

**What fails** is mostly one word, plus a few phrases that misread:

- **«زوج» for "pair"** (`h1-m4-l1`, `h1-m4-l3`). In a course where Omar is «زوجها», these read as
  "your first husband" and "the first husband is a verdict on him":
  - «تقارنون الرقمين بزوجكم الأول»
  - «تحت الزوج الأول»
  - «إذا لم تكتبوا زوجًا أول قط»
  - «أيّ زوج من الجمل» and «الزوج الأول حكم عليه»
  - «عن الأزواج» for "couples"
- **«يفتّش عليكم» / «يفتّش عن المكان»** for "checks (you / where you were)" in three safety
  sentences. «فتّش على» is colloquial, and «فتّش عن» means "searches for".
- **«قضاء حاجة»** for "an errand" (`h1-m3-l2`) is the usual euphemism for using the toilet.
- **«أما هل هو اضطراب»** (`h1-m2-l2` twice, `h1-m4-l3`). After «أرى أنه يلعب…», «هو» first reads
  as "he".

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| h1-m1-l1 | fail | «شريك حياة يفتّش عليكم» in Get help |
| h1-m1-l2 | pass | Minor only |
| h1-m1-l3 | fail | The warning-sign sentence of check 2 no longer matches the one it refers back to |
| h1-m2-l1 | pass | Minor only |
| h1-m2-l2 | fail | «أما هل هو اضطراب» reads "whether he is a disorder" |
| h1-m2-l3 | fail | «كان هذا ظلمًا، وأنا أسحبه»; «تلك الظهيرة» for a scene at four |
| h1-m3-l1 | pass | Minor only |
| h1-m3-l2 | fail | «قضاء حاجة» for "an errand" |
| h1-m3-l3 | pass | Minor only |
| h1-m4-l1 | fail | «أيّ زوج من الجمل» / «الزوج الأول حكم عليه» |
| h1-m4-l2 | fail | «يفتّش عن المكان الذي كنتم فيه»; «لم تعدّ لينا أي مرة» |
| h1-m4-l3 | fail | «تقارنون الرقمين بزوجكم الأول» (and three more «زوج») |

## course.yml

- Minor: (line 32) "ودوّنوا ما تعرفونه". English: "note what you learn". «ما تعرفونه» is "what you
  know"; the lessons say «ما عرفتموه». **Write:** «اقبلوا كل «ليس الآن»، ودوّنوا ما عرفتموه.»
- Minor: (line 28) "الفضول". In a course about not watching, «الفضول» also means nosiness.
  **Write:** «الرغبة في الفهم».

## h1-m1-l1

- (line 127) "أو شريك حياة يفتّش عليكم أو يتحكّم فيكم". English: "a partner who checks or controls
  you". «فتّش على» is not standard Arabic. It is colloquial "check up on" in some countries and
  "look for" in others, and the brief asks for no dialect. This is a safety sentence. **Write:**
  «إذا كان في صفحتكم حديث عن الموت، أو تهديد، أو عنف، أو شريك حياة يراقبكم أو يتحكّم فيكم، فلا
  تنتظروا نهاية الدورة.»
- Minor: (line 18) "أن هذه الجملة تنجح أكثر رأيُنا". This is grammatical but stiff. **Write:** «أما
  أن هذه الجملة تنجح أكثر فهو رأينا، والدرس يقول لماذا.»
- Minor: (line 79) "قلقي بشأن هذا الشخص والشاشات". English: "and their screens". **Write:** «قلقي
  بشأن هذا الشخص وشاشاته، هذا الأسبوع:» (the same in h1-m4-l3, line 39).
- Minor: (line 82) "لا رقم على خط القلق يعني «أكثر من اللازم»." **Write:** «ليس على خط القلق رقم
  يعني «أكثر من اللازم».» (the same in h1-m4-l3, lines 42 and 133).
- Minor: (line 94) "وأتوقف لهذا اليوم". «أتوقف» is the course's label for "drop". **Write:**
  «عندها أكتب سطرًا واحدًا عمّا كلّفني هذا الأسبوع، وأكتفي بهذا اليوم.»
- Minor: (line 117) "إنه يخبركم بأيّ اللحظات تقلقون أقل." **Write:** «إنه يدلّكم على اللحظات التي
  يمكن أن تقلقوا بشأنها أقل.»

## h1-m1-l2

- Minor: (line 70) "عنفًا من الشريك". **Write:** «وتعدّ منظمة الصحة العالمية سلوكيات التحكّم التي
  يمارسها الشريك شكلًا من أشكال عنف الشريك الحميم.»
- Minor: (line 76) "قبل أن تبلّغوا عن الأمر أو تفتحوه معه." **Write:** «قبل أن تبلّغوا عن الأمر أو
  تفتحوا الموضوع معه.»
- Minor: (line 94) "أسأله «هل تفكر في إنهاء حياتك؟». أبقى…" The full stop after «؟» is doubled.
  **Write:** «أسأله: «هل تفكر في إنهاء حياتك؟» أبقى معه، أو على الهاتف معه، ونتصل بخط المساعدة
  المكتوب على ورقتي.»

## h1-m1-l3

- (line 106) "«تعبت من كل شيء. الحياة أسهل عليك من دوني.»" English: "You would be better off
  without me." The explanation says that this is "a warning sign from the last lesson". There, the
  same sentence is «ستكونون كلكم أفضل حالًا من دوني». Keep the warning sign recognisable as the
  same one. **Write:** «في الأمسية الثالثة يقول الشخص: «تعبت من كل شيء. ستكون أفضل حالًا من دوني.»
  ماذا يحدث للتمرين؟»

## h1-m2-l1

- Minor: (line 34) "نموذجنا للاستخدام الكثيف وسيلةً للتعامل مع الصعب". «الصعب» as a noun reads
  oddly; line 30 already says «الضغوط». **Write:** «نموذجنا: الاستخدام الكثيف وسيلةً للتعامل مع
  الضغوط»
- Minor: (line 54) "ولا يحكم ملخّص المراجعة الشاملة في هل يساعد…". **Write:** «ولا يحسم ملخّص
  المراجعة الشاملة هل يساعد التعامل مع الضغوط عبر الشاشة أم يضرّ.»

## h1-m2-l2

- (lines 66 and 77) "أما هل هو اضطراب، فهذا لا يقوله إلا طبيب، بالحديث معه." English: "Whether it
  is a disorder, only a doctor could say, with him." After «أرى أنه يلعب…», «هو» is first read as
  "he" ("whether he is a disorder"). **Write:** «أما هل هذا اضطراب، فلا يقوله إلا طبيب، بالحديث
  معه.» (in both places, and in h1-m4-l3, line 102, with «معها»).
- Minor: (line 66) "وأنه غاب عن غداءاتنا العائلية منذ الربيع". The plural «غداءات» is rare and
  sounds odd. **Write:** «أرى أنه يلعب في معظم الليالي حتى الثالثة، وأنه يغيب عن غداء العائلة يوم
  الجمعة منذ الربيع.»
- Minor: (line 60) "لا يعطي هذا الدرس رقمًا في هذا". **Write:** «لذلك لا يعطي هذا الدرس رقمًا عن
  ذلك، ولا وعدًا.»

## h1-m2-l3

- (line 28) "كان هذا ظلمًا، وأنا أسحبه." English: "That was unfair, and I take it back." One takes
  back words, not an injustice: this reads as translated. **Write:** «كان هذا ظلمًا مني، وأنا أسحب
  كلامي. أودّ أن أرى ما يعجبك. وإن لم يكن اليوم، فلا بأس.» And (line 32) **Write:** «فتسحب كلامها
  من دون «لكن»، وتعرض عليه مخرجًا.»
- (line 32) "وتلك الظهيرة ليست فشلًا". The scene is set «الساعة الرابعة عصرًا», and «الظهيرة» is
  midday. **Write:** «ولم تكن تلك الزيارة فشلًا: «ليس الآن» لم تكلّف آدم شيئًا، وتستطيع سارة أن
  تسأل من جديد.»
- Minor: (line 25) "لتخبري خالتي سعاد كم هو الوضع سيئ؟" This is a calque of "how bad it is".
  **Write:** «لماذا؟ لتخبري خالتي سعاد كم صار الوضع سيئًا؟»
- Minor: (lines 46, 74, 83) The quoted «لا. كفى أسئلة.» inside a sentence leaves «.» فشيء» and
  «.»، أتوقف». **Write:**
  - «أما «لا، كفى أسئلة» فشيء مختلف.»
  - «وإذا قال «لا، كفى أسئلة»، توقفت.»
  - «أما «لا، كفى أسئلة» فستكون نهائية، وهذا جواب مختلف.»

  The same applies in h1-m3-l2, line 49: «أما «لا، كفى أسئلة» فنهائية.»
- Minor: (line 90) "السؤال عن الكميات تفتيش". English: "a check". **Write:** «السؤال عن الكميات
  رقابة».

## h1-m3-l1

- Minor: (line 83) "ضعوا خطًّا تحت «قرارنا» واحد." **Write:** «ضعوا خطًّا تحت سطر واحد من خانة
  «قرارنا». إنه موضوع يمكنكم أن تفتحوه في ساعة هادئة.»
- Minor: (line 87) "إلى قابسه". The plug belongs to the router, not to him. **Write:** «تمتدّ يدي
  إلى هاتفه، أو إلى قابس الراوتر، أو إلى حسابه»

## h1-m3-l2

- (line 63) "وجبة، أو مشوار، أو قضاء حاجة، أو فيلم." English: "a meal, a walk, an errand, a film".
  «قضاء الحاجة» is the common euphemism for using the toilet, and that is how many readers will
  first take it. **Write:** «كلٌّ منها تسمّي شيئًا صغيرًا واحدًا ستفعلونه في كل الأحوال، مع وقته:
  وجبة، أو مشوار، أو شراء غرض من السوق، أو فيلم.»

## h1-m3-l3

- Minor: (line 56) "تستمر منى في الشاي". This means "continues in the tea". **Write:** «تُبقي منى
  على موعد الشاي، وتستمر في الكفّ عن التذكير.»
- Minor: (line 34) "لا شيء منها احتاج إليها." **Write:** «لم تحتج أيٌّ منها إلى موافقته.»
- Minor: (lines 48 and 67) "على صيغة". **Write:** «بصيغة «إذا حدث هذا، أفعل ذلك»».

## h1-m4-l1

- (lines 90 and 95) "أيّ زوج من الجمل يناسب الدرس؟" / "الزوج الأول حكم عليه وعلى العائلة." Lina's
  «زوجها» is in this course, so «الزوج الأول حكم عليه» reads as "the first husband is a verdict on
  him". **Write:** «1. أيّ جملتين تناسبان الدرس؟» and «> الخيار الأول حكم عليه وعلى العائلة.
  والخيار الثالث يخفي ما يكلّفكم وراء نصيحة له. أما الخيار الثاني فيقول ما يحدث، ثم ما يكلّفكم.»
- (line 28) "كانت هذه الدراسات عن الأزواج." English: "These studies were about couples." The
  analysis was of "adults in romantic relationships". «الأزواج» narrows that to married people, and
  it also reads as "husbands". **Write:** «كانت هذه الدراسات عن شريكين في علاقة عاطفية.»
- (line 119) "أو شريك حياة يفتّش عليكم أو يتحكّم فيكم". This is the same problem as h1-m1-l1.
  **Write:** «إذا كان فيما تقولونه خوف من الشخص، أو تهديد، أو عنف، أو شريك حياة يراقبكم أو يتحكّم
  فيكم، فاطلبوا المساعدة لأنفسكم اليوم.»
- Minor: (line 22) "لينا وعمر إلى المائدة. … وهو يقرأ وهو يأكل." **Write:** «لينا وعمر جالسان إلى
  المائدة. هاتف عمر بجانب صحنه، ويقرأ فيه وهو يأكل.»
- Minor: (line 107) "«لقد كلّفتني أصدقائي.»" **Write:** «لقد خسرت أصدقائي بسببها.»
- Minor: (line 18) "وأن من يستمع هو الخطوة الأولى الأفضل رأيُنا". **Write:** «أما أن البدء بمن
  يستمع هو الخطوة الأولى الأفضل فهو رأينا، والدرس يقول على ماذا يستند.»

## h1-m4-l2

- (line 115) "أو يفتّش عن المكان الذي كنتم فيه". English: "or checks where you were". «يفتّش عن»
  means "searches for", so the sign of control is unclear. **Write:** «إذا كان الشخص يمنعكم من
  الخروج أو من رؤية أصدقائكم، أو يتحقّق من الأماكن التي كنتم فيها، فهذا تحكّم.»
- (line 63) "لم تعدّ لينا أي مرة قبل الأسبوع، وعدّت ثلاثًا بعده." English: "Lina counted none
  before, and three after." This is first read as "Lina did not count even once". **Write:** «كان
  عدد لينا صفرًا قبل الأسبوع، وثلاث مرات بعده.»
- Minor: (line 63) "تستمر في الاثنين والسبت." **Write:** «تُبقي على الاثنين والسبت.»
- Minor: (line 51) "ووضعت علامة على الساعة". This can read as "on the clock". **Write:** «ووضعت
  علامة على تلك الساعة في صفحتها.»

## h1-m4-l3

- (line 4) "تقارنون الرقمين بزوجكم الأول فقط." English: "You compare the numbers only with your own
  first pair." It reads as "with your first husband". **Write:** «تقارنون الرقمين برقميكم الأولين
  فقط.»
- (lines 37 and 86) "تحت الزوج الأول". **Write:** «ثم رقمي اليوم تحت الرقمين الأولين، مع التاريخ.»
  and «2. اكتبوا رقمي اليوم تحت الرقمين الأولين، مع التاريخ.»
- (line 90) "إذا لم تكتبوا زوجًا أول قط". **Write:** «إذا لم تكتبوا الرقمين في البداية، فرقما
  الليلة هما رقماكم الأولان.»
- (line 102) "أما هل هو اضطراب، فهذا لا يقوله إلا طبيب، بالحديث معها." Use the same fix as
  h1-m2-l2. **Write:** «أما هل هذا اضطراب، فلا يقوله إلا طبيب، بالحديث معها.»
- Minor: (line 55) "ساعاته وهاتفه تبقى قراره." **Write:** «ساعاته وهاتفه يبقيان قراره.»
- Minor: (line 126) "النصيحة التي طلبتم ممن يستمع إليكم أن يمسكها". **Write:** «والثالث يطلب
  النصيحة التي طلبتم ممن يستمع إليكم أن يحتفظ بها لنفسه.»

## Translator's questions

1. **The adaptations.** Whether to keep them is the owner's choice. Below is where each one stands,
   what breaks if it is kept, and what changes if it is reverted.

   - **Omar as «زوجها».**
     - Where it is: twice, in h1-m1-l1 (lines 12 and 22). It is not named again. The other Lina
       lessons (m1-l3, m4-l1, m4-l2, m4-l3) fit a married couple: shared bed, his mother calling,
       "leave him".
     - Facts: no number, figure, right answer or check question depends on it.
     - The lessons on control and money still say what the English says. In h1-m1-l2, UN Women and
       WHO keep «الشريك / شريك الحياة», and so do check 3 and Get help. In h1-m3-l1, NSW's "violence
       from a partner" is «العنف من جانب الشريك». The reader's own partner is always «شريك حياتكم»,
       never «زوجكم», so control is not narrowed to husbands or framed as marital. Nothing there
       turns control into advice or into something normal between spouses.
     - What breaks if it is kept: «زوج» becomes a loaded word. The «زوج» meaning "pair" in h1-m4-l1
       and h1-m4-l3, and «الأزواج» for "couples" in h1-m4-l1, then read as "husband(s)". These must
       change whichever choice is made, and the fixes are above. Nour's «اتركيه» also weighs more
       when said of a husband, but the lesson already treats it as unasked advice, and the fear
       paragraph covers the case where it is a matter of safety.
     - Not in the brief's list: Sara's "partner" is also «لزوجها» (h1-m2-l1, line 24).
     - If it is reverted: «لزوجها عمر» becomes «لشريك حياتها عمر» (h1-m1-l1, line 12). «زوجها
       عمر» becomes «شريك حياتها، عمر،» (line 22). «ولزوجها» becomes «ولشريك حياتها» (h1-m2-l1,
       line 24). Nothing else changes, and `course.yml` already says «شريك الحياة».
   - **Sam's guitar as an oud.**
     - Where it is: h1-m1-l2, lines 20 and 30 only. Check 1 keeps the English bicycle.
     - Facts: none depends on it. The warning sign is "giving away a valued thing", whatever the
       thing is.
     - If it is reverted: «غيتاري» in both lines.
   - **The Friday family lunch.**
     - Where it is: the English already says Friday, so only "lunch" is added. h1-m2-l1, line 22
       («غداء الجمعة»), and h1-m2-l2, lines 22 («بعد أسبوع من الغداء») and 66.
     - It is consistent with Adam sleeping until the afternoon. The only problem is the plural
       «غداءاتنا» (minor, above).
     - If it is reverted: «تجتمع العائلة على الطعام يوم الجمعة», «بعد أسبوع من تلك الوجبة», «عن
       وجباتنا العائلية».
   - **Aunt Ines as الخالة سعاد.**
     - Where it is: h1-m2-l1, line 24; h1-m2-l2, lines 12 and 22; h1-m2-l3, line 25. It is the same
       name in all four places. The generic "your aunt" of h1-m2-l1, check 2, is «خالتكم»,
       consistent with it.
     - If it is reverted: «إيناس» in the same four places.
   - **Other name changes, not in the brief's list.** Dani and Sam became رامي and كريم (h1-m1-l2
     only). Maya and Leo became منى and يوسف (h1-m3-l1 to h1-m3-l3). They are the same in every
     place, `format.md` allows them, and no Latin or transliterated original is left anywhere.

2. **«أستمر أو أعدّل أو أتوقف», and «شيء واحد أكفّ عنه».** Keep both.
   - «أستمر أو أعدّل أو أتوقف» are the labels of the site's notice sheet (`noticeSheet.choices`).
     The page in h1-m1-l3 has the notice sheet's four columns, so the reader meets the same words on
     paper.
   - The two verbs stay apart:
     - «أتوقف» (intransitive) is the decision on day eight.
     - «أوقفوا التمرين» is the safety stop.
     - «أكفّ عن» is a habit that ends.

     So "drop" and "one thing I stop" never collide, even in h1-m3-l3, check 3 («أعدّل ما أكفّ
     عنه» / «أتوقف عن الثلاث»).
   - Two small places show the label's limits, and the fixes are above. «وأتوقف لهذا اليوم»
     (h1-m1-l1) borrows the label for something else. «تستمر في الشاي / في الاثنين والسبت» does
     not read well. Narration should use «تُبقي على», with «أستمر» kept as the label.

3. **"Label" as «لقب».** Keep. «ألصق به لقبًا» is the native idiom for pinning a word on someone. The
   lesson defines it at once («لقب يُلصق بالشخص: كلمة واحدة تختصره كله»), and it keeps "label"
   apart from "judgement" («حكم»), which the course also uses. Bare «لقب» can read as "nickname" or
   "title". The site itself uses «اللقب» for "nickname" in the family form. So wherever a sentence
   allows it, prefer the verb «يُلصق» to «لقب على»: «من دون أن تُلصقوا به لقبًا» (h1-m4-l1 figure;
   h1-m1-l3, line 104). The bare plural in the title «من دون ألقاب» is acceptable, because the
   first paragraph explains it.

4. **«لا. كفى أسئلة.»** Keep. It is short, firm and natural, and it marks a "no" as final more
   clearly than «توقّف عن السؤال». In h1-m3-l2 it is reused for invitations, as the English reuses
   it. Inside a sentence, write it with a comma and no full stops («لا، كفى أسئلة»). The places are
   listed under h1-m2-l3.

5. **«…فهذا لا يقوله إلا طبيب، بالحديث معه».** Keep the idea, and fix one word. «بالحديث معه»
   keeps what "with him" carries: the assessment is made with the person, not about them. The
   modal "could" is lost, but «لا يقوله إلا طبيب» is just as cautious. The problem is «هو» in «أما
   هل هو اضطراب», which reads as "he". Use «أما هل هذا اضطراب، فلا يقوله إلا طبيب، بالحديث معه»
   in all three places (h1-m2-l2, lines 66 and 77; h1-m4-l3, line 102, with «معها»).

6. **«قراري / قراره / قرارنا».** Keep. The labels answer the lesson's question «قرار مَن هذا؟» word
   for word. They work for every item in the table, «نومه قراره» and «الخطر ليس في خانة أحد»
   included. They also match the m3 title in `course.yml` and the m4-l3 table. «قراره» is the
   generic masculine. It also covers a woman (a sister, a daughter), as «الشخص» does in the fixed
   sentence.

7. **"Slow worry" as «قلق يحتمل الانتظار».** Keep. It pairs with «ما لا يحتمل الانتظار» and
   «مساعدة اليوم», and it is clearer than the English about what the two piles are. Nothing
   suggests doing nothing: "it leaves you time to think" is kept («يترك لكم وقتًا للتفكير»). The
   doctor rule follows at once with «ولا أحد مضطر إلى… الانتظار» (h1-m1-l2, line 80), so "can wait"
   never applies to seeing a doctor.

8. **The doctor rule.** It is clear, and the same in every lesson.
   - h1-m1-l2 spells it out for both people: «إذا تضرّر نوم الشخص أو عمله أو صداقاته أو مزاجه، أو
     نومكم أنتم أو عملكم أو صداقاتكم أو مزاجكم، فهذا يكفي لسؤال طبيب».
   - h1-m2-l2 names Adam («إذا تضرّر نوم آدم أو عمله أو صداقاته أو مزاجه») and then the person
     («نوم الشخص…»).
   - Every lesson that speaks to the reader's own cost says «نومكم / مزاجكم» and «طبيبكم أنتم».
     h1-m4-l3 lists the four domains («نومكم أو عملكم أو صداقاتكم أو مزاجكم») in the lesson, the
     plan, check 5 and Get help.
   - The verb is always «تضرّر», with the same pattern as the p1 rule. "Friends" is always
     «صداقاته / صداقاتكم». No sentence adds a frequency or a waiting time.
