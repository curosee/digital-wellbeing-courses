# s1: language check es, round 2

I checked this round against `_language-es-r1.md` and the editor's record `_translation-es-fixes-r1.md`.
`node scripts/check.mjs --course s1 --translations`: no line about `es` (0 errors, 0 warnings).

**Fixed sentences.** All 12 lessons still hold the `es` danger sentence and the row `s` sentence
byte for byte (`grep -F`: one of each per file). The doctor rule is unchanged: it is present in
every lesson, and m2-l2 has it twice, as in round 1.

**Names.** No English cast name is left in any `es` file (no Maya, Adam or Lina). The counts per
file still match the English one for one: Lucía 38, Diego 39, Elena 7, and Sara, Dani and Omar
kept. «Adam» appears only in the editor's record, where it names the English line. No
contamination: no Arabic or Persian letters, no zero-width marks, no placeholders.

**Round 1 findings, every place.**
- m2-l3 takeaway (line 102) now reads «si paras en el siguiente final, cuando termina el vídeo que estás viendo». This matches mark S and question 3.
- A single pickup is now «un momento en que…» in all seven places of m3-l1 (36, 47, 64, 73, 83, 96, 99). Agreement holds: «Un momento… dibujado», «Dejar pasar este momento… otro». Counts keep «las veces que…».
- m4-l1 line 123 now reads «rastrea dónde estás».
- «La persona a la que preguntaste» is now in m4-l1 line 110 and m4-l2 lines 35 and 77. «Tu (propia) persona» is gone from the course.
- No «una amistad», «semana pasada», «vídeo siguiente», «deja la espera», «mira lo que no es», «valor del medio» or «que une» is left anywhere.

**The editor's own wording is correct.** «comparaciones, de 49 en total» (m1-l1 line 38) is clear and fits the limit. «Para arreglarlo, él sigue tres pasos» (m3-l2 line 40) rightly makes the steps Diego's, not Lucía's. «Así que lo que prometen estas cinco noches es ver con más claridad, no una bajada del tiempo con el móvil» (m1-l3 line 48) keeps "and no fall in phone time". «Una línea de cinco momentos» (m2-l1 alt) is natural.

I read every changed sentence again beside the English, together with the sentences around it. Meaning, agreement and the right answers hold. One problem remains, missed in round 1. It is the same «una vez que» misreading that round 1 fixed in m3-l1, here in a safety sentence.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| s1-m1-l1 | pass | none |
| s1-m1-l2 | pass | none |
| s1-m1-l3 | pass | none |
| s1-m2-l1 | pass | none |
| s1-m2-l2 | pass | none |
| s1-m2-l3 | pass | none |
| s1-m3-l1 | pass | none |
| s1-m3-l2 | pass | none |
| s1-m3-l3 | pass | none |
| s1-m4-l1 | pass | none |
| s1-m4-l2 | fail | Safety: «comprueba una vez que una llamada… te llega» can read as "check, once a call reaches you" |
| s1-m4-l3 | pass | none |

## s1-m4-l2

- (line 75) "Deja el sonido activado, y comprueba una vez que una llamada de esa persona te llega ahí, por la vía que de verdad usa." English: "Leave the sound on, and test once that a call from that person reaches you there, by the route they really use." «Una vez que» is also the conjunction "once…". Read that way, the sentence loses the instruction to test that urgent calls get through. **Write:** Deja el sonido activado, y haz una prueba: comprueba que una llamada de esa persona te llega ahí, por la vía que de verdad usa.
