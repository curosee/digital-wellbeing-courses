# y3: final verification before translation

Made on 2026-12-14 by an independent reader, on branch `edition-2`, against commit `5a66bff`
("y3: corrections from the first score"). The diff checked is that commit; it is identical to
`y3-r3.diff`. Scope: the nine lessons it changed, each read whole. The three it did not change
(`y3-m1-l3`, `y3-m2-l2`, `y3-m3-l2`) were checked for their help block only.

`node scripts/check.mjs --course y3`: 0 errors, 0 warnings, 3 notes (abstract-only cards
`sebastian-2010`, `timeo-2020`, `lally-2010`; each sentence that cites them stays within the abstract).
Words are counted with the check's own functions (`parseBody`, `countWords`): reading words are
`## Your guess`, `## Lesson`, `## Try it`, `## Check yourself` and `## Takeaway`.

| Lesson | Changed in r3 | Verdict | Hash | Reading words | `## Lesson` words |
| --- | --- | --- | --- | --- | --- |
| y3-m1-l1 | yes | fix | 5a2c8287929eec6c | 1184 | 598 |
| y3-m1-l2 | yes | ready | 4bd6a4936d237478 | 1053 | 585 |
| y3-m1-l3 | no | ready | 2b4c5b425750ceab | 998 | 453 |
| y3-m2-l1 | yes | ready | 8d2ebd22b7f571eb | 1038 | 491 |
| y3-m2-l2 | no | ready | 5d43fcfcd486c1c9 | 1183 | 598 |
| y3-m2-l3 | yes | ready | 8bbd1567333cd514 | 977 | 457 |
| y3-m3-l1 | yes | ready | d6a6d665533fde0a | 1036 | 519 |
| y3-m3-l2 | no | ready | e1aa9eac177177fc | 1191 | 548 |
| y3-m3-l3 | yes | ready | cecde119716e3cf4 | 1095 | 547 |
| y3-m4-l1 | yes | ready | 884d753d54a1d6a9 | 1007 | 442 |
| y3-m4-l2 | yes | ready | a2024f8251f30dd4 | 1111 | 568 |
| y3-m4-l3 | yes | ready | 86073169f122edb9 | 1192 | 530 |

## Fix

### y3-m1-l1, line 72 (Getting a picture removed)

Sentence: "One example, [Take It Down](https://takeitdown.ncmec.org/), is run by the same US centre,
which says it works worldwide."

What is wrong: the card `ncmec-2026-take-it-down` says the service "can be used anywhere in the
world" (FAQ: "if you're under age 18, anywhere in the world ... you can use this service"). It does
not say it works worldwide: it works only on platforms that take part and not in encrypted chats,
as the same paragraph says three sentences later. "Works worldwide" overstates what the card
supports, contradicts "It does not work in encrypted chats, or on apps that do not take part", and
can raise false hope in a reader whose picture is already shared. The r2 wording ("says it can be
used anywhere in the world") was exact; r3 shortened it.

Replacement: "One example, [Take It Down](https://takeitdown.ncmec.org/), is run by the same US
centre, which says it can be used anywhere."

Word effect: +2. `## Lesson` 598 to 600 (at the limit), reading words 1184 to 1186. New hash after
the change: `cdd321cf242938b1` (computed on a scratch copy with only this line changed).

## What was checked and passed

1. **Nothing protected moved.** Each `## Get help` section is byte-identical before and after
   `5a66bff` in all twelve lessons. The help block opens `y3-m1-l1`, `y3-m1-l2`, `y3-m1-l3`,
   `y3-m2-l2` and `y3-m3-l2`. Lines 36 to 68 of `y3-m1-l1` (figure, five steps, screenshot passage,
   report and tell steps) are unchanged. Compared with a script against `docs/help-wording.md`: the
   danger sentence and the teen sentence stand as whole paragraphs, byte for byte, in all twelve;
   the friend sentence in `y3-m2-l2`, `y3-m3-l1`, `y3-m3-l2`, `y3-m3-l3` and `y3-m4-l3`, in the
   order own sentences, danger, teen, friend.
2. **Corrections of fact.** `y3-m2-l1` caption: matches `hartgerink-2015` ("this decline was not
   predicted by our estimation of duration between first and last measure"); nothing says the hurt
   fades with time; "The ten minutes are our choice", and step 2 repeats it ("Ten is our number. No
   study gives one."). `y3-m1-l1` law: says laws differ by country, gives telling an adult as "we
   think", promises no legal outcome; "Protecting you is the adults' job, as Canada's
   child-protection centre says" is an attribution, not a quotation, and the card holds it
   ("It is their job to protect you."; supports: "protecting them is the adults' job").
3. **Footnoted sentences.** `y3-m4-l1` "One study of stretching found averages of 106 and 154 days":
   the card's notes give the 106 and 154 days as means for morning and evening stretching in one
   study. The rest is unchanged and supported. Only the Take It Down sentence above fails.
4. **Consistency.** No new name. Omar 15 (night, wakes his father; team lunch Monday to Friday,
   eleven phones = 7 or 8 in the box plus 3 in pockets), Maya 16 and Jonas 17 (22.15, message first,
   then reasons, Nour, Ines), Adam 14 (21.10 feed; 17.30 a week later; 10.15 break, 7.40 walk next
   morning), Leo (Friday 18.30 is day five; Wednesday is day three) all agree with `_cast.md`, the
   other y3 lessons, their check questions and takeaways. The counts in `y3-m4-l3` repeat
   `y3-m1-l1` step 3 and 4 word for word. `y3-m3-l3` still links "the three moves" to `y3-m3-l1`,
   whose numbered moves are still three.
5. **A frightened reader.** No changed sentence blames or frightens without a step. "Whatever the
   law" is followed at once by the step and by "Protecting you is the adults' job".
6. **Mechanics.** Every lesson at or under 1,200 reading words and 350 to 600 `## Lesson` words,
   also after the fix.

Notes for the editor, not lesson fixes: `_cast.md` still quotes the old law sentence ("the law of
yours") and the old heading "### The three moves" for `y3-m3-l1`. The law paragraph does not say
where the reader's own rules can be found, as `y3-m1-l2` does ("your adult can find out the rules
where you live"); the step it gives is to tell an adult, which meets the brief, and the lesson has
no words left under 600 after the fix.
