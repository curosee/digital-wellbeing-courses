# y2: language check pt, round 1

Checker: Claude Opus 5.5, 2026-12-15. The checker fixed the problems in the translation files directly, as the lead asked for this round, and lists every change below.

`npm run check -- --course y2 --translations` after the fixes: 0 errors, 0 warnings (12 notes, all `card.abstract-cited` on the English files). The `source_hash` values match the English files. Footnote marks are the same in number and place in every lesson. The fixed `## Get help` sentences match `docs/help-wording.md` byte for byte (`grep -F`): the danger sentence and the teen sentence about yourself in all 12 lessons, the sentence about a friend in `y2-m1-l2` and `y2-m2-l1` only, as in the English. `## Get help` comes first in `y2-m4-l1` only, as in the English. Every `[x]` is in the English place and the options are in the English order. Numbers, dates, bodies and links match. No exclamation marks, emojis or dashes; times are written 19h00; decimal and thousands follow pt-style; no Portugal-only forms.

Worst problem: in all 12 lessons the text of the three plan lines (`**If:**`, `**Then:**`, `**If that fails:**`) had been left in English. Only the labels stay in English (docs/format.md, Translations). The y2-m3-l2 plan is a safety step ("tell one adult I trust today"). All 36 lines are now translated.

Terms aligned with the pt y1 course, which y2 links to: keep, adjust or drop is *manter, ajustar ou abandonar* (was *largar*), and the mood line is *melhor, igual ou pior* (was *para cima, igual, para baixo*). *Noites de escola* already matches y1.

Names: Nour in y2 (and in pt y3) is the same girl as in y1 (`reviews/y2/_cast.md`, `reviews/y3/_cast.md`), but the pt y1 translation renamed her Bianca. y2 keeps Nour, as y3 does; the lead should decide whether pt y1 goes back to Nour. Likewise Leo is *Leo* in pt y1 and y2 and *Léo* in pt y3. Not changed here (outside y2).

Kept on purpose: in y2-m2-l2, "the bac" and "the Konkur" stay as examples, as the lead decided. Cross-course link texts in y2 are generic ("o primeiro curso", "uma aula com os passos", "o próximo curso"); the one that names a lesson, "the pause from the first course" (y2-m1-l3 plan), now reads *pausa antes de um aplicativo, do primeiro curso*, after the pt title of y1-m1-l3, "Uma pausa antes de um aplicativo".

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | 8b3fed4d7d276396 | Claude Opus 5.5 | 2026-12-15 |
| y2-m1-l1 | fixed | 5a44157b59dd90d2 | Claude Opus 5.5 | 2026-12-15 |
| y2-m1-l2 | fixed | d5ebc0e13dae6f3e | Claude Opus 5.5 | 2026-12-15 |
| y2-m1-l3 | fixed | e2333d6393b51333 | Claude Opus 5.5 | 2026-12-15 |
| y2-m2-l1 | fixed | dc45d0a787ef526d | Claude Opus 5.5 | 2026-12-15 |
| y2-m2-l2 | fixed | d63b6c935c5d5828 | Claude Opus 5.5 | 2026-12-15 |
| y2-m2-l3 | fixed | 581afe67d7e60279 | Claude Opus 5.5 | 2026-12-15 |
| y2-m3-l1 | fixed | 3eca228e9e9cdc6a | Claude Opus 5.5 | 2026-12-15 |
| y2-m3-l2 | fixed | ecbf4b49d2325c4d | Claude Opus 5.5 | 2026-12-15 |
| y2-m3-l3 | fixed | ecc2149d3cec7712 | Claude Opus 5.5 | 2026-12-15 |
| y2-m4-l1 | fixed | 31299a237c9ca26a | Claude Opus 5.5 | 2026-12-15 |
| y2-m4-l2 | fixed | 0ed958b77deb1ef7 | Claude Opus 5.5 | 2026-12-15 |
| y2-m4-l3 | fixed | f03d52c8e7eb4922 | Claude Opus 5.5 | 2026-12-15 |

## Fixes

### Safety

- **y2-m3-l2**. Before: `**If:** I have told a chatbot about something that worries or hurts me, and no person knows it`  
  After: `**If:** contei a um chatbot algo que me preocupa ou me machuca, e nenhuma pessoa sabe disso`
- **y2-m3-l2**. Before: `**Then:** I tell one adult I trust today, in one sentence: "Something is on my mind, and so far I have only told a chatbot."`  
  After: `**Then:** conto hoje a um adulto de confiança, em uma frase: "Estou com uma coisa na cabeça e, até agora, só contei para um chatbot."`
- **y2-m3-l2**. Before: `**If that fails:** I cannot say it aloud. Then I write it on a note or in a message to that adult, and I give it today.`  
  After: `**If that fails:** não consigo dizer isso em voz alta. Então escrevo em um bilhete ou em uma mensagem para esse adulto, e entrego hoje.`
- **y2-m3-l2**. Before: `3. Leia a sua segunda regra. Uma noite você digita para um chatbot que se sente muito para baixo, e nenhuma pessoa sabe.`  
  After: `3. Leia a sua segunda regra. Uma noite, você se sente muito para baixo e conta isso a um chatbot, e nenhuma pessoa sabe.`
- **y2-m1-l1**. Before: `Você não está em apuros por contar.`  
  After: `Você não vai ter problemas por contar.`
- **y2-m4-l1**. Before: `Você não está em apuros por contar.`  
  After: `Você não vai ter problemas por contar.`
- **y2-m2-l1**. Before: `Você pode manter o celular por perto porque um amigo pode precisar de você durante a noite.`  
  After: `Talvez você mantenha o celular por perto porque um amigo ou uma amiga pode precisar de você durante a noite.`

### Facts and app labels

- **y2-m2-l2**. Before: `A autora escreve que os estudos`  
  After: `O autor escreve que os estudos`
- **y2-m3-l2**. Before: `uma organização americana de defesa dos direitos de crianças e famílias,`  
  After: `uma organização americana de defesa de direitos,`
- **y2-m2-l1**. Before: `label: Celular na prateleira. Despertador ligado, tela para baixo.`  
  After: `label: Celular na prateleira da porta, virado. Despertador ligado.`
- **y2-m1-l1**. Before: `ela se chama Resumo Programado, em Ajustes`  
  After: `ela se chama Resumo Agendado, em Ajustes`
- **y2-m3-l1**. Before: `o seu histórico de reprodução.`  
  After: `o seu histórico de exibição.`
- **y2-m3-l1**. Before: `pausar ou limpar o histórico de reprodução.`  
  After: `pausar ou limpar o histórico de exibição.`
- **y2-m1-l1**. Before: `em três lotes por dia ou nenhuma.`  
  After: `em três lotes por dia ou nunca.`

### Plan lines left in English

- **y2-m1-l1**. Before: `**If:** I am between two delivery times and I feel sure that I am missing something`  
  After: `**If:** estou entre dois horários de entrega e tenho certeza de que estou perdendo alguma coisa`
- **y2-m1-l1**. Before: `**Then:** I say the time of my next delivery to myself. If I still want to look, I open the app myself, once, and the setting stays on.`  
  After: `**Then:** repito para mim o horário da minha próxima entrega. Se ainda quiser olhar, abro o aplicativo eu mesmo, uma vez, e a configuração continua ativa.`
- **y2-m1-l1**. Before: `**If that fails:** my phone has no such setting, or the setting does not hold. Then I silence the two apps that send the most, and I open them at my three times. The app through which my family or my school reaches me stays on.`  
  After: `**If that fails:** meu celular não tem essa configuração, ou a configuração não funciona. Então silencio os dois aplicativos que mais enviam e abro esses aplicativos nos meus três horários. O aplicativo pelo qual minha família ou minha escola fala comigo continua ligado.`
- **y2-m1-l2**. Before: `**If:** a friend writes "you ignored me"`  
  After: `**If:** um amigo escreve "você me ignorou"`
- **y2-m1-l2**. Before: `**Then:** I repeat my answer time and my urgent route, and I say nothing about what kind of person my friend is.`  
  After: `**Then:** repito o meu horário de resposta e o meu jeito de chamar em caso de urgência, e não digo nada sobre que tipo de pessoa o meu amigo é.`
- **y2-m1-l2**. Before: `**If that fails:** I say it in person the next day, and I ask: "What would you need, to be sure that I will answer?"`  
  After: `**If that fails:** digo isso pessoalmente no dia seguinte e pergunto: "Do que você precisaria para ter certeza de que eu vou responder?"`
- **y2-m1-l3**. Before: `**If:** the limit screen appears and offers a way to lift the limit`  
  After: `**If:** a tela do limite aparece e oferece um jeito de tirar o limite`
- **y2-m1-l3**. Before: `**Then:** I count slowly to ten before I tap anything, as in [the pause from the first course](/courses/see-what-your-phone-does/lessons/y1-m1-l3). Then I choose, and a cross is allowed.`  
  After: `**Then:** conto devagar até dez antes de tocar em qualquer coisa, como na [pausa antes de um aplicativo, do primeiro curso](/courses/see-what-your-phone-does/lessons/y1-m1-l3). Depois escolho, e um xis é permitido.`
- **y2-m1-l3**. Before: `**If that fails:** I have lifted the limit on three evenings. Then I keep the limit, I keep marking with the hour, and after day 7 I adjust it.`  
  After: `**If that fails:** já tirei o limite em três noites. Então mantenho o limite, continuo marcando com a hora e, depois do dia 7, faço o ajuste.`
- **y2-m2-l1**. Before: `**If:** it is my time, and I am in the middle of a chat`  
  After: `**If:** chegou o meu horário e estou no meio de uma conversa no chat`
- **y2-m2-l1**. Before: `**Then:** I write "good night, I answer tomorrow", and I walk the phone to its place.`  
  After: `**Then:** escrevo "boa noite, respondo amanhã" e levo o celular até o lugar dele.`
- **y2-m2-l1**. Before: `**If that fails:** the place does not work, because the only socket is next to my bed or the room is too small. Then the phone lies face down, as far from my pillow as the cable allows, and only the alarm and calls from home make a sound.`  
  After: `**If that fails:** o lugar não funciona, porque a única tomada fica ao lado da minha cama ou o quarto é pequeno demais. Então o celular fica com a tela para baixo, o mais longe do travesseiro que o cabo permitir, e só o despertador e as ligações de casa fazem barulho.`
- **y2-m2-l2**. Before: `**If:** a task in the middle of my block needs the phone`  
  After: `**If:** uma tarefa no meio do meu bloco precisa do celular`
- **y2-m2-l2**. Before: `**Then:** I say the task aloud, for example "the code". I do only that, and I put the phone back.`  
  After: `**Then:** digo a tarefa em voz alta, por exemplo "o código". Faço só isso e guardo o celular de novo.`
- **y2-m2-l2**. Before: `**If that fails:** I notice that I am still on the phone. Then I take it to another room until the block ends, with the sound on for calls from home.`  
  After: `**If that fails:** percebo que ainda estou no celular. Então levo o celular para outro cômodo até o bloco terminar, com o som ligado para as ligações de casa.`
- **y2-m2-l3**. Before: `**If:** it is 30 minutes before I want to sleep`  
  After: `**If:** faltam 30 minutos para a hora em que quero dormir`
- **y2-m2-l3**. Before: `**Then:** my phone goes to its place, and I start my replacement.`  
  After: `**Then:** meu celular vai para o lugar dele, e eu começo o meu substituto.`
- **y2-m2-l3**. Before: `**If that fails:** the phone stayed with me. The next morning I write the real time, without a comment on myself, and tomorrow I start ten minutes earlier.`  
  After: `**If that fails:** o celular ficou comigo. Na manhã seguinte, escrevo a hora real, sem nenhum comentário sobre mim, e no dia seguinte começo dez minutos antes.`
- **y2-m3-l1**. Before: `**If:** a kind of post that I removed is in my feed again`  
  After: `**If:** um tipo de post que eu removi aparece de novo no meu feed`
- **y2-m3-l1**. Before: `**Then:** I do not watch it to the end. I mark it again, and I scroll on.`  
  After: `**Then:** não assisto até o fim. Marco de novo e sigo rolando.`
- **y2-m3-l1**. Before: `**If that fails:** it keeps returning, or my app has no such control. Then for one week I open the app through search, or through the view of the accounts I follow, and I leave the suggested feed alone.`  
  After: `**If that fails:** ele continua voltando, ou meu aplicativo não tem esse controle. Então, por uma semana, abro o aplicativo pela busca ou pela visualização das contas que sigo, e deixo de lado o feed de sugestões.`
- **y2-m3-l3**. Before: `**If:** a post leaves me worse, inside my two minutes or outside them`  
  After: `**If:** um post me deixa pior, dentro ou fora dos meus dois minutos`
- **y2-m3-l3**. Before: `**Then:** I use its control at once, without watching to the end, and I scroll on.`  
  After: `**Then:** uso o controle dele na hora, sem assistir até o fim, e sigo rolando.`
- **y2-m3-l3**. Before: `**If that fails:** I did not remove it in the moment. Then tonight I write its kind under "Out", and tomorrow I remove the first post of that kind.`  
  After: `**If that fails:** não removi o post na hora. Então, à noite, escrevo o tipo dele em "Sai" e, amanhã, removo o primeiro post desse tipo.`
- **y2-m4-l1**. Before: `**If:** the answer is no`  
  After: `**If:** a resposta é não`
- **y2-m4-l1**. Before: `**Then:** I ask one question: "What would you need to see, to try it for two weeks?" I write down what I hear.`  
  After: `**Then:** faço uma pergunta: "O que você precisaria ver para experimentar por duas semanas?" Anoto o que ouço.`
- **y2-m4-l1**. Before: `**If that fails:** the answer is no again, with no condition. Then the rule stands. I may ask once more in a week, with one new offer, and I accept the second answer.`  
  After: `**If that fails:** a resposta é não de novo, sem nenhuma condição. Então a regra continua valendo. Posso pedir mais uma vez daqui a uma semana, com uma oferta nova, e aceito a segunda resposta.`
- **y2-m4-l2**. Before: `**If:** my end point comes, and the screen offers one more`  
  After: `**If:** chega o meu ponto final e a tela oferece mais um`
- **y2-m4-l2**. Before: `**Then:** I stand up first, and I decide standing.`  
  After: `**Then:** primeiro me levanto, e decido em pé.`
- **y2-m4-l2**. Before: `**If that fails:** I went past my end point on two evenings. Then I change the end point, such as one match fewer or an earlier last start, and I keep the review date.`  
  After: `**If that fails:** passei do meu ponto final em duas noites. Então mudo o ponto final, por exemplo uma partida a menos ou um último início mais cedo, e mantenho a data de revisão.`
- **y2-m4-l3**. Before: `**If:** my two papers show no change, or a later time`  
  After: `**If:** meus dois papéis não mostram mudança, ou mostram um horário mais tarde`
- **y2-m4-l3**. Before: `**Then:** I read my papers from the four modules, and I underline one setting that I kept for a reason of my own.`  
  After: `**Then:** leio os meus papéis dos quatro módulos e sublinho uma configuração que mantive por um motivo meu.`
- **y2-m4-l3**. Before: `**If that fails:** my first paper is lost. Then tonight's two lines are my first, and I take them again in thirty days.`  
  After: `**If that fails:** perdi o meu primeiro papel. Então as duas linhas de hoje à noite passam a ser as primeiras, e eu as escrevo de novo daqui a trinta dias.`

### Terms, aligned with pt y1

- **y2-m1-l3** (every occurrence). Before: `manter, ajustar ou largar`  
  After: `manter, ajustar ou abandonar`
- **y2-m1-l3**. Before: `é uma para largar`  
  After: `é uma para abandonar`
- **y2-m1-l3**. Before: `- [ ] Largar e procurar`  
  After: `- [ ] Abandonar e procurar`
- **y2-m2-l3** (every occurrence). Before: `manter, ajustar ou largar`  
  After: `manter, ajustar ou abandonar`
- **y2-m2-l3**. Before: `você o mantém, ajusta ou larga.`  
  After: `você o mantém, ajusta ou abandona.`
- **y2-m2-l3**. Before: `- [ ] Largar o plano`  
  After: `- [ ] Abandonar o plano`
- **y2-m3-l2**. Before: `ajuste ou largue cada regra`  
  After: `ajuste ou abandone cada regra`
- **y2-m3-l3** (every occurrence). Before: `manter, ajustar ou largar`  
  After: `manter, ajustar ou abandonar`
- **y2-m3-l3**. Before: `Largue se a edição`  
  After: `Abandone se a edição`
- **y2-m4-l2** (every occurrence). Before: `manter, ajustar ou largar`  
  After: `manter, ajustar ou abandonar`
- **y2-m4-l3**. Before: `manter, ajustar ou largar`  
  After: `manter, ajustar ou abandonar`
- **y2-m4-l3**. Before: `posso largar as outras configurações`  
  After: `posso abandonar as outras configurações`
- **course.yml**. Before: `decidir se vai manter, ajustar ou largar`  
  After: `decidir se vai manter, ajustar ou abandonar`
- **y2-m3-l3**. Before: `| Para cima duas vezes, igual quatro vezes, para baixo uma vez |`  
  After: `| Melhor duas vezes, igual quatro vezes, pior uma vez |`
- **y2-m3-l3**. Before: `O único "para baixo" dela`  
  After: `O único "pior" dela`
- **y2-m3-l3**. Before: `escreva "para cima", "igual" ou "para baixo", como no primeiro curso`  
  After: `escreva "melhor", "igual" ou "pior", como no primeiro curso`
- **y2-m3-l3**. Before: `escreva uma linha de humor: para cima, igual ou para baixo.`  
  After: `escreva uma linha de humor: melhor, igual ou pior.`
- **y2-m3-l3**. Before: `Quatro das suas sete linhas de humor são "para baixo".`  
  After: `Quatro das suas sete linhas de humor são "pior".`

### Language

- **y2-m2-l1**. Before: `Esperamos que uma meia hora vazia leve você de volta ao celular.`  
  After: `Achamos provável que uma meia hora vazia leve você de volta ao celular.`
- **y2-m2-l1**. Before: `uma meia hora vazia é onde esperamos que o plano quebre.`  
  After: `uma meia hora vazia é onde achamos mais provável que o plano quebre.`
- **y2-m2-l1**. Before: `não parece nem possível nem adequado`  
  After: `não parece nem viável nem adequado`
- **y2-m3-l1**. Before: `Esperamos que um retorno aconteça nos primeiros dias.`  
  After: `Nos primeiros dias, é de se esperar que posts assim voltem.`
- **y2-m3-l1**. Before: `Esperamos que um olhar atento para julgar um vídeo conte do mesmo jeito`  
  After: `Achamos provável que um olhar atento para julgar um vídeo conte do mesmo jeito`
- **y2-m3-l1**. Before: `O deixar de seguir da Maya agiu só sobre o primeiro tipo.`  
  After: `Quando Maya deixou de seguir as contas, isso agiu só sobre o primeiro tipo.`
- **y2-m3-l1**. Before: `em ordem de tempo.`  
  After: `em ordem cronológica.`
- **y2-m3-l1**. Before: `note: Curtidas, seguidas e buscas também contam, dizem as páginas.`  
  After: `note: Curtidas, contas seguidas e buscas também contam, dizem as páginas.`
- **y2-m3-l1**. Before: `esconde os posts da conta e mantém o seguir.`  
  After: `esconde os posts da conta, e você continua seguindo.`
- **y2-m4-l3**. Before: `O celular dela foi para baixo uma hora e vinte minutos mais cedo.`  
  After: `Ela largou o celular uma hora e vinte minutos mais cedo.`
- **y2-m4-l3**. Before: `Ontem à noite o seu celular foi para baixo uma hora mais cedo do que no primeiro papel.`  
  After: `Ontem à noite você largou o celular uma hora mais cedo do que no primeiro papel.`
- **y2-m4-l3**. Before: `Hoje à noite ela retoma os seus dois números.`  
  After: `Hoje à noite ela anota de novo os dois números dela.`
- **y2-m2-l2**. Before: `É 17h00, e ela abre`  
  After: `São 17h00, e ela abre`
- **y2-m2-l2**. Before: `Elas foram pior quando`  
  After: `Elas se saíram pior quando`
- **y2-m2-l2**. Before: `em um relógio ou em um relógio de pulso, se você tiver.`  
  After: `em um relógio de parede ou de pulso, se você tiver.`
- **y2-m1-l2**. Before: `Combinem uma ligação e silencie depois disso.`  
  After: `Combine uma ligação com essa pessoa e só depois silencie.`
- **y2-m1-l2**. Before: `Qual resposta fica com a sua frase?`  
  After: `Qual resposta mantém a sua frase?`
- **y2-m2-l3**. Before: `e como você se sente descansado. A noite`  
  After: `e o quanto você se sente descansado. A noite`
- **y2-m2-l3**. Before: `A nota da manhã diz como você se sente descansado,`  
  After: `A nota da manhã diz o quanto você se sente descansado,`
- **y2-m2-l3**. Before: `Este teste muda o celular e mais nada.`  
  After: `Este teste muda o celular de lugar e mais nada.`
- **y2-m3-l2**. Before: `com um chatbot concordante ficou menos disposto`  
  After: `com um chatbot que tendia a concordar ficou menos disposto`
- **y2-m3-l2**. Before: `com uma companhia de IA diminuiu a solidão`  
  After: `com um companheiro de IA diminuiu a solidão`
- **y2-m4-l1**. Before: `> **Mãe:** Peça então. Não prometo nada.`  
  After: `> **Mãe:** Peça nesse dia. Não prometo nada.`
- **y2-m4-l1**. Before: `- Às dez eu mesmo levo o celular para a prateleira.`  
  After: `- Às dez eu mesma levo o celular para a prateleira.`
- **y2-m4-l2**. Before: `label: A regra diz "último início antes das 20h30". Ela começa.`  
  After: `label: Regra "último início antes das 20h30". A partida começa.`
- **y2-m4-l2**. Before: `Uma regra de casa é o seu responsável quem decide, e a resposta dele vale.`  
  After: `Quem decide uma regra de casa é o seu responsável, e a resposta dele vale.`
- **y2-m4-l2**. Before: `Uma regra de casa é o seu responsável quem decide. Mais uma semana`  
  After: `Quem decide uma regra de casa é o seu responsável. Mais uma semana`
- **y2-m4-l2**. Before: `### O que o jogo empurra para fora`  
  After: `### O que o jogo deixa de fora`
- **y2-m4-l2**. Before: `sobretudo quando o jogo empurra para fora outras atividades do dia a dia.`  
  After: `sobretudo quando o jogo toma o lugar de outras atividades do dia a dia.`
- **y2-m4-l2**. Before: `Se jogos ou séries empurram para fora o seu sono, a escola, os amigos ou o seu humor,`  
  After: `Se jogos ou séries tiram espaço do seu sono, da escola, dos amigos ou do seu humor,`
- **y2-m1-l3**. Before: `faça uma marca: um certo se a configuração se manteve`  
  After: `faça uma marca: um sinal de certo se a configuração se manteve`
- **y2-m1-l3**. Before: `4. Toda noite, marque um certo, ou um xis e a hora.`  
  After: `4. Toda noite, marque um sinal de certo, ou um xis e a hora.`

### Notes on the fixes

- y2-m3-l2, check question 3: *um chatbot que se sente muito para baixo* reads as "a chatbot that feels very low"; the reader is the one who feels low.
- *Você não está em apuros por contar* (y2-m1-l1, y2-m4-l1) is not idiomatic; *Você não vai ter problemas por contar* keeps the only meaning: you are not punished for telling.
- *Esperamos que* (y2-m2-l1, y2-m3-l1) means "we hope that" in Portuguese; the English "we would expect" is a forecast, now *achamos provável que* / *é de se esperar*.
- *foi para baixo* (y2-m4-l3) for "went down" reads as a physical direction; now *largou o celular*, as in the two fixed lines.
- y2-m2-l2: Douglas A. Parry is the author of the cited meta-analysis; *A autora* gave a wrong gender. y2-m3-l2: "a US advocacy organisation" had gained "of children and families".
- y2-m1-l1: Apple's pt-BR label for Scheduled Summary is *Resumo Agendado*; y2-m3-l1: YouTube's pt-BR label is *histórico de exibição*. Both were flagged by the translator; settings move, so a later check of the live menus is still useful.
- y2-m2-l1 figure: the label had lost "by the door"; the new label fits the 60-character limit, with *virado* for "screen down".
- y2-m4-l2 figure: *Ela começa* made the rule start, not the match.

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
