# s1: es fixes after language check, round 1

Applied from `_language-es-r1.md`. The single pickup in m3-l1 is now «un momento en que tomas/tomó el móvil» everywhere it stands for one pickup (lines 36, 47, 64, 73, 83, 96, 99); counts keep «las veces que tomas el móvil». «Tu (propia) persona» is gone from the course (m4-l1 line 110, m4-l2 lines 35 and 77: «la persona a la que preguntaste»). «Una amistad» for one person is gone (m2-l2, m3-l2, m4-l1). The fixed sentences under `## Get help` were not touched; the doctor rule is unchanged.

`node scripts/check.mjs --course s1 --translations`: 0 errors, 0 warnings (all languages).

## Applied

- course.yml: no change (pass).
- s1-m1-l1: full stop after «?»» in If that fails; unit, see below.
- s1-m1-l2: «dos horas para el día de ayer»; «Su registro marca, para ayer, 2 horas 5 minutos…»; «la hora que quiere examinar»; «Dani juega una hora a un videojuego…».
- s1-m1-l3: If that fails «abro la vista semanal del informe»; Ajustar «no se fija en lo que necesitas ver»; Minor summary «Te permiten ver con más claridad»; «de pequeño a moderado… ajustaran los resultados por».
- s1-m2-l1: caption «Lo que le hizo parar vino del autobús»; Minor alt «ya empieza el siguiente», «te permite probarlo en tu propio uso», «Elena lee las noticias en una aplicación», full stop after «?»».
- s1-m2-l2: Get help «si gastas en apuestas, en juegos o en compras… un dinero que no te sobra»; Minor «un apoyo insuficiente», «recibir algún día en la clasificación el mismo trato», «a un amigo o a una amiga», full stops after «?»» (lines 12, 22, 71).
- s1-m2-l3: takeaway «si paras en el siguiente final, cuando termina el vídeo que estás viendo»; «mantenga… controlaba»; Minor «de palabra o en papel», «un día con una rutina fija», «Con un temporizador no hace falta contar», «Cerrar a mitad de vídeo».
- s1-m3-l1: every single-pickup line as written (36, 47, 64, 73, 83, 96, 99); Minor «El móvil lo pidió», «es verdad, pero demasiado general».
- s1-m3-l2: «Habla de esa respuesta con alguien», «Sin la aplicación tengo…», «El dibujo que hizo Diego…», «a un amigo o a una amiga»; line 40 see below.
- s1-m3-l3: «limita / limito la espera a una sola señal»; Minor «la abro» / «la dejo» in the check explanation.
- s1-m4-l1: Get help «rastrea dónde estás» (checker's sentence as written); «la persona a la que preguntaste»; Minor «no se sabe cuánto aportó por sí solo contar el progreso», «un amigo o una amiga».
- s1-m4-l2: summary «que una otra forma» and «valor central»; figure note and step 1 «la persona a la que preguntaste»; Minor «El valor central» (line 63), «qué tal le ha ido el día».
- s1-m4-l3: Minor «miro cuál fue la aplicación más usada en el registro de ayer».

## Not applied as written, and why

- s1-m1-l1, figure `unit`: the checker's «comparaciones, de un total de 49» has 32 characters; the format allows 30 (`bars` unit). Written instead: «comparaciones, de 49 en total» (29), same meaning, no longer clipped.
- s1-m3-l2, line 40: the checker's «Para arreglarlo sigue tres pasos» has no subject right after «Lucía defiende la aplicación», so it reads as Lucía's steps; English "His repair has three moves" (Adam's). Written: «Para arreglarlo, él sigue tres pasos, y el primero le lleva dos intentos.»
- Ruling 1, optional «también» in the m2-l3 doctor rule: not applied (optional; the checker accepted «además por este uso»).

## Other changes (errors named)

- s1-m1-l3, line 48: the same calque «una mirada más clara» as the summary ("a clearer look"). Written: «Así que lo que prometen estas cinco noches es ver con más claridad, no una bajada del tiempo con el móvil.»
- s1-m2-l1, figure alt: «ya empieza» took the alt to 201 characters (limit 200, `figure.schema`). «Una línea con cinco momentos» → «Una línea de cinco momentos».
