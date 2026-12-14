# h3: French translation, fixes after language check r1

Source: `reviews/h3/_language-fr-r1.md`. Files touched: 8 lessons in `translations/fr/h3/lessons/`
(`h3-m1-l1`, `h3-m1-l2`, `h3-m1-l3`, `h3-m2-l1`, `h3-m2-l3`, `h3-m3-l1`, `h3-m4-l1`, `h3-m4-l2`).
`course.yml`, `h3-m2-l2`, `h3-m3-l2`, `h3-m3-l3` and `h3-m4-l3` unchanged. Rulings kept as
written: « compagnon » for Omar, « ma cousine » / « sa cousine », `vous` between Nadia and her
mother-in-law, Youssef for Karim, « NIMH » in the caption. No name and no person changed. No fixed
sentence under `## Get help` touched; the fear line is unchanged everywhere.

## Applied, by lesson

- h3-m3-l1 (safety first): the five steps now read the same, in the same order, in every place:
  « poser la question, rester, aider à garder la personne en sécurité, demander de l'aide, garder
  le contact », and « reposer la question » for "ask again". Changed with the checker's words: alt
  (195 characters), caption (172), labels « Poser directement la question du suicide », « Aider à
  garder la personne en sécurité », « Reposer la question, et garder le contact », the NIMH sentence
  (line 74), the `**Then:**` line (« j'aide à la garder en sécurité »). Label « Demander de l'aide
  aujourd'hui, ne rien décider sur l'argent » kept, as the checker rules. Line 82: « Attendez, pour
  la fixer, d'avoir fait un plan pour votre sécurité avec l'aide d'une ligne d'écoute ou d'un
  médecin. » (instruction, completed sense, "or a doctor" kept). Minor: « de là-bas » → « depuis ce
  lieu » in lines 12, 82 and 124, and also in the `**If that fails:**` line (« j'appelle depuis ce
  lieu »), the same wording; « Ma question porte sur toi. »
- h3-m1-l1: « je lui dis ce qui pèse sur moi »; « dont des médicaments »; Minor: « Nous avons dressé
  nous-mêmes la liste des autres. », « ne fait pas pression sur vous ».
- h3-m1-l2: « **If that fails:** j'ai argumenté, ou j'ai menacé. » Minor: « pour une confrontation
  avec un adulte », « tu as dormi pendant tout le repas de ton cousin », « n'engagez pas cette
  discussion ».
- h3-m1-l3: Minor « quelle aide existe pour moi ».
- h3-m2-l1: Minor « ne donne de règle absolue ».
- h3-m2-l3: Minor « et la compagnie se décide à deux ».
- h3-m4-l1: « et oublier laisse en place le mot « jamais » ».
- h3-m4-l2: Minor « À avoir la paix, en ne disant plus ce qui va mal. », « Il a aidé Mila pour sa
  lecture. »

## Help sections

Only the opening `## Get help` block of `h3-m3-l1` changed, in its fourth sentence (« appelez à
l'aide depuis ce lieu »), which is not a fixed sentence. The block keeps its place, its four short
sentences and its order, then the two fixed sentences byte for byte. Its first sentence
(« demandez-lui : « Est-ce que tu penses à mettre fin à ta vie ? » ») quotes the question itself, so
it cannot be read as "ask for help", and was not changed. No other help section changed.

## "The last lesson"

Already right, no change: « la leçon précédente » in `h3-m1-l2` (line 12), `h3-m2-l2` (24),
`h3-m3-l2` (26), `h3-m3-l3` (24, 70, 115), `h3-m4-l2` (24), each pointing to the lesson just
before; « la dernière leçon du cours » in `h3-m1-l1` (91), which points to `h3-m4-l3`. `h3-m4-l2`
line 72 « La leçon suivante est la dernière. » ("The next lesson is the last one") names the final
lesson and cannot be read as the previous one: kept.

## Not applied

- course.yml goal 5 and h3-m2-l2 Minor points (« de l'argent », « parent âgé », the FTC gloss): the
  checker asks for no change.

Nothing else was left out. Checked, not changed: « Je porte tout » (the `from` end of the scale in
`h3-m4-l3`) reads as carrying beside « Plus aucun contact », and the checker passed it.

`node scripts/check.mjs --course h3 --translations`: no error and no warning for `fr` (the 7 errors
are in `translations/fa/h3/`).
