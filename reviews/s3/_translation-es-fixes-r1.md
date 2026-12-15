# s3: Spanish fixes after language check r1

Source: `reviews/s3/_language-es-r1.md`. Files touched: `translations/es/s3/` only. Names, people,
the doctor rule and the fixed sentences under `## Get help` are unchanged. The checker's rulings
(months in `s3-m1-l1`, «hace unos meses», «versión previa a la publicación», «Asociación Americana de
Psicología», names and terms) are kept.

## Applied

- course.yml: goal «y ponerla a prueba en común» ("test it together"); s3-m4 summary «para ponerla a
  prueba, y vuelves a tomar tus primeros números». Subtitle kept (the checker allowed it).
- s3-m1-l1: summary «Un límite puesto en marzo…»; heading «### Cuando la herramienta se quedó en el
  móvil»; «o una reducción duradera».
- s3-m1-l2: «De media» → «En promedio» in all four places (two as «en promedio» mid-sentence).
- s3-m1-l3: heading «### Lo que se puso a prueba»; right answer «Nadie lo ha puesto a prueba. … así
  que lo pongo a prueba en mi caso».
- s3-m2-l1: «y pasa publicaciones durante dos horas». Check 2 «cena con un amigo» kept (allowed).
- s3-m2-l2: figure alt «de cerca de un año»; «que pusiera a prueba ninguna de ellas»; «Quería que lo
  supieras».
- s3-m2-l3: guess stem "wants to test other ways" → «Quiere poner a prueba otras formas» (same rule
  for "test"). «todavía no se ha probado» ("not tried yet") kept, as the checker says.
- s3-m3-l1: «pura pereza» for "lazy"; caption and line 67 «puesto a prueba».
- s3-m3-l2: «explica por qué no se sabe cuánto aporta, por sí solo, contarlo»; «bienintencionado»
  (twice); «no le hace cambiar de idea». Also «para ahí» ("stop there") → «detente ahí»: «para ahí»
  can read as "towards there" (task: every imperative «para» that reads as the preposition).
- s3-m3-l3: «quedarse en una hora»; «empieza a trabajar en sus objetivos» (twice); «no puso a prueba
  la espera».
- s3-m4-l1: help block «desde un móvil, un ordenador o una computadora que no revise, como los de un
  amigo o una amiga» (task wording, so both regions find their word; «los de» agrees with the list;
  still four sentences, all complete); «Los dos, siempre con el móvil» in guess option 1 and the
  dialogue; Try it «Si tu pareja controla tu móvil»; step 2 «y el día en que las dos personas la
  vuelven a mirar»; check 3 «demasiado amplio para ponerlo a prueba». Also the UN Women sentence
  «Entre ellas están una pareja que vigila…» → «que tu pareja vigile…, te exija… o te aparte…»: same
  "a couple" misreading the checker named for «una pareja».
- s3-m4-l2: Get help «interrumpe la prueba»; rule «**Detén la prueba si te da miedo.**», and in its
  body «para y mira» → «detente y mira» (same imperative); check 1 «Tu propio móvil lo puedes seguir
  guardando».
- s3-m4-l3: «ningún estudio las ha puesto a prueba».

«probar» left where the English says "try" (s3-m4-l1 dialogue, steps and check 1; course goal
"Try three options"; badge "You tried") and «método probado» for "proven method" (s3-m3-l3).

## Not applied

Nothing.

## Check

`node scripts/check.mjs --course s3 --translations`: 0 errors, 0 warnings, no line for `es`.
