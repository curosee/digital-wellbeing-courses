# y1: French translation fixes, round 1

Applied from `reviews/y1/_language-fr-r1.md`: every **Write:** correction and every Minor point, in
the checker's wording. Cast unchanged (Léo, Inès, Dany, « le cousin aîné »). Fixed sentences under
`## Get help` untouched. No `source_hash` changed (the English did not change).

## Applied

- `course.yml`: goal « Repérer ce qui te fait te sentir moins bien, et quitter l'application quand
  c'est le cas »; challenge « écris le plan si-alors qui va avec ».
- `y1-m1-l1`: « veut te prendre ton téléphone » in the help section.
- `y1-m1-l2`: the Galla sentence turned round, « fonctions que les réseaux sociaux intègrent à leur
  conception »; « Adam décide donc s'il en achète une avant de jouer ».
- `y1-m1-l3`: « il faudrait lutter contre toutes à la fois pour t'arrêter »; « où elle avait envie
  d'ouvrir l'application chaque fois »; « C'est surtout le choix clair d'arrêter qui comptait. »
- `y1-m2-l1`: « L'autrice principale » and « l'université de cette autrice » (Lauren Hartstein);
  « L'essai n'a duré qu'une semaine, avec de jeunes adultes : il ne règle donc pas grand-chose. »;
  « En 2016, l'American Academy of Sleep Medicine… conseillait ». One error of my own fixed in the
  next sentence, so the tenses agree: « Elle ajoute » became « Elle ajoutait ».
- `y1-m2-l2`: « Tu écris ce que montrait l'écran, jamais quelque chose sur toi. » and « Écris ce que
  montrait l'écran, par exemple… »; « En 2023, l'American Psychological Association… a conseillé aux
  adolescents d'utiliser moins les réseaux sociaux pour se comparer aux autres ».
- `y1-m2-l3`: « …suffit pour demander de l'aide, sans attendre la fin des sept jours. »; « C'est le
  point de départ « ennui et tard » qu'il faut changer. »; « dans quel état elles t'ont laissé ou
  laissée » in the summary and in the lesson.
- `y1-m3-l1`: « vont mal beaucoup plus souvent »; figure label « Le cousin : les études n'ont rien
  trouvé »; « des mots pour le jour où le reproche te vise ».
- `y1-m3-l2`: « Ça paraît beaucoup. »; « a pris un autre tour » in both places.
- `y1-m3-l3`: « Ne t'attends donc pas à passer moins de temps sur ton téléphone. »; « un point de
  comparaison », « tu vois le soir le reste de ta journée à côté de lui », « …aujourd'hui : le
  soir, tu verras le reste de ton usage à côté de cette ligne. »; « dément un espoir courant ».
- `y1-m4-l1`: the help-first block now has four sentences, the fourth in the checker's wording.
  Compared step by step with the English: (1) not your fault, when something frightens you now, or
  someone threatens you or asks for pictures or money; (2) tell an adult you trust today, with the
  examples, even if told to keep it secret; (3) a second adult the same day; (4) do not answer, do
  not pay, send nothing more, delete nothing, never screenshot, never forward, never show a sexual
  picture of anyone under eighteen, yourself included. None is missing, the order is the English
  order, and « jamais » stands before each of the last three verbs. `help.first-shape` and the
  length rules pass. Also « En 2026, l'UNICEF suggère… » and « veut me prendre mon téléphone » /
  « veut te prendre ton téléphone » (plan and check question).
- `y1-m4-l3`: « Il ne sait pas lesquelles de ces minutes tu as choisies. »

## Not applied, and why

- "Do not wait" elsewhere. « sans attendre la fin des sept jours » replaces the only sentence whose
  English is "you do not need to finish the seven days first" (`y1-m2-l3`, Get help). The other
  sentences have a different English and the checker passed them: `y1-m1-l1` "you do not need to
  wait" (no seven days in that lesson) stays « tu n'as pas besoin d'attendre »; `y1-m2-l3` check
  feedback "it does not have to wait for day 7" stays « cela n'a pas à attendre le jour 7 »;
  `y1-m4-l2` "That does not wait for day seven" stays « N'attends pas le septième jour pour cela »
  (ruled right).
- « me laisse moins bien » stays as the list title in the lessons, and « ce qui te laisse moins
  bien » in the summary of `y1-m2-l2`, which names that list. The checker kept the title (it follows
  "leaves me worse") and asked for the change in the `course.yml` goal only.

## Check

`node scripts/check.mjs --course y1 --translations`: 0 errors, 0 warnings, 14 notes (all on English
source cards); nothing for `fr`.
