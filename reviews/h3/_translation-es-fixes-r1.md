# h3: Spanish translation, fixes after language check r1

Source: `reviews/h3/_language-es-r1.md`. Files touched: the 12 lessons in `translations/es/h3/lessons/`.
`course.yml` unchanged (its goal «puntuar cuánto te sientes a solas con esto» already fits the new
0 to 10 line). Rulings kept as written: both forms of "help keep them safe", the five fear forms, the
doctor rule and its short form, the summary of h3-m1-l1, the caption of h3-m3-l1, the cousins,
«aplicación de inversión», «rutina a la vista», the link titles. No name or person changed. No fixed
sentence under `## Get help` touched; the opening help block of h3-m3-l1 untouched.

## Applied, by lesson

- h3-m1-l1: «puso a prueba» (Most tested); «una puerta que la persona rechaza»; «este itinerario»; 0 to 10 line «(no me siento a solas) … (me siento completamente a solas)»; «en promedio».
- h3-m1-l2: «mientras haces con la persona algo corriente»; «orientadores» (body and caption).
- h3-m1-l3: «este itinerario».
- h3-m2-l1: «antes de denunciar nada»; «en promedio»; «un profesional de orientación» (lines 30, 74, 119).
- h3-m2-l2: «Su reparación le devuelve la decisión». «cualquier arreglo» (line 65) kept: the English there is "any arrangement".
- h3-m2-l3: safety line «Deja la rutina enseguida si trae amenazas, …» (now the same words as `## Get help`); «haya puesto a prueba»; «preguntas sobre el pacto».
- h3-m3-l1: the "wait to set it" sentence, see Not applied as written.
- h3-m3-l2: «hace que tenga miedo de su padre»; «Su reparación nombra…»; «el otro padre o la otra madre del niño».
- h3-m3-l3: «haya puesto a prueba»; column «Dije la frase y paré» (both tables and the quiz).
- h3-m4-l1: «reparación» for every repair (lines 64, 74, 98, 103; «¿Qué reparación está completa?»); imperative «para» replaced, see below.
- h3-m4-l2: «Se rio».
- h3-m4-l3: 0 to 10 line as in m1-l1; «en menor medida» (lines 16, 18).

## Searches across the course

- "test": the English has it three times (m1-l1, m2-l3, m3-l3); all now «poner a prueba». «probar» stays only in h3-m1-l3 (lines 98, 102), where the English says "try". «no encontramos…» unchanged.
- Imperative «para» ("stop"): three in the course. m2-l3 line 60 (above); h3-m4-l1 line 74 «para y di» and line 88 «y para.» became «detente y di» and «y detente.». The checker wrote «para y di» in line 74; I used «detente» there too, as asked for every imperative «para» that could be read as "for". First person «paro», «paré» left as they are (not ambiguous).
- "pathway": the two «esta serie» (m1-l1, m1-l3) now «este itinerario»; no other occurrence.
- "repair": every noun «arreglo»/«arreglarlo» meaning the repair of a conversation is now «reparación» (m2-l2, m3-l2, m4-l1).

## Not applied as written

- h3-m3-l1 line 82 (Minor): the checker's «Antes de ponerlo, espera a que…» would follow straight after a sentence ending «antes de ponerlo.», so the same words would appear twice in a row. Written instead: «Espera a que una línea de ayuda o un médico te haya ayudado a hacer un plan para tu seguridad, y solo entonces ponlo.» Same content as the English ("Wait to set it until…"), "wait" said once.
- h3-m1-l1 summary (Minor, «al terminarla»): not applied, as the checker advised (302 characters).
- h3-m3-l1 line 58 (Minor): accepted by the checker, nothing to change.

## Other course: y2

`grep -rn "esta serie\|itinerario" translations/es/y2/`: one hit, `translations/es/y2/lessons/y2-m1-l2.md:126`, which already says «El tercer curso de este itinerario». No «esta serie» for a pathway (the other «serie» in y2-m4-l2 and course.yml mean a TV series). Nothing changed in y2.

## Check

`node scripts/check.mjs --course h3 --translations`: no error and no warning for `es` (remaining errors are `ar` and `fa`; notes are on the English sources).
