# h3: language check pt, round 1

Checker: Claude Opus 5.5, 2026-12-15. I translated none of it. I read `course.yml` and the 12 lessons of `translations/pt/h3/` beside the English, after `docs/pt-style.md`, `docs/help-wording.md`, "Registers" in `docs/standard.md`, "Translations" in `docs/format.md`, the language checker prompt and safety checklist of `docs/playbook.md`, and `reviews/h3/_translation-pt.md`. As the lead asked for this round, I fixed the problems in the translation files myself; every change is listed under "Fixes".

`npm run check -- --course h3 --translations` after the fixes: 0 errors, 0 warnings (4 notes, all `card.abstract-cited` on the English files). Three of my own first fixes broke figure limits (a label over 60, a title over 80, a caption over 200 characters); they were shortened until the check passed.

Checked with a script, per lesson: `source_hash` matches the English file; the danger sentence and row `h` of `docs/help-wording.md` are byte for byte in all 12 lessons, row `s` in h3-m1-l3 only, and the two child sentences (parent, not the parent) in h3-m3-l2 only, as in the English; `## Get help` stands where the English has it (first in h3-m3-l1, last elsewhere); footnote marks, links, `[x]` places, option order, `##` order and `###` count match; every number matches (only `23.10`-style times differ, written `23h10`). Course description 600 characters; every summary, goal and module summary is at most 300. No exclamation marks, emojis, dashes, Portugal-only forms or fillers. The register is the supporter's: the other person is an adult who decides, and no step watches or controls them.

Worst problem: in h3-m3-l2 the two labels that say which child sentence fits the reader, **If you are the child's parent.** and **If you are not the child's parent.**, were left in English. They are not reserved labels, and a Portuguese reader could not tell which of the two help sentences is theirs. Close second: h3-m4-l1 said that free debt advice "está aberta só para você" (is open only to you), where the English says the reader may use it alone.

Consistency across the supporter pathway:

- Lina and Omar are the couple of h1 (`reviews/h3/_cast.md`). pt h1 calls them *Marina* and *Rafael*, and Omar her *companheiro*. pt h3 had *Lúcia* and *André* and *parceiro*. Now *Marina*, *Rafael* and *companheiro* (also in the two check questions that say "your partner", as pt h1 does).
- Hana was *Helena*, but pt h2 already uses *Helena* for Elena, another woman. Hana is now *Ana*, used nowhere else in pt h1 or h2.
- Link texts to other courses now use the pt titles: *Saiba o que não pode esperar* (h1-m1-l2, five links, was *Reconheça...*), *Decida o que cabe a você decidir* (h1-m3-l1), and *um limite sobre os próprios atos dele* after *Defina um limite sobre os seus próprios atos* (h2-m3-l1). *Conte a uma pessoa o que isso custa a você* and *Comece com um fato e um sentimento* already matched. The descriptive links ("uma pessoa que só escuta", "uma coisa que é só para mim") follow the English words.
- Keep, adjust or drop is *manter, ajustar ou largar*, as in pt h1 and h2; kept.

Kept on purpose, from the translator's "Unsure" list: "Caixas de recompensa (loot boxes)"; "Uma entidade britânica para pessoas com demência" (the English does not name the charity in the text); "Não prometemos mais do que isso"; "Para os jogos eletrônicos, já existem ensaios controlados, menos numerosos e mais fracos." The stiff "Que a sua própria porta ajuda você é a nossa opinião" pattern was rewritten (fixes 20 to 22).

## Verdicts

| Lesson | Verdict | Hash | Checker | Date |
| --- | --- | --- | --- | --- |
| course.yml | fixed | dc7cb39452ba2ad0 | Claude Opus 5.5 | 2026-12-15 |
| h3-m1-l1 | fixed | c1a766678bb8185d | Claude Opus 5.5 | 2026-12-15 |
| h3-m1-l2 | fixed | 3a95cb9d9e57be51 | Claude Opus 5.5 | 2026-12-15 |
| h3-m1-l3 | fixed | 8970259a07a42c74 | Claude Opus 5.5 | 2026-12-15 |
| h3-m2-l1 | fixed | 8274a1a13f6aec5f | Claude Opus 5.5 | 2026-12-15 |
| h3-m2-l2 | fixed | 29db23c40843a90d | Claude Opus 5.5 | 2026-12-15 |
| h3-m2-l3 | fixed | 28ab48e4371319fb | Claude Opus 5.5 | 2026-12-15 |
| h3-m3-l1 | fixed | c6931ae88138a192 | Claude Opus 5.5 | 2026-12-15 |
| h3-m3-l2 | fixed | cfe07baf6af99388 | Claude Opus 5.5 | 2026-12-15 |
| h3-m3-l3 | fixed | 4f3c4eec943f8bef | Claude Opus 5.5 | 2026-12-15 |
| h3-m4-l1 | fixed | 60254b6944b397ee | Claude Opus 5.5 | 2026-12-15 |
| h3-m4-l2 | fixed | e4a20d881595a913 | Claude Opus 5.5 | 2026-12-15 |
| h3-m4-l3 | fixed | 3808dcf983c8115a | Claude Opus 5.5 | 2026-12-15 |

## Fixes

### Safety

1. **h3-m3-l2, Get help labels left in English.** "**If you are the child's parent.**" → "**Se você é o pai ou a mãe da criança.**"; "**If you are not the child's parent.**" → "**Se você não é o pai ou a mãe da criança.**"
2. **h3-m4-l1, who may use debt advice.** "e a orientação gratuita sobre dívidas está aberta só para você." → "e você pode buscar sozinho ou sozinha a orientação gratuita sobre dívidas." (English: "free debt advice is open to you alone", that is, without the other person.)
3. **h3-m3-l2, who to tell.** "Se você não é o pai ou a mãe da criança, conte a quem cuida dela no mesmo dia." → "Se você não é o pai ou a mãe da criança, conte no mesmo dia à mãe, ao pai ou a quem cuida dela." (English: "tell the parent or carer"; the parent had dropped out.)
4. **course.yml, description: no reading of accounts.** "protege o dinheiro compartilhado sem ler o celular da outra pessoa" → "protege o dinheiro comum sem ler celular ou contas do outro" (English: "without reading the other person's phone or accounts"; the accounts had dropped out).
5. **h3-m3-l1, figure caption.** "Perguntar, ficar, proteger, buscar ajuda e manter contato seguem a OMS e o Instituto Nacional de Saúde Mental dos EUA. Dinheiro só depois, perguntar de novo e o dia calmo são nossa opinião." → "Perguntar, ficar, proteger a pessoa, buscar ajuda e manter contato vêm da OMS e do instituto de saúde mental dos EUA. Nada de dinheiro hoje, perguntar de novo e o dia tranquilo são opinião nossa." (English: "Nothing about money tonight"; "Dinheiro só depois" read as "money later", a promise the lesson does not make. Shortened to fit the 200-character limit.)
6. **h3-m3-l1, check 3, the right answer.** "- [x] Escreve um lugar aonde eu vou e que peço ajuda de lá." → "- [x] Escreve um lugar para onde você vai e que pede ajuda de lá."

### Facts

7. **course.yml, description.** The last clause had dropped out: "As tarefas em casa levam cerca de quatro semanas, um módulo por semana." → "As tarefas levam cerca de quatro semanas, um módulo por semana, e em cada módulo a de sete dias pode dividir a semana com as outras duas." To fit 600 characters with it: "Um terceiro curso para adultos que se preocupam com" → "Terceiro curso para adultos preocupados com"; "sobre as suas palavras, o seu dinheiro e a sua ajuda" → "sobre suas palavras, seu dinheiro e sua ajuda"; "combina com um parente mais velho um pacto contra golpes, planeja o que fazer diante de uma ameaça" → "faz um pacto contra golpes com um parente idoso, planeja a resposta a uma ameaça"; "diz quando já fez o bastante" → "diz quando fez o bastante".
8. **h3-m1-l1, summary.** "Há outras portas: liste as ao seu alcance, para a pessoa e para você." (broken: *liste as ao*) → "Veja outras portas e liste as que estão ao seu alcance, para a pessoa e para você." To stay under 300: "aliviou os problemas" → "aliviou problemas", "sem efeito claro no acompanhamento" → "sem efeito claro mais tarde", "ainda presentes aos 90 dias" → "ainda aos 90 dias".
9. **h3-m4-l1.** "A maioria queria usar menos o celular, recebeu pagamento e todos usavam iPhones." → "A maioria queria usar menos o celular; todos receberam pagamento e usavam iPhones." (Everyone was paid, not most.)
10. **h3-m1-l2, figure title.** "Pessoas que beberam e entraram em tratamento, conforme o que o familiar aprendeu" → "Quem bebia e entrou em tratamento, conforme o que o familiar aprendeu" (the drinkers of the trial, not anyone who drank; 80-character limit).
11. **h3-m4-l3, summary and takeaway.** "o que você deixa" → "o que você para de fazer" (twice; *deixa* can mean "leave" or "let", the English is "what you stop").
12. **h3-m1-l1, takeaway.** "liste todas as portas, as dela e as suas." → "liste todas as portas, as da outra pessoa e as suas."

### Names, terms and links

13. **Names** (course-wide): *Lúcia* → *Marina*, *André* → *Rafael* (the couple of pt h1); *Helena* → *Ana* (pt h2 uses *Helena* for someone else).
14. **Partner:** "O parceiro de Lúcia" → "O companheiro de Marina"; "o parceiro dela, André" → "o companheiro dela, Rafael"; "Meu parceiro faz apostas no celular" → "Meu companheiro faz apostas no celular"; "Seu parceiro responde" → "Seu companheiro responde" (h3-m3-l1); "Seu parceiro recusa" → "Seu companheiro recusa" (h3-m4-l3). "violência por parte de um parceiro" (h3-m2-l1) stays, as pt h1 writes *violência por parceiro íntimo*.
15. **Links:** "[Reconheça o que não pode esperar]" → "[Saiba o que não pode esperar]" (h3-m1-l1, h3-m1-l3, h3-m2-l1, h3-m3-l1 twice); "[Decida o que é seu para decidir]" → "[Decida o que cabe a você decidir]" (h3-m2-l1); "[um limite sobre as próprias ações dele]" → "[um limite sobre os próprios atos dele]" (h3-m3-l1).

### Language

16. **h3-m2-l1, goal.** "e contar a cada uma delas à outra pessoa." → "e contar cada uma delas à outra pessoa."
17. **h3-m2-l1, check answers.** "- [x] Diz a minha frase, não decide nada esta noite" → "- [x] Diz a sua frase, não decide nada esta noite"; "Paga se a pessoa me entregar o login da conta de apostas." → "Paga se a pessoa entregar a você o login da conta de apostas."; "rapidinho" → "rapidamente".
18. **h3-m2-l2.** Title "Ajude um pai ou uma mãe mais velho com golpes" → "Ajude um pai ou uma mãe idosos com golpes" (agreement); "deixa o papel com ele e cumpre a minha metade do pacto." → "deixa o papel com ele e cumpre a sua metade do pacto."; "Pede ao banco dele que me ligue antes" → "Pede ao banco dele que ligue para você antes"; "pelo bem dos dias dele" → "para que os dias dele sejam melhores"; "Humor baixo ou pouca comida" → "Humor baixo ou comer pouco".
19. **h3-m1-l3.** "e eu sou quem não dorme." → "e sou eu que não durmo."; "Ela não deu nenhum nome além do seu." → "Ela não deu nenhum nome além do dela."; "faço a ligação, a única, por mim." → "faço essa ligação, por mim."
20. **h3-m1-l3.** "Que a sua própria porta ajuda você é a nossa opinião." → "É nossa opinião que a sua própria porta ajuda você."
21. **h3-m2-l3.** "Que ela mantém uma proteção funcionando sem vigiar ninguém é a nossa opinião." → "É nossa opinião que ela mantém uma proteção funcionando sem vigiar ninguém."; "Reescrevê-las como o que eu fiz naquele dia" → "Reescrevê-las como o que você fez naquele dia".
22. **h3-m3-l3.** "Que uma frase calma firma uma casa é a nossa opinião." → "É nossa opinião que uma frase calma traz estabilidade a uma casa."; "e dá a minha frase depois, se ela me perguntar." → "e dá a sua frase depois, se ela perguntar a você."
23. **h3-m1-l2.** "A preocupação dele e o que ele sente falta." → "A preocupação dele e aquilo de que ele sente falta."; "Exigir provas, ou uma frase que acrescenta culpa, começa" → "Exigir provas, ou dizer uma frase que acrescenta culpa, começa".
24. **h3-m1-l1, figure label.** "Terapia cognitivo-comportamental, uma terapia conversada" → "Terapia cognitivo-comportamental, uma terapia pela conversa".
25. **h3-m3-l2.** "Por isso tomamos emprestado de uma ficha informativa de uma entidade sobre álcool." → "Por isso tomamos emprestada a ficha informativa de uma entidade sobre álcool."; "Você viu direito." → "Você viu certo."
26. **h3-m4-l1.** "Três semanas por nada." → "Três semanas para nada."; '"Eu ___, e me desculpe."' → '"Eu ___, e peço desculpas."'; "digo a frase das minhas três que serve e paro." → "digo, das minhas três frases, a que serve e paro."; "Uma pessoa pode se sentir mal depois de um retrocesso." → "Uma pessoa pode ficar abatida depois de um retrocesso." (English "feel low")
27. **h3-m4-l2.** "diz o que você gostou" → "diz do que você gostou" (twice).

Names restored to the English cast by the lead, 2026-12-15 (all pt files of this course); hashes updated.
