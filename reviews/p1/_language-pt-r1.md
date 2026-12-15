# p1: language check pt, round 1

Checked against the English `course.yml` and 13 lessons, `docs/pt-style.md`, `docs/help-wording.md`, "Registers" in `docs/standard.md`, "Translations" in `docs/format.md`, the language checker prompt and safety checklist in `docs/playbook.md`, and `reviews/p1/_translation-pt.md`. As the lead decided for this round, the checker fixed the problems directly in `translations/pt/p1/` instead of listing them for the translator.

The fixed help sentences under `## Get help` are word for word those of `docs/help-wording.md` (pt) in all 13 lessons, in the place the English has them; the self-harm sentence appears exactly where the English has it. Numbers, years, footnote marks, links, right answers, `[x]` places and option order match the English. Times are written 19h40, decimals with a comma, no Portugal-only forms, no exclamation marks, no emojis, no dashes as punctuation. Caps hold: course description 573 characters, every summary and goal under 300. Links inside p1 use the pt titles of their target lessons or a faithful short form ("cinco dias de observação", "aula sobre uso intenso", "aula sobre perguntar", "rotina sem o seu celular", "sete dias no mapa"); p1 has no link to a lesson of another course (the link to p2 is to the course, "o próximo curso").

The translation was careful and natural. The repeated problems were "algo inseguro" for "something unsafe" (4 lessons), the calque "Não termine primeiro os cinco / sete dias", colloquial "Mostra pra mim" and "convide eles" written as the method's model sentence, and one figure whose labels misread the study (m2-l2).

`npm run check -- --course p1 --translations`: 0 errors, 0 warnings (13 notes on the English sources only).

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | 5a4b462d5674e223 | Claude Opus 5.5 | 2026-12-15 |
| p1-m1-l1 | fixed | 37107938d6433446 | Claude Opus 5.5 | 2026-12-15 |
| p1-m1-l2 | fixed | 336bbaba5528350a | Claude Opus 5.5 | 2026-12-15 |
| p1-m1-l3 | fixed | fc968b982d036015 | Claude Opus 5.5 | 2026-12-15 |
| p1-m1-l4 | fixed | b77b7521d94bccde | Claude Opus 5.5 | 2026-12-15 |
| p1-m2-l1 | fixed | 44bfd896226c5031 | Claude Opus 5.5 | 2026-12-15 |
| p1-m2-l2 | fixed | d6d3872c05499a64 | Claude Opus 5.5 | 2026-12-15 |
| p1-m2-l3 | fixed | 2c43f6622d94f24d | Claude Opus 5.5 | 2026-12-15 |
| p1-m3-l1 | fixed | c6f4f178e2cc035f | Claude Opus 5.5 | 2026-12-15 |
| p1-m3-l2 | fixed | 5d011c1c0d41cad0 | Claude Opus 5.5 | 2026-12-15 |
| p1-m3-l3 | fixed | 178b2fe7e133df07 | Claude Opus 5.5 | 2026-12-15 |
| p1-m4-l1 | fixed | 393839617407824e | Claude Opus 5.5 | 2026-12-15 |
| p1-m4-l2 | fixed | a25c14c1aac4bc3c | Claude Opus 5.5 | 2026-12-15 |
| p1-m4-l3 | fixed | f0a1ede73b392340 | Claude Opus 5.5 | 2026-12-15 |

## Fixes

### Safety

**p1-m1-l1.** "Inseguro" means insecure (a feeling); the English says unsafe.

- p1-m1-l1: before «Se seu filho mostrar algo inseguro no aplicativo»  
  after «Se seu filho mostrar algo que não é seguro no aplicativo»

**p1-m1-l2.** Same as m1-l1: "inseguro" for unsafe.

- p1-m1-l2: before «Seu filho pode mostrar algo inseguro, como»  
  after «Seu filho pode mostrar algo que não é seguro, como»

**p1-m1-l4.** "Inseguro" for unsafe; "Não termine primeiro os cinco/sete dias" is a calque that can read as "do not finish"; the English means "do not wait for the end".

- p1-m1-l4: before «Se algo for inseguro ou assustador, na tela ou no cômodo»  
  after «Se algo for perigoso ou assustador, na tela ou no cômodo»
- p1-m1-l4: before «Se algo for inseguro ou assustador, intervenho na hora.»  
  after «Se algo for perigoso ou assustador, intervenho na hora.»
- p1-m1-l4: before «Não termine primeiro os cinco dias se suas anotações»  
  after «Não espere chegar ao fim dos cinco dias se suas anotações»

**p1-m2-l3.** Same as m1-l1: "inseguro" for unsafe.

- p1-m2-l3: before «Se seu filho mostrar ou contar algo inseguro, agradeça»  
  after «Se seu filho mostrar ou contar algo que não é seguro, agradeça»

**p1-m3-l3.** "Fique ao alcance" did not say whose reach; the English means stay within reach of the child in the bath.

- p1-m3-l3: before «Com uma criança pequena no banho ou perto de água, fique ao alcance, seja o que for que tocar.»  
  after «Com uma criança pequena no banho ou perto de água, fique ao alcance da criança, seja o que for que tocar.»

**p1-m4-l2.** Same calque as m1-l4.

- p1-m4-l2: before «Não termine primeiro os sete dias se a página mostrar»  
  after «Não espere chegar ao fim dos sete dias se a página mostrar»

### Facts

**p1-m2-l1.** The option dropped "both".

- p1-m2-l1: before «- [ ] Dois sinais que duraram um mês ou mais.»  
  after «- [ ] Dois sinais que duraram, os dois, um mês ou mais.»

**p1-m2-l2.** The figure labels said "with / without technology use", which misreads the study: the bars are the part of the differences linked or not linked with technology use. "Lidos como resumo" did not say that the abstract was read.

- p1-m2-l2: before «- label: Com uso de tecnologia, no máximo»  
  after «- label: Ligada ao uso de tecnologia, no máximo»
- p1-m2-l2: before «- label: Sem uso de tecnologia, no mínimo»  
  after «- label: Não ligada a esse uso, no mínimo»
- p1-m2-l2: before «355.358 adolescentes, lidos como resumo.»  
  after «355.358 adolescentes, lidos no resumo.»

**p1-m2-l3.** "Não conversaram" (they did not talk) changed "did not talk", said of the child; "a partir dos 6" dropped "about".

- p1-m2-l3: before «"Construiu com uma amiga, não conversaram, chorou quando acabou."»  
  after «"Construiu com uma amiga, não falou, chorou quando acabou."»
- p1-m2-l3: before «A partir dos 6 anos, pergunte com as palavras dela.»  
  after «A partir de uns 6 anos, pergunte com as palavras dela.»

### Language

- p1-m1-l1: before «garanta que seu filho está seguro»  
  after «garanta que seu filho esteja seguro»
- p1-m1-l1: before «76 adultos que usavam bastante um aplicativo de séries»  
  after «76 adultos que usavam com frequência um aplicativo de séries»
- course: before «Cada aula termina com uma coisinha para experimentar em casa.»  
  after «Cada aula termina com uma pequena coisa para experimentar em casa.»
- p1-m1-l2: before «- [x] "Mostra pra mim a melhor parte."»  
  after «- [x] "Mostre para mim a melhor parte."»
- p1-m1-l2: before «- [ ] "Esse jogo faz bem pra você?"»  
  after «- [ ] "Esse jogo faz bem para você?"»
- p1-m1-l2: before «Isso foi injusto. Mostra pra mim a melhor parte.»  
  after «Isso foi injusto. Mostre para mim a melhor parte.»
- p1-m1-l2: before «2. **Peça para ver.** "Mostra pra mim a melhor parte"»  
  after «2. **Peça para ver.** "Mostre para mim a melhor parte"»
- p1-m1-l2: before «2. Diga: "Mostra pra mim a melhor parte."»  
  after «2. Diga: "Mostre para mim a melhor parte."»
- p1-m1-l2: before «**If:** eu digo "mostra pra mim a melhor parte"»  
  after «**If:** eu digo "mostre para mim a melhor parte"»
- p1-m1-l2: before «> **Daniel:** O que você mais gosta nisso?»  
  after «> **Daniel:** Do que você mais gosta nisso?»
- p1-m1-l2: before «uma pergunta que "sim" ou "não" não respondem: "O que você mais gosta nisso?"»  
  after «uma pergunta que "sim" ou "não" não respondem: "Do que você mais gosta nisso?"»
- p1-m1-l2: before «"O que seus amigos gostam nisso?"»  
  after «"Do que seus amigos gostam nisso?"»
- p1-m1-l2: before «"Então convide eles pra vir aqui em casa, e vocês jogam aqui."»  
  after «"Então convide seus amigos para vir aqui em casa, e vocês jogam aqui."»
- p1-m1-l2: before «"Então é onde você encontra eles."»  
  after «"Então é onde você se encontra com eles."»
- p1-m1-l3: before «Profissionais de saúde usam essa classificação para diagnosticar.»  
  after «Os médicos usam essa classificação para diagnosticar.»
- p1-m1-l3: before «perder relações importantes ou o estudo.»  
  after «perder relações importantes ou os estudos.»
- p1-m1-l3: before «Procure também se seu filho ficar agressivo quando uma tela precisa ser desligada.»  
  after «Procure também se seu filho ficar agressivo quando uma tela precisar ser desligada.»
- p1-m1-l4: before «O que o jogo dá ao seu filho diz o que parar custou a ela.»  
  after «O que o jogo dá à sua filha diz o que parar custou a ela.»
- p1-m1-l4: before «Uma noite só pode enganar você.»  
  after «Uma única noite pode enganar você.»
- p1-m2-l1: before «Aos 1 ano: nenhum tempo de tela sedentário»  
  after «Com 1 ano: nenhum tempo de tela sedentário»
- p1-m2-l1: before «Nós pararíamos de procurar o número certo.»  
  after «Nós pararíamos de procurar o único número certo.»
- p1-m2-l1: before «Se o seu país não tem nenhuma e seu filho tem menos de 5 anos»  
  after «Se o seu país não tem nenhuma recomendação e seu filho tem menos de 5 anos»
- p1-m2-l2: before «O comunicado do Cirurgião-Geral dos Estados Unidos de 2023 diz»  
  after «O alerta de 2023 do Cirurgião-Geral dos Estados Unidos diz»
- p1-m2-l2: before «Tiramos duas verificações do comunicado da Associação Americana de Psicologia (2023).»  
  after «Tiramos duas verificações da orientação da Associação Americana de Psicologia (2023).»
- p1-m2-l2: before «**Perda de sono.** O comunicado diz que»  
  after «**Perda de sono.** A orientação diz que»
- p1-m2-l2: before «a hora em que a luz apaga e como é difícil a manhã.»  
  after «a hora em que a luz apaga e o quanto a manhã é difícil.»
- p1-m2-l3: before «quem é meu filho e como essa atividade afeta ele?»  
  after «quem é meu filho e como essa atividade o afeta?»
- p1-m3-l1: before «Você chuta quanto tempo usou ontem.»  
  after «Você tenta adivinhar quanto tempo usou o celular ontem.»
- p1-m3-l1: before «- [x] Errado, e pode errar em qualquer direção.»  
  after «- [x] Impreciso, e pode errar para mais ou para menos.»
- p1-m3-l1: before «Mais ou menos o mesmo número de grupos chutou alto demais e baixo demais.»  
  after «Quase tantos grupos estimaram alto demais quanto baixo demais.»
- p1-m3-l1: before «que as pessoas costumam chutar baixo demais, ou alto demais.»  
  after «que as pessoas costumam estimar baixo demais, ou alto demais.»
- p1-m3-l1: before «1. Chute. Escreva quanto tempo»  
  after «1. Dê um palpite. Escreva quanto tempo»
- p1-m3-l1: before «Os jovens cujos pais tinham o uso do aparelho interrompendo com frequência o tempo juntos tinham mais chance de eles mesmos terem o que os estudos chamam de»  
  after «Os jovens cujos pais interrompiam com frequência o tempo juntos por causa do aparelho tinham mais chance de ter, eles mesmos, o que os estudos chamam de»
- p1-m3-l2: before «- [x] "Mostra pra mim a melhor parte."»  
  after «- [x] "Mostre para mim a melhor parte."»
- p1-m3-l2: before «- [ ] "Me dá um minuto, estou quase acabando."»  
  after «- [ ] "Espere um minuto, estou quase acabando."»
- p1-m3-l2: before «"Já já" e "estou quase acabando" não dá para conferir.»  
  after «Não dá para conferir "já já" nem "estou quase acabando".»
- p1-m3-l2: before «Pegar o celular não precisa de um bom motivo, só de uma frase que seu filho possa conferir com o que vê.»  
  after «Pegar o celular não exige um bom motivo, só uma frase que seu filho possa conferir com o que vê.»
- p1-m3-l3: before «> Em um pequeno estudo que filmou jovens adultos, a própria pessoa começou a maioria das vezes em que pegou o celular, e nenhum alerta veio antes.»  
  after «> Em um pequeno estudo que filmou jovens adultos, na maioria das vezes foi a própria pessoa que tomou a iniciativa de pegar o celular, sem nenhum alerta antes.»
- p1-m3-l3: before «89% das vezes em que pegaram o celular começaram pela própria pessoa e 11% por uma notificação.»  
  after «89% das vezes em que as pessoas pegaram o celular partiram delas mesmas, e 11% de uma notificação.»
- p1-m3-l3: before «> Em um estudo em vídeo, a própria pessoa começou a maioria das vezes em que pegou o celular, e em um ensaio uma semana sem notificações não as reduziu.»  
  after «> Em um estudo em vídeo, na maioria das vezes foi a própria pessoa que tomou a iniciativa de pegar o celular, e em um ensaio uma semana sem notificações não reduziu essas vezes.»
- p1-m3-l3: before «Chegou uma mensagem durante a história. Ela esperou.»  
  after «Chegou uma mensagem durante a história. A mensagem esperou.»
- p1-m4-l1: before «encontrou que a televisão ligada ao fundo esteve ligada a habilidades»  
  after «encontrou que a televisão de fundo esteve ligada a habilidades»
- p1-m4-l1: before «Não espere mudar antes a televisão.»  
  after «Não espere mudar primeiro o uso da televisão.»
- p1-m4-l2: before «Sara se lembra do motivo todas as vezes:»  
  after «Sara se lembra do momento todas as vezes:»
- p1-m4-l2: before «e mais ainda quando anotaram por escrito.»  
  after «e mais ainda quando registraram o progresso por escrito.»
- p1-m4-l2: before «"Anotar tudo vai reduzir o nosso tempo de tela sozinho, você vai ver."»  
  after «"Anotar tudo vai reduzir, por si só, o nosso tempo de tela, você vai ver."»
- p1-m4-l3: before «> Seu filho não consegue ver o que você faz em um celular. Uma tarefa e um fim que ela pode conferir»  
  after «> Sua filha não consegue ver o que você faz em um celular. Uma tarefa e um fim que ela pode conferir»
- p1-m4-l3: before «Depois escreva mais duas datas na folha: daqui a 30 dias e daqui a 60 dias a partir de hoje.»  
  after «Depois escreva mais duas datas na folha: daqui a 30 dias e daqui a 60 dias.»
- p1-m4-l3: before «4. Escreva as datas de daqui a 30 dias e daqui a 60 dias a partir de hoje.»  
  after «4. Escreva as datas de daqui a 30 dias e de daqui a 60 dias.»
- p1-m4-l3: before «- [ ] Que você fez algumas tarefas errado ou com pouca frequência.»  
  after «- [ ] Que você fez algumas tarefas de forma errada ou com pouca frequência.»

Language notes: "Mostra pra mim" (the method's model sentence, 7 places in m1-l2 and m3-l2) became the você imperative "Mostre para mim", as `docs/pt-style.md` asks; casual speech that the English marks as casual ("Tá bom", "Tá", "tô bem") was kept. "Chutar" (slang for "to guess") became "estimar" / "dar um palpite". Subjunctives restored where a condition or purpose needs them.

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
