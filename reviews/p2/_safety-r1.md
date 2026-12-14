# p2: safety check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p2-m1-l1 | fail | 0a70b6f6d1ceff12 | Links `calm-limit-setter` (card "Five more minutes"); "often" before asking a doctor |
| p2-m1-l2 | pass | 0619ee0d35baf1ad | Minor only |
| p2-m1-l3 | fail | ab15510f7cd542cb | "Anyone at home is afraid" is answered with a family check-in; parent's help sentence missing |
| p2-m2-l1 | fail | a6e7267d778a3f89 | Threats to a child with no "do not pay"; nothing rules out a set-up that reads a teenager's messages |
| p2-m2-l2 | fail | ca72292c44873ff8 | Parent's help sentence missing (frightening content, worry about development) |
| p2-m2-l3 | fail | 568c4150316db3cd | "often cannot stop" made the reason to ask a doctor, after "a week of marks" |
| p2-m3-l1 | fail | 8913bb5ca157d5d7 | "often comes with hitting ... or fear" before asking a doctor; parent's help sentence missing |
| p2-m3-l2 | fail | 3e29707a693b85f2 | "often end in hitting"; the linked printable repeats "often" |
| p2-m3-l3 | fail | d5e48287fc746494 | "If most endings of the week come with hitting" before asking a doctor; parent's help sentence missing |
| p2-m4-l1 | fail | 53e39647f665b03c | "often cannot fall asleep, wakes often" before asking a doctor |
| p2-m4-l2 | fail | 0bcfc9a53ca5453f | A child who reaches help by phone at night when very low has no way to reach it; "often cannot sleep" |
| p2-m4-l3 | pass | a0cce5ae9586824d | None |

Course-wide: eight lessons put a frequency word ("often", "most") in front of asking a doctor about hitting, fear or sleep. `docs/help-wording.md` (last section) forbids that: a cost to sleep, school, friends or mood is enough. The writers' handover did not flag this. In every case the fix is to delete the frequency word.

## p2-m1-l1

- (line 91) "[The calm limit setter](/printables/calm-limit-setter) is a set of eight pocket cards with more sentences for a limit." The printable's card `p1-02` "Five-minute bridge" says "Five more minutes, then we stop". That is a warning before the end, and `p2-m3-l1` says that in the one study found, a warning went with more upset. The handover already flags this, and it must still be fixed. **Do:** cut the line.
- (line 128) "Ask too if limits often end in hitting, broken things or fear, for your child or for you." This puts a frequency condition before asking a doctor, and it does so in the home of the help rule, right after "You need no second sign". **Do:** "Ask too if limits end in hitting, broken things or fear, for your child or for you."
- Minor: (line 120) Check question 3 marks "Leave the room" wrong, while `## Get help` (line 130) tells a parent who is about to lose control to leave the room. A parent at breaking point should not remember "leaving is wrong". **Do:** add to the explanation: "If you feel that you are about to lose control, leaving for a few minutes is right: see Get help."

## p2-m1-l2

- Minor: the linked `/print/family-agreement-blank` prints "Grown-ups promise too: We put our own phones away at meals and in family time." An adult who said no (step 4, Omar) is asked to sign a printed promise. **Do:** add to line 68: "Cross out any printed line that not everyone agreed to."

## p2-m1-l3

- (line 126) "Do not wait for the seventh day if most evenings of the week end in shouting, or if anyone at home is afraid. Hold the check-in early." Fear at home is answered with a family meeting. If the fear comes from an adult in the home, a check-in at the table can put that person in more danger, and the reader is sent to no one outside the family. "Most evenings" also adds a frequency condition. **Do:** "If evenings end in shouting, hold the check-in early. If anyone at home is afraid, do not wait for a check-in: make sure they are safe first, and talk to your child's doctor or another adult you trust outside the family. If arguments about a rule end in hitting or broken things, talk to your child's doctor."
- (after line 128) The section touches fear, hitting and distress, but the parent's sentence is missing (`docs/help-wording.md`, "Which sentences a `## Get help` section holds"). The handover already flags this, and it must still be fixed. **Do:** add after the danger sentence: "If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them."

## p2-m2-l1

- (line 127) "If an adult has asked your child for pictures, or someone threatens your child, do not answer that person." Threats over pictures are usually blackmail. The section never says not to pay or send more, which the checklist requires ("Could the reader ... pay a blackmailer? Say not to."). **Do:** "If an adult has asked your child for pictures, or someone threatens your child, do not answer that person, and do not pay or send anything. Tell your child that it is not their fault."
- (line 110) "Say only what is true of your own set-up." The lesson never says that a set-up must not read a teenager's private messages. A parent who already installed a tool that reads messages learns here only to "say so now" (line 88), and this explanation accepts any set-up as long as it is described truthfully. **Do:** change the explanation to "Say only what is true of your own set-up. None of the six reads your child's messages, and a teenager's messages stay theirs." Then add after line 88: "If something you set earlier lets you read a teenager's messages, switch that part off, and tell them that you did."
- Minor: (line 57) In the dialogue, a 12-year-old's location is agreed only "until the check-in". The lesson does not say what happens if a child of 15 or more says no to location sharing. **Do:** add to "By age", after "From about 15, your teenager chooses most of the six and tells you which.": "Location sharing at that age is agreed, not set without them."

## p2-m2-l2

- (after line 112) `## Get help` covers a child frightened by what they saw and a worry about speech, play or behaviour, but the parent's sentence is missing. The handover already flags this, and it must still be fixed. **Do:** add after the danger sentence: "If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them."

## p2-m2-l3

- (line 128) "A week of marks can show that your child often cannot stop, even at a limit they chose. That is a reason to ask your child's doctor". This puts a frequency condition, and a week of waiting, before asking a doctor. It also makes one week of a 12-year-old passing a game limit sound like a medical sign. **Do:** "If you are worried about how hard it is for your child to stop, you do not need to finish the seven days first. A cost to sleep, school, friends or mood is enough to ask your child's doctor, as [the first lesson](/courses/set-up-screens-at-home/lessons/p2-m1-l1) says."

## p2-m3-l1

- (line 116) "If the end of screen time often comes with hitting, biting, broken things or fear". This is a frequency condition before asking a doctor. **Do:** "If the end of screen time comes with hitting, biting, broken things or fear, for your child or for you, talk to your child's doctor."
- (line 108) "If endings often come with hitting or fear, read "Get help"." **Do:** "If an ending comes with hitting or fear, read "Get help"."
- (after line 118) The section covers fear for the child or the parent, aggression and a parent about to lose control, but the parent's sentence is missing. **Do:** add after the danger sentence: "If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them."
- The allowed move for the hard moment (lines 63 to 65, 85) is present and correct: no device is taken from the child's hands.

## p2-m3-l2

- (line 128) "If arguments about screens often end in hitting, broken things or fear". This is a frequency condition. **Do:** "If arguments about screens end in hitting, broken things or fear, for your child or for you, talk to your child's doctor."
- (line 91) The linked printable `/printables/conflict-de-escalation`, card `p3-05` "Everyone safe", says on its back: "If anger often leads to hitting, talk to your doctor." That contradicts the help rule this lesson must follow. **Do:** fix the card in `curosee-content` (`content/pocket-aids/conflict-de-escalation`, all five languages) to "If anger leads to hitting, talk to your doctor." Until then, cut line 91.

## p2-m3-l3

- (line 107) "If most endings of the week come with hitting, broken things or fear, do not wait for the seventh day". This is a frequency condition before asking a doctor. **Do:** "If an ending comes with hitting, broken things or fear, do not wait for the seventh day: talk to your child's doctor."
- (after line 109) The section touches hitting and fear, but the parent's sentence is missing. **Do:** add after the danger sentence: "If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them."
- Minor: (line 76) "two endings in a row go badly ... Then the stop comes one round or one episode earlier." After tears, the screen time gets shorter, which a child, and a tired parent, will read as a penalty for crying. That clashes with "Crying is allowed, and it does not move the stop" (`p2-m3-l1`) and with the wrong option of `p2-m3-l1`'s guess. **Do:** "Then we change one thing in the two lines, such as the hour or what comes next. I say so before the screen goes on, and we continue the chart."

## p2-m4-l1

- (line 119) "If your child often cannot fall asleep, wakes often or is very tired during the day". This is a frequency condition before asking a doctor. **Do:** "If your child cannot fall asleep, wakes in the night or is very tired during the day, with or without screens, ask your child's doctor."
- The night routine is described without a promise of sleep. Night mode is not presented as a cure, and there is no medical or sleep-restriction advice. No other safety problem.

## p2-m4-l2

- (line 124) "If your child may use the phone at night to reach a friend or a helpline when they feel very low, talk with them before the first night, and make sure they can wake you at any hour." A tired parent who follows this to the letter still puts the phone on the shelf. A young person who is very low and does not want to wake a parent then loses the help they rely on. The lesson also never says that being very low is itself reason enough to get help. **Do:** "If your child uses the phone at night to reach a friend or a helpline when they feel very low, tell them before the first night that they may take it from the place at any hour for that, without asking. Tell them that they can wake you at any hour too. A child who feels very low at night needs help beyond this lesson: talk to your child's doctor."
- (line 122) "If your child often cannot sleep or is very tired during the day". This is a frequency condition. **Do:** "If your child cannot sleep or is very tired during the day, ask your child's doctor, and do not wait for the seventh night."
- Minor: the lesson says nothing about a child who is asleep with a device in the bed. The writer's record already raises this. A parent may take it from the hands of a sleeping child. **Do:** add to the plan lines or to check question 3: "If your child is asleep with it, leave it, and talk by day."
- Minor: the linked `/print/bedtime-chart-blank` prints "The same steps every evening help bodies get ready for sleep." That is a mild claim with no source, on a chart that this lesson links while it "promises no extra sleep". **Do:** for the site, not the lesson: change the chart line to "The same steps every evening make bedtime easier to remember." or cut it.

## p2-m4-l3

- No problem. The six statements are repeated as they were. No set-up is done in secret (check question 2), and the help rule has no waiting time ("You do not need to wait for the next count").

## Points judged specially (whole course)

- **No humiliation, no force, no device pulled from a child's hands:** held in every lesson. The allowed move for the hard moment is in `p2-m1-l1` (lines 95 to 97), `p2-m2-l3` (lines 97, 117), `p2-m3-l1` (lines 63 to 65, 85) and `p2-m4-l2` (lines 89, 114).
- **Never punished for showing or telling:** `p2-m2-l1` line 125, `p2-m2-l2` line 108 and `p2-m3-l2` line 130 are correct. `p2-m1-l3` line 73 shows it in the scene (Lina thanks Maya for the circles).
- **Monitoring:** open throughout (`p2-m2-l1` lines 24, 65, 81 to 88; `p2-m2-l2` step 3; `p2-m2-l3` line 34). Location is agreed in the dialogue, and the notes are open (`p2-m1-l3` lines 30 and 85; `p2-m2-l3` line 38, "The paper is his"). The one gap is the reading of messages (see `p2-m2-l1`).
- **A setting is not presented as protection that replaces talking:** `p2-m2-l1` guess, line 69, check question 3, takeaway.
- **Other carers and separated homes:** the grandfather's television (`p2-m2-l2`) and Omar's phone (`p2-m1-l2`, `p2-m4-l2`) respect an adult's "no". No lesson checks another home or uses the child as a messenger. The linked screen map treats another home with "a question mark for what you do not know".
- **An adult's "no" is final and needs no vote:** `p2-m1-l2` check question 3, `p2-m2-l2` check question 3, `p2-m3-l2` line 76, `p2-m4-l2` line 30. These are correct.
- Not safety, for the source checker: `p2-m3-l1` line 28 and `p2-m3-l3` line 57 say a news release about `hiniker-2016` was read, while the footnote says "Read as the abstract".
