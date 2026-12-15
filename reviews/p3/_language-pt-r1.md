# p3: language check, pt, round 1

Checker: Claude Opus 5.5 (the translator was Sonnet). Date: 2026-12-15. Source: courses/p3 at the hashes in each translation's `source_hash`.

Every lesson was compared with its English source sentence by sentence; every safety sentence (danger, help, police, proof, paying, deleting, copying, ages, amounts) word by word. All 13 `## Get help` sections hold the exact pt danger sentence and the parent sentence of docs/help-wording.md. Numbers, footnote marks, link targets, `###` headings, dialogue lines, figure entries and the place of every `[x]` match the English. Fixes were made directly in the translation files, as the lead decided.

`npm run check -- --course p3 --translations`: 0 errors, 0 warnings (5 notes, all on the English source cards).

## Verdicts

| Lesson     | Verdict | Hash             | Checker         | Date       |
| ---------- | ------- | ---------------- | --------------- | ---------- |
| course.yml | fixed   | cd3769a712278658 | Claude Opus 5.5 | 2026-12-15 |
| p3-m1-l1   | fixed   | b3618f3a7391118f | Claude Opus 5.5 | 2026-12-15 |
| p3-m1-l2   | fixed   | f6a60b915b1dbe75 | Claude Opus 5.5 | 2026-12-15 |
| p3-m1-l3   | pass    | 046a98ac629f1d63 | Claude Opus 5.5 | 2026-12-15 |
| p3-m2-l1   | fixed   | a6853e51a6a7ded3 | Claude Opus 5.5 | 2026-12-15 |
| p3-m2-l2   | fixed   | e4218e7a0fdee35d | Claude Opus 5.5 | 2026-12-15 |
| p3-m2-l3   | fixed   | 7933721b4f164029 | Claude Opus 5.5 | 2026-12-15 |
| p3-m2-l4   | fixed   | ecd115201e737aa3 | Claude Opus 5.5 | 2026-12-15 |
| p3-m3-l1   | fixed   | 16e14d394123beeb | Claude Opus 5.5 | 2026-12-15 |
| p3-m3-l2   | fixed   | 01700bab40c47f7e | Claude Opus 5.5 | 2026-12-15 |
| p3-m3-l3   | fixed   | 7d9f6d3ed62d4ae6 | Claude Opus 5.5 | 2026-12-15 |
| p3-m4-l1   | fixed   | ac4027e13de62c8b | Claude Opus 5.5 | 2026-12-15 |
| p3-m4-l2   | fixed   | c3fcf40555515925 | Claude Opus 5.5 | 2026-12-15 |
| p3-m4-l3   | fixed   | a6d451fc64deeb13 | Claude Opus 5.5 | 2026-12-15 |

## Fixes

### Safety

1. **p3-m2-l1**. "se meter em encrenca" suggests the child caused it; the source says the child will not be in trouble or blamed.
   - Before: Ele sugere dizer à criança com antecedência que ela não vai se meter em encrenca nem ser culpada.
   - After: Ele sugere dizer à criança com antecedência que ela não vai ter problemas nem levar a culpa.
2. **p3-m2-l1**. Same: "in trouble with me" is about the parent's reaction, not the child's fault.
   - Before: Você não vai se meter em encrenca comigo."
   - After: Você não vai ter problemas comigo por isso."
3. **p3-m2-l2**. "encrencado" is colloquial, masculine, and can read as "you got yourself into trouble"; same wording as the promise in p3-m2-l1.
   - Before: Carlos diz: "A culpa não é sua. Você não está encrencado comigo. Fico feliz
   - After: Carlos diz: "A culpa não é sua. Você não vai ter problemas comigo. Fico feliz
4. **p3-m2-l2**. The card's first sentence must fit a girl too.
   - Before: note: '"A culpa não é sua. Você não está encrencado comigo."'
   - After: note: '"A culpa não é sua. Você não vai ter problemas comigo."'
5. **p3-m2-l2**. "no threat back": without "de volta" it could read as "there is no threat".
   - Before: note: Nem resposta, nem negociação, nem ameaça. Fique com seu filho.
   - After: note: Nem resposta, nem negociação, nem ameaça de volta. Fique com seu filho.
6. **p3-m2-l3**. "cannot be relied on" (translator flagged "não é confiável", which says "untrustworthy"); same wording in the four places.
   - Before: é um programa, tende a concordar e não é confiável numa crise."
   - After: é um programa, tende a concordar e não dá para contar com ele numa crise."
7. **p3-m2-l3**.
   - Before: 3. **Numa crise, não é confiável.**
   - After: 3. **Numa crise, não dá para contar com ele.**
8. **p3-m2-l3**.
   - Before: Num dia muito ruim ele não é confiável, então procure uma pessoa."
   - After: Num dia muito ruim não dá para contar com ele, então procure uma pessoa."
9. **p3-m2-l3**.
   - Before: tende a concordar e, numa crise, não é confiável.
   - After: tende a concordar e, numa crise, não dá para contar com ele.
10. **p3-m2-l4**. Same first sentence as p3-m2-l2, and fits a girl too.

- Before: "Seja o que for que tenha acontecido antes, você não está encrencado comigo."
- After: "Seja o que for que tenha acontecido antes, você não vai ter problemas comigo."

11. **p3-m2-l4**. Word for word the first sentence of the six steps.

- Before: "A culpa não é sua. Você não está encrencado comigo. Fico feliz que você tenha me contado."
- After: "A culpa não é sua. Você não vai ter problemas comigo. Fico feliz que você tenha me contado."

12. **p3-m3-l1**. "serviço de violência doméstica" is unclear; "a service for family violence" is a support service.

- Before: ao seu médico ou a um serviço de violência doméstica do seu país.
- After: ao seu médico ou a um serviço de apoio em casos de violência doméstica do seu país.

13. **p3-m3-l3**. The comma placement made it "tells you, in another home" instead of "something in another home".

- Before: Se seu filho contar algo, em outra casa, que o assuste ou que não seja seguro, não espere o dia sete.
- After: Se seu filho contar algo que acontece em outra casa e que o assusta ou não é seguro, não espere o dia sete.

14. **p3-m3-l3**. Same wording as the first sentence of the six steps.

- Before: e não está encrencado por contar.
- After: e não vai ter problemas por contar.

### Facts and meaning

15. **course.yml**. "at home" and "about one module a week" were dropped; "Prepara-se" opening a sentence reads European; "traz" for "bring along"; trimmed to 597 characters to stay under 600.

- Before: Um terceiro curso para mães, pais e cuidadores de crianças e adolescentes de 0 a 17 anos, com a maioria dos exemplos entre 9 e 16. Você pratica a conversa que mantém seu filho contando as coisas a você. Prepara-se para o dia em que algo der errado na internet, como bullying ou uma ameaça por causa de uma imagem. Depois traz outros adultos e passa decisões ao seu filho, uma de cada vez. Cada aula termina com uma coisa pequena para fazer em casa. A leitura leva cerca de uma hora e quinze minutos. As tarefas levam de cinco a seis semanas, um módulo por semana; as do módulo 2 podem pedir duas.
- After: Um terceiro curso para mães, pais e cuidadores de crianças e adolescentes de 0 a 17 anos, com a maioria dos exemplos entre 9 e 16. Você pratica a conversa que mantém seu filho contando coisas a você. Você se prepara para o dia em que algo der errado on-line, como bullying ou ameaça por causa de uma imagem. Depois envolve outros adultos e passa decisões ao seu filho, uma de cada vez. Cada aula termina com algo pequeno para fazer em casa. A leitura leva cerca de uma hora e quinze. As tarefas em casa levam de cinco a seis semanas, cerca de um módulo por semana; as do módulo 2 podem pedir duas.

16. **p3-m1-l2**. "take the tone back" read as "recover the tone"; "dele" had no referent.

- Before: Você gritou ou tirou o celular da mão dele. Cinco passos recuperam o tom em até um dia e mantêm a regra de pé,
- After: Você gritou ou arrancou o celular do seu filho. Em cinco passos, você volta atrás no tom em até um dia e mantém a regra de pé,

17. **p3-m1-l2**. "retomado" means resumed, the opposite of taken back.

- Before: A regra fica, e o tom é retomado.
- After: A regra fica, e você volta atrás no tom.

18. **p3-m2-l1**. "potentially" dropped; shortened to stay within the 200-character caption limit.

- Before: EUA, 2020, 9 a 17 anos que não contaram a ninguém sobre algo on-line prejudicial; vários motivos permitidos. De dez, não mostrados: medo da polícia 15, sentir-se culpado 15 e três com 8% ou menos.
- After: EUA, 2020, 9 a 17 anos que não contaram a ninguém uma situação on-line potencialmente prejudicial; vários motivos possíveis. De dez, não aparecem: medo da polícia 15, culpa 15 e três com 8% ou menos.

19. **p3-m2-l3**. "In this one study" hedge restored.

- Before: - Neste estudo, depender da IA não previu preocupação ou humor baixo depois
- After: - Neste único estudo, depender da IA não previu preocupação ou humor baixo depois

20. **p3-m2-l4**. "Quanto à" said the missing study was about the daily question; the source means "as with the daily question".

- Before: Quanto à pergunta diária, não encontramos nenhum estudo.
- After: Como no caso da pergunta diária, não encontramos nenhum estudo.

21. **p3-m3-l1**. "Ele" read as Lucas sleeping in the kitchen; the source means the tablet.

- Before: > **Avó:** Ele pode dormir na cozinha, ao lado do meu rádio.
- After: > **Avó:** O tablet pode dormir na cozinha, ao lado do meu rádio.

22. **p3-m3-l2**. "Lidos" agreed with the episodes (episodes read together); the source means the card is read together.

- Before: note: Lidos juntos antes de a tela ser ligada.
- After: note: Lemos juntos antes de a tela ser ligada.

23. **p3-m4-l1**. "from about 10 to 14": "about" dropped.

- Before: aconselha monitoramento por adultos dos 10 aos 14 anos,
- After: aconselha monitoramento por adultos de cerca de 10 a 14 anos,

### Language

24. **course.yml (3x), p3-m3-l2 (3x), p3-m3-l3 (1x)**. "rotina de final" is not idiomatic for "ending routine"; p3-m3-l2 summary also lost "sua" to stay under 300.

- Before: rotina de final
- After: rotina de encerramento

25. **course.yml**. Flagged by translator; "Construtor" is masculine and literal.

- Before: title: Construtor de equipe
- After: title: Trabalho em equipe

26. **p3-m1-l1**. Printable name left in English.

- Before: Há mais ideias em [Connection first](/printables/connection-first).
- After: Há mais ideias em [Primeiro, a conexão](/printables/connection-first).

27. **p3-m1-l1**.

- Before: Não encontramos nenhum teste dessas habilidades entre pai ou mãe e filho,
- After: Não encontramos nenhum teste dessas habilidades entre um pai ou uma mãe e seu filho,

28. **p3-m1-l2**. "noite de aula" reads as an evening class.

- Before: São 23h50 de uma noite de aula.
- After: São 23h50 de uma noite antes de dia de aula.

29. **p3-m1-l2**. Same verb as the dialogue.

- Before: Ele abre a porta, tira o celular das mãos de Davi e grita:
- After: Ele abre a porta, arranca o celular das mãos de Davi e grita:

30. **p3-m1-l2**.

- Before: A parte dele termina quando ele disse.
- After: A parte dele está cumprida quando ele diz o que tinha a dizer.

31. **p3-m1-l2**.

- Before: Se a briga terminou em agressão ou em coisas quebradas,
- After: Se a briga terminou em agressão física ou em coisas quebradas,

32. **p3-m1-l2**.

- Before: Se as brigas por causa de telas terminam em agressão, em coisas quebradas
- After: Se as brigas por causa de telas terminam em agressão física, em coisas quebradas

33. **p3-m1-l2**.

- Before: "A combinação começa depois da prateleira, então a prateleira deixa você de fora."
- After: "O grupo combina tudo depois da hora da prateleira, então a prateleira deixa você de fora."

34. **p3-m2-l1**. Flagged by translator.

- Before: Uma promessa de que nada jamais vai mudar não é uma que um pai ou uma mãe consiga cumprir.
- After: Um pai ou uma mãe não consegue cumprir a promessa de que nada jamais vai mudar.

35. **p3-m2-l1**. One term for screenshot ("print") in the course.

- Before: Caso contrário, guarde as mensagens e as postagens como capturas de tela.
- After: Caso contrário, tire prints das mensagens e das postagens.

36. **p3-m2-l1**. "obrigado" is masculine; the reader may be a mother.

- Before: **Then:** digo "obrigado por me contar" primeiro,
- After: **Then:** digo primeiro "que bom que você me contou",

37. **p3-m2-l1**. The sentence lacked its object.

- Before: Diga uma promessa num dia calmo e cumpra.
- After: Diga uma promessa num dia calmo e cumpra-a.

38. **p3-m2-l2**. The sentence said "any answer is an answer".

- Before: Qualquer resposta, até um aviso, é uma resposta, e as respostas pioram as coisas.
- After: Qualquer mensagem, até um aviso, é uma resposta, e as respostas pioram as coisas.

39. **p3-m2-l2**.

- Before: **If that fails:** estou abalado demais para pensar,
- After: **If that fails:** estou abalado ou abalada demais para pensar,

40. **p3-m2-l3**. "organização de defesa" alone reads as a defence body.

- Before: A Common Sense Media, uma organização de defesa, ouviu
- After: A Common Sense Media, uma organização de defesa de direitos, ouviu

41. **p3-m2-l3**. "contado" can read as "told".

- Before: Os autores acrescentam que alguns adolescentes podem ter contado qualquer chatbot.
- After: Os autores acrescentam que alguns adolescentes podem ter incluído qualquer chatbot na resposta.

42. **p3-m2-l4**. Flagged by translator.

- Before: Dos que tinham passado por uma, 41% tinham feito isso.
- After: Entre os que tinham passado por uma, 41% de fato contaram.

43. **p3-m2-l4**.

- Before: 4. Mantenha em dois minutos.
- After: 4. Não passe de dois minutos.

44. **p3-m3-l1**. Flagged by translator; more natural.

- Before: O "não" de um adulto é definitivo. Marcos mantém
- After: Quando um adulto diz não, é não. Marcos mantém

45. **p3-m3-l1**.

- Before: > O "não" de um adulto é definitivo. Uma criança
- After: > Quando um adulto diz não, é não. Uma criança

46. **p3-m3-l1**. Agreement ("tudo, menos uma").

- Before: Risque tudo, menos uma. Nós ficaríamos com a das noites.
- After: Risque todos os itens, menos um. Nós ficaríamos com o das noites.

47. **p3-m3-l1**. "Obrigado" is masculine; the reader may be a mother.

- Before: - [x] "Obrigado por todas as tardes. Gostaria
- After: - [x] "Agradeço por todas as tardes. Gostaria

48. **p3-m3-l1**. Same, gender-neutral.

- Before: "Li muito sobre telas e estou preocupado com o que ela assiste aqui."
- After: "Li muito sobre telas e tenho uma preocupação com o que ela assiste aqui."

49. **p3-m3-l2**. Same term for "hitting" as p3-m1-l2.

- Before: Se os finais vêm com agressão, mordidas,
- After: Se os finais vêm com agressão física, mordidas,

50. **p3-m3-l2**.

- Before: **Then:** guardo-o sem comentar.
- After: **Then:** guardo o cartão sem comentar.

51. **p3-m3-l3**. "por causa dele" had no clear referent.

- Before: | × Ele chorou por causa dele. Eu disse
- After: | × Ele chorou pedindo o tablet. Eu disse

52. **p3-m3-l3**. "trabalha sozinho" reads as employment.

- Before: Se você trabalha sozinho, a semana é para o seu final adaptado.
- After: Se você faz isso sozinho, a semana é para a sua rotina de encerramento adaptada.

53. **p3-m3-l3**.

- Before: ### Se você trabalha sozinho
- After: ### Se você faz isso sozinho

54. **p3-m3-l3**.

- Before: Você também pode dar a semana ao [final adaptado]
- After: Você também pode dedicar a semana à [rotina de encerramento adaptada]

55. **p3-m3-l3**. Printable label left in English; p1 pt says "Uma semana de marcas".

- Before: Use a coluna Noite de "One week of marks" no
- After: Use a coluna Noite de "Uma semana de marcas" no

56. **p3-m3-l3**. Same as p3-m2-l1; "obrigado" is masculine.

- Before: - [x] Diz "obrigado por me contar", não pergunta
- After: - [x] Diz "que bom que você me contou", não pergunta

57. **p3-m4-l1**. "trava" means it freezes; the source says the limit locks it.

- Before: o celular de Letícia trava.
- After: o celular de Letícia se bloqueia.

58. **p3-m4-l1**. "noites de aula" reads as evening classes.

- Before: caption: As noites de aula da Letícia
- After: caption: As noites de dias de aula da Letícia

59. **p3-m4-l1**.

- Before: | Noites de aula, até o celular
- After: | Noites de dias de aula, até o celular

60. **p3-m4-l1**. Gender-neutral.

- Before: faça só os passos 1 e 2, sozinho.
- After: faça só os passos 1 e 2, por conta própria.

61. **p3-m4-l2**. "noites de aula" reads as evening classes (as in p3-m4-l1).

- Before: sua filha comanda sozinha as noites de aula dela.
- After: sua filha comanda sozinha as noites de dias de aula dela.

62. **p3-m4-l2**.

- Before: Esta semana as noites de aula são dela,
- After: Esta semana as noites de dias de aula são dela,

63. **p3-m4-l2**. Grammar.

- Before: Uma folha que você preenche sobre ele é vigiar,
- After: Preencher uma folha sobre ele é vigiar,

64. **p3-m4-l2**. "tira o papel da primeira" reads as removing it.

- Before: A última aula tira o papel da primeira.
- After: A última aula traz de volta o papel da primeira aula.

65. **p3-m4-l2**. "sua" read as the parent's week.

- Before: Que uma criança aprenda mais com uma semana sua do que com um limite
- After: Que uma criança aprenda mais com uma semana que é dela do que com um limite

66. **p3-m4-l3**. Same term as the linked p2-m4-l3 in pt ("os seis arranjos").

- Before: Se você também conta os seis ajustes do [segundo curso]
- After: Se você também conta os seis arranjos do [segundo curso]

67. **p3-m4-l3**. Same wording as p3-m3-l1.

- Before: - O "não" de outro adulto é definitivo, e a criança
- After: - Quando outro adulto diz não, é não, e a criança

68. **p3-m4-l3**. "desbotam" is literal (colours fading).

- Before: Uma folha na parede e uma lista longa desbotam quando ninguém olha.
- After: Uma folha na parede e uma lista longa caem no esquecimento quando ninguém olha para elas.

69. **p3-m4-l3**.

- Before: Outra desbotou: ela não repete
- After: Outra se perdeu: ela não repete

70. **p3-m4-l3**.

- Before: Circule uma coisa que desbotou e escreva
- After: Circule uma coisa que se perdeu e escreva

## Left as they are

- "Passagem de bastão" (badge for Handover): a common, plain expression; kept.
- "Aperte parar" / "Apertar parar" (m3-l2): kept to match the pt of p2-m3-l1 ("aperta parar").
- "o outro genitor": formal, but gender-neutral and understood; kept.
- "Obrigado" in Marcos's own lines and in the Day 7 answers ("Três noites de quatro. Obrigado."): generic masculine, kept; changed only where a reader's line stood alone as a full sentence of thanks.
- Cross-course links in p3 use descriptive text in English ("the second course", "weekly check-in"), not lesson titles, so none needed to match a pt title. The one shared term, the six set-ups of p2-m4-l3, now matches its pt ("os seis arranjos").

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
