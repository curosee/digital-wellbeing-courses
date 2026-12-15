# h2: language check, Brazilian Portuguese (pt), round 1

Checker: Claude Opus 5.5 (the translator ran on Sonnet). Fixes were made directly in the translation files, as the lead decided for this round. `npm run check -- --course h2 --translations` reports 0 errors after the fixes.

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | 8dc0646daaeaeca0 | Claude Opus 5.5 | 2026-12-15 |
| h2-m1-l1 | fixed | dccefe7bb5a5cf41 | Claude Opus 5.5 | 2026-12-15 |
| h2-m1-l2 | fixed | f85cd3888c438016 | Claude Opus 5.5 | 2026-12-15 |
| h2-m1-l3 | fixed | f6c8d930029c3461 | Claude Opus 5.5 | 2026-12-15 |
| h2-m2-l1 | fixed | 550e3e30ae68c6b9 | Claude Opus 5.5 | 2026-12-15 |
| h2-m2-l2 | fixed | 64869c8d8972f553 | Claude Opus 5.5 | 2026-12-15 |
| h2-m2-l3 | fixed | e5dbbfd871d55907 | Claude Opus 5.5 | 2026-12-15 |
| h2-m3-l1 | fixed | 9ffbc3987902e327 | Claude Opus 5.5 | 2026-12-15 |
| h2-m3-l2 | fixed | 4b1a8dbd2164f583 | Claude Opus 5.5 | 2026-12-15 |
| h2-m3-l3 | fixed | 94e592f1be017768 | Claude Opus 5.5 | 2026-12-15 |
| h2-m4-l1 | fixed | e7d9108107d22aa1 | Claude Opus 5.5 | 2026-12-15 |
| h2-m4-l2 | fixed | 7232ff2b99034ba6 | Claude Opus 5.5 | 2026-12-15 |
| h2-m4-l3 | fixed | 6b038ea7d5335128 | Claude Opus 5.5 | 2026-12-15 |

## Fixes

Safety fixes first, then facts, then language. Each row quotes the text before and after.

### Safety

| File | Problem | Before | After |
| --- | --- | --- | --- |
| h2-m3-l1 | Safe test: gendered "seguro" for a reader of any gender; also in If that fails ("vou para onde me sinto seguro"). | "Eu me sinto seguro ao dizê-la?" / "vou para onde me sinto seguro e sigo" | "Eu me sinto em segurança ao dizê-la?" / "vou para onde me sinto em segurança e sigo" |
| h2-m3-l3 | "Go where you feel safe": gendered "seguro" in Try it, Check Q3 (right answer) and Get help. | "vá para onde você se sente seguro" (x3) | "vá para onde você se sente em segurança" (x3) |

### Facts

| File | Problem | Before | After |
| --- | --- | --- | --- |
| h2-m1-l1 | Check yourself Q2 changed the person from "her" to "him" and added "no jogo". | "Fazer ele ver que isso é um problema." / "depende de a outra pessoa concordar com você. Um objetivo como "Saber do que ele gosta no jogo" pode ser alcançado mesmo que ele não mude nada." | "Fazer com que ela veja que isso é um problema." / "depende de ela concordar com você. Um objetivo como "Saber do que ela gosta nisso" pode ser alcançado mesmo que ela não mude nada." |
| h2-m4-l1 | Figure dropped "Mostly" (left column and alt): the studies were not only about drinking, drugs, smoking and exercise. | "Álcool, drogas, cigarro, exercício; duas tentativas sobre internet" / alt "sobre álcool, drogas, cigarro ou exercício" | "Sobretudo álcool, drogas, cigarro, exercício; duas tentativas sobre o uso da internet" / alt "sobretudo sobre álcool, drogas, cigarro ou exercício" |
| h2-m4-l1 | "faded" rendered as "se desfizeram" (vanished); the reviews found effects that got smaller. | "benefícios pequenos que se desfizeram" | "benefícios pequenos que diminuíram com o tempo" |
| h2-m4-l1 | "matched to a stage" rendered as "combinada com"; "would not hold help back" unclear. | "era combinada com um estágio" / "A ajuda combinada com a prontidão não se saiu melhor ali, e os autores não reteriam a ajuda." | "era ajustada a um estágio" / "A ajuda ajustada à prontidão não se saiu melhor ali, e os autores não deixariam de oferecer ajuda." |

### Language

| File | Problem | Before | After |
| --- | --- | --- | --- |
| course.yml | "binds you both/too" rendered as "obriga" (description, goal 5, module h2-m3 summary), as in h2-m3-l2. | "um momento sem telas que obriga vocês dois." / "que obrigue você também" | "um momento sem telas que vale para vocês dois." / "que valha para você também" |
| course.yml | Description: "can share a week" rendered as "podem dividir uma", unclear. | "e os módulos 1 e 2 podem dividir uma." | "e os módulos 1 e 2 podem ficar na mesma semana." |
| h2-m1-l1 | Your guess feedback, unnatural. | "deixa para ela pouco mais que se defender." | "deixa para ela pouco a fazer além de se defender." |
| h2-m1-l2 | Feeling words were feminine adjectives for a reader of any gender; nouns fit after "sinto". | "triste, preocupada, sozinha, com raiva." | "tristeza, preocupação, solidão, raiva." |
| h2-m1-l2 | "né" outside dialogue (figure item). | "Você concorda, né?" | "Você concorda, não é?" |
| h2-m1-l2 | Get help: gender-neutral form. | "com quem você se sente seguro." | "com quem você se sente em segurança." |
| h2-m1-l3 | Unnatural word order. | "O sábado está a cinco dias." | "Faltam cinco dias para o sábado." |
| h2-m1-l3 | Get help: gender-neutral form, as in h2-m1-l2. | "com pessoas com quem você se sente seguro." | "com pessoas com quem você se sente em segurança." |
| h2-m2-l1 | Check Q3 feedback: "conferência" means a conference, not a check. | "soa como uma conferência." | "soa como uma fiscalização." |
| h2-m2-l1 | "te" mixed into the você register (Check Q1, the right answer). | "Uma hora em que ninguém te pergunte nada." | "Uma hora em que ninguém pergunte nada a você." |
| h2-m2-l1 | Unclear: the first repair does not explain itself, Laila does. | "O primeiro conserto dela se explica, e falha." | "No primeiro conserto, ela se explica, e isso falha." |
| h2-m2-l1 | Ungrammatical "a chama de o modo". | "e a chama de o modo de expressar empatia." | "e diz que ela é a forma de expressar empatia." |
| h2-m2-l1 | "ajudantes treinados" reads as a calque. | "uma forma de conversar que ajudantes treinados usam." | "uma forma de conversar usada por pessoas treinadas para ajudar." |
| h2-m2-l1 | Try it step 4: "Depois ... Depois" repeated. | "Depois fique em silêncio e conte devagar até cinco. Depois, anote" | "Então fique em silêncio e conte devagar até cinco. Mais tarde, anote" |
| h2-m2-l2 | "né" in Sofia's line; the English tag "yes?" is not marked as casual, and the figure in h2-m1-l2 uses "não é?". | "Mas você precisa ver gente de verdade também, né?" | "Mas você precisa ver gente de verdade também, não é?" |
| h2-m2-l2 | Same term as h2-m2-l1 for "trained helpers". | "a habilidade é emprestada de ajudantes treinados," | "a habilidade é emprestada de pessoas treinadas para ajudar," |
| h2-m2-l3 | Grammar error in Your guess feedback ("uma dessas cinco minutos"). | "A aula mostra uma dessas cinco minutos, com um deslize nela." | "A aula mostra uma dessas sessões de cinco minutos, com um deslize nela." |
| h2-m2-l3 | Literal "That is the timer" (translator unsure). | "Sofia: Esse é o cronômetro." | "Sofia: O cronômetro tocou." |
| h2-m2-l3 | Same term as h2-m2-l1 for "trained helpers". | "foram feitos para ajudantes treinados, e os ajudantes também nem sempre conseguem." | "foram feitos para pessoas treinadas para ajudar, e nem elas conseguem usá-los sempre." |
| h2-m2-l3 | "uma metade de uma" is a calque. | "Escutar é uma metade de uma conversa." | "Escutar é metade de uma conversa." |
| h2-m3-l1 | "checks or shuts out" was unclear (translator unsure); "conferir" alone does not say checking on a person. | "Uma frase que confere ou exclui não é um limite:" / "Pedir para ver cada compra é conferir." | "Uma frase que fiscaliza ou isola não é um limite:" / "Pedir para ver cada compra é fiscalizar." |
| h2-m3-l1 | Calque of "hold to the same line". | "Mantemos todo adulto em casa na mesma linha, e este é o nosso ponto de vista." | "Aplicamos a mesma regra a todo adulto da casa, e este é o nosso ponto de vista." |
| h2-m3-l1 | "Make it nine" rendered as "marque nove" (also in h2-m3-l2). | "Então marque nove, e eu venho." / "O "marque nove" de Nina" | "Então deixe para as nove, e eu venho." / "O "deixe para as nove" de Nina" |
| h2-m3-l1 | Clear test: "Ela" had no clear referent. | "Ela conseguiria repetir depois de ouvir uma vez?" | "A pessoa conseguiria repetir depois de ouvir uma vez?" |
| h2-m3-l1 | Check Q3, awkward. | "Quando você voltar de estar com os seus amigos" | "Quando você voltar para casa depois de ver os seus amigos" |
| h2-m3-l2 | "binds" rendered as "obriga" (forces); a shared moment applies to both. Same change in course.yml (description, goal, module h2-m3 summary) and h2-m4-l3. | "que obrigue você também" / "e obriga os dois." / "ele obriga os dois" | "que valha para você também" / "e vale para os dois." / "ele vale para os dois" |
| h2-m3-l2 | "Make it nine", as in h2-m3-l1. | "Marque nove, e eu venho." | "Deixe para as nove, e eu venho." |
| h2-m3-l2 | Check Q2 feedback: "checking", as in h2-m3-l1. | "pedir para ver o tempo de tela dele é conferir." | "pedir para ver o tempo de tela dele é fiscalizar." |
| h2-m3-l2 | If that fails: "longe sozinho" read as the phone being alone. | "aceito, e deixo meu próprio celular longe sozinho." | "aceito, e continuo, da minha parte, deixando o meu celular longe." |
| h2-m3-l3 | Boxes on paper rendered as "caixas" (physical boxes), six places. | "sete caixas" / "quatro caixas vazias" / "na caixa" | "sete quadrados" / "quatro quadrados vazios" / "no quadrado" |
| h2-m3-l3 | As in h2-m2-l1: the repair does not explain itself. | "O conserto dela se explica, e falha." | "No conserto, ela se explica, e isso falha." |
| h2-m3-l3 | Try it step 1, subjunctive misplaced. | "os celulares ficam onde uma ligação seja ouvida," | "os celulares ficam onde se possa ouvir uma ligação," |
| h2-m4-l1 | "trained helpers" as in h2-m2-l1, in the summary, Your guess, lesson, figure, Check Q1 and Takeaway (also h2-m4-l3). | "ajudantes treinados" / "Todo ouvinte era um ajudante em um programa de saúde." | "pessoas treinadas para ajudar" / "Todo ouvinte ajudava pessoas dentro de um programa de saúde." |
| h2-m4-l1 | Calques: "No test is not the same as no use", "I hoped so", "for the sake of", "Without looking back". | "Nenhum teste não é o mesmo que nenhuma utilidade" / "Ninguém. Eu esperava." / "por causa das próprias conversas" / "Sem olhar para trás" | "Não ter sido testado não é o mesmo que não ter utilidade" / "Ninguém. Era o que eu esperava." / "pelo valor das próprias conversas" / "Sem reler a aula" |
| h2-m4-l2 | "That is the timer", as in h2-m2-l3 (figure and dialogue). | "Esse é o cronômetro. Obrigada." / "E esse é o cronômetro." | "O cronômetro tocou. Obrigada." / "E o cronômetro tocou." |
| h2-m4-l2 | "also when" calque in summary, lesson and Takeaway (3 places). | "também quando a conversa vai bem" | "mesmo quando a conversa vai bem" |
| h2-m4-l2 | "anyway" rendered as "de qualquer jeito". | "e depois não consigo dormir de qualquer jeito." | "e depois não consigo dormir mesmo assim." |
| h2-m4-l3 | Your guess, right answer: "Ele" could be read as David. | "Ele não prometeu nada sobre o jogo dela." | "O curso não prometeu nada sobre o jogo dela." |
| h2-m4-l3 | Check Q2: "quiet" as "calma" made the walk option odd. | "A série é a única calma que eu tenho." / "A única calma que você tem." / "Uma caminhada também é calma." | "A série é o único sossego que eu tenho." / "O único sossego que você tem." / "Uma caminhada também dá sossego." |
| h2-m4-l3 | Get help: gender-neutral form. | "o quanto você está cansado." | "o tamanho do seu cansaço." |

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
