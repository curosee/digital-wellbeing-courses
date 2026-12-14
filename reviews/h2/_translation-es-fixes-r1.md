# h2: Spanish translation, fixes after language check r1

Applied from `reviews/h2/_language-es-r1.md`, with the checker's wording. The checker's rulings
stand unchanged: «rastrea adónde vas», the order of the danger sentence in the opening help
block of `h2-m1-l1`, «soluciones», «devolución», «reproche», «repaso», «Realista», the feeling
test, «cena», the fear line. No name or person changed. No sentence under `## Get help`
touched; the opening help block of `h2-m1-l1` is in place and complete. Link titles to h3 kept
for now.

## Applied

- course.yml: description now «Un segundo curso para ti, si te preocupa otra persona adulta: tu
  pareja, …»; m2 challenge «En cinco días … Solo devuelves lo que oyes y preguntas». The
  description is now in double quotes (its colon broke the YAML).
- h2-m1-l1: «vuelve a caer en dar soluciones»; «es una respuesta, así que, si Yara…»; «el módulo 2
  responde al patrón de las soluciones». «enfadando», «enfado» kept, as the checker says.
- h2-m1-l2: summary «una primera frase con «tú siempre»». «Te echo de menos» kept.
- h2-m1-l3: «o el enfado no me deja hablar»; «vuelve a incluir tu juego».
- h2-m2-l1: «Devolver es decirle a la persona lo que oíste»; figure labels «Unos extraños importan
  más», «El resto es difícil»; «usan personas formadas para ayudar»; «cuando la hayas escuchado».
- h2-m2-l2: «viene de personas formadas para ayudar»; «ayudarlo a empezar».
- h2-m2-l3: «se crearon para personas formadas para ayudar, y ni siquiera ellas los consiguen
  siempre»; summary «En cinco días … solo devuelve lo que oyes y pregunta»; takeaway «solo devuelve
  lo que oyes y pregunta». Same wording also changed in the two other places in the lesson that
  had it: Try it step 2 «Solo devuelve lo que oyes y haz preguntas abiertas», and the Then line
  «solo devuelvo lo que oigo y pregunto»; Try it «En cinco días, escucha a una persona…» ("On five
  days").
- h2-m3-l1: CRAFT gloss kept (the checker allows either).
- h2-m4-l1: «personas formadas para ayudar» in the summary, the guess explanation, the figure item,
  question 1 (right answer and explanation) and the takeaway; «entre el 40 % y el 86 %». Also the
  figure `alt`, which said «Estudios con profesionales» for "had helpers": now «Estudios con
  quienes ayudaban a pacientes o familiares, … Tu hogar: dos familiares, …» (198 characters, limit
  200; quoted for the colon). «la consulta de un profesional» (guess option, "a professional's
  office") and «profesionales sanitarios» ("health workers") are right and kept.
- h2-m4-l2: «cerca del sitio donde han quedado para cenar»; «Después entran a cenar»; «La mayor
  parte de los diez minutos es de Amina»; «valió la pena».
- h2-m4-l3: question 4 explanation «con personas formadas para ayudar, para otros problemas, …»;
  «desde aquella tarde en la entrada».

No «profesionales con formación» is left in the course.

## Not applied

Nothing.

## Check

`node scripts/check.mjs --course h2 --translations`: 0 errors, 0 warnings, 1 note (the English
card `cahill-2010`, not about `es`).
