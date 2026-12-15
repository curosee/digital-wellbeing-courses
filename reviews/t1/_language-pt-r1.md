# t1: language check pt, round 1

Checker: Claude Opus 5.5, 2026-12-15. Fixes were made directly in `translations/pt/t1/` (the lead's decision for this round).

`npm run check -- --course t1 --translations`: 0 errors, 0 warnings. The 5 notes are about English source cards, and none is about `pt`.

Checked with a script in all 15 lessons: the danger sentence and the teacher's sentence about a pupil match `docs/help-wording.md` byte for byte. So do the sentence for an adult about another adult (`t1-m2-l1`) and the adult's own sentence (`t1-m4-l2`, `t1-m4-l3`, `t1-m4-l4`), in the same lessons as the English. `## Get help` stands first in `t1-m4-l1`. Footnote marks and the place of `[x]` match the English in every lesson. Numbers, years, ages and countries match. Internal link texts that name a lesson match its pt title (`t1-m3-l1`, `t1-m4-l1`); the only link to another course (`t1-m4-l4`, `/courses/see-screens-in-your-family`) points to a course, not a lesson, and its text is descriptive. No Portugal-only forms, no exclamation marks, no emojis, no dashes as punctuation; times are written 8h20, 16h30.

Two limits that `check` does not enforce for translations and that the pt text broke: the course description was 626 characters after the meaning fixes (cap 600, now 594), and the title of `t1-m1-l1` was 103 characters (cap 100, now 99).

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | f00e3fb00a4097f2 | Claude Opus 5.5 | 2026-12-15 |
| t1-m1-l1 | fixed | 659ee199e620a956 | Claude Opus 5.5 | 2026-12-15 |
| t1-m1-l2 | fixed | e7109ff960e79721 | Claude Opus 5.5 | 2026-12-15 |
| t1-m1-l3 | fixed | f0fbb57174f96baf | Claude Opus 5.5 | 2026-12-15 |
| t1-m2-l1 | fixed | 276a59b92ea1f031 | Claude Opus 5.5 | 2026-12-15 |
| t1-m2-l2 | fixed | fc56a8b3c2f3792d | Claude Opus 5.5 | 2026-12-15 |
| t1-m2-l3 | fixed | 8e1f4ab912cf9aef | Claude Opus 5.5 | 2026-12-15 |
| t1-m2-l4 | fixed | a5015fc334fe2b5e | Claude Opus 5.5 | 2026-12-15 |
| t1-m3-l1 | fixed | f2ebb1b49b7d10ec | Claude Opus 5.5 | 2026-12-15 |
| t1-m3-l2 | fixed | aacc0dabfaf11bd6 | Claude Opus 5.5 | 2026-12-15 |
| t1-m3-l3 | pass | 5651e606b0605829 | Claude Opus 5.5 | 2026-12-15 |
| t1-m3-l4 | fixed | 533a651523ee87fb | Claude Opus 5.5 | 2026-12-15 |
| t1-m4-l1 | fixed | 888f3315e3e3d271 | Claude Opus 5.5 | 2026-12-15 |
| t1-m4-l2 | fixed | 8dadf0708c149d7d | Claude Opus 5.5 | 2026-12-15 |
| t1-m4-l3 | fixed | caf52ccb520ec8f7 | Claude Opus 5.5 | 2026-12-15 |
| t1-m4-l4 | fixed | 1a506a60d14adfba | Claude Opus 5.5 | 2026-12-15 |

## Fixes

### Safety

1. `t1-m4-l1`, `## Get help`. "Tell the lead at once": after "a pessoa responsável pela proteção ou a direção", "essa pessoa" could mean the head.
   - Before: «Avise essa pessoa imediatamente e depois anote o que você viu e ouviu.»
   - After: «Avise imediatamente a pessoa responsável pela proteção e depois anote o que você viu e ouviu.»
2. `t1-m2-l2`, `## Get help`. "you do not handle them alone" had become "you do not need to".
   - Before: «e você não precisa lidar com eles por conta própria.»
   - After: «e você não lida com eles sozinho ou sozinha.»
3. `t1-m4-l2`, the sentence to parents (lesson step 3 and check question 2, option 1). It mixed "liguem" (vocês) with "não espere" (você), and «não está seguro» did not agree with «a sua filha».
   - Before: «Se o seu filho ou a sua filha não está seguro, não espere a minha resposta: liguem para o número de emergência local.»
   - After: «Se o seu filho ou a sua filha não estiver em segurança, não esperem a minha resposta: liguem para o número de emergência local.»
4. `t1-m4-l2`, the sentence to pupils.
   - Before: «Se você não está seguro, conte agora a um adulto perto de você.»
   - After: «Se você não estiver em segurança, conte agora a um adulto perto de você.»
5. `t1-m4-l1`, `### Quando o caminho habitual não funciona` and `## Try it` (4 places). "child protection service" said only "infância"; the help-wording note uses _crianças e adolescentes_, and the course covers pupils up to 18.
   - Before: «serviço de proteção à infância»
   - After: «serviço de proteção de crianças e adolescentes»
6. `t1-m4-l1`, check question 3, explanation. "never yours to make alone" now assumes no gender.
   - Before: «nunca é sua para fazer sozinho.»
   - After: «nunca cabe a você fazer por conta própria.»
7. `t1-m4-l1`, check question 3, option 2. Before: «Ligo eu mesmo para os pais do aluno». After: «Ligo por conta própria para os pais do aluno».
8. `t1-m4-l3`, `**If that fails:**`. «recomeço no dia seguinte» read as "restart the week", which the lesson and check question 2 call the wrong answer.
   - Before: «Então escrevo "abri" na linha e recomeço no dia seguinte.»
   - After: «Então escrevo "abri" na linha e, no dia seguinte, retomo os horários.»
9. "Do not try to solve it alone": both forms, as the help-wording note asks for "alone".
   - `t1-m1-l3`, `t1-m4-l2`: «não tente resolver sozinho naquela noite» → «não tente resolver sozinho ou sozinha naquela noite»
   - `t1-m4-l2`: «Não tente resolver sozinho. Se um aluno» → «Não tente resolver sozinho ou sozinha. Se um aluno»
   - `t1-m4-l3`: «não tente resolver sozinho. [Agir» → «não tente resolver sozinho ou sozinha. [Agir»
10. `t1-m4-l1`, `## Your guess`. Self-address without gender, and the options keep their shape.
   - «Quão certo você precisa estar antes de avisar» → «Que certeza você precisa ter antes de avisar»
   - «Certo de que há algo errado» → «Certeza de que há algo errado»; «Certo o bastante depois» → «Certeza suficiente depois»; «Nada certo: uma coisa» → «Nenhuma certeza: uma coisa»
11. Worry sentences without gender for the reader.
   - `t1-m1-l1`: «conta algo que deixa você preocupado com uma criança» → «conta algo que preocupa você em relação a uma criança»
   - `t1-m1-l3`: «Se algo que você vê ou ouve deixa você preocupado com um aluno,» → «Se algo que você vê ou ouve preocupa você em relação a um aluno,»
   - `t1-m2-l2`: «deixa você preocupado com o aluno em casa» → «faz você se preocupar com o aluno em casa»

### Facts

12. `course.yml`, description. "in any country and school system", "about one module a week" and "your school's own policy" had lost a word each; then trimmed to 594 characters.
   - Before: «Um curso para professores de alunos de 5 a 18 anos, em qualquer país e sistema. Trata do que você mesmo faz, sem planos de aula para os alunos. [...] A política da escola e o procedimento de proteção vêm primeiro. A leitura leva cerca de 1h30. As tarefas levam de quatro a cinco semanas letivas, um módulo por semana; [...]»
   - After: «Um curso para professores de alunos de 5 a 18 anos, em qualquer país e sistema escolar. Trata do que você faz, sem planos de aula. [...] A política e o procedimento de proteção da sua escola vêm primeiro. A leitura leva cerca de 1h30. As tarefas levam quatro a cinco semanas letivas, cerca de um módulo por semana; [...]»
13. `t1-m1-l1`, figure (item and alt). The trial measured "asking a parent for help", not any adult in the family.
   - Before: «Pedir ajuda a um adulto da família»
   - After: «Pedir ajuda à mãe ou ao pai»
14. `t1-m1-l1`, title over the 100-character cap.
   - Before: «Uma aula muda pouco os hábitos de tela, então termine cada conversa com uma família em um próximo passo» (103)
   - After: «Uma aula muda pouco os hábitos de tela, então termine cada conversa com a família num próximo passo» (99)
15. `t1-m2-l3`. "reported following media rules no more than the others" was garbled.
   - Before: «relataram seguir as regras de mídia não mais que os outros.»
   - After: «não relataram seguir as regras de mídia mais do que os outros.»
16. `t1-m3-l4`, check question 3 (option 1 and explanation). «direção» also means the school head in this course.
   - «porque a direção mostra se» → «porque a tendência mostra se»; «A direção ao longo de cinco dias» → «A tendência ao longo de cinco dias»
17. `t1-m3-l2` (scale figure alt, `to`, label, text, Try it) and `t1-m4-l4` (short answer 5). «nota» also means a mark, in a lesson about marking essays.
   - «com uma nota» → «com anotação» / «com uma anotação» (5 places in `t1-m3-l2`, 1 in `t1-m4-l4`)

### Language

18. "reflection" (the motivational-interviewing term) is «reflexão» in Brazilian MI texts; «reflexo» reads as "reflex". `course.yml` goal 3, and `t1-m2-l1` in 10 places (goal, figure note, MI paragraph, Try it, plan line, check questions 1 and 3), with the pronouns changed to feminine.
   - Example before: «Escreva um reflexo para ela. Ele pode começar com "Parece que".»
   - After: «Escreva uma reflexão para ela. Ela pode começar com "Parece que".»
19. Self-address: `t1-m1-l1` and `t1-m4-l4`, «Quão preparado estou» → «Quão preparado ou preparada estou». `t1-m4-l4`, «Converso eu mesmo com o menino» → «Converso pessoalmente com o menino». `t1-m2-l3`, «assine como professor da turma» → «assine como professor ou professora da turma». `t1-m3-l1`, «faz de você um investigador.» → «coloca você no papel de quem investiga.»
20. `t1-m2-l2`, check questions 1 and 3: the parents called the reader «a senhora», which made the reader a woman. «Meu filho disse que a senhora pegou» → «Meu filho disse que você pegou»; «Se a senhora encostar» → «Se você encostar». The scene with Samuel and Marina keeps «o senhor / a senhora».
21. `t1-m2-l2`. «Os movimentos servem para as idades de 11 a 18 anos, e outras regras com alunos menores,» → «Os movimentos servem para as idades de 11 a 18 anos e também para outras regras com alunos menores,». And «falar com uma criança ou um tratamento justo» → «poder falar com o filho ou a filha, ou um tratamento justo».
22. `t1-m2-l3`, check question 1: the two wrong options were in the plural (Leiam, Preencham), the right one in the singular, which gave the answer away. «"Leiam esta folha [...] e conversem» → «"Leia esta folha [...] e converse»; «"Preencham o acordo inteiro em família e devolvam» → «"Preencha o acordo inteiro em família e devolva».
23. `t1-m1-l1`. «Nenhum dos dois estudos diz o que muda, sim, um hábito em casa.» → «Nenhum dos dois estudos diz o que de fato muda um hábito em casa.»
24. `t1-m1-l2`. Summary: «nenhum uso menor ao longo do dia todo» → «um uso que não é menor ao longo do dia todo». Try it: «longa demais para dizer de uma vez só» → «longa demais para dizer num fôlego só» ("in one breath").
25. `t1-m1-l3` «e registro no registro da escola.» → «e anoto no registro da escola.»; `t1-m2-l4` «e registre no registro da escola» → «e anote no registro da escola».
26. `t1-m2-l1`, summary. «pergunte o que já tentou» (no subject) → «pergunte o que a pessoa já tentou».
27. `t1-m3-l1`. «Uma sanção é a escola que define» → «Quem define uma sanção é a escola». `t1-m3-l1` and `t1-m3-l4`: «Uma sanção sua passa além» → «Uma sanção sua vai além».
28. `t1-m3-l4`. «Se a sua regra é a das regras do chat da turma, conte» → «Se a sua regra é sobre o chat da turma, conte».
29. `t1-m4-l1`. «Ela o retira na hora.» → «Ela volta atrás na hora.» (the pronoun had no clear antecedent). Record line: «"Dormiu na primeira aula em três dias em duas semanas.» → «"Dormiu na primeira aula em três dias, num período de duas semanas.»
30. `t1-m4-l3`, check question 3. «trata o resultado e deixa a causa.» → «trata o resultado e deixa a causa como está.»
31. `t1-m4-l4`. «Escolha a sua a partir da linha que você circulou e de uma que você queira manter.» → «Escolha a sua a partir da linha que você circulou, e escolha uma que você queira manter.»

## Left as the translator wrote it

- The translator's unsure points: the colloquial dialogue in `t1-m1-l2` fits the staff-room scene; «ensaio controlado» once and «teste» elsewhere is fine; «Esse é um bom motivo para consultar o médico da criança» is faithful; the 80-character figure item in `t1-m2-l2` keeps the meaning; «do Irã» and the list of language areas in `t1-m3-l1` and `t1-m4-l1` are facts of the English.
- «nas suas próprias palavras» for "in your own language" (`t1-m1-l1`, `t1-m4-l4`): in a pt text the point is that the reader writes it in their own words; no fact changes.
- Titles alternate between imperative and infinitive as the translator chose; link texts match them.

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
