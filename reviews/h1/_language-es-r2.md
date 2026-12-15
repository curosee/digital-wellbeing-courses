# h1: language check es, round 2

I checked against `_language-es-r1.md` and the editor's record `_translation-es-fixes-r1.md`.
`node scripts/check.mjs --course h1 --translations` gives 0 errors and 0 warnings. The 5 notes are about English source cards.

**Safety.**
- `h1-m1-l2` still opens with `## Get help` before `## Your guess`, and the block is complete. It holds four sentences of what to do now (only «rastrea dónde estás» changed), then the danger sentence, then the row `h` sentence.
- The danger sentence and the row `h` sentence are byte for byte in all 12 lessons. The row `s` sentence is byte for byte in m4-l1, m4-l2 and m4-l3.
- All 16 fear lines are unchanged and still match their English sentences.
- No `es` file holds text of another language, a placeholder, an exclamation mark or a dash used as punctuation.

**Round 1 findings.** Searches of the 12 lessons find none of the old wordings in any place they occurred: «sigue dónde», «seguir dónde», «sigue adónde», «déjalo», «según los estudios», «casi nunca dieron», «pareja descontenta», «por opinión nuestra», «juega con apuestas», «contaban más», «cada uno al otro», «Perder horas de sueño», «revisa dónde», «mándala», «de la que tienes miedo», «El río tiene».
- m4-l1 now reads «Sinceramente, sepárate de él» (line 39) and «separarse de él sería una cuestión de su seguridad» (line 49). The scene and its safety point are clear.
- m2-l2 line 26 reads «los estudios sugieren que solo afecta…». The hedge is back.
- m4-l1 line 30 reads «La mayoría de los cursos … no dieron mejor resultado que el grupo de comparación». It is no stronger than "mostly did no better".

**«Rastrear».** I accept it. «Rastrea dónde estás» and «rastrear dónde está» say "tracks" exactly, in Spain and in Latin America. The word avoids the circle «controlar … es control», and it matches s1-m4-l1. «Rastrea adónde vas» for "follows where you go" is also right. In m1-l2, «vigila en todo momento dónde estás» stays the wording for UN Women's "monitors", which is a different verb in English too. m4-l2 «controla dónde has estado» ("checks where you were") is a separate sentence and is correct.

**The editor's extra changes are correct.**
- «sin cuidados» in m3-l1 line 71 matches the m1-l2 caption for the same English "left without care".
- «en que lo vas a decir» in m3-l2 step 4 makes the pronouns of the step agree («lo … díselo … mándaselo … díselo»).

**Read again beside the English.** Each changed sentence and its neighbours hold in agreement and meaning:
- «la mantiene abierta» refers back to «la reflexión» (m2-l1).
- «llama control a revisar su móvil y a rastrear dónde está» refers back to the person (m3-l1).
- «te pide vigilar a nadie» (m1-l1) and «Ponerte una etiqueta a ti» (m1-l3) read well.

The right answers still match their explanations, with one exception: my own round 1 wording in m4-l3, below.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| h1-m1-l1 | pass | none |
| h1-m1-l2 | pass | none |
| h1-m1-l3 | pass | none |
| h1-m2-l1 | pass | none |
| h1-m2-l2 | pass | none |
| h1-m2-l3 | pass | none |
| h1-m3-l1 | pass | none |
| h1-m3-l2 | pass | none |
| h1-m3-l3 | pass | none |
| h1-m4-l1 | pass | none |
| h1-m4-l2 | pass | none |
| h1-m4-l3 | fail | The right answer of question 5 is circular (my round 1 wording) |

## h1-m4-l3

- (line 131) "- [x] Solo comparo los números con los míos, así que miro lo que me cuesta la preocupación." English: "The numbers are mine to compare, so I look at what the worry costs me." The numbers are already the reader's own, so "I compare the numbers only with mine" says nothing, or seems to compare them with someone else's. This was my suggestion in round 1, and it was wrong. The point of the lesson (line 42) is that today's numbers are compared only with your own first ones. **Write:** - [x] Solo comparo estos números con mis primeros números, así que miro lo que me cuesta la preocupación.

The two optional points that were not applied («Claro, cómo no»; «planes "si…, entonces"») need no change.
