# y2: Arabic translation, fixes after language check r1

Applied from `reviews/y2/_language-ar-r1.md`, with the checker's wording. No name, person, link,
footnote mark, fixed help sentence or `source_hash` changed.

## Applied

- course.yml: module y2-m3 title «شريط المحتوى وروبوتات المحادثة بالذكاء الاصطناعي».
- y2-m1-l1: "a study app" in three places: «في تطبيق الباحثين، وكان قد قفل ذلك الإعداد.» (lines 18
  and 97), «سلّم تطبيقٌ أعدّه الباحثون إشعارات كل شخص» (line 28). «عدم الإزعاج» kept.
- y2-m1-l2: «يكتب لك أحد أصدقائك في رسالة خاصة»; «1185».
- y2-m1-l3: «وحين قورنت المجموعات الأربع كلها معًا، لم تبلغ النتيجة الحدّ المطلوب، بفارق صغير.»;
  «2000». «تجاوز الحدّ» kept (ruling).
- y2-m2-l1: «ارتباطات مثل هذا الارتباط»; «125198».
- y2-m2-l2: «ومع ذلك نفضّل أن تضعه بعيدًا عن متناول اليد، لسبب أبسط.» Exam names kept (ruling).
- y2-m2-l3: nothing. The sentence «في الدرس الأول من هذه الوحدة» was already corrected and its
  `source_hash` is current: both left as they are.
- y2-m3-l1: YouTube's label «لا يهمّني» in the sentence about YouTube's help page; search hint
  «غير مهتم» أو «لا يهمّني» أو «كتم»; «أشخاص غرباء يستعدّون لحفلة»; «فضع عليها علامة وأغلق
  التطبيق.»
- y2-m3-l2: «إن سبق أن كتبت شيئًا من هذه القائمة»; «أنا كنت سأسأل إنسانًا أيضًا.»; «1604».
- y2-m3-l3: «ملاحظات «لا يهمّني» «قد تُستعمل»»; «ولا واحد» to «لا شيء» (lines 28 and 40).
- y2-m4-l1: «1520 ثنائيًا» («ثنائيًا» kept, ruling). Opening help block untouched.
- y2-m4-l2: «فلا تتلقّى الخطوة الأولى إشارتها أبدًا.»
- y2-m4-l3: nothing.

Numbers: every number of four digits or more outside a year is now written without a separator,
as in the Arabic y1. There were five («1,185», «2,000», «125,198», «1,604», «1,520»); none was in
a link, figure or check question.

## Not applied, and why

- «غير مهتم» stays where the lesson names the control in general or for Instagram and TikTok
  (y2-m3-l1 summary, goal, figure note, steps 2 and 3, scene, check question, takeaway). The
  checker verified «لا يهمّني» for YouTube only and changed only the sentences that quote YouTube's
  help page; Instagram's and TikTok's Arabic labels could not be checked. The search hint now
  names both.

## Check

`node scripts/check.mjs --course y2 --translations`: 0 errors, 0 warnings (12 notes, none for `ar`).
