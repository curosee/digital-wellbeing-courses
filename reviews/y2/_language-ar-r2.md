# y2: language check ar, round 2

Checked against `reviews/y2/_language-ar-r1.md`, the editor's record
`reviews/y2/_translation-ar-fixes-r1.md` and the current English.
`node scripts/check.mjs --course y2 --translations`: 0 errors, and no line about `ar`. Every
`source_hash` matches its English file. That includes y2-m2-l3 (`50af50c0c072125e`), whose English
changed.

Checked by script in all 12 lessons:

- **Fixed sentences:** byte for byte as in `docs/help-wording.md`. They stand in the same lessons
  and in the same order as in the English (the friend sentence is in y2-m1-l2 and y2-m2-l1 only).
- **No digits:** none anywhere under `## Get help`.
- **Help first:** `## Get help` comes first in y2-m4-l1 only. Its opening block is unchanged and
  complete: four sentences, then the two fixed sentences.
- **Footnotes and links:** the footnote marks and every link target are identical to the English
  body. No number inside a link, a footnote or a citation was touched.
- **Line counts:** the same as in round 1.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| y2-m1-l1 | pass | |
| y2-m1-l2 | pass | |
| y2-m1-l3 | pass | |
| y2-m2-l1 | pass | |
| y2-m2-l2 | pass | |
| y2-m2-l3 | pass | |
| y2-m3-l1 | pass | |
| y2-m3-l2 | pass | |
| y2-m3-l3 | pass | |
| y2-m4-l1 | pass | |
| y2-m4-l2 | pass | |
| y2-m4-l3 | pass | |

## Round 1 findings, each place

- **"A study app" (y2-m1-l1):** resolved in all three places (lines 18, 28, 97). «في تطبيق الباحثين،
  وكان قد قفل ذلك الإعداد» reads correctly after «وكان القلق … أكبر،». «تطبيقٌ أعدّه الباحثون» follows
  «اختبر باحثون» without changing the meaning. No «تطبيق للدراسة» is left.
- **YouTube's label (y2-m3-l1, y2-m3-l3):** resolved. «لا يهمّني» now stands in both sentences that
  quote YouTube's help page (y2-m3-l1 line 30, y2-m3-l3 line 44), and «عدم اقتراح القناة» is
  unchanged. The search hint in y2-m3-l1 (line 75) names «غير مهتم» أو «لا يهمّني» أو «كتم».
- **Numbers:** resolved. They are now 1185, 2000, 125198, 1604 and 1520, with no separator left. The
  noun after each number still agrees: «1185 طالبًا», «نحو 2000 بالغ», «125198 طفلًا», «1604 أشخاص»,
  «1520 ثنائيًا».
- **Minor points:** all applied, and each reads correctly in its sentence:
  - y2-m3 module title in `course.yml`.
  - y2-m1-l2: «في رسالة خاصة».
  - y2-m1-l3: «وحين قورنت المجموعات الأربع كلها معًا…».
  - y2-m2-l1: «مثل هذا الارتباط».
  - y2-m2-l2: «نفضّل أن تضعه…».
  - y2-m3-l1: «أشخاص غرباء يستعدّون» and «فضع عليها علامة وأغلق التطبيق». The self-harm sentence
    keeps "close the app" and "tell an adult you trust today".
  - y2-m3-l2: «إن سبق أن كتبت» and «أنا كنت سأسأل إنسانًا أيضًا».
  - y2-m3-l3: «لا شيء» in both places.
  - y2-m4-l2: «فلا تتلقّى الخطوة الأولى إشارتها».

## y2-m2-l3

- (line 63) «وإن لم تختبر ذلك في الدرس الأول من هذه الوحدة، فاطلب من الشخص الذي يجب أن يصل إليك
  في الليل أن يتصل مرة واحدة والهاتف في مكانه.» English (corrected): "Did you test it in the first
  lesson of this module? If not, ask the person who must reach you at night to call once while the
  phone is in its place." It says the same thing and names the right lesson: y2-m2-l1, where step 4
  holds the night test. The instruction is complete. The English now asks a question where the
  Arabic uses a condition. The meaning is the same, so I did not ask for a change. I read the rest
  of the lesson against the current English, and nothing else changed.

## Ruling: «غير مهتم» where the lesson means the control in general

Keep it. Where y2-m3-l1 and y2-m3-l3 mean the control in general, or Instagram's and TikTok's, it
stays «غير مهتم»: in the summary, the goal, the figure note, steps 2 and 3, Maya's scene, check
questions 1 and 2, and the takeaway. That is correct. The lesson names no app in those places, says
that names differ by language and change, and the search hint now names YouTube's label too. Only a
sentence that quotes a page must carry the maker's label, and both such sentences now do.
