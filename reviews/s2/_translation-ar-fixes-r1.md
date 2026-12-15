# s2: ar fixes after language check, round 1

Applied from `_language-ar-r1.md`, both failing lessons first. Kept as ruled: the names and people (لينا، عمر ونور، سارة ورامي، آدم، مايا، ليث، سلمى), «عائق», «الموعد الفاصل», «دفعة», «مجموعة المادة», and the s1 terms. The fixed sentences under `## Get help` were not touched.

`node scripts/check.mjs --course s2 --translations`: 0 errors, 0 warnings (7 notes `card.abstract-cited` on the English files). No line about `ar`.

## Settings names (as the checker verified them on the makers' Arabic pages)

- YouTube Autoscroll: «التنقّل التلقائي» (s2-m2-l2, its one mention). «التمرير التلقائي» no longer occurs in the course.
- Android Bedtime mode: «وضع "وقت النوم"», as Google writes it (s2-m3-l2, its one mention; it was «وضع وقت النوم»).
- «الملخص المجدول» under «الإعدادات» then «الإشعارات», «التركيز», «صامت»: every mention already agreed; no change.

## Applied, by lesson

- course.yml: badge of s2-m2 «خطوة قبل الفتح».
- s2-m1-l1: caption «وكل ما عداها ينتظر الوقت التالي من الأوقات الثلاثة»; «فعدّوا غدًا على الورق».
- s2-m1-l2: plan line «**If:** يستاء الشخص، أو يقول …».
- s2-m1-l3: no change.
- s2-m2-l1: «وهو وقفة يدوية لم تختبرها هذه الدراسات».
- s2-m2-l2: «التنقّل التلقائي» (above); check option «تطفئونه حين لا يشاهد».
- s2-m2-l3: try-it step 3 «أضيفوا كلمة واحدة عن شعوركم في تلك الأمسية».
- s2-m3-l1: summary «ووجدت تجربة واحدة أن الوضع الليلي لم يأتِ بأي فائدة». Same reversal searched in the body, checks and takeaway: the body («لم تختلف المجموعات الثلاث»), check 1 («في التجربة الوحيدة التي استطعنا قراءتها») and the takeaway («في التجربة الوحيدة التي قرأناها») read right. The right guess option «لم يُحدث الوضع الليلي أي فرق في تجربة واحدة» could read the same way ("in not a single trial"): now «في تجربة واحدة، لم يُحدث الوضع الليلي أي فرق، …». Goal: see "Applied with a change".
- s2-m3-l2: «وضع "وقت النوم"» (above).
- s2-m3-l3, s2-m4-l2: no change.
- s2-m4-l1: «أما كتم إشعارات المجموعة سرًّا فقد يكلّفكم مناوبة، أو ثقة مديركم».
- s2-m4-l3: «فعدّوا غدًا على الورق» (the same correction as s2-m1-l1).

## Applied with a change

- s2-m3-l1 goal: the checker's «أن تقولوا أيّ ادعاء … وأن تدوّنوا …» breaks the goal form of the course: every Arabic goal is a verbal noun after the site's lead-in «في نهاية الدرس تستطيع:» (singular, so «أن تقولوا» would also clash in person). Its meaning is kept in that form: «ذكر أيّ ادعاء عن الهواتف ونوم البالغين له ما يدعمه، وتدوين آخر ما فعلتموه على هاتفكم في ثلاث ليالٍ».

## Not applied

None.
