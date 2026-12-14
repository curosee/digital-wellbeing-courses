# t1: language check fr, round 2

Checked against `_language-fr-r1.md` and `_translation-fr-fixes-r1.md`. Every lesson was read again beside its English file. `node scripts/check.mjs --course t1 --translations`: no line about `fr`.

Checked with a tool:
- **Fixed sentences.** The danger sentence and the teacher's sentence about a pupil are in all 15 lessons. The `h` sentence is in t1-m2-l1, and the `s` sentence is in t1-m4-l2, t1-m4-l3 and t1-m4-l4. All match `docs/help-wording.md` byte for byte, in the same lessons as the English.
- **Help first.** `## Get help` opens t1-m4-l1, complete and unchanged, and opens no other lesson.
- **Old wordings gone.** None of the round 1 wordings is left: « Quelle est une chose », « un coût qui », « après les heures », « trimestre », « dissertation », « cartable », « debout », « C'est bien que », « devriez rompre », « attend 8 h », « mécontent », « sans la veille », « retenir les conseils », « séquence », « grande récréation ».

**Every round 1 finding is resolved, in every place it occurred.** The editor kept « chez son enfant » in t1-m2-l1, and that is right: the English says "the child's".

**Safety.** The three passages on a sexual image of a pupil carry every verb of the English and add nothing:
- t1-m1-l3, line 109: look, copy, forward, keep, show, delete, ask to delete, tell at once.
- t1-m3-l1, line 108: the same verbs, plus "do not ask to see it", and "the same day, or at once for an image".
- t1-m4-l1, line 68: view, copy, share, save, never ask a child to share, do not delete, do not ask the pupil to delete, report at once, also when seen by accident, do not contact the sender.

**Doctor rule** (t1-m1-l1, t1-m2-l1, t1-m3-l3): each sentence is complete, with all four areas, and puts no condition of frequency before asking the doctor.

**« devoir ».** The noun never sits beside the verb *devoir* in the same sentence, and it nowhere reads as "duty".

**Figure in t1-m4-l1.** The label is 40 characters and the note 78, both within the limits.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| t1-m1-l1 | fail | Gender agreement broken by the fix: « deux moyens… La première… La seconde » |
| t1-m1-l2 | pass | |
| t1-m1-l3 | pass | |
| t1-m2-l1 | pass | |
| t1-m2-l2 | pass | |
| t1-m2-l3 | pass | |
| t1-m2-l4 | pass | |
| t1-m3-l1 | pass | |
| t1-m3-l2 | fail | The study's exam essays have become « devoirs » (school homework) |
| t1-m3-l3 | pass | |
| t1-m3-l4 | pass | |
| t1-m4-l1 | pass | |
| t1-m4-l2 | pass | |
| t1-m4-l3 | pass | |
| t1-m4-l4 | fail | The same study, again called « devoirs » |

## t1-m1-l1
- (line 53) « Pour toucher ces adultes, vous avez deux moyens qu'aucun programme n'a. La première est une feuille qui part à la maison avec chaque élève le même jour. La seconde est un court échange avec un parent qui vous connaît. » « moyens » is masculine. The two following sentences still agree with the old « façons ». **Write:** « Pour toucher ces adultes, vous avez deux moyens qu'aucun programme n'a. Le premier est une feuille qui part à la maison avec chaque élève le même jour. Le second est un court échange avec un parent qui vous connaît. »

## t1-m3-l2
- (line 42) « sept outils ont lu 91 devoirs écrits en anglais par des personnes dont c'était la deuxième langue. En moyenne, ils ont classé 61 % de ces devoirs comme écrits par une IA. Les devoirs d'élèves d'environ 13 ans aux États-Unis ont été classés correctement. » English: "91 essays that people had written in English as their second language… Essays by pupils of about 13". The card `liang-2023` describes TOEFL exam essays by adults, not homework, and says the test "tested essays, not real classroom accusations". « devoirs » adds a school setting that the study did not have. « devoir » stays right for Adam's pupils. **Write:** « sept outils ont lu 91 rédactions écrites en anglais par des personnes dont c'était la deuxième langue. En moyenne, ils ont classé 61 % de ces rédactions comme écrites par une IA. Les rédactions d'élèves d'environ 13 ans aux États-Unis ont été classées correctement. »
- (line 91) « des outils de détection ont signalé à tort plus de la moitié des devoirs de personnes qui écrivaient dans une deuxième langue. » This is the same study. **Write:** « des outils de détection ont signalé à tort plus de la moitié des rédactions de personnes qui écrivaient dans une deuxième langue. »

## t1-m4-l4
- (line 89) « des outils ont signalé à tort plus de la moitié des devoirs de personnes qui écrivaient dans une deuxième langue. » This is the same study as in t1-m3-l2. **Write:** « des outils ont signalé à tort plus de la moitié des rédactions de personnes qui écrivaient dans une deuxième langue. » The colleague's « chaque devoir » (line 84) stays.
