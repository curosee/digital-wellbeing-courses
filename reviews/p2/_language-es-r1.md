# p2: language check es, round 1

Checked: `translations/es/p2/course.yml` and the 12 lessons beside `courses/p2/`, with `docs/standard.md`, `docs/help-wording.md`, `docs/format.md` (Translations), `translations/es/p1/` and the site's `messages/es.json`.

`node scripts/check.mjs --course p2 --translations`: no line about `es`. The errors it lists are on `fa` and `fr` files; the 13 notes are `card.abstract-cited` on the English files.

Checked with a tool in all 12 lessons: the danger sentence and the parent's sentence under `## Get help` match `docs/help-wording.md` byte for byte, and the headings are in the English order. The doctor rule is the Spanish p1 sentence ("Si el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, eso basta para consultar a su médico") once in every lesson, with no condition of frequency. The other safety rules are all there, complete, in order and as instructions: no device taken from a child's hands (m1-l1, m2-l3, m3-l1, m4-l2), never on a teenager's own phone (m3-l1), the phone may always be taken from its night place to reach help (m4-l2, three places), "you can wake us" (m4-l2), help from outside the family when someone at home is afraid (m1-l2, m1-l3), the person who harms (m2-l1, "ese mismo día").

People: Ana (mother), Karim (her husband), Elías (12), Sofía (9), Nadia (mother), Mario (13), Lara (5) and Nadia's father. Each name counts the same as its English name in every lesson, with the same age, family and links. No English name is left. None appears in the Spanish p1 (Sara, Adrián, Samuel, Lina, Dani, Leo, Omar). Site names match `messages/es.json`: «Hoja de observación» and its columns («Qué pasó»), «Mapa de pantallas», «Dónde pasa la noche», «Plan familiar de medios», «Ideas de contenidos», «Acuerdo familiar sobre pantallas (en blanco)», «Busca ayuda». «Revisión», «pegatina», «sala de estar», «mantener, ajustar o dejar», «la parada» and «móvil» are the terms of the Spanish p1 and the site. `tú` throughout; no `vosotros` or `ustedes`; no exclamation marks, no dashes.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | «todos los dispositivos que participan en un mismo lugar» reads as "devices that take part in one place" |
| p2-m1-l1 | pass | Minor only |
| p2-m1-l2 | fail | Safety: «otra persona de la casa» narrows "another person there" to the household |
| p2-m1-l3 | fail | Safety: the same narrowing; «Dejaron la regla» can read as "they kept the rule" |
| p2-m2-l1 | pass | Minor only (see ruling 2) |
| p2-m2-l2 | pass | Minor only |
| p2-m2-l3 | pass | Minor only |
| p2-m3-l1 | pass | Minor only |
| p2-m3-l2 | pass | Minor only |
| p2-m3-l3 | pass | Minor only |
| p2-m4-l1 | fail | Check 1 explanation: «no se sabe ni que … ni que «está demostrado que…»» is illogical |
| p2-m4-l2 | fail | Fact: «la probabilidad era 1,79 veces mayor» turns an odds ratio into a risk |
| p2-m4-l3 | fail | Fact: «A partir de la segunda semana» drops "after" the three weeks |

## Rulings on the translator's unsure points

**1. «cosa puesta en marcha» for "set-up".** Keep it. «Pones en marcha seis cosas», «seis cosas puestas en marcha» and «lo que está en marcha» read at once in Spain and Latin America. «medida» was considered and rejected: next to "count", «contar tus medidas» also means "measurements". Where «cosa» stands alone and could mean anything, keep the list near or say what the thing is (see Minor lines in course.yml, p2-m1-l1 and p2-m4-l3).

**2. «mi amiga» (p2-m1-l1, lines 24, 29, 44) and «de su primo» (p2-m2-l1, line 22).** Neither is a fail: the English gives no gender, the person has no name and never appears, so no established gender changes. For Sofía's friend a neutral wording reads naturally, and it is better because the source leaves the gender open (the French check made the same choice). **Write:** line 24 «Una partida más. Estoy jugando con alguien que sigue conectado.»; line 29 «No, no lo era. Quieres jugar una partida más con quien está conectado. Los días de colegio, …»; line 44 «Quieres jugar una partida más con quien está conectado.» «de su primo o de su prima» is heavy, so «de su primo» stays. Elías's friend (m2-l3, m3-l2) is rightly masculine: the English says "He has training".

**3. Ana speaking to both children (p2-m4-l2, line 32).** «Ana le dice una cosa más a cada uno de los niños: «Puedes despertarnos a cualquier hora».» is right. It holds in Madrid and in Latin America, keeps "us" and "at any hour", and avoids `vosotros` and `ustedes`. Keep it.

**4. The odds ratio (p2-m4-l2, line 64).** See below. Name the measure and say in plain words what it does not mean.

## course.yml

- (line 12) «Cargar durante siete noches todos los dispositivos que participan en un mismo lugar lejos de las camas». English: "Charge every device that takes part in one place away from the beds for seven nights". «que participan en un mismo lugar» reads first as "that take part in one place". **Write:** «Durante siete noches, cargar en un mismo lugar lejos de las camas todos los dispositivos que participan»
- (line 50) The same order in the challenge. **Write:** «Durante siete noches, carga en un mismo lugar lejos de las camas todos los dispositivos que participan, el tuyo también, y escribe un número cada mañana.»
- Minor: (line 4) «siete días para probar una sola cosa» → «siete días para probar una sola cosa nueva en casa».

## p2-m1-l1

- Minor: Sofía's friend, see ruling 2. (line 55) «que leímos en el manuscrito de los autores» is correct ("manuscrito" is the usual word for an article before the journal edits it), but a parent may think of handwriting. Clearer: «que leímos en la versión de los autores ya aceptada por la revista». (line 67) «todo el rato» is peninsular → «Tú estás con el móvil todo el tiempo». The same in p2-m1-l2 line 22. (line 72) «para probar una sola cosa» → «para probar una sola cosa nueva en casa».

## p2-m1-l2

- (line 56) «Si alguien en casa tiene miedo de otra persona de la casa, no escribas esta página en familia». English: "If anyone at home is afraid of another person there". «de la casa» means a member of the household, so a visitor, a partner who does not live there or another relative is left out of the safety rule. **Write:** «Si alguien en casa tiene miedo de otra persona que esté allí, no escribas esta página en familia: busca primero ayuda fuera de la familia, como explica «Busca ayuda».»
- Minor: (line 22) «todo el rato» → «todo el tiempo».

## p2-m1-l3

- (line 79) «Si alguien en casa tiene miedo de otra persona de la casa, no hagas esta revisión». The same narrowing as in m1-l2. **Write:** «Si alguien en casa tiene miedo de otra persona que esté allí, no hagas esta revisión: busca primero ayuda fuera de la familia, como explica «Busca ayuda».»
- (line 71) «Dejaron la regla de los deberes.» English: "They dropped the homework rule." Alone, «dejar la regla» also reads as "they left the rule (as it was)", the opposite. **Write:** «Para la regla de los deberes eligieron «dejar»: la tacharon.»
- Minor: (line 71, and p2-m3-l1 lines 55 and 77, p2-m3-l2 line 64, p2-m3-l3 line 26) «a las 18:15 como tarde» is peninsular; «a más tardar a las 18:15» is understood everywhere. **Write:** «Los días de colegio, la última partida empieza a más tardar a las 18:15». (line 83) «o dibújala en papel» can point to the line or the sheet → «o dibuja la hoja en un papel». (line 44) «Nosotros dejaríamos que la persona más joven hablara primero» → «Te proponemos que la persona más joven hable primero en cada parte».

## p2-m2-l1

- Minor: «de su primo», see ruling 2.

## p2-m2-l2

- Minor: (line 108) "Do not wait to see whether…" became a subordinate «sin esperar a ver si…». It is still an instruction; as its own sentence it is stronger: «Si te preocupan el habla, el juego o la conducta de tu hijo, consulta pronto a su médico. No esperes a ver si un perfil o una habitación más tranquila lo cambian.»

## p2-m2-l3

- Minor: (line 54) «que leímos en el manuscrito de los autores» → «que leímos en la versión de los autores ya aceptada por la revista», as in m1-l1.

## p2-m3-l1

- Minor: (lines 18, 26, 92) «iba unido a más disgusto» → «se asociaba con más disgusto», the usual wording for a study's link. «como tarde»: see m1-l3.

## p2-m3-l2

- Minor: (line 79) «No estás en ningún lío» → «No es para regañarte».

## p2-m3-l3

- Minor: (line 22) «Ella cuenta tres» can mean Sofía → «Ana cuenta tres». (line 90) «Esto es nuestra opinión» → «Es nuestra opinión».

## p2-m4-l1

- (line 95) «Así que no se sabe ni que «la luz es inofensiva» ni que «está demostrado que la luz hace daño».» English: "So neither 'the light is harmless' nor 'the light is proved harmful' is known." "It is not known that it is proven" says nothing. **Write:** «Así que no se sabe que la luz sea inofensiva, y tampoco está demostrado que haga daño.»

## p2-m4-l2

- (line 64) «Según la revisión, la probabilidad era 1,79 veces mayor.» English: "The review gives the odds as 1.79 times as high." That is a risk ratio, not an odds ratio. Short sleep is common, so the odds ratio is larger than the risk ratio, and the sentence makes the link stronger than the review found. **Write:** «La revisión expresa esta relación con una «odds ratio» (razón de probabilidades) de 1,79, lo que no significa que 1,79 veces más niños durmieran demasiado poco.» The sentence before it («tenían más probabilidades de dormir demasiado poco») is the English "more likely" and stays.
- (line 5) The goal has the word order of course.yml line 12. **Write:** «Durante siete noches, cargar en un mismo lugar lejos de las camas todos los dispositivos que participan, y escribir un número cada mañana.»
- Minor: (lines 37, 46) «Al otro lado» of what? → «Al otro lado de la habitación, fuera de alcance» (47 characters). (line 30) «La hora es solo de esta familia» → «Esta hora la eligió esta familia».

## p2-m4-l3

- (line 45) «A partir de la segunda semana, los dos grupos ya no se diferenciaban.» English: "From the second week after, the two groups no longer differed." Without "after", the reader can take the second week of the trial, during the limit. **Write:** «A partir de la segunda semana después del final, los dos grupos ya no se diferenciaban.»
- Minor: (line 110) «con todas las cosas» → «con las seis cosas a la vez».
