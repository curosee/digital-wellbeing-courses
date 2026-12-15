# p2: language check pt, round 1

Checked against the English `course.yml` and 12 lessons, `docs/pt-style.md`, `docs/help-wording.md`, "Registers" in `docs/standard.md`, "Translations" in `docs/format.md`, the language checker prompt and safety checklist in `docs/playbook.md`, and `reviews/p2/_translation-pt.md`. As the lead decided for this round, the checker fixed the problems directly in `translations/pt/p2/` instead of listing them for the translator.

The fixed help sentences under `## Get help` are word for word those of `docs/help-wording.md` (pt, parent table) in all 12 lessons, in the place the English has them. Numbers, years, footnote marks, links, right answers, `[x]` places and option order match the English. Times are written 18h30, decimals with a comma (6,8; 1,79), thousands with a dot (1.520; 125.198), no Portugal-only forms, no exclamation marks, no emojis, no dashes as punctuation. Caps hold: course description 593 characters after the fixes, every summary and goal under 300. Links to lessons of another course (p1, p3) all carry generic text in the English ("the first course", "the next course"), rendered "o primeiro curso" / "o próximo curso", so no link text names a target title; links inside p2 use the pt titles or a faithful short form ("a aula sobre configurações", "os quatro passos", "o primeiro check-in").

The translation was careful and natural, and the safety sentences were complete. The repeated problems were "agressão" for "hitting" (vague where the English is concrete, 6 places), "se sentir muito mal" for "feel very low" (reads as physical illness, in the lesson that lets a child keep a phone at night to reach help), "programas para adultos" for "programmes for older people" (reads as adult content), "choro" for "upset" in the study of endings, and a few lost words ("because each module has…", "aloud").

Not changed, for the lead: references to the section in running text keep the English token in quotes ("veja a seção \"Get help\"", "leia \"Get help\""), as the other pt courses do, because `messages/pt.json` has no pt label for `lesson.help.title` yet. When that label is set, these references should use it in every pt course. p2 says "abandonar" for "drop" and h1 says "largar"; each is consistent inside its course.

`npm run check -- --course p2 --translations`: 0 errors, 0 warnings (13 notes on the English sources only). The checker's translation schema allows 800 characters for a translated course description; the 600 cap of the app was checked by hand.

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | d86d3fa24d90d544 | Claude Opus 5.5 | 2026-12-15 |
| p2-m1-l1 | fixed | 770f96a62565a337 | Claude Opus 5.5 | 2026-12-15 |
| p2-m1-l2 | fixed | 995ae0490f0e1111 | Claude Opus 5.5 | 2026-12-15 |
| p2-m1-l3 | fixed | 49ac5dd379daea13 | Claude Opus 5.5 | 2026-12-15 |
| p2-m2-l1 | fixed | 3461cbdde82901ab | Claude Opus 5.5 | 2026-12-15 |
| p2-m2-l2 | fixed | be67d686c65cc94d | Claude Opus 5.5 | 2026-12-15 |
| p2-m2-l3 | fixed | 970dc64f08c158de | Claude Opus 5.5 | 2026-12-15 |
| p2-m3-l1 | fixed | b25e3699ecf92f28 | Claude Opus 5.5 | 2026-12-15 |
| p2-m3-l2 | fixed | 91525b464269ebe1 | Claude Opus 5.5 | 2026-12-15 |
| p2-m3-l3 | fixed | dc4b4e5d93e02893 | Claude Opus 5.5 | 2026-12-15 |
| p2-m4-l1 | fixed | 0f75242c57c93b9b | Claude Opus 5.5 | 2026-12-15 |
| p2-m4-l2 | fixed | 0cf91c362033859d | Claude Opus 5.5 | 2026-12-15 |
| p2-m4-l3 | fixed | be339fc9d81faff1 | Claude Opus 5.5 | 2026-12-15 |

## Fixes

### Safety

**p2-m4-l2.** "Feel very low" became "se sentir muito mal", which reads as feeling physically ill. This is the sentence that lets a child take the phone at night to reach help, so the reason must be clear. "Chegar a ajuda" is not idiomatic for "reach help". Same change in all five places (lesson, morning count, Try it, check 3, Get help).

- before «quem se sentir muito mal à noite pode pegar o celular na prateleira, a qualquer hora, para chegar a ajuda ou a uma pessoa de confiança.»  
  after «quem se sentir muito para baixo à noite pode pegar o celular na prateleira, a qualquer hora, para buscar ajuda ou falar com uma pessoa de confiança.»
- before «se ele se sentir muito mal à noite, pode pegar o celular a qualquer hora, sem pedir. É para chegar a ajuda ou a uma pessoa de confiança.»  
  after «se ele se sentir muito para baixo à noite, pode pegar o celular a qualquer hora, sem pedir. É para buscar ajuda ou falar com uma pessoa de confiança.»
- before «Uma criança que se sente muito mal à noite precisa de uma ajuda além desta aula»  
  after «Uma criança que se sente muito para baixo à noite precisa de uma ajuda além desta aula»
- before «como um pai ou mãe ou um trabalho de plantão» (who must reach you at night: the reader's own parent)  
  after «como seu pai ou sua mãe, ou um trabalho de plantão»

**p2-m1-l1, p2-m1-l3, p2-m3-l1, p2-m3-l2, p2-m3-l3.** "Hitting" became "agressão", which also covers shouting and insults. The English names a concrete sign for asking the doctor.

- p2-m1-l1: before «se os limites terminam em agressão,» after «se os limites terminam em agressão física,»
- p2-m1-l3: before «terminam em agressão ou objetos quebrados» after «terminam em agressão física ou objetos quebrados»
- p2-m3-l1: before «Se um fim vier com agressão ou medo» after «Se um fim vier com agressão física ou medo»; before «vem com agressão, mordidas, objetos quebrados» after «vem com agressão física, mordidas, objetos quebrados»
- p2-m3-l2: before «terminam em agressão, objetos quebrados ou medo» after «terminam em agressão física, objetos quebrados ou medo»
- p2-m3-l3: before «Se um fim vem com agressão, objetos» after «Se um fim vem com agressão física, objetos»

**p2-m2-l2.** "Programmes for older people" in a one-room home: "programas para adultos" reads as adult content.

- before «e programas para adultos depois que a menor adormecer»  
  after «e programas para os mais velhos depois que a menor adormecer»

### Facts

**course.yml.** The reason for four weeks was dropped ("because each module has seven days of trying one set-up"); the description was trimmed elsewhere to stay under 600.

- before «Um segundo curso para mães, pais e cuidadores de crianças e adolescentes de 0 a 17 anos. […] escreve um acordo de uma página, confere-o toda semana, […] As tarefas levam cerca de quatro semanas, um módulo por semana, com sete dias de teste.»  
  after «Um segundo curso para mães, pais e cuidadores de crianças de 0 a 17 anos. […] escreve um acordo de uma página, confere o acordo toda semana, […] As tarefas levam cerca de quatro semanas, um módulo por semana, porque cada módulo tem sete dias de teste.» (593 characters)

**p2-m1-l1.** "The light goes off at 20.30" gained "do quarto".

- before «porque a luz do quarto apaga às 20h30» after «porque a luz apaga às 20h30»

**p2-m1-l2.** The negation sat on the wrong word of the trial result.

- before «os adolescentes relataram seguir as regras de mídia não mais do que os outros.»  
  after «os adolescentes não relataram seguir as regras de mídia mais do que os outros.»

**p2-m1-l3.** "Read the circles and the lines aloud" lost "aloud" (label kept under the 60-character limit).

- before «O que foi difícil. Leiam os círculos e as linhas.» after «O que foi difícil. Leiam alto os círculos e as linhas.»

**p2-m3-l1.** "Upset" in the study of endings became "choro" (crying), narrower than the source, in four places.

- before «um aviso dois minutos antes veio com mais choro» after «um aviso dois minutos antes veio junto com mais irritação» (summary, guess, study paragraph, check 1)
- before «não consegue mostrar que o aviso causou o choro.» after «não consegue mostrar que o aviso causou a irritação.»
- before «Não desligue o celular nem a rede dele.» (the network is the home's, not his) after «Não desligue o celular dele nem a rede.»

**p2-m4-l2.** "By 21.30" became "às 21h30".

- before «estão na prateleira às 21h30» after «estão na prateleira até as 21h30»

**p2-m2-l3.** The notice sheet column was left in English.

- before «com a marca em What happened,» after «com a marca em "O que aconteceu",»

**p2-m4-l1.** The screen map column was left in English; p1 (pt) names it "Onde passa a noite".

- before «leia a coluna "Where it spends the night"» after «leia a coluna "Onde passa a noite"»; before «Em "Where it spends the night", o seu» after «Em "Onde passa a noite", o seu»

### Language

- course.yml: before «title: Voz firme» (reads as stern) after «title: Voz serena» (calm, even voice, as the translator asked).
- p2-m1-l1: before «Os estudos eram sobre educação em geral» (educação reads as schooling) after «Os estudos eram sobre a criação dos filhos em geral»; before «Hoje o limite fica.» after «Hoje o limite continua.»
- p2-m1-l2: before «as noites mais tardias do Ramadã» after «as noites que vão até mais tarde no Ramadã»
- p2-m1-l3: before «Ponha um cronômetro para dez minutos.» after «Programe um cronômetro para dez minutos.» (and in Try it)
- p2-m2-l1: before «era de um primo» after «era do primo dele»; before «isso não deveria incomodar.» after «isso não pode te incomodar.» (the English line is a claim, not a wish); before «Falei mal.» (reads as "I spoke ill") after «Eu me expressei mal.»
- p2-m2-l2: generic masculine made consistent in check 1: before «só assista ao que também serve para a menor.» after «para o menor.»; before «por quanto tempo a menor assiste, não o que ela encontra.» after «o menor assiste, não o que ele encontra.»
- p2-m2-l3: before «em redes sociais, vídeo e aplicativos de navegação.» (reads as GPS) after «em aplicativos de redes sociais, de vídeo e de navegador.»; before «As crianças já escreveram como os controles são sentidos.» after «As crianças já escreveram sobre como é viver com esses controles.»; before «Pedro palpitou cinco dias e conta quatro.» after «O palpite de Pedro era cinco dias, e ele conta quatro.» (same in check 2)
- p2-m3-l2: before «uma em voz alta e outra em voz baixa» ("loudly / softly" means bluntly / gently) after «uma de forma dura e outra de forma suave»; before «Na correção, ela oferece dois palpites.» after «Para consertar, ela oferece dois palpites.»
- p2-m3-l3: before «Ela o ganha num dia com choro» after «Ela o ganha mesmo num dia com choro»; before «Os pais dele, de crianças menores de 6 anos» after «Os pais desse estudo, de crianças menores de 6 anos»
- p2-m4-l1: before «Em noites mais tardias, como as noites do Ramadã ou uma reunião de família, o horário muda e o lugar fica.» after «Nas noites em que se dorme mais tarde, como as do Ramadã ou as de uma reunião de família, o horário muda e o lugar continua.»; before «nem que "a luz está provada como prejudicial".» after «nem que "está provado que a luz faz mal".»
- p2-m4-l2: before «e leia Get help.» after «e leia "Get help".»
- p2-m4-l3: before «contem as seis de novo» (title; arranjos is masculine) after «contem os seis de novo»; before «"Porque o jantar está na mesa em dez minutos."» after «"Porque o jantar vai para a mesa daqui a dez minutos."»

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
