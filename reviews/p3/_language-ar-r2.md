# p3: language check ar, round 2

This round checks the editor's fixes (`_translation-ar-fixes-r1.md`) against `_language-ar-r1.md`. I read each changed lesson again, beside the English: m1-l2, m1-l3, m2-l1, m2-l2, m2-l3, m2-l4, m3-l1, m3-l2, m3-l3 and m4-l2.

`node scripts/check.mjs --course p3 --translations`: no line about `ar` (0 errors, 0 warnings, 5 notes on English source cards).

Checked with a tool:

- **Fixed sentences.** The danger sentence and the parent's sentence are byte for byte `docs/help-wording.md` in all 13 lessons, the same lessons as the English. `## Get help` comes first in m2-l2 and after `## Takeaway` elsewhere. There is no digit under `## Get help`.
- **The four exception sentences.** m1-l1, m1-l3, m2-l3 and m2-l4 are still byte-identical, with the same hash as round 1. Each has all four instructions, "do not ask to see it" and "today".
- **Footnote marks.** They match the English in every lesson.
- **Caption (m2-l1).** «الولايات المتحدة…» is 198 characters.

Safety:

- **m2-l2, opening help block.** It is unchanged and still complete. Step by step against the English:
  - stay with your child and say it is not their fault;
  - nobody answers, pays or deletes;
  - do not screenshot, copy, forward or show, «حتى لو كانت مزيّفة أو مصنوعة بالذكاء الاصطناعي»;
  - report the account;
  - police or child protection «اليوم».

  That is four sentences, followed by the fixed ones.
- **"You are not in trouble with me".** «لن أعاقبك» is gone from the course. Each form matches its English, and its child:
  - m2-l1: «لن تقع في مشكلة معي.» English future ("You will not be in trouble with me"), said to one small child of either sex. The generic masculine matches «أخافك… فتعالَ» in the same sentence.
  - m2-l2, first sentence and figure note: «لستَ في مشكلة معي.» Said to Tarek, a boy.
  - m2-l4, card 3: «لستَ في مشكلة معي.» It is generic masculine, like the other four cards («تعرفه», «ترسلها»).
  - m2-l4, check 2: the same words, said to "your son". They are the same as m2-l2's first sentence, word for word.

  The promise to both children (m2-l1, «فأخبراني… هاتفيكما») has no "trouble" clause, as in the English.

People:

- **Noah is «طارق» throughout.** That covers m1-l2 (text, timeline labels, dialogue labels), m2-l1 and m2-l2. No «يوسف» is left in p3.
- **His facts are unchanged.** He is still 15, Ali's son («ابنه طارق») and Amina's brother («طارق، أخوها»). Every verb and pronoun still agrees.

The reader no longer has a gender:

- **The reader's own words.** «أعتذر» and «يؤسفني أنك انزعجت» (m1-l2), «وأتّبع» (m2-l1), «يبلغ بي الاضطراب» (m2-l2) and «ويقلقني» (m3-l1). Ali's own «قلت إنني آسف» rightly stays, because Ali is a man.
- **The children's words to the reader.** These are now plural: «تقولون… أخذتم» (m2-l1) and «لا تُخبروا» (m2-l2).
- **The answers still follow.** The options and right answers around these lines are unchanged and still follow.

Names of bodies: Thorn, Pew Research Center and Common Sense Media each appear once in Latin script, at the first mention. They sit in parentheses and display in the right order.

Every round-1 finding is resolved in every place it occurred, including m2-l4 (card 3, check 2, «عمّن خرج») and m3-l1 («ويقلقني», «مذياعي»). The one exception is the figure item in m2-l3 (below). No correction broke agreement or meaning around it. Each right answer still follows from its lesson.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | No problem found |
| p3-m1-l1 | pass | No problem found |
| p3-m1-l2 | pass | No problem found |
| p3-m1-l3 | pass | No problem found |
| p3-m2-l1 | pass | No problem found |
| p3-m2-l2 | pass | No problem found |
| p3-m2-l3 | pass | Minor only |
| p3-m2-l4 | pass | No problem found |
| p3-m3-l1 | pass | No problem found |
| p3-m3-l2 | pass | No problem found |
| p3-m3-l3 | pass | No problem found |
| p3-m4-l1 | pass | No problem found |
| p3-m4-l2 | pass | No problem found |
| p3-m4-l3 | pass | No problem found |

## Ruling on the point not applied

**The m2-l3 figure, right column, item 3.** I accept the editor's 78-character version. Dropping «هذه» before «الأدوات» loses nothing: the item just above names «أدوات الذكاء الاصطناعي», and the column is about them. «الواحدة» says "this single study", as the English "In this one study" does. «وحدها» could read "only in this study, unlike others".

## p3-m2-l3

- Minor: (line 52) «في هذه الدراسة وحدها، لم يتنبّأ الاعتماد على هذه الأدوات بقلق أو تدنّي مزاج لاحق». English: "In this one study, leaning on AI tools did not predict later worry or low mood". **Write:** «في هذه الدراسة الواحدة، لم يتنبّأ الاعتماد على الأدوات بقلق أو تدنّي مزاج لاحق» (78 characters).
