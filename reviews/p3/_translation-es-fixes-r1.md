# p3: Spanish fixes after language check r1

Applied from `reviews/p3/_language-es-r1.md`. Rulings kept: «Lo primero no será quitarte el móvil», Noah's «¿Lo primero?», check question 1 of `p3-m1-l3`. No name or person changed. The fixed sentences of `docs/help-wording.md`, the opening help block of `p3-m2-l2` and the four exceptions (m1-l1, m1-l3, m2-l3, m2-l4) are untouched.

## Applied

- course.yml: no change (no "card" in it).
- p3-m1-l1: Minor applied: «Hay más ideas en [«Primero, la conexión»](/printables/connection-first).»
- p3-m1-l3: Minor applied: «Los días 1 a 3, la pregunta no trata de pantallas.»
- p3-m2-l1: the 15% sentence as written by the checker. Caption: see "Not applied as written".
- p3-m2-l2: the six-step card is «ficha» in all 8 places (goal, guess, explanation ×2, Try it ×4, closing line); pronouns («la encuentres», «necesitarla») still agree.
- p3-m3-l1: «el otro progenitor» replaced in all 5 places with the checker's wording (heading «### La otra casa de tu hijo», lines 50, 88, 93, 103); «lo dejan en mal lugar antes de que haya oído lo que le pides».
- p3-m3-l2: Luca's card is «cartel» in all 18 places listed, plus check question 3 (line 96, «Tu hijo usó el cartel», not in the checker's list); pronouns changed with it («Lo leen juntos» in the figure, «lo guardo» in the plan).
- p3-m3-l3: «puede sacar él mismo el tema de esa noche»; Minors applied: «cero de cuatro», «Las marcas les muestran a los dos…», «no tengas esta reunión».
- p3-m4-l1: no change.
- p3-m4-l2: «Vamos, dilo.»; Minors applied: «cada vez que te dan ganas de intervenir» (summary), Laila's «Molesta conmigo misma.»
- p3-m4-l3: check question 3 «…y el cartel se queda igual.»; Minor applied: loop labels «Contar los dos números», «Elegir una cosa», «Probarla una o dos semanas», «Mantener, ajustar o dejar».
- p3-m1-l2, p3-m2-l3, p3-m2-l4: no change. «tarjeta(s)» now stands only for the question cards of `p3-m2-l4`.

Three cards, one word each, checked with a search of the whole Spanish course: «ficha» only in m2-l2, «cartel» only in m3-l2 and m4-l3, «tarjeta» only in m2-l4. Each right answer still follows from its lesson (m3-l2 Q2 and Q3, m4-l3 Q3 name the same «cartel» as the lesson).

Lines of `## Get help` sections that changed: only `p3-m3-l1` line 103 («Si tienes miedo de la madre o del padre de la otra casa, …») and `p3-m3-l3` line 122 («…no tengas esta reunión.»). Neither is a fixed sentence of `docs/help-wording.md`. The m2-l4 help line «Una tarjeta puede sacar a la luz…» names a question card and keeps «tarjeta».

## Not applied as written

- p3-m2-l1 caption: the checker's text is 251 characters; a caption allows 200 (`docs/format.md`). Kept its content and its words «se podía dar más de un motivo», «no se muestran», «sentirse culpable», «tres con un 8% o menos»; shortened elsewhere ("told no one" as «callaron», "potentially" as «quizá», no «jóvenes», «De diez»). Now 200 characters: «EE. UU., 2020, de 9 a 17 años que callaron algo quizá dañino en internet; se podía dar más de un motivo. De diez, no se muestran: miedo a la policía 15, sentirse culpable 15, y tres con un 8% o menos.»
- «enfadarse» in m1-l2 (53), m4-l1 (130), m4-l2 (116): the checker wrote a replacement only for Laila's line and called both words understood; left as they are.

## Check

`node scripts/check.mjs --course p3 --translations`: 0 errors, 0 warnings, no line about `es` (the 5 notes are `card.abstract-cited` on the English files).
