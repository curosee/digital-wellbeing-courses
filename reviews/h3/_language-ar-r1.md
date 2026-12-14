# h3: language check ar, round 1

I read `course.yml` and all 12 lessons of `translations/ar/h3/` beside the English, sentence by
sentence, after `docs/standard.md`, `docs/help-wording.md` and the translation section of
`docs/format.md`, and compared terms and names with `translations/ar/h1/` and `translations/ar/h2/`.
I translated none of it.

`node scripts/check.mjs --course h3 --translations`: nothing about `ar` (7 errors and 4 notes in the
course; the errors are in `fa`, `es` and `fr` files, the notes are about English cards).

Checked with a tool:

- All 13 `source_hash` values match the English files.
- The danger sentence and row `h` of `docs/help-wording.md` are byte for byte once in each of the
  12 lessons, as in the English. Row `s` is byte for byte in `h3-m1-l3` only. The parent sentence
  and the row for a child who is not the reader's own are byte for byte once each in `h3-m3-l2`.
  `## Get help` stands first in `h3-m3-l1` and after `## Takeaway` elsewhere.
- No digit under `## Get help` outside link paths, in any lesson.
- Footnote marks: the same marks in the same order in every lesson, on the same sentences.
- Links: every link whose English text is a lesson title carries the Arabic title of its target
  («اعرفوا ما لا يحتمل الانتظار»، «أخبروا شخصًا واحدًا بما يكلّفكم هذا»، «قرّروا ما يعود إليكم أن
  تقرّروه»، «ابدؤوا بواقعة وشعور»، «اعرضوا المساعدة من الخارج مرة واحدة»، «تصرّفوا حين يُقابَل الحدّ
  بتهديد»). None differs. The Arabic h2 calls `h3-m3-l1` «تصرّفوا حين يُقابَل الحدّ بتهديد» (twice),
  the course «الحالات الصعبة والمدى الطويل», and `h3-m4-l1` «درس عن الردّ على التعثّر»: all three
  equal the titles and the term here.
- "The last lesson": «الدرس السابق» in `h3-m1-l2`, `h3-m2-l2`, `h3-m3-l2`, `h3-m3-l3` (three times)
  and `h3-m4-l2`, each where the English means the lesson just before; «الدرس الأخير من الدورة» in
  `h3-m1-l1`, and «الدرس التالي هو الأخير» in `h3-m4-l2`, where it means the final lesson. All right.
- Names: لينا and عمر («شريك حياتها») are the same two people as in the Arabic h1, which calls them
  so. خليل، طارق، سميرة، مريم، إلياس، تالا، نوال، ماجد appear in neither the Arabic h1 nor h2. Every
  age matches the English. Each name stands for one person; «أمّ إلياس» and «الجدّة» are one person,
  «الأب» is Hana's father, «زوجي» stands where the English says "husband".

Read across the course:

- **`h3-m3-l1`, the five steps.** «اسألوا، ابقوا، ساعدوا على إبقائه في أمان، اطلبوا المساعدة، ابقوا على
  تواصل» in the same words and order in the alt text, the caption, the figure items, the NIMH
  sentence (which keeps NIMH's own wording, as the English does), the Then line, the takeaway and
  check 3 of `h3-m4-l3`. "Ask" is سأل and "get help" is طلب: a frightened reader cannot take one
  for the other. "Help keep them safe" is «ساعدوا على إبقائه في أمان»: the reader helps and is not
  made responsible. The opening `## Get help` holds four sentences, complete, then the fixed ones.
  "Wait to set it until a helpline or a doctor has helped you make a plan for your safety" is an
  instruction, complete, with "or a doctor", and the plan comes before the limit.
- **The fear line.** "Afraid of the person" is «تخافون من هذا الشخص» (or «من الشخص»), "afraid of
  how the person may react / the person's reaction / fear how the person will react" is «تخافون
  من ردّة فعل هذا الشخص», "become afraid" is «صرتم تخافون», "I am afraid for myself" is «أخاف على
  نفسي»: plain fear everywhere, the verb of the Arabic h1 and h2.
- **The doctor rule** reads «إذا تضرّر … فهذا يكفي لسؤال طبيب» with the English lists (`h3-m1-l1`:
  sleep, work, money, friends, mood; `h3-m3-l2`: sleep, school, friends, mood), as in the Arabic h1,
  with no condition of frequency or duration.
- **The joint account** says the same thing in `h3-m2-l1`, `h3-m2-l3` and `h3-m3-l3`: balance and
  bills due, said openly, stopped if the other objects; "go through his payments" is «تطّلع على
  مدفوعاته». Nobody takes a device, reads a phone or tracks another adult.
- **Terms.** «في حالة نفسية سيئة» for "low" everywhere; «حزين» only for "sad" (`h3-m3-l2`,
  `h3-m3-l3`); «التعثّر» in the title of `h3-m4-l1` and everywhere; «لقب» for "label" and «أستمر،
  أعدّل، أتوقف» as in h1 and h2; «لضحايا العنف الأسري» for "a helpline for violence at home", as in
  the Arabic h1.
- **Facts in `h3-m1-l1`** are exact: «لأنواع عدة من العلاج، منها الأدوية»، «ولم يظهر أثر واضح في فترة
  المتابعة»، «لا يزال قائمًا بعد 90 يومًا»، «ولم نجد شيئًا بعد ستة أشهر»، «قرأنا ملخّصه»، «قرأناها
  كاملة»، "three trials of that method on its own showed no clear effect", the guideline for England
  offering group therapy first, no advice on medicines, "we found no review that shows" kept as ours.
  "Read in the authors' manuscript" (`h3-m1-l2`, `h3-m2-l1`) is «قرأناها في نسخة المؤلفين المقبولة
  للنشر»: no «مخطوطة», and both cards say "accepted manuscript", so nothing false is added.
- **Facts in `h3-m4-l1`** are exact: the draw decided who blocked at once and who waited two weeks,
  then who had the limit; «نحو واحد من كل أربعة حافظ على الحجب عشرة أيام على الأقل من الأيام الأربعة
  عشر» in the body and the caption.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| h3-m1-l1 | fail | Lina's cousin given a sex and a side the English does not give |
| h3-m1-l2 | fail | Noah's cousin given a sex and a side the English does not give |
| h3-m1-l3 | fail | the same cousin again; "already suffering" read as "from now on" |
| h3-m2-l1 | pass | Minor only |
| h3-m2-l2 | fail | FTC sentence can be read as "lost less money", against "lost more when they did" |
| h3-m2-l3 | pass | none (ruling on check 3 below) |
| h3-m3-l1 | pass | Minor only |
| h3-m3-l2 | pass | Minor only |
| h3-m3-l3 | pass | none |
| h3-m4-l1 | pass | none |
| h3-m4-l2 | pass | Minor only |
| h3-m4-l3 | pass | Minor only |

## h3-m1-l1

- (line 71) Table, row "Trusted person", column "For me": «ابنة عمّي». English: "My cousin". The
  English gives the cousin no sex and no side of the family; «ابنة عمّ» adds both. Write a wording
  that states less, the one the translator already chose for "your cousin" in `h3-m4-l3`:
  **Write:** «أحد أقاربي».
- Minor: (line 4) «خفّف العلاج النفسي لمشكلات القمار من هذه المشكلات» repeats "problems". **Write:**
  «في التجارب، خفّف العلاج النفسي مشكلات القمار عند نهاية العلاج، ولم يظهر أثر واضح في فترة المتابعة.»
- Minor: (line 130) «أو يراقب أين تكونون». English: "tracks where you are". «يراقب» is allowed for
  "tracks", but the Arabic h1 (`h1-m1-l2`, `h1-m3-l1`) and h2 (`h2-m1-l1`) say «يتتبّع تنقّلاتكم» in
  this same control sentence. **Write:** «وإذا كان أحد يتفحّص هاتفكم، أو يتتبّع تنقّلاتكم، أو يمنعكم من
  أصدقائكم، أو يتحكّم في المال كله، فهذا سبب لتطلبوا المساعدة لأنفسكم.»
- Minor: (line 71) «عمّه» for "His uncle" also picks a side; acceptable, as Arabic has no neutral
  word, but «عمّه أو خاله» states no more than the English.

## h3-m1-l2

- (line 24) «ويوم الجمعة بقيت نائمًا حتى فاتتك وجبة ابن عمّك.» English: "on Friday you slept through
  your cousin's meal". «ابن عمّ» adds a sex and a side. **Write:** «ويوم الجمعة بقيت نائمًا حتى فاتتك
  الوجبة عند أحد أقاربك.»
- Minor: (line 119) «حدودكم وسلامتكم تأتي قبل أي عرض.» Two subjects. **Write:** «حدودكم وسلامتكم
  تأتيان قبل أي عرض.»
- Minor: (line 53) unit «بالمئة من الذين يشربون» reads as "of people who drink", wider than the
  title. **Write:** «بالمئة من أصحاب مشكلة الكحول».

## h3-m1-l3

- (line 34) «طبيبها، وخط المساعدة، وابنة عمّها.» English: "her doctor, the helpline, her cousin." As
  in `h3-m1-l1`. **Write:** «طبيبها، وخط المساعدة، وأحد أقاربها.»
- (line 110) «إذا كان نومكم أو أكلكم أو مزاجكم يتضرّر من الآن.» English: "if your sleep, your eating or
  your mood is already suffering". «من الآن» reads as "from now on", not "already"; `h3-m2-l2` writes
  "already" as «بالفعل». **Write:** «لا تنتظروا الساعة التي حدّدتموها إذا كان نومكم أو أكلكم أو مزاجكم
  يتضرّر بالفعل.»

## h3-m2-l1

- Minor: (line 111) «وبيانات الدخول ثمنًا للدفع مراقبة.» lacks its subject. English: "A log-in as the
  price is watching." **Write:** «وطلب بيانات الدخول ثمنًا للدفع مراقبة.»
- Minor: (line 100) «من الآن تبقى بطاقتك معي.» English: "From now on". **Write:** «من الآن فصاعدًا تبقى
  بطاقتك معي.»

## h3-m2-l2

- (line 32) «خسر من هم في الستين وما فوق مالًا أقل تكرارًا من البالغين الأصغر سنًّا، وخسروا أكثر حين
  خسروا.» English: "adults aged 60 and over lost money less often than younger adults, and lost more
  when they did." «مالًا أقل» is first read as "less money", which contradicts the second half.
  **Write:** «خسر من هم في الستين فما فوق مالًا في مرات أقل مما خسر البالغون الأصغر سنًّا، وخسروا أكثر
  حين خسروا.»
- Minor: (line 28) «كانوا قد أرسلوا من قبل مالًا». English: "who had already sent money". «من قبل»
  can be read as «من قِبَل» ("by"), the trap an earlier Arabic check found. **Write:** «سبق أن أرسلوا
  مالًا في عمليات احتيال بالبريد».

## h3-m2-l3

No problem. Ruling on check 3 below.

## h3-m3-l1

- Minor: (line 58) The caption, cut to 200 characters, still separates what the two bodies say from
  what is ours («…: من منظمة الصحة العالمية والمعهد الأمريكي للصحة النفسية. ورأينا: …»), but the body
  is named «المعهد الوطني الأمريكي للصحة النفسية» in line 74. The full name fits in 200 characters:
  **Write:** «اسألوا، وابقوا، وساعدوا على إبقائه في أمان، واطلبوا المساعدة، وابقوا على تواصل: منظمة الصحة
  العالمية والمعهد الوطني الأمريكي للصحة النفسية. ورأينا: لا قرار ماليّ الليلة، والسؤال مجددًا، واليوم
  الهادئ.»
- Minor: (line 115) «أقول إن لا شيء بشأن الفاتورة يُقرَّر الليلة». **Write:** «أقول إنه لا يُقرَّر شيء
  بشأن الفاتورة الليلة، وأسأل من جديد، وأبقى.»

## h3-m3-l2

- Minor: (line 30) «صحيفة معلومات» is first read as a newspaper. English: "fact sheet". **Write:**
  «لذلك نستعير من نشرة معلومات لجمعية خيرية واحدة عن الكحول.»

## h3-m4-l2

- Minor: (line 103) «منذ متى صرنا نسمع منك مثل هذا الكلام؟» The "we" adds people the English does
  not name. **Write:** «منذ متى صرت أسمع منك مثل هذا الكلام؟» (still neutral for the reader).

## h3-m4-l3

- Minor: (line 104) «عمّتكم» for "Your aunt" picks a side, like «عمّه» in `h3-m1-l1`; acceptable.
  «وأحد أقاربكم» for "Your cousin" is right: it states no more than the English.
- Minor: (line 138) «يراقب أين تكونون» as in `h3-m1-l1`. **Write:** «أو يتتبّع تنقّلاتكم».

## Rulings on the points the translator was unsure of

- **«إذن لا فرق لو متّ»** for "Then I might as well be dead": keep. It says the same hopeless,
  passive wish, no stronger («الأفضل أن أموت» would be) and no weaker, and an Arabic reader hears it
  as talk of dying.
- **"You do not stay" → «لا تبقوا.»**: right force. The English states a rule the reader follows,
  and the next sentence is an imperative in both languages.
- **"checks" → «يتفحّص»**: keep. It does not read as searching (unlike «يفتّش»), it is the word of
  the Arabic h2, and in this course «يطّلع على» already stands for "go through his payments" in
  `h3-m2-l1` and `h3-m2-l3`, so using it for "checks" too would merge two English words.
- **The agreed sentence in the feminine**: right in every scene. Mila asks (`h3-m3-l2`,
  `h3-m3-l3`), "your daughter" asks (`h3-m4-l3` check 4), and Nadia's dialogue line quotes the answer
  she gave Mila. The generic child of `h3-m3-l2` Try it step 1 takes the masculine, which is right.
- **`h3-m3-l1` check 2 in reported speech**: the same question with the same right answer; keep.
- **`h3-m4-l2` check 2 «منذ متى صرنا نسمع منك…»**: the same question with the same right answer;
  «صرت أسمع» is closer (Minor above).
- **`h3-m2-l3` check 3 «لا داعي للاتصال كل يوم»**: keep. In Arabic this is how a father turns down a
  daily call, and with «لست مريضًا» after it a reader hears a no, not advice. The right answer
  («حسنًا. أيّ الأيام تناسبك؟») and the explanation ("his no") still fit.
- **«أيام العمل» for "weekdays"**: right. The English means the days that are not the weekend, and
  «أيام العمل» means the same in countries whose weekend is Friday and Saturday.
- **Lina's cousin «ابنة عمّها»**: the English gives neither a sex nor a side. Use «أحد أقاربها» /
  «أحد أقاربي», and the same for Noah's cousin.
