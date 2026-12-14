# h2: fr fixes after language check, round 1

Applied from `_language-fr-r1.md`, including the rulings on the translator's questions. Kept as ruled: the heading `## Get help` in English (« Trouver de l'aide » in the text), the test for a feeling in h2-m1-l2 (only its wording changed), « je me sentais à l'écart » as the right answer, « Solution toute faite », « horaire », and « chiffres » for the two numbers of the sheet (the checker's "change all or none": none). The link titles to h3 are unchanged, to be aligned when the French h3 exists. No name and no person changed. The fixed sentences under `## Get help`, the opening help block of h2-m1-l1 and the fear lines were not touched.

The doctor rule: the three calques (« … n'a besoin de … d'abord ») were the only ones in the course (h2-m1-l1, h2-m3-l2, h2-m4-l1). Each now uses the checker's wording; the rule itself (« Un coût qui touche le sommeil, le travail, les amitiés ou l'humeur … suffit pour en parler à un médecin ») is unchanged and the same in every lesson, with no condition of frequency or duration. h2-m4-l3 (« vous n'avez pas besoin d'attendre un mois ni un chiffre ») is a different English sentence, not the calque, and was left.

« faire bloquer les achats sur … abonnement » replaces « faire retirer les achats de … abonnement » in both places it occurred (h2-m3-l1, h2-m4-l3).

`node scripts/check.mjs --course h2 --translations`: 0 errors, 0 warnings (1 note, on the English source card `cahill-2010`).

## Applied

- course.yml: h2-m2 challenge « Sur cinq jours, écoutez quelqu'un pendant cinq minutes. »; Minor h2-m4 summary « et un bilan »; Minor « qui vous engage, vous comme l'autre personne » in the description and the h2-m3 summary (goal 5 already read « qui vous engage vous aussi »).
- h2-m1-l1: « Inutile d'attendre qu'une discussion se passe bien. »; Minor « Vous vous tenez dans l'encadrement de la porte et vous dites : », « Lui faire comprendre que c'est un problème. », « la facture fait apparaître les achats de Yara ».
- h2-m1-l2: « Un dîner cette semaine ? Sinon, ce n'est pas grave. » (figure and Elena's line); « triste, inquiet ou inquiète, seul ou seule, en colère »; Minor test wording « Si vous écrivez plutôt « je sens que » ou « j'ai l'impression que », c'est un verdict qui suit. », « « À l'écart » dit ce que vous ressentiez, vous, … », « Je sens que tu tiens plus à ce jeu qu'à moi. », « Ce n'est pas à cause de toi. », and check 2 « un fait que vous connaissez, vous comme l'autre personne » (the checker's line 111).
- h2-m1-l3: Minor « La facture arrivée lundi montre encore ton jeu. »
- h2-m2-l1: Minor « Avec toi, il y a toujours un sous-entendu. »; « Son réseau de formateurs décrit… » (MINT name removed, as in the English).
- h2-m2-l2: Minor « C'est le repas de famille du jour de congé, chez leur mère. », « Une question dont vous espérez déjà la réponse contient un verdict… ».
- h2-m2-l3: summary, goal, `## Try it` and takeaway with « Sur cinq jours, … » in the checker's wording; Minor « Un nombre plus bas ».
- h2-m3-l1: figure note « Elle ne pensait pas ce qu'elle disait. »; check 1 « À partir du mois prochain, je ferai bloquer les achats sur mon abonnement. »; Minor « Évite-t-elle tout silence destiné à punir ? », « le fait d'exiger les mots de passe de l'autre, de l'éloigner de ses amis et de contrôler son argent ».
- h2-m3-l2: « Inutile d'attendre qu'un accord marche. »; « Accrochez le papier là où vous le voyez, vous comme l'autre personne. » (the checker's line 77).
- h2-m3-l3: « Elle ne la rappelle pas quand elle part. »
- h2-m4-l1: « Nous n'avons trouvé aucune étude de ces savoir-faire ___. »; check 3 right answer « Dans cette revue, l'aide adaptée au moment où la personne est prête n'a pas fait mieux, … »; `## Get help` « … pour la personne et pour vous, sans attendre qu'une discussion se passe bien. »; Minor « la revue Cochrane » in check 3's question and explanation (« synthèse » kept for the other reviews).
- h2-m4-l2: Minor « une minuterie visible pour vous deux » (the checker's second option, which does not give the reader the masculine).
- h2-m4-l3: « il a fait bloquer les achats sur son abonnement »; Minor « Sept jours à le faire », « Je prévois une prochaine discussion de dix minutes, avec un arrêt, … ».

## Not applied, and why

- h2-m1-l1, figure label « Efface le jeu » → « Supprime le jeu » (Minor): the label becomes 61 characters, and a figure label allows at most 60 (`figure.schema` error). Kept « Efface le jeu. Voici ton budget. »
- « tous les deux » for two third-person adults (h2-m3-l2 takeaway « les engage tous les deux », « deux adultes qui peuvent tous les deux dire non »; h2-m4-l1 figure « Deux proches, qui ont tous les deux des sentiments ») was not named by the checker and does not address the reader, so it was left.
