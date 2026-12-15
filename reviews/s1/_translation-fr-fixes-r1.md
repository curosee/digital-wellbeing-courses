# s1: fr fixes after language check, round 1

Applied from `_language-fr-r1.md`, including the rulings on the translator's questions. Kept as ruled: the doctor rule (both frames, unchanged in all 12 lessons), the marks P/F/T, « remplacement », « GPS », Karim, « garder, ajuster ou arrêter » with « abandonner » only after « point d'arrêt ». The fixed sentences under `## Get help` were not touched; only the lessons' own sentences in that section changed (s1-m2-l2, s1-m4-l1).

`node scripts/check.mjs --course s1 --translations`: 0 errors, 0 warnings (all languages).

## Applied

- course.yml: « tiennent en une soirée ».
- s1-m1-l1: « | Prises en main | 58 | … » (bracket dropped, ruling 3); Minor « estime son propre usage à cinq heures », « c'est un total ».
- s1-m1-l2: « que vous n'aviez pas l'intention d'ouvrir »; alt « avec les vidéos de sa sœur » (197 characters); Minor « Comment est-ce que je me sentais » (lines 42 and 83), « sont les nôtres », « examine » (line 76).
- s1-m1-l3: « Sara arrête de noter »; check item and explanation « Arrêter de noter »; « ce qui revient est le premier endroit où regarder », « un schéma qui se répète »; Ajuster « vos notes ne suivent pas la bonne chose »; Minor « Tous deux suivaient un service du soir », « Il examine ».
- s1-m2-l1: Minor « Lina lit les actualités dans une application », « mérite d'être notée ».
- s1-m2-l2: Get help « Consultez aussi si vous mettez dans les paris, les jeux ou les achats dans les applications de l'argent que vous ne pouvez pas vous permettre de dépenser. »; Minor « paresseux » in place of « sans volonté » (ruling 5; the only place).
- s1-m2-l3: Minor « notez ce constat dans vos deux lignes », « suffisent pour choisir : garder, ajuster ou arrêter », « je ne l'ai respecté exactement qu'une seule fois », « examine » (line 58).
- s1-m3-l1: Minor « sont les nôtres », « a pris la question par l'autre bout »; alt with the part names, see below.
- s1-m3-l2: no change (pass, none asked).
- s1-m3-l3: Minor « a eu plus d'effet que », « Il la laisse fermée ».
- s1-m4-l1: Get help « La question appelle une seule remarque. », « suit vos déplacements »; « Cet essai peut aussi partir »; Minor If « la réponse tourne à la critique, comme … »; alt, see below.
- s1-m4-l2: plan label, see below; Minor « Mardi et vendredi, Adam mange seul ».
- s1-m4-l3: Minor the three answers « Dans les réglages… », « Du côté du déclencheur et du besoin… », « Du côté du résultat… ».

## Not applied as written, and why

- s1-m3-l1, figure `alt`: the checker's text has 223 characters; the format allows 200. Written: « Un cercle en quatre parties. Déclencheur : les portes se ferment. Envie : une main à la poche. Il ouvre les messages, puis les vidéos. Résultat : en général, rien de neuf. Puis le déclencheur revient. » (200). The part names stay (the point of the Minor); « de l'ascenseur » goes, as in the figure's own label and title. The value is quoted, since it holds colons (YAML).
- s1-m4-l1, figure `alt`: the checker's text has 248 characters (limit 200). Written: « Deux colonnes. Le relevé montre minutes par application, prises en main et heures, rien sur les gens. Une personne voit le téléphone à table et si vous levez les yeux, mais seulement en sa présence. » (198). The restriction "but only in shared hours" is now there.
- s1-m4-l2, figure label: the checker's « Si ça ne marche pas : une version plus petite » has 45 characters; a `steps` label allows 40. Written: « Si ça ne marche pas : en plus petit » (35). The slot keeps the site's label `plan.fallback` « Si ça ne marche pas » (the main point), and « réduite » is gone.
