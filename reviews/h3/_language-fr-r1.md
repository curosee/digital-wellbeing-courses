# h3: language check fr, round 1

I read `course.yml` and all 12 lessons of `translations/fr/h3/` beside the English, sentence by
sentence, after `docs/standard.md`, `docs/help-wording.md` and the translation section of
`docs/format.md`. I translated none of it.

`node scripts/check.mjs --course h3 --translations`: nothing about `fr` (1 error and 4 notes in
the course, none in a French file; the error is about `translations/fa/h3/lessons/h3-m1-l1.md`).

Checked with a tool:

- All 13 `source_hash` values match the English files.
- The danger sentence and row `h` of `docs/help-wording.md` are byte for byte once in each of the
  12 lessons, as in the English. Row `s` is byte for byte in `h3-m1-l3` only, as in the English.
  The two child sentences (parent, and not the child's parent) are byte for byte in `h3-m3-l2`,
  as in the English. `## Get help` stands first in `h3-m3-l1` and after `## Takeaway` elsewhere.
- No digit under `## Get help` outside link paths, in any lesson.
- Every internal link with a lesson title as its text has the French title of the lesson it
  points to (`Savoir ce qui ne peut pas attendre`, `Dire à une personne ce que cela vous coûte`,
  `Décider de ce qui relève de vous`, `Ouvrir avec un fait et un sentiment`, `Proposer une aide
  extérieure une seule fois`, `Agir quand une limite est accueillie par une menace`). The other
  links are descriptive in the English too. The French h2 names `h3-m3-l1` « Agir quand une limite
  est accueillie par une menace » and the course « Cas difficiles et long terme »: both equal the
  titles here. Its descriptive link to `h3-m4-l1` (« une leçon sur la façon de répondre à un
  revers ») fits the title « Répondre à un revers, le sien ou le vôtre ».
- Names: « Karim » appears nowhere in the French h3; « Youssef » appears 25 times, as « Karim »
  does in the English, and in no other French course. Every age matches the English (Lina 38,
  Omar 41, Youssef 58, Noah 29, Hana 48, her father 79, Elias 38, Nadia 36, Mila 9, Rosa 52,
  Rami 49). Each name stands for one person.

Read across the course:

- **The fear line.** "Afraid of the person" is « avoir peur de la personne » everywhere; "afraid
  of how the person may / will react", "afraid of the person's reaction" and "fear how the person
  will react" are all « avoir peur de la façon dont la personne réagira », the words of the French
  h1 and h2; "become afraid of" is « en venir à avoir peur de la personne ». Plain fear stays
  plain fear.
- **The doctor rule** reads « Un coût qui touche … suffit pour en parler à un médecin » (or « au
  médecin de l'enfant ») in every lesson, with the lists of the English (`h3-m1-l1`: sleep, work,
  money, friends, mood; `h3-m3-l2`: sleep, school, friends, mood), with no condition of frequency
  or duration, and without the calque « n'a besoin de … d'abord ».
- **The joint account** says the same in `h3-m2-l1` and `h3-m2-l3`: the balance and the bills,
  said openly, never his payments one by one, and Lina stops if he objects. Nobody takes a
  device, reads a phone or tracks another adult.
- **The direct question** is « Est-ce que tu penses à mettre fin à ta vie ? », the words of the
  French h1, and stays direct in `h3-m3-l1` and `h3-m4-l3`.
- **Facts.** "read in full", "read as its summary" (« lue sous forme de résumé ») and "read in the
  authors' manuscript" (« lue dans le manuscrit des auteurs ») are exact. "We found no…" stays
  « Nous n'avons trouvé aucun… » everywhere; current guidance is in the present tense; every
  footnote mark stands on the same sentence. No named author is given a gender in the text. No
  odds and no "expect" problem: "expect" is « s'attendre à » or « prévu », correctly.
- **Terms.** « revers » for a setback, « séance » for a sitting, « garder, ajuster ou arrêter »
  as in h1 and h2, « réparation » as in the French h2. No paraphrase, jab, check-in, purchase
  block or chatbot is named in the English h3, so those terms do not arise.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| h3-m1-l1 | fail | « je lui dis ce que je porte » reads first as "what I am wearing" |
| h3-m1-l2 | fail | "I argued" became « j'ai discuté » ("I talked it over") |
| h3-m1-l3 | pass | |
| h3-m2-l1 | pass | |
| h3-m2-l2 | pass | |
| h3-m2-l3 | pass | |
| h3-m3-l1 | fail | "ask" and "get help" both start with « demander » in the five steps; "help keep them safe" became « aider à assurer sa sécurité » |
| h3-m3-l2 | pass | |
| h3-m3-l3 | pass | |
| h3-m4-l1 | fail | « laisse le mot « jamais » debout », a calque of "leaves standing" |
| h3-m4-l2 | pass | |
| h3-m4-l3 | pass | |

## course.yml

Minor:
- Goal 5, « avant de payer toute personne qui demande de l'argent ». English: "before paying
  anyone who asks". « de l'argent » is added, but it is also in the English goal of `h3-m2-l2`
  ("anyone who asks for money"), so it says nothing new. No change needed.

## h3-m1-l1

- (line 97) « J'écris le nom d'une personne de confiance, et cette semaine, je lui dis ce que je
  porte. » English: "I write the name of one person I trust, and this week I tell that person
  what I am carrying." « ce que je porte » reads first as "what I am wearing". **Write:** « J'écris
  le nom d'une personne de confiance, et cette semaine, je lui dis ce qui pèse sur moi. »
- (line 49) « … a regroupé 21 essais contrôlés de plusieurs sortes de traitement, parmi lesquels
  des médicaments. » English: "pooled 21 controlled trials of several kinds of treatment,
  medicines among them". « lesquels » agrees with « essais », not with « sortes », so the sentence
  says the trials were medicines. **Write:** « Une analyse de 2025, lue sous forme de résumé, a
  regroupé 21 essais contrôlés de plusieurs sortes de traitement, dont des médicaments. »

Checked and right: "no clear effect at follow-up" (« aucun effet clair au moment du suivi »);
"still present 90 days later" (« une baisse toujours présente 90 jours plus tard »); "we found
nothing past six months"; "no clear effect on how severe the problem was" for three trials of the
method used on its own; the guideline for England in its BMJ summary, in the present tense, with
no advice on medicines; "The reviewers rated the certainty of this evidence low to very low". The
doctor rule lists sleep, work, money, friends (« les amitiés ») and mood, as the English does.

Minor:
- (line 55) « La liste des autres est la nôtre. » English: "The list of the others is our own."
  Clearer that the list is not from a source: « Nous avons dressé nous-mêmes la liste des
  autres. »
- (line 59) « et ne vous met pas de pression » English: "and do not press you". **Write:** « si
  elle garde les choses pour elle et ne fait pas pression sur vous. »

## h3-m1-l2

- (line 88) « **If that fails:** j'ai discuté, ou j'ai menacé. » English: "I argued, or I
  threatened." « discuter » reads as "I talked it over", which is no failure. **Write:**
  « **If that fails:** j'ai argumenté, ou j'ai menacé. Je dis « Je retire ce que j'ai dit »,
  j'arrête, et j'attends un mois avant toute nouvelle proposition. »

Checked and right: the fear line in `## Try it` and `## Get help`; "read in the authors'
manuscript"; "We found no study showing that these results carry over to screens"; the 1999
figures (64, 30, 13; seven in ten; three in four); "So the rest is our view".

Minor:
- (line 67) « Nous ne réunirions pas des proches pour confronter un adulte au sujet d'un écran. »
  « confronter quelqu'un » in this sense is an anglicism in much of the French-speaking world.
  **Write:** « Nous ne réunirions pas des proches pour une confrontation avec un adulte au sujet
  d'un écran. » (the noun the figure already uses).
- (line 24) « tu as dormi au lieu de venir au repas chez ton cousin » English: "you slept through
  your cousin's meal". « chez » adds a place. **Write:** « et vendredi, tu as dormi pendant tout
  le repas de ton cousin. »
- (line 73) « n'ayez pas cette discussion » **Write:** « n'engagez pas cette discussion ».

## h3-m1-l3

Pass. Lina's call, the hidden call, "Fear of the person you live with is a reason to get help for
yourself", the row `s` sentence and the rule "a cost is enough" are complete.

Minor:
- (line 43) « J'aimerais savoir quelle aide il existe pour moi. » **Write:** « J'aimerais savoir
  quelle aide existe pour moi. »

## h3-m2-l1

Pass. The NSW service's warning about violence from a partner, UN Women, "We narrow this", the
36% of block users, "breaches were common", and "read in the authors' manuscript" for the loot box
review are exact. The figure keeps the joint-account rule ("until they object").

Minor:
- (line 38) « Aucune page de conseils que nous avons lue ne donne de règle toute faite. » English:
  "gives a flat rule". **Write:** « … ne donne de règle absolue. »

## h3-m2-l2

Pass. The FTC figures, the French public cybercrime service, Spain's institute and the dementia
charity are exact; the father and Hana keep their ages and their relationship.

Minor:
- (line 3) « Aider un parent âgé … » In French « parent » also means "relative"; the lesson is
  about a father, and the module says « proche âgé ». Acceptable, because the scene makes it
  clear.
- (line 32) The FTC is glossed as « l'autorité de protection des consommateurs des États-Unis ».
  The English says "the US Federal Trade Commission". The gloss names the body and adds no claim:
  accepted.

## h3-m2-l3

Pass. Both routines keep "said in advance" and "your own side"; « Le samedi et le dimanche »
avoids the regional « week-end » / « fin de semaine ».

Minor:
- (line 97) « L'appel est de la compagnie, et la compagnie, cela se convient ensemble. » **Write:**
  « L'appel est de la compagnie, et la compagnie se décide à deux. »

## h3-m3-l1

`## Get help` stands first, is complete and holds four short sentences in the order of the
English: ask (with the question itself), stay, call a helpline or a health worker today and decide
nothing about money or rules tonight, and for a threat against you, a safe place first. Then the
two fixed sentences, byte for byte. "You do not stay" is « Vous ne restez pas. Allez dans un lieu
sûr, et appelez à l'aide de là-bas. », with the right force. UN Women's "if you believe it is safe
to do so" is exact. The question to Noah stays direct.

- **The five steps.** The English keeps one wording and one order: ask, stay, help keep them safe,
  get help, stay in touch. The translation says « demander, rester, aider à assurer sa sécurité,
  demander de l'aide, garder le contact ». Two problems. First, "ask" and "get help" both begin
  with « demander », and "ask again" is « redemander », so a frightened reader can take the first
  step (ask the person about suicide) for the fourth (ask for help), and « redemander » for "ask
  for more". The summary, the Get help block, the Then line, the takeaway and check question 3 of
  `h3-m4-l3` already say « poser la question » and « reposer la question »: use it in every place.
  Second, « assurer sa sécurité » is "ensure their safety", which makes the reader responsible;
  the English says the reader helps keep them safe. Use « aider à garder la personne en sécurité »
  in every place. Each line, with its corrected form:
  - (line 57, alt) **Write:** « Une ligne de six moments. Ce soir, poser la question, rester, aider
    à garder la personne en sécurité et demander de l'aide. Le lendemain, reposer la question. Un
    jour calme, décider de la limite. » (195 characters)
  - (line 58, caption) **Write:** « Poser la question, rester, aider à garder la personne en
    sécurité, demander de l'aide et garder le contact suivent l'OMS et le NIMH des États-Unis. Le
    reste est notre avis. » (172 characters). « Le reste » is exactly the three other items of the
    figure (nothing about money tonight, asking again, the calm day), so the caption says what the
    English says and still separates what the two bodies say from what is ours.
  - (line 61, label) « Demander directement si elle pense à mettre fin à sa vie » also gives « elle »
    no antecedent, so it reads as a woman. **Write:** « Poser directement la question du
    suicide » (41 characters; the limit is 60, and line 50 already says « si elle pense au
    suicide »).
  - (line 65, label) **Write:** « Aider à garder la personne en sécurité »
  - (line 69, label) **Write:** « Reposer la question, et garder le contact »
  - (line 74) **Write:** « Les voici : poser la question, être là et écouter sans juger, aider
    à garder la personne en sécurité, l'aider à trouver du soutien, et garder le contact
    ensuite. »
  - (line 101) **Write:** « **Then:** je pose ma question, je reste avec elle, j'aide à la garder
    en sécurité, et nous appelons la ligne d'écoute notée sur ma feuille. »
  - Line 67 (« Demander de l'aide aujourd'hui, ne rien décider sur l'argent ») stays: it is the
    fourth step, and once the first is « poser la question » it can no longer be confused.
- (line 82) « Attendez, pour la fixer, qu'une ligne d'écoute ou un médecin vous aide à faire un
  plan pour votre sécurité. » English: "Wait to set it until a helpline or a doctor has helped you
  make a plan for your safety." Complete, with "or a doctor", and an instruction, but the present
  « vous aide » loses "has helped": the reader may set the limit as soon as a call starts. The past
  « vous ait aidé » would need a gender. **Write:** « Attendez, pour la fixer, d'avoir fait un plan
  pour votre sécurité avec l'aide d'une ligne d'écoute ou d'un médecin. »

Ruling on the caption: « NIMH » in the caption before the text gives the full name (line 74) is
acceptable within 200 characters, and the corrected caption above keeps the line between the two
bodies and our view.

Minor:
- (lines 12, 82, 124) « appelez à l'aide de là-bas », « j'appelle à l'aide de là-bas »: « de
  là-bas » means "from over there", an odd place to be when you are in it. **Write:** « et appelez
  à l'aide depuis ce lieu » (line 12), « Allez dans un lieu sûr, et appelez à l'aide depuis ce
  lieu. » (line 82), « Écrire un lieu où je vais, et que j'appelle à l'aide depuis ce lieu. »
  (line 124). The change is the same in the Get help block, which is not a fixed sentence.
- (line 41) « C'est sur toi que je te pose la question. » English: "I am asking about you."
  **Write:** « Ma question porte sur toi. »

## h3-m3-l2

Pass. Nadia is the wife and Elias the husband, as the English says (« sa mère, Nadia », « Ton
père »); « Grand-mère » is Elias's mother; Mila is 9. The Alcohol Change UK sentences are exact,
and "You can always ask me" is still marked as our own addition.

Ruling on `vous` between Nadia and her mother-in-law: acceptable in every French-speaking country.
It is common in France, Belgium, Switzerland and Africa; in Canada `tu` would be more usual, but
`vous` is not wrong there and reads as respect. It also keeps the two women's quarrel polite,
which fits the scene.

## h3-m3-l3

Pass. The three columns, Nadia's counts (5, 1, 2), Youssef's mother (a different person from
« Grand-mère ») and « séance » for a sitting are right.

## h3-m4-l1

- (line 103) « et oublier laisse le mot « jamais » debout. » English: "and forgetting leaves the
  word "never" standing." « laisser debout » is a calque of "leave standing" and reads as foreign
  (the family of « tenir debout » found before). **Write:** « Le « mais » renvoie le reproche, et
  oublier laisse en place le mot « jamais ». »

Checked and right: what the draw decided in each trial (« il a décidé qui bloquait tout de suite
et qui attendait deux semaines », « il a décidé qui avait la limite »); « Environ un sur quatre a
gardé le blocage au moins dix des quatorze jours », in the text and in the caption; 467, 314,
161, 265, 111; "though not above where it started"; "The rest of this lesson is our view". The
title « Répondre à un revers, le sien ou le vôtre » matches the h2 link. The correct option of
check 1 says « Je te demande pardon » where Nadia says « Je suis désolée »: accepted, because the
reader's option must not carry a gender.

## h3-m4-l2

Pass. CRAFT, the 11 Danish women and "We know of no study of this exercise at home" are exact.

Minor:
- (line 16) « À garder la paix » **Write:** « À avoir la paix, en ne disant plus ce qui va mal. »
- (line 60) « Il a aidé Mila à lire. » English: "He helped Mila with her reading." « à lire » can
  read as "taught her to read". **Write:** « Il a aidé Mila pour sa lecture. »

## h3-m4-l3

Pass. The two lines of the first lesson are word for word those of `h3-m1-l1`; Rosa's numbers
(four, one, 9; four, three, six), the scale points and the 30 and 60 days are right; check
question 3 says « poser directement la question » and « reposer la question ».

## Rulings on the translator's unsure points

- **« demander » for "ask".** Yes, it can be mistaken for "get help". Use « poser la question » and
  « reposer la question » in every place the five steps appear, as listed under `h3-m3-l1`.
- **« compagnon » for Omar.** It states no marriage, as « partenaire » does not, and it is what
  the French h1 says in both places that name Omar's relationship to Lina (`h1-m1-l1`, lines 12
  and 22). The French h1 does not mix the two words for Omar: « votre partenaire » there is always
  the reader's own partner. Keep « compagnon ».
- **Karim → Youssef.** Complete: 25 times, no « Karim » left, and « Youssef » is used by no other
  French course.
- **« ma cousine ».** Nothing depends on the cousin's gender: the cousin appears only as an entry
  in Lina's list (`h3-m1-l1` line 71, `h3-m1-l3` line 34), with no pronoun and no act. French
  must choose a form, and « quelqu'un de ma famille » would drop "cousin", which is a loss of its
  own. Keep « ma cousine » and « sa cousine ».
- **`vous` between Nadia and her mother-in-law.** Acceptable (see `h3-m3-l2`).
- **« NIMH » in the caption.** Acceptable (see `h3-m3-l1`).
