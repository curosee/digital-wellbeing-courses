# h1: language check fr, round 2

I checked the fixes recorded in `reviews/h1/_translation-fr-fixes-r1.md`. I started with the
safety sentences, then read each changed passage beside the English, together with the
sentences around it. `node scripts/check.mjs --course h1 --translations` reports nothing for
`fr`, and every `source_hash` matches its English file.

**Safety**

- `h1-m1-l2` still opens with `## Get help` before `## Your guess`, and the block is complete.
  Only « vous coupe de vos amis ou de votre argent » changed, and it now matches line 72 of the
  same lesson.
- In all 12 lessons, the danger sentence and the row `h` sentence are byte for byte those of
  `docs/help-wording.md`. The row `s` sentence is byte for byte in `h1-m4-l1`, `h1-m4-l2` and
  `h1-m4-l3`, and in no other lesson.
- The editor did not touch the fear lines at the top of `## Try it`. They are complete and keep
  the same pattern in all 9 exercises that have one.
- No exclamation mark, dash used as punctuation, placeholder, or letter of another language has
  appeared.

**Round 1 findings, each checked in every place it occurred**

- « laissé sans personne pour s'occuper de lui » is now in both places: the m1-l2 caption and
  m3-l1 line 71. No « sans soins » is left.
  - The shortened caption (« Un seul oui, ou un doute, suffit pour « aide aujourd'hui ». … »)
    keeps "if you are unsure, count it as a yes". It agrees with step 1 of `## Try it`
    (« Comptez « je ne sais pas » comme un oui »).
  - The verb agrees with its subject: « un oui, ou un doute, suffit ».
- "studies suggest" (m2-l2 line 26) now reads « les études laissent penser ». No « selon les
  études » is left.
- The experiment that stops, not the relationship (m2-l3 line 46): « l'exercice s'arrête là avec
  cette personne ». No « l'expérience » is left.
- "expect" (m4-l3 lines 37 and 85): « auxquels vous vous attendez » in both places.
- « n'est pas à vous de… »: m2-l1, m3-l1 and m4-l1 now all use the « ce n'est pas à vous de… »
  form, and all three are grammatical.
- « pour qu'on vous regrette » (m4-l2 line 57) now reads « pour manquer à la personne ».
- CRAFT (m3-l2 line 53): the English name is given once, without « à peu près », followed by
  « renforcement communautaire et entraînement familial ». m4-l2 says only « CRAFT ».
- « manquer le travail » is gone from all three places: m2-l2, m3-l1 and m4-l3.
- Every other round 1 finding and minor point is applied, including course.yml (« Constance »).

**The editor's own change:** « se suffit à elle-même » (m3-l2 line 98) is correct and reads
well. It removes the second « tenir debout » that I had missed.

**New problems**

Reading the corrections in context found one real problem. My own round 1 wording for m4-l3
Check yourself 5 does not say what the English says, and I give the fix below. Two of my minor
points created a repeated word; they are listed as minor.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| h1-m1-l1 | pass | None |
| h1-m1-l2 | pass | None |
| h1-m1-l3 | pass | Minor: « à table … sur la table » |
| h1-m2-l1 | pass | None |
| h1-m2-l2 | pass | None |
| h1-m2-l3 | pass | Minor: « la personne » twice in the takeaway |
| h1-m3-l1 | pass | None |
| h1-m3-l2 | pass | None |
| h1-m3-l3 | pass | None |
| h1-m4-l1 | pass | None |
| h1-m4-l2 | pass | None |
| h1-m4-l3 | fail | « Ces chiffres ne se comparent qu'aux miens » is unclear, because the numbers are already the reader's own |

## h1-m1-l3

- Minor: (line 113) "vous n'avez rien dit à table quand le téléphone est apparu sur la table".
  My round 1 wording put « table » twice in one clause. **Write:** « vous n'avez rien dit pendant
  le repas quand le téléphone est apparu sur la table ».

## h1-m2-l3

- Minor: (line 101) "Demandez qu'on vous montre une chose que la personne aime, regardez
  seulement ce que la personne choisit, et prenez « pas maintenant » comme une réponse." This
  puts « la personne » twice in one sentence. **Write:** « Demandez qu'on vous montre une chose
  que la personne aime, regardez seulement ce qu'elle choisit, et prenez « pas maintenant » comme
  une réponse. »

## h1-m4-l3

- (line 131) "Ces chiffres ne se comparent qu'aux miens : je regarde donc ce que l'inquiétude me
  coûte." English: "The numbers are mine to compare, so I look at what the worry costs me." This
  is my round 1 wording, and it does not work. The numbers already are « les miens », so the
  sentence does not say what they are compared with. The lesson means the reader's own first
  pair. **Write:** « Je ne compare ces chiffres qu'à mes premiers chiffres : je regarde donc ce
  que l'inquiétude me coûte. »
