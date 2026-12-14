# h3: language check es, round 2

Checked against `reviews/h3/_language-es-r1.md` and the editor's record
`reviews/h3/_translation-es-fixes-r1.md`, each changed passage read in its lesson beside the English.

`node scripts/check.mjs --course h3 --translations`: no line about `es`.

Safety, checked again with a tool: the danger sentence and row `h` once in each of the 12 lessons,
row `s` once in `h3-m1-l3`, the parent sentence and the row for a child who is not the reader's own
once each in `h3-m3-l2`, all byte for byte as `docs/help-wording.md`. No digit under `## Get help`
outside link paths. The opening help block of `h3-m3-l1` is in place and complete (four sentences,
then the fixed ones). The five steps keep one wording and one order in the figure, alt, caption,
NIMH list and plan line. The five forms of the fear line are unchanged and each matches its English.

Every finding of round 1 is resolved wherever it occurred: «poner a prueba» for the three "test"
(«probar» stays only for "try" in `h3-m1-l3`); «reparación» for every repair (m2-l2, m3-l2, m4-l1,
where the right answer «¿Qué reparación está completa?» still follows from the lesson); «este
itinerario» (m1-l1, m1-l3); «una puerta que la persona rechaza»; «mientras haces con la persona
algo corriente»; «antes de denunciar nada»; «Deja la rutina enseguida…» in both places in m2-l3;
«hace que tenga miedo de su padre»; and the Minor points («en promedio», «orientadores», «un
profesional de orientación», «sobre el pacto», «Dije la frase y paré» in both tables and the quiz,
«Se rio», «en menor medida», the 0 to 10 line in m1-l1 and m4-l3). The imperative «detente» in
m4-l1 (lines 74, 88) reads well and keeps the instruction.

The editor's departure, `h3-m3-l1` line 82: «Espera a que una línea de ayuda o un médico te haya
ayudado a hacer un plan para tu seguridad, y solo entonces ponlo.» English: "Wait to set it until a
helpline or a doctor has helped you make a plan for your safety." It is an instruction, complete,
with "or a doctor", and the plan comes before the limit. Accepted.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| h3-m1-l1 | pass | None |
| h3-m1-l2 | pass | None |
| h3-m1-l3 | pass | None |
| h3-m2-l1 | pass | None |
| h3-m2-l2 | pass | None |
| h3-m2-l3 | pass | None |
| h3-m3-l1 | pass | None |
| h3-m3-l2 | fail | «el otro padre o la otra madre del niño» (my round-1 wording) reads as a second father or mother |
| h3-m3-l3 | pass | None |
| h3-m4-l1 | pass | None |
| h3-m4-l2 | pass | None |
| h3-m4-l3 | pass | None |

## h3-m3-l2

- (line 72) «…un abuelo o una abuela, un hermano o una hermana, el otro padre o la otra madre del
  niño.» English: "…a grandparent, a sibling, the other parent." This was my suggestion in round 1,
  and read in place it is wrong: «el otro padre» says "another father". **Write:** «Elige a otra
  persona adulta que oiga las mismas preguntas: un abuelo o una abuela, un hermano o una hermana,
  la madre o el padre del niño, si no eres tú.»
