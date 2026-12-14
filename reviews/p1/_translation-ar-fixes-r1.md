# p1: fixes to the Arabic translation after language check ar, round 1

Applied from `reviews/p1/_language-ar-r1.md`, against the English lessons. All the corrections marked
**Write:** and all the `Minor:` points are applied. None broke a rule of the format. The Arabic was
copied from the checker's file, and a script confirmed that every **Write:** wording now stands
verbatim in the translation (the only one it could not match is the m1-l1 link sentence, where the
checker writes `[الدرس التالي]` for the link with its path). After the edits,
`node scripts/check.mjs --course p1 --translations` reports 0 errors and 0 warnings, and nothing
for `ar`.

The doctor rule now uses the checker's sentence «إذا تضرّر نوم طفلكم أو دراسته أو صداقاته أو مزاجه،
فهذا يكفي لتسألوا طبيبه.» wherever it stands as a rule (m1-l2, m1-l3 Get help, m4-l3; m2-l2 with
«ابنكم المراهق»), and the checker's variants in the other places (m1-l3 rule and Try it, m1-l4,
m2-l1, m2-l3, m4-l2). «ثمن» stays only where it names the idea («بأي ثمن؟», «ثمن واحد يكفي», «النوم
الضائع ثمن», the m1-l3 figure). No «يُدفع من» is left. `course.yml` does not contain the rule.

## Applied, by file

- course.yml: «الالتزام بروتين» (goal 4), «التزمتم بروتين» (badge m3), «التزموا بروتين» (challenge m3).
- p1-m1-l1: «فذكّروه بالاتفاق» and «تُبقونها، أو تعدّلونها، أو تتخلّون عنها» (line 90); «تذكّرون طفلكم بالاتفاق» (line 119); «ستسجّلون الرقمين» (line 74); minors: lines 22, 46, 88, 96, 109, 127 («يتناول هذا بتفصيل أكبر»; not a fixed sentence of `docs/help-wording.md`).
- p1-m1-l2: doctor rule and «وأن يبدو طفلكم … سبب كافٍ أيضًا»; «أصدقائي هناك»; «ابتداءً من هذه الليلة»; minors: lines 24, 75, 83, 90.
- p1-m1-l3: guess question «أكثر من اللازم»; doctor rule (lines 64, 77, 118); figure label and alt «كثيرًا ما يصعب …، ولا ثمن حتى الآن»; minors: lines 26, 32, 87.
- p1-m1-l4: «وقائع بالفعل»; «ذكّرته بالاتفاق» (line 22 and the table); Get help with the rule; «ابتداءً من هذه الليلة»; minors: lines 15, 38.
- p1-m2-l1: check option «ثمن واحد يدفعه طفلكم من نومه …»; Get help «فالضرر الذي يلحق بنومه»; minors: lines 46, 48, 61, and «لا يزيد على» in all five places (lines 22, 30, 32, 50, 85).
- p1-m2-l2: doctor rule; «لا إلى هذا ولا إلى تلك»; «العلامتان معًا»; summary «ابنكم المراهق نفسه»; minors: lines 58, 67, 101, and the goal now says «ابنكم أو ابنتكم المراهقة» (see below).
- p1-m2-l3: «The 5 Cs» (line 32); guess option «كانت تبني مع صديقة»; rule in the check explanation and in Get help; minors: «دون السادسة تقريبًا» (both places), «من نحو السادسة».
- p1-m3-l1: minors: lines 18, 52, 54.
- p1-m3-l2: «هذه رسالة في أمر من أمور الكبار»; minors: lines 12, 22, 65, 75.
- p1-m3-l3: minor: «واطلبوا من ذلك الشخص أن يتصل لا أن يكتب.»
- p1-m4-l1: «أرسم كل من في البيت، وأبدأ بنفسي.»; minors: lines 22, 67, 113.
- p1-m4-l2: Get help with the rule; minor: «سترى».
- p1-m4-l3: doctor rule with «وكذلك إذا كان كثيرًا ما يعجز عن التوقف»; title, goal, guess, Try it step 2 and the `If:` line with «سجّل» / «لم يتغيّر»; minors: lines 32, 54, 115.

## Beyond the letter of the check

- p1-m4-l3, table row "Your own phone": «أبقيتم روتينًا واحدًا» became «التزمتم بروتين واحد». It is the
  same wording as the `course.yml` badge the checker corrected.
- p1-m2-l2 goal: the checker's minor asks for «ابنكم أو ابنتكم المراهقة» at the first use. With two
  people named, «على استخدامه» (masculine) no longer agrees, so it became «على الاستخدام».

## After round 2

- From `reviews/p1/_language-ar-r2.md`: p1-m1-l1 line 90 «إذا لم يتوقف طفلكم عند نقطة التوقف» and p1-m4-l3 line 56 «سجّلوا الرقمين من جديد في التاريخين.», both copied from the checker's file; check still 0 errors, 0 warnings for `ar`.

## Not applied

Nothing. No correction broke a length, shape or reserved-key rule. None of them says something the
English does not. The two notes under "For the site" concern `messages/ar.json`, outside this
repository.
