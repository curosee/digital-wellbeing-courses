# h2: language check fr, round 1

I read every English lesson and `course.yml` beside `translations/fr/h2/`, safety sentences first,
then facts, then the French on its own.

`node scripts/check.mjs --course h2 --translations` reports nothing for `fr`. Its errors are all
in `es`, and its one note is about an English source card (`cahill-2010`).

Checks run with a tool on all 12 lessons:

- All 13 `source_hash` values match the English files.
- The danger sentence and the row `h` sentence of `docs/help-wording.md` are there byte for byte
  in all 12 lessons. Row `s` is there byte for byte in `h2-m2-l1` and `h2-m4-l3` and nowhere else,
  as in the English.
- `## Get help` stands where the English has it: first in `h2-m1-l1`, after `## Takeaway`
  everywhere else. In `h2-m1-l1` the block is complete and in order: no talk when afraid, the list
  of control (threats, broken things, violence, a partner or relative who checks the phone,
  follows, or cuts off from friends or money), help for oneself today, "not your fault", the
  helpline or doctor; then "call where this person cannot hear you, but in immediate danger at
  once"; then the two fixed sentences, and "Demandez-lui directement ce qu'elle veut dire".
- The heading stays `## Get help` in English (reserved, `format.md`). In the text it is called
  « Trouver de l'aide », as in `translations/fr/h1/` and `translations/fr/p1/` and as the site
  shows it (`lesson.help.title` in `messages/fr.json`; the site writes the apostrophe as ’, the
  lesson files of every French course write ', which is fine in running text).
- Footnote marks: same marks, same order, on the same sentences. Every number, year, age, clock
  time and count matches (clock times as « 19 h 10 », "until three" as « jusqu'à 3 h »).
- The fear line is the same words wherever the English repeats it: « Si vous avez peur de la
  façon dont cette personne réagira » (`h2-m1-l1` twice, `h2-m1-l2`, `h2-m2-l2`, `h2-m4-l2`),
  « … dont la personne réagira » where the English says "the person", « Si vous avez peur de
  cette personne » where it says "afraid of this person". The French h1 uses the same
  construction (« Si vous avez peur de la façon dont la personne réagira », `h1-m4-l2`).
- People: David and his sister Yara; Elena and her friend Amina; Leïla, her daughter Nina and
  Leïla's father; Sofia, her brother Luca and « Son mari ». Ages (33, 54, 26, 34, 79) and
  relations as in the English; partners stay « partenaire », only CRAFT's couple and Sofia's
  husband are « femme » / « mari », and check 2 of `h2-m4-l1` keeps "your wife" as « Votre
  femme ». No name is used in the French h1, and no name stands for two people.
- Terms are consistent: « reformulation », « pique », « le point », « schéma », « Solution toute
  faite », « horaire », « savoir-faire », « garder, ajuster ou arrêter ». Inside scenes `tu`
  between siblings, friends, mother and daughter, husband and wife; `vous` to the neighbour.
- No exclamation mark, emoji, dash as punctuation or stray English.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | « Cinq jours, écoutez quelqu'un… » reads as foreign (same in `h2-m2-l3`) |
| h2-m1-l1 | fail | « Aucune discussion n'a besoin de bien se passer d'abord » (calque, in the doctor rule; recurs in `h2-m3-l2`, `h2-m4-l1`) |
| h2-m1-l2 | fail | The model question that "allows no" became « Si tu ne peux pas, ce n'est pas grave » (a "no" turned into "cannot"); feeling words in the masculine |
| h2-m1-l3 | pass | |
| h2-m2-l1 | pass | |
| h2-m2-l2 | pass | |
| h2-m2-l3 | fail | « Cinq jours, … » / « Pendant cinq minutes, cinq jours, » in the exercise and the takeaway |
| h2-m3-l1 | fail | « Elle ne pensait pas sa menace » is not French; « faire retirer les achats » reads as a refund |
| h2-m3-l2 | fail | « Aucun accord n'a besoin de marcher d'abord » (same calque) |
| h2-m3-l3 | fail | « Elle ne lui lance rien quand elle part » can read "she throws nothing at her" |
| h2-m4-l1 | fail | « Nous n'en avons trouvé aucune étude ___ » is ungrammatical; « Là-bas » in the right answer |
| h2-m4-l2 | pass | |
| h2-m4-l3 | pass | Follow the `h2-m3-l1` wording for the purchases |

No safety sentence and no fact is wrong. Every fail above is language.

## Rulings on the translator's unsure points

- **Heading.** Keep `## Get help` in English (reserved heading). Refer to it in the text as
  « Trouver de l'aide », as now. Confirmed against h1, p1 and the site.
- **The test for a feeling (`h2-m1-l2`, line 32).** It sorts every example of the lesson and of
  the checks correctly: the guess (« Je sens que ce jeu… » is a verdict), the message (« Je sens
  que tu es accro »), the figure (« Je sens que tu t'en moques »), check 1 (« je sens que »,
  « j'ai l'impression que » are verdicts; « je me sentais à l'écart » is a feeling), check 2
  (« Je sens que » in front changes nothing), and `h2-m4-l3` check 1. Keep the test. Its wording
  only needs to say where « que » appears, because « je me sens que » does not exist (see below).
- **Check 1 of `h2-m1-l2`, « je me sentais à l'écart ».** Still a feeling by the lesson's test, and
  still the only right answer. Keep it. The explanation should not claim "one word" for it (see
  below).
- **« Solution toute faite », « Efface le jeu. Voici ton budget. ».** Faithful: the pattern is the
  unasked-for plan, and the label says so better than a literal "réparer". "Delete" for an app is
  « Supprime » in everyday French; minor, see below.
- **« faire retirer les achats de mon abonnement ».** Ambiguous: a French reader can take it as
  getting the past purchases removed from the bill. The English means stopping purchases being
  charged to the contract. Write « faire bloquer les achats sur mon abonnement » (`h2-m3-l1`
  check 1 and `h2-m4-l3` line 22).
- **« horaire » for the rota.** Keep. It is understood in every French-speaking country (in
  France « planning » is more common, but it is an anglicism and less clear in Africa and Canada).

## Links to the third course (not faults; align when h3 is translated)

| File | Link text in fr | Target |
| --- | --- | --- |
| `h2-m3-l1.md` line 136 | « Agir quand une limite est accueillie par une menace » | `h3-m3-l1` |
| `h2-m3-l3.md` line 117 | « Agir quand une limite est accueillie par une menace » | `h3-m3-l1` |
| `h2-m4-l2.md` line 102 | « une leçon sur la façon de répondre à un revers » (descriptive, not a title) | `h3-m4-l1` |
| `h2-m4-l3.md` line 52 | « Cas difficiles et long terme » (course title) | the h3 course page |

The links to the first course use the French h1 titles exactly (« Savoir ce qui ne peut pas
attendre », « Décrire ce que vous voyez, sans étiquette », « Dire à une personne ce que cela vous
coûte »).

## course.yml

- (line 31, h2-m2 challenge) "Cinq jours, écoutez quelqu'un pendant cinq minutes." English: "On
  five days, listen to someone for five minutes." A bare « Cinq jours, » at the head of the
  sentence is not French. **Write:** « Sur cinq jours, écoutez quelqu'un pendant cinq minutes. »

Minor: "a look back" became « un retour en arrière » (h2-m4 summary), which sounds like a film
flashback: « et un bilan ». The h2-m3 summary and goal 5 say « qui vous engage tous les deux »:
« tous » gives the reader the masculine; « qui vous engage, vous comme l'autre personne » keeps it
open (the same in `h2-m1-l2` line 111 and `h2-m3-l2` line 77, « tous les deux »).

## h2-m1-l1

- (line 83) "Aucune discussion n'a besoin de bien se passer d'abord." English: "No talk has to go
  well first." A word-for-word calque; it reads oddly in the one rule a reader must not miss.
  **Write:** « Inutile d'attendre qu'une discussion se passe bien. »

Minor:
- (line 106) « Vous restez à la porte » reads as "you stay outside the door". **Write:** « Vous
  vous tenez dans l'encadrement de la porte et vous dites : … »
- (line 45) « Efface le jeu » for an app: « Supprime le jeu. Voici ton budget. »
- (lines 91, 96) « deux chiffres » for 0 to 10 and a count: « deux nombres » is exact, but
  « chiffres » is everyday usage and is used across the course; change all or none.
- (line 113) « Lui faire voir que c'est un problème » is clumsy: « Lui faire comprendre que c'est
  un problème. »

## h2-m1-l2

- (lines 52 and 61) "Dinner this week? It is fine if not." became « Un dîner cette semaine ? Si tu
  ne peux pas, ce n'est pas grave. » The lesson's point is a question to which "no" is an
  acceptable answer; « si tu ne peux pas » makes the refusal an inability, so Amina may only
  decline with an excuse. **Write:** « Un dîner cette semaine ? Sinon, ce n'est pas grave. » (in
  the figure and in Elena's line).
- (line 32) "The feeling is one word about you: sad, worried, lonely, angry." became « triste,
  inquiet, seul, en colère », which gives the reader the masculine. The course writes both forms
  elsewhere (« prêt ou prête », « seul ou seule »). **Write:** « Le sentiment tient en un mot sur
  vous : triste, inquiet ou inquiète, seul ou seule, en colère. »

Minor:
- (line 32) The test as written says "after « je me sens », if « que » comes next", but « je me
  sens que » does not exist. **Write:** « Testez-le. Après « je me sens », mettez un seul mot de
  ce genre. Si vous écrivez plutôt « je sens que » ou « j'ai l'impression que », c'est un verdict
  qui suit. »
- (line 104) « « À l'écart » parle de vous » drops "one word". **Write:** « « À l'écart » dit ce
  que vous ressentiez, vous, et mardi donne au fait son jour. »
- (line 14) « ce jeu compte plus pour toi que moi » can read "more for you than for me".
  **Write:** « Je sens que tu tiens plus à ce jeu qu'à moi. »
- (line 62) « Ce n'est pas toi. » for "It is not about you": « Ce n'est pas à cause de toi. »

## h2-m1-l3

Pass.

Minor: (line 58) « la facture liste ton jeu »: « liste » as a verb is
rare; « La facture arrivée lundi montre encore ton jeu » (also `h2-m1-l1` line 32: « la facture
fait apparaître les achats de Yara »).

## h2-m2-l1

Pass.

Minor:
- (line 56) "You always mean something." became « Tu veux toujours dire quelque chose. », which
  reads "you always want to say something". **Write:** « Avec toi, il y a toujours un
  sous-entendu. »
- (line 71) The French adds « le MINT (Motivational Interviewing Network of Trainers) », which
  the English does not name. True, but an addition: « Son réseau de formateurs décrit… ».

## h2-m2-l2

Pass.

Minor:
- (line 22) « le repas de famille du jour de repos de la semaine » is heavy: « C'est le repas de
  famille du jour de congé, chez leur mère. »
- (line 113) « Une question qui espère une réponse » gives the question a hope: « Une question
  dont vous espérez déjà la réponse contient un verdict… »

## h2-m2-l3

- (lines 72 and 112) "On five days, listen to one person for five minutes." / "For five minutes on
  five days, only say back and ask…" became « Cinq jours, écoutez une personne pendant cinq
  minutes. » and « Pendant cinq minutes, cinq jours, ne faites que reformuler… ». Neither reads
  as French. **Write:** « Sur cinq jours, écoutez une personne pendant cinq minutes. » and
  « Sur cinq jours, ne faites que reformuler et demander pendant cinq minutes, puis comptez vos
  propres conseils. » Same in the summary (line 4): « Sur cinq jours, écoutez quelqu'un pendant
  cinq minutes, … » and the goal (line 5): « … pendant cinq minutes, sur cinq jours, … ».

Minor: (line 62) « Un chiffre plus bas » : « Un nombre plus bas ».

## h2-m3-l1

- (line 37) "She did not mean the threat." became « Elle ne pensait pas sa menace. », which is
  not idiomatic. **Write:** « Elle ne pensait pas ce qu'elle disait. »
- (line 106, and `h2-m4-l3` line 22) "From next month I will take purchases off my contract."
  became « je ferai retirer les achats de mon abonnement », which reads as getting purchases
  refunded or deleted from the bill. **Write:** « À partir du mois prochain, je ferai bloquer les
  achats sur mon abonnement. »

Minor:
- (line 61) "Is it free of silence meant to punish?" became « Est-elle libre de tout silence
  destiné à punir ? », a calque. **Write:** « Évite-t-elle tout silence destiné à punir ? »
- (line 63) « de son ou sa partenaire, de le tenir à l'écart » switches to the masculine.
  **Write:** « le fait d'exiger les mots de passe de l'autre, de l'éloigner de ses amis et de
  contrôler son argent ».

## h2-m3-l2

- (line 117) "No agreement has to work first." became « Aucun accord n'a besoin de marcher
  d'abord. », the same calque as in `h2-m1-l1`. **Write:** « Inutile d'attendre qu'un accord
  marche. »

## h2-m3-l3

- (line 52) "She does not call after Nina." became « Elle ne lui lance rien quand elle part. »
  « Lancer » can read as throwing something at her, in a lesson where a check question is about
  broken things. **Write:** « Elle ne la rappelle pas quand elle part. »

## h2-m4-l1

- (line 80) "We found no test of them ___." became « Nous n'en avons trouvé aucune étude ___. »
  « en » and « aucune étude » do not go together. **Write:** « Nous n'avons trouvé aucune étude
  de ces savoir-faire ___. »
- (line 107, right answer of check 3) "Help matched to readiness did no better there" became
  « Là-bas, adapter l'aide au fait d'être prêt n'a pas fait mieux ». « Là-bas » points to a place,
  and « au fait d'être prêt » is clumsy. **Write:** « Dans cette revue, l'aide adaptée au moment
  où la personne est prête n'a pas fait mieux, et ses auteurs ne priveraient personne d'aide. »
- (line 119) « aucune discussion n'a besoin de bien se passer d'abord », the same calque.
  **Write:** « … pour la personne et pour vous, sans attendre qu'une discussion se passe bien. »

Minor: "review" is « synthèse » in the course and « revue » for the Cochrane review (lines 49,
106, 111). « Revue Cochrane » is the usual term; keep « synthèse » for the others and « la revue
Cochrane » for this one, both times.

## h2-m4-l2

Pass.

Minor: (line 116) « une minuterie que les deux peuvent voir »: « une minuterie que vous pouvez
voir tous les deux » (or « visible pour vous deux »).

## h2-m4-l3

Pass, with the purchase wording aligned to `h2-m3-l1`: (line 22) « il a fait bloquer les achats
sur son abonnement ».

Minor:
- (line 105) « Je prévois la prochaine discussion en dix minutes avec un arrêt » : « Je prévois
  une prochaine discussion de dix minutes, avec un arrêt, … »
- (line 34) "Seven days of doing it" became « Sept jours pour le faire » ("seven days in which to
  do it"): « Sept jours à le faire ».
