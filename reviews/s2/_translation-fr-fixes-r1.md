# s2: fr fixes after language check r1

The corrections come from `reviews/s2/_language-fr-r1.md`. Every **Write:** uses the checker's wording. Only `translations/fr/s2/lessons/` changed. `course.yml` is unchanged.

## Applied

- s2-m1-l1: « la distribution immédiate ou le résumé » (Apple's label; this was the only place with « envoi immédiat »). « Nous choisirions quand même cette façon plutôt que le silence. Attendez-vous à un peu d'inquiétude les premiers jours. » Figure label: « pour demander quelle salle ».
- s2-m1-l2: « un ou une partenaire qui exige une réponse immédiate à chaque message ».
- s2-m1-l3: « Le chiffre d'une seule journée bouge avec une mauvaise nuit ou une échéance. »
- s2-m2-l1: « Trois dépassements en une semaine, avec votre réponse prête, veulent dire que ce cran ne tient pas… ». « …ait moins d'effet ».
- s2-m2-l2: « que cette page appelle « Défilement automatique » : quand il est activé… ».
- s2-m2-l3: Takeaway « …sans promesse pour votre humeur… ». Guess « …et peut-être à un ressenti inchangé. » « davantage le sentiment de garder le contrôle, et moins de stress ». « par l'intermédiaire d'une université des Pays-Bas ».
- s2-m3-l1: « les nuits précédant un jour de travail ». This was the only place where the English says "work nights". Check option: « puisque les experts ne se sont accordés sur aucun effet nuisible ». « l'un des premiers auteurs de l'article ». The same change was also made to the second « L'un de ses premiers auteurs dit » in the same paragraph, which had the same unclear « ses ».
- s2-m3-l2: Minor (optional) applied: « nomme les modes de concentration (Concentration, dans Réglages), qui retiennent les notifications… ». « mode Coucher » and « laissez passer les appels répétés » are unchanged.
- s2-m3-l3: « Une seule fois en trois nuits ne fait pas une habitude. » « S'il n'y en a aucun ou un seul, ne changez rien. » « vous avez écrit « éveil » » (this echoes « éveil d'abord » in s2-m3-l1).
- s2-m4-l1: « le fait qu'on attende des salariés qu'ils restent joignables était associé, de façon constante, à un moins bon bien-être ». This agrees with source card `geldof-2026`: workplace expectations that staff be available, consistently associated.
- s2-m4-l2: « tout a pu attendre, et personne n'a appelé ». « ce que l'on attend des salariés au travail ».
- s2-m4-l3: « …moins souvent, mais ce résultat est fragile. » This was changed in both places (lines 18 and 34).

## Not applied

- course.yml: the Minor point about « heure limite » has no **Write:**, and the checker accepts the current wording.
- s2-m4-l3 line 70: the title « Faire durer vos changements » stays until the French s3 exists. The checker set the same condition.

These are unchanged, as the checker ruled: Maya and Sam keep `tu`. Sam stays « sa responsable ». « National Sleep Foundation » keeps its gloss. No name or person was changed. The `## Get help` sentences were not touched.

## Check

`node scripts/check.mjs --course s2 --translations`: no line for `fr`. The 11 errors are in `translations/ar/s2/` (help wording) and belong to another translator.
