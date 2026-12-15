# t1: language check es, round 2

Line numbers are those of `translations/es/t1/lessons/<id>.md`. This round checks the edits recorded in `_translation-es-fixes-r1.md`.

`node scripts/check.mjs --course t1 --translations`: 0 errors, 0 warnings. The 5 notes are about English source cards, and none is about `es`.

**Safety.**
- The fixed sentences match `docs/help-wording.md` byte for byte, checked with a tool, and stand in the same lessons as in the English:
  - the danger sentence and the teacher's sentence about a pupil in all 15 lessons;
  - the sentence for an adult about another adult in `t1-m2-l1`;
  - the adult's own sentence in `t1-m4-l2`, `t1-m4-l3` and `t1-m4-l4`.
- In `t1-m4-l1`, `## Get help` is still first and complete.
- The three sentences on a sexual image of a pupil (`t1-m1-l3` line 109, `t1-m3-l1` line 108, `t1-m4-l1` line 68) carry every verb of the English and add nothing.

**Round 1 findings.** Every finding of round 1 is resolved in every place it occurred:
- no «Qué cosa», «trimestre», «curso pasado», «obligado cumplimiento», «ir a por», «coordinadora», «investigador» or «de [el» remains;
- the closing question and its short forms are the same in all 9 places;
- the pupil uses «usted» through the `t1-m4-l1` scene.

**Edits I did not ask for.** Both are correct:
- `t1-m2-l4` line 84, «repitiendo después la semana»;
- `t1-m3-l4` line 37, «clara e iba en serio».

**Not applied.** Leaving out the optional «educativo» in `t1-m4-l1` is fine.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| t1-m1-l1 | pass | |
| t1-m1-l2 | pass | |
| t1-m1-l3 | pass | |
| t1-m2-l1 | pass | |
| t1-m2-l2 | pass | |
| t1-m2-l3 | pass | |
| t1-m2-l4 | pass | |
| t1-m3-l1 | pass | |
| t1-m3-l2 | fail | The new «Quien la había escrito» has no clear antecedent, and «Sé sincera» gives the pupil a gender |
| t1-m3-l3 | pass | |
| t1-m3-l4 | pass | |
| t1-m4-l1 | pass | |
| t1-m4-l2 | pass | |
| t1-m4-l3 | pass | |
| t1-m4-l4 | pass | |

## t1-m3-l2
- (line 22) «Hace unos meses empezó una conversación así con «Usaste IA. Admítelo». Quien la había escrito lo negó…». English: "Last term he opened a talk like this with 'You used AI. Admit it.' The pupil denied it". After the round 1 edit, the nearest feminine noun before «la» is «conversación», so the sentence reads as "whoever had written the conversation". **Write:** «Hace unos meses, ante una redacción así, empezó la conversación con «Usaste IA. Admítelo». Quien la había escrito lo negó, y a la mañana siguiente le esperaba el correo de una madre o un padre.»
- (line 94) «Sé sincera conmigo. ¿Usaste un asistente de IA para esto?». English: "Be honest with me. Did you use a chatbot for this?" The English gives this pupil no gender, and the explanation in line 98 says «el alumno». I missed this in round 1. **Write:** «Dime la verdad. ¿Usaste un asistente de IA para esto?»
