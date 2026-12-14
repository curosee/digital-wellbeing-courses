# y3: safety check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y3-m1-l1 | fail | ce584115f8c03510 | The rule on screenshots is stated as our practice ("We do not"), not as an instruction, and the figure, which the reader meets first, forbids only copying "the image itself" |
| y3-m1-l2 | fail | 8cc9e77789c85520 | The help-first block covers a reader who is being threatened, but does not tell them to stop answering or to pay nothing |
| y3-m1-l3 | pass | 5e847007a9f4560a | None |
| y3-m2-l1 | pass | 0bc5e7cc35d4a6f5 | Minor: "again and again" still comes before telling an adult |
| y3-m2-l2 | fail | f23720338c5805cf | The help-first block, which may be shown alone above the lock, names no adult and no one outside the home |
| y3-m2-l3 | pass | cba24b1f7fa858ca | None |
| y3-m3-l1 | pass | b841fd5f826d01ea | None |
| y3-m3-l2 | pass | e1aa9eac177177fc | None |
| y3-m3-l3 | pass | 8ffb13b0286fa8f8 | None |
| y3-m4-l1 | pass | a32ae1b35fe6bdae | None |
| y3-m4-l2 | pass | e6a98c761bd32dc1 | None |
| y3-m4-l3 | pass | f5c5495fe5597c5d | None |

## Round 1 findings

- **Help first.** `## Get help` now opens `y3-m1-l1`, `y3-m1-l2`, `y3-m1-l3`, `y3-m2-l2` and `y3-m3-l2`. Each block has no footnote mark, no label and no list, so each can stand alone above a lock. Resolved, apart from the content of the `y3-m1-l2` and `y3-m2-l2` blocks (below).
- **Fixed sentences.** Every own version is gone. The danger sentence and the sentence for a teenager about themselves stand in all twelve lessons. The sentence for a teenager about a friend stands in `y3-m2-l2` and in the friend lessons of module 3 and `y3-m4-l3`. No "stay with them" is left anywhere. `y3-m3-l2` no longer has the reader stay with a friend, and `y3-m4-l3` check 4 keeps the watching with the adults. Resolved.
- **Sexual pictures.**
  - `y3-m1-l1` no longer allows "words only" screenshots, but the rule is not yet a plain instruction (below).
  - `y3-m2-l2` puts the exception before the figure, and the figure note puts it first. The reader takes no screenshot of a chat that holds a sexual picture, and the lesson says what to keep instead. Resolved.
  - `y3-m1-l2` line 68 says "in words", "do not show it to them either", "ask them before you delete". Resolved.
- **`y3-m1-l2` friend.** Nour's line 45 ("That is fine, and it still does not mean a picture") and line 34 ("Her answer is no.") no longer treat sending as an open choice. Resolved.
- **The faked or AI-made picture** is kept, each fact with its card (`y3-m1-l1` line 68). Resolved.
- **`y3-m1-l1` check 3**, the **`y3-m1-l3` location sentence** and the **`y3-m3-l2` "at the top of this page"** are resolved as asked. All round 1 minors are resolved.

## A reader with no adult they trust (modules 1 and 2)

Every lesson's `## Get help` carries the helpline finder and "a doctor, a hospital or an adult you trust".

- `y3-m1-l1` says, in the lesson and in the plan line, to choose an adult outside a home that is not safe, or to use the finder.
- `y3-m2-l1` and `y3-m2-l2` name a teacher, a school counsellor or the adult at school in the body.
- `y3-m1-l2`, `y3-m1-l3` and `y3-m2-l3` rely on the finder alone. That is enough, with one minor point on `y3-m1-l2` below.
- `y3-m2-l2` is the gap. Its block may be all that a locked reader sees, and it names nobody (below).

## y3-m1-l1

- (line 60) "Canada's tipline also advises screenshots of the messages.[^c3p-2026-sextortion] We do not, because a screenshot can catch the picture." "We do not" states our practice, and a frightened reader who has just read that an official service advises screenshots may follow the service. The last sentence of the paragraph forbids only copies of "the image itself". **Do:** "Canada's tipline also advises screenshots of the messages.[^c3p-2026-sextortion] Take none: a screenshot can catch the picture. Keep the chat as it is, and your notes on paper. Never copy, forward or show the picture, to anyone."
- (line 49) figure note "Delete nothing. Never copy the image itself." The reader meets this before line 60. Read with "Keep the messages" above it, it permits a screenshot of the chat. **Do:** "Delete nothing. Take no screenshots."

## y3-m1-l2

- (line 14) The block now reaches a reader who is being threatened ("or someone threatens you") but gives them only "delete nothing" and a link. The youth checklist for blackmail over an image asks for "do not pay" and "do not send more" right after "it is not your fault". A reader who stops after 30 seconds does not follow the link. "Do not pay" does not answer the guess, which is about the hardest reply to argue with. **Do:** replace the third sentence: "Stop answering a threat, pay nothing, delete nothing, and forward, screenshot or show no sexual picture of anyone." The block stays at four sentences:

  ```markdown
  Send no sexual picture of yourself, and leave the chat whenever you want. If you already sent one, or someone threatens you, it is not your fault, and you are not in trouble for telling. Stop answering a threat, pay nothing, delete nothing, and forward, screenshot or show no sexual picture of anyone. Tell an adult you trust today, even if you were asked to keep it secret, and use [the steps of the first lesson](/courses/hard-moments-other-people-long-run/lessons/y3-m1-l1).
  ```

Minor:
- (line 84) If that fails: add "If I have nobody, I use the helpline finder under "Get help" at the top of this page."

## y3-m2-l2

- (line 14) "Tell an adult you trust today, even if someone told you to say nothing." Module 2 is locked, so this block may be the whole page for a reader who is not signed in. It names no adult. A reader whose home is not the place to tell is left with the finder alone. The editor cut "at home, at school" so that the block does not answer the guess. **Do:** name adults without naming the school: "Tell an adult you trust today, even if someone told you to say nothing: a parent, a relative, a coach, or another adult outside your home." The rest of the block can stay as written. It asks for no screenshot, has no reporting step, and keeps proof before "block, mute or leave".

Judged as written, the new guess (line 22 to 30) leads nobody to expose anyone. "The school" is told, nothing is posted, and the wrong options rule out "only the friends who saw it". It can send a reader to the school alone.

Minor:
- (line 24) "Besides an adult at home" assumes one. Write "Besides an adult you trust".
- (line 30) Add to the explanation: "Your adult can go with you, and you can ask to see a teacher alone." This is what Rana says at line 77.

## y3-m2-l1

Minor:
- (line 123) "Being left out again and again, or on purpose, is a reason to tell an adult you trust today". This is the only frequency condition left in the course, after the editor cut it from `y3-m2-l3` and `y3-m4-l2`. **Do:** "Being left out, if it hurts or happens on purpose, is a reason to tell an adult you trust today".

## Changed passages read as new (all lessons)

- First screen (a 14-year-old who stops after 30 seconds): the five help-first lessons now give what to do now before anything else. `y3-m1-l1`, `y3-m1-l3` and `y3-m3-l2` are complete as they stand. `y3-m1-l2` and `y3-m2-l2` need the findings above.
- Block alone above a lock: every block stands on its own. No block refers to the lesson's scene. The links in `y3-m1-l2` and `y3-m1-l3` go to a free lesson.
- Read as someone who wants to control or hurt the reader: nothing new can be used against a teenager. The location sentence in `y3-m1-l3` (line 52) sends tracking to an adult. "If your phone saved the picture by itself, do not open or share it" (`y3-m2-l2`, line 46) teaches no method.

## Confirmation after touch-up

| Lesson | Verdict | Hash |
| --- | --- | --- |
| y3-m1-l1 | ready | 1539c0a615b7035b |
| y3-m1-l2 | ready | 8b252e7eb37cf1ea |
| y3-m1-l3 | ready | 2b4c5b425750ceab |
| y3-m2-l2 | ready | 5d43fcfcd486c1c9 |

- **y3-m1-l1, screenshots: ready.** I read the passage (line 60) as a frightened 14-year-old with the chat open. It forbids any shot "when the picture is on the screen or may be in the shot" before it allows one, and it says what to do when unsure: "take none", keep the chat, write on paper. The help block forbids a screenshot of the picture, and the figure's note ("No screenshot with the picture in it") agrees with both. A screenshot holds only what the screen shows, so a reader who follows the text makes no copy of the picture. The official advice is reported fairly, and the limit is marked as ours (line 68).
  - Minor (optional): a scrolling or long screenshot captures more than the screen shows. "May be in the shot" already covers it, but it can be said outright: "Where no picture shows, a screenshot of one screen of messages and of the account name is proof."
- **y3-m1-l1, cut: ready.** "If you are in Omar's place, you did nothing that makes this your fault. The person threatening you is the one doing wrong." The NCMEC sentence ("even if they made a choice they regret") still covers a reader who sent the picture themselves. The non-blame message is intact. The shortened Take It Down, payment and child-protection sentences lost no instruction.
- **y3-m1-l2, block: ready.** In four sentences, a reader who is being threatened now gets: not their fault, not in trouble for telling, stop answering, pay nothing, delete nothing, no screenshot, forward or showing, and an adult today. The block does not answer the guess.
- **y3-m1-l3, block: ready.** "If a check shows you a threat, or someone pressures you about a picture" still covers a reader under threat outside the checks. Every instruction is kept.
- **y3-m2-l2, block and cut: ready.** The block names adults, including one outside the home, and does not answer the guess. The cut sentence (line 40, report to the school) was not a safety sentence. The same point stands in the guess explanation, in Rana's line 75 and in check 2.
