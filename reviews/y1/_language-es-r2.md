# y1: language check es, round 2

Checked against round 1 (`_language-es-r1.md`) and the editor's record (`_translation-es-fixes-r1.md`). I read every changed sentence beside the English and in its surrounding paragraph.

`node scripts/check.mjs --course y1 --translations`: 0 errors, 0 warnings, and no line about `es`. The 14 notes are on the English sources.

Checked with a tool:
- The three fixed sentences (danger, teenager about themselves, and the friend in `y1-m4-l1`) match `docs/help-wording.md` byte for byte, once in each lesson where the English has them.
- Footnote marks are identical and in the same order in all 12 lessons.
- Every line has as many « as », and no stop is doubled (`.».` or `».` followed by another stop).
- No full stop is left inside a closing ». The five `?».` that remain are correct.
- No exclamation mark and no dash.

## Picture sentences and the opening help block

- `y1-m1-l1`, `## Get help`: «Nunca hagas una captura de pantalla de una imagen sexual de alguien menor de dieciocho años, ni la reenvíes ni la muestres, aunque seas tú quien sale en ella, ni siquiera como prueba.»
  - English: "Never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included, even as proof."
  - All three acts are there, each an instruction under «Nunca». The picture is the object of all three, and «ella» can only be the picture. "Yourself included" and "even as proof" are kept. It reads one way only.
  - The steps before it are unchanged and in order: not your fault, tell today even if told to keep it secret, do not answer, do not pay, send nothing more, delete nothing.
- `y1-m4-l1`, `## Get help`: «…No contestes, no pagues, no envíes nada más, no borres nada, y nunca hagas una captura de pantalla de una imagen sexual de alguien menor de dieciocho años, ni la reenvíes ni la muestres, aunque seas tú quien sale en ella.»
  - English: "Do not answer, do not pay, send nothing more, delete nothing, and never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included."
  - The sentence is complete, an instruction, and readable one way only. Like the English, it has no "even as proof" here.
  - The block still opens the lesson, with four paragraphs in the English order: what to do now (not your fault, tell today even if told to keep it secret, a second adult the same day, then the steps above), danger, own sentence, friend.
- `y1-m4-l1` line 67, the lesson's own rule: «No hagas capturas de pantalla, ni copies, ni reenvíes, ni muestres ninguna imagen, ni siquiera como prueba.» It is unchanged, complete, and includes "copy".

## Round 1 findings

Each is resolved wherever it occurred:

- **APA advice:** `y1-m2-l2` line 51 reads «que reduzcan el tiempo que dedican en las redes sociales a compararse con otras personas». It now says to compare less.
- **«poner a prueba»:** «No pusieron a prueba ningún límite» and «los autores no pusieron a prueba ningún límite» (`y1-m3-l1` line 57), «No puso a prueba ningún límite» (`y1-m3-l1` line 87), and «no puso a prueba ningún límite» (`y1-m4-l3` line 118).
- **«dispares»:** `y1-m3-l1` lines 32 and 97.
- **«por sí solo»:** `y1-m3-l2` lines 40 and 93, and `y1-m1-l1` line 18. `y1-m1-l1` line 95 («Un cálculo solo cuenta si…») is "only" in the English too, so it is right as it is.
- **«no la abras»:** `y1-m1-l3` line 37. On line 67, «Déjala» now refers to the pause, which fits «Dejar».
- **Every other Write and Minor of round 1:** applied, and each reads correctly in its paragraph.
  - The changes: «aclara poco», the goal «cuánto descanso notaste», «más corta que eso», «un vídeo más largo», the figure alt, «abro la aplicación», «sobre su efecto…», «me doy cuenta cuando…», «probarla», «desanimado», «El primer intento de Omar de arreglarlo», «son defensas», «del que querías», «lo zanja», «Jugar a propósito fue distinto», «Por las mañanas va con prisa», «Acudí / acudiré a ti», «El personal de enfermería del colegio», and the course.yml badge.
  - No change broke agreement or reference.

## Ruling on `y1-m3-l1` line 90

«Los autores no probaron si un límite ayuda.» English: "The authors did not test whether a limit helps." **Keep.**
- «probar si» can only mean "test whether". The sense "prove" would need «probar que».
- The two sentences flagged in round 1 used «probar» with a direct object («un límite»), and that form is the one that reads two ways. This sentence does not.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| y1-m1-l1 | pass | |
| y1-m1-l2 | pass | |
| y1-m1-l3 | pass | |
| y1-m2-l1 | pass | |
| y1-m2-l2 | pass | |
| y1-m2-l3 | pass | |
| y1-m3-l1 | pass | |
| y1-m3-l2 | pass | |
| y1-m3-l3 | pass | |
| y1-m4-l1 | pass | |
| y1-m4-l2 | pass | |
| y1-m4-l3 | pass | |
