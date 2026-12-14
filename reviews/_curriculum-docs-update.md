# Curriculum documents brought in line with the courses

The five pathway documents in `docs/curriculum/` (`parent.md`, `self.md`, `youth.md`, `supporter.md`, `teacher.md`) were planned before the lessons were written. This record lists what changed so that each document describes the thirteen courses as they are now. The lessons, `course.yml` files, cards, translations and reviews are the reference and were not changed. `_evidence-plan.md` and `evidence-answers/` were not changed.

How the documents were updated, the same way in all five:

- Course and module lines (slug, aliases, level, hours, module title, free, summary, badge, challenge) follow each `course.yml`. `course.yml` has no promise field, so the promise lines stay as planned.
- In the lesson tables, Title, Format and Evidence follow the lesson's front matter, Goal follows `goal`, and The one idea follows the takeaway.
- In the lesson blocks, `content`, `try it` and `figure` describe the lesson now: its scene and people, its If, Then and If that fails, and its figure.
- Each `needs sourcing:` line is now a `sources:` line. It lists the card ids that the lesson's footnotes cite today, in order. A planned claim that was cut is named in one sentence, with the reason when a `_revision-r*.md` gives one.
- `safety:` lines say which lessons carry `## Get help`, and "help first" marks the thirteen lessons that open with it.
- `links:` lines keep only the printables a lesson still points to.
- `reuse:` lines are first-edition history and were left as they were.
- "Ideas I claim and ideas I borrow" names the lesson that holds each rule now.
- "Evidence wanted" stays as the record of what was asked. Each one now opens with a sentence that points to the `sources` lines.

Checks: `node scripts/check.mjs` gives 0 errors and 0 warnings. The repository has no link check for documents. A script checked the five files:

- Every backticked card id exists in `evidence/sources/`.
- Every `sources` line equals the footnotes of its lesson.
- The files have no relative Markdown links.
- No dash is used as punctuation, and no "studies show" remains.

The only lesson and module ids that do not resolve are first-edition ids in `reuse:` lines and in the retired-id note of `parent.md` (`p2-m5`, `p3-m5`). They were left on purpose.

## docs/curriculum/parent.md

Statements changed: 118

General
- What changes: "59 lessons become 38" now gives the split (p1 13, p2 12, p3 13). The ID bullet adds that `p1-m2-ch1` now asks the five questions in one sitting.
- Conventions: said "`E1` to `E16`" were the source references and "a safety line always requires `## Get help`"; now "sources" lists the cards cited today, every lesson carries `## Get help`, "help first" marks `p3-m2-l2`, and `p1-m2-l3` is named as the one experiment done in a single sitting.
- Hours: p1 said 3, p2 said 3, p3 said 3.5; now 1 each (course.yml).
- Module lines (all 12 modules): summaries now follow course.yml; badge titles in sentence case ("Careful reader", "Map maker", "Agreement writer", "Settings done", "Steady voice", "Quiet nights", "Someone to tell", "Team builder"); badge and challenge descriptions follow course.yml. `p1-m2-ch1` said "Five questions in five days", now "Five questions in one sitting". `p1-m3-ch1` said "Phone in another room, or notifications three times a day", now "the phone stays in a place out of your reach".
- Every `needs sourcing: E<n>` line (24) replaced by `sources:` with the card ids the lesson cites today; 32 lessons now have a sources line (8 new ones where the plan had none).
- Links lines: removed `/printables/conversation-starters` (p1-m1-l2, p3-m1-l1), `/printables/calm-limit-setter` (p2-m1-l1), `/printables/conflict-de-escalation` (p2-m3-l2, p3-m1-l2), `/print/sticker-chart-7` (p2-m3-l3), `/tools/sleep-risk-calculator` (p2-m4-l1), `/print/bedtime-chart-blank` (p2-m4-l2), `/printables/screen-free-week`, `/tools/detox-challenge`, `/printables/activities` (p3-m4-l3): no lesson links them. Added the printables the lessons link today: `/printables/notice-sheet`, `/printables/screen-map`, `/printables/connection-first`, `/articles/child-blackmailed-online`.

p1
- `p1-m1-l1`: title "The app has no stopping point" now "When an app has no stopping point, add one"; evidence trial now view; scene now names Sara and Adam, 8 ("two minutes in a feed yourself" and "not lazy" removed, the lesson says he is not difficult); figure compare now timeline; sources `schaffner-2025`, `netflix-2026-autoplay-help`, `youtube-2026-autoplay-help` (Radesky 2022 cut by the design check).
- `p1-m1-l2`: title "Ask what your child gets from it" now "...from the app"; "five needs" now five things a screen can give; Lina's father Dani named; marked as home of "never punish a child for showing or telling"; try it "ask to be shown" now "sit beside them and watch two minutes".
- `p1-m1-l3`: evidence guideline now view; scene Sam, 13, his grandmother and Sara added; marked as home of "one cost is enough to ask the doctor"; try it now "a cost underlined, then the doctor this week; else go alone or the school counsellor" (was "two answers worry you").
- `p1-m1-l4`: content line added (Sara's line a night, step in if unsafe); try it adds "say nothing new".
- `p1-m2-l1`: title "How many hours is too many" now "What official bodies advise on screen hours, age by age"; scene Ines and Leo, 4; seven bodies listed; figure compare removed (the lesson has a table).
- `p1-m2-l2`: title now carries "a small link on average, and no proof of cause"; scene Sara and Sam, 13; figure bars added; try it fallback now "stop for today, keep the sleep notes".
- `p1-m2-l3`: title "Five questions in five days" now "Five questions about one screen moment, answered together"; goal now one sitting with the child; scene Lina, 11, and Maya, 12; try it now about writing the child's answer as said.
- `p1-m3-l1`: mother Nour named; figure bars added; try it fallback "move the charger" now "a high shelf".
- `p1-m3-l2`: father Dani and Lina, 11 named; quoted repair now "One message to my manager, then the phone goes on the shelf"; figure now four things Dani does and what Lina sees.
- `p1-m3-l3`: evidence trial now view; idea "moving the phone beats trying harder" now "a place for the phone, away from one routine"; content added (Ines and Leo, 4; stay reachable); dropped notifications three times a day (safety check: a parent who must stay reachable).
- `p1-m4-l1`: evidence link now view; scene Sara's flat, her mother, Adam, 8, Sam, 13; five steps now six (other homes); figure timeline removed; links add `/printables/screen-map`.
- `p1-m4-l2`: content line added (Sara's finished page first); sources added.
- `p1-m4-l3`: title "What you see now" now "Count your two numbers again, and choose one moment"; figure timeline added; try it fallback "repeat one experiment" now "repeat the five days of noticing"; sources added.

p2
- `p2-m1-l1`: evidence link now view; scene "Maya, 9" now Sofia, 9, and her mother Hana; marked as home of "say the limit and its reason once"; fallback adds "take no device".
- `p2-m1-l2`: people Hana, Karim, Sofia, Elias added; exceptions include Ramadan evenings.
- `p2-m1-l3`: content adds the daily marks and the four parts of the check-in; figure timeline added; try it adds "limit and reason once"; sources added.
- `p2-m2-l1`: title adds ", and say what you set"; evidence link now view; scene "before a first phone" now Elias, 12, with his cousin's phone; "from 15, together" now "from about 15 the teenager chooses most"; try it fallback "a shared room" now the age split.
- `p2-m2-l2`: scene names Rami, 13, Yara, 5, Nadia; five steps; figure timeline added.
- `p2-m2-l3`: content and figure (bars) added; fallback "move the limit" now "once, on day 3".
- `p2-m3-l1`: goal now the four steps as the lesson words them; idea "ending goes better at the app's own stopping point" now "the same four steps every day; we do not build the ending on a warning"; scene now Nadia and Yara, 5; figure steps now timeline; marked as home of the four steps.
- `p2-m3-l2`: "Leo, 12" now Elias, 12; bad turn is Hana deciding before she listens; figure loop added.
- `p2-m3-l3`: idea now "the sticker is for the steps"; content (Hana and Sofia) added; try it now "not calm, no sticker taken".
- `p2-m4-l1`: title now "Screen light and sleep: what is agreed, and what is not"; goal adds "out of reach of every bed"; scene Elias, 12.
- `p2-m4-l2`: idea "a device near the bed is linked with less sleep" now "rehearse by day, test calls and alarms, then count"; content added (rehearsal; the very-low exception); figure scale; safety adds mood; fallback "start an hour later" now "move the hour one hour later".
- `p2-m4-l3`: title now "What is set up now: count the six again"; Hana's count 0 to 4; fallback "keep the sleep rule" now "keep the place for the night and fix one check-in".

p3
- `p3-m1-l1`: title now "Ask an open question, then say back what you heard"; people Rosa and Mila, 14; the doctor visit for lost sleep added; links `/printables/connection-first`.
- `p3-m1-l2`: title adds ", within a day"; scene "the phone taken in anger; wrong and right apology" now Ali and Noah, 15, five steps; figure timeline added; safety line added (hitting, broken things, fear of your child).
- `p3-m1-l3`: title adds "for seven days"; content line added (Rosa's sheet).
- `p3-m2-l1`: title adds "comes"; evidence link now view; Amina, 12, and Ali named; figure bars added.
- `p3-m2-l2`: "sexual image" now "sexual picture" in the title; scene names Ali; "also when a peer shared it" removed (not in the lesson); Take It Down and Report Remove named; safety adds "Help first".
- `p3-m2-l3`: title now "AI chatbots and companions: what is known, and three facts to say"; evidence guideline now view; idea "Bodies advise limits" removed; scene Rosa and Mila; figure compare added.
- `p3-m2-l4`: content (the cup, Amina and Ali) and sources added.
- `p3-m3-l1`: idea "Ours is sleep" now "Ours is nights"; scene "grandmother's television" now David, Luca, 9, and the grandmother.
- `p3-m3-l2`: evidence link now view; changes "visible timer, same order daily, longer notice" now "the order on a card, one instruction at a time, the change told the day before"; figure compare now steps (Luca's card); what the reviews say added.
- `p3-m3-l3`: title adds "for seven days"; content line added.
- `p3-m4-l1`: scene now Laila, 16, and David; "readiness signs; six self-check questions" now three signs that a step up fits.
- `p3-m4-l2`: content line added (Laila's sheet, David's marks).
- `p3-m4-l3`: title "What holds now" now "Count your two numbers again, and choose what you keep"; goal "plan a family reduction" now "choose one thing to keep"; evidence trial now view; figure loop added; dropped the two-week family reduction (reviews/p3/_revision-r3.md: it did not fit the goal of the week handed to the child).

Ideas table
- Added homes that later lessons link to: "never punish a child for showing or telling" (`p1-m1-l2`), "say the limit and its reason once" (`p2-m1-l1`), "the four-step ending" (`p2-m3-l1`), "the promise before trouble" (`p3-m2-l1`). "Device set-up" now `p2-m2-l1`, "Screen light and sleep" now `p2-m4-l1`, "Open question, reflection, repair" now `p3-m1-l1`, `p3-m1-l2`. "Borrowed: batched notifications" removed (dropped from `p1-m3-l3`).

Evidence wanted
- Added the opening sentence. E11 and E14 note that the family reduction and batched notifications were dropped.

Open:
- The "Other pathways likely to need it" column and the "one home to settle" note for screen light and sleep were not checked against the other four pathways; no lesson outside p1 to p3 links a parent lesson except `t1-m4-l4`.
- course.yml has no `promise` field; the promise lines were kept as written.

## docs/curriculum/self.md

Statements changed: 118

Whole file:
- Conventions: added that a "sources" line lists the cards a lesson cites, that every lesson of s1, s2 and s3 carries `## Get help`, and what "help first" means. The document had marked `## Get help` on nine lessons only.
- Every `needs sourcing:` line became `sources:` with the card ids the lesson cites today; lessons with cards and no earlier line got one too (36 lessons, each checked by script against the footnotes).
- `hours`: said 3 for s1, s2 and s3, now 1 (course.yml).
- Evidence wanted: added "This was the list before the lessons were written. The cards each lesson cites now are in its `sources` line."; noted the place-at-night study as none found (s2-m3-l2 says so), the Therabot trial as cut from s3-m2-l2, Lindström 2021 as cut from s1-m3-l1.
- Ideas table: "No stopping point" home said "s1-m2-l1, or borrowed from p1-m1-l1", now s1-m2-l1. New rows: records and keep/adjust/drop (s1-m1-l3), self-set limits trial (s1-m2-l3), the doctor rule (s1-m2-l2; s2-m1-l1 and s3-m1-l1 hold it for their courses). Friction row drops the grey screen (now s2-m2-l3); "Drift back; break against cut" home said s3-m1, now s3-m1-l1 with s3-m1-l2; loop row now names s1-m3-l1 and s1-m3-l2; slip row names s3-m3-l1 and s3-m3-l3.

s1:
- Module s1-m2 summary: said "Find missing stops; name the pull", now adds control and cost and a stop of your own.
- Challenge s1-m3-ch1: said "note the urge and what you did", now "mark what you did after each wait" (urge rating cut).
- `s1-m1-l1`: evidence guideline, now view; one idea "Memory misjudges use, both ways", now "a guess can be wrong in either direction; write it first"; content "Sara guesses two hours, the log says four; one report read aloud", now Sara, 34, after a hospital shift, log 4 h 10, Dani guessed too high, the three lines; figure compare, now bars; link `/tools/screen-time` removed (cut in revision r1).
- `s1-m1-l2`: title "worse", now "worse after"; content now says Maya, 22, shares a flat and the sort is untested; sources was "none in notes", now `parry-2021`, `panova-2018`.
- `s1-m1-l3`: evidence trial, now view; one idea now "what repeats over five evenings"; sources `loid-2020`, `harkin-2016`.
- `s1-m2-l1`: content now Omar, 27, on the bus, plus the stop-reasons study; try it now a two-minute timer and "time one session tomorrow"; figure compare, now timeline; sources was "2024 preprint; no study found", now four cards.
- `s1-m2-l2`: title now "\"Phone addiction\" is not a diagnosis: look at control and cost"; evidence guideline, now view; DSM-5-TR, now DSM-5 (the lesson did not read the 2022 revision); gambling disorder and the one-cost rule added; Allcott 2022 removed from its sources (cited in s1-m2-l3).
- `s1-m2-l3`: one idea now "name your stop before you open the app"; If that fails now "a timer where you must stand up"; sources `allcott-2022`.
- `s1-m3-l1`: evidence link, now view; one idea "Checks return because results are sometimes good", now "A pickup often starts before the phone makes a sound"; content "reward learning, no brain chemistry", now the camera study and the notifications-off week; sources now `heitmayer-2021`, `dekker-2025`; "Dropped: Lindström 2021, because that posting study measured neither checking nor opening an app" (s1 `_revision-r1.md`, `_design-r1.md`).
- `s1-m3-l2`: evidence link, now view; goal adds "at the same cue"; content now names Adam as the speaker of the bad turn; sources `mostyn-sullivan-2023`.
- `s1-m3-l3`: evidence trial, now view; content adds that calls and messages are never part of the test; link `/printables/urge-surfing` removed (cut).
- `s1-m4-l1`: goal now adds the report-back day; content now names Maya and the dinner table; link `/printables/conversation-starters` removed (cut: a supporter aid).
- `s1-m4-l2`: evidence trial, now view; content "nine sample swaps", now five, with the plans review and the trial that found no drop in phone time; try it adds "name who must reach you first"; link `/print/sticker-chart-7` removed (cut).
- `s1-m4-l3`: title "What you now see", now "Guess again, read the log again, and compare the two gaps"; one idea "A smaller gap means you see more", now "take the line that repeats into the next course"; figure scale added.

s2:
- Challenge s2-m2-ch1: said "Choose a grey screen, a limit or a pause", now "Keep one step of friction on one app, or a grey screen" (course.yml). Challenge s2-m4-ch1: "After your set time", now "After the time you agreed".
- `s2-m1-l1`: goal adds the test call; one idea adds "test that a call reaches you"; content adds Lina's age and course, the named-people step and the test call; sources four cards (was "Fitz 2019; menu names").
- `s2-m1-l2`: content adds Omar's job and his mother's name, Nour; new safety line: a partner who demands instant answers or anyone you fear.
- `s2-m1-l3`: evidence trial, now view; link `/printables/notice-sheet` added.
- `s2-m2-l1`: evidence trial, now view; scale now five steps without the grey screen (moved to s2-m2-l3); Zimmermann 2023 moved out of its sources.
- `s2-m2-l2`: outside stops "timer, the limit, a sent link, logging out", now "timer off the phone, logged out, the daily limit", and a sent clip needs no timer; If that fails "use the limit", now "log out after each use".
- `s2-m2-l3`: evidence trial, now view; figure bars added; sources `dekker-2024`, `zimmermann-2023`; link notice-sheet added.
- `s2-m3-l1`: evidence guideline, now link; one idea now "night mode did not help; look at what you do in bed"; content "a phone-free half hour helped poor sleepers" removed (that pilot is in s2-m3-l3); try it now three nights with four items; figure now "one link, two possible stories"; safety "weeks of poor sleep", now "a cost is enough" (frequency conditions cut in r1); link `/tools/sleep-risk-calculator` removed (cut).
- `s2-m3-l2`: evidence link, now view; content adds the night mode, on-call rule and the tests; safety adds a phone kept close for safety; link `/print/bedtime-chart-blank` removed.
- `s2-m3-l3`: evidence trial, now view; content adds the pilot's lock and calls and the null hour; link `/printables/screen-map` added.
- `s2-m4-l1`: content "Maya answers her manager" now names Sam and the clothes shop, the repair "after nine" and a call for shift changes (was "after eight"); If that fails splits study group and job; figure compare, now scale; sources three cards (was "none in notes").
- `s2-m4-l2`: If that fails "move the cut-off", now "ask for a later time"; link notice-sheet added.
- `s2-m4-l3`: one idea "A setting outlasts a daily decision", now "a setting that is off is information"; content adds the tally outside batch times; figure loop added.

s3:
- Challenge s3-m2-ch1 adds "half an hour later"; challenge s3-m3-ch1 "mark each day F, R or S", now "write each day which version you kept" (letters cut in r1).
- `s3-m1-l1`: evidence trial, now view; content adds the limit tool that stayed and the "stands" rule; link `/tools/screen-time` removed (cut).
- `s3-m1-l2`: title "the evidence", now "what trials found"; content adds Nadia, 34, and Leo's and Nadia's choices; link `/printables/screen-free-week` removed (cut: a family chart).
- `s3-m1-l3`: evidence trial, now view; one idea "A record with a way back keeps you going", now "after a missed day, the next tick counts".
- `s3-m2-l1`: person Sara, now Hana, 24 (renamed in r1); evidence link, now view; "lasting low mood" now "low mood, worry or loneliness that costs you something"; link `/printables/connection-first` removed (not in the lesson).
- `s3-m2-l2`: person Omar, now Karim, 38; evidence link, now view; "1,000 adults" now 981, and the short-chat result added; "one supervised therapy-chatbot trial found gains" removed, with "Dropped: ... a second idea that no exercise used, read through a news release" (s3 `_revision-r1.md`, `_design-r1.md`); figure timeline added.
- `s3-m2-l3`: content now Hana's card with Ines.
- `s3-m3-l1`: content "patterns: a hard week, a changed routine; borrowed from addiction treatment", now slip against return and the thought, borrowed from relapse research on binge eating and smoking; sources was "none in notes", now three cards.
- `s3-m3-l2`: content adds ages and "since the exams".
- `s3-m3-l3`: one idea "A reduced day counts", now "A hard day still gets a word" (the rule was cut in r1); try it now the bedtime restart; figure scale removed (cut in r1).
- `s3-m4-l1`: evidence link, now view; content adds the names and Ali's no; figure compare, now steps; safety now "help first"; link `/printables/activity-cards-together` removed.
- `s3-m4-l2`: link `/printables/activities` removed (cut).
- `s3-m4-l3`: recall line now covers all four modules; If that fails returns to s3-m3-l3 with smaller versions.

Open:
- The module summaries and badge lines keep the document's short form; they are true to course.yml but not copied word for word.
- The "Evidence wanted" list still names "DSM-5-TR" as asked at the time; s1-m2-l2 cites DSM-5 through a commentary and says it did not read the 2022 revision.
- "no crisis skills" in s3-m2-l3 is kept; the lesson says the card is no tool for a crisis.

## docs/curriculum/youth.md

Statements changed: 118 (153 lines touched; counted below as one statement per changed fact)

Whole document
- Conventions: said nothing on cards or help; now says the `sources` line names the cards a lesson cites now, every lesson carries `## Get help` except y2-m4-l3, and "help first" marks the lessons where it opens the body.
- What changes: new bullet. Most printable links were cut in revision because the sheets are written for parents (y1, y2, y3 `_revision-r1.md`); only "Instead of scrolling" (y1-m2-l3) and the two activity card sets (y3-m2-l1, y3-m4-l2) stay.
- Every `needs sourcing:` line (33): said E-codes or "our view"; now `sources:` with the card ids the lesson cites, in order of first citation. All ids exist in `evidence/sources/`. y3-m3-l3 cites none: "sources: none (our view)".
- Evidence wanted: added "This was the list before the lessons were written. The cards each lesson cites now are in its `sources` line." E7: added that no study was found and the five checks of y3-m1-l3 are our list.
- Ideas table: new row, help rule, trusted adult, second adult and "I need help, not a punishment", home `y1-m1-l1` (y1-m4-l1 practises them); pause row now also holds keep, adjust or drop (home `y1-m1-l3`, as y2 and y3 link to it); batching, limits, grey screen: said `y2-m1`, now `y2-m1-l1, y2-m1-l3`.

Course headers and modules
- y1, y2, y3 hours: said 2, now 1 (course.yml).
- y1-m1 title: said "Built to keep you", now "What keeps you on an app"; summary now names the log.
- y1-m1 badge: said "You named your apps' features", now "You named the features of your top app".
- y1-m2 badge: now "after scrolling for a week".
- y1-m3 badge: said "You can say what studies show", now "what the studies found, and what they did not find".
- y1-m4 badge title: said "Own chooser", now "Your own choice".
- y2-m1 challenge: "check times" now "delivery times". y2-m2 badge: "five school nights". y2-m3 badge: "You edited your feed for seven days". y3-m1 badge: "your five steps".

Evidence column (front matter `evidence`)
- y1-m1-l2 link to view; y1-m1-l3 trial to view; y1-m2-l1 guideline to view; y1-m3-l1 guideline to link; y1-m4-l1 guideline to view; y1-m4-l2 trial to view; y1-m4-l3 trial to view.
- y2-m1-l1 trial to view; y2-m1-l3 trial to view; y2-m2-l1 guideline to view; y2-m2-l2 link to view; y2-m2-l3 trial to view; y2-m3-l2 guideline to view; y2-m4-l1 link to view; y2-m4-l3 trial to view.
- y3-m2-l1 link to view; y3-m4-l1 guideline to view; y3-m4-l3 trial to view.

Titles
- `y3-m2-l1`: said "Left out of a group chat: what to say", now "Left out of a plan or a chat: write to one person, not to the group".
- `y3-m2-l2`: said "When people turn on you online", now "When people turn against you online: keep proof, report, block, tell".
- `y3-m2-l3`: said "One message to one person", now "One message to one person, for seven days".
- `y3-m3-l2`: said "When a friend's problem is too big for you", now adds ": tell an adult today".
- `y3-m4-l1`: said "Does a habit form in 21 days?", now "Does a new habit form in three weeks?".
- `y3-m4-l2`: said "A group tries one thing", now "A group tries one small rule, with an end date".

Lessons, y1
- `y1-m1-l1`: idea said "People misjudge their use", now "a guess is often wrong in either direction"; content now Lina, 15, log four hours and ten minutes; try it now "guess first, then the log"; new safety line: the free home of the help rule, trusted adult, second adult, "I need help, not a punishment" and the blackmail short form; link `/tools/screen-time` removed (not in the lesson).
- `y1-m1-l2`: goal adds "circle the one that holds you longest"; idea now "two take away a place to stop, four give a reason to come back"; try it adds the countdown; figure wording follows the lesson.
- `y1-m1-l3`: new content line (Lina on the bus, day 0, keep, adjust or drop taught here); try it adds the question; link `/printables/urge-surfing` removed (cut in revision).
- `y1-m2-l1`: idea said "Content and delay cost more sleep than light", now "experts agreed on what you do on a screen before sleep, not on the light"; content now Nour, 17, exam week, sister asleep, 22.10 to 23.50; try it now "the last thing on screen"; link `/tools/sleep-risk-calculator` removed.
- `y1-m2-l2`: idea said "Feeds show edited images and repeat what you stop on", now "Idealized pictures can leave you worse about how you look"; content now Maya, 16, the cousin's wedding, "posed, picked, edited, ranked"; figure said compare (shown, left out), now steps (four selections); try it now two days, and "if heavy, tell an adult".
- `y1-m2-l3`: new content line (Leo, 13, timer; question and 15 minutes are our view); try it Fails now "phone across the room and one thing from the cards"; idea now "which sessions are worth keeping".
- `y1-m3-l1`: goal said "what studies show", now "what studies found and what they did not show"; idea adds "your own sleep and mood tell you more"; content now Dani, 16, at his grandparents', uncle and cousin; try it adds the line about yourself; Fails "researchers disagree about this too".
- `y1-m3-l2`: repair adds "sorry"; Fails now "I would like to talk about this later"; link `/printables/conversation-starters` removed.
- `y1-m3-l3`: new content line (Omar's purpose line at breakfast); "our view" now `brockmeier-2025`.
- `y1-m4-l1`: content adds the unknown account naming her school and that the lesson practises what y1-m1-l1 holds; goal adds a second adult; safety adds "help first".
- `y1-m4-l2`: content now Adam, 14, papers, seven boxes on paper; figure steps removed (cut in revision r1); link `/print/sticker-chart-7` removed; Fails now "mark not done and go on".
- `y1-m4-l3`: content now Lina, five weeks later, recall of four modules, third measure in 30 days; figure timeline added.

Lessons, y2
- `y2-m1-l1`: idea now names adults and the call from home; goal adds the test call; content now Lina, 15, 61 alerts since 16.30, history essay, scheduled mode; try it said "If: why so slow? Then: say your times", now "If: sure you are missing something. Then: say your next delivery time"; Fails keeps the family app on.
- `y2-m1-l2`: content: 214 unread became "more than two hundred"; bad turn now "You are so needy"; repair adds training; new figure scale; goal adds the urgent route.
- `y2-m1-l3`: content now Dani, 16, a 45-minute limit lifted at 21.50; Fails said "the grey screen", now "keep the limit and adjust after day 7"; goal adds one log number before and after.
- `y2-m2-l1`: content now names Nour, 17, her sister, 11, her mother's nights, a test call; try it said "If: you need the alarm. Then: across the room", now "If: your time comes mid-chat. Then: good night, phone to its place"; idea "out of reach of the bed"; links to the bedtime chart and sleep tool removed (cut in revision r1).
- `y2-m2-l2`: idea said "Alerts and switching cost study time", now "phone tasks first, then one block you are sure to finish"; figure said steps, now compare; content now names Nour and the login code.
- `y2-m2-l3`: idea now "your own week shows where the plan breaks".
- `y2-m3-l1`: idea said "A feed learns from what you stop on; controls help partly", now "each kind of post has its own control"; content now Maya, 16, followed and suggested posts; new figure loop; Fails said "use search", now "open the app through search or the accounts you follow".
- `y2-m3-l2`: idea now "in tests it tended to agree"; content now Leo left out of the team by a friend, the never-type list as in the lesson, "homework use" removed; If now "only a chatbot knows what worries you".
- `y2-m3-l3`: goal said "Edit daily", now "two minutes a day; count your first ten before and after"; idea said "A feed changes slowly", now "a count shows how far your feed moves"; new content line; try it now "use its control at once"; "our view" now two cards.
- `y2-m4-l1`: content now the kitchen shelf at 21.00, "everyone in my team", "what would you need to see?"; idea said "A dated trial is easier to accept", now "after a no, ask what your parent would need to see"; Fails now "the rule stands; once more in a week with a new offer"; new figure compare; safety adds "help first"; links to the family agreement and conversation starters removed.
- `y2-m4-l2`: content said "one more episode", now Omar, 15, a match at 20.58, first move, a line on evenings past the end point; figure said steps, now timeline.
- `y2-m4-l3`: content now Lina, four weeks after the essay, the two numbers; figure timeline added. This lesson has no `## Get help` and no sources.

Lessons, y3
- `y3-m1-l1`: content now names Omar, 15; "a crime against you whatever you sent" became "the blame is the blackmailer's"; adds "a faked picture counts the same" and "removal after the five steps"; try it now two adults, Fails "the second adult the same day"; idea "never the victim's fault" became "the blame is theirs"; safety adds "help first".
- `y3-m1-l2`: content now Maya, 16, and Jonas, 17, friend Nour's bad turn and her repair, a no under ten words; "someone else's image: never forward, delete, tell" became "never forward, save or show it, tell an adult in words"; Fails adds "delete nothing"; safety adds "help first".
- `y3-m1-l3`: idea said "Strangers reach a checked account less", now "a setting decides who can reach you without your say; no study tested the checks"; new content line (Omar a week later; the five checks are our list); Fails now "ask a parent or carer to look with you"; safety adds no password on the sheet, help first.
- `y3-m2-l1`: idea now "a calm message to one person, not the group"; content now write, wait ten minutes, send three sentences; figure said compare, now timeline; Fails now "tell someone at home tonight".
- `y3-m2-l2`: content now Lina, 15, at 7.20, Sam silent, no copy of a sexual picture; Fails adds the school adult; safety adds "help first".
- `y3-m2-l3`: new content line (count real exchanges first); goal adds the count; Fails now "say hello face to face"; link `/printables/connection-first` removed (cut in revision r1).
- `y3-m3-l1`: idea said "Unasked advice is pushed back; questions are not", now "ask, say back, then ask whether they want your view"; content now Leo and Adam, 14; new figure loop; link `/printables/conversation-starters` removed.
- `y3-m3-l2`: content now Nour and Maya, 16, "I care about you too much to keep this secret", offer to go together; the too-big list now follows the service (suicide, self-harm, abuse, danger) and marks not eating and blackmail as our addition; try it now two sentences; Fails adds the second adult; safety adds "help first" and that helping never makes the reader responsible for the friend's safety.
- `y3-m3-l3`: Fails now "mark no, ask first next time".
- `y3-m4-l1`: idea said "Habits take about two months; a slip is expected", now "in studies of adults a habit took most people longer than three weeks; plan the slip"; content now Sam, 15, two nights before an exam, a strict break in one sentence, "what was different"; try it now four lines and "two days missed in a row"; figure bars kept.
- `y3-m4-l2`: content now Omar, 15, a team lunch, eleven phones, Leo jokes; figure said steps, now timeline; link `/print/family-agreement-blank` removed (cut in revision r1), activity cards kept.
- `y3-m4-l3`: content now Maya, five weeks, five situations with a link to each lesson, a first step under every no.

Open:
- Review lessons y1-m4-l3 and y3-m4-l3 cite cards, but the plan had no sourcing line for them; by the shared convention no `sources` line was added.
- The "Not covered, for the editor to place" bullet (pornography, scams, attention differences) was left as it is; I did not check whether another pathway took them.
- The "Other pathways" column of the new help-rule row (parent, teacher) is a planning guess, as in the other rows.

## docs/curriculum/supporter.md

Statements changed: about 197 (178 lines rewritten, 19 lines added; `git diff --numstat`: 197 added, 178 removed).

General
- Conventions: said "A review asks seven recall questions"; now a review recalls each module from memory. Said "Get help" marks lessons that carry it; now every lesson of h1, h2, h3 carries `## Get help`, and "help first" marks h1-m1-l2, h2-m1-l1, h3-m3-l1. Added: "sources" lists the cards a lesson cites.
- Pathway: h1 adds "ask what the screen gives them, keep your own week"; h2 said "agree a shared rule", now "agree one shared moment without screens".
- What changes: safety layer now names h2-m1-l1 and the three help-first lessons. New line: only the conversation starters stay linked; connection cards, de-escalation cards and the family agreement were dropped (reviews h1 r1, h2 r1, h3 r1: written for parents, or decide about an adult's room and device).
- Course headers: hours said 2 for h1, h2, h3; now 1 (course.yml). h2 promise said "agree one shared rule", now "one shared moment without screens".
- Module lines: all 12 summaries now follow course.yml; badge and challenge descriptions updated where course.yml differs (h1-m1, h1-m2, h1-m4, h2-m1 to h2-m4, h3-m1, h3-m2). Module h2-m3 title said "Limits and agreements", now "A limit and a shared moment".
- Every `needs sourcing: E..` line replaced by `sources:` with the card ids cited today; `sources` lines added to lessons that cite cards but had no line (h1-m1-l1, h1-m1-l3, h1-m2-l1 kept, h1-m3-l1, h1-m3-l3, h1-m4-l2, h2-m2-l3, h3-m1-l3, h3-m3-l1 kept, h3-m4-l1 kept, h3-m4-l2 and others).

h1
- `h1-m1-l1`: one idea said "labels start fights", now "write what you saw and what it pushed out; leave the label out"; content now names Lina and Omar; try-it fallback said "write its cost", now one line on what the week cost, then stop; sources `who-2020-gaming-disorder`.
- `h1-m1-l2`: evidence said guideline, now view; goal adds three ways to get help on paper; content said "talk of suicide or self-harm, threats, not eating or sleeping", now four questions in order (dying, violence or a threat, control by a partner, a debt in your name), scene Dani and Sam; try it now asks "Are you thinking about ending your life?" and names no number; figure steps added; safety now "Help first"; sources: five cards (was E4, E5).
- `h1-m1-l3`: title said "One line a day", now "One line a day about your own reaction"; figure timeline added; sources `harkin-2016`.
- `h1-m2-l1`: title said "A screen often answers a need", now "A screen may answer a need"; content said "a brother, 34, jobless, plays nightly", now Adam (no age), sister Sara, aunt Ines; said the guess becomes a question in h2-m2-l2, now in h1-m2-l3; sources three cards (was E13).
- `h1-m2-l2`: evidence said guideline, now view; goal now "say what you see and who can assess"; "many gaming problems ease untreated (if sourced)" now "Dropped ... no study that counts it could be opened" (h1 revision r1); figure scale ends renamed; sources seven cards (was E6, E7).
- `h1-m2-l3`: content added (Sara and Adam, bad turn "waste", repair); try-it fallback adds "after stop asking, stop".
- `h1-m3-l1`: content now names Maya and Leo, 27; "never" pile now reading, tracking, hiding, blocking, counting signs; sources `nsw-gambleaware-2026-protect-finances`.
- `h1-m3-l2`: bad turn said "you never do", now "I knew you would not come. You never do"; repair said "The offer stands", now "The offer was real"; link /printables/connection-first removed (dropped: a parents' aid, h1 r1); sources five cards (was E1).
- `h1-m3-l3`: try it now "my planned small act" and "not today"; sources `sheeran-2024`.
- `h1-m4-l1`: evidence said link, now view; friend named Nour; figure steps added; try-it fallback said "a doctor or helpline", now "my own doctor, or the helpline on my paper"; sources `ni-2025`, `mcgovern-2021` (was E11, E15).
- `h1-m4-l2`: try-it fallback adds telling the listener; sources `hellum-2021`.
- `h1-m4-l3`: try it said "If worry is 8 or more, your doctor; else Find A Helpline", now "if numbers have not moved or worry is higher, read pages for the cost and ask my own doctor; else the helpline on my paper or my listener"; figure compare added.

h2
- `h2-m1-l1`: scene said Omar and the game bill, now David and his sister Yara with the phone bill in his name; one idea adds a goal reachable even if they change nothing; figure timeline added; safety now "Help first".
- `h2-m1-l2`: content now Elena, 33, and her friend Amina; figure said steps, now compare (h2 r3); sources: none (was E16), the lesson calls the three parts our view.
- `h2-m1-l3`: try-it fallback said "write it", now "a written line counts".
- `h2-m2-l1`: content now Laila, 54, and Nina, 26, with the sting and repair as written; figure said compare, now scale (four answers); sources `mint-2019-understanding-mi`, `frost-2018` (was E2).
- `h2-m2-l2`: content said brother, 34, now Luca, 34, and his sister Sofia; one-word reply "Stuff"; sources `mint-2019-understanding-mi` (was E2).
- `h2-m2-l3`: try-it fallback now "note where the advice began"; sources `beck-2023`.
- `h2-m3-l1`: scene said Sara, now Laila and Nina; tests listed as the lesson has them; bad turn and repair added; figure said compare limit/punishment, now loop of Laila's threats; link /printables/calm-limit-setter removed (no longer linked; no reason found in the reviews); sources two cards.
- `h2-m3-l2`: goal now "a day to look at it again" (was weekly check); content said "a son of 26, a grandparent's TV", now Laila, Nina and Laila's father, 79; phones stay where a call is heard; links /print/family-agreement-blank and /tools/screen-time removed (agreement dropped in h2 r1; the tool is not linked); sources `moreno-2021` (was E17).
- `h2-m3-l3`: one idea adds "make it smaller"; safety line now names threats, broken things or violence.
- `h2-m4-l1`: evidence said guideline, now view; content: CRAFT "pending E1" replaced by what the lesson says; Sofia and her husband added; sources eight cards (was E1, E2, E3).
- `h2-m4-l2`: content added (Elena and Amina, stop rule); figure timeline; link /printables/conflict-de-escalation removed (dropped: the parents' set, h2 r1).
- `h2-m4-l3`: title said "Look back and choose the next step", now "Look back, count again and choose the next step".

h3
- `h3-m1-l1`: title now with comma; one idea said "Help is wider than therapy; no treatment is sure", now the gambling and gaming findings as the takeaway states them; content: husband now Omar; "wording waits for sources" removed; residential programmes cut for length (h3 r4); figure timeline; sources seven cards including the newer treatment cards `eriksen-2023`, `pfund-2023`, `nice-2025-gambling`, `harpas-2025`, `kim-2022-treatment`, `chen-2023` (was E8).
- `h3-m1-l2`: content said "a father and his son, 29", now Karim, 58, and Noah, 29; figure said steps, now bars; sources three cards (was E1).
- `h3-m1-l3`: try-it fallback said "a message", now "my three sentences as a message"; sources `mcgovern-2021`.
- `h3-m2-l1`: evidence said link, now guideline; content said "accounts in your name, separate income, joint alerts agreed openly", now income in your name, open sight of the joint account's balance and bills, one sentence about what you pay, counsellor first; figure compare; sources six cards (was E9, E14).
- `h3-m2-l2`: evidence said view, now guideline; content now Hana, 48, and her father, 79; pact said "hang up, call me, check the number", now stop, call the other, check the number, the owner decides; try it said "the bank today", now "call their bank with them"; sources seven cards (was E10).
- `h3-m2-l3`: try it now covers the joint account's balance and bills.
- `h3-m3-l1`: content said "Adam stops paying the game bills", now Karim and Noah; figure said steps, now timeline; safety said "Get help; fixed wording also in the body", now "Help first"; sources three cards (was E5).
- `h3-m3-l2`: title said "without forming a camp", now "without taking sides against the person" (h3 r3); content said "a grandmother pays her grandson's game bills", now Elias, 38, his mother's verdict to Mila, 9, and Nadia; sources `alcoholchange-2026-parents-drinking` (was E15).
- `h3-m4-l1`: content now Elias and Nadia; try-it fallback said "your own week (h1-m4)", now "one thing for me (h1-m4-l2)"; link /printables/conflict-de-escalation removed (h3 r1 decision); sources `castelo-2025`, `pieh-2025` (was E12).
- `h3-m4-l2`: figure compare added; sources `meyers-2011`, `hellum-2021` (was E1).
- `h3-m4-l3`: content now Rosa, 52, and Rami, 49; figure scale added; fallback adds a door for you.

Ideas table: "Asking directly about suicide" moved from h3-m3-l1 to h1-m1-l2 (h3-m3-l1 links there); h3-m3-l1 now "A threat after a limit"; added "Answer a setback | h3-m4-l1"; "I statements" now "fact, feeling and question"; borrowed agreement now "with a day to check it"; borrowed row said "phone log ... h2-m3-l2", now "use drifting back, if-then plans | h3-m4-l1, h1-m3-l3".

Evidence wanted: opening sentence added; E1 notes Archer was later read in the accepted manuscript; E7 notes no number in h1-m2-l2; E8 notes residential programmes are not in h3-m1-l1; E16 notes h2-m1-l2 calls its parts our view.

Open:
- `h2-m3-l1` and `h2-m3-l2`: the planned links to /printables/calm-limit-setter and /tools/screen-time are gone from the lessons, and no revision record says why; removed without a reason.
- "promise" lines are kept from the plan; course.yml has no promise field (its subtitle and goals match them in substance).

## docs/curriculum/teacher.md

Statements changed: 74

- Pathway paragraph: said "one course, `t1`", now "one course, `t1`, of fifteen lessons".
- What changes, tallies: said tallies without names only, now also "a count in class is a folded slip from every pupil, counted after the pupils have gone" (revision r1 decision: no pupil tells about home in front of others).
- What changes, safeguarding: now names `t1-m4-l1` as the home of the steps that every other lesson links to. The human-read note (open decision 8) is kept; `reviews/t1/t1-m4-l1.md` still records it.
- What changes: new bullet. Every t1 lesson carries `## Get help` with the teacher's fixed sentence; `t1-m4-l1` opens with it.
- First measure: said the review repeats the counts "from the paper tally", now "from row B of the paper tally".
- Conventions: said "Each experiment links to its module tracker", now experiments are kept on paper the reader draws. The notice sheet was dropped because it prints "step in at once" (revision r1).
- Modules m1, m3, m4: summaries, badge and challenge wording now copied from course.yml (m1 summary now "What studies found about school lessons and school phone rules"; m4 summary adds "free of school messages"; challenges add "to start with", "without names", "in the same way", "for five working days").
- `t1-m1-l1`: title said "A teacher changes screen habits through the family", now "A class lesson changes screen habits very little, so end each parent talk on a next step". Evidence said "guideline (a review); view if ...", now "view". One idea now the takeaway. Content: scene now Dani (father) and Ines at the gate at 8.20; the review did not test whether parent parts work better. Figure said "a lesson alone against a lesson with a family step", now one programme tested weeks later (higher knowledge, no change in behaviour). Try it now starts by saying back what the parent said. Needs sourcing (meta-analysis, Be Internet Awesome, Ifop 2025) replaced by `sources: lai-2025, jones-2024`; Ifop is not cited.
- `t1-m1-l2`: title said "What a school phone ban changes and what it does not", now "School phone bans: less phone use in school time, and the rest is not settled". Goal now "what studies link with a school phone rule, and what they have not shown". One idea said "a phone rule lowers phone use", now link wording ("schools with a phone rule have less phone use in school time"). Content now names Maya, Omar, Leo; England and US studies; Norway disagrees on wellbeing, results and bullying. Needs sourcing replaced by `goodyear-2025, allcott-2026, abrahamsson-2024, pew-2024-teachers-cellphones`. Dropped: the mere-presence claim, because the study found no effect (handover).
- `t1-m1-l3`: evidence said "trial", now "view". Content now Ines's worked sheet (circles row B), Maya's nineteen marks in row A, day 5 totals shown to a colleague, row B kept to the end with circles. Try it fallback now marks guesses with a question mark and adds days. `sources: harkin-2016`. Safety adds "do not ask to see a chat" and images in `## Get help`.
- `t1-m2-l1`: scene said "the mother of an 8-year-old", now Nour at a parents' evening at 17.50 with Ines; bad turn is five tips (no hour limit named). Offer is a bedtime chart. Needs sourcing (Frost, Lundahl, Carter, teacher talks) replaced by `mint-2019-understanding-mi, frost-2018`; Carter not cited because a teacher gives no sleep advice (handover). Links said `/printables/conversation-starters`, now the family agreement; conversation starters dropped because they are written for 13 to 17 and adults (revision r1). Safety adds the doctor and a parent at risk.
- `t1-m2-l2`: scene now names Sam and Maya; phone kept at the office. Figure detail: three moments in two wordings. Try it adds "go where other adults are". Needs sourcing replaced by `dfe-2026-mobile-phones-in-schools, france-2026-vademecum-portable`; France added as a second named example.
- `t1-m2-l3`: scene said "25 sheets go into bags on Friday; by Monday four parents have seen one", now last term's sheet that asked for nothing, four pupils said it was read. Count said "by hands with eyes closed", now a folded slip from every pupil. Band 15 to 18 and activity ideas option updated. Evidence sentence now says neither trial tested a teacher's sheet. Try it said "If Friday's last lesson starts", now "If the day I send the sheets comes, after the next lesson" (sending moved into t1-m2-l4). Needs sourcing (Moreno, Pedersen, Schmidt-Persson, Kraft and Rogers) replaced by `moreno-2021, pedersen-2022`; Schmidt-Persson and Kraft and Rogers not cited.
- `t1-m2-l4`: content now Ines's guess (fifteen) and count (nine); slips; this lesson is the home of keep, adjust or drop. One idea said "Counting shows what reaches home", now "Write your guess first". Try it now slips before the first task; fallback adds sending once more.
- `t1-m3-l1`: evidence said "guideline", now "view". One idea now "Meet every breach with the same few words". Content now Maya and her 15-year-olds; first response is the school's own step; medical use; chat rules from slips. Needs sourcing replaced by `dfe-2026-mobile-phones-in-schools, france-2026-vademecum-portable, bureau-2022`; the group chat article sources are not cited. Safety said "bullying or an image in a chat: ... `## Get help` needed", now the pupil who uses a phone to tell something worrying.
- `t1-m3-l2`: goal now "explain how their work was made". One idea said "AI text cannot be reliably detected", now "a detection tool's score is not proof". Scene now Adam in his kitchen. Figure now has a task for each level. Needs sourcing replaced by `liang-2023, weber-wulff-2023, uk-dfe-2025-generative-ai-education, saudi-moe-2025-generative-ai-education`. Dropped: a UNESCO age, no card supports it (handover 10.15).
- `t1-m3-l3`: evidence said "trial (families; ...)", now "view". One idea said "Use drops during the week; the gain fades unless one change is kept", now "End a week without screens with one thing that each family chooses to keep". Scene said "by week 4 the class is back where it began", now Sara's class, three circled slips at week 4. Steps now six, with the head, what counts, three-evening option, slips. Figure adds "three weeks before". Needs sourcing (Screen-Free Week pilot, Pedersen, Schmidt-Persson, Santé publique France) replaced by `mcdaniel-2023, jorajuria-2026, pedersen-2022`. Link to the sticker chart dropped for length (revision r1).
- `t1-m3-l4`: content now Maya's and Ines's rows; judge days 4 and 5 against 1 and 2; show a colleague. One idea said "tested by the reminders it needs on day 5", now "by the last two days beside the first two". Try it fallback said "no fewer reminders by day 5", now days 4 and 5 against 1 and 2, the class chooses a new place.
- `t1-m4-l1`: now says it opens with `## Get help`. Scene now Maya, a pupil of 12, a classmate's remark, lead Lina. Step order: tell the lead, then write the facts. Adds the disclosure dialogue, images, and routes when the lead is away, a worry about staff, out of hours. Needs sourcing replaced by `dfe-2026-kcsie, spain-2021-lopivi, france-2024-enfant-en-danger, ukcis-2024-sharing-nudes`. Safety now "`## Get help` stands first".
- `t1-m4-l2`: evidence said "trial", now "view". One idea said "Messages read at set times cause less strain than alerts all evening", now "Read at two set times, and keep calls on while the alerts are off" (the trial is of adults, not teachers). Content now Ines at 21.40; five steps with a test call; the trial also found more worry about missing something. Needs sourcing replaced by `fitz-2019, kuhner-2023, geldof-2026, eurofound-2021-right-to-disconnect`. No card on teachers' after-hours contact: no claim.
- `t1-m4-l3`: evidence said "trial", now "view". One idea said "how many evening messages needed an answer that evening", now "the messages that could not have waited". Content now Ines's five rows, ratings, expected worry. New `sources: fitz-2019, dekker-2025`.
- `t1-m4-l4`: title said "What changed in your practice", now "Count your parent talks again, and keep one practice". Content now says the counts come from row B and that the two columns cannot show a change; adds the link to the parent course. Needs sourcing (Singh, Sheeran) replaced by `singh-2024, liang-2023`; Sheeran not cited.
- Ideas table: wording of rows 1, 2 and the screen-free week updated; new rows for keep, adjust or drop (home `t1-m2-l4`) and acting on a worry (home `t1-m4-l1`).
- Evidence wanted: opening sentence added; notes added on what was found or not used (parent parts not tested; no school-week study; only Pew of the nice-to-have list; safeguarding texts for England, Spain, France only; AI use by age, teacher messages and teachers' after-hours contact not used).

Open:
- The promise line has no field in course.yml; it was kept as written. The subtitle says the same in other words.
- The human-read note for `t1-m4-l1` (open decision 8) was kept because the lesson review still records it; nothing in the reviews says it was done.

