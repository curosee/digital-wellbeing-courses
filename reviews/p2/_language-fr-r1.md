# p2: language check fr, round 1

Checked: `translations/fr/p2/course.yml` and the 12 lessons beside `courses/p2/`, with `docs/standard.md`, `docs/help-wording.md`, `docs/format.md` (Translations), `translations/fr/p1/` and the site's `messages/fr.json`.

`node scripts/check.mjs --course p2 --translations`: 0 errors, 0 warnings, 13 notes, all `card.abstract-cited` on the English files. No line about `fr`.

Checked with a tool in every lesson: the danger sentence and the parent's sentence under `## Get help` match `docs/help-wording.md` byte for byte (12 of 12 each). No English lesson opens with `## Get help`, and no French one does. The doctor rule is the French p1 sentence ("Un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur suffit pour en parler…") in all 12 lessons, with no condition of frequency. The other safety rules are all there, in order and as instructions: no device taken from a child's hands (m1-l1, m2-l3, m3-l1, m4-l2), never on a teenager's own phone (m3-l1), the phone may always be taken from its night place to reach help (m4-l2, three places), help from outside the family when someone at home is afraid (m1-l2, m1-l3). Names: Hana, Karim, Sofia (9), Elias (12), Nadia, Rami (13), Yara (5) and Nadia's father are kept, with their ages and links. None of them appears in the French p1 (Sarah, Adam, Lina, Daniel, Sam, Maya, Léo). Times are written « 18 h 30 ». Site names match `messages/fr.json`: « feuille d'observation », « carte des écrans », « Où il passe la nuit », « Ce qui s'est passé », « Plan médias familial », « Applis, jeux et programmes adaptés à son âge », « Trouver de l'aide ». « Point d'arrêt » matches the French p1.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | « chaque appareil qui participe à un même endroit » reads as "takes part in one place" |
| p2-m1-l1 | fail | « la version manuscrite des auteurs » means a handwritten version |
| p2-m1-l2 | fail | Safety: « une autre personne qui y vit » narrows "another person there" to people who live there |
| p2-m1-l3 | fail | « Au point du jour 7 » reads as "at dawn on day 7"; the same narrowing as m1-l2 |
| p2-m2-l1 | fail | « sont de nous » (twice) is not French for "are ours", and it carries the "our view" marker |
| p2-m2-l2 | fail | Summary: « regardez la télévision que personne ne regarde » says "watch the television that nobody watches" |
| p2-m2-l3 | fail | « Nous ne donnons aucun nombre à nous » is not French; « version manuscrite » again |
| p2-m3-l1 | fail | « allait avec plus de contrariété » (4 times) is a calque of "went with" in the study's finding |
| p2-m3-l2 | pass | Minor only |
| p2-m3-l3 | fail | « ces quatre étapes, qui sont de nous » is the same calque |
| p2-m4-l1 | fail | « semble « ni réalisable ni approprié » » lacks the « ne » |
| p2-m4-l2 | fail | Fact: « des chances 1,79 fois plus élevées » turns an odds ratio into a probability |
| p2-m4-l3 | pass | Minor only |

## Rulings on the translator's three questions

**1. « des chances 1,79 fois plus élevées » (p2-m4-l2, line 64).** Not acceptable. A reader takes « 1,79 fois plus de chances » as "1.79 times as probable", which is a risk ratio. An odds ratio is larger than the risk ratio when the outcome is common, as short sleep is, so the sentence makes the link stronger than the review found. « Chances » also suggests something good, and « donne des chances » is not idiomatic French. A parent will not read « cote » correctly without help: in France it is betting, and in Canada it is a mark or rating. Name the measure, and say in plain words what it does not mean, as the standard asks for a technical word ("Every technical word explained where it appears"). **Write:** « La synthèse exprime ce lien par un « rapport de cotes » de 1,79, ce qui ne veut pas dire que 1,79 fois plus d'enfants dormaient trop peu. » The sentence before it (« avaient plus de risques de dormir trop peu ») is the English "more likely" and can stay. Note for the English authors: the English sentence has the same weakness for a lay reader.

**2. « mon amie » for Sofia's friend (p2-m1-l1, lines 24, 29, 44).** This is not a fail. The friend has no name and no pronoun in English and never appears, so no established gender has changed. French has to choose, and a feminine friend for a girl of 9 is a reasonable choice. A neutral wording does read naturally, and it is better because the source leaves the gender open. **Write:** line 24 « Encore une partie. Je joue avec quelqu'un qui est encore en ligne. »; line 29 « Non, ce n'en était pas une. Tu veux faire encore une partie avec quelqu'un qui est en ligne. Les jours d'école, … »; line 44 « Tu veux faire encore une partie avec quelqu'un qui est en ligne. » Elias's friend (m2-l3 line 48, m3-l2) is rightly masculine: the English says "He has training". "His cousin" in m2-l1 (line 22, « son cousin ») is the same case as Sofia's friend. It is minor, and « c'était celui de son cousin ou de sa cousine » is possible but heavy, so it can stay.

**3. « arrêter » on the sheet and « abandonner » in the text.** The site's sheet and the course's own heading say « Garder, ajuster ou arrêter », and the French p1 uses « garder, ajuster ou arrêter » in running text (p1-m2-l3). Where the three choices are listed as a set, « arrêter » cannot be read as "adopt", because « garder » and « ajuster » come just before it. There, a different verb is what makes the reader wonder: is it a fourth choice? So write « arrêter » in every list of the three. That changes the two Takeaways (m1-l3 line 120, m2-l3 line 118). The past tense with a direct object, « ils ont arrêté la règle », can indeed read as "they laid down the rule". In the narrative of m1-l3 line 71, then, the risk is real, but « abandonné » loses the link to the label. Name the choice instead. **Write:** « Pour la règle des devoirs, ils ont choisi « arrêter » : ils l'ont barrée. » In the quiz distractor of m3-l3 line 79, « vous l'abandonnez » is fine.

## course.yml

- (line 12) « Faire charger chaque appareil qui participe à un même endroit loin des lits pendant sept nuits ». English: "Charge every device that takes part in one place away from the beds for seven nights". « participe à un même endroit » is read first as "takes part in one place". **Write:** « Pendant sept nuits, faire charger dans un même endroit, loin des lits, chaque appareil qui participe »
- (line 50) The same in the challenge description. **Write:** « Pendant sept nuits, faites charger dans un même endroit, loin des lits, chaque appareil qui participe, le vôtre aussi, et écrivez un chiffre chaque matin. »
- Minor: (line 13) « combien des six mises en place existent chez vous » → « combien des six mises en place sont faites chez vous ». (line 32) « Faites fonctionner pendant sept jours un réglage » → « Gardez pendant sept jours un réglage ».

## p2-m1-l1

- (line 55) « que nous avons lue dans la version manuscrite des auteurs ». English: "which we read as the authors' manuscript". « Version manuscrite » means a handwritten version. **Write:** « Une analyse de 2025, que nous avons lue dans le manuscrit des auteurs, a regroupé 238 études menées dans 38 pays. »
- Minor: (line 102) « aucune limite qu'un enfant peut vérifier » → « aucune limite qu'un enfant puisse vérifier ». (line 51) « c'est Hana elle-même qu'elle a contestée » → « c'est à Hana elle-même qu'elle s'en est prise ». (line 87) « la prochaine fois que la règle se présente » → « la prochaine fois que la question se pose ». Sofia's friend: see ruling 2.

## p2-m1-l2

- (line 56) « Si quelqu'un à la maison a peur d'une autre personne qui y vit, n'écrivez pas cette page ensemble ». English: "If anyone at home is afraid of another person there". « qui y vit » narrows the safety rule to people who live in the home, so a visiting adult or partner is left out. **Write:** « Si quelqu'un à la maison a peur d'une autre personne qui s'y trouve, n'écrivez pas cette page ensemble : cherchez d'abord de l'aide à l'extérieur de la famille, comme le dit « Trouver de l'aide ». »
- Minor: (line 64) « l'accord familial sur les écrans vierge » → « la version vierge de l'accord familial sur les écrans ». (line 26) « ni rappel ni révision » → « ni rappel ni moment pour y revenir ».

## p2-m1-l3

- (line 15) « Au point du jour 7, où il pourra donner sa raison. » English: "At the check-in on day 7". « Au point du jour » is the fixed phrase for "at dawn". **Write:** « Lors du point, le jour 7, où il pourra donner sa raison. »
- (line 79) « a peur d'une autre personne qui y vit ». The same narrowing as in m1-l2. **Write:** « Si quelqu'un à la maison a peur d'une autre personne qui s'y trouve, ne faites pas ce point : cherchez d'abord de l'aide à l'extérieur de la famille, comme le dit « Trouver de l'aide ». »
- (line 44) « Nous laisserions la personne la plus jeune parler en premier dans chaque partie. » English: "We would let the youngest person speak first". The conditional is a calque of "we would". In French it sounds like an unfinished hypothesis. **Write:** « À notre avis, laissez la personne la plus jeune parler en premier dans chaque partie. »
- (line 120) « de garder, d'ajuster ou d'abandonner chaque règle ». **Write:** « et décidez lors d'un point de dix minutes de garder, d'ajuster ou d'arrêter chaque règle. » (ruling 3)
- (line 71) « Ils ont abandonné la règle des devoirs. » **Write:** « Pour la règle des devoirs, ils ont choisi « arrêter » : ils l'ont barrée. » (ruling 3)
- Minor: (line 14) « pour que la règle soit juste » → « pour que la règle soit adaptée ». (line 26) « Une règle qui ne s'appliquait pas ce jour-là reste vide » → « Quand une règle ne s'appliquait pas ce jour-là, sa case reste vide. » (line 83) « ouverte à tous » → « que tout le monde peut lire ».

## p2-m2-l1

- (line 45) « Les six réglages et leur ordre sont de nous. » English: "The six and their order are ours." « Être de nous » is a calque, and this sentence is the "our view" marker. **Write:** « C'est nous qui avons choisi les six réglages et leur ordre. »
- (line 75) « Ces limites d'âge sont de nous. » **Write:** « Ces repères d'âge sont notre choix. »
- Minor: (line 112) « Qu'est-ce qui reste votre part ? » → « Que vous reste-t-il à faire ? » (line 125) « quelque chose que vous n'attendiez pas » → « quelque chose à quoi vous ne vous attendiez pas » (the "expect" family; it is understood, but this is the exact sense). (line 22) « son cousin »: see ruling 2.

## p2-m2-l2

- (line 4) « et regardez la télévision que personne ne regarde. » English: "and look at the television that nobody is watching". « Regardez la télévision » means "watch television", which is the opposite of the advice. **Write:** « …fermez l'application quand l'appareil change de mains, et pensez à la télévision allumée que personne ne regarde. »
- Minor: (line 36) « Rien n'est choisi pour elle. » → « Personne ne l'a choisie pour elle. » (line 59) « les programmes pour les plus âgés » can mean the elderly → « les programmes pour les plus grands ». (line 75) « je regarde ce qui passe chaque fois que je passe à côté » → « je jette un œil à l'écran chaque fois que je passe à côté ».

## p2-m2-l3

- (line 28) « Nous ne donnons aucun nombre à nous. » English: "We give no number of our own." This is not French. **Write:** « Nous ne proposons aucun nombre de notre côté. »
- (line 54) « que nous avons lue dans la version manuscrite des auteurs ». **Write:** « que nous avons lue dans le manuscrit des auteurs ».
- (line 112) « Le lui rappeler toutes les quelques minutes ». English: "every few minutes". This is a calque. **Write:** « Le lui rappeler toutes les deux ou trois minutes jusqu'à ce que le téléphone soit posé. »
- (line 118) « avant de le garder, de l'ajuster ou de l'abandonner ». **Write:** « avant de le garder, de l'ajuster ou de l'arrêter. » (ruling 3)

## p2-m3-l1

- (lines 4, 18, 26, 92) « un avertissement deux minutes avant allait avec plus de contrariété ». English: "went with more upset". « Aller avec » means "to match" or "to go along with", not a statistical association, and here it carries the study's finding. **Write:** (line 4) « Dans la seule étude trouvée, un avertissement deux minutes avant était associé à plus de contrariété, et les parents trouvaient les fins plus faciles avec une routine. » Make the same change at lines 18, 26 (« était associé à plus de contrariété, pas moins ») and 92 (« il était associé à plus de contrariété »).
- Minor: (line 18, 92) « la seule étude que nous avons trouvée » → « que nous ayons trouvée ».

## p2-m3-l2

- Minor: (line 4) « Discutez à un moment calme » drops "one talk" → « Ayez une seule discussion, à un moment calme ». (line 79) « Tu n'as rien fait de mal » for "You are not in trouble" → « Ce n'est pas pour te gronder. » (line 80) « la cuisine faite ensemble » → « en cuisinant ensemble ».

## p2-m3-l3

- (line 55) « Personne n'a testé ces quatre étapes, qui sont de nous ». English: "which are ours". The same calque as m2-l1. **Write:** « Personne n'a testé ces quatre étapes, que nous avons conçues nous-mêmes, et nous n'avons trouvé aucune étude sur les fins chez un enfant de l'âge de Sofia. »
- Minor: (line 18, 32, 86) « L'autocollant récompense les étapes »: the English avoids "reward", and the quiz rejects rewarding → « L'autocollant est pour les étapes ». (line 32) « un mot à elle » → « un mot de son choix ». (line 81) « tenu les étapes » → « suivi les étapes ».

## p2-m4-l1

- (line 62) « Ses auteurs ont écrit qu'éviter tous les écrans avant le coucher semble « ni réalisable ni approprié ». » The verb lacks « ne ». **Write:** « Ses auteurs ont écrit qu'éviter tous les écrans avant le coucher ne semble « ni réalisable ni approprié ». »
- Minor: (line 66) « Les conseils et l'étude se rejoignent au lit » can read literally → « Les conseils et l'étude se rejoignent sur un point : le lit. » (lines 40, 41) « Enfants et adolescents, les écrans… » → « Chez les enfants et les adolescents, … ».

## p2-m4-l2

- (line 64) « La synthèse donne des chances 1,79 fois plus élevées. » English: "The review gives the odds as 1.79 times as high." **Write:** « La synthèse exprime ce lien par un « rapport de cotes » de 1,79, ce qui ne veut pas dire que 1,79 fois plus d'enfants dormaient trop peu. » (ruling 1)
- (line 5) The goal has the same word order as course.yml. **Write:** « Pendant sept nuits, faire charger dans un même endroit, loin des lits, chaque appareil qui participe, et écrire un chiffre chaque matin. »
- Minor: (line 30) « Une exception n'a pas besoin d'être demandée : » → « Une exception vaut sans rien demander : ». The rule after it is complete and correct. (line 105) « s'il s'endort avec » for "he is asleep with it" → « s'il dort avec ».

## p2-m4-l3

- Minor: « s'est perdue » for "has lapsed" (lines 4, 5, 43, 72, 76, 117) is odd for a « mise en place » → « ne se fait plus » (for example « une qui manque ou qui ne se fait plus »). (line 70) « aujourd'hui plus 30 jours, et aujourd'hui plus 60 jours » → « écrivez deux dates : dans 30 jours et dans 60 jours », as the French p1 has it. (line 53) « confier peu à peu les décisions » adds "little by little" → « confier les décisions à votre enfant ».
