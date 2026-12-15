# p2: fr fixes after language check, round 1

Applied from `_language-fr-r1.md`, including the three rulings. Safety first: « une autre personne qui s'y trouve » in both places where the English "another person there" occurs (m1-l2, m1-l3), with the same words. The recurring calques were searched in the whole course, not only the lines listed: no « qui y vit », « sont de nous », « à nous », « allait avec », « version manuscrite », « point du jour », « chances 1,79 », « s'est perdue » or « ton/mon amie » is left. « Arrêter » is now the word in every list of the three choices; « abandonner » stays only in the m3-l3 quiz distractor (ruling 3) and in m4-l3's « peut être abandonnée », where no list is near. The fixed sentences under `## Get help`, the doctor rule and every name and person are unchanged. Only `translations/fr/p2/` was touched.

`node scripts/check.mjs --course p2 --translations`: no line about `fr` (0 errors, 0 warnings for fr; 13 notes on English source cards; 2 errors in `fa` files, not mine).

## Applied

- course.yml: goal and m4 challenge « Pendant sept nuits, faire/faites charger dans un même endroit, loin des lits, chaque appareil qui participe… »; Minor « sont faites chez vous », « Gardez pendant sept jours un réglage ».
- p2-m1-l1: « le manuscrit des auteurs »; Sofia's friend neutral at lines 24, 29 and the figure note (ruling 2: « Je joue avec quelqu'un qui est encore en ligne », « …avec quelqu'un qui est en ligne »); Minor « puisse vérifier », « c'est à Hana elle-même qu'elle s'en est prise », « la prochaine fois que la question se pose ».
- p2-m1-l2: « qui s'y trouve » (safety); Minor « la version vierge de l'accord familial sur les écrans », « ni rappel ni moment pour y revenir ».
- p2-m1-l3: « Lors du point, le jour 7, … »; « qui s'y trouve » (safety); « À notre avis, laissez la personne la plus jeune… »; Takeaway « d'arrêter chaque règle »; « Pour la règle des devoirs, ils ont choisi « arrêter » : ils l'ont barrée. »; Minor « adaptée », « Quand une règle ne s'appliquait pas ce jour-là, sa case reste vide. », « là où tout le monde peut la lire ».
- p2-m2-l1: « C'est nous qui avons choisi les six réglages et leur ordre. »; « Ces repères d'âge sont notre choix. »; Minor « Que vous reste-t-il à faire ? », « à quoi vous ne vous attendiez pas ». « son cousin » kept (ruling 2).
- p2-m2-l2: summary « et pensez à la télévision allumée que personne ne regarde »; Minor « les programmes pour les plus grands », « je jette un œil à l'écran »; figure label, see below.
- p2-m2-l3: « Nous ne proposons aucun nombre de notre côté. »; « le manuscrit des auteurs »; « toutes les deux ou trois minutes »; Takeaway « de l'arrêter ».
- p2-m3-l1: « était associé à plus de contrariété » at all four places (summary, guess, lesson, check); Minor « que nous ayons trouvée » (lines 18, 92).
- p2-m3-l2: Minor « Ayez une seule discussion, à un moment calme », « Ce n'est pas pour te gronder. », « en cuisinant ensemble ».
- p2-m3-l3: « que nous avons conçues nous-mêmes »; Minor « L'autocollant est pour les étapes » (3 places), « un mot de son choix », « suivi les étapes ». Also, the same wording as the m3-l1 Minor: « La seule étude sur les fins que nous ayons trouvée » (line 55).
- p2-m4-l1: « ne semble « ni réalisable ni approprié » »; Minor « se rejoignent sur un point : le lit »; figure items, see below.
- p2-m4-l2: « La synthèse exprime ce lien par un « rapport de cotes » de 1,79, ce qui ne veut pas dire que 1,79 fois plus d'enfants dormaient trop peu. » (ruling 1; the check questions and the Takeaway carry no number, nothing to change there); goal in the course.yml word order; Minor « Une exception vaut sans rien demander : », « s'il dort avec ».
- p2-m4-l3: « ne se fait plus » in all six places (summary, goal, heading, If, If that fails, Takeaway); Minor « écrivez deux dates : dans 30 jours et dans 60 jours », « confier les décisions à votre enfant ».

## Not applied as written, and why

- p2-m2-l2, figure label (Minor « Personne ne l'a choisie pour elle. »): with « la première image » the label has 65 characters; the format allows 60. Written: « Elle touche la 1re image. Personne ne l'a choisie pour elle. » (60). The checker's sentence is kept word for word.
- p2-m4-l1, figure items (Minor « Chez les enfants et les adolescents, … »): 89 and 91 characters; the format allows 80. Written instead: « Enfants et adolescents : les écrans en général nuisent à la santé du sommeil. » (77) and « Enfants et adolescents : le contenu avant de dormir nuit à la santé du sommeil. » (79), quoted in YAML. The colon removes the dangling apposition the checker named, without dropping "sleep health".
