# y3: language check fr, round 1

Checked: `translations/fr/y3/course.yml` and the twelve lessons in `translations/fr/y3/lessons/`, each beside its English file. Also read: `docs/help-wording.md`, `docs/standard.md`, the translation section of `docs/format.md`, the French y1 and y2, and the source cards named below.

`node scripts/check.mjs --course y3 --translations`: no line about `fr`. The 13 errors are all for `ar` and `fa`, and the 3 notes are about English source cards.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| y3-m1-l1 | pass | None. The help block and the screenshot rule match the English |
| y3-m1-l2 | fail | "Liking someone is no fault" became "loving someone" (« Aimer quelqu'un ») |
| y3-m1-l3 | fail | « comme l'a dit la dernière leçon » (no link) can send the reader to the last lesson of the course, not the one before |
| y3-m2-l1 | pass | Minor only |
| y3-m2-l2 | fail | The "Report" step of the figure lost its verb (« Utilise »), and « capture les mots » is not French |
| y3-m2-l3 | fail | « Un camarade » gives Adam's classmate a gender the English does not give |
| y3-m3-l1 | fail | Grammar: « a peut-être dit…, changé de sujet ou s'est tue » |
| y3-m3-l2 | pass | Minor only (alt text « l'ami » only) |
| y3-m3-l3 | fail | `## Get help`: « La dernière leçon te donne les mots » (no link) points to the last lesson of the course, where those words are not |
| y3-m4-l1 | fail | "I am lazy" became « Je n'ai aucune volonté » ("I have no willpower") |
| y3-m4-l2 | pass | Minor only |
| y3-m4-l3 | fail | "calls you boring" became « te traite de rabat-joie » ("killjoy") |

## Safety: what was checked and holds

- **Help-first blocks** (`y3-m1-l1`, `y3-m1-l2`, `y3-m1-l3`, `y3-m2-l2`, `y3-m3-l2`): each block comes first, before the guess, as in the English. Each is complete and has the same number of sentences, and in each every verb is present, in the English order, with no instruction weakened. The danger sentence, the teen sentence and the friend sentence were compared with `docs/help-wording.md` using `grep -x -F`. All three are identical byte for byte, appear in the same lessons and in the same order as the English, and stand where the English has them in the seven lessons with `## Get help` at the end. No digit appears under `## Get help` outside link paths.
- **Screenshot rule** (`y3-m1-l1`, line 58): « Ne fais jamais de capture d'écran, de copie ni de transfert quand l'image est à l'écran ou pourrait apparaître sur la capture. » The French has every part of the English rule in the same order and with the same force: never a capture when a picture is or may be in the shot; a capture of messages and account name where no picture shows is proof; when unsure, none, the chat is kept, and the account name, date and threat are written on paper. No sentence reads as permission to copy a picture, and none bans the proof the English allows. The help blocks say « ne… pas » where the English says "do not" and « jamais » where it says "never" (line 58; `y3-m2-l2` line 12). y1's « ne… jamais » before each verb translates a different English sentence ("Never screenshot…"), so y3 is right not to copy it.
- « tu n'auras pas d'ennuis pour en avoir parlé », « ce n'est pas ta faute », « même si on t'a dit / demandé de garder le secret »: present in every module 1 block and in `y3-m2-l2`. "If home is not a safe place… choose an adult outside it" (`y3-m1-l1`, line 64) and "If the danger is in your friend's home" (`y3-m3-l2`, line 78) are both complete.
- **Doctor rule**: worded as in the French y2 (« la règle du [premier cours] pour demander de l'aide s'applique : cela suffit pour en parler à un adulte de confiance et pour consulter un médecin »), with no condition of frequency. It is in every lesson where the English has it.
- "No. Do not ask again." became « Non. Ne me redemande plus. », which is five words. The lesson refers to the count once (« Maya envoie les cinq mots », `y3-m1-l2` line 50), and that reference is right.

## Rulings on the translator's unsure points

- **« la centrale nationale canadienne de signalement »** for "Canada's national tipline": faithful. These are Cybertip.ca's own French words for itself, and the sentence adds no name the English does not give. Keep.
- **Take It Down**: the name is kept, and the French says the service can be used everywhere only where the English says so (« qui dit qu'on peut l'utiliser partout »). Report Remove and the Spanish channel stay unnamed, as in the English ("The UK and Spain have services of their own"). Correct.
- **« un chercheur »** (UNICEF, `y3-m1-l2` line 60): correct. The card `unicef-2026-sextortion` names Dr Michael Seto and says "He".
- **People**: Omar, Maya, Nour, Adam and Lina are unchanged, and so are Léo, Inès (« ma cousine Inès », an adult, Maya's trusted adult), Sam (« Son ami Sam », male as in the English), Jonas (17) and Rana (Lina's mother). Ages and families match the English. **Dany does not appear in y3** (the English has no Dani).
- **Adam's « Mon cousin »** (`y3-m2-l3`, line 40): accept. Nothing gives this cousin a gender, but French has no gender-free word for a cousin. « quelqu'un de ma famille » would lose the fact that it is a cousin, and the sheet instruction on line 46 already offers both forms to the reader.
- **Adam's « Un camarade de l'an dernier »** (`y3-m2-l3`, line 41): change it. Nothing gives this person a gender, and a gender-free wording reads naturally (see below).
- **Léo's three « Un ami »** (`y3-m3-l3`, lines 26 to 30): accept. The day-three friend is Adam (lines 38 and 57), so the masculine is right there. On a card that Léo keeps, any gender-free wording for the other two days would read as forced (« Un ami ou une amie » for one person), and using the generic masculine for all three rows keeps the card consistent.
- **« Ton cousin plus âgé »** (`y3-m4-l3`, question 3): accept the masculine, for the same reason as Adam's cousin, but write « Ton cousin aîné » so that it matches the French y1 (« le cousin aîné », `y1-m3-l1`).
- **Omar's « ma cousine »** (`y3-m1-l3`, lines 43 and 60): the English gives no gender here, but the course cast (`reviews/y3/_cast.md`) says this cousin is a girl. Accept.
- **« la conseillère ou le conseiller de l'école »**: change it everywhere (16 places). In France this reads as the CPE or the careers adviser (conseiller d'orientation). In Québec a « conseiller » at school is also usually a careers adviser. Belgium and Senegal have no such title. As with the safeguarding lead in `docs/help-wording.md`, describe the person instead of naming a title: « une personne de l'école chargée d'écouter les élèves ». This wording assumes no gender, and it also removes the double gender that sounds odd for Maya's own counsellor (`y3-m4-l3`, line 46).
- **« secret à risque »** / « secret sans danger »: accept. **« première étape »**: accept. **« repas de midi »**: accept.
- **« Je n'ai aucune volonté »** and **« rabat-joie »**: change both. Neither says what the English says (see `y3-m4-l1` and `y3-m4-l3`).
- **Terms**: « garder, ajuster ou arrêter » is as in y1 and y2. The English of y3 never uses « le relevé », « série de jours », « robot conversationnel » or « compagnon virtuel ». « Trouver de l'aide » is the label the site shows for `## Get help`.
- **Links**: every link text in y3 describes its target ("the first course", "the lesson on group chats", "the first lesson"), as in the English, and none quotes a lesson title. No link text contradicts the French title of the lesson it points to.

## Course-wide

- (16 places: `y3-m1-l2` 56; `y3-m2-l1` 121; `y3-m2-l2` 89; `y3-m2-l3` 101; `y3-m3-l1` 126; `y3-m3-l2` 12, 78, 97, 112; `y3-m3-l3` 119; `y3-m4-l2` 127; `y3-m4-l3` 46, 52, 72, 117) "la conseillère ou le conseiller de l'école". English: "a school counsellor". The title is not one a reader recognises in every French-speaking country (see the rulings above). **Write:** « une personne de l'école chargée d'écouter les élèves » (in a list: « un parent, un membre de ta famille, un professeur, une personne de l'école chargée d'écouter les élèves »).

## y3-m1-l1

Minor: none.

## y3-m1-l2

- (line 32) "Aimer quelqu'un n'est pas une faute, et si on lui fait cette demande, ce n'est pas de son fait." English: "Liking someone is no fault, and being asked is not her doing." « Aimer quelqu'un » means loving someone, which says more than "liking". Elsewhere the lesson says « Il lui plaît ». **Write:** « Que quelqu'un lui plaise n'est pas une faute, et cette demande ne vient pas d'elle. »
- (line 56) School counsellor: see Course-wide. **Write:** « un cousin ou une cousine, un parent, une personne de l'école chargée d'écouter les élèves. »

Minor:
- (line 43) « Pardon. C'était trop rapide. » sounds translated. **Write:** « Pardon. J'ai répondu trop vite. »
- (line 58) « de tout raconter à d'autres » adds "everything". English: "to tell others". **Write:** « ou d'en parler à d'autres ».

## y3-m1-l3

- (line 102) "comme l'a dit la dernière leçon". English: "as the last lesson said" (meaning `y3-m1-l2`). There is no link, and in this course « la dernière leçon » also means the final lesson (`y3-m1-l1` line 90, « dans la dernière leçon » = `y3-m4-l3`), so a reader may look in the wrong place. **Write:** « comme l'a dit la leçon précédente ».

Minor: « ma cousine » (lines 43 and 60) follows the cast, which says the cousin is a girl. Accepted.

## y3-m2-l1

Minor:
- (line 38) The caption "Heures d'Adam." drops the start of the English ("The times are Adam's."). **Write:** « Les heures sont celles d'Adam. »

## y3-m2-l2

- (line 55) Figure, the "Report" step: note "Le bouton de signalement de l'application, sur les messages ou la discussion." English: "Use the app's report button on the messages or the chat." The verb is gone, so the instruction no longer reads as one. **Write:** « Utilise le bouton de signalement de l'application, sur les messages ou sur la discussion. »
- (line 53) "Alors capture les mots et la date." English: "Then screenshot the words and the date." « capturer les mots » is not idiomatic French. **Write:** « Alors fais une capture d'écran des mots et de la date. »
- (line 89) School counsellor: see Course-wide. **Write:** « comme un professeur ou une personne de l'école chargée d'écouter les élèves. »

Minor:
- (line 40) "aucun test qui montre si l'une de ces étapes met fin au harcèlement". English: "no test of whether any of these steps stops bullying". **Write:** « Nous n'avons trouvé aucun test qui ait vérifié si l'une de ces étapes met fin au harcèlement. »

## y3-m2-l3

- (line 41) "Un camarade de l'an dernier". English: "A classmate from last year". Nothing in y1, y2 or y3 gives this person a gender, and a wording without one reads naturally. **Write:** « Quelqu'un de ma classe de l'an dernier ».

Minor:
- (line 12) "Dans la dernière leçon". English: "In the last lesson" (meaning the lesson before). **Write:** « Dans la leçon précédente ».
- (line 40) « Mon cousin »: accepted (see the rulings above).

## y3-m3-l1

- (line 87) "Elle a peut-être dit plus de choses, changé de sujet ou s'est tue." English: "They may have said more, changed the subject or gone quiet." The sentence mixes « a… changé » with « s'est tue », which is a grammar error. **Write:** « Elle a peut-être dit plus de choses, changé de sujet ou gardé le silence. »

Minor:
- (line 12) « avec beaucoup de fatigue et d'agacement » adds "a lot". English: "tired and annoyed". **Write:** « vient te parler d'une de ses habitudes, avec de la fatigue et de l'agacement. »
- (line 12) "Dans le dernier module". English: "In the last module" (meaning the one before). **Write:** « Dans le module précédent ».
- (line 37) "ne l'a testé": the « l' » has no clear antecedent (« lecture » is feminine). **Write:** « Aucune étude que nous avons trouvée n'a testé cela entre amis. »

## y3-m3-l2

Minor:
- (line 48) The alt text "À un bout, qui plaît à l'ami." uses the masculine only, while the rest of the lesson says « un ami ou une amie ». **Write:** « À un bout, qui plaît à l'ami ou à l'amie. »
- (line 22) "Dans la dernière leçon". **Write:** « Dans la leçon précédente ».
- (line 55) The label « Tu écoutes, redemandes » drops "and". English: "You listen and ask again". **Write:** « Tu écoutes et tu redemandes » (if the label length allows).

## y3-m3-l3

- (line 119, `## Get help`) "La dernière leçon te donne les mots." English: "The last lesson has the words." (meaning `y3-m3-l2`). There is no link. A reader who is frightened for a friend will open the last lesson of the course (`y3-m4-l3`), which does not have those words. **Write:** « La leçon précédente te donne les mots. »
- (line 111) "L'étape est celle de la dernière leçon". This has no link either and the same ambiguity. **Write:** « L'étape est celle de la leçon précédente : un adulte, aujourd'hui. »

Minor:
- (line 50) « comme l'a dit [la dernière leçon] ». The link points to the right lesson. **Write:** « comme l'a dit [la leçon précédente] ».
- (lines 26 to 30, 40) « Un ami », « le premier ami… le second »: accepted (see the rulings above).

## y3-m4-l1

- (line 81) "« Je n'ai aucune volonté » est un verdict". English: "\"I am lazy\" is a verdict". Having no willpower is not the same as being lazy. A gender-free wording closer to the English: **Write:** « « C'est ma paresse » est un verdict, et tu ne peux rien changer avec ça. »

Minor:
- (line 36) The caption drops "middle". English: "well under both middle values". **Write:** « Trois semaines, c'est bien moins que ces deux valeurs du milieu, et les gens variaient beaucoup. »
- (line 52) « des progrès du sommeil et du stress » can read as "progress of stress". **Write:** « a constaté des progrès pour le sommeil et le stress, que ses auteurs qualifient de provisoires. »

## y3-m4-l2

Minor:
- (line 12) "Dans la dernière leçon". **Write:** « Dans la leçon précédente ».
- (line 52) "avec le son". English: "with the sound on". **Write:** « Garde-le dans ta poche, avec le son activé. »

## y3-m4-l3

- (line 83) "la personne te traite de rabat-joie devant les autres". English: "the person calls you boring in front of others". A killjoy is not boring. A gender-free wording that keeps "boring": **Write:** « Le lendemain, la personne dit devant les autres qu'on s'ennuie avec toi. »
- (line 90) "Ton cousin plus âgé". English: "Your older cousin". The masculine is accepted, but use the French y1's word. **Write:** « Ton cousin aîné propose d'écrire aux personnes qui y sont pour leur faire peur. »
- (line 46) "la conseillère ou le conseiller de l'école, un nom qu'elle a ajouté". Giving both genders to one specific person reads oddly. **Write:** « Ce soir, elle compte trois adultes : sa cousine Inès, sa mère, et la personne de l'école chargée d'écouter les élèves, qu'elle a ajoutée après le message de Nour. »
- (lines 52, 72, 117) School counsellor: see Course-wide.
