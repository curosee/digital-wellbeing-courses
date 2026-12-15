# y3: Arabic fixes after the language check, round 1

Applied from `reviews/y3/_language-ar-r1.md`. Safety corrections came first. None of the changed sentences is a fixed sentence of `docs/help-wording.md`. I checked that first for the doctor-rule sentence: no Arabic line of that file holds «عادة» or «تضرّر». The fixed sentences are unchanged, in the same lessons and the same places. The five help-first lessons (m1-l1, m1-l2, m1-l3, m2-l2, m3-l2) still open with the complete `## Get help` block. No other name and no other person changed. The rulings are kept: scenes as in the English, the glosses for Take It Down and Kids Helpline, and «ابن عمّك الأكبر» in m4-l3 question 3. A script applied 45 replacements, each matched exactly once. The script wrote only to `translations/ar/y3/`, and a diff against a copy taken before the edits shows exactly those changes. `node scripts/check.mjs --course y3 --translations` reports no line for `ar`.

## Applied

- course.yml: "slip" is «زلّة» in the subtitle, goal 7, the m4 title («الزلّات، وتغيير واحد لمجموعة») and the m4 summary. Minor: the m2 title is «الاستبعاد أو المضايقة», as y2 describes this course.
- y3-m1-l1: Minor «ونحن نتّبع الخطوات الخمس نفسها». "The last lesson" (where both counts are taken again) became «في الدرس الأخير من الدورة».
- y3-m1-l2: Minor: «قريبًا مثل» dropped («ابن عمّ أو ابنة خالة، أو أحد والديك، أو مرشد المدرسة»).
- y3-m1-l3: Omar's cousin is a girl: «أضفت ابنة عمّي» (table) and «لم تعد ابنة عمّ عمر تستطيع أن ترى منشوراته». Omar's verbs stay masculine. «ليتفقّد أين أنت».
- y3-m2-l1: Minor «هل كان هناك سبب لأنْ لم يدعُني أحد؟»
- y3-m2-l2: "No hitting back" is «**لا تردّ الهجوم بهجوم.**». The explanations of checks 2 and 3 read «ردّ للهجوم بهجوم». Minor «بعيدًا عن أعين المحادثة».
- y3-m3-l1 (safety, `## Get help`): «وإذا تضرّر نومك أو دراستك أو صداقاتك أو مزاجك بسبب عادة ما، …». Minor: «لم تقارن أي دراسة هذه الردود حين تكون بين أصدقاء».
- y3-m3-l2: Minor «وتقول خدمة Kids Helpline الأسترالية …», «قد يبدو كأنه نقضٌ للثقة» and «فاذهب إلى شخص بالغ ثانٍ». Footnote marks are kept.
- y3-m3-l3: "The last module is about what comes later" points to the final module, so it became «الوحدة الأخيرة من الدورة».
- y3-m4-l1 (safety, `## Get help`): «هذا الدرس عن الزلّات العادية. وإذا تضرّر نومك … بسبب عادة ما، …». «زلّة» replaced «تعثّر» in the summary, goal, guess option 3, the H3, the Lesson text, the table, Try it 1, If that fails, the explanation of check 2 and the Takeaway. "Set-up" is «ترتيبك / ترتيبي» in 4 places. The agreements were made feminine («ليست حكمًا»، «تُنهي الزلّةُ التالية»، «كيف تبدو الزلّة»).
- y3-m4-l2: «خطّطت لزلّة خاصة بك».
- y3-m4-l3: «ابنة خالتها إيناس، وأمها، ومرشد المدرسة» (three adults). I checked every other list in the course: none puts «، ابن/ابنة …» after a name. The two places where Maya herself says «إيناس، ابنة خالتي» (m1-l2, m3-l2) are single appositions, not lists, so I left them. The other changes: «لا تردّ الهجوم بهجوم بنفسك» and «ردٌّ للهجوم بهجوم»; the link «[بعد الزلّة]»; «وستكون بعض تغييراتك قد تعرّضت لزلّة … لما بعد الزلّة»; «الزلّة تقول لك شيئًا عن ترتيبك». Minor, in `## Get help` and not a fixed sentence: «وإذا تضرّر نومك … بسبب شيء ما». Minor «على الأرجح لا شيء.»

## "The last lesson", every place

| Lesson | English | Points to | Arabic |
| --- | --- | --- | --- |
| y3-m1-l1 | take both counts again in the last lesson | y3-m4-l3 (final) | «في الدرس الأخير من الدورة» (changed) |
| y3-m1-l3 | as the last lesson said | y3-m1-l2 | «الدرس السابق» (already right) |
| y3-m2-l3 | In the last lesson | y3-m2-l2 | «في الدرس السابق» (already right) |
| y3-m3-l1 | In the last module | y3-m2 | «في الوحدة السابقة» (already right) |
| y3-m3-l2 | In the last lesson | y3-m3-l1 | «في الدرس السابق» (already right) |
| y3-m3-l3 | the last lesson (link), the one from the last lesson, The last lesson has the words | y3-m3-l2 | «الدرس السابق» ×3 (already right) |
| y3-m3-l3 | The last module is about what comes later | y3-m4 (final) | «الوحدة الأخيرة من الدورة» (changed) |
| y3-m4-l2 | In the last lesson | y3-m4-l1 | «في الدرس السابق» (already right) |

## Not applied

Nothing. Not in the check and left as it was: «ابن عمّي» in y3-m2-l3 (table and sheet). That is Adam's cousin, whom the English and `_cast.md` leave unmarked. It is not Omar's cousin.
