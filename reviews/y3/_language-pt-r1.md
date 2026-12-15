# y3: language check pt, round 1

Checker: Claude Opus 5.5, 2026-12-15. I translated none of it. I read `course.yml` and the 12 lessons of `translations/pt/y3/` beside the English, after `docs/pt-style.md`, `docs/help-wording.md`, "Registers" in `docs/standard.md`, "Translations" in `docs/format.md`, the language checker prompt and safety checklist of `docs/playbook.md`, and `reviews/y3/_translation-pt.md`. As the lead asked for this round, I fixed the problems in the translation files myself; every change is listed under "Fixes".

`npm run check -- --course y3 --translations` after the fixes: 0 errors, 0 warnings (3 notes, all `card.abstract-cited` on the English files).

Checked with a script, per lesson: `source_hash` matches the English file; the danger sentence and the teen sentences (about yourself, about a friend) of `docs/help-wording.md` are byte for byte where the English has them, and nowhere else; `## Get help` stands where the English has it (first in m1-l1, m1-l2, m1-l3, m2-l2, m3-l2; last elsewhere); footnote marks, links, `[x]` places, option order, `##` order and `###` count match; every number matches (only `23.00`-style times differ, written `23h`). Course description 594 characters; every summary, goal and module summary is under 300. No exclamation marks, emojis, dashes, Portugal-only forms, or "né"/"tipo" fillers.

Worst problem: "slip" was translated *recaída* (relapse) in 20 places, including the subtitle, a goal and the module 4 title. *Recaída* is the word for a relapse into addiction or illness, which is the framing `docs/pt-style.md` steers away from, and the pt h1 and h2 courses already use *deslize*. All 20 now say *deslize*.

Other consistency changes across the youth pathway:

- Keep, adjust or drop: y3 says "the three choices from the first course" and links `y1-m1-l3`, whose pt text is *manter, ajustar ou abandonar*. y3 had *desfazer*; now *abandonar* (y2 pt was aligned the same way).
- Leo is *Leo* in pt y1 and y2 (the same boy, `reviews/y3/_cast.md`); y3 had *Léo*. Now *Leo*. Adam is *Davi* and Ines *Inês*, as in pt y1. Nour stays *Nour*, as in pt y2; pt y1 calls her *Bianca*, which the y2 checker already raised with the lead.
- Team: *time* became *equipe*, per `docs/pt-style.md` and the other pt courses.
- Link texts to other courses: "the lesson on group chats" now says *chats de grupo*, after the pt title of `y2-m1-l2` ("Silencie um chat de grupo e diga quando você responde").
- The situation list of m1-l1 is recounted "in the same words" in m4-l3, but the two pt lists differed in one line. Both now read *Um amigo me conta algo que o põe em perigo.*

Kept on purpose: *on-line* in dialogue; "a UNICEF" (y3 is consistent with itself); *Iniciador de grupo* as the badge title; the generic masculine for the unnamed friend, as `docs/help-wording.md` allows.

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | 2f239c078eb7561a | Claude Opus 5.5 | 2026-12-15 |
| y3-m1-l1 | fixed | 5d4fdeb6afe88d99 | Claude Opus 5.5 | 2026-12-15 |
| y3-m1-l2 | fixed | fa0986c56631f8bb | Claude Opus 5.5 | 2026-12-15 |
| y3-m1-l3 | fixed | 0818d45740df3eb8 | Claude Opus 5.5 | 2026-12-15 |
| y3-m2-l1 | fixed | 196a775be7ab8b16 | Claude Opus 5.5 | 2026-12-15 |
| y3-m2-l2 | fixed | 0ec0e9509be4ad9f | Claude Opus 5.5 | 2026-12-15 |
| y3-m2-l3 | fixed | b4cb5650d8c8ff4f | Claude Opus 5.5 | 2026-12-15 |
| y3-m3-l1 | fixed | e2d92a4f490c90e5 | Claude Opus 5.5 | 2026-12-15 |
| y3-m3-l2 | pass | b90265c5bbf31df9 | Claude Opus 5.5 | 2026-12-15 |
| y3-m3-l3 | fixed | 0ab50e4e659d941f | Claude Opus 5.5 | 2026-12-15 |
| y3-m4-l1 | fixed | 660061b37cd35e00 | Claude Opus 5.5 | 2026-12-15 |
| y3-m4-l2 | fixed | 9a19e12c70f68175 | Claude Opus 5.5 | 2026-12-15 |
| y3-m4-l3 | fixed | fcb950e004f566d1 | Claude Opus 5.5 | 2026-12-15 |

## Fixes

### Safety

1. **course.yml, y3-m4-l1, y3-m4-l2, y3-m4-l3: "slip" as relapse (labelling).** Every *recaída* became *deslize*, with the grammar adjusted. Examples:
   - subtitle: "como recomeçar depois de uma recaída" → "como recomeçar depois de um deslize"
   - module 4 title: "Recaídas e uma mudança para um grupo" → "Deslizes e uma mudança para um grupo"
   - y3-m4-l1: "você tem uma recaída por uma noite" → "você tem um deslize numa noite"; "| Minha recaída |" → "| Meu deslize |"; "e torna mais provável que a próxima recaída acabe com a mudança" → "e torna mais provável que o próximo deslize acabe com a mudança"; "então planeje a sua recaída agora" → "então planeje agora o que fazer depois de um deslize"; "Esta aula trata de recaídas comuns" → "Esta aula trata de deslizes comuns"
   - y3-m4-l2: "você planejou uma recaída sua" → "você fez um plano para um deslize seu"
   - y3-m4-l3: "[Depois de uma recaída]" → "[Depois de um deslize]"; "> Uma recaída diz algo sobre a organização" → "> Um deslize diz algo sobre a organização"
2. **y3-m1-l2, blame.** "Gostar de alguém não é culpa, e ser pedida não é obra dela." → "Gostar de alguém não é culpa, e receber esse pedido não é culpa dela." (English: "being asked is not her doing"; *ser pedida* does not say it.)
3. **y3-m1-l1, the scene.** "Hoje à noite ele mandou uma foto sua para alguém." → "Hoje à noite ele mandou uma foto dele mesmo para alguém." (With *você* address, *uma foto sua* reads "a picture of you", the reader.)
4. **y3-m2-l2, bullying minimised.** "Não entre na brincadeira, não reaja nem encaminhe." → "Não participe, não reaja nem encaminhe." (*Brincadeira* calls the bullying a joke.)
5. **y3-m1-l2, the adult may not see the image.** "Não mostre a imagem a ele também." → "Também não mostre a imagem a esse adulto." (*a ele* could point at the sender.)
6. **y3-m1-l2 and y3-m4-l3, responsibility.** "Se a outra pessoa respeita o seu não ou não, isso é responsabilidade dela, não sua." → "Respeitar ou não o seu não é responsabilidade da outra pessoa, não sua." (The *não ou não* made the sentence hard to parse.)

### Facts

7. **y3-m1-l3, summary.** The pt summary said something else and dropped the list of five checks and Omar's page. "Verifique uma configuração de privacidade por dia, durante cinco dias. As cinco decidem quem pode falar com você sem a sua permissão. Ao fim de cada dia, você mantém, ajusta ou desfaz a mudança." → "Durante cinco dias, verifique uma configuração por dia em um aplicativo. As cinco são quem pode enviar mensagens a você, quem vê as suas publicações, localização, seguidores e login em duas etapas. Leia primeiro a página pronta do Omar e depois comece a sua."
8. **course.yml, description.** "um módulo por semana" → "cerca de um módulo por semana" (English "about one module a week"). To stay under 600 characters: "Ele trata dos momentos" → "Trata dos momentos", "não precisa de conta" → "não exige conta".
9. **y3-m2-l1.** "Não junte captura de tela das fotos dela" → "Não junte captura de tela das fotos deles" (the friends' photos, not one girl's).
10. **y3-m3-l3.** "A opinião dele foi desejada em duas." → "A opinião dele foi desejada em dois." (two days)
11. **y3-m1-l1 and y3-m4-l3, the recount.** "Um amigo ou uma amiga me conta algo que o coloca em perigo." (m1-l1) → "Um amigo me conta algo que o põe em perigo.", the words of m4-l3, which asks for the same words.

### Terms and names

12. **Keep, adjust or drop** (y3-m1-l3, y3-m2-l3, y3-m3-l3, y3-m4-l1, y3-m4-l2): *desfazer* → *abandonar*, as in pt y1. "manter, ajustar ou desfazer" → "manter, ajustar ou abandonar"; "- **Desfazer:**" → "- **Abandonar:**"; "Ele não desfez a configuração." → "Ele não abandonou a configuração."; "decidir se você mantém, ajusta ou desfaz." → "decidir se você mantém, ajusta ou abandona."; "Desfaz a mudança." → "Abandona a mudança." The heading "A Maya desfaz a promessa" (y3-m3-l2, "takes her promise back") is a different sense and stays.
13. **Leo** (y3-m2-l1, y3-m2-l3, y3-m3-l1, y3-m3-l3, y3-m4-l2): "Léo" → "Leo", 38 times, as in pt y1 and y2.
14. **Team** (course.yml, y3-m2-l3, y3-m3-l1, y3-m4-l2): *time* → *equipe*. Examples: "Uma turma, um time ou uma família" → "Uma turma, uma equipe ou uma família"; "o seu time converse mais" → "a sua equipe converse mais"; "Um time tem um treinador" → "Uma equipe tem um treinador"; "um colega de time" → "um colega de equipe"; "Então a noite é quando o seu time está lá." → "Então a noite é quando a sua equipe está lá."
15. **Link texts to y2:** "[a aula sobre conversas em grupo]" and "[A aula sobre conversas em grupo]" → "[a aula sobre chats de grupo]" / "[A aula sobre chats de grupo]" (y3-m2-l1, y3-m4-l1); "[no lugar que ele escolheu para ele]" → "[no lugar que ele escolheu para o celular]" (y3-m4-l1).

### Language

16. **course.yml, goal.** "Escrever a uma pessoa, e não ao grupo, depois de ser deixado de fora" → "Mandar mensagem para uma pessoa, e não para o grupo, depois de ser deixado de fora"
17. **y3-m1-l2.** "Diga em voz alta duas vezes, para ter ouvido você mesmo dizer." → "Diga em voz alta duas vezes, para se ouvir dizendo isso."
18. **y3-m1-l3.** "Muitas contas que eu nunca conheci" → "Muitas contas de pessoas que eu nunca vi pessoalmente"; "Ela tem razão, se você também tiver removido os seguidores que não conhece." → "Ela tem razão, se também tiver removido os seguidores que não conhece." (the friend, not the reader)
19. **y3-m2-l1.** "- [x] Escrever a um deles, sozinho, e dizer o que você viu." → "- [x] Escrever só para um deles e dizer o que você viu."; "Uma conversa em grupo não merece resposta instantânea," → "Você não deve uma resposta imediata a uma conversa em grupo,"; "na próxima vez que você ver um plano" → "na próxima vez que você vir um plano"; "- [ ] Escreve a cada um deles, sozinho, um depois do outro," → "- [ ] Escreve para cada um deles separadamente, um depois do outro,"
20. **y3-m2-l3.** "Uma conversa de verdade é uma fala, ou mensagens nos dois sentidos," → "Uma conversa de verdade é uma conversa pessoalmente, ou mensagens nos dois sentidos,"; "Contas que você nunca conheceu também não." → "Contas de pessoas que você nunca viu pessoalmente também não."; "como a de baixo." → "como a que vem a seguir."; "Todo dia pareceu forçado," → "Escrever todo dia pareceu forçado,"
21. **y3-m3-l1.** "deixe assim e continue simpático." → "deixe assim e continue gentil." (no gender); "Era assim com o meu time." → "Era assim com a minha equipe."
22. **y3-m3-l3.** "continua simpático e marca" → "continua gentil e marca"; "que você pratica nas pessoas" → "que você pratica com as pessoas"
23. **y3-m4-l3.** "Guarde o papel onde você vá encontrá-lo." → "Guarde o papel num lugar onde você vai encontrá-lo."

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
