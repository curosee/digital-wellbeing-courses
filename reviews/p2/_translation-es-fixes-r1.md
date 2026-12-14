# p2: Spanish fixes after the language check, round 1

Applied from `reviews/p2/_language-es-r1.md`, with the checker's wording. Rulings kept as they are: «cosa puesta en marcha», «de su primo» (m2-l1) and «Puedes despertarnos a cualquier hora» (m4-l2). No name, person or sentence under `## Get help` changed. `node scripts/check.mjs --course p2 --translations`: 0 errors, 0 warnings (13 notes on the English files).

## Applied

- course.yml: line 4 «una sola cosa nueva en casa»; the outcome (line 12) and the module 4 challenge (line 50) in the order «Durante siete noches, cargar/carga en un mismo lugar lejos de las camas todos los dispositivos que participan…».
- p2-m1-l1: Sofía's friend made neutral in all three places (lines 24, 29, figure note 44) as ruling 2 writes; «la versión de los autores ya aceptada por la revista» (the English footnote says "accepted manuscript"); «todo el tiempo»; «una sola cosa nueva en casa».
- p2-m1-l2: safety: «miedo de otra persona que esté allí» (line 56); «todo el tiempo» (line 22).
- p2-m1-l3: safety: «miedo de otra persona que esté allí» (line 79), the same words as m1-l2, the only two places the English sentence occurs; «Para la regla de los deberes eligieron «dejar»: la tacharon.»; «a más tardar a las 18:15»; «o dibuja la hoja en un papel»; «Te proponemos que la persona más joven hable primero en cada parte.»
- p2-m2-l2: «… consulta pronto a su médico. No esperes a ver si un perfil o una habitación más tranquila lo cambian.»
- p2-m2-l3: «que leímos en la versión de los autores» (see below for the rest of the wording).
- p2-m3-l1: «se asociaba con más disgusto» in all four places (the summary, line 4, has the same wording, so it changed too; line 26 now ends «no con menos»); «a más tardar a las 18:15», «a más tardar a las 19:15».
- p2-m3-l2: «a más tardar a las 18:15»; «No es para regañarte».
- p2-m3-l3: «Ana cuenta tres»; «a más tardar a las 18:15»; «Es nuestra opinión».
- p2-m4-l1: «Así que no se sabe que la luz sea inofensiva, y tampoco está demostrado que haga daño.»
- p2-m4-l2: goal in the course.yml order; the odds ratio as the checker writes it («La revisión expresa esta relación con una «odds ratio» (razón de probabilidades) de 1,79, lo que no significa que 1,79 veces más niños durmieran demasiado poco.»); 1,79 appears nowhere else in the lesson (check questions and takeaway have no number); «Esta hora la eligió esta familia.»
- p2-m4-l3: «A partir de la segunda semana después del final»; «con las seis cosas a la vez».

## Not applied

- p2-m4-l2, Minor «Al otro lado de la habitación, fuera de alcance» (figure label and alt): breaks the format. The label would have 47 characters (limit 40; the checker counted 47 but the limit is 40) and the alt 211 (limit 200). Kept «Al otro lado, fuera de alcance». A wording that fits, for the next round: label «Al fondo del cuarto, fuera de alcance» (37); the alt would then need one word shortened elsewhere.
- p2-m2-l3, «ya aceptada por la revista»: not applied. For allcott-2022 the English footnote says only "the authors' manuscript of 7 March 2022", not an accepted one, so the words would add a claim. «manuscrito» became «la versión de los autores», which meets the checker's point (no handwriting reading) without it.
