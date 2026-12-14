# h1: es fixes after language check, round 1

Applied from `_language-es-r1.md`, including the rulings on the translator's questions. Kept as ruled: «preocupación de fondo», «montones» with «mío / suyo / nuestro», «planes si-entonces», the doctor rule (unchanged in every lesson, including the bare form in m1-l2 and m2-l2 line 117), «trastorno por juego de apuestas», «trastorno por uso de videojuegos», and the names. The fixed sentences under `## Get help` were not touched. The help block that opens h1-m1-l2 stays before `## Your guess`; only its lesson sentence about a partner changed («rastrea dónde estás»).

**"Tracks you / tracking":** one wording throughout the course, «rastrear»: «rastrea dónde estás» (m1-l2 help block), «rastrear dónde está» (m1-l2 line 72; m3-l1 lines 63 twice and 82), «rastrea adónde vas» for "follows where you go" (m3-l1 Get help). This is the wording the finished Spanish of course s1 settled on (s1-m4-l1), and it avoids a circle in sentences that end «es control» or that say the lesson «llama control a…» (with «controlar dónde está» they would call controlling "control"). m4-l2 "checks where you were" is a different idea and takes the checker's «controla dónde has estado».

`node scripts/check.mjs --course h1 --translations`: 0 errors, 0 warnings (all languages; 5 notes on English source cards).

## Applied

- course.yml: no change (pass, none asked).
- h1-m1-l1: «Perder sueño también te afecta a ti.»; Minor «te pide vigilar a nadie».
- h1-m1-l2: help block «rastrea dónde estás»; line 72 «rastrear dónde está»; Minor caption «sin cuidados».
- h1-m1-l3: Minor «que se repita y que te deje peor», «Ponerte una etiqueta a ti».
- h1-m2-l1: «declaraban con más frecuencia», «se predecían mutuamente», «de los medios»; Minor «cierran la reflexión … la mantiene abierta».
- h1-m2-l2: «los estudios sugieren que solo afecta a una pequeña parte».
- h1-m2-l3: no change (pass, none asked).
- h1-m3-l1: «rastrear dónde está» (lines 63 and 82), «llama control a revisar su móvil y a rastrear dónde está», «Que esconder, bloquear y contar señales estén en esta lista es opinión nuestra.», «una persona que apuesta», Get help «rastrea adónde vas»; Minor «servicio de ayuda para el juego de apuestas», «No te corresponde usar ni contar lo que leíste.»; line 71 «sin cuidados», the same English "left without care" as the m1-l2 caption.
- h1-m3-l2: Minor «mándaselo … díselo», «de la que tengas miedo». Also, not named by the checker: «en que la vas a decir» became «en que lo vas a decir», so that every pronoun in step 4 is the neuter one the checker chose (the same mix it named).
- h1-m3-l3: Minor «que necesite un niño».
- h1-m4-l1: dialogue «sepárate de él»; line 49 «separarse de él sería una cuestión de su seguridad»; «quien está descontento con su pareja»; «La mayoría de los cursos … no dieron mejor resultado que el grupo de comparación.»
- h1-m4-l2: Minor «controla dónde has estado».
- h1-m4-l3: Minor figure item «El paseo por el río ocupa tres horas de su semana.», «una suposición sobre la que no le he preguntado», «Solo comparo los números con los míos».

## Not applied, and why

- h1-m1-l3, «Cómo no» → «Claro, cómo no»: offered as an option, not a correction; the table makes the irony clear, so it stays.
- h1-m3-l3, «planes "si…, entonces"» at first use: optional in the ruling; left as is.
- The checker's «controla dónde estás / controlar dónde está» for "tracks": replaced by «rastrea / rastrear» as above (same fix, one wording, matching s1).

## Before publication

- Check the names of the two diagnoses once against WHO's Spanish ICD-11 entries (icd.who.int, Spanish browser, 6C50 «trastorno por juego de apuestas» and 6C51 «trastorno por uso de videojuegos»).
