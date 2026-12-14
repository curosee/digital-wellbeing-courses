# Help wording: independent check

Second-agent check of the twenty reader sentences in `docs/help-wording.md` ("Course lessons: who the reader is"). Each back-translation below was written from the sentence alone, before reading `reviews/_help-wording-translation.md`. Checked against the English source, the top table and teen table of the same file, and `docs/standard.md` ("Registers", "Safety", "Written to be translated").

Result: **19 pass, 1 fail** (`fr`, adult about themselves).

Mechanical checks: the `fa` cells contain no Arabic-only letters (no ي, ك, ى, ة). They use ZWNJ in می‌کنید، می‌زند، می‌کنی، دانش‌آموزی، بی‌درنگ and مدرسه‌تان, the Persian comma ، and the standard spelling مسئول. They need no ezafe mark (no ezafe after a final ه). In the `ar` cells, the diacritics are correct and sparse: the shadda in فكّر and تحدّث, tanwin on شخصًا، بالغًا، فورًا، سرًّا (fathatan before shadda, as خطًّا in the top table), and تُبقي. The wording for self-harm and not wanting to be alive matches the top table in each language: fr _se faire du mal / ne plus vouloir vivre_, es _hacerse daño / no querer vivir_, ar _إيذاء نفسه / عدم رغبته في الحياة_, fa _آسیب زدن به خود / نخواستن زندگی_.

## Verdicts

| Reader | Language | Verdict | Back-translation (literal) |
| --- | --- | --- | --- |
| Adult, self | `fr` | **fail** | If you think about doing yourself harm or about no longer wanting to live, ask for help today. Talk about it to a person of trust, and do not keep this to yourself. |
| Adult, self | `es` | pass | If you think about doing yourself harm or about not wanting to live, look for help today. Tell it to someone of trust and do not stay on your own with it. |
| Adult, self | `ar` | pass | If you (pl.) have thought about harming yourselves or about your not wanting life, then ask for help today. Tell a person you trust, and do not carry this alone. |
| Adult, self | `fa` | pass | If you are thinking about harming yourself or not wanting life, get help this very day. Tell someone whom you trust, and do not remain alone with it. |
| Adult, another adult | `fr` | pass | If the person talks of doing themselves harm or of no longer wanting to live, ask for help today and stay with her (the person). |
| Adult, another adult | `es` | pass | If the person talks of doing themselves harm or of not wanting to live, look for help today and stay with her (the person). |
| Adult, another adult | `ar` | pass | If the person has talked about harming himself or about his not wanting life, then ask (pl.) for help today and stay (pl.) with him. |
| Adult, another adult | `fa` | pass | If that person talks about harming oneself or not wanting life, get help this very day and stay beside them. |
| Teenager, self | `fr` | pass | If you (tu) think about doing yourself harm or about no longer wanting to live, talk about it today to a trusted adult. |
| Teenager, self | `es` | pass | If you think about doing yourself harm or about not wanting to live, tell it today to a trusted adult. |
| Teenager, self | `ar` | pass | If you (m. sg.) have thought about harming yourself or about your not wanting life, then tell, today, an adult person you trust. |
| Teenager, self | `fa` | pass | If you (to) are thinking about harming yourself or not wanting life, this very day tell an adult person whom you trust. |
| Teenager, friend | `fr` | pass | If a friend (m.) or a friend (f.) talks of doing themselves harm or of no longer wanting to live, talk about it today to a trusted adult, even if you were asked to keep the secret. |
| Teenager, friend | `es` | pass | If a friend (m.) or a friend (f.) talks of doing themselves harm or of not wanting to live, tell it today to a trusted adult, even if they have asked you to keep it secret. |
| Teenager, friend | `ar` | pass | If one of your friends has talked about harming himself or about his not wanting life, then tell, today, an adult person you trust, even if he asked you to keep the matter a secret. |
| Teenager, friend | `fa` | pass | If one of your friends talks about harming oneself or not wanting life, this very day tell an adult person whom you trust, even if they have asked you (to) to keep it a secret. |
| Teacher, pupil | `fr` | pass | If a pupil (m.) talks of doing himself harm or of no longer wanting to live, do not leave him alone, and alert right away the person in charge of child protection in your school (établissement). |
| Teacher, pupil | `es` | pass | If a pupil (m.) talks of doing himself harm or of not wanting to live, do not leave him alone, and notify right away the person responsible for the protection of minors in your school (centro educativo). |
| Teacher, pupil | `ar` | pass | If a pupil talks about harming himself or about his not wanting life, then do not (pl.) leave him alone, and tell (pl.) at once the person responsible for child protection in your school. |
| Teacher, pupil | `fa` | pass | If a pupil talks about harming oneself or not wanting life, do not leave them alone, and without delay inform the person who, in your school, is responsible for protecting children. |

Notes on passes that came close:

- `fr` _parlez-en / parles-en à_: this is not "talk to" in place of "tell". _En_ makes "it" (the thoughts, or what the friend said) the thing spoken of, so the adult is told. _En parler à un adulte de confiance_ is also the usual French child-protection wording.
- `fa` _همین امروز_ ("this very day") is a little more emphatic than "today", as in the fa top table. It adds no new meaning.
- `ar` _فأخبر اليوم شخصًا بالغًا_: putting اليوم before the object is a little marked, but it keeps "today" from attaching to تثق به. Keep it.

## Fails and corrections

**Adult, self, `fr`.** Corrected sentence:

> Si vous pensez à vous faire du mal ou à ne plus vouloir vivre, demandez de l'aide aujourd'hui. Parlez-en à une personne de confiance, et ne restez pas seul ou seule face à cela.

Reason: _ne gardez pas cela pour vous_ ("do not keep it to yourself") repeats _parlez-en_ and drops "alone". The English, and the es, ar and fa sentences, also tell the reader not to stay alone with it. _Seul ou seule_ keeps the reader's gender open in the same way as _un ami ou une amie_ in the friend row. The fr translator's note in `docs/help-wording.md` should change to match.

## Rulings on the translator's doubts

1. **`fr` "ne gardez pas cela pour vous" for "do not stay alone with it": rejected.** This is the one fail above. Because it comes right after _parlez-en_, it only says "tell" a second time and loses "do not stay alone". The way to avoid assuming the reader's gender is the doublet _seul ou seule_ (above). _En solitaire_ would also be invariable, but it is literary and less clear to a reader in distress.
2. **`ar` لا تحملوا هذا وحدكم ("do not carry this alone"): accepted.** وحدكم keeps "alone", and "do not carry it alone" is the natural Arabic idiom for not staying alone with a weight. It does not shift the meaning towards coping alone. The plural address fits the rule for adults.
3. **`fr` «on t'a demandé» for "they asked you": accepted.** _On_ includes the friend, and in this sentence the friend is the obvious person who asked, so the clause still clearly covers the friend's own request. It is wider, not weaker, and it matches `standard.md` ("even if you were asked to keep it secret"). It also avoids _il_ or _elle_.
4. **Generic masculine for the pupil, the person and the friend: accepted.**
   - Where a neutral form exists, the translations use it: fr and es _la personne / elle / ella_, fr and es _un ami ou une amie / un amigo o una amiga_, and fa throughout.
   - For the pupil, a doublet in fr or es (_un ou une élève… ne le ou la laissez pas seul ou seule_) would make the most urgent clause too heavy to read in a hurry. The teacher, who is the reader, is addressed in a neutral form in every language.
   - Arabic has no neutral agreement for الشخص, أحد أصدقائك or تلميذ, and generic masculine is standard MSA usage.
   - The adaptation notes (feminine forms for a lesson about a woman or a girl) are correct.
5. **`ar` تلميذ against طالب for a pupil aged 5 to 18: keep تلميذ.**
   - In MSA, تلميذ means a school pupil, as against a university student, at any school level. Maghreb usage keeps it up to the baccalauréat.
   - طالب would read as a university student there. In the Gulf and the Levant, a teacher of 16-year-olds would say طالب, but still understands تلميذ without effort.
   - The published ar lessons already use التلاميذ for school pupils (`translations/ar/p1/lessons/p1-m1-l2.md`, `p1-m1-l3.md`), so تلميذ is also the consistent choice.
6. **`fa` wording for a school with no child-protection lead: accepted as written.**
   - _فردی که در مدرسه‌تان مسئول حمایت از کودکان است_ is a description, not a title. A teacher in Iran or Afghanistan will read it as whoever holds that duty, usually the principal or the counsellor, and it echoes the term حمایت از کودکان from Iranian law.
   - Adding "or the principal or counsellor" in fa alone would add to the source and break the rule that all five languages say the same thing.
   - The gap is real in every language: many schools in Arabic-, Spanish- and French-speaking countries have no designated lead either. If a fallback is wanted ("…or, if there is none, the head of your school"), add it to the `en` source and to all five languages together, then check them again.
   - _کودکان_ covers pupils up to 18 in the same legal sense as fr _l'enfance_ and ar _الطفل_, so no change is needed there.
