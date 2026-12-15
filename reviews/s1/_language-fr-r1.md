# s1: language check fr, round 1

I read every English lesson of `courses/s1/` and `course.yml` beside `translations/fr/s1/`, with
`docs/standard.md`, `docs/help-wording.md`, the translation section of `docs/format.md`, the p1
French translation and its two language reviews, and the site's `messages/fr.json`.
`node scripts/check.mjs --course s1 --translations` reports nothing for `fr` (the 15 errors are in
`ar` and `fa`).

**Checks across the course, all passed:**

- **Fixed sentences.** All 12 lessons hold, byte for byte, the `fr` danger sentence and the `fr`
  sentence for an adult about themselves (row `s`), once each, under `## Get help`, after
  `## Takeaway`, as in the English.
- **No contamination.** No Arabic or Persian letters, no zero-width marks, no Spanish letters or
  punctuation (ñ, ¿, ¡, á, í, ó, ú), no placeholder (TODO, XXX, `{{`, `[[`), no stray English
  word, no exclamation mark, no dash used as punctuation. No « Dani » is left: « Karim » appears
  13 times, where the English has « Dani » 13 times. The other names match one for one (Sara 20,
  Maya 38, Adam 39, Omar 19, Lina 7). « remplacement » appears exactly where the English has
  "swap" (22 times). The stop marks are P/F/T in all 13 places where the English has S/N/L.
- **Facts.** Every number, year, body (OMS, CIM-11, DSM-5, Association américaine de psychiatrie),
  footnote mark, link and right answer matches. Adam's page in m3-l3 still adds up (28 of 66
  waits; 11 against 26). Links point to the same paths, and the printable title « Au lieu de faire
  défiler » is the title used in `curosee-content`. Hedges survive: « notre avis », « nous
  pensons », « c'est notre hypothèse », « lu sous forme de résumé », « peut-être ».
- **Site terms.** « Trouver de l'aide » (cited in m2-l2, m3-l2 and m3-l3) is the site's label for
  the help section. « garder, ajuster ou arrêter » is the site's wording on the notice sheet.
- **Register.** _vous_ for the reader all through. _tu_ only inside quoted speech to a friend,
  partner or flatmate, as in p1.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor: « tiennent dans la même soirée » |
| s1-m1-l1 | fail | « Prises en main (ou activations) » adds a label that the English does not have and that matches neither phone |
| s1-m1-l2 | fail | « un fil d'actualité que vous n'aviez jamais voulu ouvrir » says "never wanted", not "did not mean to" |
| s1-m1-l3 | fail | « Sara arrête ses notes » is not French; « tendance » ("trend") used for "pattern" |
| s1-m2-l1 | pass | Minor: « Lina lit une application d'actualités » |
| s1-m2-l2 | fail | Get help: « de l'argent dont vous ne pouvez pas vous passer part dans les paris » is unidiomatic |
| s1-m2-l3 | pass | Minor: « ajoutez-le » points to the stop, not to the fact |
| s1-m3-l1 | pass | Minor: the figure's alt text drops the names of the four parts |
| s1-m3-l2 | pass | None |
| s1-m3-l3 | pass | Minor: « a fait plus que » is a calque |
| s1-m4-l1 | fail | Get help: « La question invite une remarque » is an anglicism; « Ce peut aussi partir » is ungrammatical |
| s1-m4-l2 | fail | Figure label « Si ça échoue » differs from the site's plan label « Si ça ne marche pas » |
| s1-m4-l3 | pass | Minor: answers to « Où regardez-vous ? » lack a preposition |

## course.yml

- Minor: (line 4) "les tâches des deux premières leçons tiennent dans la même soirée". English: "the tasks of the first two lessons fit in one evening". **Write:** « et les tâches des deux premières leçons tiennent en une soirée. »

## s1-m1-l1

- (line 60) "| Prises en main (ou activations) | 58 | Le nombre, si le rapport l'indique |". English: "| Pickups | 58 | The count, if the report has one |". The bracket adds a word the English does not have and presents it as the name of a line in the report. « Prises en main » is the French label of this line on an iPhone. As far as I know, Android's report calls its line « Déverrouillages », and no phone calls it « activations », so the bracket sends the reader to look for a label that is not there. Step 2 of the exercise already says that names differ by phone. **Write:** « | Prises en main | 58 | Le nombre, si le rapport l'indique | »
- Minor: (line 12) "Son mari, Karim, estime cinq heures pour lui-même." **Write:** « Son mari, Karim, estime son propre usage à cinq heures. »
- Minor: (line 64) "Quatre heures, c'est un compte, et il contient un appel avec sa mère". English: "Four hours is a count". « un compte » reads like an account. **Write:** « Quatre heures, c'est un total, et il contient un appel avec sa mère, les horaires du bus et les messages de son équipe au travail. »

## s1-m1-l2

- (line 18) "ou un fil d'actualité que vous n'aviez jamais voulu ouvrir". English: "or a feed you never meant to open". « n'aviez jamais voulu » means "had never wanted". The point is that you opened it without meaning to. **Write:** « Deux heures peuvent être un appel avec une personne qui vous manque, ou un fil d'actualité que vous n'aviez pas l'intention d'ouvrir. »
- (line 55) "et près de vaut la peine pour sa sœur". English: "With her sister's clips it is near worth it." « pour sa sœur » reads as "for her sister's sake". **Write:** « alt: Une ligne de moins bien après à vaut la peine, avec cinq points. L'application de vidéos y est deux fois, près de moins bien après tard le soir, et près de vaut la peine avec les vidéos de sa sœur. »
- Minor: (lines 40 to 42 and 83) The three questions use three forms: inversion (« Ai-je choisi »), « Est-ce que », and the spoken form (« Comment je me sentais »). The third is too casual for a written question beside the first. **Write:** (42) « 3. **Comment est-ce que je me sentais en la fermant ?** Mieux, pareil ou moins bien. » (83) « … ai-je choisi de l'ouvrir, est-ce que cela s'est arrêté quand je le voulais, comment est-ce que je me sentais en la fermant ? »
- Minor: (line 34) "Les trois questions et les trois groupes sont de nous." **Write:** « Les trois questions et les trois groupes sont les nôtres. » (Same in s1-m3-l1, line 36: « Les quatre mots sont les nôtres, et aucune étude n'a testé ce dessin. »)

## s1-m1-l3

- (line 58) "Sara arrête ses notes, parce que deux lignes entourées lui suffisent." English: "Sara drops the record". One stops taking notes; one does not « arrêter des notes ». **Write:** « Sara arrête de noter, parce que deux lignes entourées lui suffisent. »
- (lines 94, 98) Same problem in the check question. **Write:** (94) « - [x] Arrêter de noter, garder la page, et continuer avec la ligne entourée. » (98) « > Vos notes ont fait leur travail quand vous savez ce qui se répète. Arrêter de noter à ce moment-là est un résultat, et la page reste votre point de départ. »
- (lines 81, 84) "parce qu'une tendance est le premier endroit où regarder", "est une tendance, quel que soit son nombre de minutes". English: "a pattern". A « tendance » is a trend, a change over time. The lesson means a line that comes back. **Write:** (81) « - [x] La ligne qui se répète, parce que ce qui revient est le premier endroit où regarder. » (84) « … Une ligne qui revient avec la même application, la même heure et le même lieu est un schéma qui se répète, quel que soit son nombre de minutes. »
- (line 55) "**Ajuster :** vos notes regardent la mauvaise chose." English: "the record looks at the wrong thing". Notes do not « regarder ». **Write:** « - **Ajuster :** vos notes ne suivent pas la bonne chose. Recopiez une autre ligne à la place : vos prises en main, votre deuxième application, ou seulement les heures après 21 h. »
- Minor: (line 38) "Les deux sont venus après un service du soir, au lit, avec des vidéos courtes." **Write:** « Tous deux suivaient un service du soir, au lit, avec des vidéos courtes. »
- Minor: (line 58) "Il regarde ce que fait son application de vidéos". The calque « regarder » for "looks at" also appears in s1-m1-l2 line 76 and s1-m2-l3 line 58. **Write:** « Il examine ce que fait son application de vidéos au moment où elle veut s'arrêter. » (and « examine » in the other two places)

## s1-m2-l1

- Minor: (line 88) "Lina lit une application d'actualités." English: "Lina reads a news app." One reads the news, not an app. **Write:** « Lina lit les actualités dans une application. »
- Minor: (line 67) "Une autre chose mérite une note". **Write:** « Une autre chose mérite d'être notée : ce que l'on ressent en fermant l'application quand rien à l'écran ne s'est terminé. »

## s1-m2-l2

- (line 104) "Consultez aussi si de l'argent dont vous ne pouvez pas vous passer part dans les paris, les jeux ou les achats dans les applications." English: "Ask too if money that you cannot spare goes into betting, games or purchases inside apps." « part dans » is not said, and the sentence is hard to parse in a help section. **Write:** « Consultez aussi si vous mettez dans les paris, les jeux ou les achats dans les applications de l'argent que vous ne pouvez pas vous permettre de dépenser. »
- Minor: (line 67) "« sans volonté »" for "lazy". See the translator's questions. **Write:** « **If:** une étiquette me vient, comme « accro », « faible » ou « paresseux » »

## s1-m2-l3

- Minor: (line 56) "abandonnez-le aussi, et ajoutez-le à vos deux lignes". English: "add that to your two lines". The second « le » reads as the stop, not as the fact that no stop held. **Write:** « Si aucune sorte de point d'arrêt n'a tenu, abandonnez-le aussi, et notez ce constat dans vos deux lignes de la dernière leçon, sous « difficile à contrôler ». »
- Minor: (line 84) "mais ils suffisent pour décider de garder, d'ajuster ou d'arrêter." Right after « un point d'arrêt qui a tenu », « décider … d'arrêter » can be read as "decide to stop scrolling". **Write:** « … Cinq jours ne peuvent pas prouver grand-chose, mais ils suffisent pour choisir : garder, ajuster ou arrêter. »
- Minor: (line 80) "parce que l'arrêt n'a eu lieu exactement à ce point qu'une seule fois." This is heavy. It is impersonal to avoid « arrêté / arrêtée », and that can be done more simply. **Write:** « - [ ] Le point d'arrêt a échoué, parce que je ne l'ai respecté exactement qu'une seule fois. »

## s1-m3-l1

- Minor: (line 46) The alt text drops the four part names that the English alt gives ("The cue is…, The urge is…, The result is…"), and those names are what a screen-reader user needs. **Write:** « alt: Un cercle en quatre parties. Le déclencheur : les portes de l'ascenseur se ferment. L'envie : une main à la poche. Il ouvre les messages, puis les vidéos. Le résultat : en général, rien de neuf. Puis le déclencheur revient. »
- Minor: (line 30) "Un essai de 2025 a regardé de l'autre côté." **Write:** « Un essai de 2025 a pris la question par l'autre bout. »

## s1-m3-l2

No problem found.

## s1-m3-l3

- Minor: (line 18) "Le choix clair d'arrêter a fait plus que le temps d'attente." **Write:** « Le choix clair d'arrêter a eu plus d'effet que le temps d'attente. »
- Minor: (line 22) "Il se demande : « Ouvrir, ou laisser ? » Il laisse." **Write:** « … Il se demande : « Ouvrir, ou laisser ? » Il la laisse fermée. »

## s1-m4-l1

- (line 123) "La question invite une remarque." English: "The question invites one remark." « inviter une remarque » is an anglicism, and "one" is lost. **Write:** « La question appelle une seule remarque. Elle ne donne à personne un droit sur votre téléphone. »
- (line 85) "Ce peut aussi partir du moment que la personne vient de nommer." « Ce peut » works only with « être ». **Write:** « Cet essai peut aussi partir du moment que la personne vient de nommer. »
- Minor: (line 48) "Une personne voit le téléphone à table et si vous levez les yeux, aux heures communes." English: "but only in shared hours". The restriction is the point of the figure. **Write:** « alt: Deux colonnes. Le relevé montre les minutes par application, les prises en main et les heures, et rien sur les gens. Une personne voit où est posé le téléphone pendant les repas et si vous levez les yeux, mais seulement aux heures passées ensemble. »
- Minor: (line 123) "suit l'endroit où vous êtes". **Write:** « … lit vos messages, suit vos déplacements ou décide à qui vous pouvez écrire, c'est du contrôle, et c'est une raison de chercher de l'aide pour vous-même. »
- Minor: (line 88) "la réponse tourne à la critique contre moi". **Write:** « **If:** la réponse tourne à la critique, comme « tu es tout le temps sur ce truc » »

## s1-m4-l2

- (line 38) "label: \"Si ça échoue : une version réduite\"". The label names the plan slot. On the site that slot is shown as « Si ça ne marche pas » (`messages/fr.json`, `plan.fallback`). The text of the lesson also says « version plus petite », not « version réduite ». **Write:** « label: "Si ça ne marche pas : une version plus petite" »
- Minor: (line 67) "Le mardi et le vendredi, Adam mange seul". English: "On Tuesday and Friday" of that week. « Le mardi » reads as every Tuesday. **Write:** « Mardi et vendredi, Adam mange seul : son déclencheur ne vient pas. »

## s1-m4-l3

- Minor: (lines 120 to 122) "Où regardez-vous d'abord ?" is answered with bare nouns. **Write:** « - [ ] Dans les réglages des notifications, pour désactiver plus d'alertes. » « - [x] Du côté du déclencheur et du besoin : la bouilloire, et ce que le téléphone m'apporte pendant que l'eau chauffe. » « - [ ] Du côté du résultat. Une boucle qui ne donne rien finira d'elle-même. »

## Translator's questions

1. **The doctor rule, the same in all 12 lessons?** Yes. The phrase « un coût qui touche votre
   sommeil, votre travail ou vos études, vos amitiés ou votre humeur » appears 14 times in the 12
   lessons, exactly where the English has "sleep, work or study, friends or mood". There are two
   frames: « Si votre usage … a un coût qui touche …, cela suffit pour en parler à un médecin » and
   « Un coût qui touche … suffit pour en parler à un médecin ». They follow the English's own two
   frames, so keep both. Nowhere is a frequency or a waiting time added. « vos amitiés » follows
   p1's « les amitiés ». Keep.
2. **Stop marks S/N/L → P/F/T.** Keep. All 13 places in s1-m2-l3 are converted: the definition,
   the five table rows, the exercise, Then, If that fails, day five, the three check items and the
   explanation. No other lesson or course.yml uses the marks. Each letter matches its definition:
   **P** « arrêt à mon point d'arrêt », **F** « arrêt à la fin suivante », **T** « arrêt plus
   tard que cela ». The set P, F, F, T, F matches S, N, N, L, N, and the right answer (four days
   of five) still holds.
3. **"Pickups" as « Prises en main (ou activations) ».** Drop the bracket (see s1-m1-l1, line 60).
   It adds a word the English does not have, and it presents « activations » as the name of a line
   that, as far as I know, no phone uses. It does not help the reader find the line. « Prises en
   main » alone matches the iPhone label, just as "Pickups" does in English. The exercise already
   says that names differ by phone. Everywhere else the course says « prise(s) en main »
   consistently. Keep that.
4. **"swap" as « remplacement ».** Keep. It is clear, has no second sense in context, and is used
   in all 22 places, including the course.yml badge and challenge. « échange » suggests a trade
   with someone, and « alternative » is weaker. Note: the site's family-plan sheet says « Un
   échange que nous essaierons » for its own "swap". s1 does not name that sheet, so there is no
   clash. If an s1 printable ever gets a "swap" slot, use « remplacement » there.
5. **"lazy" as « sans volonté ».** Change it to « paresseux » (Minor, s1-m2-l2 line 67). « sans
   volonté » means "weak-willed". It overlaps with the « faible » just before it, so the list loses
   its most common self-insult. The words are cited as labels in quotation marks, so the masculine
   dictionary form is normal French and says no more about the reader's gender than « accro »
   does.
6. **Keep, adjust or drop: « garder, ajuster ou arrêter », with « abandonner ».** One term is used
   for the decision. « garder, ajuster ou arrêter » names the three choices everywhere: the s1-m1-l3
   heading and bullets, every day-five paragraph, every exercise and check. It matches the site's
   notice sheet. « Abandonnez-le » appears only in s1-m2-l3 line 56, where the object is the point
   d'arrêt. This is the p1 ruling (p1 language r1, question 2), so keep it. Only s1-m2-l3 line 84
   needs the wording above, so that « d'arrêter » is read as the named choice. Separately, « Sara
   arrête ses notes » (s1-m1-l3) is a wrong verb construction, not a term problem.
7. **"Maps" as « GPS ».** Keep. It is the everyday generic word for a navigation app in France,
   Belgium, Switzerland, Quebec and francophone Africa. It names no brand (iOS « Plans » would). It
   avoids « carte », which could be a paper map or a bank card. It is used consistently in
   s1-m1-l2 (2), s1-m1-l3 (3) and s1-m3-l3 (1). « le téléphone lui servait de GPS » renders "the
   phone was her map" well.
8. **Dani → Karim.** Keep. `standard.md` allows the change. All 13 occurrences are changed (prose,
   check question, two figure labels, alt and caption), and within s1 « Karim » names only Sara's
   husband. For other courses: fr h1 also turns its own Dani (Sam's friend) into Karim, and English
   h3 already has a Karim (Noah's father, 58). French readers of several courses will therefore
   meet three different Karims. The English reuses names across courses too (Dani in s1 and h1), so
   this is no error. The h3 translator should know it.
9. **Gendered adjectives about the reader.** None found, and the translator avoided them well:
   « Mieux, pareil ou moins bien » (adverbs), « Si vous avez le moral bas » and « Si vous souffrez
   de solitude » (not « déprimé(e) », « seul(e) »), « la solitude me pèse le soir » (not « je me
   sens seul »), « satisfait » agreeing with « besoin », and the fixed « seul ou seule ». Gender is
   marked only for named characters (Lina « fatiguée », Maya « éteinte », a friend « nerveuse »),
   and correctly. One impersonal wording is heavier than it needs to be (s1-m2-l3 line 80). The
   epicene fix is given above.
