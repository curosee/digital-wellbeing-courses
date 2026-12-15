# y1: es fixes after language check, round 1

Applied from `_language-es-r1.md`, the four failing lessons first, with the checker's wording. Its rulings stand: «se enfada», «cuenta regresiva», «mejor / igual / peor» in `y1-m2-l2` and `y1-m2-l3`, and «No la abrí» are kept. The cast (Elena, Diego, Lucía, Inés, Nora, Leo, Dani, Omar, Sara) and every relative are unchanged. The fixed sentences of `docs/help-wording.md` under `## Get help` were not touched. `y1-m4-l1` still opens with `## Get help`, with its four paragraphs complete and in the same order.

`node scripts/check.mjs --course y1 --translations`: 0 errors, 0 warnings; the 14 notes are on English source cards.

## Failing lessons

- y1-m2-l1: line 52 «así que aclara poco»; goal «…y cuánto descanso notaste por la mañana»; line 54 «fue más corta que eso»; full stop after » in the three answer options.
- y1-m2-l2: line 51, APA advice «aconseja a los adolescentes que reduzcan el tiempo que dedican en las redes sociales a compararse con otras personas…»; line 43 «un vídeo más largo»; line 30 alt «Una imagen se prepara con una pose, …»; full stop after » (3).
- y1-m3-l1: «resultados dispares» (lines 32 and 97); «No pusieron a prueba ningún límite» and «los autores no pusieron a prueba ningún límite» (line 57); «No puso a prueba ningún límite» (line 87); «del que querías» (line 61); «El titular lo zanja» (line 100); full stop after » (6).
- y1-m3-l2: «Un número, por sí solo, suena a confesión» (lines 40 and 93); «El primer intento de Omar de arreglarlo» (line 40); «son defensas» (line 18); full stop after » (5).

## Passing lessons (Minor points)

- course.yml: badge y1-m2 «Durante una semana, anotaste tu ánimo después de deslizar.»
- y1-m1-l1: «Un cálculo, por sí solo, dice poco»; «de más casi tantas veces como de menos»; Get help, lesson sentence (not a fixed one): «Nunca hagas una captura de pantalla de una imagen sexual de alguien menor de dieciocho años, ni la reenvíes ni la muestres, aunque seas tú quien sale en ella, ni siquiera como prueba.»
- y1-m1-l2: «así que abro la aplicación cada día»; «sobre su efecto en el tiempo que pasa la gente en una aplicación»; full stop after » (3).
- y1-m1-l3: «Abre la aplicación, o no la abras.»; «**Dejar.** Déjala, y escribe…»; «me doy cuenta cuando la aplicación ya está abierta»; «hacer la pausa solo los días de clase, y probarla una semana más».
- y1-m2-l3: «y se quedó desanimado».
- y1-m3-l3: «Jugar a propósito fue distinto»; «Por las mañanas va con prisa, …»; full stop after » (1).
- y1-m4-l1: Get help, lesson sentence (not a fixed one): «…no borres nada, y nunca hagas una captura de pantalla de una imagen sexual de alguien menor de dieciocho años, ni la reenvíes ni la muestres, aunque seas tú quien sale en ella.»; «Acudí a ti» (lines 38 and 97); «acudiré a ti» (line 77); «El personal de enfermería del colegio» (line 55); full stop after » (3).
- y1-m4-l2: full stop after » (6).
- y1-m4-l3: «no puso a prueba ningún límite»; full stop after » (3).

All 33 «….» closing stops now stand after the guillemet; none was in a fixed help sentence.

## Not applied

- Nothing the checker marked **Write:** or Minor was left out.
- Not changed, as the checker did not name them: y1-m3-l1 line 90 «Los autores no probaron si un límite ayuda» («probar si» reads as "test whether", not "prove"); y1-m1-l1 line 95 «Un cálculo solo cuenta si…», where «solo» is "only", as in the English.
