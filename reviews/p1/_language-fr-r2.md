# p1: language check fr, round 2

Checked after the fixes recorded in `reviews/p1/_translation-fr-fixes-r1.md`. I re-read every changed
passage beside the English, starting with the safety sentences and the facts.
`node scripts/check.mjs --course p1 --translations` reports nothing for `fr` (0 errors, 0 warnings).

Every finding of round 1 is resolved, including its minor points, in every place it occurred:

- No « un coût pour » is left. « un coût qui touche le sommeil, la vie à l'école, les amitiés ou
  l'humeur » now appears in all 12 places. It agrees with the words around it everywhere, and it
  keeps "enough" as « suffit ».
- « fils » for feeds now always reads « fils d'actualité ».
- No « jeu passionné » is left, including in the figure.
- No « dire l'accord », « se convient », « Ne terminez pas d'abord », « repas du matin »,
  « médecin-chef » or « dépendant » is left. « accro » is used in both m1-l3 and m4-l3.
- « réelle ou truquée » (m1-l2), « la plupart des soirs » (m2-l2) and « comptent dans ce temps »
  (m2-l1) are in place.

The fixed help sentences are unchanged and still word for word those of `docs/help-wording.md`.
Numbers, footnote marks, links, right answers and option order still match the English.

The editor made two changes of their own. Both are correct and both read well:

- the m1-l1 summary now says « fil d'actualité »;
- the link text in m2-l2 now says « au médecin de Sam ».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| p1-m1-l1 | pass | None |
| p1-m1-l2 | pass | None |
| p1-m1-l3 | pass | None |
| p1-m1-l4 | pass | None |
| p1-m2-l1 | pass | None |
| p1-m2-l2 | pass | Minor: « Sam » three times in two sentences |
| p1-m2-l3 | pass | None |
| p1-m3-l1 | pass | Minor: « moments … un moment » in the goal |
| p1-m3-l2 | pass | None |
| p1-m3-l3 | pass | None |
| p1-m4-l1 | pass | None |
| p1-m4-l2 | pass | None |
| p1-m4-l3 | pass | Minor: « rapport » twice in one sentence |

## p1-m2-l2

- Minor: (line 63) "Elle demande un rendez-vous chez le médecin de Sam, dit à Sam pourquoi, et apporte ses notes." After the new link text, « Sam » now comes three times in a row. **Write:** « Elle demande un rendez-vous chez le médecin de Sam, lui dit pourquoi, et apporte ses notes. »

## p1-m3-l1

- Minor: (line 5) "Nommer trois moments de cette semaine où votre téléphone a interrompu un moment passé avec votre enfant." My round-1 wording repeats « moment ». m4-l3 says « un temps passé » for the same idea. **Write:** « Nommer trois moments de cette semaine où votre téléphone a interrompu un temps passé avec votre enfant. »

## p1-m4-l3

- Minor: (line 112) "Dans un communiqué de presse pour leur rapport de 2024, les Académies nationales des États-Unis ont résumé la conclusion du rapport : …". **Write:** « Dans un communiqué de presse sur leur rapport de 2024, les Académies nationales des États-Unis en ont résumé la conclusion : les preuves ne suffisent pas pour dire que les réseaux sociaux causent des changements dans la santé des adolescents à l'échelle de toute la population. »
