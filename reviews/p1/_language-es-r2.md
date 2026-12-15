# p1: language check es, round 2

Checked against `_language-es-r1.md` and the editor's record `_translation-es-fixes-r1.md`.
`node scripts/check.mjs --course p1 --translations`: 0 errors, 0 warnings for `es`.

Every round 1 finding is resolved in every place it occurred. Searches of the 13 lessons and
`course.yml` find no «precio», «celular», «cada otra», «la sentada» used alone, «tus ojos»,
«esperes a cambiar», «termines primero», «nombraste» or «pases del». «Sentada» remains only in the
idiom «en una sola sentada» (m2-l3 goal, `course.yml`). The doctor rule reads the same in all eight
places: «Si el sueño, los estudios, las amistades o el ánimo de tu hijo (adolescente) se resienten,
eso basta para consultar a su médico».

**Safety sentences.**
- p1-m3-l1 line 56: «…consulta pronto a su médico, sin esperar a haber cambiado tu uso del móvil.» It now says "go to the doctor, do not wait for the phone change", as the English does, and matches Get help (line 113).
- p1-m4-l1 line 121: «…consulta pronto a su médico, sin esperar a haber cambiado lo de la televisión.» Resolved in the same way.
- m1-l4 line 106 and m4-l2 line 121 now read «No esperes a terminar…», with the rule and «Con una sola cosa basta».
- m3-l3 line 32 reads «No dejes nunca a un niño pequeño en el agua por una llamada.» This is as strong as the English.

**Read again beside the English.** I read every changed sentence and its neighbours again. Agreement, reference and meaning hold, and the right answers still match their explanations. The editor's own changes are correct:
- m2-l2 line 63: «le explica a su hijo por qué». This keeps "tells Sam why".
- m3-l2: «el final que dijiste» is now used throughout.
- m1-l3 line 46: the 40-character label «Suele costarle parar, nada se resiente». It keeps "often", and its place before «Algo se resiente», together with the alt text («pero nada se resiente todavía»), still carries "yet".

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| p1-m1-l1 | pass | none |
| p1-m1-l2 | pass | none |
| p1-m1-l3 | pass | Minor only |
| p1-m1-l4 | pass | none |
| p1-m2-l1 | pass | Minor only |
| p1-m2-l2 | pass | none |
| p1-m2-l3 | pass | none |
| p1-m3-l1 | pass | none |
| p1-m3-l2 | pass | none |
| p1-m3-l3 | pass | none |
| p1-m4-l1 | pass | none |
| p1-m4-l2 | pass | none |
| p1-m4-l3 | pass | none |

## p1-m1-l3

Minor:
- (line 77) «subraya todo lo que afecte al sueño, el colegio, las amistades o el ánimo». The preposition is dropped after the first item, which reads unevenly. **Write:** 4. En «qué se resiente», subraya todo lo que afecte al sueño, al colegio, a las amistades o al ánimo.

## p1-m2-l1

Minor:
- (line 90) In question 3, only the right answer is a clause («Que una sola cosa se resienta: …»). The other two options are noun phrases, so the shape gives the answer away a little. **Write:** - [x] Una sola cosa que se resienta: el sueño, los estudios, las amistades o el ánimo.
