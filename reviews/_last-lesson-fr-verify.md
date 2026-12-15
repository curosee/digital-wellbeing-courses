# "The last lesson" in French: independent check

Lines checked: 57 of 57 (all in the working tree, matching `fr-lastlesson.diff`). Each was set against the English body and the lesson order in `course.yml`.

56 are right. Each points where the English points, previous or final, and grammar, contractions and address (`vous` / `tu` for y1 and y2) are intact. The s2-m2-l2 figure label « Limite par jour de la leçon précédente » (38 characters) still says "The daily limit of the last lesson", and it matches the style of the other labels in that figure. No changed line stands under `## Get help`.

## Awkward

| File | Line | What is wrong | Corrected sentence |
|---|---|---|---|
| `translations/fr/t1/lessons/t1-m4-l3.md` | 56 | It points to the right lesson, but in t1 « cours » also means a class period, and the sentence before uses « pendant les cours » in that sense. Right after it, « la dernière leçon du cours » can be read as "the last lesson of the class". « ce cours » names this course without doubt, as « La suite de ce cours » does in t1-m1-l1. | Ces cinq jours peuvent être les mêmes que ceux de votre règle de classe. Une tâche se déroule pendant les cours, l'autre le soir. Apportez votre feuille avec la ligne B à la dernière leçon de ce cours. |

## `node scripts/check.mjs --translations`

13 `fr` lines, all `translation.hash` errors on `translations/fr/<course>/course.yml:1`, one for each of the 13 courses. They are there because the English `course.yml` files changed in the working tree, and es and fa show the same error for every course. No `fr` lesson file is reported.
