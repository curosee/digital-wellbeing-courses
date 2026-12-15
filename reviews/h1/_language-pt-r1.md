# h1: language check pt, round 1

Checked against the English `course.yml` and 12 lessons, `docs/pt-style.md`, `docs/help-wording.md`, "Registers" in `docs/standard.md`, "Translations" in `docs/format.md`, the language checker prompt and safety checklist in `docs/playbook.md` (supporter rows included), and `reviews/h1/_translation-pt.md`. As the lead decided for this round, the checker fixed the problems directly in `translations/pt/h1/` instead of listing them for the translator.

The fixed help sentences under `## Get help` are word for word those of `docs/help-wording.md` (pt) in all 12 lessons: the danger sentence and the h-course sentence ("Se a pessoa falar em se machucar…") everywhere, and the adult-about-themselves sentence in m4-l1, m4-l2 and m4-l3 where the English has it. `## Get help` stands first in m1-l2, as in the English. Every safety sentence of the lesson on what cannot wait (ask directly, do not leave them alone, go to a safe place first and call from there, call the police only if safe, a helpline before raising a debt with a feared partner, hide the paper and use a device nobody checks) is complete. Numbers, years, footnote marks, links, right answers, `[x]` places and option order match the English. Times are written 1h10, 21h, 0h50; decimals with a comma; thousands with a dot (19.700); no Portugal-only forms, no exclamation marks, no emojis, no dashes as punctuation. Caps hold: course description 575 characters after the fixes, every summary and goal under 300.

Links to lessons of another course: one, to h2-m4-l1 in m3-l2; its English text is "the next course", rendered "próximo curso", so no title to match. Links inside h1 use the pt titles or a faithful short form ("uma linha por dia", "peça para ver", "a aula sobre o que não pode esperar", "a aula sobre diagnósticos").

The translation was careful, the register (an adult who chooses; no watching, no ultimatum) was kept throughout, and no safety sentence lost a "not", "today" or "stay with them". The worst problem was in m4-l1: "uma dívida em seu nome", for the person's own debt, which in this course always means a debt in the reader's name. The others were small losses of precision in the signs of control (m1-l2, m3-l1), a course description that ran 597 characters with an awkward "separa ajuda hoje de preocupação lenta", and the pile names of m3-l1 being out of step with the module title in m4-l3.

Not changed, for the lead: the pile "theirs" is "dele" (generic masculine) in m3-l1, m3-l3 and m4-l3, also when the person is a woman; it is consistent and short, but "da pessoa" would avoid gender if the lead prefers. "Three set hours" is "três horas marcadas", as ambiguous between a duration and three slots as the English. References to the section in running text keep the English token in quotes ("leia \"Get help\" abaixo"), as the other pt courses do, until `messages/pt.json` has a pt label for `lesson.help.title`. h1 writes "on-line" (consistently); p2 writes "online".

`npm run check -- --course h1 --translations`: 0 errors, 0 warnings (5 notes on the English sources only). The first run found the course description invalid YAML (an unquoted ": " after the rewrite); it is now quoted.

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | d0ae94639152cf38 | Claude Opus 5.5 | 2026-12-15 |
| h1-m1-l1 | fixed | 5de60fc28531cda6 | Claude Opus 5.5 | 2026-12-15 |
| h1-m1-l2 | fixed | 86807098b81cc258 | Claude Opus 5.5 | 2026-12-15 |
| h1-m1-l3 | fixed | 9bc1bd79e2d8cc6f | Claude Opus 5.5 | 2026-12-15 |
| h1-m2-l1 | fixed | b67947879a59986b | Claude Opus 5.5 | 2026-12-15 |
| h1-m2-l2 | fixed | 6f223aff1cfaefcb | Claude Opus 5.5 | 2026-12-15 |
| h1-m2-l3 | fixed | 9ba8d1f0d73d4d3a | Claude Opus 5.5 | 2026-12-15 |
| h1-m3-l1 | fixed | f37308e99a0698d2 | Claude Opus 5.5 | 2026-12-15 |
| h1-m3-l2 | fixed | 10fcfbea84955f2d | Claude Opus 5.5 | 2026-12-15 |
| h1-m3-l3 | fixed | 194975043adf9b56 | Claude Opus 5.5 | 2026-12-15 |
| h1-m4-l1 | fixed | cd1ffa5ba0e1ef3a | Claude Opus 5.5 | 2026-12-15 |
| h1-m4-l2 | fixed | 7b887ab69df09b05 | Claude Opus 5.5 | 2026-12-15 |
| h1-m4-l3 | fixed | a3df052120937827 | Claude Opus 5.5 | 2026-12-15 |

## Fixes

### Safety

**h1-m4-l1.** "The person's own secrets, such as an illness or a debt in their name": "em seu nome" reads as "in your name", the debt that the course sends to "help today".

- before «Os segredos da própria pessoa, como uma doença ou uma dívida em seu nome, não são seus para contar.»  
  after «Os segredos da própria pessoa, como uma doença ou uma dívida no nome dela, não são seus para contar.»

**h1-m1-l2.** Signs of control by a partner. "Keeps you from friends or money": "o impede" assumed a male reader, and "keeping you from friends, family or work" became "impedir você de ver […] o trabalho".

- before «rastreia você ou o impede de ver amigos ou de usar o dinheiro,»  
  after «rastreia você ou impede você de ver amigos ou de usar o seu dinheiro,»
- before «Outros são impedir você de ver amigos, família ou o trabalho, e controlar como você gasta o dinheiro.»  
  after «Outros são impedir você de ver amigos e família ou de trabalhar, e controlar como você gasta o dinheiro.»

**h1-m3-l1.** "Follows where you go" became "acompanha aonde você vai", which reads as "goes along with you". The advice before taking control of family money: "orientador" reads as a school or academic adviser.

- before «Se alguém lê o seu celular, acompanha aonde você vai,»  
  after «Se alguém lê o seu celular, rastreia aonde você vai,»
- before «Ele aconselha conversar antes com um orientador e ter um plano de segurança.»  
  after «Ele aconselha conversar antes com um profissional de apoio e ter um plano de segurança.» (same in check 2)

**h1-m1-l1.** "Asking others to report on them" became "pedir a outras pessoas que o informem", unclear about who reports on whom.

- before «ou pedir a outras pessoas que o informem, é vigiar.»  
  after «ou pedir a outras pessoas que contem o que ele faz, é vigiar.»
- before «Se a sua página tiver fala sobre morrer,» after «Se a sua página tiver alguma fala sobre morrer,»

### Facts

**course.yml.** The description ran 597 characters, with "separa ajuda hoje de preocupação lenta" (unclear) and "Ela decide por si" after a list of people. Rewritten without loss, now 575 characters, and quoted for YAML.

- before «Um primeiro curso para quem se preocupa com o uso de telas de outro adulto. Pode ser um companheiro ou uma companheira, um filho ou uma filha adultos, um pai, uma mãe, um irmão, uma irmã ou um amigo. Essa pessoa decide por si, […] separa ajuda hoje de preocupação lenta, […] As das duas primeiras aulas cabem em um dia.»  
  after «Um primeiro curso para quem se preocupa com o uso de telas de outro adulto: companheiro ou companheira, filho ou filha adulto, pai, mãe, irmão, irmã ou amigo. Essa pessoa decide por si, […] separa o que precisa de ajuda hoje de uma preocupação lenta, […] As das duas primeiras aulas cabem num dia.»

**h1-m2-l1, h1-m2-l2.** "The family eats together on Friday" became a lunch.

- h1-m2-l1: before «A família almoça junta na sexta,» after «A família faz uma refeição junta na sexta,»
- h1-m2-l2: before «Uma semana depois do almoço,» after «Uma semana depois da refeição,»

**h1-m2-l2.** WHO's 12 months: "would normally have been evident for at least 12 months" became a conditional about appearing.

- before «e normalmente já teria aparecido por pelo menos 12 meses.»  
  after «e normalmente estar evidente há pelo menos 12 meses.»

**h1-m1-l2.** WHO term: "parceiro" in one sentence where the course says "companheiro"; the Brazilian term for the WHO category is kept.

- before «A OMS considera os comportamentos de controle de um parceiro como violência por parceiro íntimo.»  
  after «A OMS inclui os comportamentos de controle de um companheiro na violência por parceiro íntimo.»

**h1-m1-l3.** "After the authors corrected for missing studies" became "corrigiram a falta de estudos".

- before «depois que os autores corrigiram a falta de estudos,» after «depois que os autores corrigiram o efeito para os estudos que faltavam,»

**h1-m4-l3.** The module name in the table did not match the module title in `course.yml` ("A sua parte e a parte dela").

- before «| A sua parte e a parte dele |» after «| A sua parte e a parte dela |»

### Language

- course.yml: before «pedir que ela mostre o que gosta» after «pedir que ela mostre aquilo de que gosta»; before «title: Curioso» (masculine badge) after «title: Curiosidade»
- h1-m1-l1: before «com o que ela tirou do lugar.» after «com o que ela deixou de lado.» (one term, as in the table "O que ficou de lado"); before «quando ele tira o lugar de outras atividades» after «quando ele toma o lugar de outras atividades»; before «o que a tela tirou do lugar:» after «o que a tela deixou de lado:»
- h1-m1-l2: before «ou coisas de valor dadas.» after «ou dar coisas de valor.»; before «uma instituição de caridade do Reino Unido» after «uma organização sem fins lucrativos do Reino Unido»
- h1-m1-l3: before «Fiquei com pena.» ("I felt sorry" is regret, not pity) after «Me arrependi.»
- h1-m2-l3: before «Uma pergunta sobre quantidade é uma conferência,» after «Uma pergunta sobre quantidade é uma forma de fiscalizar,»; before «duas mostras são poucas para aprender algo» after «mostrar duas vezes é pouco para aprender algo»; before «e duas mostras bastam para isso» after «e duas vezes bastam para isso»
- h1-m3-l2: before «um recado» ("an errand"; recado is a message) after «uma tarefa na rua»; before «é um programa do tratamento de álcool e drogas» after «é um programa que vem do tratamento de problemas com álcool e drogas»; before «Os desenvolvedores o descrevem» after «Os criadores do programa o descrevem»; before «o que o CRAFT foi testado para fazer» after «aquilo para que o CRAFT foi testado»
- h1-m3-l3: before «depois de uma noite em claro» ("after a late night"; em claro is a sleepless night) after «depois de uma noite em que ela ficou acordada até tarde»; before «por causa de você mesmo» after «pelo seu próprio bem»; before «O que você deixaria de fazer falhou por causa do plano e não por sua causa» after «O gesto de deixar de fazer falhou por causa do plano, e não por sua causa»; before «pelo modo como ele deixou você» after «pelo jeito como você ficou depois dele»
- h1-m4-l1: before «não fizeram melhor do que a comparação» after «não se saíram melhor do que os grupos de comparação»; before «uma dica que alcança o celular de Rafael» after «uma dica que avança sobre o celular de Rafael»; before «Parece solitário.» after «Deve ser solitário.»
- h1-m4-l2: before «quando andou pela última vez à beira do rio» after «quando caminhou pela última vez à beira do rio»; before «quer ela fique ao lado dele, quer ande.» after «quer ela fique ao lado dele, quer saia para caminhar.»; before «"Então eu não valho ficar em casa?"» after «"Quer dizer que eu não mereço que você fique em casa?"»
- h1-m4-l3: before «Um convite que um "não" não custa.» after «Um convite em que um "não" não custa nada.»; before «com o seu custo» (reads as the reader's cost) after «com o custo que isso tem»; before «preocupação 8, contra 7, e três dias bons, contra um» after «preocupação 8 (antes, 7) e três dias bons (antes, um)»; before «atrás do que esta preocupação me custa» after «procurando o que esta preocupação me custa»; before «um médico que eu consiga alcançar» after «um médico a quem eu consiga recorrer»; before «Noites tardias» after «Noites que vão até tarde»; before «As horas dele e o celular dele continuam sendo dele para decidir.» after «Continua cabendo a ele decidir sobre as horas e o celular dele.»

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
