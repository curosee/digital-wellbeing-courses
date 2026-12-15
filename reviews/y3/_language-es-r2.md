# y3: language check es, round 2

I checked the edits in `reviews/y3/_translation-es-fixes-r1.md` against round 1 and against the English. Each changed lesson was read again as new.

`node scripts/check.mjs --course y3 --translations`: no line about `es`. A script compared the fixed sentences of `docs/help-wording.md` again. They are byte for byte the same, in the same lessons, order and place as the English. There is no digit under `## Get help`, and no `{{` placeholder is left.

**Safety.** The five help blocks that open their lessons (m1-l1, m1-l2, m1-l3, m2-l2, m3-l2) are first and complete. Step by step, they match the English.

The rule on screenshots is complete in m1-l1 (Get help, figure note, «Guarda los mensajes», check 2) and m2-l2 (exception, figure note, check 1). Each part is present, with neither more nor less force than the English:
- never a screenshot, copy or forward with the picture in the shot;
- a screenshot of the messages and account name is proof where no picture shows;
- when you are not sure, take none, keep the chat and write the details on paper.

**The m2-l2 figure note.** «¿Ninguna imagen sexual en el chat? Haz una captura de las palabras y la fecha.» (78 characters) says what the English note says: "No sexual picture in the chat? Then screenshot the words and the date." The question still sets the condition, so dropping «Entonces» loses nothing.

**No imperative «para» is left.** «Detente ahí» (m3-l1) and «deja el ejercicio» (m3-l3) read as instructions. Every other «Para» in the course is the preposition.

**Every round 1 finding is resolved in every place:**
- m2-l1: «Hiciste que todos se sintieran incómodos», «Tienes razón».
- m4-l2: «…de que el grupo la pruebe».
- m3-l2: the scale label «Mala semana. Escuchas y luego preguntas» (39 characters), and «Por tu parte, la amistad sigue».
- m4-l1 and m4-l3: «cómo te organizas» and «cómo me organizo» in all five places.
- The counsellor is «el orientador o la orientadora del colegio» in all 14 lists. The comma form «un profesor, o el orientador o la orientadora» reads clearly.
- m4-l3: Lucía's counsellor is «la persona de orientación del colegio».
- course.yml: goal 6, the module 2 title and the module 4 challenge.

Agreement holds around every edit, and each right answer still follows from its lesson.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| y3-m1-l1 | pass | None |
| y3-m1-l2 | pass | None |
| y3-m1-l3 | pass | None |
| y3-m2-l1 | pass | None |
| y3-m2-l2 | pass | None |
| y3-m2-l3 | pass | None |
| y3-m3-l1 | pass | None |
| y3-m3-l2 | pass | None |
| y3-m3-l3 | pass | None |
| y3-m4-l1 | pass | None |
| y3-m4-l2 | pass | None |
| y3-m4-l3 | pass | None |

## y3-m2-l2
- Minor: (line 106) «Nunca se hace una captura de la imagen, ni se reenvía ni se muestra.» English: "The picture is never screenshotted, forwarded or shown." Strictly, «se reenvía» and «se muestra» take the screenshot as their subject, not the picture. A reader still understands that the picture is never forwarded or shown, and forwarding the screenshot is forbidden too. Optional, to match m1-l1: «La imagen nunca se copia con una captura, ni se reenvía ni se muestra.»
