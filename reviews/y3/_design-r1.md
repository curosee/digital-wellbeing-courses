# y3: design check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y3-m1-l1 | fail | 401ac07c6defbe7a | 1,257 words to read (6.3 min); the notice and help sentence sit inside the guess |
| y3-m1-l2 | fail | 2dccedf9794719a7 | The guess opens with a blackmail notice ("Do not pay") in a lesson about a request |
| y3-m1-l3 | fail | ccae507e17247672 | `## Lesson` opens with a 100-word notice, not a scene; keep, adjust or drop gets a second home |
| y3-m2-l1 | pass | 696f0945584fa9ea | Minor: the figure repeats the narration |
| y3-m2-l2 | pass | f464d0ec7816de7d | Minor: "turn on you" is a phrasal idiom; the figure puts last the step its source puts first |
| y3-m2-l3 | pass | 1a063c735f09f403 | Minor: the takeaway states our view as a fact |
| y3-m3-l1 | pass | 8edc165b4a6e2393 | Minor: "Two moves" heading, then "The three moves" |
| y3-m3-l2 | fail | 8c25b7f2b7528a18 | `## Get help` is written to be read first but stands last |
| y3-m3-l3 | pass | 0462e07de97b8c91 | Minor: Leo's card does not use the four words the exercise asks for |
| y3-m4-l1 | pass | a9919eb8c93adf16 | Minor: "three lines" over a four-line table; a second evidence passage |
| y3-m4-l2 | pass | 5078a9be7c132363 | Minor: the third "Sorry, I was lecturing" repair in the course |
| y3-m4-l3 | fail | 6dc6d9c1d611add2 | 1,294 words to read (6.5 min), over the limit; line 38 lists instead of recalling |

Reading counts below are the words of guess, lesson, try it, check and takeaway without the figure
block, as `scripts/lib/check.mjs` counts them, at 200 words a minute.

## y3-m1-l1

- (line 14) "**If this is happening to you now:** it is not your fault, and you are not in trouble with us. Stop answering the person. Do not pay and do not send more. Do not delete the messages. Tell an adult you trust today, even if you were told to keep it secret." With the help-first rule this belongs in `## Get help`, placed first. **Do:** move the section to the top. Use these four sentences, then the danger sentence and the teen sentence of `docs/help-wording.md`: "It is not your fault. Stop answering, and do not pay or send more. Delete nothing. Tell an adult you trust today, even if you were told to keep it secret." Delete the current end-of-lesson `## Get help` (lines 121-127); the section is written once. The wording of the fixed sentences belongs to the safety check.
- (lines 16-22) The guess once the notice has gone. Keep a guess: it is required for `setup`, a reader in distress meets the help block first, and paying is the belief that does most harm in the scene (Omar "thinks about paying so that it stops"). Ask it from the scene, not as "what do official services say", and replace the weak third option. **Do:**
  "Omar thinks about paying so that it stops. What usually happens after someone pays?"
  `- [ ] The threats stop, because the person has what they wanted.`
  `- [x] The person asks for more, and the threats go on.`
  `- [ ] The person deletes the picture, as promised.`
  Explanation: "A US child-protection centre says that paying rarely stops the blackmail, and the UK's National Crime Agency says the person will likely ask for more.[^ncmec-2026-sextortion][^nca-ceop-2026-fmse-parents] If you already paid, you are still not to blame: pay nothing more." The fixed help sentences leave the explanation.
- (length) 1,257 words, 6.3 minutes. Over the 6-minute limit. **Do:** these three cuts bring it to about 1,130 words, about 5.6 minutes: (a) the notice and the help sentence leave the guess (about 95 words); (b) cut "Its reading takes about an hour. Its four tasks at home take about four weeks, and the first two can share a week." from line 86, because `course.yml` already says it and it is not part of the exercise; (c) the cuts below that `france-2026-sextorsion` forces anyway.
- (line 28) "The French government says that the victim is in no case responsible." Already flagged in the handover (stage 2, item 2); still a must. **Do:** cut the sentence. The NCMEC sentence before it carries the point.
- (line 54) "Official pages in Canada and France also say to screenshot the messages.[…] We add a limit of our own: only parts that show words and no picture." A reader in a panic gets four instructions about proof in one paragraph, and one of them contradicts the paper note just before it. **Do:** "Delete nothing: not the chat, your profile or payment details.[^nca-ceop-2026-fmse-parents][^ncmec-2026-sextortion] On paper, write the account name, the date and the threat in words. Canada's national tipline also says to take screenshots.[^c3p-2026-sextortion] If you do, take only parts with words and no picture. Never screenshot, copy, forward or show the image itself, to anyone, even as proof." (The sources check should confirm that the c3p card carries "screenshot".)
- (line 56) "Do step three first: the French government says to keep proof before you block." The steps are already in that order, and the figure note says "Keep proof first." **Do:** cut the sentence.
- (line 62) "The steps are the same when the picture is faked, or when the person only claims to have one." The handover notes that "faked" has no card once the French source goes. **Do:** "The steps are the same when the person only claims to have a picture.[^incibe-2024-extorsion-menores]"
- (lines 58-60, line 76) The adult, the second adult and "I need help, not a punishment" have their home in `y1-m4-l1`. That lesson's exercise also asks for the first and the second adult. The handover flags the missing link; it is still a must (rule 7). **Do:** after "I need help, not a punishment." in line 58 add: "([the first course](/courses/see-what-your-phone-does/lessons/y1-m4-l1) has more on that talk.)" In step 1 of `## Try it` add: "If you chose two adults in the first course, write them again."

Minor:
- (line 123, and lines 14, 111, 62 of `y3-m1-l2`, line 96 of `y3-m1-l3`) "you are not in trouble with us" appears eight times in module 1. To a teenager "with us" makes the site sound like an authority that could punish them. **Do:** keep "It is not your fault" and use "you are not in trouble with us" at most once per lesson, in the help block.
- (line 28) "the wrong is on the other side" is figurative. **Do:** "the other person is the one doing wrong".

## y3-m1-l2

- (line 14) The same notice as `y3-m1-l1`: "Stop answering the person. Do not pay and do not send more." This lesson is about a request from someone the reader likes. Here "Do not pay" points at the wrong situation. **Do:** a short help-first `## Get help` fits this lesson too, since its summary invites a reader who already sent a picture. Use four sentences for this lesson: "You do not have to answer someone who pressures you. If you already sent a picture, it is not your fault. If someone threatens to share it, stop answering, pay nothing and delete nothing: [the first lesson](/courses/hard-moments-other-people-long-run/lessons/y3-m1-l1) has the steps. Tell an adult you trust today, even if you were told to keep it secret." Then the fixed sentences. Delete the end section (lines 109-115). Its sentence "A request that goes on after your no is a reason to tell an adult" is already in the lesson (line 56) and in the plan line.
- (lines 16-22) The guess once the notice has gone. Keep the question and the options as they are: they test the lesson's main point. **Do:** explanation: "A reason can be answered, and "later" sounds like a promise. A no with no reason leaves nothing to argue about." The fixed help sentences leave it.

Minor:
- (line 46) "Nour's first answer judges Dani, so Maya defends him. Her questions let Maya find her own words." This teaches module 3's idea (`y3-m3-l1`) in a lesson about saying no. `y3-m3-l1` line 51 recalls the scene by itself. **Do:** cut line 46.
- (line 56, and `y3-m4-l3` line 110) "Whether the other person respects your no is on them." "Is on them" is an idiom that will not translate. **Do:** "Whether the other person respects your no is their responsibility, not yours."
- (line 58) "In a UNICEF guide for parents, a researcher says that much blackmail over images comes from someone the young person already knows" is left unconnected to the moves. **Do:** add: "So the same short no fits someone you know and like."
- (line 87) "Stop it. Everyone knows what you are like." No reader would choose it. **Do:** "Sorry, I am not ready for that yet." (It carries both a "sorry" and a "maybe", which the lesson removes.)
- (line 32) "I can't" is the only contraction in the course. **Do:** "I cannot".

## y3-m1-l3

- (line 14) `## Lesson` opens with a 100-word notice, and the scene only starts at line 16 (rule 2). An experiment on privacy settings is not a lesson a reader opens in danger. **Do:** cut the paragraph. Keep `## Get help` at the end, adding the fixed teen sentence (safety). If the lead keeps the order "first screen of every lesson of the free module", put `## Get help` first instead, in four short sentences: "If someone threatens or pressures you about a picture now, it is not your fault. Stop answering, pay nothing and delete nothing. [The first lesson](/courses/hard-moments-other-people-long-run/lessons/y3-m1-l1) has the steps. Tell an adult you trust today, even if you were told to keep it secret." Merge the current end text into it, and do not repeat it in the lesson. `## Lesson` is then 425 words, still within limits.
- (guess) Once the notice has gone, a guess is optional for `experiment`. The other three experiments of the course have one. If the editor adds one, ask about the first choice of the exercise, so that it does not overlap check question 3. **Do:** "Your five checks start in one app. Which one?" `- [ ] The app you use most.` `- [x] The app where people you do not know can reach you most easily.` `- [ ] The app your parents use.` Explanation: "The checks decide who can reach you without your say, so start where strangers reach you most. The app you use most may be one where only friends write."
- (lines 38-46) "### Keep, adjust or drop … You will meet these three choices at the end of every task in this course." Keep, adjust or drop has its home in `y1-m1-l3`, line 63. This lesson explains it again in full with other definitions, so the frame now has two homes (rule 7). The privacy versions of the three lines are useful as an application. **Do:** replace the first paragraph with: "Each change is a trial, and you end it with the three choices from [the first course](/courses/see-what-your-phone-does/lessons/y1-m1-l3). For a setting they mean:" Keep the three bullets and the cousin line. Cut "You will meet these three choices at the end of every task in this course." and adjust the handover promise. The later links to this lesson can stay.

Minor:
- (lines 26-32) In the last column ("Followers only. Adjust: my cousin could not see them, so I accepted her request"), a four-column table gets too wide for a phone. **Do:** "Followers only. Adjust: added my cousin".
- (line 85) "That is wrong, because settings change nothing and the checks waste time." This is a strawman. **Do:** "That is right, if you also removed the followers you do not know."

## y3-m2-l1

Minor:
- (line 58) "He writes his next line on paper, not in the chat, and puts the phone on the shelf. At 21.40 he writes to Leo alone." The timeline above says the same. **Do:** cut "At 21.40 he writes to Leo alone." so that the figure carries the times.
- (line 20) "No study compares the three, so this is our view." The same closing formula appears in the guesses of `y3-m2-l3`, `y3-m3-l1` and `y3-m4-l2`. The lesson already says it each time. **Do:** cut it here, and in at least two of the other three.
- (line 119) "Being left out hurts anyone, so write the angry sentence on paper" makes a "so" link that does not follow. **Do:** "When you are left out, write the angry sentence on paper, wait ten minutes, and send a calm message to one person and not to the group."
- Cross-course link to `y2-m1-l2` (reply pressure) is still missing, as the handover says.

## y3-m2-l2

Minor:
- (lines 3, 6, 107, 116) "When people turn on you online". "Turn on" is a phrasal idiom that a machine can read as "switch on". The course uses "turns against" in the first measure and in the figure title. **Do:** "When people turn against you online" in the title, the goal, check question 3 and the takeaway.
- (line 40) "UNICEF puts telling first. If an adult is near, start there." The source's order is the one a teenager should remember, yet the figure shows telling last and the caption corrects it. **Do:** either put "Tell an adult today" first in the figure, or give the reason for the order in the caption: "Proof comes first because messages can be deleted. If an adult is near, start there."
- (line 60) "I need help, not a punishment." The link to its home in `y1-m4-l1` is missing, as the handover says. **Do:** add it after line 69.
- Help first: not needed. The guess answer ("Nothing. No reply at all.") already gives the first step.

## y3-m2-l3

Minor:
- (line 99) "Contact comes back one person at a time". This lesson's own evidence passage says no study tested it, yet the takeaway states it as a fact. **Do:** "Send one small message a day to one person you know, and count your real exchanges again after seven days."
- (line 95) "An adult can often see ways in that you cannot" is the one adult-knows-best line in the module. **Do:** "An adult may know ways in that you have not tried: a club, a class, a relative."

## y3-m3-l1

Minor:
- (lines 53-55, 75) "### Two moves from trained helpers … The first two moves below" comes before the dialogue, and "### The three moves" after it. The reader meets "two" and then "three". **Do:** heading "### Where the moves come from", and "The moves below are borrowed from motivational interviewing".
- (line 51) "advice nobody asked for often lands this way" uses an idiom. **Do:** "often works this way".
- (line 63) "How is it for you, the playing at night?" is not how a 14-year-old speaks. **Do:** "How is it for you, playing so late?"
- (line 73) "Adam said three true things about his nights, and at the break he had said none." This ends the section on a punchline. **Do:** cut the second clause: "Leo gave no advice, and Adam decided nothing, but he said three true things about his nights."
- (line 121) "Keep it to yourself for good. Advice between friends never helps." This is a strawman. **Do:** "Say it now, gently, so that your friend has it."
- (lines 130-140) `## Get help` runs to 171 words, five paragraphs, in a lesson about homework and late games. Its first paragraph repeats line 83. **Do:** cut "Do not try to solve that by listening longer." and "The next lesson gives you the words." (safety may keep the rest).

## y3-m3-l2

- (lines 124-132) The handover says this `## Get help` "is written to be read first", and the help-first rule now allows it. A reader who has just received "tell no one" lands here. **Do:** move `## Get help` before `## Your guess`, unchanged. Its first paragraph is already four sentences. Then change line 78 to "If the danger is now, do not look for words. "Get help" at the top of this page says what to do."
- The guess stays as it is. It asks the moment's real question ("Promise that you tell no one"), and a reader in the middle of it has already met the help block above.

Minor:
- (line 59) "I hear that you are angry." This sounds like a counsellor, not a 16-year-old writing to her friend. **Do:** "I know you are angry. I am still telling my aunt Ines today. You can come with me, or choose another adult."
- (line 113) "leave the watching to adults" and "it weighs on you" are idioms. **Do:** "Tell your adult that it is hard for you, and let the adults do the watching."
- Reading: 1,199 words, 6.0 minutes, at the limit. Add nothing here.

## y3-m3-l3

Minor:
- (lines 28-32, 78) The exercise gives four words for the third box ("not given, slipped out, offered, asked for"). Leo's card uses others ("Offered. Not wanted", "He asked for it", "Offered. Wanted"). **Do:** use the exercise's words on the card, rows one, four and five: "Offered", "Asked for", "Offered", and keep wanted or not in the text below.
- (line 69) "Leo adjusts. He drops the card" puts "drops" inside an "adjust". **Do:** "Leo adjusts. He stops using the card and keeps one question".
- (lines 26-32) Five columns are too many for a phone. **Do:** merge "Asked first" and "Said it back" into one column "Asked, said back" with "Yes, yes", "Yes, no" and so on.
- (line 97) "Stop here. Two noes show that listening is not for you." This is a strawman. **Do:** "Leave out day three, and count four days."

## y3-m4-l1

Minor:
- (line 66) "Sam writes three lines on a paper" sits over a table of four lines. The exercise then asks for "four short lines, like Sam's". **Do:** "Sam writes four lines on a piece of paper".
- (lines 54-56) "### What a strict break left behind" is a second idea and a second evidence passage in a verdict about the three-week claim (rule 3, one passage). It does not feed the four lines. **Do:** cut the section to one sentence after the Singh passage: "The one trial of a three-week break in teenagers that we found saw small gains that were gone two months later.[^sullivan-2026]" The lesson stays above 350 words.
- (line 120) "A new habit takes most people longer than three weeks" leaves out who was studied. Wording belongs to the sources check. **Do:** "In studies of adults, a new habit took most people longer than three weeks, so plan for a slip now: …"

## y3-m4-l2

Minor:
- (line 52) "I was. Sorry, that was a lecture." This is the third time the same repair appears in the course (`y3-m3-l1` line 63 and plan line, `y3-m3-l3` line 40), and now Omar sounds like Leo. **Do:** "I was. Me too. So: one week, then we decide. Who is in?"
- (line 86) "Ask the adult in charge. Their no is final." A group of "a few friends" (line 85) has no adult in charge. **Do:** "Ask the adult in charge, if there is one. Their no is final."
- (line 68) "The proposal. Two laugh." The dialogue shows one. **Do:** "The proposal. Leo jokes. Seven phones in the box."
- Add one sentence and link to `y2-m4-l1` (a request with a trial and a date) where the two sentences are introduced. A reader who did y2 meets the same frame.

## y3-m4-l3

- (length) 1,294 words, 6.5 minutes. That is over the 6-minute limit, and it does not sit at it. **Do:** these cuts bring it to about 1,170 words (5.9 minutes): (a) cut `## Your guess` (lines 12-20, 85 words). It is optional in a review. The same move, "read that lesson again and write the first step under the line", is then still taught in line 58, `## Try it` step 3 and the plan line; (b) cut "If your group trial from the last lesson is still running, count all the same." (line 24); (c) cut "This is the last course for teenagers, so no next course follows." (line 82); (d) rewrite line 38 as below, about the same length.
- (lines 60-72) The `scale` figure puts two numbers on a line that the paragraph above already states ("two yes", "four yes"). It teaches nothing the text cannot (the writer calls it the weakest point). **Do:** remove the figure.
- (line 38) "You also practised three sentences: […]. At home you ran four tasks: five privacy checks, seven messages, five days of asking first, and a trial in a group." This summarises the course; it does not ask the reader to recall it. Module 3's main skill (ask first) and module 4's group trial appear nowhere else in the review. **Do:** "Now say aloud, without looking, the three sentences you practised: your no, your first question to a friend, and your proposal to a group. Then check them: [a no with no reason](…y3-m1-l2), [a question before advice](…y3-m3-l1), [a proposal with an end date](…y3-m4-l2)."

The rest is sound. Both counts at lines 44-52 repeat `y3-m1-l1` lines 78-84 word for word. The table at lines 30-36 is real recall, covering all four modules. The five check questions apply earlier lessons to new cases.

Minor:
- (line 82) "A new routine needs longer than a few weeks, as the lesson on habits said." The 30 and 60 days then read as if a study set them. **Do:** "The two dates are our choice. A new routine often needs longer than a few weeks, as [the lesson on habits](/courses/hard-moments-other-people-long-run/lessons/y3-m4-l1) said."
- (line 105) "Let us go to an adult now." Said by a teenager, this sounds stiff. **Do:** "Do not pay, and delete nothing. I will come with you to an adult now."
- (line 130) "you stopped your one message a day three weeks ago". The task was a seven-day experiment, so stopping after it is not a slip. **Do:** "you kept one message a day after the week, and stopped three weeks ago."

## The course as a whole

- **First lesson pays off alone:** yes. The steps, two adults and the first measure are all there.
- **The review repeats the first measure in lesson 1's words:** yes, exactly. It recalls all four modules through the table and the five check questions. The one gap is module 3's ask-first and module 4's group trial, fixed by the line 38 rewrite.
- **Youth register:** right throughout. It is direct, it leaves decisions to the reader ("You may also leave without sending any no at all", "Nobody has to give a reason"), and it has no slang, no "your generation" and no shock stories. Adults show the allowed move (Omar's father, Ines, Sara's repair, the coach). An adult is named in every lesson that touches risk. The few lapses are listed above: "with us", "An adult can often see ways in that you cannot", and one counsellor-like line.
- **The seam (end of module 2 to start of module 3):** the story joins well. `y3-m2-l3` ends "a friend comes to you with a problem". `y3-m3-l1` opens its guess with "In the last module you wrote to one person a day" and recalls Nour's scene from `y3-m1-l2`. `y3-m3-l2` turns Nour from helper into the friend who needs help. What does not join is `## Get help`. Modules 1 and 2 use their own sentence. Modules 3 and 4 use both fixed teen sentences, in two different orders: friend first in module 3, self first in module 4. Their blocks also run 130 to 170 words against 100 to 136. **Do:** one order in all twelve lessons (self, then friend), and the module 3 and 4 blocks trimmed to the lesson's own risk.
- **Tics across the course:** "### The three moves" is a heading in four lessons (`y3-m1-l2` 50, `y3-m2-l1` 70, `y3-m3-l1` 75, `y3-m3-l2` 66). `y3-m4-l1` and `y3-m4-l2` also build on threes. **Do:** name two of them by their moves, for example "### Write, wait, send" (`y3-m2-l1`) and "### Promise nothing, say it, tell" (`y3-m3-l2`). "We found no study that tested…" appears in eight lessons. It is honest, but a reader who meets it eight times stops hearing it. Vary it, and cut it from the guess explanations (see `y3-m2-l1`).
- **Dialogues** mostly sound like people who exist: "You sound like my mother", "Omar wants to take our phones", "Together. But I do not want to say it in front of the class", "Do what you want". The weak lines are listed above (`y3-m3-l2` 59, `y3-m3-l1` 63, `y3-m4-l2` 52).
- **Names across the pathway (minor):** Sara is a 14-year-old protagonist in `y1-m4-l1` and Lina's mother here. Nour is 17 in `y1-m2-l1` and 16 here. A reader of all three courses will notice. **Do:** rename Lina's mother (for example Rana), and make Nour 17 or rename her.
