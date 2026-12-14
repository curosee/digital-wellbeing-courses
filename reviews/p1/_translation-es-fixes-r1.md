# p1: es fixes after language check, round 1

Applied from `_language-es-r1.md`. The doctor rule now reads «Si el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, eso basta para consultar a su médico.» everywhere (the m2-l2 form says «de tu hijo adolescente»), question 3 is «¿Qué se resiente?», and the countable forms are «algo se resiente» and «con una sola cosa basta». No «precio» is left in the course. «Sentada» remains only in «en una sola sentada» (m2-l3 goal, `course.yml` challenge title). `course.yml` never used «precio», so the rule needed no change there.

`node scripts/check.mjs --course p1 --translations`: 0 errors, 0 warnings for `es`.

## Applied

- course.yml: Minor applied in part: «puntuar tu preocupación» (without «del 0 al 10», which the English goal does not say).
- p1-m1-l1: «si el móvil es de un adolescente» (no doublet); «un solo experimento» / «ningún experimento»; «recuérdale el acuerdo» and «El acuerdo se recuerda una sola vez». Line 66 («repite el acuerdo») was already natural and was left as it was.
- p1-m1-l2: doctor rule; «mencionan el contacto con amigos y familiares»; summary «Intenta adivinar cuál…».
- p1-m1-l3: every «precio» line as written by the checker (summary, goal, figure alt, caption, labels, question 3, rule, Sara's answers, steps, If, check 1–3 and explanations, takeaway, Get help); Minor: «chicos de 13 años», «tiene una mano en el móvil, debajo de la mesa», «Ese niño es adicto», «o clases».
- p1-m1-l4: Get help «No esperes a terminar los cinco días…» with the rule; check 3 explanation; «lo que se resiente»; «Que las notas te ayuden»; «Le recordé el acuerdo una vez» (narrative and table).
- p1-m2-l1: right answer «Que una sola cosa se resienta…»; «Con una sola cosa basta»; Get help «que el sueño se resienta basta para consultar»; Minor: «adultos cercanos y afectuosos», «colegio profesional de pediatras», «señalaba».
- p1-m2-l2: «porque pasa más horas en ellas»; «cuánto le cuesta levantarse por la mañana»; Sara's line with «con eso basta»; rule with «tu hijo adolescente»; Minor: «Añadimos una cautela nuestra», «menciona beneficios», «el médico de Samuel».
- p1-m2-l3: «### Una sola vez, sentados juntos», «Esta forma de hacerlo…», «### Después de la conversación», «sirve esta conversación»; check 2 explanation and Get help with «se resiente(n)»; Minor: «Nada que echara en falta», «Yo leía un rato antes de cenar».
- p1-m3-l1: safety sentence «consulta pronto a su médico, sin esperar a haber cambiado tu uso del móvil»; «tu mirada… la tenía el móvil» (both places); Minor: «apartó tu mirada» (summary, step 3), «una mirada a tu cara que no encontró la tuya», «Limita la nota…», «Con tres basta.», the new If line.
- p1-m3-l2: all Minor points («Si te pasas del final que dijiste, di uno nuevo», «Para tomar el móvil no hace falta…», «Lo arreglo más tarde… un mensaje del trabajo», «con el silencio, tu hijo no ve la parada», check 3 explanation).
- p1-m3-l3: Minor «No dejes nunca a un niño pequeño en el agua por una llamada.»
- p1-m4-l1: safety sentence «consulta pronto a su médico, sin esperar a haber cambiado lo de la televisión»; «cada una de las otras casas» (2 places); «Que el mapa ayude».
- p1-m4-l2: Get help «No esperes a terminar los siete días…» with the rule; Minor summary «Dedica dos minutos cada noche, durante siete días, a marcar…».
- p1-m4-l3: table row «qué se resiente»; right answer «en si algo se resiente»; Get help rule.

## Not applied as written, and why

- p1-m1-l3, figure label at 40: the checker's «Le cuesta parar a menudo, nada se resiente aún» has 46 characters; the format allows 40 (`figure.schema`). Written instead: «Suele costarle parar, nada se resiente» (38), which keeps "often" and the fixed verb; "yet" is carried by the point's place before «Algo se resiente» and by the alt text («pero nada se resiente todavía»).
- p1-m1-l3, figure alt: the checker's text is used as written, but put in quotes because its colon broke the YAML (`figure.schema` error).

## Other changes (errors named)

- p1-m2-l2: with «el médico de Samuel», the checker's «le dice por qué» could read as telling the doctor; English "tells Sam why". Written: «Pide una cita con el médico de Samuel, le explica a su hijo por qué y lleva sus notas.»
- p1-m3-l2: «Después cumple el final que nombraste» → «que dijiste», to match the checker's «el final que dijiste» two lines earlier in the same lesson.
