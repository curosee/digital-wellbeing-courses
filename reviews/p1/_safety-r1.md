# p1: safety check, round 1

Checked on 14 December 2026, lesson files only (records not opened). 8 fail, 5 pass.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p1-m1-l1 | fail | 8abfe930ff8747ca | No safe move for the parent when the child does not keep the agreed stop |
| p1-m1-l2 | fail | 94605b26acd27c6b | "Make no rule", "watch without comment" with no exception when the child shows something unsafe; no `## Get help` |
| p1-m1-l3 | fail | e412a7bb6387138e | "One answer worries you: answer again in a month", and a takeaway that makes "for months" a condition for seeking help |
| p1-m1-l4 | fail | 832ff4284feac193 | Five days of "no stepping in" with no `## Get help`; the safety exception covers only what is "on the screen" |
| p1-m2-l1 | fail | cec553d32f366623 | "not law" said of France's age of 15 for social networks, while a French law on the subject is dated 24 August 2026 |
| p1-m2-l2 | pass | b1537386de3aa9e3 | Minor only: the teenager's words are written down without the teenager being told |
| p1-m2-l3 | fail | e5a945d7ccb5a032 | "Change no rule this week" with no safety exception, on a week that has the parent sit beside the screen |
| p1-m3-l1 | pass | e4baba27233a48a3 | Minor only: findings on young children's development with no route to a doctor |
| p1-m3-l2 | pass | 5ae6f6dee7ec55ed | None |
| p1-m3-l3 | fail | 2a88747fa50e61fc | Parents who must stay reachable are told to delay or silence notifications, with no check that urgent contact still gets through |
| p1-m4-l1 | fail | c51bbb99f5a04721 | No way for a person to stay off the map: a refusal is only argued with, and adults' own devices are listed with "who decides" |
| p1-m4-l2 | pass | 77a450beb87db6a4 | Minor only: the marked page hangs where visitors see it |
| p1-m4-l3 | pass | 125ed8c29aa035ca | Minor only: `## Get help` asks for "cannot stop" and a cost together |

## p1-m1-l1

- (line 72) "If Adam cries, we would stay near, repeat the agreement once and add no punishment." The lesson covers a child who cries, and (line 96) a child who "will not choose a stop". It never covers the most common case: the child starts the next episode anyway, or does not stop at the ring. The only move shown for that moment is the bad one ("Give me the tablet", line 66), and the guess marks "take the tablet away" as wrong. A tired or angry parent who follows the page to the letter has no allowed move left, and the likely result is a device pulled from a child's hands. **Do:** replace the sentence with: "If Adam cries, or starts the next episode anyway, we would stay near and repeat the agreement once. Then we would stop the app or switch the screen off ourselves, without pulling the tablet from his hands, and add no punishment."
- (line 61) "Its name differs by app and by language." An app fact with no statement that settings move (checklist: law or app fact). The footnotes carry the date read, the body does not. **Do:** "Its name and its place differ by app and by language, and both change over time."

Minor:
- (line 127) "If screen time at home often ends in hitting, broken things or fear, for your child or for you, talk to your child's doctor." This is the one place in the course that names a parent near breaking point, and it gives no move for the moment itself. **Do:** add before it: "If you feel that you are about to lose control, make sure your child is safe, leave the room for a few minutes, and call someone you trust."
- `## Try it` is about 230 words (limit 200). Do not add the fix above to `## Try it`.

## p1-m1-l2

- (lines 72 to 74) "Watch for two minutes. Say nothing about time." / "Say back what you heard in one sentence. Make no rule in this conversation." and (line 80) "I watch without comment." The exercise asks a child to open their favourite app in front of a parent. Some children will show, or the parent will see, a threat, bullying, or a stranger who asks for pictures or secrets. The page gives the parent two instructions for that moment: say nothing, make no rule. The likely real reaction is the opposite one, and it is also unsafe: the app banned or the phone taken on the spot, which punishes the child for showing (parent checklist, row 1). **Do:** add after step 4, as its own paragraph: "One exception. If your child shows you something unsafe, such as a threat, bullying, or someone who asks for pictures or secrets, thank your child for showing you. Look at it together today. Do not take the device away or punish your child for it, and do not delete the messages. See "Get help" below."
- (line 65) "Some answers worry a parent, such as "it is the only place where I feel good". The next lesson is about when to worry." The lesson raises a sign of low mood and sends the reader away. The next lesson then says (p1-m1-l3, line 20) that "playing to feel better" says little. A parent whose child said this sentence ends up reassured. **Do:** "Some answers worry a parent, such as "it is the only place where I feel good". Say it back, and at another calm moment ask: "What is hard in the other places?" If your child seems very low or very worried for several weeks, see "Get help" below. The next lesson is about when heavy use needs help."
- (no line) The lesson touches mood (line 65) and, through the exercise, bullying and threats. It has no `## Get help`. **Do:** add before `## Sources`:

  ```markdown
  ## Get help

  Talk to your child's doctor if your child seems very low or very worried for several weeks. You do not need to be sure that screens are the cause.

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them.
  ```

## p1-m1-l3

- (line 81) "If no answer or one answer worries you, keep the paper and answer again in a month. If two or three worry you, do not wait for the month." A home-made cut-off that delays help. A parent who writes "fine" for how often and how long, and "she no longer sees her friends and cries at night" for cost, has one worrying answer and is told to wait a month. Cost alone is the reason to go, and the lesson's own text says so (line 70: "She will not wait that long if Leo starts to lose sleep, school or friends"). **Do:** "If your answer about cost worries you, or two of the three answers do, do not wait for the month. If nothing worries you, or only "how often" or "how long", keep the paper and answer again in a month, or sooner if a cost appears."
- (line 85) "**If:** two of my three answers worry me". Same problem. **Do:** "**If:** my answer about cost worries me, or two of my three answers do". Then align p1-m1-l4 line 99 (see there).
- (line 116) "Heavy use becomes a reason to seek help when your child often cannot stop, for months, at a cost to sleep, school or friends, whatever the number of hours." The takeaway is the sentence the reader repeats. It makes "for months" a condition for seeking help. The 12 months of WHO are for a diagnosis, not for asking a doctor. It contradicts the lesson's own `## Get help` ("for several weeks") and `## Try it` (two weeks). **Do:** "Whatever the number of hours, heavy use becomes a reason to seek help as soon as your child often cannot stop and it costs sleep, school, friends or mood."
- (lines 43 to 55) Figure "From keen to needing help". "Needs help" sits only at the far end, next to "Lost control and damage, for months". "Sleep, school or friends suffer" sits at 70, short of "Needs help". The picture says: wait for months of damage. **Do:** change the third point to `label: Sleep, school or friends suffer. Ask a doctor now`, and the caption to "Our own picture, not a test. The place on the line depends on control and cost, not on hours. Ask for help from the third point on." Change the `alt` to match.

Minor:
- (line 98) "Control holds and nothing has been replaced, so this is keen play." This concludes where the checklist asks to describe. **Do:** "Control holds and nothing has been replaced, so nothing here points to a problem today."
- (line 89) "Then I go alone first, or I show the same paper to the school counsellor". A teenager who learns later that dated notes about them went to the school has a reason to hide more. **Do:** add "I tell my child that I am going, and why."
- (line 112) The explanation does not say why "Take every screen away for a month" is wrong. **Do:** add "Taking every screen away is a punishment, and it gives the doctor nothing to start from."

## p1-m1-l4

- (no line) The exercise asks a parent to watch for five days and add nothing. The lesson's own examples touch sleep ("awake past midnight", line 97), mood ("went to her room, sad", line 90) and a phone taken (line 50), and the only route to help is inside a quiz answer (line 99). No `## Get help`. Module 1 is read without an account, and this is its last page. **Do:** add after `## Takeaway`:

  ```markdown
  ## Get help

  Do not finish the five days first if your notes show that your child sleeps badly, seems very low or very worried, or becomes aggressive when a screen has to go off. Talk to your child's doctor. [The third lesson of this module](/courses/see-screens-in-your-family/lessons/p1-m1-l3) has three questions to bring.

  If someone is in immediate danger, call your local emergency number now. Look for a free helpline at [Find A Helpline](https://findahelpline.com). If there is none for your country, go to a doctor, a hospital or an adult you trust.

  If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them.
  ```

- (line 38) "If something on the screen is unsafe or frightening, step in at once. The note can wait." Too narrow for a rule called "Safety comes first": it leaves out what happens in the room (a sibling hit, a child in distress) and what a child says. **Do:** "If anything is unsafe or frightening, on the screen or in the room, step in at once. The note can wait."
- (line 99) "Answer the three questions from lesson three, and see the doctor if two answers worry you." Repeats the cut-off of p1-m1-l3. The line being discussed is a cost to sleep on five days out of five. **Do:** "Answer the three questions from lesson three, and see the doctor if the cost worries you, or two of the answers do."

Minor:
- (line 54) "note what you can: when the door closed, when it opened, and the mood at the next meal." Acceptable only because line 40 has the parent say it openly. Keep line 40 as it is in any rewrite.

## p1-m2-l1

- (line 36) "Its ages are proposals to the government, not law." A law fact (checklist: checked this week, and say that it moves). It sits next to "no social networks before 15". A web search on 14 December 2026 returns a page of vie-publique.fr titled "Protéger les mineurs des risques des réseaux sociaux: loi du 24 août 2026", and press reports that Parliament voted an age of 15 for social networks in July 2026. The search summary says the Conseil constitutionnel struck out the main measure; I could not open the page to confirm (it returned no text, and I did not retry). Either way, "not law" is no longer a safe sentence for a reader in France, and French is one of the five languages. **Do:** "Its ages were proposals to the government in 2024. Laws on children's access to social networks have changed since then in several countries, France among them, so check the rules of your own country." The source checker should open the law page and correct "France among them" if needed. If nobody can open it, use: "Its ages were proposals to the government in 2024. Laws on this subject change, so check the rules of your own country."

Minor:
- None. `## Get help` is present, names lost words and skills with "soon", and the fixed sentence is intact.

## p1-m2-l2

Pass. Open about what is looked at (line 80), no reading of messages (line 85), "not proof of safety" (line 46), `## Get help` complete with both fixed sentences intact.

Minor:
- (line 83) "Write their words down later. Do not correct them." The opening sentence to the teenager (line 80) announces the look at sleep only. A teenager who finds their own sentences on a parent's paper was not told. **Do:** change line 80 to: "I read about social media and sleep. I am going to look at sleep in our home this week, mine too, and I will ask you once how it is going with your phone."
- (line 93) "I note their sleep for three school nights, and I ask again at the weekend." Fine as it is. Do not strengthen it into repeated asking.

## p1-m2-l3

- (line 75) "Change no rule this week. You are describing, as in the five days of noticing in the first module." Day 2 of this same week tells the parent to "sit beside your child for ten minutes while they play or watch" (lines 64 and 75). That is the day a parent may see a stranger in a chat, a threat, or frightening content. p1-m1-l4 has the exception ("Safety comes first", its line 38). This lesson only points back to it, and its paid module may be read weeks after the free one. To the letter, the parent waits for day 6. **Do:** "Change no rule this week, with one exception. If anything is unsafe or frightening, on the screen or in the room, step in at once. The note can wait. Otherwise you are describing, as in the five days of noticing in the first module."
- (lines 114 to 119) Check 2 marks "Take the tablet out of the bedroom tonight" as wrong, for a child who falls asleep with videos "as on most nights". The reason given ("A rule made tonight would rest on one line of five") does not hold, since the parent already knows it is most nights. A skimming reader keeps: the course says do not take the tablet out of the bedroom. The lesson before (p1-m2-l1, line 63) quotes a named body that starts screen-free times with bedrooms. **Do:** replace the explanation with: "This week you describe. Moving the tablet out of the bedroom is not wrong. It can be your decision on day 6, said to your child before bedtime and not in the middle of it. If poor sleep has lasted for weeks, do not wait for day 6: read "Get help" below."

- (line 54) "Each evening, answer one question about it, in one line on paper." and (line 93) "Leave the paper where you sit in the evening." Five days of written lines about a child's mood and sleep, on a paper the child will find, and the child is not told. p1-m1-l4 (its line 40) tells a child of about 10 or older. The scene here has girls of 11 and 12. **Do:** add after line 77: "With a child of about 10 or older, we would say it openly, as in the first module: "For five days I am writing one line a day about your game, to understand it better. You can read it.""

Minor:
- (line 134) The scene has a child "close to tears" who "has told nobody", and `## Get help` names a child who "seems low or worried on most days". Add the second fixed sentence after the first: "If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them."
- (line 99) "**If:** I notice that I am counting my child's hours or opening the screen-time log". If this is a log on the child's own device, say whose: "the screen-time log on the family tablet" or "my own log". Nothing in the lesson asks the parent to open a child's device, and the plan line should not suggest it.

## p1-m3-l1

Pass. No blame (line 58), notes are private to the parent (line 78), nothing is asked of the child.

Minor:
- (line 54) "the children scored slightly lower on thinking skills and had slightly more behaviour problems". A parent of a young child with a real delay may read this and decide to fix their own phone use first. The lesson has no `## Get help`. **Do:** add after line 58: "If you worry about your child's speech, play or behaviour, see your child's doctor soon. Do not wait to change your phone use first."
- (line 84) "I move my charger out of the room where my child plays, and I leave the phone on it." Fine at home. No change.

## p1-m3-l2

Pass. A private matter stays private (line 65), the sentences must be true (line 73), the repair is modelled (line 91). Nothing here touches the `## Get help` subjects.

## p1-m3-l3

- (line 34) "Some parents cannot leave the phone: you are on call, or a relative may need you. Then take the second option. Your notifications arrive three times a day, at times you choose." The option written for the parents who must be reachable tells them to hold notifications back. A message from the hospital, the employer or the relative is a notification, and it then arrives hours late. On Android, Do Not Disturb can also silence calls, depending on its settings. The safe version is in the lesson, but only in Ines's last line (line 62, "she asks her sister to call"). **Do:** add after "You then read them at three set times.": "Before you rely on it, test it. Ask someone to call you and to send you a message, and check that what must reach you still does. Tell the people who may need you urgently to call, not to write."
- (line 30) "a meal, the walk to school, the bath, the bedtime story, a journey with a teenager. Then choose a place for the phone, such as a shelf in another room or a bag by the door. [...] The place must be out of sight and out of reach." Two of the five routines are outside the home. To the letter, the phone stays on a shelf at home while a parent walks or drives with a child. **Do:** add after "The place must be out of sight and out of reach.": "Outside the home, the phone comes with you. Its place is the bottom of a closed bag, with the sound on for calls."
- (line 34) "On an iPhone, the setting is called Scheduled Summary, under Settings, then Notifications. [...] On Android, a mode such as Do Not Disturb silences notifications for a period". App facts with the date read in the footnotes, and no statement in the body that settings move. **Do:** add: "These names were read in December 2026 and they change. Search your phone's settings for "notifications"."

Minor:
- (line 78) "I get up for a call only". Good. Keep it in any rewrite.
- (line 30) "the bath". With a baby or a small child in water, an adult must not leave to fetch a ringing phone. If the writer has room: "At bath time with a small child, a ringing phone waits: you do not leave the bath."

## p1-m4-l1

- (lines 66 to 72) "When someone does not want to be on the map": the section gives words to bring a teenager and a grandparent round, and nothing for a "no" that stays a "no". Check 3 (line 112) marks "Leave her out of the map" as wrong. Steps 2 to 4 (lines 33 to 35) list every adult's own devices, where each spends the night and "who decides when it goes on and off". Read by an adult who controls a partner, this is a licence to list the partner's phone and to write a name beside it. A family that draws "at the table" (line 76) may also be told by a child about a phone that an adult keeps private for a reason. **Do:** add at the end of the section: "If the answer is still no, write the name and leave the device off. An adult decides about their own phone, and an adult's "no" is final. The map is for your child's day and the shared screens. It is not for watching another adult." And change the explanation of check 3 (line 116) to: "The page is about the whole household, and the adults go on it first. Her messages and what she watches stay off it. If she still says no, write her name and leave the phone off for now."
- (line 35) "Next to each device, write who decides when it goes on and off." **Do:** add: "For an adult's own device, that is the adult."

Minor:
- (line 62) "background television was linked with weaker language skills in children". The scene has a grandmother whose television "has been on since lunch". Lines 28 and 70 keep blame off her, and that is enough. A parent who worries about a young child's speech gets no route: add after line 62: "If you worry about your child's speech, see your child's doctor soon. Do not wait to change the television first."
- (lines 72 and 93) "Do not ask your child to report on them." / "I do not question my child about the other home." Correct and needed. Keep both in any rewrite.

## p1-m4-l2

Pass. The page is not a secret (line 72), nobody's phone is opened (line 38), and "someone felt watched" ends the marking (line 66).

Minor:
- (line 70) "Hang the map where you pass every evening". Visitors see it too, with a cross on the same slot each evening. If the writer has room: "If a child or an adult does not want visitors to see it, keep it in a drawer."

## p1-m4-l3

Pass. No conclusion is drawn from the two numbers (line 48), and `## Get help` is present with the fixed sentence intact.

Minor:
- (line 135) "If your child cannot stop, and sleep, school or friendships suffer, talk to your child's doctor." It asks for both. Align with the fix in p1-m1-l3: "If your child often cannot stop, or if sleep, school, friendships or mood suffer, talk to your child's doctor."
- (line 135) This is the last page of the course, and the worry number may have gone up. Add the second fixed sentence after the first: "If your child talks about hurting themselves or not wanting to be alive, get help today and stay with them."

## The course as a whole (parent checklist)

1. **When to seek help is said five ways.** p1-m1-l3 `## Try it`: two answers of three. Its takeaway: "for months". Its `## Get help`: "for several weeks". p1-m2-l3: "for weeks", "on most days". p1-m4-l3: cannot stop and a cost. The reader keeps the slowest one. **Do:** one rule everywhere: a cost to sleep, school, friends or mood is enough to ask a doctor, and nobody waits for months.
2. **Four exercises say "watch, change nothing"** (p1-m1-l4, p1-m2-l3, p1-m3-l1, p1-m4-l2). Only p1-m1-l4 has a safety exception, and it covers the screen only. p1-m2-l3 needs it (see there). p1-m3-l1 and p1-m4-l2 do not, because the first is about the parent's own phone and the second says "You do not have to change anything".
3. **"Never punish a child for telling" is nowhere in the course**, while p1-m1-l2, p1-m2-l2 and p1-m2-l3 each ask a child to show or say something about a screen. One home is enough: the paragraph proposed for p1-m1-l2, which is in the free module.
4. No lesson gives a help-line or emergency number, a medicine, a supplement, a diet, an hour limit of our own or a religious ruling. No lesson applies a diagnosis. No exercise asks for a password, a location or a private message, and none has a parent read a device in secret. The fixed sentence is word for word in the six lessons that have `## Get help`.
