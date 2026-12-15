# y2: language check es, round 2

All 13 files, read again in full beside the English after the fixes in `_translation-es-fixes-r1.md`. `node scripts/check.mjs --course y2 --translations` prints no line about `es`. Its 23 errors are all in `translations/fa/y2/`.

Checked by script in every lesson:
- The fixed sentences under `## Get help` are byte for byte those of `docs/help-wording.md`, in the same lessons and the same order as the English.
- Reserved headings are the same as the English. `## Get help` still opens y2-m4-l1, and its first block has the same four sentences as the English, then the fixed ones.
- Footnote marks, links and answer keys are the same as the English.
- Numbers are the same, with one gap: the "7.30" of the night label in the y2-m1-l1 figure (see below).

Every finding of round 1 is resolved in every place it occurred:
- facts: «al amigo o a los dos amigos»; «páginas de ayuda con fecha de tres aplicaciones»; the batching-trial sentence; «sin ese rato»;
- labels: «No recomendarme este canal»; «Ajustes (Configuración en algunos países)»;
- wording: «recuento(s)» in all five places plus «hace un recuento»; «fui a buscar» in y2-m2-l2 (twice) and y2-m4-l3; «tareas mentales»;
- the exam example;
- every Minor point.

No «a por», «contaron», «contó más», «examen de Estado» or «No recomendar canal» is left anywhere. The editor's own changes, «dijeron/decían» with a feeling and «donde tu móvil anota su uso», read correctly and agree with the words around them.

Safety, reread sentence by sentence:
- The test call at night is kept (y2-m2-l1 step 4, y2-m2-l3 step 2, If that fails), and so is the test call before the study block.
- The chatbot rule keeps "anything about hurting myself" for a person, and its `## Get help` sentence says to stop the chat, keep it and tell an adult today.
- "Tell an adult today, even if you were asked to keep it secret" is complete wherever the English has it.
- «No esperes a terminar…» and «No esperes al final de esta semana, y no esperes doce meses» stay instructions.
- The doctor rule matches the Spanish y1 and has no condition of frequency or duration.

Each right answer still follows from its lesson.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| y2-m1-l1 | pass | None (night label: see the ruling below) |
| y2-m1-l2 | pass | None |
| y2-m1-l3 | pass | None |
| y2-m2-l1 | pass | None |
| y2-m2-l2 | pass | None |
| y2-m2-l3 | pass | None |
| y2-m3-l1 | pass | None |
| y2-m3-l2 | pass | None |
| y2-m3-l3 | pass | None |
| y2-m4-l1 | pass | None |
| y2-m4-l2 | pass | None |
| y2-m4-l3 | pass | None |

## y2-m1-l1

- Night label of the figure (line 56): «Los avisos esperan. Suenan la alarma y las llamadas de casa.» English: "Alerts wait until 7.30. The alarm and home calls ring." The time is not needed for the meaning. The figure's first item (7:30, «Llegan los avisos guardados desde las 19:00 del día antes») and the alt text already say when the waiting alerts arrive, so the label as written is acceptable. If the editor wants the English's time back, this label has exactly 60 characters and keeps it. **Write (optional):** Hasta las 7:30 solo suenan la alarma y las llamadas de casa.
