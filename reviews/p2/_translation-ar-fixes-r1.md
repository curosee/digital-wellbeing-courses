# p2: ar fixes after language check, round 1

Applied from `_language-ar-r1.md`, with its six rulings: «صديقتي» (m1-l1) and «ابن عمّه» (m2-l1) stay; «جلسة المراجعة» stays; «الإبقاء / التعديل / التخلّي» stays; both search terms of m2-l2 stay («قفل الملف الشخصي»، «قفل الهاتف على تطبيق واحد») and «تثبيت التطبيق» is used nowhere. The whole course was searched, not only the lines listed: no «مخطوطة», «أصلًا», «من قبل» for "already", «احتمال ... 1.79» or «ورطة» is left. No name or person changed. Nothing under `## Get help` was touched. Only `translations/ar/p2/` was written.

`node scripts/check.mjs --course p2 --translations`: 0 errors, 0 warnings (13 notes on English source cards).

## Applied

- course.yml: goal «شحن كل جهاز يشارك في التجربة، في مكان واحد بعيد عن الأسرّة، لسبع ليالٍ».
- p2-m1-l1: «وقرأناه في النسخة التي أعدّها مؤلفوه قبل نشره في المجلة»; Minor «كل من في صفّي يلعب بعد العشاء.»
- p2-m1-l2: Minor «هذا التسلسل رأينا.»
- p2-m1-l3: «التخلّي: لا يستطيع أحد أن يقول ما الغرض من القاعدة، أو هناك قاعدة أخرى تؤدي عملها بالفعل.»; Minor «تحمي المساء بالفعل», «تُوقِّعون», «هذا التسلسل رأينا.»
- p2-m2-l1: «ولا يُضبط أي جهاز بحيث تُقرأ الرسائل الخاصة لمراهق.»; «قولوا فقط ما يصدق على ما ضبطتموه أنتم.» «ابن عمّه» kept (ruling 2).
- p2-m2-l2: Minor «لأن ما قد يحدث في وقت قصير كهذا قليل.»
- p2-m2-l3: «وقرأناها في النسخة التي أعدّها مؤلفوها قبل نشرها في المجلة».
- p2-m3-l1: Minor «مثل وضع الملاعق».
- p2-m3-l2: figure note «انتهت مبارياته الأربع.»; Minor «تسلسل الحديث مستعار», «لن تُعاقَب على شيء.»
- p2-m4-l1: Minor «فلا نعرف أن الضوء غير ضارّ، ولم يثبت أنه ضارّ.»
- p2-m4-l2: «وتذكر المراجعة أن أرجحيّة قلة النوم عندهم كانت 1.79 ضعف أرجحيّتها عند غيرهم. وهذا لا يعني أن عدد من قلّ نومهم بينهم كان 1.79 ضعف عددهم بين غيرهم.» The second sentence is the one the fr and es checks set for this line ("does not mean 1.79 times as many children"); it explains the measure and adds no fact. The check questions and the Takeaway carry no number: nothing to change there. Goal in the course.yml order.

## Not applied as written, and why

- p2-m4-l2, figure label (Minor «في الطرف الآخر من الغرفة، بعيدًا عن متناول اليد»): 47 characters; a `scale` label allows 40. Written: «في الطرف الآخر من الغرفة، بعيدًا عن اليد» (40). The point now has the alt's name for the place, word for word; the alt keeps the full «بعيدًا عن متناول اليد».
- «ترتيب» meaning "order" in p2-m2-l1 («بهذا الترتيب» heading, «الستة وترتيبها», «بترتيب الشكل»): not listed by the checker and left as they are. They are the idiomatic "in this order", and since the two device lines of m2-l1 no longer use «ترتيب», that lesson never uses it for a set-up.
