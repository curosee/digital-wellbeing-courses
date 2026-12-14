# s2: language check es, round 2

The edits were read against `_language-es-r1.md` and `_translation-es-fixes-r1.md`. Each changed lesson was then read again as new, beside the English.

`node scripts/check.mjs --course s2 --translations`: 0 errors, 0 warnings, 7 notes (`card.abstract-cited`, English files). No line about `es`.

Script, all 12 lessons: the danger sentence and the sentence for an adult about themselves are byte-identical to `docs/help-wording.md`, once each, under `## Get help`. The footnote marks are unchanged and in the English order.

**Round 1 findings, every place:**
- No «horas sin», «desvel-», «esperar nada», «Autoscroll», «Resumen programado» or «el mal sueño» is left in the course.
- **Doctor rule.** In s2-m3-l1, s2-m3-l2 and s2-m3-l3 the rule now has no duration and no frequency: «o la preocupación no te deja dormir», and «Si te quedas en la cama sin poder dormir, o tu sueño te deja con cansancio durante el día, habla con un médico».
- **"Awake".** Every place the English has "awake" in the sleep lessons is now in Spanish:
  - s2-m3-l1: the figure item, plan line 3 («¿te habías despertado ya antes?»), the story label «primero sin dormir», check 3 with its explanation, and Get help.
  - s2-m3-l2: Get help.
  - s2-m3-l3: the reader's note «sin dormir» in check 3 with its explanation, and Get help.
- **Right answers.** Each right answer still follows. In s2-m3-l1, «primero sin dormir» fits «Te despertaste a las tres, estuviste un rato sin poder dormir…». In s2-m3-l3, «sin dormir» fits «ya te habías despertado antes de ir a buscar el móvil».
- **"Same day".** In s2-m1-l3 the phrase is fixed in the lesson, in check 1 and in line 54 («cualquier cosa que sea para el mismo día»). Check 1 and its explanation still agree.
- **Settings.**
  - Settings app: «Ajustes (Configuración en algunos países)».
  - Focus: «Concentración en España, Enfoque en otros países».
  - YouTube: «Desplazamiento automático».
  - The iPhone summary setting is described, not named.
  - «Silencio» and «Modo Descanso» are kept.
- **Safety.**
  - Testing before the first night is still an instruction: «Haz las dos pruebas antes de la primera noche… el móvil tiene que sonar».
  - Being on call or a carer keeps the phone loud.
  - «no deberían tener que esperar nunca» is fixed in s2-m1-l2.
- **Unrequested changes.** «los problemas de sueño» (s2-m3-l2) and «sin ninguna promesa» (s2-m2-l3) are both correct.
- **Not applied, and correctly so.** The next-course title in s2-m4-l3 waits for the Spanish s3.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| s2-m1-l1 | pass | None |
| s2-m1-l2 | pass | None |
| s2-m1-l3 | pass | None |
| s2-m2-l1 | pass | None |
| s2-m2-l2 | pass | None |
| s2-m2-l3 | pass | Minor: «Cuenta… cuenta con» in the takeaway |
| s2-m3-l1 | pass | None |
| s2-m3-l2 | pass | Minor: «Elige el lugar. Elige un sitio…» |
| s2-m3-l3 | pass | None |
| s2-m4-l1 | pass | None |
| s2-m4-l2 | pass | None |
| s2-m4-l3 | pass | None (next-course title waits for s3 es) |

## s2-m2-l3

- Minor: (line 111) «Cuenta durante siete días los minutos…, cuenta con menos tiempo en esa aplicación…» The same verb is used twice with two meanings ("count", then "expect"). **Write:** «Anota durante siete días los minutos de una aplicación frente a tu «antes», cuenta con menos tiempo en esa aplicación, sin ninguna promesa para tu ánimo, y después decide: mantener, ajustar o dejar.»

## s2-m3-l2

- Minor: (line 32) «**Elige el lugar.** Elige un sitio en el que tengas que levantarte para tocar el móvil.» The heading's verb is repeated at once. **Write:** «**Elige el lugar.** Tiene que ser un sitio desde el que debas levantarte para tocar el móvil.»
- Minor: (line 5) «…comprobar que la alarma suena y que una llamada urgente suena.» **Write:** «…comprobar que suenan la alarma y una llamada urgente.»
