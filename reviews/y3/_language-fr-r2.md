# y3: language check fr, round 2

Checked against `reviews/y3/_language-fr-r1.md` and the editor's record `reviews/y3/_translation-fr-fixes-r1.md`. I read each of the twelve lessons again as a new text, beside the English. `course.yml` has not changed since round 1, when it passed.

`node scripts/check.mjs --course y3 --translations`: no line about `fr`. The 11 errors are all for `fa`, and the 3 notes are about English source cards.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None (unchanged) |
| y3-m1-l1 | pass | None |
| y3-m1-l2 | pass | None |
| y3-m1-l3 | pass | None |
| y3-m2-l1 | pass | None |
| y3-m2-l2 | pass | Minor only |
| y3-m2-l3 | pass | None |
| y3-m3-l1 | pass | None |
| y3-m3-l2 | pass | Minor only (scale label) |
| y3-m3-l3 | pass | None |
| y3-m4-l1 | pass | None |
| y3-m4-l2 | pass | None |
| y3-m4-l3 | pass | Minor only |

## Safety

- **Help-first blocks** (`y3-m1-l1`, `y3-m1-l2`, `y3-m1-l3`, `y3-m2-l2`, `y3-m3-l2`): all five still come first, before the guess, and each still has every step of the English in the English order. Only `y3-m3-l2` changed, and the only change is the counsellor wording.
- **Fixed sentences**: the danger, teen and friend sentences are identical byte for byte to `docs/help-wording.md` (`grep -x -F`). They appear in the same lessons (12, 12 and 5), in the same order as the English, and under headings in the same order as the English in every lesson. No digit appears under `## Get help` outside link paths.
- **Screenshot rule**: `y3-m1-l1` is unchanged (line 58): every part is present, in place, with the English force. In `y3-m2-l2`, the "Keep proof" note of the figure (« Discussion sans image sexuelle ? Fais une capture des mots et de la date. ») keeps the condition, the verb and both objects of "No sexual picture in the chat? Then screenshot the words and the date." It is no stronger and no weaker than the English, and it does not contradict « Une exception pour les preuves » (line 44). The "Report" note (« Utilise le bouton de signalement de l'appli, sur les messages ou la discussion. ») has its verb back. « appli » is already used in the French p2 and p3.
- Each right answer still follows from its lesson, including `y3-m4-l3` questions 2 and 3 after the rewording.

## Round 1 findings: all resolved, in every place

- School counsellor: 16 of 16 places now say « une personne de l'école chargée d'écouter les élèves ». No « conseillère ou le conseiller » is left, and the agreement holds around each change (`y3-m4-l3` line 46 « qu'elle a ajoutée »; `y3-m3-l2` line 97 « ajoutes-en un : … une personne… »).
- "Last lesson / last module": I checked each place against the lesson it points to.

  | Place | Points to | French now | Right? |
  | --- | --- | --- | --- |
  | `y3-m1-l1` 90 | `y3-m4-l3` | « dans la dernière leçon du cours » | yes |
  | `y3-m1-l3` 102 | `y3-m1-l2` | « la leçon précédente » | yes |
  | `y3-m2-l3` 12 | `y3-m2-l2` | « Dans la leçon précédente » | yes |
  | `y3-m3-l1` 12 | module 2 | « Dans le module précédent » | yes |
  | `y3-m3-l2` 22 | `y3-m3-l1` | « Dans la leçon précédente » | yes |
  | `y3-m3-l3` 50, 111, 119 | `y3-m3-l2` | « la leçon précédente » | yes |
  | `y3-m3-l3` 69 | module 4, the final module | « Le dernier module du cours » | yes: the editor's own change is right |
  | `y3-m4-l2` 12 | `y3-m4-l1` | « Dans la leçon précédente » | yes |

- `y3-m1-l2` « Que quelqu'un lui plaise… cette demande ne vient pas d'elle »; `y3-m2-l3` « Quelqu'un de ma classe de l'an dernier »; `y3-m3-l1` « …ou gardé le silence »; `y3-m4-l1` « C'est ma paresse »; `y3-m4-l3` « qu'on s'ennuie avec toi » and « Ton cousin aîné »: all applied, and each reads correctly in its sentence.
- Captions shortened by the editor: `y3-m2-l1` « Ce sont les heures d'Adam. » says what the English says. `y3-m4-l1` « chez des adultes commençant un petit geste sain » keeps "adults who started a small healthy action", and « ces deux valeurs du milieu » is now there.
- No wording replaced in round 1 survives anywhere in the lessons (checked with grep).

## y3-m2-l2

Minor:
- (line 89) The counsellor change brought « de l'école » twice into one sentence: "un adulte de l'école…, comme un professeur ou une personne de l'école chargée d'écouter les élèves". **Write:** « Ajoute le nom d'un adulte de l'école vers qui tu pourrais aller, comme un professeur ou une personne chargée d'écouter les élèves. »

## y3-m3-l2

Minor:
- (line 55) The scale label "Mauvaise semaine. Tu écoutes, redemandes" (40 characters) is correct French: two verbs that share one subject may be joined with a comma. If you want "and" back within 40 characters, **Write:** « Dure semaine. Tu écoutes et redemandes » (38 characters). This keeps the « Tu… » form of the other two labels.

## y3-m4-l3

Minor:
- (line 72) The same « de l'école » repetition as in `y3-m2-l2`. **Write:** « Alors je montre le papier à un adulte de l'école, comme un professeur ou une personne chargée d'écouter les élèves, et je demande de l'aide pour cette ligne. »
