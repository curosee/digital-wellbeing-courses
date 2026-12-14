# "The last lesson" in the Arabic translations

One pass over every place where the English says "the last lesson", "the last module" or "the last course" (`grep -rn -i "the last lesson\|the last module\|the last course\|last lesson of\|last module of" courses/*/lessons/*.md courses/*/course.yml`), with the same sentence in `translations/ar/`. Previous is «الدرس السابق» / «الوحدة السابقة» (t1, y1 and y2 use «الدرس الماضي» / «الوحدة الماضية», which can only mean the one before, so they stay). Final is «الدرس الأخير من الدورة» / «الوحدة الأخيرة من الدورة» / «الدرس الأخير من هذه الوحدة». A bare «الدرس الأخير» or «الوحدة الأخيرة» for the final one can also be read as "the most recent one", so it counts as ambiguous and was completed with «من الدورة». Line numbers are those of the English file.

| Course | Lesson | English line | Points to | Arabic before | Verdict | Arabic after |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | h1-m1-l1 | 79: … the page. You will write them again in the last lesson of the course. | final lesson of course h1-m4-l3 | «الدرس الأخير من الدورة» | right |  |
| h1 | h1-m1-l1 | 84: … on the worry line means "too much". In the last lesson you compare your worry only with this first … | final lesson of course h1-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| h1 | h1-m1-l3 | 64: …p the exercise and use your paper from the last lesson | previous lesson h1-m1-l2 | «الدرس السابق» | right |  |
| h1 | h1-m1-l3 | 113: …". This sentence is a warning sign from the last lesson, so you ask, you stay and you call. | previous lesson h1-m1-l2 | «الدرس السابق» | right |  |
| h1 | h1-m3-l1 | 87: Keep the list. The last lesson of this module uses it. | final lesson of module h1-m3-l3 | «الدرس الأخير من هذه الوحدة» | right |  |
| h1 | h1-m3-l2 | 24: …k. Maya stands at the open door. Since the last lesson | previous lesson h1-m3-l1 | «الدرس السابق» | right |  |
| h1 | h1-m3-l2 | 57: … promise no change in the person's use. The last module of the next course | final module of next course h2-m4 | «الوحدة الأخيرة من الدورة التالية» | right |  |
| h1 | h1-m3-l3 | 40: …vitation.** Take one from your page of the last lesson | previous lesson h1-m3-l2 | «الدرس السابق» | right |  |
| h1 | h1-m4-l1 | 49: … Lina turns it down with the sort from the last module | previous module h1-m3 | «الوحدة السابقة» | right |  |
| h1 | h1-m4-l2 | 28: In the sort of the last module | previous module h1-m3 | «الوحدة السابقة» | right |  |
| h1 | h1-m4-l2 | 58: …on the three hours. Your listener from the last lesson | previous lesson h1-m4-l1 | «الدرس السابق» | right |  |
| h2 | h2-m1-l1 | 98: Keep the paper. The last lesson of the course asks for the two numbers again… | final lesson of course h2-m4-l3 | «الدرس الأخير من الدورة» | right |  |
| h2 | h2-m1-l2 | 28: In the last lesson this start had a name: accusation. The messa… | previous lesson h2-m1-l1 | «الدرس السابق» | right |  |
| h2 | h2-m1-l3 | 24: …es it. He also has the three parts from the last lesson. He has never said them aloud to anyone. | previous lesson h2-m1-l2 | «الدرس السابق» | right |  |
| h2 | h2-m1-l3 | 58: …ing on small subjects is our view, and the last module | final module h2-m4 | «الوحدة الأخيرة» | ambiguous | «الوحدة الأخيرة من الدورة» |
| h2 | h2-m2-l1 | 26: At the end of the last module, David got a long answer and did not know wh… | previous module h2-m1 | «الوحدة السابقة» | right |  |
| h2 | h2-m2-l2 | 26: In the last lesson Laila said back what she heard. First the ot… | previous lesson h2-m2-l1 | «الدرس السابق» | right |  |
| h2 | h2-m2-l2 | 36: …dict. You cannot answer it yourself. As the last lesson said, the skill is borrowed from trained hel… | previous lesson h2-m2-l1 | «الدرس السابق» | right |  |
| h3 | h3-m1-l1 | 93: …per. You will write both lines again in the last lesson of the course. The list is yours. You make n… | final lesson of course h3-m4-l3 | «الدرس الأخير من الدورة» | right |  |
| h3 | h3-m1-l2 | 14: Your list from the last lesson has a doctor and a helpline on it. The perso… | previous lesson h3-m1-l1 | «الدرس السابق» | right |  |
| h3 | h3-m2-l2 | 26: …banking app and to limit the tablet. In the last lesson Lina protected her own side of shared money.… | previous lesson h3-m2-l1 | «الدرس السابق» | right |  |
| h3 | h3-m3-l2 | 28: In the last lesson Karim answered a threat. Mila got a verdict … | previous lesson h3-m3-l1 | «الدرس السابق» | right |  |
| h3 | h3-m3-l3 | 26: In the last lesson you agreed on one sentence with one other ad… | previous lesson h3-m3-l2 | «الدرس السابق» | right |  |
| h3 | h3-m3-l3 | 72: …n for five minutes with the adult from the last lesson | previous lesson h3-m3-l2 | «الدرس السابق» | right |  |
| h3 | h3-m3-l3 | 117: …s enough to ask the child's doctor, as the last lesson | previous lesson h3-m3-l2 | «الدرس السابق» | right |  |
| h3 | h3-m4-l2 | 26: In the last lesson Nadia answered a setback. In the week that f… | previous lesson h3-m4-l1 | «الدرس السابق» | right |  |
| p1 | p1-m1-l1 | 76: …the paper: you will count both again in the last lesson, four to five weeks from now. | final lesson of course p1-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| p1 | p1-m1-l2 | 14: In the last lesson, Adam pressed stop and said he was bored. Yo… | previous lesson p1-m1-l1 | «الدرس السابق» | right |  |
| p1 | p1-m1-l3 | 14: In the last lesson you asked what your child gets from an app. … | previous lesson p1-m1-l2 | «الدرس السابق» | right |  |
| p1 | p1-m1-l3 | 78: 3. Add your note from the last lesson: what your child gets from the app. | previous lesson p1-m1-l2 | «الدرس السابق» | right |  |
| p1 | p1-m3-l2 | 65: In the last lesson you noted moments like this one, and you rea… | previous lesson p1-m3-l1 | «الدرس السابق» | right |  |
| p1 | p1-m3-l3 | 32: Then take the place you chose in the last lesson, if it is out of your reach and out of your … | previous lesson p1-m3-l2 | «الدرس السابق» | right |  |
| p2 | p2-m1-l1 | 87: Keep the paper. You count again in the last lesson. | final lesson of course p2-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| p2 | p2-m1-l2 | 14: In the last lesson you said one rule in three parts. In a large… | previous lesson p2-m1-l1 | «الدرس السابق» | right |  |
| p2 | p2-m1-l2 | 36: …ch one its limit and its reason, as in the last lesson | previous lesson p2-m1-l1 | «الدرس السابق» | right |  |
| p2 | p2-m2-l2 | 14: The last lesson set up a device that belongs to one child. N… | previous lesson p2-m2-l1 | «الدرس السابق» | right |  |
| p2 | p2-m3-l1 | 14: The last module was about settings. Now the screen has to go… | previous module p2-m2 | «الوحدة السابقة» | right |  |
| p2 | p2-m3-l1 | 57: …unds, as Elias found with his limit in the last module | previous module p2-m2 | «الوحدة السابقة» | right |  |
| p2 | p2-m3-l2 | 14: The four steps of the last lesson work on most days. One argument still comes … | previous lesson p2-m3-l1 | «الدرس السابق» | right |  |
| p2 | p2-m4-l2 | 14: The last lesson chose a place for the night. What do you do … | previous lesson p2-m4-l1 | «الدرس السابق» | right |  |
| p2 | p2-m4-l2 | 100: …rs your concern only, as in the talk of the last module. | previous module p2-m3 | «الوحدة السابقة» | right |  |
| p3 | p3-m1-l1 | 85: …r. You answer the same two questions in the last lesson of the course. | final lesson of course p3-m4-l3 | «آخر درس من الدورة» | right |  |
| p3 | p3-m1-l2 | 14: In the last lesson Rosa took back a piece of advice with one se… | previous lesson p3-m1-l1 | «الدرس السابق» | right |  |
| p3 | p3-m1-l2 | 120: …I am out." What do you say first, as in the last lesson? | previous lesson p3-m1-l1 | «الدرس السابق» | right |  |
| p3 | p3-m1-l3 | 94: …w, and you shout. What do you do, as in the last lesson? | previous lesson p3-m1-l2 | «الدرس السابق» | right |  |
| p3 | p3-m2-l1 | 14: In the last module you practised asking. This one is about the … | previous module p3-m1 | «الوحدة السابقة» | right |  |
| p3 | p3-m2-l2 | 122: …your child's back breaks the promise of the last lesson. No report leaves your child alone with the … | previous lesson p3-m2-l1 | «الدرس السابق» | right |  |
| p3 | p3-m2-l3 | 14: The last lesson was about a person who threatens. This one i… | previous lesson p3-m2-l2 | «الدرس السابق» | right |  |
| p3 | p3-m2-l3 | 72: …nd answering are easier after practice. The last lesson of this module gives you five small question… | final lesson of module p3-m2-l4 | «الدرس الأخير من هذه الوحدة» | right |  |
| p3 | p3-m3-l1 | 14: The last module prepared your child to tell you about troubl… | previous module p3-m2 | «الوحدة السابقة» | right |  |
| p3 | p3-m3-l2 | 14: In the last lesson, Luca's grandmother made the night rule her … | previous lesson p3-m3-l1 | «الدرس السابق» | right |  |
| p3 | p3-m4-l1 | 14: The last module was about other adults. This one is about th… | previous module p3-m3 | «الوحدة السابقة» | right |  |
| p3 | p3-m4-l2 | 14: In the last lesson you moved one decision up the ladder. This w… | previous lesson p3-m4-l1 | «الدرس السابق» | right |  |
| p3 | p3-m4-l2 | 67: The last lesson takes out the paper from the first one. | final lesson of course p3-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| s1 | s1-m1-l1 | 81: …measure of this course. Keep the paper. The last lesson asks you for the same three lines again, in … | final lesson of course s1-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| s1 | s1-m1-l2 | 14: In the last lesson you copied your five most used apps from the… | previous lesson s1-m1-l1 | «الدرس السابق» | right |  |
| s1 | s1-m1-l2 | 82: Take the paper from the last lesson, with your five most used apps. You need ten… | previous lesson s1-m1-l1 | «الدرس السابق» | right |  |
| s1 | s1-m1-l3 | 24: …used app, with the three questions from the last lesson. The page is full. | previous lesson s1-m1-l2 | «الدرس السابق» | right |  |
| s1 | s1-m2-l1 | 14: On your page from the last module you circled one line. Omar has a line like i… | previous module s1-m1 | «الوحدة السابقة» | right |  |
| s1 | s1-m2-l1 | 63: … end keeps people in a feed for longer. The last lesson of this module lets you test it on yourself. | final lesson of module s1-m2-l3 | «الدرس الأخير من هذه الوحدة» | right |  |
| s1 | s1-m2-l1 | 80: … the other two apps. Keep the paper for the last lesson of this module. | final lesson of module s1-m2-l3 | «للدرس الأخير من هذه الوحدة» | right |  |
| s1 | s1-m2-l1 | 109: …g is enough is a question you can test. The last lesson of this module tries a stop of your own for … | final lesson of module s1-m2-l3 | «الدرس الأخير من هذه الوحدة» | right |  |
| s1 | s1-m2-l2 | 14: The last lesson ended on a question that many people ask: "A… | previous lesson s1-m2-l1 | «الدرس السابق» | right |  |
| s1 | s1-m2-l3 | 58: …oo, and add that to your two lines from the last lesson, under "hard to control". | previous lesson s1-m2-l2 | «الدرس السابق» | right |  |
| s1 | s1-m3-l1 | 14: The last module ended at the second in which a hand takes th… | previous module s1-m2 | «الوحدة السابقة» | right |  |
| s1 | s1-m3-l2 | 14: In the last lesson you drew one loop, and you wrote a word unde… | previous lesson s1-m3-l1 | «الدرس السابق» | right |  |
| s1 | s1-m3-l2 | 69: Take the loop you drew in the last lesson. You need ten minutes and a pen. | previous lesson s1-m3-l1 | «الدرس السابق» | right |  |
| s1 | s1-m3-l2 | 76: You do not have to do it yet. The last module of this course tests your circled way for a … | final module s1-m4 | «الوحدة الأخيرة من هذه الدورة» | right |  |
| s1 | s1-m3-l3 | 14: In the last lesson you named what one app gives you. This week … | previous lesson s1-m3-l2 | «الدرس السابق» | right |  |
| s1 | s1-m4-l2 | 84: 6. On day seven, tell the person from the last lesson what the boxes show. Then decide: keep, adju… | previous lesson s1-m4-l1 | «الدرس السابق» | right |  |
| s2 | s2-m1-l1 | 83: …nd one for each pickup. Keep the paper. The last lesson of the course asks for the same three number… | final lesson of course s2-m4-l3 | «الدرس الأخير من الدورة» | right |  |
| s2 | s2-m1-l2 | 24: …ications arrive in the three batches of the last lesson, and this is the third. It holds nineteen me… | previous lesson s2-m1-l1 | «الدرس السابق» | right |  |
| s2 | s2-m1-l2 | 47: …ur-phone-and-night/lessons/s2-m4-l1) in the last module. | final module s2-m4 | «الوحدة الأخيرة» | ambiguous | «الوحدة الأخيرة من الدورة» |
| s2 | s2-m1-l3 | 56: …nds her mother of the two sentences of the last lesson | previous lesson s2-m1-l2 | «الدرس السابق» | right |  |
| s2 | s2-m2-l2 | 26: …/see-your-screen-use/lessons/s1-m2-l3). The last lesson added friction before an app opens. This one… | previous lesson s2-m2-l1 | «الدرس السابق» | right |  |
| s2 | s2-m2-l2 | 50: …ter each use, then the daily limit from the last lesson. | previous lesson s2-m2-l1 | «الدرس السابق» | right |  |
| s2 | s2-m2-l2 | 57:   - label: The daily limit of the last lesson | previous lesson s2-m2-l1 | «الدرس السابق» | right |  |
| s2 | s2-m2-l2 | 74: …at has no switch, other than the app of the last lesson. If you have none, use the timer for the ser… | previous lesson s2-m2-l1 | «الدرس السابق» | right |  |
| s2 | s2-m3-l1 | 78: Keep the paper. The last lesson of this module uses your three numbers as "b… | final lesson of module s2-m3-l3 | «الدرس الأخير من هذه الوحدة» | right |  |
| s2 | s2-m3-l2 | 14: Your three lines from the last lesson show the phone in your bed each night. You s… | previous lesson s2-m3-l1 | «الدرس السابق» | right |  |
| s2 | s2-m3-l2 | 30: …p means standing up, like the timer of the last module | previous module s2-m2 | «الوحدة السابقة» | right |  |
| s2 | s2-m3-l2 | 69: …o this tonight if your three lines from the last lesson are written, otherwise tomorrow evening. | previous lesson s2-m3-l1 | «الدرس السابق» | right |  |
| s2 | s2-m3-l3 | 53: …take the middle one, as in the count of the last module. Set it beside the middle one of your three … | previous module s2-m2 | «الوحدة السابقة» | right |  |
| s2 | s2-m3-l3 | 61: …gs. Her manager writes to her at 22.30. The last module is about messages like that. | final module s2-m4 | «الوحدة الأخيرة» | ambiguous | «الوحدة الأخيرة من الدورة» |
| s2 | s2-m3-l3 | 65: …, their test call and the alarm, as in the last lesson | previous lesson s2-m3-l2 | «الدرس السابق» | right |  |
| s2 | s2-m3-l3 | 67: …rt tonight, with the place you chose in the last lesson. Use "One week of marks" on the screen map… | previous lesson s2-m3-l2 | «الدرس السابق» | right |  |
| s2 | s2-m4-l2 | 62: The review of the last lesson looked at what workplaces expect, not at a t… | previous lesson s2-m4-l1 | «الدرس السابق» | right |  |
| s2 | s2-m4-l2 | 68: …not start with a work chat: go back to the last lesson | previous lesson s2-m4-l1 | «الدرس السابق» | right |  |
| t1 | t1-m1-l1 | 76: …he exercise asks you to count both, and the last lesson asks again. | final lesson of course t1-m4-l4 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| t1 | t1-m1-l1 | 88: …xt lesson adds two sentences to it, and the last lesson of the course asks for the same three number… | final lesson of course t1-m4-l4 | «الدرس الأخير من الدورة» | right |  |
| t1 | t1-m1-l3 | 61: …he talk ended with an agreed next step. The last lesson asks for both counts again, and this time yo… | final lesson of course t1-m4-l4 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| t1 | t1-m1-l3 | 74: **If:** the last lesson of the day ends | n/a: last period of the school day | «آخر حصة في اليوم» | right |  |
| t1 | t1-m2-l2 | 14: The last lesson was about a parent who is worried. This one … | previous lesson t1-m2-l1 | «الدرس الماضي» | right |  |
| t1 | t1-m2-l2 | 24: …nd it stayed at the school office until the last lesson ended. The corridor is full of pupils. "Come… | n/a: last period of the school day | «آخر حصة» | right |  |
| t1 | t1-m2-l2 | 31: > **Maya:** She has had it back since the last lesson ended. Our rule is that a phone seen in a le… | n/a: last period of the school day | «آخر حصة» | right |  |
| t1 | t1-m2-l4 | 14: Your sheet from the last lesson is ready, with its request, its date and its… | previous lesson t1-m2-l3 | «الدرس الماضي» | right |  |
| t1 | t1-m2-l4 | 30: …t reaches home. Then send the sheet as the last lesson | previous lesson t1-m2-l3 | «الدرس الماضي» | right |  |
| t1 | t1-m3-l1 | 14: The last module was about families. This one is about your o… | previous module t1-m2 | «الوحدة الماضية» | right |  |
| t1 | t1-m3-l1 | 73: Do not count anything yet. The last lesson of this module runs the rule for five school… | final lesson of module t1-m3-l4 | «الدرس الأخير من هذه الوحدة» | right |  |
| t1 | t1-m3-l2 | 14: The last lesson set a rule for your room. Homework is writte… | previous lesson t1-m3-l1 | «الدرس الماضي» | right |  |
| t1 | t1-m4-l2 | 14: The last lesson was about a worry that cannot wait. Most sch… | previous lesson t1-m4-l1 | «الدرس الماضي» | right |  |
| t1 | t1-m4-l3 | 44: In the trial from the last lesson | previous lesson t1-m4-l2 | «الدرس الماضي» | right |  |
| t1 | t1-m4-l3 | 58: …evening. Bring your sheet with row B to the last lesson. | final lesson of course t1-m4-l4 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| y1 | y1-m1-l1 | 76: …s, and you will write the same three in the last lesson: | final lesson of course y1-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| y1 | y1-m1-l2 | 14: In the last lesson you wrote down your top app. Adam opened his… | previous lesson y1-m1-l1 | «الدرس الماضي» | right |  |
| y1 | y1-m1-l2 | 76: Take the paper from the last lesson and a pen. You need ten minutes. | previous lesson y1-m1-l1 | «الدرس الماضي» | right |  |
| y1 | y1-m1-l3 | 14: Think of the circle in the last lesson: something calls you, you open the app, now … | previous lesson y1-m1-l2 | «الدرس الماضي» | right |  |
| y1 | y1-m2-l2 | 59: In the last lesson you noted what was on the screen last. Here … | previous lesson y1-m2-l1 | «الدرس الماضي» | right |  |
| y1 | y1-m2-l3 | 38: …t you. And in the pooled experiments of the last lesson, what people saw changed how they felt about… | previous lesson y1-m2-l2 | «الدرس الماضي» | right |  |
| y1 | y1-m4-l2 | 43: …trial with 787 university students from the last module, read as an abstract, written plans did not … | previous module y1-m3 | «الوحدة الماضية» | right |  |
| y1 | y1-m4-l2 | 62: …essons/y1-m1-l3): keep, adjust or drop. The last lesson then takes your first measure again. | final lesson of course y1-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| y2 | y2-m1-l1 | 65: …ing, you write two numbers on paper. In the last lesson, four weeks from now, you write the same two… | final lesson of course y2-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| y2 | y2-m1-l3 | 97: …u answer so late now?" Which reply from the last lesson fits? | previous lesson y2-m1-l2 | «الدرس الماضي» | right |  |
| y2 | y2-m1-l3 | 102:    > The sentence from the last lesson gives an answer time and an urgent route. Yo… | previous lesson y2-m1-l2 | «الدرس الماضي» | right |  |
| y2 | y2-m2-l1 | 64: … phones at night, that rule stands, and the last module shows how to ask for a change. | final module y2-m4 | «الوحدة الأخيرة» | ambiguous | «الوحدة الأخيرة من الدورة» |
| y2 | y2-m2-l3 | 97: …task that needs the phone is done as in the last lesson: you name it, you do only that, and the phon… | previous lesson y2-m2-l2 | «الدرس الماضي» | right |  |
| y2 | y2-m3-l3 | 96: …bout it. Which of your three rules from the last lesson applies? | previous lesson y2-m3-l2 | «الدرس الماضي» | right |  |
| y2 | y2-m4-l2 | 67: If you agreed on a trial at home in the last lesson | previous lesson y2-m4-l1 | «الدرس الماضي» | right |  |
| y2 | y2-m4-l2 | 71: The last lesson takes your two numbers again. | final lesson of course y2-m4-l3 | «الدرس الأخير» | ambiguous | «الدرس الأخير من الدورة» |
| y3 | y3-m1-l1 | 92: …he paper. You take both counts again in the last lesson. | final lesson of course y3-m4-l3 | «الدرس الأخير من الدورة» | right |  |
| y3 | y3-m1-l3 | 104: … comes from people you already know, as the last lesson said, and a private account does not keep ou… | previous lesson y3-m1-l2 | «الدرس السابق» | right |  |
| y3 | y3-m2-l3 | 14: In the last lesson, you owed no reply to people who turned agai… | previous lesson y3-m2-l2 | «الدرس السابق» | right |  |
| y3 | y3-m3-l1 | 14: In the last module you wrote to one person a day. Now a friend … | previous module y3-m2 | «الوحدة السابقة» | right |  |
| y3 | y3-m3-l2 | 24: In the last lesson, your question came before your advice. Now … | previous lesson y3-m3-l1 | «الدرس السابق» | right |  |
| y3 | y3-m3-l3 | 52: …nds there. You tell an adult today, as the last lesson | previous lesson y3-m3-l2 | «الدرس السابق» | right |  |
| y3 | y3-m3-l3 | 71: The last module is about what comes later. A habit returns a… | final module y3-m4 | «الوحدة الأخيرة من الدورة» | right |  |
| y3 | y3-m3-l3 | 113: …he two of you. The step is the one from the last lesson: an adult, today. | previous lesson y3-m3-l2 | «الدرس السابق» | right |  |
| y3 | y3-m3-l3 | 121: …lative, a teacher, a school counsellor. The last lesson has the words. | previous lesson y3-m3-l2 | «الدرس السابق» | right |  |
| y3 | y3-m4-l2 | 14: In the last lesson you planned for a slip of your own. This tim… | previous lesson y3-m4-l1 | «الدرس السابق» | right |  |

Places checked: 129. Places changed: 16.
