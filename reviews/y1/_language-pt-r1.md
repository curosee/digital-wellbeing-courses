# y1: language check, Brazilian Portuguese (pt), round 1

Checker: Claude Opus 5.5 (the translator ran on Sonnet). Fixes were made directly in the translation files, as the lead decided for this round. `npm run check -- --course y1 --translations` reports 0 errors after the fixes.

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | dbcfb5399e25c90b | Claude Opus 5.5 | 2026-12-15 |
| y1-m1-l1 | fixed | 77e8e6fbbe00d640 | Claude Opus 5.5 | 2026-12-15 |
| y1-m1-l2 | fixed | d136ffc5e5fb8995 | Claude Opus 5.5 | 2026-12-15 |
| y1-m1-l3 | fixed | 0b4e5db85fe61983 | Claude Opus 5.5 | 2026-12-15 |
| y1-m2-l1 | fixed | 3690f27d04eb3718 | Claude Opus 5.5 | 2026-12-15 |
| y1-m2-l2 | fixed | ce788d4d593dd9fc | Claude Opus 5.5 | 2026-12-15 |
| y1-m2-l3 | fixed | 3cd1e4839f99c839 | Claude Opus 5.5 | 2026-12-15 |
| y1-m3-l1 | fixed | f2b15dcde0a4f6a4 | Claude Opus 5.5 | 2026-12-15 |
| y1-m3-l2 | fixed | 7c4324ff79223802 | Claude Opus 5.5 | 2026-12-15 |
| y1-m3-l3 | fixed | fc95ab273112d0b8 | Claude Opus 5.5 | 2026-12-15 |
| y1-m4-l1 | fixed | dd03293147168aac | Claude Opus 5.5 | 2026-12-15 |
| y1-m4-l2 | fixed | 7d53a394637f3506 | Claude Opus 5.5 | 2026-12-15 |
| y1-m4-l3 | fixed | a044a8953f5ad4e6 | Claude Opus 5.5 | 2026-12-15 |

## Fixes

Safety fixes first, then facts, then language. Each row quotes the text before and after.

### Safety

| File | Problem | Before | After |
| --- | --- | --- | --- |
| y1-m1-l1 | "yourself included" in the image sentence was masculine only; the neutral form keeps every reader in it. | "de alguém com menos de dezoito anos, inclusive de você mesmo, nem como prova." | "de alguém com menos de dezoito anos, mesmo que seja você, nem como prova." |
| y1-m2-l1 | Get help: "If you lie awake" was masculine only ("fica acordado"), in both help sentences about sleep. | "Se você fica acordado na cama, acorda durante a noite" / "Se você fica acordado por causa de algo que aconteceu on-line," | "Se você não consegue pegar no sono, acorda durante a noite" / "Se você perde o sono por causa de algo que aconteceu on-line," |
| y1-m4-l1 | Get help image sentence: "yourself included" masculine only, as in y1-m1-l1. | "de alguém com menos de dezoito anos, inclusive de você mesmo." | "de alguém com menos de dezoito anos, mesmo que seja você." |
| y1-m4-l1 | Check Q3: "alone" masculine only in the option and feedback that tell a reader not to handle a threat alone. | "Você bloqueia a conta e resolve sozinho." / "Bloquear sozinho deixa você sozinho com isso," | "Você bloqueia a conta e resolve por conta própria." / "Só bloquear deixa você sem apoio," |

### Facts

| File | Problem | Before | After |
| --- | --- | --- | --- |
| y1-m3-l1 | "The author" of the 2026 review became "A autora", a gender the source does not give (lesson and Check Q2); es uses a neutral form too. | "A autora acrescenta que muitos estudos" / "A autora da revisão de 2026 escreve que" | "Quem assina a revisão acrescenta que muitos estudos" / "Quem assina a revisão de 2026 escreve que" |

### Language

| File | Problem | Before | After |
| --- | --- | --- | --- |
| course.yml | Badge titles were masculine for readers of any gender; "keeps you awake" also masculine (goal 4 and module 2 summary). | "Caçador de recursos" / "Observador atento" / "Leitor de evidências" / "o que manteve você acordado" / "O que mantém você acordado à noite" | "De olho nos recursos" / "Olhar atento" / "Leitura de evidências" / "o que tirou o seu sono" / "O que tira o seu sono à noite" |
| y1-m1-l1 | "chutar" (slang for guess) in Your guess and Check Q3; the register asks for no slang. | "A maioria chuta para baixo" / "A maioria chuta perto do registro" / "chutaram alto demais e outras baixo demais" / "ao número que tinha chutado" | "A maioria estima um tempo menor" / "A maioria estima um tempo perto do registro" / "estimaram acima do real e outras abaixo" / "ao número do seu palpite" |
| y1-m1-l1 | If that fails: "fim da aula" reads as the end of the lesson. | "do fim da aula até a hora de dormir." | "da saída da escola até a hora de dormir." |
| y1-m1-l1 | Get help: object missing. | "algo que preocupa:" | "algo que preocupa você:" |
| y1-m1-l2 | "keep feeds and games going" rendered as "em andamento" (in progress), in title, goal, Takeaway, y1-m1-l1 and course.yml (description, goal, module summary). | "recursos que mantêm feeds e jogos em andamento" / "que mantêm seu aplicativo mais usado em andamento" / "Feeds e jogos continuam em andamento por meio de recursos" | "recursos que não deixam feeds e jogos pararem" / "que prendem você no seu aplicativo mais usado" / "Feeds e jogos não param por causa de recursos" |
| y1-m1-l2 | "a place to stop" as "um lugar para parar" (5 places here, 1 in y1-m1-l3). | "tiram um lugar para parar" / "nada marca um lugar para parar" | "tiram um ponto de parada" / "nada marca um ponto de parada" |
| y1-m1-l2 | Agreement error. | "A maioria das pessoas eram adultos," | "A maior parte dos participantes era adulta," |
| y1-m1-l2 | Get help: "um pai, uma mãe" reads oddly. | "conte hoje a um pai, uma mãe ou outro adulto de confiança," | "conte hoje ao seu pai, à sua mãe ou a outro adulto de confiança," |
| y1-m1-l3 | "a place to stop", as in y1-m1-l2 (Your guess). | "e nada marca um lugar para parar." | "e nada marca um ponto de parada." |
| y1-m2-l1 | Title masculine only; same wording as course.yml. | "O que mantém você acordado à noite" | "O que tira o seu sono à noite" |
| y1-m2-l1 | "rested" masculine only (goal and Try it step 3). | "o quanto se sentiu descansado" / "o quanto você se sente descansado" | "quão descansado ou descansada você se sentiu" / "quão descansado ou descansada você se sente" |
| y1-m2-l1 | "late nights" as "noites tardias" (calque) in lesson, Try it and Check Q1; "and" should be "but". | "As noites tardias dela são as noites do grupo da turma. Três noites não provam nada e dão" / "na noite mais tardia" / "as noites tardias são as noites do grupo." | "As noites em que ela largou o celular mais tarde são as do grupo da turma. Três noites não provam nada, mas dão" / "na noite em que você largou o celular mais tarde" / "as noites em que o celular foi largado mais tarde são as do grupo." |
| y1-m2-l1 | Grammar: "preocupa ela" (alt), "votassem afirmações", summary repeated "noites". | "uma nova mensagem preocupa ela" / "que votassem afirmações" / "veja o que há nas suas noites." | "uma nova mensagem a deixa preocupada" / "que votassem sobre afirmações" / "veja o que acontece nas suas." |
| y1-m2-l2 | Colloquial object pronoun "ela" after a verb, outside dialogue (Check Q2 and its feedback). | "Saber protege ela?" / "como essas imagens afetam ela." / "quais contas deixam ela pior" | "Saber a protege?" / "como essas imagens a afetam." / "quais contas a deixam pior" |
| y1-m2-l2 | Figure note "kept out of many" read as "stored". | "Uma imagem é guardada entre muitas." | "De muitas imagens, só uma fica." |
| y1-m2-l3 | Get help: "being left out" was masculine only. | "como ameaças, mensagens maldosas ou ser deixado de fora," | "como ameaças, mensagens maldosas ou exclusão," |
| y1-m2-l3 | "drops it for match clips": "Abandona para" is unclear. | "Abandona para os melhores momentos da partida," | "Deixa de fazê-la nos melhores momentos da partida," |
| y1-m3-l1 | Your guess option: "passam muito mais mal" is not idiomatic. | "adolescentes que usam muito as redes sociais passam muito mais mal." | "adolescentes que usam muito as redes sociais ficam mal com muito mais frequência." |
| y1-m3-l2 | Your guess: "em andamento"; feedback: "se defendem" (defend themselves), indicative after "Que", missing object. | "manter a conversa em andamento?" / "As duas primeiras respostas se defendem" / "Que isso funciona melhor é opinião nossa. Não conhecemos nenhum estudo que tenha testado." | "fazer a conversa continuar?" / "As duas primeiras respostas são defesas" / "Que isso funcione melhor é opinião nossa. Não conhecemos nenhum estudo que tenha testado isso." |
| y1-m3-l3 | Your guess option and feedback were calques; "palpitado" is odd. | "Que um propósito por dia é tudo de que se precisa de um celular." / "Ela dá ao resto do dia algo para ficar ao lado." / "como tinha palpitado." | "Que um celular só é necessário para um propósito por dia." / "Ela dá ao resto do dia um ponto de comparação." / "como tinha dito no palpite." |
| y1-m4-l1 | "precisar" needs "de": "o que você precisa" (3 places). | "Diga que algo está errado e o que você precisa." / "diga mais uma vez o que você precisa." / "Ela diz que algo está errado e o que você precisa." | "... e do que você precisa." (3 places) |
| y1-m4-l1 | Masculine-only forms for a reader of any gender. | "Peça para ser ouvido primeiro." / "Você não precisa julgar isso sozinho." | "Peça que ouçam você primeiro." / "Você não precisa julgar isso sem ajuda." |
| y1-m4-l1 | Plan line: "mandado eu" is colloquial and "told" became "ordered". | "mesmo que tenham mandado eu guardar segredo." | "mesmo que tenham me pedido para guardar segredo." |
| y1-m4-l1 | "has left her phone face down since school" lost its sense. | "deixa o celular virado para baixo desde a escola." | "está com o celular virado para baixo desde que chegou da escola." |
| y1-m4-l2 | Boxes on paper as "caixas" (Try it and Check Q3). | "Desenhe sete caixas no papel." / "Suas sete caixas dizem" | "Desenhe sete quadrados no papel." / "Seus sete quadrados dizem" |
| y1-m4-l2 | Awkward clause. | "É opinião nossa que um momento é uma coisa justa de testar," | "É opinião nossa que vale a pena testar um momento," |
| y1-m4-l3 | Figure label: same wording as the module title; "keeps you" read as "mantém". | "O que mantém você em um aplicativo e uma pausa antes dele" | "O que prende você em um aplicativo e uma pausa antes dele" |
| y1-m4-l3 | "which minutes you decided on" lost its object; "onde você olha" needs "para"; "fim da aula" as in y1-m1-l1; "preocupado" masculine only. | "quais minutos você decidiu." / "onde você olha primeiro?" / "do fim da aula até a hora de dormir." / "mais preocupado do que antes." | "quais minutos foram decisão sua." / "para onde você olha primeiro?" / "da saída da escola até a hora de dormir." / "com mais preocupação do que antes." |

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
