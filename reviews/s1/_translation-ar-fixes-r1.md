# s1: ar fixes after language check r1

Applied `reviews/s1/_language-ar-r1.md`. Line numbers are those of the files after the fixes (no
line was added or removed). The fixed sentences under `## Get help` are unchanged in all 12
lessons (compared byte for byte with the files before the fixes).
`node scripts/check.mjs --course s1 --translations`: 0 errors, 0 warnings.

## Corrections of the check

| File | Applied |
| --- | --- |
| course.yml | Badge of module 4: «المجرِّب الأول» (line 45). |
| s1-m1-l1 | Goal «حساب وقت هاتفكم...» (5); «كم من الوقت تظن أنني قضيت...» (85); «كانت تستحقّ ذلك» (108). |
| s1-m1-l2 | Reverted form, since Adam is restored: «مايا عمرها 22 سنة، طالبة، وتسكن في شقة مشتركة.» (22). |
| s1-m1-l3 | Nothing asked. |
| s1-m2-l1 | «ما مدى جودة الفيديوهات في شريط المحتوى عنده.» (16). |
| s1-m2-l2 | «في موعدك» (77). |
| s1-m2-l3 | Mark ب becomes ل everywhere: definitions with «مع النهاية التالية» and «**ل**: توقفت لاحقًا» (32), table Tuesday (39), Try it step 3 (66), If that fails (75), check question 1 «ع، ت، ت، ل، ت» (79). «2000» (48). «الالتزام بعشرين منشورًا أسهل من الالتزام بعشرة.» (88). The mark occurs in no other lesson. |
| s1-m3-l1 | Nothing asked (Adam only, below). |
| s1-m3-l2 | «نظرة واحدة بحثًا عن مقطع من أختها» (22); «نعم. هذا بالضبط.» (34); «شخص معي حين تكون الشقة هادئة» (51); «عمّا تقدّمه الحلقة» (89); «ماذا قدّمت تلك الساعة» (96). |
| s1-m3-l3 | «يكفي أن تنظروا إلى ساعة، أو أن تعدّوا ببطء حتى الستين.» (64). |
| s1-m4-l1 | Caption «السطر الأخير في كل عمود يبيّن ما يفوته.» (49). |
| s1-m4-l2 | «أربع علامات صح، ونصف علامة في يومين، ومربع فارغ واحد» (99); «وفي بعض هذه الأسطر تبقى الشاشة.» (55). |
| s1-m4-l3 | Nothing asked. |

Not applied: none.

## Adam restored (ريم → آدم, a man of 24, Maya's flatmate)

Name as in the Arabic p1 and h1: «آدم». Every verb, pronoun, adjective and possessive that refers
to him is now masculine. Forms that address or describe Maya stay feminine. Adam's unnamed friend
is «صديق» again, and m1-l2 no longer gives the flatmate a gender.

| File | Lines changed |
| --- | --- |
| s1-m1-l2 | 22 (flatmate's added gender removed, see above) |
| s1-m3-l1 | 12 (guess), 22 and 24 (scene: «آدم عمره... يتقاسم... يدخل... ليذهب إلى عمله... هاتفه في يده»، «يفتح آدم رسائله... يعيد... سألتموه... أخرجه... استطاع أن يقول»), 45 to 47 (figure title, alt «يفتح الرسائل», caption «رسمه آدم»), 52 (note «قبل أن يقرّر»), 55 (note «رسالة من صديق»), 60 («يكون صديق قد كتب له»), 64 («يرسم آدم... باب بيته... يتحقّق... وهو يريد أن يُبقي»), 87 (check question 1 «أخرجه... ماذا يكتب»), 90 («لأنه يفعل... يفكر»), 106 («يده إلى جيبه») |
| s1-m3-l2 | 22 («رسم آدم»), 24 («يدخل آدم»), 27, 29, 31, 33, 35 (speaker «آدم»; 29 «آسف»), 28 (Maya to him: «أنتَ لا تفهم»), 40 («جملة آدم... وإصلاح آدم... احتاجت منه») |
| s1-m3-l3 | 22 and 24 (scene: «يد آدم عند جيبه... يقلب... يده... يعدّ... يكون... يسأل نفسه... ويتركه»، «ينتظر... يسأل... يفتح... فيُضحكه... صفحته»), 34 (heading «صفحة آدم»), 36 («اكتفى آدم... فتح... صفحته... فتحه»), 47 («يده أسرع من خطته... فتح... لا يستطيع آدم... وصفحته... أنه ترك... انتظر»), 55 («يُبقي آدم»), 76 (check question 1 «عند آدم») |
| s1-m4-l1 | 12, 14 to 16 (guess and its three options: «يسأل آدم زميلته... تراه على هاتفه... يؤلمه... يفعل»، «يصحّح»، «يشكرها، ويحتفظ»، «يأخذه... عنه»), 18 («ترى آدم... لا يراقب فيها آدم نفسه... لا يحتاج آدم... عن نفسه»), 22 («آدم ومايا يأكلان... أوراق آدم... سجلّه، وحلقته، وعلاماته... فيسأل»), 24 to 32 (dialogue: speaker «آدم»; Maya to him «وتنظر إليه»، «أنتَ سألتَ»، «قلتَ... وواصلتَ»، «تستطيع أن تتركه... كما تعرف»; Adam «آسف»), 37 («يسأل آدم... يدافع عن نفسه... «أنتَ سألتَ» تعطي آدم... فيأخذها»), 40 (Maya's advice «اتركه في غرفتك») |
| s1-m4-l2 | 22 («يضع آدم... يحمل هاتفه... ويعود... قال سطره»), 24 («اختيار آدم... يعطيه شيئًا يفعله»), 39 (figure note «هاتف آدم... خلفه»), 65 (heading «مربعات آدم السبعة»), 67 («يأكل آدم وحده... محفّزه... فيضع... وجبته... يكتب... ينتظر... أمه... خلفه... يضع... يأكل في بيت صديق وينسى... مربعاته... كتب»), 69 («يخبر مايا، كما قال إنه سيفعل... يختار... يُبقي آدم... ويعدّل... معطفه») |
| s1-m4-l3, course.yml | No change needed: neither names Adam nor his flatmate. |

Where the check's list of forms to change was wrong, I kept the Arabic as it was, because the
words are addressed to Maya, who stays a woman: «احذفي التطبيق إذن» and «تبحثين عن أختك، فتجدين
غرباء» (m3-l2, Adam to Maya), «متى ترينني» and «أخبريني أكثر» (m4-l1, Adam to Maya). The column
headers «انتظرت، ففتحت / انتظرت، فتركته» in m3-l3 read as first person and stay. After the edits
I read each scene with Adam beside the English (m3-l1, m3-l2, m3-l3, m4-l1, m4-l2): no feminine
form refers to him, and no other wording changed. «ريم» and «صديقة» occur nowhere in `ar/s1`.
