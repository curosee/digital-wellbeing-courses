# h3: language check fa, round 1

I read `course.yml` and all 12 lessons of `translations/fa/h3/` beside the English, sentence by
sentence, after `docs/standard.md`, `docs/help-wording.md` and the translation section of
`docs/format.md`, and checked names, terms, link titles, the week and the doctor rule against the
Persian h1 and h2. I translated none of it. Line numbers are those of the Persian file.

`node scripts/check.mjs --course h3 --translations`: 0 errors, 0 warnings, 4 notes, none about `fa`
(all four are `card.abstract-cited` notes on English files).

Checked with a tool:

- All 13 `source_hash` values match the English files.
- The danger sentence and row `h` are byte for byte once in each of the 12 lessons, as in the
  English. Row `s` is byte for byte in `h3-m1-l3` only. The two child sentences (top table, second
  column, and the row for a child who is not the reader's own) are byte for byte in `h3-m3-l2`.
  No placeholder left. No digit under `## Get help` outside link paths. `## Get help` stands first
  in `h3-m3-l1` only, as in the English.
- Footnote marks: the same marks on the same sentences, in the same order, in all 12 lessons.
- No Arabic ي or ك, no Latin digit in running text, no ASCII ? ; !, no dash used as punctuation,
  no detached می or ها. Every link title to a lesson of h1, h2 or h3 is the Persian title of the
  lesson it points to; the three titles fixed by the Persian h2 (the course, `h3-m3-l1`, and
  `h3-m4-l1` as a lesson about answering a «عقب‌گرد») agree with this course.
- Names: لیلا and بهزاد are Lina and Omar of the Persian h1. کریم، سینا، شهلا، سمیرا، حمید،
  ملیکا، فرشته، رامین do not appear in the Persian h1 or h2. Each name is one person; no Latin name.
- The week: every weekday in every scene, table and question follows Monday → شنبه … Sunday →
  جمعه, and the counts add up (Lina's week in `h3-m1-l3`, her sheet in `h3-m2-l3` with «آخر
  هفته‌ها» on پنجشنبه and جمعه and «روزهای کاری» after it, Nadia's seven lines in `h3-m4-l2`: four
  «گفتم», three «نوشتم»).

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| h3-m1-l1 | fail | The doctor rule adds «یا درس» to the list of what a cost may touch |
| h3-m1-l2 | pass | Minor only (relative) |
| h3-m1-l3 | pass | Minor only (relative) |
| h3-m2-l1 | pass | Minor only |
| h3-m2-l2 | fail | The FTC sentence reads as "lost less money", which contradicts its second half |
| h3-m2-l3 | pass | None |
| h3-m3-l1 | fail | "Then I might as well be dead" made stronger: «پس دیگر بهتر است بمیرم» |
| h3-m3-l2 | pass | Minor only |
| h3-m3-l3 | pass | Minor only |
| h3-m4-l1 | pass | Minor only |
| h3-m4-l2 | pass | Minor only |
| h3-m4-l3 | fail | The son's veiled sentence about dying loses "much longer"; the aunt and cousin read oddly |

## Rulings on the points raised

- **The doctor rule.** The English of h3 (`h3-m1-l1`, line 130) lists "sleep, work, money, friends
  or mood". The Persian h1 and h2 write «کار یا درس» because their own translators chose it; the
  English of h3 has no "study", so the Persian of h3 drops it. Money stays. «رابطه با دوستان» for
  "friends" is the reading of a cost to friends that the Persian h1 and h2 use, and it adds nothing.
  The sentence, the only full list in h3:
  «لطمه به خواب، کار، پول، رابطه با دوستان یا حال روحی کافی است تا هر کسی با پزشک مشورت کند.»
  Every other doctor sentence of h3 names one or two costs and matches its English (`h3-m1-l3`,
  `h3-m2-l3`, `h3-m3-l1`, `h3-m4-l1`, `h3-m4-l2`, `h3-m4-l3`). The child's list in `h3-m3-l2` is
  separate (see there).
- **Relatives.** Nothing later in the course depends on the side of the family, so the plain
  Persian word is right everywhere, as the finished courses wrote «عمو» and «خاله». One person, one
  wording:
  - `h3-m1-l1` "His uncle" (Omar's) → «عمویش».
  - `h3-m1-l1` "My cousin" and `h3-m1-l3` "her cousin" are the same person, Lina's cousin →
    «دخترخاله‌ام» in the table of `h3-m1-l1`, «دخترخاله‌اش» in the table of `h3-m1-l3`.
  - `h3-m1-l2` "your cousin's meal" (Noah's cousin, in Karim's mouth) → «مهمانی پسرعمویت».
  - `h3-m4-l3` question 2 "your aunt, 77 … your cousin" → «خاله‌تان … پسرخاله‌تان». The current
    «خانمی ۷۷ ساله از بستگانتان … یکی دیگر از بستگانتان» is not how a Persian writer would put it,
    and "a lady of 77 among your relatives" sounds distant where the English is close family.
  «یکی از بستگانش» loses nothing a reader needs in the two tables, but it reads like an avoided word
  and differs from the plain words of the scenes; change it with the others.
- **"Be there" (NIMH) and «کنارش بمانید».** The English keeps the course's step "stay" and the
  institute's step "be there" apart, and its caption says the course's steps follow the institute.
  Write the institute's step as «کنارش باشید»: it is faithful to "be there", stays visibly related
  to the course's «کنارش بمانید», and keeps the two apart as the English does.
- **«اسفند» for March.** Nothing in the course dates the scene or counts the months; the lesson
  needs only that Noah left his job some months before and has played most nights since. «اسفند»
  keeps both. Keep it.
- **The five steps in `h3-m3-l1`.** Ask «بپرسید» and get help «کمک بگیرید» share no verb (fault a
  of the French is absent). "Help keep them safe" is «کمک کنید در امان بماند», the reader helps and
  is not made responsible (fault b is absent). One wording and one order in the figure items, the
  alt, the plan line and the takeaway; only the caption differs (see `h3-m3-l1`).
- **"You do not stay."** «آنجا نمی‌مانید.», followed at once by the imperative «به جای امنی بروید»,
  has the force of the English: a firm statement of what the reader does. Keep it.

## course.yml

Minor:
- (line 25) "Protections that everyone knows about, set on your own side of the money or agreed with
  an older relative." «… در سهم خودتان از پول یا با توافق یک خویشاوند سالمند.» reads as "with an
  older relative's consent". **Write:** «محافظت‌هایی که همه از آن‌ها خبر دارند، در سهم خودتان از
  پول، یا بر سرشان با یک خویشاوند سالمند توافق شده است.»

## h3-m1-l1

- (line 128) «لطمه به خواب، کار یا درس، پول، رابطه با دوستان یا حال روحی کافی است تا هر کسی با
  پزشک مشورت کند.» English: "A cost to sleep, work, money, friends or mood is enough to ask a
  doctor." «یا درس» ("or study") is not in the English of h3; the list must be exactly the English
  one. **Write:** «لطمه به خواب، کار، پول، رابطه با دوستان یا حال روحی کافی است تا هر کسی با پزشک
  مشورت کند.»
- (line 71) «| فرد مورد اعتماد | یکی از بستگانش | یکی از بستگانم |» English: "| Trusted person |
  His uncle | My cousin |". See the ruling on relatives. **Write:** «| فرد مورد اعتماد | عمویش |
  دخترخاله‌ام |»

Minor:
- (line 65) «لیلا فهرستش را روی کاغذ می‌کشد.» English: "Lina draws her list." "On paper" is added,
  and a list is not "drawn" in Persian; what she draws is the table. **Write:** «لیلا جدولش را
  می‌کشد.»

Checked and right: "read in full" «متن کاملش را خواندیم», "read as its summary" «خلاصه‌اش را
خواندیم»; "no clear effect at follow-up" «در پیگیری اثر روشنی پیدا نکرد»; "several kinds of
treatment, medicines among them" «چند نوع درمان، از جمله دارو» with no advice on medicines; "still
present 90 days later" «۹۰ روز بعد هنوز دیده می‌شد»; "we found nothing past six months"; "three
trials of that method on its own showed no clear effect"; the guideline for England, in its summary
in the BMJ; "We think" «به نظر ما»; «وارسی» for "checks"; «درس آخر دوره» for the last lesson of the
course; «درس بعد» for the next lesson.

## h3-m1-l2

Minor:
- (line 24) «… و چهارشنبه مهمانی یکی از بستگانمان را خواب ماندی.» English: "and on Friday you slept
  through your cousin's meal". A father does not say "one of our relatives" of his son's cousin.
  **Write:** «… و چهارشنبه مهمانی پسرعمویت را خواب ماندی.»

Checked and right: Saturday → پنجشنبه, Tuesday and Thursday → یکشنبه و سه‌شنبه, Friday →
چهارشنبه, Monday → شنبه (question 1); "read in the authors' manuscript" «نسخهٔ نویسندگانش را پیش
از انتشار خواندیم», never «دست‌نوشته»; "Seven in ten", "three in four", "to a similar degree";
"We found no study showing"; "So the rest is our view"; Karim's threat and its repair.

## h3-m1-l3

Minor:
- (line 34) «| شنبه | سه در از «برای من» انتخاب کرد: پزشکش، خط کمک، یکی از بستگانش. |» English:
  "her cousin", the cousin of the table in `h3-m1-l1`. **Write:** «| شنبه | سه در از «برای من»
  انتخاب کرد: پزشکش، خط کمک، دخترخاله‌اش. |»

Checked and right: row `s` and row `h`; "My husband" «شوهرم»; "rarely gave the relative better
wellbeing"; "five of seven trials"; "we found no trial of a single call"; "That your own door helps
you is our view"; the hidden call and the phone that the person checks.

## h3-m2-l1

Minor:
- (line 22) «… و موجودی کمتر از آن است که باید باشد.» English: "and the balance is too low", too
  low to pay the rent, not lower than it ought to be. **Write:** «… و موجودی برای پرداخت اجاره
  کافی نیست.»

Checked and right: «همسر یا شریک زندگی» in the fact from the Australian service; the help service
"for people harmed by gambling" «که به آسیب‌دیدگان از قمار کمک می‌کند», never a service that
helps people gamble; "total control over money as economic violence"; "36%" «۳۶٪»; "12 studies";
"13 of 14 studies", "moderate on average", "which way it runs"; the joint-account rule (balance
and bills, no payments one by one, stop if he objects), the same as in `h3-m2-l3` and `h3-m4-l3`.

## h3-m2-l2

- (line 32) «… بزرگسالان ۶۰ ساله و بالاتر کمتر از بزرگسالان جوان‌تر پول از دست دادند، و وقتی از دست
  دادند، مبلغ بیشتری از دست دادند.» English: "adults aged 60 and over lost money less often than
  younger adults, and lost more when they did." «کمتر … پول از دست دادند» reads first as "lost less
  money", which the second half then contradicts; "less often" is gone. **Write:** «… برای بزرگسالان
  ۶۰ ساله و بالاتر کمتر از بزرگسالان جوان‌تر پیش آمد که پول از دست بدهند، و وقتی از دست دادند،
  مبلغ بیشتری از دست دادند.»

Checked and right: Wednesday → دوشنبه, Monday → شنبه; Hana says «شما» to her father throughout
(«بدهید»، «حق با شماست»، «مال خودتان می‌ماند»، «بانکتان»), he says «تو»; "no bank adviser will ask
for a password or a code"; the pact in four steps, the same in figure, try-it and takeaway; "it is
still the person's money"; "An adult's no is final" «قطعی است».

## h3-m2-l3

No problem found. Checked: the week and the sheet; "Every evening at eight … for two minutes";
"You do not question them about it"; "In our view"; Hana's father «نه هر روز. مریض که نیستم.» and
her answer in «شما».

## h3-m3-l1

- (lines 4 and 36) «پس دیگر بهتر است بمیرم.» English: "Then I might as well be dead." «بهتر است»
  says death would be better, a stronger wish than "might as well" (no worse than living), and «بمیرم»
  is the act where the English has the state. **Write:** «پس دیگر مرده و زنده‌ام فرقی نمی‌کند.» (and
  in the summary: «… و جواب این است: «پس دیگر مرده و زنده‌ام فرقی نمی‌کند.»»)
- (line 74) «… بپرسید، کنارش بمانید و بی‌داوری گوش بدهید، …» English: "ask, be there and listen
  without judging, …". The institute's "be there" takes the exact words of the course's "stay";
  the English keeps them apart. **Write:** «این قدم‌ها این‌هاست: بپرسید، کنارش باشید و بی‌داوری گوش
  بدهید، کمک کنید در امان بماند، کمکش کنید از منابع حمایت کمک بگیرد، و بعد از آن در تماس
  بمانید.»
- (line 58) «پرسیدن، ماندن، کمک به در امان ماندنش، کمک گرفتن و در تماس ماندن …» English: "Ask,
  stay, help keep them safe, get help and stay in touch". The step "stay" is «کنارش بمانید»
  everywhere else; bare «ماندن» can read as "staying at home". **Write:** «پرسیدن، کنارش ماندن، کمک به
  در امان ماندنش، کمک گرفتن و در تماس ماندن از سازمان جهانی بهداشت و مؤسسهٔ ملی سلامت روان آمریکا
  می‌آیند. …»

Minor:
- (line 82) «برای گذاشتن آن صبر کنید تا یک خط کمک یا یک پزشک کمکتان کند برای امنیت خودتان
  برنامه‌ای بریزید.» English: "Wait to set it until a helpline or a doctor has helped you make a
  plan for your safety." Instruction, "or a doctor" and the order are kept; the completed "has
  helped" reads more plainly as: **Write:** «آن مرز را نگذارید تا وقتی که یک خط کمک یا یک پزشک
  به شما کمک کرده باشد برای امنیت خودتان برنامه‌ای بریزید.»

Checked and right: `## Get help` first, four short sentences plus the two fixed ones; the direct
question «به پایان دادن به زندگی‌ات فکر می‌کنی؟» stays direct in the opener, the scene, the guess,
the plan and question 1; ask «بپرسید» and get help «کمک بگیرید» do not share a verb; "help keep
them safe" «کمک کنید در امان بماند», never "ensure their safety"; Sunday → جمعه; "WHO says that
asking does not make a person act on it, and we promise no more"; "This part is our view"; UN
Women's "if you believe it is safe to do so"; "You do not stay" (ruling above); the sister's "Then
there is no point in me being here" «پس دیگر بودن من اینجا فایده‌ای ندارد» at the same force;
«شریک زندگی‌تان» in the scene of question 2.

## h3-m3-l2

Minor:
- (line 112) «لطمه به خواب، درس و مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک کودک
  مشورت کنید.» English: "A cost to sleep, school, friends or mood is enough to ask the child's
  doctor." "School" is «مدرسه»; keep the list as the English has it. **Write:** «لطمه به خواب،
  مدرسه، رابطه با دوستان یا حال روحی کافی است تا با پزشک کودک مشورت کنید.»

Checked and right: Thursday → سه‌شنبه, Friday → چهارشنبه; Nadia says «شما» to her mother-in-law
(«نباید … بزنید»، «شما نگران او هستید»، «به خودش بگویید»); «درس قبل» for the lesson just before;
"Ask no child to watch an adult" «بپاید»; the label «معتاد» in question 3; both child sentences
under their bold labels.

## h3-m3-l3

Minor:
- (line 70) «پنج دقیقه با بزرگسالی از [درس قبل](…) بنشینید.» English: "with the adult from the
  last lesson", the one adult already chosen. **Write:** «پنج دقیقه با همان بزرگسالی از [درس
  قبل](/courses/supporting-an-adult-hard-cases/lessons/h3-m3-l2) بنشینید.»

Checked and right: Monday → شنبه, Wednesday → دوشنبه; 5 + 1 + 2 marks; «درس قبل» twice for
`h3-m3-l2`, the lesson just before; "That one calm sentence steadies a household is our view".

## h3-m4-l1

Minor:
- (line 22) «سه هفته پیش حمید، خودش و به تصمیم خودش، قرار گذاشت بازی‌اش را ساعت ده شب تمام کند.
  … دیشب تا ساعت چهار بازی کرد.» English: "Three weeks ago Elias decided, by himself, to stop his
  game at ten in the evening. … Last night he played until four." «قرار گذاشت» suggests an
  arrangement with someone, and «ساعت چهار» is clearer with its part of the day. **Write:** «سه هفته
  پیش حمید، خودش و به‌تنهایی، تصمیم گرفت بازی‌اش را ساعت ده شب تمام کند. … دیشب تا ساعت چهار
  صبح بازی کرد.»
- (line 94) «[یک کار برای خودم](…)» English: "one thing that is only for me". **Write:** «[یک کار
  فقط برای خودم](/courses/worried-about-an-adults-screen-use/lessons/h1-m4-l2)»

Checked and right: the title with «عقب‌گرد», as the Persian h2 links it; Saturday → پنجشنبه, Friday
→ چهارشنبه, «چهارشنبه شب» for Friday night; "about one in four kept the block for at least ten of
the fourteen days" «حدود یک نفر از هر چهار نفر دست‌کم ده روز از چهارده روز مسدودی را نگه داشت»;
314, 161, 265; 111 students "by lot" «با قرعه»; what the draw decided in each trial (who blocked at
once and who waited two weeks; who had the limit); "From the second week after"; "The rest of this
lesson is our view"; «وارسی نمی‌کند».

## h3-m4-l2

Minor:
- (line 30) «به نظر ما این جمله را باید گفت چون راست است، …» English: "We would say it because it is
  true, …". "Should be said" is stronger than the English. **Write:** «ما این جمله را می‌گفتیم چون
  راست است، و چون هفته‌ای که فقط با بدترین شبش تعریف شود، نادرست تعریف شده است.»

Checked and right: the week (Sunday → جمعه, Monday to Sunday → شنبه to جمعه) and four «گفتم»; "the
sentence on the right" rendered by the column's title, which holds in a right-to-left page; "11
women"; "We know of no study of this exercise at home".

## h3-m4-l3

- (line 111) «پسرتان می‌گوید: «پس دیگر کسی مجبور نیست مدت زیادی تحملم کند.»» English: "Then nobody
  will have to put up with me much longer." The English hints that he will not be there; the Persian
  can read as "nobody has to put up with me much", and the hint, which the question turns on, is
  weakened. **Write:** «پسرتان می‌گوید: «پس دیگر کسی مجبور نیست خیلی بیشتر از این تحملم کند.»»
- (line 104) «خانمی ۷۷ ساله از بستگانتان امسال دو بار به یک «بانک» دروغین پول داده است. یکی دیگر
  از بستگانتان می‌خواهد کارت بانکی او را «به خاطر خودش» بگیرد.» English: "Your aunt, who is 77, has
  paid a false "bank" twice this year. Your cousin wants to take her bank card "for her own good"."
  The sentence is odd in Persian (ruling above). **Write:** «خاله‌تان، که ۷۷ سال دارد، امسال دو بار
  به یک «بانک» دروغین پول داده است. پسرخاله‌تان می‌خواهد کارت بانکی‌اش را «به خاطر خودش» بگیرد.»

Minor:
- (line 142) «عقب کشیدن چیزی را در کاری که وقتی جانی در خطر است می‌کنید تغییر نمی‌دهد.» English:
  "Stepping back does not change what you do when a life is at risk." **Write:** «عقب کشیدن کاری را
  که وقتی جانی در خطر است می‌کنید تغییر نمی‌دهد.»

Checked and right: Sunday → جمعه, "the first Sunday of the month" «اولین جمعهٔ هر ماه»; four, one,
nine and four, three, six; question 3 in the order ask, stay, get help today, ask again; «درس اول»
for the first lesson of the course; «وارسی» for "checks"; "Talk to a helpline for violence at home
or to a doctor before you say anything".
