# h2: language check fr, round 2

I checked every finding of round 1 against `translations/fr/h2/` after the fixes recorded in
`_translation-fr-fixes-r1.md`, in every place it occurred, then read each changed sentence in its
lesson beside the English.

`node scripts/check.mjs --course h2 --translations`: nothing about `fr` (0 errors; the one note is
about the English card `cahill-2010`).

Safety, checked with a tool after the fixes:

- All 13 `source_hash` values match the English files. No lesson changed its number of lines.
- The danger sentence and row `h` are byte for byte in all 12 lessons; row `s` in `h2-m2-l1` and
  `h2-m4-l3` only, as in the English. `## Get help` stands first in `h2-m1-l1` and after
  `## Takeaway` elsewhere.
- The opening block of `h2-m1-l1` is unchanged and complete: no talk when afraid, the signs of
  control, help for oneself today, "not your fault", then « Si vous le pouvez, appelez depuis un
  endroit où cette personne ne peut pas vous entendre, mais en cas de danger immédiat, appelez
  tout de suite. », then the fixed sentences and « Demandez-lui directement ce qu'elle veut
  dire. »
- The direct question stays direct in all five lessons where the English asks it (`h2-m1-l1`,
  `h2-m1-l2`, `h2-m2-l1`, `h2-m2-l2`, `h2-m4-l2`).
- The fear line is the same words everywhere (« Si vous avez peur de la façon dont cette
  personne réagira », « … de cette personne », « toute personne dont vous avez peur »).
- The doctor rule reads « Un coût qui touche … suffit pour en parler à un médecin » in every
  lesson, with no condition of frequency or duration. The three calques are gone: « Inutile
  d'attendre qu'une discussion se passe bien. » (`h2-m1-l1`), « Inutile d'attendre qu'un accord
  marche. » (`h2-m3-l2`), « … sans attendre qu'une discussion se passe bien. » (`h2-m4-l1`).

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| h2-m1-l1 | pass | |
| h2-m1-l2 | pass | |
| h2-m1-l3 | pass | |
| h2-m2-l1 | pass | |
| h2-m2-l2 | pass | |
| h2-m2-l3 | pass | |
| h2-m3-l1 | pass | |
| h2-m3-l2 | pass | |
| h2-m3-l3 | pass | |
| h2-m4-l1 | pass | |
| h2-m4-l2 | pass | |
| h2-m4-l3 | pass | |

## Round 1 findings, place by place

- course.yml: h2-m2 challenge « Sur cinq jours, écoutez quelqu'un… »; « un bilan »; « qui vous
  engage, vous comme l'autre personne » in the description and the h2-m3 summary. Resolved.
- h2-m1-l1: the calque, the doorway, « Lui faire comprendre », « fait apparaître ». Resolved.
  « Efface le jeu » stays because « Supprime » would take the figure label over 60 characters:
  accepted. « Effacer » an app is understood everywhere, and the label is faithful.
- h2-m1-l2: « Sinon, ce n'est pas grave. » in both places (figure, line 52; Elena, line 61). The
  feeling words now give both forms. The test now reads « Si vous écrivez plutôt « je sens que »
  ou « j'ai l'impression que », c'est un verdict qui suit. », and it still sorts every example and
  every check question, including the new guess option « Je sens que tu tiens plus à ce jeu qu'à
  moi. » and the explanation of the guess (« commence par « Je sens » »). Check 1 and its
  explanation agree. Resolved.
- h2-m1-l3: « montre encore ton jeu ». Resolved.
- h2-m2-l1: « Avec toi, il y a toujours un sous-entendu. »; the MINT name is gone. Resolved.
- h2-m2-l2: « jour de congé »; « Une question dont vous espérez déjà la réponse ». Resolved.
- h2-m2-l3: « Sur cinq jours » in the summary, the goal, the exercise and the takeaway; « Un
  nombre plus bas ». Resolved.
- h2-m3-l1: « Elle ne pensait pas ce qu'elle disait. »; « je ferai bloquer les achats sur mon
  abonnement », which agrees with its explanation (« Les opérateurs ne permettent pas tous la
  même chose : il demande donc au sien. »); « Évite-t-elle tout silence destiné à punir ? »; the
  UN Women sentence without the gender switch. Resolved.
- h2-m3-l2: the calque; « vous comme l'autre personne ». Resolved.
- h2-m3-l3: « Elle ne la rappelle pas quand elle part. » Resolved.
- h2-m4-l1: the exercise sentence; « Dans cette revue, l'aide adaptée au moment où la personne
  est prête n'a pas fait mieux… »; « la revue Cochrane » in the question, the answer's context and
  the explanation, « synthèse » for the other reviews; the calque in `## Get help`. Resolved.
- h2-m4-l2: « une minuterie visible pour vous deux ». Resolved.
- h2-m4-l3: « il a fait bloquer les achats sur son abonnement », the same wording as `h2-m3-l1`;
  « Sept jours à le faire »; « une prochaine discussion de dix minutes, avec un arrêt ». Resolved.

No correction broke agreement or meaning around it. The links to h3 are unchanged, still to be
aligned when the French h3 exists (`h2-m3-l1`, `h2-m3-l3` to `h3-m3-l1`; `h2-m4-l2` to
`h3-m4-l1`; `h2-m4-l3` to the course page).
