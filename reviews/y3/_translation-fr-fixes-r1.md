# y3: French fixes after the language check, round 1

Applied from `reviews/y3/_language-fr-r1.md`. Only `translations/fr/y3/lessons/` changed (`course.yml` needed nothing). The fixed sentences under `## Get help` are untouched: the danger and friend sentences are still in the same twelve and five lessons, byte for byte (`grep -x -F`), and no `##` heading moved, so the five help-first blocks stay first and complete.

`node scripts/check.mjs --course y3 --translations`: no error and no warning for `fr` (the remaining 11 errors are all for `fa`).

## Applied, by lesson

- **Course-wide, school counsellor (16 places):** « la conseillère ou le conseiller de l'école » → « une personne de l'école chargée d'écouter les élèves », in `y3-m1-l2`, `y3-m2-l1`, `y3-m2-l2`, `y3-m2-l3`, `y3-m3-l1`, `y3-m3-l2` (4), `y3-m3-l3`, `y3-m4-l2`, `y3-m4-l3` (4). In `y3-m4-l3` line 46 the checker's whole sentence (« …et la personne de l'école chargée d'écouter les élèves, qu'elle a ajoutée après le message de Nour. »).
- **y3-m1-l1:** line 90 « dans la dernière leçon » → « dans la dernière leçon du cours » (the English means `y3-m4-l3`, where both counts are taken again).
- **y3-m1-l2:** « Que quelqu'un lui plaise n'est pas une faute, et cette demande ne vient pas d'elle. »; counsellor; Minor: « Pardon. J'ai répondu trop vite. », « ou d'en parler à d'autres ».
- **y3-m1-l3:** line 102 « comme l'a dit la leçon précédente » (safety).
- **y3-m2-l1:** counsellor; Minor caption, see below for the wording.
- **y3-m2-l2:** figure "Report" note gets its verb back; figure "Keep proof" note made French; « aucun test qui ait vérifié si… »; counsellor. The whole screenshot rule (help block, « Une exception pour les preuves », figure, « Pas de riposte », questions 1 and 2) re-read against the English: every part present, same force, nothing added.
- **y3-m2-l3:** « Quelqu'un de ma classe de l'an dernier »; « Dans la leçon précédente »; counsellor. « Mon cousin » kept (ruling).
- **y3-m3-l1:** « …ou gardé le silence. »; « Dans le module précédent »; « avec de la fatigue et de l'agacement »; caption « …n'a testé cela entre amis. »; counsellor.
- **y3-m3-l2:** « Dans la leçon précédente »; alt « qui plaît à l'ami ou à l'amie »; counsellor (4).
- **y3-m3-l3:** `## Get help` « La leçon précédente te donne les mots. » (safety); « L'étape est celle de la leçon précédente »; link text « [la leçon précédente] »; counsellor. « Un ami » ×3 kept (ruling).
- **y3-m4-l1:** « « C'est ma paresse » est un verdict… »; caption « …ces deux valeurs du milieu… »; « des progrès pour le sommeil et le stress ».
- **y3-m4-l2:** « Dans la leçon précédente »; « avec le son activé »; counsellor.
- **y3-m4-l3:** question 2 « la personne dit devant les autres qu'on s'ennuie avec toi. »; question 3 « Ton cousin aîné »; counsellor (4, line 46 as above).

## Every « dernier / dernière » that points to a lesson or module

| Place | English | Points to | Now |
| --- | --- | --- | --- |
| `y3-m1-l1` 90 | in the last lesson | `y3-m4-l3`, final lesson | « dans la dernière leçon du cours » |
| `y3-m1-l3` 102 | as the last lesson said | `y3-m1-l2` | « la leçon précédente » |
| `y3-m2-l3` 12 | In the last lesson | `y3-m2-l2` | « Dans la leçon précédente » |
| `y3-m3-l1` 12 | In the last module | module 2 | « Dans le module précédent » |
| `y3-m3-l2` 22 | In the last lesson | `y3-m3-l1` | « Dans la leçon précédente » |
| `y3-m3-l3` 50 | [the last lesson] (link) | `y3-m3-l2` | « [la leçon précédente] » |
| `y3-m3-l3` 69 | The last module | module 4, final module | « Le dernier module du cours » (not in the checker's file: same ambiguity, named error) |
| `y3-m3-l3` 111 | the last lesson | `y3-m3-l2` | « la leçon précédente » |
| `y3-m3-l3` 119 (`## Get help`) | The last lesson has the words | `y3-m3-l2` | « La leçon précédente » |
| `y3-m4-l2` 12 | In the last lesson | `y3-m4-l1` | « Dans la leçon précédente » |

Other « dernier » in the course mean "last day", "last week", "these last weeks" or "the last line" and stay.

## Changed from the checker's wording, and why

- **y3-m2-l2, "Keep proof" note:** the checker's « Pas d'image sexuelle dans la discussion ? Alors fais une capture d'écran des mots et de la date. » is 96 characters; a step note allows 80. Written: « Discussion sans image sexuelle ? Fais une capture des mots et de la date. » (73): it keeps the condition "in the chat", the verb and both objects; « une capture » is the usual short form of « capture d'écran ».
- **y3-m2-l2, "Report" note:** the checker's sentence is 89 characters. Written: « Utilise le bouton de signalement de l'appli, sur les messages ou la discussion. » (79; « appli » is used across the French courses).
- **y3-m2-l1 caption:** « Les heures sont celles d'Adam. » brought the caption to 201 characters (limit 200). Written: « Ce sont les heures d'Adam. », same meaning.
- **y3-m4-l1 caption:** « ces deux valeurs du milieu » brought the caption to 209. Shortened the first sentence: « chez des adultes commençant un petit geste sain » (English: "in adults who started a small healthy action").

## Not applied

- **y3-m3-l2, scale label « Tu écoutes et tu redemandes »:** « Mauvaise semaine. Tu écoutes et tu redemandes » is 45 characters, and the shortest form with "and" (« …Tu écoutes et redemandes ») is 42; a point label allows 40. The label stays « Mauvaise semaine. Tu écoutes, redemandes » (40), as the checker allowed ("if the label length allows").
