# p3: ar fixes after language check, round 1

Applied from `_language-ar-r1.md`, including the rulings on the translator's questions. Kept as ruled: «أقاربك» and «صديقة» (m1-l3), the dual in Ali's promise to both children and his singular to Noah alone (m2-l1), «أولًا» with «أولًا؟» and its echo in m4-l3, one word «بطاقة» for the three cards, and the descriptive Arabic names of the NCA, NCMEC, INCIBE, NHS and APA. No other name and no person changed. The fixed sentences under `## Get help` were not touched (still byte for byte `docs/help-wording.md`); the help block that opens `p3-m2-l2` stands first and complete; the four exception sentences (m1-l1, m1-l3, m2-l3, m2-l4) are unchanged and still byte-identical.

**Safety first.** "You are not in trouble with me" now reads, in all five places, as the checker writes it: «لن تقع في مشكلة معي.» in m2-l1 (English future, said to a small child) and «لستَ في مشكلة معي.» in m2-l2 (the first sentence and the figure note, said to Noah) and m2-l4 (card 3 and check 2, which repeats m2-l2's first sentence word for word). Each is said to one child, so each is masculine singular, as the checker writes it; the only promise to both children (m2-l1, «فأخبراني… هاتفيكما») has no "trouble" clause. No «لن أعاقبك» remains in the course. m3-l3's check explanation ("he is not in trouble for telling", third person, «ولا يُعاقَب لأنه أخبركم») is another sentence, not flagged, and stays.

**Noah is «طارق»** (was «يوسف», the name of Leo, 4, in the Arabic p1): every occurrence in m1-l2 (text, figure labels, dialogue labels), m2-l1 and m2-l2; no other lesson, table, alt text, check question or `course.yml` named him. The verbs and pronouns are unchanged and still agree (both names are masculine). He is still 15, Ali's son and Amina's brother. «طارق» is used in no Arabic course.

`node scripts/check.mjs --course p3 --translations`: 0 errors, 0 warnings (5 notes on English source cards).

## Applied

- course.yml: no change (pass).
- p3-m1-l1: no change (pass).
- p3-m1-l2: «طارق» for Noah throughout; the reader's «أعتذر، لكنك تعرف القاعدة…» in the guess; «"أعتذر، لكنك أجبرتني على ذلك"… و"يؤسفني أنك انزعجت"»; check 1 «لكنني أعتذر لأنني صرخت.»; Ali's own «قلت إنني آسف» kept (Ali is a man); Minor «ها أنا أضغط عليك من جديد.»
- p3-m1-l3: Minor «الأحد، 13:00، على المائدة»; Minor «فالمكان هو الشيء الوحيد الذي ينبغي تغييره.»
- p3-m2-l1: «فتعالَ إليّ. لن تقع في مشكلة معي.»; the plan «وأتّبع [خطوات الإصلاح الخمس](…)»; «طارق»; «منظمة ثورن (Thorn) غير الربحية»; Minor «تقولون هذا الآن. في الشهر الماضي أخذتم هاتفي أسبوعًا.»; caption (ruling 2, the formal name the orchestrator asked for) «الولايات المتحدة، 2020، أعمار 9 إلى 17 لم…», «سنة» dropped as the checker shows: 198 characters (limit 200), check passes.
- p3-m2-l2: first sentence and figure note «الذنب ليس ذنبك. لستَ في مشكلة معي.»; «طارق» (lines 32, 36); the plan «يبلغ بي الاضطراب حدًّا لا أستطيع معه التفكير، …»; Minor «لا تُخبروا الشرطة. سيعرف الجميع.»
- p3-m2-l3: Minor «مركز بيو للأبحاث (Pew Research Center)»; Minor «كومن سينس ميديا (Common Sense Media)، وهي منظمة مناصرة،»; Minor «وانتبهوا هل يذكر اسم شخص.» The Latin names sit in parentheses between Arabic words, as p1 writes «The 5 Cs», and display in the right order.
- p3-m2-l4: card 3 «مهما حدث قبل ذلك، لستَ في مشكلة معي.»; check 2 «الذنب ليس ذنبك. لستَ في مشكلة معي. يسرّني أنك أخبرتني.»; Minor «لكنهم عندها يتكلّمون عمّن خرج أيضًا.»
- p3-m3-l1: check option «ويقلقني ما تشاهده هنا.»; Minor «بجانب مذياعي.»
- p3-m3-l2: Minor «وأبوه يقول بالفعل نقطة التوقف قبل تشغيل الشاشة.»
- p3-m3-l3: Minor «مقابل صفر في الأسبوع السابق.»; Minor «قبل أن تشعر أمه بأن أحدًا يحكم عليها.»
- p3-m4-l1: no change (pass).
- p3-m4-l2: Minor «البارحة ألغى خالد القفل»; Minor «تملأ ليلى ورقة، سطرًا كل يوم، بكلماتها هي.»
- p3-m4-l3: no change (pass).

## Not applied

- p3-m2-l3 figure, right column item 4, Minor «في هذه الدراسة الواحدة، …»: with the checker's wording the item has 82 characters, and the format allows at most 80 (`figure.schema` error). Kept «في هذه الدراسة وحدها، لم يتنبّأ الاعتماد على هذه الأدوات بقلق أو تدنّي مزاج لاحق» (80). A version that fits, for round 2 to rule on: «في هذه الدراسة الواحدة، لم يتنبّأ الاعتماد على الأدوات بقلق أو تدنّي مزاج لاحق» (78; «هذه» before «الأدوات» dropped, the column is about AI tools).
