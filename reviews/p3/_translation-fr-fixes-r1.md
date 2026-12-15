# p3: fr fixes after language check, round 1

Applied from `_language-fr-r1.md`, including the rulings on the translator's questions. Kept as ruled: « en premier » and Noah's « En premier ? » with its echo in `p3-m4-l3`, David's `tu` to his mother, « probabilité » for the Dutch study, « Qu'as-tu préféré à l'école ? », « fiche » and « cartes », and every name and person. The fixed sentences under `## Get help` were not touched (still byte for byte `docs/help-wording.md`), and the four exceptions in the exercises are unchanged.

**Safety first.** The changed sentence in the help block that opens `p3-m2-l2` (« Personne ne répond à cette personne, … ») is not a fixed sentence of `docs/help-wording.md`: checked before the edit. The block stays first, before `## Your guess`, complete, in four short sentences plus the two fixed ones. Every other lesson with the compact form of these steps already says « cette personne »: `p3-m1-l1`, `p3-m1-l3`, `p3-m2-l3` (`## Get help`) and `p3-m4-l3` (explanation of question 2).

**One term:** « robot conversationnel » for "(AI) chatbot" and « compagnon virtuel » for "AI companion" / "companion app" (« application de compagnon virtuel »), as in y2, s3 and t1, in `course.yml` and `p3-m2-l3`. « ami IA », « personnage d'IA », « outils d'IA » and « assistants d'IA » are other English words and stay. Footnote ids that contain `chatbots` are source ids and stay.

`node scripts/check.mjs --course p3 --translations`: 0 errors, 0 warnings (all languages; 5 notes on English source cards).

## Applied

- course.yml: goal « avec un robot conversationnel »; module p3-m2 summary « compagnons virtuels ».
- p3-m1-l1: no change (pass).
- p3-m1-l2: "Whatever" is « Peu importe » / « peu importe » in all four places (summary, Noah's line, the plan's **If:**, check question 2); « sous le coup de la colère » (lines 50 and 109); Minor « la veille d'un jour d'école »; Minor « Je ne redis pas mes phrases. »
- p3-m1-l3: no change (pass).
- p3-m2-l1: caption « Plusieurs choix. Des dix raisons, absentes ici : … » (200 characters); text « la peur de la police et la culpabilité ont chacune été citées par 15 % », so caption and text name the reason the same way; Minor « n'a pas fait l'objet d'une évaluation par les pairs ».
- p3-m2-l2: help block « Personne ne répond à cette personne »; "to blame" as the checker writes each: summary « n'est pas en faute », NCA sentence « n'est jamais en faute », takeaway « que ce n'est pas sa faute »; step 6 note « Ou au service de protection de l'enfance de votre pays. »
- p3-m2-l3: « robot(s) conversationnel(s) » in title, summary, goal, guess explanation, survey text, definition (« « compagnons virtuels », c'est-à-dire des robots conversationnels utilisés comme un ami »), figure alt and item, the three facts, Try it, `## Get help`; « compagnon(s) virtuel(s) » / « application(s) de compagnon virtuel » in title, guess option, lines 34, 50, 56, 60, 61; figure item restores "later": « Dans cette seule étude, cet appui ne prédisait ni inquiétude ni moral bas après » (79 characters); Minor « rendent les adolescents plus seuls » in the guess option, line 24 and, as the same wording, check question 1; Minor « alors va vers une vraie personne ».
- p3-m2-l4: no change (pass).
- p3-m3-l1: no change (pass).
- p3-m3-l2: Minor figure note « À lire ensemble avant que l'écran s'allume. »
- p3-m3-l3: no change (pass).
- p3-m4-l1: « Si les soirées nuisent à ton sommeil ou à l'école, … »; Minor « pour réviser l'examen de lundi ».
- p3-m4-l2, p3-m4-l3: no change (pass).

## Not applied, or applied with a change

- p3-m2-l3 figure `alt`: with « robots conversationnels » it reached 213 characters (limit 200). Shortened « À gauche, ce que comptent les enquêtes : » to « À gauche, les enquêtes : » (197 characters); the column title still says « Ce que comptent les enquêtes ».
- p3-m2-l2 line 36 and p3-m2-l4 line 95, Minor « Tu as bien fait de me le dire » → « Je suis content que tu me l'aies dit »: not applied. The checker calls the current line acceptable and asks for both or neither; in `p3-m2-l4` the speaker is the reader, a parent never given a gender, and « content » would give one.
