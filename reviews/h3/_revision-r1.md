# h3: revision, round 1

Checks answered: `_sources-r1.md`, `_safety-r1.md`, `_design-r1.md`, with `_handover.md` and `_cast.md` read as findings. Decisions given by the lead are marked "(decision)". h1 and h2 were read as they stand after their own revisions (with their `_revision-r1.md` and `_cast.md`). `sync_definitions.py h3` was run first (2 definitions: the `archer-2020` and `mcgovern-2021` citations of the h1 revision) and again after each card change. Word counts are those of `scripts/lib/text.mjs` (reading words = Guess, Lesson, Try it, Check, Takeaway; figures not counted). Result: `node scripts/check.mjs --course h3` gives 0 errors, 0 warnings, 5 notes (abstract-only cards).

| Lesson | Lesson words | Exercise words | Reading words | minutes |
| --- | --- | --- | --- | --- |
| h3-m1-l1 | 544 | 130 | 1,101 | 6 |
| h3-m1-l2 | 586 | 142 | 1,148 | 6 |
| h3-m1-l3 | 520 | 124 | 1,044 | 5 |
| h3-m2-l1 | 598 | 115 | 1,138 | 6 |
| h3-m2-l2 | 554 | 106 | 1,083 | 5 |
| h3-m2-l3 | 516 | 117 | 1,058 | 5 |
| h3-m3-l1 | 556 | 124 | 1,150 | 6 |
| h3-m3-l2 | 600 | 167 | 1,200 | 6 |
| h3-m3-l3 | 477 | 149 | 1,041 | 5 |
| h3-m4-l1 | 553 | 103 | 1,057 | 5 |
| h3-m4-l2 | 445 | 157 | 982 | 5 |
| h3-m4-l3 | 501 | 78 | 1,198 | 6 |

Module minutes 17, 16, 17, 16 (66 in all); `hours: 1` stays. Every lesson's `reviewed` is 2026-12-14. Every lesson changed (names at least).

## Course level

- [design] (names across h1, h2, h3) fixed (decision): Maya and Lina swapped, so that Lina and Omar are the couple of h1 (Lina 38, Omar 41, h1's round-1 ages; "partner", as in h1). Every other name was checked against the h1 and h2 casts and clashed, so each was replaced by a short name common in many countries: Adam to Karim (58), Leo to Noah (29), Nour to Hana (48), the former Lina to Nadia (36), Sam to Elias (38), Sara to Mila (9), Ines to Rosa (52), Dani to Rami (49). Reasons: h1's Adam is a young man who lost his job; Leo is Maya's son in h1 and Dani's brother in h2; h2's Nour has a living mother, h3's Nour a widowed father; the new Maya would clash with h1's mother of Leo and h2's Maya (33); h2's Sam shares a flat with his sister; Sara is an adult in h1 and h2; h2's Ines is the friend who plays; h2's Dani is a woman. None of the new names appears in h1 or h2.
- [safety] Fixed sentence for this reader: in all twelve lessons, after the danger sentence; every writer's own version ("stay with them, ask directly what they mean, and get help today") cut (decision: danger sentence first).
- [safety] Fear exception at the top of `## Try it`, before step 1, in every exercise that involves the person (h3-m1-l2, h3-m2-l1, h3-m2-l3, h3-m3-l2, h3-m3-l3, h3-m4-l1, h3-m4-l2, h3-m4-l3) (decision).
- [safety] No frequency or threshold before a doctor: "very low", "often sad", "shout often", "often left without care" cut (h3-m1-l3, h3-m2-l2, h3-m2-l3, h3-m3-l2, h3-m3-l3, h3-m4-l1).
- [safety] (course.yml line 9) fixed: "protect shared money without reading the other person's phone or accounts" (the check's wording, shortened by two words: the description has a limit of 600 characters).
- Printables: none linked any more (decision). `/printables/notice-sheet` (h3-m2-l3) and `/printables/conflict-de-escalation` (h3-m4-l1) removed.
- `course.yml`: module minutes 17, 16, 17, 16; `hours: 1`.

## h3-m1-l1

- [safety] (line 134 to 136) fixed: the reader's fixed sentence after the danger sentence.
- [safety] Minor (line 75) fixed: "A name in his column is a door he may choose. You do not tell that person about him without his agreement."
- [sources] Minor (line 48) fixed: "Not measured in these trials" (figure item and alt).
- [sources] Minor (line 55) fixed: "It helped for some months in studies, and nobody can promise that it lasts, or that a person will accept it." The takeaway says "in studies" too.
- [design] Minor (line 121) fixed: option "Leave it under "For them" only, and wait until they change their mind."; explanation rewritten to it.
- Names: Lina, 38, and her partner Omar, 41. minutes 5 to 6 (5.5 minutes to read).

## h3-m1-l2

- [safety] (line 84) fixed: the fear exception opens `## Try it`: "If you are afraid of how the person may react, do not have this talk. Get help for yourself first, as "Get help" below says."
- [safety] (line 123) fixed: own version cut, link sentence kept, fixed sentence after the danger sentence.
- [sources] (line 67) fixed (decision): "Nobody has shown that these results carry over to screens. For gambling, a 2020 review found that CRAFT got no more people into treatment than the comparison groups did. We read it in the authors' manuscript. Those were five small programmes, mostly workbooks." Gaming: "For gaming and internet use we found two attempts, and neither showed that it works", with `bottel-2023` added beside `horita-2024` (decision: "two attempts").
- [sources] (line 131, archer footnote) fixed: the card already says "Read as the authors' accepted manuscript." (h1 revision; decision: not changed again); sync restored it in the footnote.
- [sources] Minor (line 47) fixed: "The idea of an offer without pressure is borrowed from CRAFT, the programme for relatives that [the second course](h2-m4-l1) describes." (decision: recalled from its home h2-m4-l1). The closing link sentence on CRAFT is cut, since the recall now opens the section.
- [design] Minor (lines 37 to 41) fixed: "The first two are the fact and the feeling of [Open with a fact and a feeling](h2-m1-l2). The third takes the place of the question."; "No label, and" cut.
- [design] Minor (line 30) fixed (decision): "No. I take that back. I said it because I am scared. You said no, and I heard it."
- [design] Minor (line 65) fixed: "A confrontation is pressure on an adult who decides, and most families who prepared one did not hold it."
- Length: hand-over shortened ("The next lesson is about help for yourself, which needs nobody's agreement."). Lesson 586 words. minutes 5 to 6.

## h3-m1-l3

- [design] (line 30) fixed (decision): recall of h1-m4-l1 with its link, one sentence of finding (worded as the sources minor asks), and the limits; the h1 paragraph is not repeated.
- [sources] Minor (line 30) fixed: "rarely gave the relative better wellbeing than the comparison groups did"; the sentence on "support aimed at themselves" is gone with the paragraph.
- [safety] (lines 53 and 81) fixed: "If the person checks your phone, make the contact from a phone they do not see, or go in person, for example to your doctor." in "A private call, and a hidden one", and the same exception at the top of `## Try it`, before the plan line about a written message.
- [safety] (line 112) fixed: "Do not wait for the hour you set if this costs you sleep, food or mood." ("very low", "hardly" and the reader's own suicidal thoughts cut from the writer's sentence). After the danger sentence: the `h` sentence, then the sentence for an adult about themselves (help-wording.md, last section, allows both in a supporter lesson about the reader's own wellbeing).
- Names: "My partner bets on his phone".

## h3-m2-l1

- [sources] (line 38) fixed (decision): "The Australian service says to consider separating finances for a time if shared money is gambled in secret. It adds: do it with care, and seek professional advice first." Lina sees the free debt advice office before she opens her account; in `## Try it`, debt advice is step 1 ("ask it before you separate any money").
- [sources] (lines 50 and 117, spicer) fixed: card corrected; footnote synced ("Read in the authors' accepted manuscript (Birmingham City University repository).").
- [safety] (line 36) fixed (decision with the safety wording): "A debt taken in your name without your knowledge cannot wait: see [Know what cannot wait](h1-m1-l2). The law differs by country: ask a free debt advice service first. If you are afraid of the person, talk to a helpline before you report anything." `citizens-advice-2026-someones-gambling` is no longer cited here (the claim lives in h1-m1-l2); the opening line now names only the NSW page.
- [safety] (line 66) fixed: "If you are afraid of the person's reaction, set nothing and say nothing yet. Get help for yourself first: talk to a counsellor or a helpline." opens `## Try it`.
- [safety] (line 105) fixed: own version cut; "If the person speaks of dying after a loss or a debt, [the first lesson of the next module] is about that moment."; fixed sentence after the danger sentence.
- [safety] Minor (line 17) fixed: "Keep your own income in an account in your name, and say so."; explanation adds "A free debt advice service can tell you what fits your country."
- [sources] Minor (line 50) fixed: "For trading apps, such as crypto apps, we found no advice page for relatives. Using the same protections there is our view."
- [sources] Minor (line 46) fixed: "though it named the block among the most promising".
- [sources] Minor (line 50) fixed: "in surveys mostly of adult players".
- [design] Minor (line 36) fixed: as the safety point above.
- [design] Minor (line 26) fixed: "as in [Decide what is yours to decide](h1-m3-l1)".
- Consistency with h3-m2-l3: bank messages for each payment are now asked of Omar ("She asks Omar whether they both want a message from the bank for each payment"), so they are agreed, not set.
- Length: safety and source additions paid by shorter wording (the opening source sentence, the loot box definition, "Lina tells Omar each one on the day she sets it"). Lesson 598 words. minutes 5 to 6.

## h3-m2-l2

- [sources] (line 30) fixed: "So company may not protect against scams."
- [safety] (line 121) fixed: own version cut; fixed sentence after the danger sentence.
- [safety] Minor (line 82) fixed: "I thank them for telling me, and I offer to call their bank with them at once, through the number on their card. I blame nobody."
- [safety] Minor (line 121) fixed: "Low mood or little eating over long days alone is a reason to suggest a visit to their doctor, and to offer to go with them." ("Very" cut: no threshold.)
- [design] Minor (line 34) fixed: the INCIBE sentence cut from the lesson; check question 1 keeps it. "fits both" became "fits this call and others like it".
- Names: Hana, 48, and her father.

## h3-m2-l3

- [safety] (line 30) fixed (decision): "At a set hour, open your own account. In the joint account, look at the balance and the bills due this week, for two minutes. You do not go through the other person's payments one by one. If they object to this look, you stop it." Scene, guess, plan line and question 1 now speak of the balance and the bills.
- [safety] (lines 20 and 33) fixed: "you look only at your own account, and at the balance and bills of the one you share" (guess option and "Open means two things").
- [safety] (line 76) fixed (decision: the look stops if the other person objects): "If that fails: I miss two days. I change to every second day, and I say so. If the other person objects to the look at the joint account, I stop it, and I keep the routine on my own account."
- [safety] (line 66) fixed: link to the notice sheet removed; "Draw a sheet on paper: four columns and seven rows, with the headings of Lina's sheet."
- [safety] (line 70) fixed: moved above step 1, with "Then get help for yourself, as "Get help" below says."
- [safety] (line 111) fixed: own version cut; fixed sentence after the danger sentence.
- [safety] Minor (line 111) fixed: "If your relative sounds low on the calls or eats little, suggest a visit to their doctor, and offer to go with them."
- [design] Minor (line 48) not changed: the prompt stays here, its first use, as the check advises.

## h3-m3-l1

- [safety] (lines 120 to 128, help first) fixed (decision): `## Get help` now opens the lesson with the block the safety check wrote, and nothing else. The guess carries no urgent notice and is unchanged apart from the names.
- [safety] (lines 124 and 126) fixed: the helpline for violence at home is in the new sentence of "If the threat is against you"; "After a night like Karim's, you need someone too. A cost to your own sleep or mood is enough to ask a doctor." moved to the end of "What happens to the limit".
- [safety] (lines 70 to 72) fixed: "If you expect a limit to bring a threat against you, talk to a helpline for violence at home before you set it, and set it only with a plan."
- [safety] Minor (line 64) fixed: the danger sentence in the body cut.
- [design] (line 44) fixed (decision): "The first course gives this question, the warning signs and the evidence in [Know what cannot wait](h1-m1-l2). In short, WHO says that asking a person whether they are thinking about suicide does not make them act on it. We promise no more than that." `dazzi-2014` is no longer cited here (it stays in h1-m1-l2). Label stays `guideline` (WHO and NIMH for ask, stay, get help).
- [design] (lines 81, 85) fixed: step 2 copies the three lines of the h1-m1-l2 paper, with the link, or writes them now; the "first course" sentence cut.
- [design] (length) fixed: the NIMH sentence on the figure cut. Lesson 556 words.
- [design] Minor (line 24) fixed: ", like Lina's sentence about what she pays".
- [sources] Minor (dazzi wording) no longer applies: the sentence is gone.

## h3-m3-l2

- [sources] (line 32) fixed (decision): "Alcohol Change UK advises a parent who drinks to be honest with the child about it. Children, it says, can often tell that something is wrong even when a parent denies it. We apply this to the other parent too." Card `supports` corrected.
- [safety] (line 116) fixed (decision): after the danger sentence, the `h` sentence; then, under the label "**If you are the child's parent.**", the parent sentence. So the sentence fits a grandparent, an aunt or a brother as well as a parent.
- [safety] Minor (line 110) fixed: "If you are not the child's parent, tell the parent or carer the same day." "Often" cut twice (no frequency).
- [design] (lines 34 to 40) fixed (decision): "Nadia's answer has three parts. "You can always ask me" is our own addition."; third row "You can ask me", words kept. One name for the third part across the course.
- [design] (goal, adults) fixed (decision: two sentences for an adult who asks): "When an adult asks, change the second part: say what you do yourself, and no more about him when he is not there. "Elias plays a lot at the moment, and I look after my own evenings."" Step 1 of `## Try it` adds "For an adult who asks, change the second part as the lesson shows."
- [design] Minor (line 50) fixed (decision): "I am sorry. That came out hard."
- [design] Minor (line 92) fixed: "To pay half each, so that he is not without money."
- Fear exception added at the top of `## Try it` (step 3 tells the person); `## Get help` adds "If you are afraid of the person, seek help for yourself first, from a helpline or a doctor."
- Length paid by shorter wording (guess explanation, the borrowing sentence, "in front of everyone"). Lesson 600 words, reading 1,200.

## h3-m3-l3

- [safety] (line 115) fixed: "Seek help for yourself, from a helpline or a doctor." added; the same exception opens `## Try it`.
- [safety] (line 119) fixed: fixed sentence after the danger sentence. "Often sad" became "sad".
- [design] Minor (h3-m3-l2, line 52 here) fixed: "She starts to use the sentence for adults with her sister: "Elias plays a lot at the moment, and I look after my own evenings.""
- [design] Minor (line 56) fixed: "Karim needs the sentence for adults too." No new rule added.
- [design] Minor (h3-m2-l3 note, line 50 here) fixed: "Find it before you read on." cut; the prompt is a plain sentence.

## h3-m4-l1

- [design] (lines 64 to 72, 86, 92) fixed (decision): after item 3, "After their setback, say the second or the third. After yours, start with the first. Nadia's kitchen had two setbacks, so she needed all three. She said one at a time, and after each she stopped and let Elias answer." The exercise keeps "say one sentence" ("Then say one sentence, the one that fits, and stop."); the plan line: "I say the one of my three sentences that fits, and I stop."
- [design] (line 55) fixed (decision): "So now it is my fault again." / "No. I shouted, and I said "never". I am sorry."
- [design] Minor (line 50) fixed: "It is his information first." cut.
- [design] Minor (line 58) fixed: "You had three good weeks. And last night happened.", also in item 2.
- [safety] (line 74) fixed (decision: the de-escalation cards are not linked): link and sentence removed. In their place: "If voices rise before any repair, stop and say: "Not now. Later today." If the person breaks things or threatens you, do not stay: go to a safe place, as in [the plan for a threat](h3-m3-l1)." I did not name the pause cards, because I could not read every printed line of them.
- [safety] Minor (line 88) fixed: moved above step 1.
- [safety] Minor (lines 129 to 131) fixed: danger sentence first, then the `h` sentence; the link to h3-m3-l1 stays before them. "Very low" became "feel low"; "If you shout often and" cut (frequency).
- [sources] Minor (line 50) fixed: "In both trials the change was set to end after a few weeks, and use rose after that end."

## h3-m4-l2

- [safety] (line 127) fixed: fixed sentence after the danger sentence.
- [design] Minor (line 115) fixed: "Take the three lines about yourself to the last lesson." cut.
- [design] Minor (lines 103 to 108) fixed: the remark is "Since when do you say such things?"; right answer kept.
- [design] Minor (h3-m2-l3 note, line 68 here) fixed: "Find both." cut.
- CRAFT recalled from its home (decision): "the programme for relatives that [the second course](h2-m4-l1) describes"; "[Offer outside help once](h3-m1-l2) showed where the results stop".
- Fear exception at the top of `## Try it` ("If you say kind things because you are afraid of the person, do not start this week.").

## h3-m4-l3

- [design] (reading time) fixed (decision): 1,272 to 1,198 reading words, with the five cuts the check names: the paragraph of three links under `## Try it`; the "no study" sentence of the guess explanation (kept in "What is enough"); question 5's clause (see the sources point); "Rami's betting is as it was. What moved is on her side of the paper."; "and no lesson can decide it for you". The fear exception added at the top of `## Try it` was paid by cutting "This is the last course of the pathway." and by shorter wording ("with no "unless" and no "until" for Rami", "Count the doors on your list today").
- [sources] (line 132) fixed (decision): "A line with "until" is pressure on another adult. Your lines describe your own acts."
- [sources] (lines 20 and 51) not changed: "we know of no study" stays once, in "What is enough", as the check allows.
- [design] Minor (scale) fixed: `at: 45`; alt "From today she stands near the middle."
- [design] Minor (no recall of setbacks or money in the check) not changed: optional, and the reading time has no room.
- [safety] Minor (lines 144 to 146) fixed: danger sentence first, then the `h` sentence.
- [safety] Minor (line 140) fixed: "If you think about stepping back or leaving, and you are afraid of how the person may react".

## Cast

| Name | Age | Family | Lessons |
| --- | --- | --- | --- |
| Lina | 38 | Partner of Omar (h1's couple) | h3-m1-l1, h3-m1-l3, h3-m2-l1, h3-m2-l3; named in h3-m3-l1 |
| Omar | 41 | Lina's partner; bets on football | h3-m1-l1, h3-m2-l1, h3-m2-l3; named in h3-m1-l3 |
| Karim | 58 | Father of Noah | h3-m1-l2, h3-m3-l1, h3-m3-l3 |
| Noah | 29 | Karim's son, lives with him | h3-m1-l2, h3-m3-l1; named in h3-m3-l3 |
| Hana | 48 | Daughter of a widowed father of 79 (no name) | h3-m2-l2, h3-m2-l3 |
| Nadia | 36 | Wife of Elias, mother of Mila and a boy of 5 | h3-m3-l2, h3-m3-l3, h3-m4-l1, h3-m4-l2 |
| Elias | 38 | Nadia's husband; plays a phone game | h3-m3-l2, h3-m4-l1, h3-m4-l2; named in h3-m3-l3 |
| Mila | 9 | Daughter of Nadia and Elias | h3-m3-l2, h3-m3-l3; named in h3-m4-l2 |
| Elias's mother | no name | "Grandmother" | h3-m3-l2; named in h3-m3-l3 |
| Rosa | 52 | Sister of Rami | h3-m4-l3 |
| Rami | 49 | Brother of Rosa; bets, lives in another town | h3-m4-l3 |

`_cast.md` is updated to match, with the standing rules renamed.

## Cards changed

- `spicer-2021`: citation now "(2022; online 2021) ... New Media & Society, 24(4), 1001-1022. Read in the authors' accepted manuscript (Birmingham City University repository)." The repository address is recorded in `notes`. The `url` stays the DOI: y1-m1-l2 also cites this card, and moving the url would raise a `source.definition-url` error there that this revision may not fix (the same choice h2 made for `archer-2020`). y1-m1-l2 already carries the new citation (its course was synced after the change), and `check --course y1` is clean.
- `nsw-gambleaware-2026-protect-finances`: `finding` adds "But it’s important to be sensitive in how you do this." and "It’s worth seeking professional advice." and the page's sentence on licensed betting apps; the three sentences added to `extracts`, word for word from the page (opened once on 2026-12-14 to copy them).
- `alcoholchange-2026-parents-drinking`: first `supports` line now "advises a parent who drinks to be honest with the child about their own drinking".
- `mcgovern-2021`: third extract replaced by the full sentence the check gives. Citation and `limits` were already corrected by the h1 editor and are unchanged.
- `archer-2020`: not changed (decision).

No card added. `sync_definitions.py h3` run after the changes.
