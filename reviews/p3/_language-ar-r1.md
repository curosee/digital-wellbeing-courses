# p3: language check ar, round 1

Checked: `translations/ar/p3/course.yml` and the 13 lessons beside `courses/p3/`, with `docs/standard.md`, `docs/help-wording.md`, `docs/format.md` (Translations), `reviews/p3/_cast.md`, `translations/ar/p1/`, `translations/ar/p2/`, the site's `messages/ar.json`, and the Arabic titles in `curosee-content` (pocket aid `connection-first`, article `child-blackmailed-online`).

`node scripts/check.mjs --course p3 --translations`: no line about `ar` (0 errors, 0 warnings; the 5 notes are `card.abstract-cited` on the English files).

Checked with a tool:

- **Fixed sentences.** In all 13 lessons the danger sentence and the parent's sentence under `## Get help` match `docs/help-wording.md` byte for byte, in the same lessons as the English. `## Get help` stands where the English has it: first in m2-l2, after `## Takeaway` elsewhere. No digit under `## Get help`, apart from lesson ids inside links.
- **Doctor rule.** The Arabic p1 and p2 sentence («إذا تضرّر نوم طفلكم أو دراسته أو صداقاته أو مزاجه، فهذا يكفي لتسألوا طبيبه») stands in the 11 lessons where the English has the rule. No condition of frequency is added. "Do not finish the seven days/the week first" is kept (m1-l3, m3-l3, m4-l2).
- **The exception sentence.** It is byte-identical in m1-l1, m1-l3, m2-l3 and m2-l4, as the English is. All four instructions are there, in order: thank, take no phone, ban no app, listen to all of it. Also "do not ask to see it" and "then read Get help below, today".
- **Footnotes, numbers, links.** The footnote marks are the same, and in the same order, in every lesson. Every number is the English one; ages are written as words where Arabic does («دون السادسة», «في العاشرة»). Thousands take a comma (25,101; 1,458; 1,060; 3,843), as in the Arabic p1 and p2. Times use a colon, as in p2.
- **Link texts.** No link in p3 uses a lesson title as its text in English or in Arabic. Each link has a short label that describes the target. None misnames its target: «خريطة الشاشات» for p1-m4-l1, «جلسة المراجعة الأسبوعية» for p2-m1-l3, and the four module names in m4-l3 match `course.yml`. The article title in m2-l2 («طفلي يتعرّض للابتزاز الإلكتروني: ماذا أفعل الآن؟») and «القرب أولًا» match the content repository.
- **Site terms.** The site terms match `messages/ar.json`: «ورقة الملاحظة», «خريطة الشاشات», the screen map's marks and «أسبوع من العلامات» / «الليل», «اطلب المساعدة», «التشغيل التلقائي», «نقطة التوقف», «خطة الإعلام العائلية», «الاتفاق العائلي حول الشاشات».

Safety passes everywhere, apart from the "first sentence" (below):

- **m2-l2, `## Get help`.** It stands before the guess, complete, and in four sentences plus the fixed ones. Every verb is there, in the English order: stay, say it is not their fault; nobody answers, pays or deletes; do not screenshot, copy, forward or show, «حتى لو كانت مزيّفة أو مصنوعة بالذكاء الاصطناعي»; report the account; police or child protection «اليوم».
- **m1-l1 and m1-l3.** Both keep «حتى لو كانت مزيّفة» and «بلّغوا عن الحساب».
- **The screenshot rule.** It is as the English has it in m2-l1 (step 2) and m2-l2 ("Proof without the picture", check 1).
- **The six steps and their sources.** Kept, with "the first hour", "the same day" and the rule on copies marked as ours.
- **When the person is at home or in the family, or the police are not safe.** Kept in m2-l2, m2-l4, m2-l1 and m3-l1.
- **The promise.** «لن آخذ هاتفك أولًا» is the same in the guess, the goal, m2-l4 and m4-l3. «أولًا؟» and the explanation «أولًا. أستمع، ثم نقرّر معًا» keep what "first" means, and m4-l3 check 2 repeats it («"أولًا" تعني أنكم تستمعون، وتقرّرون معًا…»).

Facts pass:

- **ADHD review (m3-l2).** Both directions are kept, read as its abstract, and «أكثر ثباتًا مع الاستخدام الإشكالي منها مع وقت الشاشة» is kept too.
- **Survey (m2-l1).** 2017 to 2019, 19 countries, 15 reported.
- **Ten reasons (m2-l1).** The two at 15% are named in the caption.
- **"Leaning on AI tools" (m2-l3).** It is «الدرجة العالية في الاعتماد», a score, not an amount of use.
- **"We found no…" and "one study found no…".** These are never turned into "no study found".
- **Authors' version (m4-l1).** It is «النسخة التي أعدّها مؤلفوه قبل نشره في المجلة», not «مخطوطة».
- **Odds.** There are none in the English p3. The Dutch study's "chance" is «احتمال», as the English says.

Terms:

- **Keep, adjust or drop.** «الإبقاء أو التعديل أو التخلّي» throughout. m1-l3 names the sheet's «أستمر أو أعدّل أو أتوقف» beside it, as p2-m1-l3 does, and this matches the sheet (`afterTitle`).
- **Other terms.** The check-in is «جلسة المراجعة». A routine is «روتين», and the one "habit" (m2-l3) is «العادة», kept apart. "Set-ups" are «الترتيبات», as in p2.

People:

- **Names and family.** رنا، لمى، ريم، علي، أمينة، خالد، زياد، ليلى، منى and «الجدّة». Ages, families and relationships are as in the English. «أمه» appears only in m3-l3, where the English says "his mother".
- **Uniqueness.** Each name is used for one person, and no name is fused with a word for a relative.
- **One clash.** «يوسف» is a person of the Arabic p1 (see m1-l2).

There are no exclamation marks, dashes as punctuation, emojis, stray English or dialect. The Latin names (Find A Helpline, Take It Down) display in the right order.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | No problem found |
| p3-m1-l1 | pass | No problem found |
| p3-m1-l2 | fail | People: Noah is «يوسف», the name of Leo (4) in the Arabic p1; the reader apologises as a man («أنا آسف») |
| p3-m1-l3 | pass | Minor only |
| p3-m2-l1 | fail | Safety: "You will not be in trouble with me" became «لن أعاقبك على شيء»; «يوسف» as in m1-l2 |
| p3-m2-l2 | fail | Safety: the first sentence says «لن أعاقبك على شيء» (twice); «يوسف»; «أنا مضطرب» in the plan |
| p3-m2-l3 | pass | Minor only |
| p3-m2-l4 | fail | Safety: «لن أعاقبك على شيء» on card 3 and in check 2 |
| p3-m3-l1 | fail | Language: the reader speaks as a man («وأنا قلق») |
| p3-m3-l2 | pass | Minor only |
| p3-m3-l3 | pass | Minor only |
| p3-m4-l1 | pass | No problem found |
| p3-m4-l2 | pass | Minor only |
| p3-m4-l3 | pass | No problem found |

## Rulings on the translator's unsure points

**1. «لن أعاقبك على شيء» for "You are not in trouble with me".** Not what the English promises. It is used the same way in all five places (m2-l1 Try it; m2-l2 the first sentence and the figure note; m2-l4 card 3 and check 2), but it says both more and less than the English.

- **More:** «على شيء» ("for anything") reads as a blanket promise about anything the child ever did or does. The English states that the child is not in trouble with the parent over this, now.
- **Less:** "in trouble" covers blame and anger, not only punishment.
- **What it keeps:** "with me" survives, because the subject is the parent, and that is right.

The Arabic y3 already renders the same idea as «لن تقع في أي مشكلة». **Write:**

- m2-l1, where the English is in the future: «لن تقع في مشكلة معي.»
- The other four, where it is in the present: «لستَ في مشكلة معي.»

Use the same words in all five places (details under each lesson).

**2. «أمريكا» for "US" in the m2-l1 caption.** Acceptable. Readers from the Gulf to the Maghreb read it as the United States, and the text above already says «استطلاع أمريكي». If the team prefers the formal name, «الولايات المتحدة» fits in 198 characters when «سنة» after «17» is dropped: «الولايات المتحدة، 2020، أعمار 9 إلى 17 لم يخبروا أحدًا بتجربة قد تكون ضارة على الإنترنت، ويمكن ذكر عدة أسباب. من الأسباب العشرة، لا يظهر: الخوف من الشرطة 15، والشعور بالذنب 15، وثلاثة عند 8٪ أو أقل.»

**3. «مع أقاربك» for "with your cousins", and «صديقة» for "a friend" (m1-l3).** Both are acceptable, and each right answer still follows.

- **«مع أقاربك».** "Cousin" in Arabic forces a side of the family and a gender. «أقاربك» says a little less, and no later lesson uses the cousins. Rosa's Sunday reply is still a say-back of Mila's answer, so the point of the table (Monday is the line without one) is unchanged.
- **«صديقة».** In check 1 the friend becomes a girl. The option «أكثر. عن صديقة.» matches the story the daughter told, so it is still the right answer. Nothing in p3 contradicts it: Lea/ريم is another person, named.

**4. The dual in m2-l1 («فأخبراني… لن آخذ هاتفيكما أولًا»).** Correct, and it is what a parent speaking MSA to two children says. When Noah answers alone, Ali switches to the singular («سلامتك… سأقول لك»), which is also right. Keep it.

**5. "First".** «لن آخذ هاتفك أولًا» with «أولًا؟» and «أولًا. أستمع، ثم نقرّر معًا» keeps the lesson's meaning: not as a first move, I listen, we decide, and a change for safety is announced. Keep it.

**6. The three cards.** All three are «بطاقة» (the six-step card in m2-l2, the question cards in m2-l4, the ending card in m3-l2 and m4-l3 check 3), as the English uses one word. They are never confused: each lesson has one kind, and m4-l3 check 3 sits in the context of the ending. Keep them.

**7. Names of bodies.** The descriptive Arabic names are the usual Arabic renderings, and a parent can find them:

- «الوكالة الوطنية لمكافحة الجريمة في المملكة المتحدة» (UK)
- «المركز الوطني الأمريكي للأطفال المفقودين والمستغَلّين» (US)
- «المعهد الوطني الإسباني للأمن السيبراني» (Spain)
- «هيئة الخدمات الصحية الوطنية في إنجلترا» (NHS)
- «الجمعية الأمريكية لعلم النفس» (APA)

Take It Down in Latin script is right. The three transliterations are another matter: «ثورن» on its own cannot be searched, and the official name is never given. Add the Latin name once, at the first mention of each (m2-l1, m2-l3).

## course.yml

No problem found. The goals, badges and challenges match the English. The masculine badge titles («المُصغي», «باني الفريق») follow the Arabic p1 and p2 badges.

## p3-m1-l1

No problem found.

## p3-m1-l2

- **Noah's name.** (lines 22, 29 to 42, 57 to 71, 75) «يوسف» for Noah. English: Noah, 15, son of Ali. In the Arabic p1, «يوسف» is Leo, 4, son of إيناس (`p1-m2-l1`, `p1-m3-l3`), so one name stands for two people in the pathway. **Write:** «طارق» for Noah everywhere in m1-l2, m2-l1 and m2-l2. The name is used in no Arabic course. For example: «يرى علي ضوءًا من تحت باب ابنه طارق، وعمره 15 سنة.»
- **The reader apologises as a man.** (line 14) «أنا آسف، لكنك تعرف القاعدة، وقد دفعتني إلى أبعد من حدّي.» English: "I am sorry, but you know the rule, and you pushed me too far." This is the reader's own sentence, and «آسف» makes the reader a man. **Write:** «أعتذر، لكنك تعرف القاعدة، وقد دفعتني إلى أبعد من حدّي.»
- **The same in the two examples.** (line 53) «"أنا آسف، لكنك أجبرتني على ذلك" … و"أنا آسف لأنك انزعجت"». English: "I am sorry, but you made me do it" … "I am sorry you got upset". **Write:** «"أعتذر، لكنك أجبرتني على ذلك" تضع اللوم على طفلكم. و"يؤسفني أنك انزعجت" تجعل شعور طفلكم هو المشكلة.»
- **The same in check 1.** (line 106) «لكنني آسف لأنني صرخت.» English: "But I am sorry I shouted." **Write:** «الأسبوع بلا هاتف يبقى، لأنني قلته. لكنني أعتذر لأنني صرخت.» Ali's own «قلت إنني آسف» (line 63) is right, because Ali is a man.
- Minor: (line 65) «هذا أنا أضغط عليك من جديد.» This is a calque of "That was me pushing again." **Write:** «ها أنا أضغط عليك من جديد.»

## p3-m1-l3

- Minor: (line 26) «الأحد، 13:00، إلى المائدة». Without a verb, «إلى المائدة» reads "to the table". **Write:** «الأحد، 13:00، على المائدة»
- Minor: (line 104) «فالمكان هو الشيء الوحيد الذي يتغيّر». English: "the place is the one thing to change" (a decision, not a fact). **Write:** «فالمكان هو الشيء الوحيد الذي ينبغي تغييره.»

## p3-m2-l1

- **The promise to a small child.** (line 86) «إذا أخافك شيء على شاشة أو بدا لك غير صحيح، فتعالَ وناديني. لن أعاقبك على شيء.» English: "If something on a screen scares you or feels wrong, come and get me. You will not be in trouble with me." «لن أعاقبك على شيء» promises no punishment for anything at all, and drops blame and anger (ruling 1). «تعالَ وناديني» ("come and call me") is also odd for "come and get me". **Write:** «إذا أخافك شيء على شاشة أو بدا لك غير صحيح، فتعالَ إليّ. لن تقع في مشكلة معي.»
- **The plan makes the reader a man.** (line 96) «عندها أقول ذلك في اليوم نفسه، متّبعًا [خطوات الإصلاح الخمس](…)، وأقول الوعد من جديد.» English: "Then I say so the same day, with the five steps of the repair, and I say the promise again." «متّبعًا» makes the reader of the plan a man. **Write:** «عندها أقول ذلك في اليوم نفسه، وأتّبع [خطوات الإصلاح الخمس](/courses/keep-going-with-screens/lessons/p3-m1-l2)، وأقول الوعد من جديد.»
- **Noah's name.** (line 65) «ويرفع يوسف، أخوها…». The same clash as in m1-l2. **Write:** «ويرفع طارق، أخوها، وعمره 15 سنة، رأسه.»
- **Thorn.** (line 39) «منظمة ثورن غير الربحية». The transliteration alone cannot be searched (ruling 7). **Write:** «أما استطلاع أمريكي أجرته منظمة ثورن (Thorn) غير الربحية عام 2020 فقد سأل عنها.»
- Minor: (line 100) «تقول هذا الآن. في الشهر الماضي أخذت هاتفي أسبوعًا.» The son speaks to the reader as a man («تقول»). **Write:** «تقولون هذا الآن. في الشهر الماضي أخذتم هاتفي أسبوعًا.»

## p3-m2-l2

- **The first sentence.** (line 36) «يقول علي: «الذنب ليس ذنبك. لن أعاقبك على شيء. يسرّني أنك أخبرتني.»» English: "This is not your fault. You are not in trouble with me. I am glad you told me." This is the course's fixed first sentence, said to a boy who may have sent a picture. «لن أعاقبك على شيء» turns a statement about now into a promise about anything, and keeps only punishment (ruling 1). **Write:** «يقول علي: «الذنب ليس ذنبك. لستَ في مشكلة معي. يسرّني أنك أخبرتني.»»
- **The same in the figure note.** (line 48) «الذنب ليس ذنبك. لن أعاقبك على شيء.» **Write:** «الذنب ليس ذنبك. لستَ في مشكلة معي.»
- **Noah's name.** (lines 32, 36) «يوسف», the same clash as in m1-l2. **Write:** «يطرق طارق، وعمره 15 سنة، باب غرفة نوم أبيه.» and «يبقى الهاتف مع طارق، ويخطوان كل خطوة معًا.»
- **The plan makes the reader a man.** (line 97) «أنا مضطرب إلى حدّ لا أستطيع معه التفكير، أو طفلي لا يدعني أبلّغ.» English: "I am too shaken to think, or my child will not let me report." «مضطرب» makes the reader a man. **Write:** «يبلغ بي الاضطراب حدًّا لا أستطيع معه التفكير، أو طفلي لا يدعني أبلّغ.»
- Minor: (line 115) «لا تُخبر الشرطة. سيعرف الجميع.» The child speaks to the reader as a man. **Write:** «لا تُخبروا الشرطة. سيعرف الجميع.»

## p3-m2-l3

- Minor: (line 28) «مركز بيو للأبحاث». Give the official name once (ruling 7). **Write:** «في خريف 2025 سأل مركز بيو للأبحاث (Pew Research Center) 1,458 مراهقًا أمريكيًا من عمر 13 إلى 17 سنة.»
- Minor: (line 30) «وسألت كومن سينس ميديا، وهي منظمة مناصرة». **Write:** «وسألت كومن سينس ميديا (Common Sense Media)، وهي منظمة مناصرة،»
- Minor: (line 52) «في هذه الدراسة وحدها، لم يتنبّأ…». «وحدها» can read "only in this study (unlike others)". English: "In this one study". **Write:** «في هذه الدراسة الواحدة، لم يتنبّأ الاعتماد على هذه الأدوات بقلق أو تدنّي مزاج لاحق»
- Minor: (line 79) «وأصغوا إلى اسم شخص.» English: "Listen for the name of a person." The Arabic says "listen to a person's name". **Write:** «وانتبهوا هل يذكر اسم شخص.»

## p3-m2-l4

- **Card 3.** (line 42) ««مهما حدث قبل ذلك، لن أعاقبك على شيء.»» English: "Whatever happened before, you are not in trouble with me." (ruling 1) **Write:** ««مهما حدث قبل ذلك، لستَ في مشكلة معي.»»
- **Check 2, the right answer.** (line 95) «الذنب ليس ذنبك. لن أعاقبك على شيء. يسرّني أنك أخبرتني.» This is the first sentence of m2-l2, and it must use the same words. **Write:** «الذنب ليس ذنبك. لستَ في مشكلة معي. يسرّني أنك أخبرتني.»
- Minor: (line 28) «لكنهم عندها يتكلّمون عنك أنت أيضًا.» The English "you" is generic. With the stress on «أنت», it reads as "about you, Dad". **Write:** «نعم. لكنهم عندها يتكلّمون عمّن خرج أيضًا.»

## p3-m3-l1

- **The reader speaks as a man.** (line 77) «قرأت كثيرًا عن الشاشات، وأنا قلق مما تشاهده هنا.» English: "I have read a lot about screens, and I am worried about what she watches here." «قلق» makes the reader a man. **Write:** «قرأت كثيرًا عن الشاشات، ويقلقني ما تشاهده هنا.»
- Minor: (line 31) «بجانب المذياع». English: "next to my radio". **Write:** «يمكن أن يبيت في المطبخ، بجانب مذياعي.»

## p3-m3-l2

- Minor: (line 12) «وأبوه يقول نقطة التوقف قبل تشغيل الشاشة بالفعل.» At the end of the sentence, «بالفعل» can attach to «تشغيل» ("before the screen is actually switched on"). **Write:** «وأبوه يقول بالفعل نقطة التوقف قبل تشغيل الشاشة.»

## p3-m3-l3

- Minor: (line 40) «مقابل ولا ليلة في الأسبوع السابق». This is awkward after «مقابل». **Write:** «في بيت الجدّة بقي خارجها ثلاث ليالٍ من أربع، مقابل صفر في الأسبوع السابق.»
- Minor: (line 52) «قبل أن تشعر أمه بأنها تُحاكَم». «تُحاكَم» ("is put on trial") is stronger than "feel judged". **Write:** «قبل أن تشعر أمه بأن أحدًا يحكم عليها.»

## p3-m4-l1

No problem found.

## p3-m4-l2

- Minor: (line 22) «البارحة أطفأ خالد القفل على هاتف ليلى». One does not «أطفأ» (switch off as a light) a lock. **Write:** «البارحة ألغى خالد القفل على هاتف ليلى، وكانت ليلى تنظر إليه وهو يفعل ذلك.»
- Minor: (line 24) «تكتب ليلى ورقة». English: "Laila keeps a sheet". **Write:** «تملأ ليلى ورقة، سطرًا كل يوم، بكلماتها هي.»

## p3-m4-l3

No problem found.
