# h1: fa fixes after language check, round 1

Applied from `_language-fa-r1.md`, including the rulings on the translator's questions, and the
decision that came after it: "partner" is never turned into a spouse (see below). The fixed sentences
under `## Get help` were not touched (only the lesson's own sentence above them changed, in m1-l1 and
m4-l1). The help block that opens h1-m1-l2 stays first and is unchanged. The direct question
«به پایان دادن به زندگی‌ات فکر می‌کنی؟» is unchanged in its three places. The fear lines at the top of
`## Try it` were not touched. Line numbers did not move: every edit replaced text within its line.

`node scripts/check.mjs --course h1 --translations`: 0 errors, 0 warnings (all languages; 5 notes on
English source cards). Caption of the m1-l2 figure: 179 characters; label «همسر یا شریک زندگی‌تان
کنترلتان می‌کند؟»: 39.

## Applied (safety sentences first)

- h1-m1-l1: Get help (127) as written, «همسر یا شریک زندگی‌ای که کارهای شما را وارسی یا کنترل
  می‌کند»; Minor (105) «گوشی‌اش روی میز است و قفل نیست»; scenes 12 and 22 «شریک زندگی‌اش» (below).
- h1-m1-l2: control paragraph (70) as written, WHO "partner violence" now «خشونت از سوی همسر یا
  شریک زندگی»; alt (43); label (50); figure caption (44) as written; loan (76); question 3 (114) and
  its explanation (119) as written; Minors (62) «پژوهشگر یا متخصص بالینی», (68) police sentence,
  (110) «چه چیزهایی برای زندگی کردن دارد»; scene option (101) «شریک زندگی‌ای که …».
- h1-m1-l3: (89) «ننویسید آن فرد چند ساعت پای صفحه‌نمایش بود، و هیچ شمارش و داوری‌ای هم دربارهٔ او
  ننویسید.»; Minor (72) «در یک لحظهٔ آرام» removed.
- course.yml: Minor (10) «چه کسی می‌تواند آن را تشخیص بدهد».
- h1-m2-l1: Minor (39) «یک هفته تنهایی»; scene (24) «به شریک زندگی‌اش».
- h1-m2-l2: Minors (4, 5, 30) «تشخیص بدهد», (26) «مختل». Also, not named by the checker, the same
  fault in the first sentence of the summary (4): «نمی‌تواند چنین تشخیصی را ارزیابی کند» became
  «نمی‌تواند چنین تشخیصی بدهد» ("Nobody at a family table can assess one"), so that the summary does not
  keep the reading the checker removed from the second.
- h1-m2-l3: «یک چیز را که در این برنامه دوست داری، نشانم می‌دهی؟» in both places (63, 72); right
  answer of question 3 (93) as written; Minor (92) «خوشم می‌آید که …».
- h1-m3-l1: (69) the NSW body (below); Minors (71) «بی‌مراقبت», (73) «این کار را از دست بدهد»;
  question 3 (109, 112, 114), below.
- h1-m3-l2: CRAFT sentence (53) as written, English name once; Minor (39) «بی‌هزینه».
- h1-m3-l3: model invitation (28) «می‌آیی سالادش را درست کنی؟»; Minor (50) «آزمایش» twice; question 2
  (88, 90, 93), below.
- h1-m4-l1: Get help (119) as written; review fact (30) «همسران و شریک‌های زندگی»; Minors (28) «خواهر،
  پدر یا مادر، یا دوست», (49) «اگر» first.
- h1-m4-l3: Minor (75) «جملهٔ آغازین»; question 3 (114), below.

**h1-m3-l1, line 69.** Neither the checker's «سرویس کمک برای مشکلات قمار» nor the old «خدمات کمک به
قمار» was kept. Written: «GambleAware، سرویس دولت ایالت نیو ساوت ولز در استرالیا برای کمک به کسانی که
از قمار آسیب دیده‌اند، برای خویشاوندان کسی که قمار می‌کند مطلب می‌نویسد.» It names the service as
helping people harmed by gambling, and gives its official English name (from the source card) once,
as the brief's rule on bodies asks. The English sentence has no name. This is the only place the body
is named in prose: the explanation at 107 says «توصیهٔ درس».

## "Partner" (the decision after the check)

(a) Rules, safety sentences, facts and the lesson's own `## Get help` text: «همسر یا شریک زندگی».
- h1-m1-l1:127; h1-m1-l2:43, 50, 70 (three times, then «او»), 76, 114, 119; h1-m3-l1:114 (the last
  sentence of the explanation is a safety sentence: «اگر از واکنش همسر یا شریک زندگی‌تان … می‌ترسید»);
  h1-m4-l1:30 («همسران و شریک‌های زندگی»), 119.
- Already right before this round, unchanged: course.yml:4; h1-m1-l2:4, 12 (help block), 123;
  h1-m3-l1:69; h1-m4-l3:12, 143.
- h1-m4-l1:28 keeps «همسر یا شریک عاطفی‌شان», as the checker accepted: the 2025 study is about
  "adults in romantic relationships", not all of whom share a life, so «شریک عاطفی» is the closer term
  there; it still names both, and states no marriage.

(b) Scenes and situations: «شریک زندگی», never «همسر», the same in every lesson. «شریک زندگی» also
covers a spouse, so a married reader is not left out of the situations addressed to "you".
- h1-m1-l1:12, 22 (Lina's partner Behzad); h1-m1-l2:101 (option); h1-m2-l1:24 (Sara's partner);
  h1-m3-l1:109, 112; h1-m3-l3:88, 90, 93; h1-m4-l3:114.
- No «همسر» is left in the course except inside «همسر یا شریک زندگی/عاطفی» and «همسران و شریک‌های
  زندگی». No «شریک» alone. No other person changed.

## May jar

- h1-m1-l1:12 and 22: Lina and Behzad share a bed and a breakfast table as «شریک زندگی». For some
  readers in Iran or Afghanistan this states an unmarried couple living together, which may surprise.
  Kept: the English does not say they are married, and they return in the next courses.
- h1-m2-l1:24: Sara has told her «شریک زندگی». Reads naturally; same note, milder.
- The situations addressed to the reader (m1-l2:101, m3-l1:109, m3-l3:88, m4-l3:114) read naturally
  with «شریک زندگی‌تان».

## Not applied, and why

- Question 4, «نگرانی دیرپا» for «نگرانی آهسته»: a suggestion with no **Write:** and "not a fail as it
  stands"; changing it means 14 places across course.yml and m1-l2 for a term the lesson defines where
  it first appears. Left for the owner to decide.
- Nothing marked **Write:** or Minor was refused for format reasons.
