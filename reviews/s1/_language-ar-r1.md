# s1: language check ar, round 1

Checked against the English lessons and `course.yml`, `docs/standard.md`, `docs/help-wording.md`,
the translation section of `docs/format.md`, the site's `messages/ar.json` and the Arabic p1 with
its two language reviews. `node scripts/check.mjs --course s1 --translations` reports no line for
`ar`. Its only translation errors are `help.wording` errors in nine `fa` files.

**What holds everywhere.**

- **Help sentences.** Under `## Get help`, all 12 lessons hold the danger sentence and the row `s`
  sentence byte for byte as in `docs/help-wording.md`, in that order, after `## Takeaway` as in
  the English.
- **Safety and facts.** No "not", "never", "today", "you do not need to wait" or "you do not need
  to be sure" is lost. The rule against an unreachable reader survives in m3-l2, m3-l3 and m4-l2,
  and so does the control sentence in m4-l1. Every number, year, percentage, footnote mark, link
  and right answer matches the English, including the sums of m3-l3 (66 waits, 28 left, 11
  against 26) and m4-l2 (five ticks, one half, one empty).
- **Hedges.** "We found no study", "our view", "read as the abstract", "one small trial does not
  settle the question" and "no measurable difference" all survive without becoming stronger.
- **Register.** Plural address to the reader throughout. Characters' quoted speech to one person
  is singular and agrees with that person.
- **Site terms.** The plan labels in the m4-l2 figure match the site's «إذا / عندها / وإن لم ينجح
  ذلك». «اطلب المساعدة» is the site's heading for Get help. «بدل التصفّح» is the title of the
  pocket aid in `curosee-content`. "Feed", "autoplay" and "pickups" are p1's «شريط المحتوى»,
  «التشغيل التلقائي» and «التقاط الهاتف».
- **Clean text.** No Persian letters or digits, no ZWNJ, no Latin words outside links, footnote
  keys, ICD-11 and DSM-5. No accented Latin letters, no placeholder, no exclamation mark, no dash
  used as punctuation and no emoji. No text of another language and no half-applied replacement
  reached any `ar` file.
- **Names.** Dani is «رامي» everywhere, and Adam is «ريم» everywhere (see question 1).

Three lessons fail, each on one sentence that a reader can misread:

- «تكفي ساعة» in m3-l3 reads as "an hour is enough".
- The caption of the m4-l1 figure says the opposite of the right column.
- «نصفا علامة» in m4-l2 reads as one mark cut in two, in the check question whose answer counts
  days.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| s1-m1-l1 | pass | Minor only |
| s1-m1-l2 | pass | Minor only (an addition tied to question 1) |
| s1-m1-l3 | pass | None |
| s1-m2-l1 | pass | Minor only |
| s1-m2-l2 | pass | Minor only |
| s1-m2-l3 | pass | Minor only (marks, see question 2) |
| s1-m3-l1 | pass | None |
| s1-m3-l2 | pass | Minor only |
| s1-m3-l3 | fail | «تكفي ساعة» reads as "an hour is enough" in a one-minute wait |
| s1-m4-l1 | fail | The figure caption contradicts the right column |
| s1-m4-l2 | fail | «نصفا علامة» in a check question that counts days |
| s1-m4-l3 | pass | None |

## course.yml

- Minor: (line 45) "المجرِّب". English: "First experimenter". "First" is dropped, and the badge
  of module 4 then sounds like a final title. **Write:** «المجرِّب الأول»

## s1-m1-l1

- Minor: (line 5) "نسخ وقت هاتفكم أمس من تقرير الهاتف، وكتابته بجانب تخمينكم." English: "Count
  yesterday's phone time from your phone's report". The goal's checkable verb is "count".
  **Write:** «حساب وقت هاتفكم أمس من تقرير الهاتف، وكتابته بجانب تخمينكم.»
- Minor: (line 85) "كم تظن أنني قضيت على هاتفي هذا المساء؟" English: "How long do you think I was
  on my phone this evening?" «قضيت» is left without its object. **Write:** «كم من الوقت تظن أنني
  قضيت على هاتفي هذا المساء؟»
- Minor: (line 108) "والتقرير لا يستطيع أن يقول أيّ الدقائق كانت تستحق." English: "the report
  cannot say which minutes were worth it". «تستحق» needs a complement. **Write:** «والتقرير لا
  يستطيع أن يقول أيّ الدقائق كانت تستحقّ ذلك.»

## s1-m1-l2

- Minor: (line 22) "مايا عمرها 22 سنة، طالبة، وتتقاسم شقة مع زميلة لها." English: "she shares a
  flat". The flatmate's gender is added (see question 1). «زميلة لها» alone reads as "a colleague
  or classmate", and the flatmate works. m4-l1 says «زميلتها في السكن». **Write:** «مايا عمرها 22
  سنة، طالبة، وتتقاسم شقة مع زميلة سكن.» If the adaptation is reverted: «مايا عمرها 22 سنة، طالبة،
  وتسكن في شقة مشتركة.»

## s1-m2-l1

- Minor: (line 16) "كم كانت الفيديوهات في شريط المحتوى عنده جيدة." English: "How good the videos
  in his feed were." Correct, but it reads as a translation. **Write:** «ما مدى جودة الفيديوهات في
  شريط المحتوى عنده.»

## s1-m2-l2

- Minor: (line 77) "ما دمت تصل إلى عملك في الوقت، فأنت بخير." English: "If you still get to work
  on time, you are fine." «في الوقت» alone is incomplete in written Arabic. **Write:** «ما دمت تصل
  إلى عملك في موعدك، فأنت بخير.»

## s1-m2-l3

- Minor: (line 32 and the rest of the lesson) The marks ع / ت / ب are consistent and correct (see
  question 2). Two weaknesses:
  - ت and ب share one shape and differ only in their dots. On a hand-marked paper they are the
    easiest pair to confuse, and they are exactly the pair that separates "held" from "did not
    hold".
  - «عند» appears in the definitions of both ع and ت.

  **Write:** «العلامات الثلاث حروف. **ع**: توقفت عند نقطتي. **ت**: توقفت مع النهاية التالية، حين
  انتهى المقطع أو المنشور الذي على الشاشة. **ل**: توقفت لاحقًا.» Then replace ب with ل in the
  table (Tuesday), the Try it step 3, the If that fails line and check question 1
  («ع، ت، ت، ل، ت»).
- Minor: (line 48) "شارك نحو 2,000 متطوع بالغ". Readers in the Maghreb write the decimal point
  as a comma. p1 has the same form («355,358»), so this is a choice for both courses. **Write:**
  «شارك نحو 2000 متطوع بالغ»
- Minor: (line 88) "حجم نقطة التوقف. عشرون منشورًا أسهل من عشرة." English: "Twenty posts are
  easier to keep than ten." "To keep" is dropped. **Write:** «حجم نقطة التوقف. الالتزام بعشرين
  منشورًا أسهل من الالتزام بعشرة.»

## s1-m3-l2

- Minor: (line 22) "الدافع: نظرة واحدة لأرى هل أرسلت أختي مقطعًا." English: "Urge: one look for
  a clip from her sister." The narration switches to the first person for one item of four.
  **Write:** «الدافع: نظرة واحدة بحثًا عن مقطع من أختها.»
- Minor: (line 34) "**مايا:** نعم. هذا هو." English: "Yes. That is it." This is a calque.
  **Write:** «**مايا:** نعم. هذا بالضبط.»
- Minor: (line 51) "أختي. أحد موجود حين تكون الشقة هادئة." «أحد» in a positive sentence reads
  oddly. **Write:** «أختي. شخص معي حين تكون الشقة هادئة.»
- Minor: (line 89) "أما الردّ الثالث فيسأل لماذا وُجدت الحلقة". English: "asks what the loop is
  for". **Write:** «أما الردّ الثالث فيسأل عمّا تقدّمه الحلقة»
- Minor: (line 96) "والعدد لا يقول لماذا كانت تلك الساعة." English: "a count does not say what the
  hour was for". **Write:** «والعدد لا يقول ماذا قدّمت تلك الساعة.»

## s1-m3-l3

- (line 64) "اقلبوا الهاتف على وجهه وانتظروا دقيقة واحدة. تكفي ساعة، أو العدّ ببطء حتى
  الستين." English: "A clock will do, or sixty slow counts." «ساعة» first reads as "an hour", so
  the sentence says "an hour is enough" right after "wait one minute". **Write:** «يكفي أن تنظروا
  إلى ساعة، أو أن تعدّوا ببطء حتى الستين.»

## s1-m4-l1

- (line 49) "caption: السطر الأخير في كل عمود هو ما لا يراه." English: "The last line of each
  column is its blind spot." "Is what it does not see" is wrong for the right column, whose last
  line «الساعات التي تتشاركونها فقط» is what the person does see. **Write:** «caption: السطر
  الأخير في كل عمود يبيّن ما يفوته.»

## s1-m4-l2

- (line 99) "أو خذوا هذه: أربع علامات صح، ونصفا علامة، ومربع فارغ واحد." English: "four ticks,
  two half ticks and one empty box". «نصفا علامة» reads as two halves of one mark, which is one
  mark. The right answer, "six days", needs two boxes. **Write:** «أو خذوا هذه: أربع علامات صح،
  ونصف علامة في يومين، ومربع فارغ واحد.»
- Minor: (line 55) "بعض الأسطر تُبقي الشاشة." English: "Some lines keep the screen." **Write:**
  «وفي بعض هذه الأسطر تبقى الشاشة.»

## Translator's questions

### 1. Adam became ريم

**Carried through in s1: yes, completely.** The 38 lines that name Adam in the English (m3-l1 9,
m3-l2 8, m3-l3 6, m4-l1 9, m4-l2 6) name ريم in the same places. Every verb, pronoun and
adjective that refers to her is feminine:

- **m3-l1.** The scene, the figure note «قبل أن تقرّر», check question 1 and its options
  («لأنها تفعل ذلك... دون أن تفكر»), and the explanation of question 3.
- **m3-l2.** Every line of the dialogue («احذفي»، «أنتِ لا تفهمين»، «آسفة»، «تبحثين... فتجدين»)
  and «احتاجت منها».
- **m3-l3.** The scene, «صفحة ريم», «يدها», «تُبقي ريم», and «عند ريم» in check question 1.
- **m4-l1.** The guess and its three options. Every line of the dialogue, in both directions
  («ترينني»، «تنظرين»، «قلتِ... وواصلتِ»، «تستطيعين أن تتركيه»، «أخبريني»). The three moves, and
  «اتركيه».
- **m4-l2.** The scene, the figure note «خلفها», the seven boxes, «معطفها».

**Facts.** No number, fact or right answer depends on the change. Two side changes follow from it
and are not facts:

- Adam's unnamed friend became a woman: «رسالة من صديقة», «صديقة قد كتبت لها» (m3-l1) and «بيت
  صديقة» (m4-l2).
- m1-l2 adds that Maya's flatmate is a woman: «مع زميلة لها». The English does not say.

The m3-l3 column headers «انتظرت، ففتحت / انتظرت، فتركته» read as first person. They fit ريم's
page and the reader's page alike, and would not change if the adaptation were reverted.
`course.yml` and the review lesson (m4-l3) never name Adam, so nothing changes there.

**Do the scenes read naturally?** Yes. Two young women sharing a flat, a kitchen and meals reads
as ordinary everywhere from the Gulf to the Maghreb. The lift scene, the bad turn and repair in
m3-l2, and the hurt answer and second try in m4-l1 all read as written in Arabic. The only rough
spot is «زميلة لها» in m1-l2 (above).

**What breaks if it is kept:**

1. **The same Adam returns.** He is in s2 (s2-m3-l2, s2-m3-l3: his room in the shared flat, his
   parents and his sister) and in s3 (s3-m3-l1, s3-m3-l3, s3-m4-l1, s3-m4-l2).
   `reviews/s3/_cast.md` says that he and Maya "are the same people as in s1 and s2". The ar
   translators of s2 and s3 must carry ريم, with every feminine form, or the Arabic reader meets
   a different person.
2. **s3 brings the same situation back.** In s3, Ali, a man of 27, moves into the flat and eats at
   the kitchen table with Maya and Adam (s3-m4-l1, s3-m4-l2). With ريم, the Arabic s3 shows an
   unmarried man sharing a flat and meals with two women. To stay consistent, Ali would also have
   to become a woman in ar, in every lesson and table where he appears.
3. **The languages diverge.** Arabic is the only language where this person is a woman: fr and fa
   keep Adam, and es renames him Diego but keeps him a man. `reviews/s1/_cast.md` and any later cast files would need a line recording the ar
   exception, so that a checker does not "correct" it.
4. **The rule may not cover it.** `docs/format.md` says "Names in scenes may change." It does not
   say that a character's gender may. If the owner keeps the change, that rule needs one sentence
   that allows it. Otherwise each later language check will raise the same question.

**What would have to change if it is reverted:** ريم becomes آدم in every line listed above. Then
every feminine form that refers to the character becomes masculine. Forms that address or describe
Maya stay feminine. The main forms are:

| Lesson | Change |
| --- | --- |
| m3-l1 | «تدخل → يدخل», «يكون هاتفها في يدها → هاتفه في يده», «تفتح → يفتح», «قبل أن تقرّر → يقرّر», «لأنها تفعل... تفكر → لأنه يفعل... يفكر», «يدها إلى جيبها → يده إلى جيبه» |
| m3-l2 | «احذفي → احذف», «أنتِ لا تفهمين → أنتَ لا تفهم», «آسفة → آسف», «تبحثين... فتجدين → تبحث... فتجد», «احتاجت منها → احتاجت منه» |
| m3-l3 | «يد ريم عند جيبها → يد آدم عند جيبه», «تقلب... يدها، تعدّ، تكون، تسأل نفسها، وتتركه → masculine», «يُضحكها → يُضحكه», «صفحتها → صفحته», «اكتفت → اكتفى», «فتحها → فتحه», «يدها أسرع من خطتها → يده... خطته», «تُبقي → يُبقي» |
| m4-l1 | «زميلتها في السكن → زميله في السكن», «ترينني → تراني», «تنظرين → تنظر», «أنتِ سألتِ → أنتَ سألتَ», «قلتِ... وواصلتِ → قلتَ... وواصلتَ», «تستطيعين أن تتركيه... كما تعرفين → تستطيع أن تتركه... كما تعرف», «آسفة → آسف», «اتركيه → اتركه» |
| m4-l2 | «خلفها → خلفه», «تأكل وحدها → يأكل وحده», «معطفها → معطفه» |

Two quoted lines change only in the person they address: «أنتِ أيضًا» stays (said to Maya), and
«وأنتِ أيضًا على هاتفك» stays. The friend may go back to «صديق», and «مع زميلة لها» in m1-l2 goes
(see the m1-l2 note). The check questions, tables and numbers need no other change.

### 2. The marks ع / ت / ب

They are used only in m2-l3, as in the English, and consistently in all eight places:

- the definitions
- the table (S, L, N, S, N becomes ع، ب، ت، ع، ت)
- «"ع" و"ت" كلتاهما تُحسب»
- Try it step 3
- the If-then lines (ت, then ب)
- check question 1 («ع، ت، ت، ب، ت», four of five held)
- its explanation
- check question 3 (ت)

Each matches its meaning, through the word the definition gives: ع from «عند نقطتي», ت from
«النهاية التالية», ب from «بعد ذلك». The right answers still hold. For the reader, ت and ب differ
only in their dots, and they are the held/not-held pair. «عند» also appears in the definition of
ت. **Ruling: keep ع and ت, and replace ب with ل («توقفت لاحقًا»).** This also matches the English
L. The exact sentences are in the m2-l3 notes.

### 3. «الإبقاء أو التعديل أو التخلّي» instead of the sheet's «أستمر / أعدّل / أتوقف»

**One term throughout: yes.** The heading of m1-l3 and every "decide" step use the three nouns:

- m1-l3 Try it
- m2-l3 Try it and the Q1 explanation
- m3-l3 Try it
- m4-l2 Try it

The body text uses the same three roots: «أبقوا / عدّلوا / تخلّوا», «تتخلّى سارة عن التدوين»,
«تُبقي ريم», and «تُبقونه / تعدّلونه / تتخلّون عنه» in m3-l3 question 3.

**Ruling: keep it in s1.** «أتوقف» for "drop" would collide with this course's own vocabulary of
stopping. Module 2 is about «نقطة التوقف» and «توقفت عند نقطتي», so "drop the stop" would become
«أتوقف عن نقطة التوقف». In m3-l3, "drop the wait" would sit next to «أفتح أم أترك؟». p1 has no
such collision, so its use of the sheet's words is right there.

**A reader who prints the site's sheet** finds the same three choices in the same order. أعدّل
shares its root with التعديل, and the sheet's own line «لماذا، وما الذي أغيّره» explains the rest.
s1 never sends the reader to that sheet, because its tasks are on blank paper. So the reader can
find their way, and no change is needed. Record the difference for the owner: if the sheet's words
are ever changed site-wide, «أتخلّى» for "drop" would suit both courses.

### 4. "Left end / right end" as "one end / the other end"

**Ruling: keep.** The site's charts are drawn mirrored in RTL (`createFrame(..., 'rtl')` in
`src/components/charts`). On the Arabic page, the scale figure of m1-l2 therefore puts «أسوأ
بعده» on the right. "Left end" would have told the reader to draw the paper as the mirror of the
figure above it. No later sentence depends on the side: check question 1 says «مرة قرب كل طرف من
الخط», and the m4-l3 scale names no side. The order of the three words («أسوأ بعده», then «محايد»
in the middle, then «يستحقّ وقته») keeps all that matters.

### 5. The doctor rule

**The same in all 12 lessons: yes.** The core «إذا تضرّر نومكم أو عملكم أو دراستكم أو صداقاتكم أو
مزاجكم، فهذا يكفي لتسألوا طبيبًا» appears in every lesson, word for word. It is in `## Get help`
everywhere, twice in m2-l2 (the rule in the lesson, and Get help) and also in m3-l3 check question
3.

The only additions follow the English where the English itself varies:

| Lesson | English | Arabic addition |
| --- | --- | --- |
| m1-l1, m2-l1 | "If your phone use costs you" | «بسبب استخدامكم للهاتف» |
| m2-l3 | "If this use also costs you" | «بسبب هذا الاستخدام أيضًا» |
| m3-l3 | "If this app also costs you" | «بسبب هذا التطبيق أيضًا» |

In m1-l1 and m2-l2, «ولا تحتاجون إلى أن تتأكدوا من أن الهاتف هو السبب» still follows, so «بسبب»
does not become a condition. No number of signs or length of time is put before asking. "One cost
is enough", "you do not need a second sign" and "you do not need to wait" are all kept. «صداقاتكم»
and «دراستكم» follow p1 («صداقاته», «دراسته»).

### 6. Latin names and numbers inside Arabic lines

**Ruling: they display in the right order.**

- **Latin names.** «ICD-11» and «DSM-5» each form one left-to-right run, because the digits follow
  Latin letters. «لا يذكر ICD-11 ولا DSM-5 «إدمانًا...»» reads correctly from right to left. «Find
  A Helpline» is inside the fixed sentence, and the full stop after the link falls on the Arabic
  side.
- **Times and percentages.** Times use a colon («21:30», «7:40»), which stays inside the number.
  «16٪», «36٪», «89٪» and «5٪» use the Arabic percent sign, attached to the digits as p1 does.
- **Durations.** «4 س 10 د» and «1 س 25 د» read in the right order.
- **Lines that start with a digit.** The captions that start with «49» take their direction from
  the first Arabic letter.
- **Square brackets.** The brackets of «إذا [المحفّز]، عندها [الطريقة الأخرى].» are mirrored
  correctly, and they are not read as links.

The only number to reconsider is «2,000» in m2-l3, for Maghreb readers (minor, above).
