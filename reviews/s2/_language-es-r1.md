# s2: language check es, round 1

`node scripts/check.mjs --course s2 --translations`: no line about `es` (7 errors about `ar` `help.wording`, 7 notes `card.abstract-cited` on the English files).

Checked with a script in all 12 lessons: the danger sentence and the sentence for an adult about themselves are byte-identical to `docs/help-wording.md`, once each, under `## Get help`. Footnote marks are the same, in the same order. Every number, time, count and year in every table, figure, dialogue and question matches the English. Site terms match `messages/es.json`: «Busca ayuda», «Hoja de observación» (Día y hora, Qué pasó, Qué hice o dije, Qué noté), «Mapa de pantallas», «Una semana de marcas», slots «Mañana», «Tarde-noche», «Noche». The people match `translations/es/s1/`: Elena (19, first year, lives with her parents), Lucía (22, studies, shares the flat with Diego), Diego (24), Omar (27), Nora (his mother), Sara (34) and her husband Dani, Leo (31). Marta is «su encargada» in s2-m4-l1 and s2-m4-l2 alike («las dos», «ninguna de las dos»). Each name is used for one person only.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor: «la noche y los mensajes de la noche» in the subtitle |
| s2-m1-l1 | fail | The iPhone menu path says «Ajustes», which Latin American iPhones call «Configuración», and «Resumen programado» could not be verified |
| s2-m1-l2 | fail | «no deberían esperar nada» reads as "should expect nothing" |
| s2-m1-l3 | fail | «los dos eran sobre ese mismo día» points to the exam day, not to "a matter for the day it arrived" |
| s2-m2-l1 | pass | Minor only |
| s2-m2-l2 | fail | "Autoscroll" left in English. YouTube's Spanish help calls it «Desplazamiento automático» |
| s2-m2-l3 | pass | Minor only |
| s2-m3-l1 | fail | «pasas horas sin dormir» adds a duration ("hours") before asking a doctor. «desvelo» means "staying up late" in Mexico |
| s2-m3-l2 | fail | «Si pasas horas sin dormir» before the doctor. «Concentración» is the Spain-only name (Latin America: «Enfoque») |
| s2-m3-l3 | fail | «Pasar horas sin poder dormir» and «Si pasas horas sin dormir» add a duration. The «desvelo» label |
| s2-m4-l1 | pass | None |
| s2-m4-l2 | pass | None |
| s2-m4-l3 | pass | Minor: next-course title to align with s3 es |

## Rulings on the names of settings (maker's Spanish help pages, read 14 December 2026)

- **Android "Silent"**: «Silencio» is verified. support.google.com/android/answer/9079661?hl=es: «Elige Alertas o Silencio». Keep it.
- **Android "Bedtime mode"**: «Modo Descanso» is verified (answer/9069335?hl=es), and so is «Permitir llamadas repetidas». Keep it.
- **YouTube "Autoscroll"**: the Spanish page (answer/6327615?hl=es) calls it «Desplazamiento automático», with the same defaults as the English (off on phones, on for most users over 18 on computers and televisions). Use the Spanish name.
- **iPhone "Focus"**: Apple Spain uses «modo de concentración» / «Concentración». Apple Latin America (support.apple.com/es-la/108781) uses «Enfoque», and calls the Settings app «Configuración». Give both.
- **iPhone "Scheduled Summary"**: not verified. The es-la page only links to «Programa un resumen de notificaciones para una hora específica del día» and does not name the setting. It also has a different feature, «Resumen de notificaciones» (Apple Intelligence), which must not be confused with this one. Describe the setting without claiming its name (below).
- **National Sleep Foundation** kept in English with the gloss «una fundación dedicada al sueño»: acceptable. It is the body's own name, and the gloss says what it is.

## course.yml

- Minor: (subtitle) «…la noche y los mensajes de la noche» repeats «noche». **Write:** «Reglas que eliges tú para los avisos, una aplicación difícil de cerrar, la noche y los mensajes al final del día».

## s2-m1-l1

- (line 43) «En un iPhone, el ajuste se llama Resumen programado, en Ajustes y después Notificaciones.» English: "On an iPhone, the setting is called Scheduled Summary, under Settings, then Notifications." On Latin American iPhones the app is «Configuración» (Apple es-la), so a reader there cannot follow the path. The name «Resumen programado» could not be checked on Apple's Spanish pages, and «Resumen de notificaciones» is another Apple feature. **Write:** «En un iPhone, ve a Ajustes (Configuración en algunos países) y después a Notificaciones: allí hay un ajuste que te entrega un resumen de tus notificaciones a las horas que eliges. Tú eliges las horas y, para cada aplicación, eliges la entrega inmediata o el resumen.[^apple-2026-scheduled-summary-help]»
- Minor: (line 38) «Llamamos tanda a cada entrega.» In Argentina «tanda» is first of all an advertising break. The definition at first use carries it, and the word is used the same way in every lesson, plan line and question, so it may stay.

## s2-m1-l2

- (line 53) «Algunas personas no deberían esperar nada: una madre o un padre enfermo, …» English: "Some people should not wait at all: …". «no esperar nada» reads first as "expect nothing", which weakens a safety sentence. **Write:** «Algunas personas no deberían tener que esperar nunca: una madre o un padre enfermo, el colegio de un hijo, un amigo o una amiga que pasa una semana difícil.»

## s2-m1-l3

- (line 40) «En siete días, dos mensajes no podían esperar, y los dos eran sobre ese mismo día.» English: "…and both were about the same day." After «la noche antes de un examen», «ese mismo día» points to the exam day. The English means that each message concerned the day it was sent, and the right answer of question 1 (a call for same-day matters) rests on that. **Write:** «En siete días, dos mensajes no podían esperar, y los dos trataban de algo del mismo día en que llegaron.»
- (line 75) «Los dos eran sobre ese mismo día.» Same problem. **Write:** «Los dos trataban de algo del mismo día en que llegaron.»

## s2-m2-l1

- Minor: (line 60) «No recomendamos ninguna aplicación de pausa» English: "We name no pause app". **Write:** «No nombramos ninguna aplicación de pausa, y puede que no quieras una.»

## s2-m2-l2

- (line 43) «…describe uno, que allí se llama Autoscroll: …» This is stray English, and it is not the name a Spanish phone shows. YouTube's Spanish help page calls the setting «Desplazamiento automático». **Write:** «Una página de ayuda que leímos describe uno, que allí se llama Desplazamiento automático: cuando está activado, el siguiente vídeo corto empieza solo.»
- Minor: (line 72) «déjalo fuera del alcance de tu asiento». **Write:** «déjalo donde no llegues desde tu asiento».
- Minor: (line 88) "the remote control" became «el botón de parar», and «la mano en el botón» in the explanation. Acceptable, because «mando»/«control remoto» differ by country.

## s2-m2-l3

- Minor: (line 111) «espera menos tiempo en esa aplicación» can read as "wait less time". **Write:** «cuenta con menos tiempo en esa aplicación y con ninguna promesa para tu ánimo».
- Minor: (line 69) «El siguiente módulo mira la noche.» **Write:** «El siguiente módulo trata de la noche.»

## s2-m3-l1

- (line 113) «…o pasas horas sin dormir por la preocupación, tu sueño se resiente, y eso basta…» English: "or you lie awake with worry". «horas» adds a duration before asking a doctor, which `help-wording.md` forbids. **Write:** «Si tu sueño te deja con cansancio durante el día, o la preocupación no te deja dormir, tu sueño se resiente, y eso basta para hablar con un médico.»
- (line 105) «Pasar horas sin poder dormir significa que tu sueño se resiente…» English: "Lying awake is a cost to your sleep". This adds the same duration. **Write:** «Quedarte en la cama sin poder dormir ya significa que tu sueño se resiente, y la sección de abajo dice qué hacer.»
- (line 74, line 100) «primero el desvelo». English: "awake first". In Mexico and Central America «desvelarse» is "to stay up late", often on a screen, which is the other story ("phone first"). **Write:** «primero el móvil», «primero sin dormir», las dos o ninguna. In question 3: «¿Cuál de estas noches marcarías como «primero sin dormir»?»
- (line 71) «Si lo hiciste, ¿ya te habías desvelado antes?» Same word. **Write:** «Si lo hiciste, ¿te habías despertado ya antes?»
- Minor: (line 30) «una nota de una universidad que cita a uno de sus primeros autores»: «sus» can be the university's. **Write:** «una nota de una universidad que cita a uno de los primeros autores del documento».
- Minor: (lines 41, 49, 105, 113) «el mal sueño» can read as "the bad dream", above all as the column title «Primero el mal sueño». **Write:** title «Primero se duerme mal», and «Dormir mal tiene muchas causas…».

## s2-m3-l2

- (line 112) «Si pasas horas sin dormir, o tu sueño te deja con cansancio durante el día, habla con un médico.» English: "If you lie awake…". This adds a duration. **Write:** «Si te quedas en la cama sin poder dormir, o tu sueño te deja con cansancio durante el día, habla con un médico.»
- (line 34) «La guía del iPhone nombra el modo Concentración…» «Concentración» is Apple's name in Spain only. Apple Latin America says «Enfoque». **Write:** «La guía del iPhone nombra el modo de concentración (Concentración en España, Enfoque en otros países), que retiene las notificaciones, pero no dice quién pasa.»
- Minor: (line 32) «Para tocar el móvil tendrías que levantarte.» This reads as a description, while the English is a requirement. **Write:** «Elige un sitio en el que tengas que levantarte para tocar el móvil.»
- Minor: (line 5) «una llamada urgente entra». **Write:** «una llamada urgente suena», as in the rest of the course.

## s2-m3-l3

- (line 107) «Si pasas horas sin dormir, o tu sueño te deja con cansancio durante el día, habla con un médico, y no esperes a la octava mañana.» This adds a duration. **Write:** «Si te quedas en la cama sin poder dormir, o tu sueño te deja con cansancio durante el día, habla con un médico, y no esperes a la octava mañana.»
- (line 99) «Esas noches ya te habías desvelado antes de ir a buscar el móvil. … Pasar horas sin poder dormir significa que tu sueño se resiente…» This has both problems. **Write:** «Esas noches ya te habías despertado antes de ir a buscar el móvil. Un lugar para el móvil no trata eso. Quedarte en la cama sin poder dormir ya significa que tu sueño se resiente, y no tienes que terminar una prueba antes de consultar.»
- (line 94) «Al lado de la mayoría de tus ● escribiste «desvelo».» **Write:** «Al lado de la mayoría de tus ● escribiste «sin dormir».»

## s2-m4-l1

No problem found. The dialogue (10 lines), the scale, Eurofound (2021, six countries) and the «no» rule all match the English.

## s2-m4-l2

No problem found.

## s2-m4-l3

- Minor: (line 70) «[Mantén tus cambios en marcha]» `translations/es/s3/` does not exist yet. Align this title with the Spanish s3 `course.yml` when it is written.
