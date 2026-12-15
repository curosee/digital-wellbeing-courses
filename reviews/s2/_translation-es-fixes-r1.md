# s2: es fixes after language check, round 1

Applied from `_language-es-r1.md`, safety sentences first. Kept as ruled: the names and people (Elena, Lucía, Diego, Omar, Nora, Sara and Dani, Leo, Marta «su encargada»), «tanda», the sheet and slot terms, «Silencio», «Modo Descanso», the National Sleep Foundation with its gloss. The fixed sentences under `## Get help` were not touched.

`node scripts/check.mjs --course s2 --translations`: 0 errors, 0 warnings (7 notes `card.abstract-cited` on the English files).

## Safety: the doctor rule without a duration, and "awake" without «desvelo»

The rule about lying awake now carries no length or frequency: «Si te quedas en la cama sin poder dormir, o tu sueño te deja con cansancio durante el día, habla con un médico» (s2-m3-l2, s2-m3-l3), «o la preocupación no te deja dormir» (s2-m3-l1), and «Quedarte en la cama sin poder dormir ya significa que tu sueño se resiente» (explanations in s2-m3-l1 and s2-m3-l3). "Awake" in bed is «primero sin dormir» (story label, try it, check 3 in s2-m3-l1) and «sin dormir» (the reader's note in s2-m3-l3); "were you already awake" is «¿te habías despertado ya antes?», "you were awake" «te habías despertado». No «horas sin dormir» and no «desvel-» is left in the course.

## Applied, by lesson

- course.yml: subtitle «…la noche y los mensajes al final del día».
- s2-m1-l1: iPhone path «ve a Ajustes (Configuración en algunos países) y después a Notificaciones: allí hay un ajuste que te entrega un resumen de tus notificaciones a las horas que eliges», no name claimed for the setting. «tanda» kept (Minor allows it).
- s2-m1-l2: «Algunas personas no deberían tener que esperar nunca».
- s2-m1-l3: «los dos trataban de algo del mismo día en que llegaron» (lesson and check 1). Same ambiguity, same fix, in line 54: «que llame por cualquier cosa que sea para el mismo día» ("anything for the same day").
- s2-m2-l1: «No nombramos ninguna aplicación de pausa».
- s2-m2-l2: «Desplazamiento automático» for Autoscroll; «déjalo donde no llegues desde tu asiento». «el botón de parar» kept (Minor allows it).
- s2-m2-l3: «El siguiente módulo trata de la noche»; takeaway «cuenta con menos tiempo en esa aplicación, sin ninguna promesa para tu ánimo» (the checker's «y con ninguna promesa» is ungrammatical without a negation; «sin» keeps its meaning).
- s2-m3-l1: safety (above); «uno de los primeros autores del documento»; «el mal sueño» removed: figure title «Primero se duerme mal», alt «primero se duerme mal», explanation «dormir mal vino antes que el móvil», Get help «Dormir mal tiene muchas causas».
- s2-m3-l2: safety (above); Focus first named as «el modo de concentración (Concentración en España, Enfoque en otros países)»; step 1 «Elige un sitio en el que tengas que levantarte para tocar el móvil»; goal «una llamada urgente suena». Same «el mal sueño» reading in Get help: «no trata los problemas de sueño».
- s2-m3-l3: safety (above).
- s2-m4-l1, s2-m4-l2: no change.

## Not applied

- s2-m4-l3 Minor (next-course title «Mantén tus cambios en marcha» to align with s3 es): `translations/es/s3/` does not exist yet, so there is nothing to align with. Align when s3 es is written.
