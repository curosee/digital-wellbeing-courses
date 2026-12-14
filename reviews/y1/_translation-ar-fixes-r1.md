# y1: ar fixes after language check, round 1

Applied from `_language-ar-r1.md`, including its rulings, safety sentences first. The cast (لينا، آدم، نور، مايا، إيناس، ليث، رامي، عمر، سارة) and the relatives the translator chose (خالتها، خاله، ابن عمّه، ابنة خالتها) are unchanged. The fixed sentences under `## Get help` were not touched. `y1-m4-l1` still opens with `## Get help`, with its four paragraphs in the same order.

`node scripts/check.mjs --course y1 --translations`: no error and no warning for `ar`. The 9 errors are all in `fa`, and the 14 notes are on English source cards.

## Safety sentences

- y1-m1-l1, line 121 (Get help, lesson sentence): «حتى لو كنت أنت من في الصورة، ولا حتى لإثبات ما حدث.» (the checker's wording).
- y1-m4-l1, line 67: «ولا تُرِها لأحد، ولا حتى لإثبات ما حدث.» (the checker's wording).
- y1-m4-l1, line 12: this is the help block that opens the lesson. It is the lesson's own sentence, and it is not in `docs/help-wording.md`. "Yourself included" was «حتى لو كانت صورتك أنت», and it is now «حتى لو كنت أنت من في الصورة», the same words as y1-m1-l1. "Even as proof" is not added here, because this English sentence does not have it. The English has "even as proof" in only these two places.

## Per lesson

- course.yml: y1-m2 challenge «دوّن الجواب على الورق، واخرج من التطبيق إن كان أسوأ.»
- y1-m1-l1: safety sentence above; line 26 «شملت الدراسة مدرسة واحدة…»; line 66 «أما عبارة «…» وفكرة الشخص البالغ الثاني فمأخوذتان من مركز كندي.»
- y1-m1-l2: line 94 «أيّ خيار يسمّي خاصيتين…». "Pair" occurs nowhere else in the course, and no «زوج» is left.
- y1-m1-l3: line 44 «اليوم 0 هو يومك هذا، ولا تأخذ فيه الوقفة بعد.»; line 78 «اليوم هو اليوم 0. لا تأخذ الوقفة بعد. ضع علامة…»; line 99 «ليكون الأسبوع كاملًا بلا أخطاء.»; line 22 «وإبهامها على تطبيق الفيديو من قبل.» The other «توقّف» in this lesson stay, because they render the English "Stop".
- y1-m2-l2: line 82 «فأنا أخبر اليوم…»; line 49 «للتنبيهات المكتوبة التي تقول إن الصورة معدّلة». The demonstrative right after it changed with it: «هذه العبارات» became «هذه التنبيهات». Lines 95 and 98 keep «العبارات», as the checker asked for the change at the first mention only. Line 51 «بمزاج منخفض» → «بمزاج سيئ», because the checker named it among the three terms for "low mood".
- y1-m2-l3: line 98 «ومزاجك سيئ أيضًا في المدرسة»; line 103 «المزاج السيئ ضرر…». Line 111 (Get help, lesson sentence, not a fixed one) «إذا شعرت بالحزن» → «إذا كان مزاجك سيئًا». The lesson uses one term throughout, the same wording as y1-m3-l1 line 112.
- y1-m3-l1: line 22 «في بيت جدّ رامي وجدّته» (Rami and his grandparents are three people); line 32 «ونضيف نحن ملاحظة حذر:».
- y1-m3-l2: line 22 «عمر في الخامسة عشرة، يجلس…»; line 46 «لاحقًا»; line 62 «عن معظم وقته على الهاتف»; line 58 «أهلهم يستمعون… ويشرحون…».
- y1-m3-l3: line 95 «هو ما يُظهره سطر الغاية.»
- y1-m4-l1: safety sentences above; line 53 «| الشخص البالغ الذي اخترته | خالتي |»; line 94 «يمدّ الشخص البالغ الذي اخترته يده إلى هاتفك…».
- y1-m4-l3: line 22 «مرّت خمسة أسابيع على ذلك الصباح في الحافلة.»

## Not applied

- Nothing that the checker marked **Write:** or Minor was left out. The Minor points in y1-m2-l1 and y1-m4-l2 needed no change, by the checker's own ruling.
- y1-m3-l1, lines 57 and 90: «قلقًا أو حزنًا» for "anxiety or low mood" is a study's measure, and the checker did not name it. It stays.
