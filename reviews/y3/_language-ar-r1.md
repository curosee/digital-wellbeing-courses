# y3: language check ar, round 1

Checked: `translations/ar/y3/course.yml` and the 12 lessons, each beside its English file; the
Arabic y1 and y2 for people, terms and links; `docs/help-wording.md`.

`node scripts/check.mjs --course y3 --translations`: no line about `ar` (the 5 errors are all `fa`
`help.wording`).

Fixed sentences, compared with a script: in all 12 lessons the teen danger sentence, the sentence
for the reader and (in `y3-m2-l2`, `y3-m3-l1`, `y3-m3-l2`, `y3-m3-l3`, `y3-m4-l3`) the sentence
about a friend are byte for byte those of `docs/help-wording.md`, in the same lessons and order as
the English. `## Get help` is first in the five help-first lessons and after `## Takeaway`
elsewhere. No digit under `## Get help` outside link paths. Footnote marks: same marks, same
order, in every lesson. Numbers: all kept; large numbers without a comma (12000, 1316).

The five help-first blocks, step by step against the English: each is complete, in its place, with
every verb in the English order, instructions kept as instructions, nothing added. The screenshot
rule of `y3-m1-l1` (never a screenshot, copy or forward when a picture is on the screen or may be
in the shot; a screenshot of messages and account name where no picture shows is proof; when
unsure, none, the chat kept, name, date and threat on paper) is complete, in the English order and
force, and no sentence reads as permission to copy a picture or as a ban on the allowed proof. The
y1 sentence «ولا حتى لإثبات ما حدث» returns word for word in `y3-m1-l2`. "Think about hurting
yourself" keeps the thinking everywhere («إن فكّرت»؛ «أو يفكّر في إيذاء نفسه»). The doctor rule is
worded as in the Arabic y1 and y2, with no condition of frequency.

The reader is addressed in the masculine singular, as in the Arabic y1 and y2 and as
`help-wording.md` sets for a teenager; women and girls in scenes take the feminine.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | "slip" is «تعثّر», not y2's «زلّة» (see Terms) |
| y3-m1-l1 | pass | none |
| y3-m1-l2 | pass | Minor only |
| y3-m1-l3 | fail | Omar's cousin made a boy («ابن عمّي»); the cast has a girl |
| y3-m2-l1 | pass | Minor only |
| y3-m2-l2 | fail | «لا انتقام» says more than "no hitting back", and names defending a friend "revenge" |
| y3-m2-l3 | pass | Minor only |
| y3-m3-l1 | fail | Help sentence «بسبب عادة نومك» reads as "because of your sleep habit" |
| y3-m3-l2 | pass | Minor only |
| y3-m3-l3 | pass | none |
| y3-m4-l1 | fail | Same help sentence misreading; «التعثّر» and «الترتيبات» differ from y2 |
| y3-m4-l2 | pass | «تعثّر» (see Terms) |
| y3-m4-l3 | fail | Maya's three adults read as four; «انتقام» twice |

## People

All names hold across y1, y2 and y3: Omar «عمر» (15), Maya «مايا» (16), Nour «نور» (17), Adam
«آدم» (14), Leo «ليث», Lina «لينا» (15), Ines «إيناس، ابنة خالتي / ابنة خالتها» (Maya's cousin,
her trusted adult); new: Jonas «مازن» (17, Maya's school), Sam «زياد» (a boy, Lina's friend, 15),
Rana «رنا» (Lina's mother). Each name is one person. Dani «رامي» does not appear in y3, as in the
English. The scenes the translator kept stand as in the English, nothing added, softened or
blaming: a schoolmate asks Maya for a picture; Lina's friend is a boy; «حبيب أو حبيبة» asks for
your location; Nour «تؤذي نفسها منذ بضعة أسابيع»; the message about a dog.

**Omar's cousin (ruling).** The English lines do not mark the cousin's gender ("added my cousin";
"Omar's cousin could no longer see his posts"), and Arabic must choose. `reviews/y3/_cast.md`
fixes it: an unnamed girl. The translator wrote a boy, «ابن عمّي» and «ابن عمّ عمر». That is
wrong, and it also echoes y1, where «ابن عمّه الأكبر منه» is the older cousin of Rami (Dani) at
his grandparents' meal (`translations/ar/y1/lessons/y1-m3-l1.md`): a different family. Write the
girl (fixes under `y3-m1-l3`). The "older cousin" in `y3-m4-l3` question 3 is the reader's, a
figure of one question, not cast; «ابن عمّك الأكبر» may stay.

## Terms

- Keep / adjust / drop «الإبقاء / التعديل / التخلّي»: as y1 and y2, everywhere.
- **Slip.** y2 says «زلّة» (`y2-m4-l2` lines 63 and 101, and its forward link to `y3-m4-l1`:
  «أما ماذا تفعل بعد الزلّة فله درس في الدورة الثالثة»; `y2-m4-l3` line 73: «والبدء من جديد بعد
  زلّة»). y3 says «تعثّر» 23 times, on 18 lines. Use «زلّة» in y3 (lines below). Do not confuse with
  «أفلت مني» ("slipped out") in `y3-m3-l3`, which is right.
- **Set-up.** y2 says «ترتيب» (`y2-m2-l1` lines 12 and 85). y3 says «الترتيبات / ترتيباتك» in five
  places. Use «ترتيبك / ترتيبي», with the pronoun, so that it cannot read as «الترتيب» "the order"
  of `y3-m1-l1` and `y3-m3-l3`.
- School counsellor «مرشد المدرسة», unsafe secret «سرّ غير آمن»: one form each through y3. y2
  uses «مرشد نفسي» for a counsellor in general, not at a school: no conflict.
- «الشخص البالغ الذي اخترته» for "your adult": consistent.

## Links

Every y3 link to y1 or y2 is described as the English describes it; where the Arabic gives a
title, it is the Arabic title of the target: `y2-m1-l2` «اكتم محادثة جماعية وقل متى تردّ» (in
`y3-m2-l1` and `y3-m4-l1`). Forward links from the finished courses:

| From | Calls its target | Target here | Align? |
| --- | --- | --- | --- |
| `y1-m4-l1` → `y3-m1-l1` | «الدورة الثالثة» | «الساعة الأولى حين يهدّدك أحد بنشر صورة» | no: generic, as the English |
| `y2-m1-l2` → `y3-m2-l2` | «درس فيه الخطوات» | «حين ينقلب عليك الناس على الإنترنت: …» | no: generic, as the English |
| `y2-m4-l2` → `y3-m4-l1` | «ماذا تفعل بعد الزلّة … درس في الدورة الثالثة» | section «بعد التعثّر» | yes: the word for "slip" |
| `y2-m4-l3` → course | «الدورة التالية … والاستبعاد أو التعرّض للمضايقة … بعد زلّة» | module «مستبعَد أو مستهدَف»; subtitle «بعد تعثّر» | yes: "slip"; "picked on" Minor |

Changing y3 to «زلّة» aligns both; nothing in y1 or y2 needs to change.

## course.yml

- (subtitle) "…وكيف تبدأ من جديد بعد تعثّر". **Write:** «خطوتك الأولى حين يسوء شيء على الإنترنت، وكيف تساعد صديقًا، وكيف تبدأ من جديد بعد زلّة»
- (goals, 7) **Write:** «كتابة خطتك لما بعد الزلّة، واقتراح تغيير صغير واحد على مجموعة»
- (y3-m4 title) "Setbacks and one change for a group". **Write:** «الزلّات، وتغيير واحد لمجموعة»
- (y3-m4 summary) **Write:** «ماذا تفعل بعد زلّة، وتغيير صغير واحد تجرّبه مجموعة معًا.»
- Minor: "Left out or picked on" is «الاستبعاد أو التعرّض للمضايقة» in y2's description of this course; «مستبعَد أو مستهدَف» may become «الاستبعاد أو المضايقة».

## y3-m1-l1

Help block, five steps, screenshot rule, the law and Take It Down («خدمة [Take It Down](…) لإزالة
الصور»، "which says it can be used anywhere" kept as the English says it): all match.

- Minor: (line 66) «ونحن ننصح بالخطوات الخمس نفسها» "we advise"; English "We would take the same five steps". **Write:** «ونحن نتّبع الخطوات الخمس نفسها في كل حالة من هذه الحالات.»

## y3-m1-l2

Help block, Maya, Jonas «مازن», Nour, Ines: all match.

- Minor: (line 56) «قريبًا مثل ابن عمّ أو ابنة خالة، أو أحد والديك، أو مرشد المدرسة». English: "a cousin, a parent, a school counsellor". «قريبًا مثل» adds "a relative such as". **Write:** «…حتى لو طُلب منك أن تُبقي الأمر سرًّا: ابن عمّ أو ابنة خالة، أو أحد والديك، أو مرشد المدرسة.»

## y3-m1-l3

- (line 43, table day two) «المتابِعون فقط. التعديل: أضفت ابن عمّي». English: "Followers only. Adjust: added my cousin". The cousin is a girl (`_cast.md`). **Write:** «المتابِعون فقط. التعديل: أضفت ابنة عمّي»
- (line 60) «في اليوم الثاني، لم يعد ابن عمّ عمر يستطيع أن يرى منشوراته. لم يتخلَّ عمر عن الإعداد، بل عدّله.» English: "On day two, Omar's cousin could no longer see his posts. He did not drop the setting. He adjusted it." **Write:** «في اليوم الثاني، لم تعد ابنة عمّ عمر تستطيع أن ترى منشوراته. لم يتخلَّ عمر عن الإعداد، بل عدّله.»
- (line 50) «أو استعمله ليراقب أين أنت». English: "or uses it to check on you". «يراقب» is "watches, monitors", the word earlier checks flagged for "checks". **Write:** «أو استعمله ليتفقّد أين أنت، فأخبر شخصًا بالغًا تثق به.»

## y3-m2-l1

- Minor: (line 60) «هل كان هناك سبب لأن أحدًا لم يدعُني؟» is awkward. English: "Was there a reason nobody asked me?" **Write:** «هل كان هناك سبب لأنْ لم يدعُني أحد؟»

## y3-m2-l2

Help block (four sentences, then three fixed), proof exception, Rana, Sam «زياد»: all match.

- (line 62) «**لا انتقام.**» English: "**No hitting back.**" The English means: do not answer an attack with an attack (an insult in return, a shaming post, friends sent to attack). «انتقام» is revenge, a settled score; it says more, and in question 3 it calls defending a friend with an insult "revenge", which it is not. **Write:** «**لا تردّ الهجوم بهجوم.** لا ترسل إهانة مقابل الإهانة. …»
- (line 113) «ونشره يفضح أحدًا أمام الناس، وهذا انتقام.» English: "and that is hitting back". **Write:** «ونشره يفضح أحدًا أمام الناس، وهذا ردّ للهجوم بهجوم.»
- (line 120) «الإهانة في المحادثة انتقام، وتُبقي المحادثة مستمرة.» English: "An insult in the chat is hitting back". **Write:** «الإهانة في المحادثة ردّ للهجوم بهجوم، وتُبقي المحادثة مستمرة.»
- Minor: (line 120) «من دون أن تراقبه المحادثة». English: "without the chat watching". **Write:** «بعيدًا عن أعين المحادثة.»

## y3-m2-l3

- Minor: (line 34) «ابن عمّ أو ابنة خالة» for "a cousin": acceptable here; keep the same pair everywhere (it is also in `y3-m3-l1` line 81).

## y3-m3-l1

- (line 128, Get help) «وإذا تضرّر بسبب عادة نومك أو دراستك أو صداقاتك أو مزاجك، …» English: "If a habit costs you sleep, school work, friends or your mood". Without vowels «عادة نومك» reads as "your sleep habit", and the sentence loses its subject. **Write:** «وإذا تضرّر نومك أو دراستك أو صداقاتك أو مزاجك بسبب عادة ما، فقاعدة المساعدة في [الدورة الأولى](/courses/see-what-your-phone-does/lessons/y1-m1-l1) تبقى قائمة: هذا يكفي لتخبر شخصًا بالغًا تثق به وتسأل طبيبًا.»
- Minor: (line 18) «لم تقارن أي دراسة بين هذه الردود بين الأصدقاء». **Write:** «لم تقارن أي دراسة هذه الردود حين تكون بين أصدقاء، لذلك هذا رأينا.»

## y3-m3-l2

Help block, Nour's secret, the promise taken back, "ask about suicide": all match. Kids Helpline
in Latin script, glossed «خدمة الاستشارة الأسترالية للصغار والشباب» (English "Australia's
counselling service for young people"): right, and nowhere presented as available outside
Australia.

- Minor: (line 28) «ويقول خط Kids Helpline الأسترالي» but «خدمة Kids Helpline» at line 41. **Write:** «وتقول خدمة Kids Helpline الأسترالية للمراهقين ألّا يعدوا بإبقاء مشاعر صديقهم الانتحارية سرًّا.»
- Minor: (line 72) «قد يُشعرك بأنك تخون الثقة». English: "telling can feel like breaking trust". «تخون» is "betray", heavier for a frightened reader. **Write:** «ويقول Kids Helpline إن الإخبار قد يبدو كأنه نقضٌ للثقة، وإنه يُظهر الاهتمام.»
- Minor: (line 78) «فاذهب إلى شخص ثانٍ». **Write:** «فاذهب إلى شخص بالغ ثانٍ.»

## y3-m3-l3

No problem found.

## y3-m4-l1

Thursday, Friday, Saturday are kept in the English order and agree through the lesson (exam
Thursday for Friday, phone in bed Thursday and Friday nights, Saturday morning). Numbers 59, 66,
106, 154, 4, 335, 96 and 20 match.

- (line 120, Get help) «وإذا تضرّر بسبب عادة نومك أو دراستك…» Same misreading as `y3-m3-l1`. **Write:** «هذا الدرس عن الزلّات العادية. وإذا تضرّر نومك أو دراستك أو صداقاتك أو مزاجك بسبب عادة ما، فقاعدة المساعدة في [الدورة الأولى](/courses/see-what-your-phone-does/lessons/y1-m1-l1) تبقى قائمة: هذا يكفي لتخبر شخصًا بالغًا تثق به وتسأل طبيبًا. لا يلزمك أن تحاول عددًا معيّنًا من المرات أولًا.»
- "Slip" as y2, «زلّة»:
  - (summary) **Write:** «…اكتب الآن ماذا تفعل بعد الزلّة.»
  - (goal) **Write:** «كتابة خطتك لما بعد الزلّة: السؤال الذي تسأله، والشيء الواحد الذي تغيّره، ومتى تبدأ من جديد.»
  - (line 16) **Write:** «زلّة مبكرة كهذه تُظهر أن الروتين لا يناسبك.»
  - (line 54) **Write:** «### بعد الزلّة»
  - (line 56) **Write:** «إذن الزلّة في الأسبوع الثالث ليست حكمًا على زياد. وما تفعله بعد الزلّة رأينا نحن. لم نجد دراسة اختبرت خطة كهذه للهواتف.»
  - (line 64) **Write:** «| زلّتي | الهاتف في سريري في ليلة قبل يوم دراسي |»
  - (line 76) **Write:** «1. **زلّتي.** كيف تبدو الزلّة في هذا التغيير، في سطر واحد.»
  - (line 89) **Write:** «**If that fails:** أقع في زلّة من جديد في الأسبوع نفسه. عندها أجعل التغيير أصغر، مثلًا في الليالي التي تسبق أيام الدراسة فقط، وأبدأ من جديد به.»
  - (line 116) **Write:** «…لذلك خطّط لزلّتك الآن: ما الذي كان مختلفًا، وتغيير واحد، والفرصة التالية.»
- "Set-up" as y2, «ترتيب»:
  - (line 59) **Write:** «2. **غيّر شيئًا واحدًا في ترتيبك.** …»
  - (line 67) **Write:** «| التغيير | شيء واحد في ترتيبي. هذه المرة: رسالة إلى المحادثة عند 21:30 |»
  - (line 78) **Write:** «3. **التغيير.** شيء واحد في ترتيبك تستطيع أن تحرّكه: مكان، أو وقت، أو إعداد، أو جملة تقولها لأحد.»
  - (line 105) **Write:** «اليومان يقولان لك شيئًا عن ترتيبك: امتحان، أو زيارة، أو محادثة مزدحمة. والقاعدة الأشدّ بعد الزلّة عقوبة، وتجعل احتمال أن تُنهي الزلّةُ التالية التغييرَ أكبر. وهذه النقطة الأخيرة رأينا نحن.»

## y3-m4-l2

- (line 12) «في الدرس السابق خطّطت لتعثّر خاص بك.» **Write:** «في الدرس السابق خطّطت لزلّة خاصة بك.»

## y3-m4-l3

- (line 46) «والليلة تعدّ ثلاثة أشخاص بالغين: إيناس، ابنة خالتها، وأمها، ومرشد المدرسة…» English: "three adults: her cousin Ines, her mother, and the school counsellor". In a list, the comma after «إيناس» makes four items, and «أمها» can attach to Ines. Use the y1 form «ابنة خالتها إيناس» (`y1-m2-l2` line 65). **Write:** «والليلة تعدّ ثلاثة أشخاص بالغين: ابنة خالتها إيناس، وأمها، ومرشد المدرسة الذي أضافته بعد رسالة نور.»
- (line 91) «تقبل. أنت لا تنتقم بنفسك، إذن القاعدة محترمة.» English: "You are not hitting back yourself, so the rule holds." **Write:** «تقبل. أنت لا تردّ الهجوم بهجوم بنفسك، إذن القاعدة محترمة.»
- (line 95) «أن ترسل أحدًا ليهاجم عنك انتقام.» English: "Sending someone to attack for you is hitting back." **Write:** «أن ترسل أحدًا ليهاجم عنك ردٌّ للهجوم بهجوم. والنكتة ردّ، وأنت لست مدينًا بأي ردّ.»
- (line 24) **Write:** «[بعد الزلّة](/courses/hard-moments-other-people-long-run/lessons/y3-m4-l1)»
- (line 56) **Write:** «وستكون بعض تغييراتك قد تعرّضت لزلّة حتى ذلك الحين، وأسطرك الأربعة لما بعد الزلّة تقول ماذا تفعل.»
- (line 109) **Write:** «> الزلّة تقول لك شيئًا عن ترتيبك. والخطة نفسها لكل تغيير: اقرأ السبب، وغيّر شيئًا واحدًا، وابدأ من جديد عند الفرصة التالية.»
- Minor: (line 117, Get help) «وإذا تضرّر بسبب شيء نومك…» **Write:** «وإذا تضرّر نومك أو دراستك أو صداقاتك أو مزاجك بسبب شيء ما، …»
- Minor: (line 97) «على الأرجح ليس الأمر شيئًا.» **Write:** «على الأرجح لا شيء.»
