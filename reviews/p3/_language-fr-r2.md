# p3: language check fr, round 2

Checked against `_language-fr-r1.md` and the editor's record `_translation-fr-fixes-r1.md`. I read
each changed file again in full beside its English: `course.yml`, `p3-m1-l2`, `p3-m2-l1`,
`p3-m2-l2`, `p3-m2-l3`, `p3-m3-l2` and `p3-m4-l1`.

`node scripts/check.mjs --course p3 --translations`: 0 errors, 0 warnings, so no line about `fr`.

**Safety, by tool and by reading.**

- **Fixed sentences.** The two fixed sentences under `## Get help` are byte for byte those of `docs/help-wording.md`, once each, in all 13 lessons, as in the English.
- **Opening help block of `p3-m2-l2`.** It still comes first (line 10, before `## Your guess`). It holds four sentences and then the two fixed ones. Step by step against the English:
  - stay with your child, and it is not their fault;
  - « Personne ne répond à cette personne, personne ne paie et personne ne supprime rien »: "the person" is no longer narrowed;
  - no screenshot, copy, forward or showing, even if fake or made with AI;
  - report the account, and go to the police or the child-protection service of your country today.

  Every verb is present, in the English order, and each is still an instruction.
- **The four exceptions** (`p3-m1-l1`, `p3-m1-l3`, `p3-m2-l3`, `p3-m2-l4`) are word for word the same. Only the opening clause differs (« la réponse », « la conversation », « une carte »), as it does in the English.

**Round 1 findings, every place.**

- **"the person".** « cette personne » stands in every compact form of the steps (`p3-m1-l1`, `p3-m1-l3`, `p3-m2-l2`, `p3-m2-l3`, `p3-m4-l3`). « une personne qui menace » in the guess of `p3-m2-l3` translates the English "a person who threatens" and is right.
- **« coupable ».** It is gone from p3. "To blame" is « en faute » or « ce n'est pas sa faute » in the three places.
- **« culpabilité ».** The same word stands in the caption and the text of `p3-m2-l1`, and « ont chacune été citées » agrees.
- **Terms.** « robot conversationnel » and « compagnon virtuel » are used throughout `p3-m2-l3` and in `course.yml` (goal, module summary). No "chatbot" or « compagnon IA » is left. The definition (« « compagnons virtuels », c'est-à-dire des robots conversationnels utilisés comme un ami ») and the pronouns after it (« on ne peut pas compter sur lui », « leur capacité ») still agree.
- **Figure, `p3-m2-l3`.** The item has "later" again: « … cet appui ne prédisait ni inquiétude ni moral bas après », 79 characters, with "in this one study" kept.
- **"Whatever".** « peu importe » is in the four places of `p3-m1-l2`. « sous le coup de la colère » is in both places.
- **`p3-m4-l1`.** « nuisent à ton sommeil ou à l'école » and « l'examen de lundi ».
- **Right answers.** Every right answer still follows from its lesson.

**The two open points.**

- **Shortened alt text, `p3-m2-l3`, 197 characters.** English: "Left, what surveys count, how many teenagers use chatbots, why, and how the talks feel." French: « À gauche, les enquêtes : combien d'adolescents utilisent des robots conversationnels, pourquoi, et leur ressenti. » After the colon, the list still reads as what the surveys count. The column title says it in full, and nothing of fact is lost. Accept.
- **« Tu as bien fait de me le dire ».** Accept. In `p3-m2-l4` the parent speaks, and « content » would give the parent a gender. « Tu as bien fait de me le dire » keeps the meaning that matters: telling was right, and nobody is in trouble. A gender-free wording closer to "glad" exists, « C'est bien que tu me l'aies dit. », but it is optional. If used, use it in both `p3-m2-l2` (line 36) and `p3-m2-l4` (line 95).

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| p3-m1-l1 | pass | |
| p3-m1-l2 | pass | |
| p3-m1-l3 | pass | |
| p3-m2-l1 | pass | |
| p3-m2-l2 | pass | |
| p3-m2-l3 | pass | |
| p3-m2-l4 | pass | |
| p3-m3-l1 | pass | |
| p3-m3-l2 | pass | |
| p3-m3-l3 | pass | |
| p3-m4-l1 | pass | |
| p3-m4-l2 | pass | |
| p3-m4-l3 | pass | |

No open problem.
