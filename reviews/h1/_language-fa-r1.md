# h1: language check fa, round 1

I compared every lesson and `course.yml` with the English source, beside `docs/standard.md`,
`docs/help-wording.md`, the translation section of `docs/format.md`, the site's `messages/fa.json`,
and the p1 Persian translation with its two language reviews.
`node scripts/check.mjs --course h1 --translations` reports 0 errors and 0 warnings, and no line
about `fa` (only the 5 `card.abstract-cited` notes of the English lessons).

What is right everywhere:

- **Help first (a).** `h1-m1-l2` opens with `## Get help` before `## Your guess`, as in English.
  The block is complete: the direct question, the safe place, control by a partner, "you may call
  even when you are not sure", then the two fixed sentences.
- **Fixed sentences (b).** Checked byte for byte against `docs/help-wording.md`: the danger sentence
  and the row `h` sentence stand in all 12 lessons, and the row `s` sentence stands in exactly
  `h1-m4-l1`, `h1-m4-l2` and `h1-m4-l3`. No placeholder is left.
- **Fear lines (c).** Every English fear line at the top of `## Try it` is translated completely
  (m1-l1, m1-l2, m1-l3, m2-l3, m3-l1, m3-l2, m3-l3, m4-l1, m4-l2). Where the English repeats a
  phrase, the Persian repeats it too: «اگر از آن فرد می‌ترسید» (m1-l2, m3-l1, m3-l2), «اگر
  می‌ترسید آن فرد با پیدا کردن … چه کند، آن را ننویسید» (m1-l1, m1-l3), «اول برای خودتان کمک
  بگیرید، با [کاغذتان]» (m3-l3, m4-l2).
- **The adult decides (d).** No sentence softens it: «او خودش برای خودش تصمیم می‌گیرد»، «تصمیم با
  خود اوست»، «"نه"ی یک بزرگسال قطعی است». Control is named as control in every place, and as
  "help today" for the reader. One problem remains: in several rules "partner" became «همسر»
  only, which leaves out a reader who is not married (see the questions at the end).
- **The direct question (e).** «به پایان دادن به زندگی‌ات فکر می‌کنی؟» stands three times in
  m1-l2 (Get help, Dani's call, the `Then` line), the same each time. It is direct, it uses تو
  as a person speaks to a friend, and it is not softened. The reported forms («مستقیم می‌پرسم آیا
  به پایان دادن به زندگی‌اش فکر می‌کند») keep the same words.
- **Facts.** Every number, year, body, footnote mark, link, figure value and `at`, option order and
  `[x]` matches the English. "Was linked with", "read as its abstract", "we found no study" and
  "our view" survive in every place. The one "we would" (m4-l1) is «پیشنهاد ما این است که …
  شروع کنید», our view in the present.
- **Writing.** No ي or ك, no ۀ or ه‌ی (the ezafe is هٔ, as in p1), Persian digits with ٬ for
  thousands and `:` in clock times as in p1, «» quotes, ، and ؟, correct half-spaces, no
  exclamation mark, no dash, no stray English. No Latin or Arabic text of another translation and
  no half-applied replacement reached any file (searched for Latin words outside keys and links,
  Arabic-only letters and words, doubled words, and the English names in Persian letters). The
  names are the same person in every lesson: لیلا and بهزاد, دانیال and سامان, سارا, آرش and
  خاله پروین, مهین and کیان, نیلوفر. Site terms match `fa.json`: «کمک بگیرید»، «ادامه، تغییر یا
  کنار گذاشتن», the notice-sheet columns, and «شروع گفت‌وگو» (the title of the pocket aid).

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| h1-m1-l1 | fail | Get help: "a partner who checks or controls you" became «همسری» only |
| h1-m1-l2 | fail | Control rules say «همسر» only, including the WHO "partner violence"; figure caption is clumsy |
| h1-m1-l3 | fail | «هیچ ساعت … ننویسید» contradicts the "Day and time" column |
| h1-m2-l1 | pass | Minor only |
| h1-m2-l2 | pass | Minor only |
| h1-m2-l3 | fail | «یک چیز را که در این دوست داری» has no noun; the right answer of question 3 reads as "maybe there is a place" |
| h1-m3-l1 | fail | «خدمات کمک به قمار» reads as a service that helps people gamble |
| h1-m3-l2 | pass | Minor only (CRAFT, see the questions) |
| h1-m3-l3 | fail | The model invitation «سالادش را تو درست می‌کنی؟» reads as a task given, not an invitation |
| h1-m4-l1 | fail | Get help: «همسری که شما را وارسی یا کنترل می‌کند»; "partners" in a review became «همسران» |
| h1-m4-l2 | pass | None |
| h1-m4-l3 | pass | Minor only |

## course.yml

- Minor: (line 10) "بگویید کدام مشکل‌های صفحه‌نمایش تشخیص پزشکی‌اند، و چه کسی می‌تواند چنین تشخیصی را ارزیابی کند". «تشخیص را ارزیابی کردن» reads as judging a diagnosis already made. **Write:** «بگویید کدام مشکل‌های صفحه‌نمایش تشخیص پزشکی‌اند، و چه کسی می‌تواند آن را تشخیص بدهد» The same change in h1-m2-l2 (lines 4, 5, 30).

## h1-m1-l1

- (line 127) "اگر روی برگه‌تان حرفی از مردن، یک تهدید، خشونت، یا همسری که شما را وارسی یا کنترل می‌کند آمده است، منتظر پایان دوره نمانید." English: "If your page holds talk of dying, a threat, violence, or a partner who checks or controls you, do not wait for the end of the course." This is a safety rule, and «همسر» leaves out a partner the reader is not married to. «کسی را وارسی کردن» is also not said in Persian. **Write:** «اگر روی برگه‌تان حرفی از مردن، تهدید یا خشونت آمده است، یا از همسر یا شریک زندگی‌ای که کارهای شما را وارسی یا کنترل می‌کند، منتظر پایان دوره نمانید.»
- Minor: (line 105) "گوشی‌اش با قفلِ باز روی میز افتاده است". «با قفلِ باز» is not how Persian says "unlocked". **Write:** «آن فرد خواب است، و گوشی‌اش روی میز است و قفل نیست. چه می‌کنید؟»

## h1-m1-l2

- (line 70) "یکی از آن‌ها همسری است که همیشه می‌پاید … سازمان جهانی بهداشت رفتارهای کنترل‌گرانهٔ همسر را جزو خشونت از سوی همسر می‌شمارد. … دلیلی که همسرتان می‌آورد …". English: "One is a partner who monitors … WHO counts controlling behaviours by a partner as partner violence. … The reason your partner gives …". The paragraph opens with «همسر یا شریک زندگی» and then narrows to «همسر» four times; WHO's "partner violence" covers partners who are not married, so the Persian states the WHO definition more narrowly than it is. The subject of «نشانه‌های دیگر … است» is also too long for its verb. **Write:** «کنترل از سوی همسر یا شریک زندگی هم در همین دسته است. نهاد زنان سازمان ملل نشانه‌های آزار در رابطه را فهرست می‌کند. یکی از آن‌ها همسر یا شریک زندگی‌ای است که همیشه می‌پاید کجا هستید و با چه کسی هستید، یا رمزهای عبورتان را می‌خواهد. نشانه‌های دیگر این‌هاست: دور نگه داشتن شما از دوستان، خانواده یا کار، و کنترل اینکه پولتان را چطور خرج می‌کنید.[^unwomen-2026-signs-relationship-abuse] سازمان جهانی بهداشت چنین رفتارهای کنترل‌گرانه‌ای را جزو خشونت از سوی همسر یا شریک زندگی می‌شمارد.[^who-2026-violence-against-women] اگر با شما چنین رفتاری می‌شود، برای خودتان کمک بگیرید. دلیلی که او می‌آورد، حتی نگرانی دربارهٔ استفادهٔ خودِ شما از گوشی، چیزی را در ماهیت این کار عوض نمی‌کند.»
- (line 43) "چهار پرسش دربارهٔ مردن، خشونت، کنترل از سوی همسر و بدهی به نام شما." English: "control by a partner". **Write:** «پنج گام پشت سر هم. چهار پرسش دربارهٔ مردن، خشونت، کنترل از سوی همسر یا شریک زندگی، و بدهی به نام شما. بعد از چهار بار «نه»، نگرانی از نوع آهسته است.»
- (line 50) "همسر یا شریکتان کنترلتان می‌کند؟" «شریک» alone first reads as a business partner. **Write:** «همسر یا شریک زندگی‌تان کنترلتان می‌کند؟»
- (line 44) "کودک، یا بزرگسالی که از پس خود برنمی‌آید، اگر بی‌مراقب رها شده باشد هم کمکِ همین امروز است." English: "A child, or an adult who cannot manage alone, left without care is help today too." «بی‌مراقب» is not a usual word, and «هم» after the condition makes the sentence hard to follow in a safety caption. **Write:** «یک «بله» برای کمکِ همین امروز کافی است. اگر مطمئن نیستید، «بله» حساب کنید. کودک یا بزرگسالی هم که از پس کارهای خودش برنمی‌آید، اگر بی‌مراقبت مانده باشد، کمکِ همین امروز لازم دارد.»
- (line 76) "اگر وام را همسری گرفته است که از او می‌ترسید". English: "If it was a partner you fear". **Write:** «اگر وام را همسر یا شریک زندگی‌ای گرفته است که از او می‌ترسید، پیش از آنکه آن را گزارش کنید یا حرفش را پیش بکشید، با یک خط کمک برای خشونت خانگی تماس بگیرید.»
- (lines 114, 119) "همسرتان پیام‌هایتان را می‌خواند …" and "اینکه همسری همیشه بپاید طرف مقابلش کجاست …". English: "Your partner reads your messages …", "Monitoring where a partner is …". This is the question that teaches a reader to recognise control, so it must fit a reader who is not married. **Write:** (114) «همسر یا شریک زندگی‌تان پیام‌هایتان را می‌خواند و می‌خواهد هر ساعت بداند کجا هستید. می‌گوید این کار را می‌کند چون استفادهٔ شما از گوشی نگرانش کرده است. این در کدام دسته است؟» (119) «اینکه همسر یا شریک زندگی کسی همیشه بپاید او کجاست و با چه کسی است، در فهرست نشانه‌های آزار در رابطهٔ نهاد زنان سازمان ملل آمده است.[^unwomen-2026-signs-relationship-abuse] دلیلی که می‌آورد این را عوض نمی‌کند. برای خودتان کمک بگیرید، مثلاً از یک خط کمک برای خشونت خانگی.»
- Minor: (line 62) "در آن پژوهش‌ها کسانی که می‌پرسیدند پژوهشگر و درمانگر بودند". "Clinicians" is wider than «درمانگر» (therapist). **Write:** «در آن پژوهش‌ها کسانی که می‌پرسیدند پژوهشگر یا متخصص بالینی بودند، نه دوست.»
- Minor: (line 68) "اگر جانتان در خطر است، و فکر می‌کنید این کار بی‌خطر است، با پلیس تماس بگیرید." «این کار» comes before the act it names. **Write:** «اگر جانتان در خطر است، با پلیس تماس بگیرید، به شرط آنکه فکر کنید تماس گرفتن برایتان خطری ندارد.»
- Minor: (line 110) "و برای چه چیزهایی باید زندگی کند". «باید» turns "all that she has to live for" into a duty. **Write:** «به او می‌گویم خانواده چقدر دوستش دارد، و چه چیزهایی برای زندگی کردن دارد.»

## h1-m1-l3

- (line 89) "هیچ ساعت، هیچ شمارش و هیچ داوری‌ای دربارهٔ آن فرد ننویسید." English: "Write no hours, no counts and no judgements about the other person." In English "hours" means time spent on a screen. In Persian «ساعت» is also the clock time, and the page has a column «روز و ساعت», so the reader is told not to fill in a column the lesson asks for. **Write:** «ننویسید آن فرد چند ساعت پای صفحه‌نمایش بود، و هیچ شمارش و داوری‌ای هم دربارهٔ او ننویسید.»
- Minor: (line 72) "روز، در یک لحظهٔ آرام، یک بار به بهزاد می‌گوید". "In a calm moment" is not in the English ("In daylight she tells Omar once"). **Write:** «روز، یک بار به بهزاد می‌گوید: …»

## h1-m2-l1

- Minor: (line 39) "یک هفتهٔ تنها". A week cannot be «تنها». **Write:** «بیکاری، یک دعوا، یک هفته تنهایی.»
- Minor: (line 24) "به همسرش". English: "to her partner". In a scene «همسر» is natural Persian and changes nothing that the lesson teaches; leave it (see question 1).

## h1-m2-l2

- Minor: (lines 4, 5, 30) "چه کسی می‌تواند چنین تشخیصی را ارزیابی کند" / "یک تشخیص را ارزیابی کند" / "چه کسی می‌تواند آن را ارزیابی کند". As in course.yml. **Write:** (4) «… و اینکه چه کسی می‌تواند بقیه را تشخیص بدهد.» (5) «در یک جمله بگویید چه می‌بینید، بدون برچسب، و بگویید چه کسی می‌تواند تشخیص بدهد.» (30) «### چه کسی می‌تواند تشخیص بدهد»
- Minor: (line 26) "کنترل بر بازی کردن ضعیف شده است." "Impaired" is «مختل». **Write:** «کنترل بر بازی کردن مختل شده است.»

## h1-m2-l3

- (lines 63, 72) "یک چیز را که در این دوست داری، نشانم می‌دهی؟" English: "Will you show me one thing you like in this?" «در این» has no noun after it and does not stand in written Persian. This is the sentence the reader says five times. **Write:** «یک چیز را که در این برنامه دوست داری، نشانم می‌دهی؟»
- (line 93) "جملهٔ خود او را، و کنارش: «شاید جایی هم هست که کسی دربارهٔ کار نمی‌پرسد.»" English: "Maybe also a place where nobody asks about work." The line adds to the guess "It may give them ___", but the Persian reads as "maybe there is also a place". **Write:** «جملهٔ خود او را، و کنارش: «شاید جایی هم به او می‌دهد که کسی دربارهٔ کار نمی‌پرسد.»»
- Minor: (line 92) "دوست دارم که آنجا هیچ‌کس نمی‌داند کارم را از دست داده‌ام." **Write:** «خوشم می‌آید که آنجا هیچ‌کس نمی‌داند کارم را از دست داده‌ام.»

## h1-m3-l1

- (line 69) "خدمات کمک به قمارِ دولت ایالت نیو ساوت ولز در استرالیا". English: "The gambling help service of the New South Wales Government". «کمک به قمار» reads as help to gamble, the opposite of the body's work. **Write:** «سرویس کمک برای مشکلات قمارِ دولت ایالت نیو ساوت ولز در استرالیا برای خویشاوندان کسی که قمار می‌کند مطلب می‌نویسد.»
- Minor: (line 71) "اگر کودکی بی‌مراقب مانده است". **Write:** «اگر کودکی بی‌مراقبت مانده است، یا کسی امشب در خطر است، بی‌درنگ با [کاغذتان](/courses/worried-about-an-adults-screen-use/lessons/h1-m1-l2) دست به کار شوید.»
- Minor: (line 73) "«می‌ترسم این کار را هم از دست بدهد.»" «هم» says that Leo lost a job before; the English does not. **Write:** «می‌ترسم این کار را از دست بدهد.»

## h1-m3-l2

- Minor: (line 39) "یک «شاید»ِ آزاد را به بدهی تبدیل می‌کند". «آزاد» does not say "free of cost". **Write:** ««می‌دانستم نمی‌آیی» یک «شاید»ِ بی‌هزینه را به بدهی تبدیل می‌کند، …»
- Minor: (line 53) "برنامه‌ای از حوزهٔ درمان الکل و مواد است". «درمان الکل» reads as treating alcohol. For the English name, see question 5. **Write:** «… برنامه‌ای از حوزهٔ درمان مصرف الکل و مواد مخدر است.»

## h1-m3-l3

- (line 28) "«ساعت هفت کوکو سبزی درست می‌کنم. سالادش را تو درست می‌کنی؟»" English: "Flatbread at seven. Want to make the salad?" This is the lesson's model of an invitation that is easy to refuse. «سالادش را تو درست می‌کنی؟» reads as handing him a task. **Write:** «چهارشنبه، ۱۸:۳۰: «ساعت هفت کوکو سبزی درست می‌کنم. می‌آیی سالادش را درست کنی؟»»
- Minor: (line 50) "پژوهشگران ۶۴۲ آزمون از چنین برنامه‌هایی را با هم ترکیب کردند … بیشتر آن آزمون‌ها". «آزمون» first reads as an exam, as the p1 review noted. **Write:** «در یک مرور، پژوهشگران ۶۴۲ آزمایش دربارهٔ چنین برنامه‌هایی را با هم ترکیب کردند.» and «… و بیشتر آن آزمایش‌ها دربارهٔ کارهای مربوط به سلامت، مثل رژیم غذایی و ورزش، بودند.»

## h1-m4-l1

- (line 119) "اگر آنچه می‌گویید ترس از آن فرد، تهدید، خشونت، یا همسری که شما را وارسی یا کنترل می‌کند در خود دارد، …". English: "… or a partner who checks or controls you, seek help for yourself today." Same problem as h1-m1-l1. **Write:** «اگر در آنچه می‌گویید ترس از آن فرد، تهدید یا خشونت هست، یا همسر یا شریک زندگی‌ای که کارهای شما را وارسی یا کنترل می‌کند، همین امروز برای خودتان کمک بگیرید.»
- (line 30) "و بزرگ‌ترین گروه همسران بودند." English: "and partners were the largest group." A fact about a review: the partners in those trials were not all married. **Write:** «بیشتر آن‌ها در ایالات متحده و بیشتر با زنان انجام شده بودند، و بزرگ‌ترین گروه همسران و شریک‌های زندگی بودند.»
- Minor: (line 28) "دربارهٔ خواهر یا برادر، پدر یا مادر یا دوست، هیچ پژوهشی پیدا نکردیم." English: "For a sister, a parent or a friend we found none." "Brother" is added. **Write:** «دربارهٔ خواهر، پدر یا مادر، یا دوست، هیچ پژوهشی پیدا نکردیم.»
- Minor: (line 49) "ترس این صحنه را عوض می‌کرد. اگر لیلا از بهزاد می‌ترسید، …". Before the «اگر», the first sentence reads as "fear was changing this scene". **Write:** «اگر لیلا از بهزاد می‌ترسید، این صحنه فرق می‌کرد: «جدا شو» به مسئلهٔ امنیت او تبدیل می‌شد، و [درس «آنچه صبر برنمی‌دارد»](/courses/worried-about-an-adults-screen-use/lessons/h1-m1-l2) مقدم بود.»

## h1-m4-l3

- Minor: (line 75) "یک جملهٔ آغاز بدون سرزنش". **Write:** «یک جملهٔ آغازین بدون سرزنش»

## Translator's questions

1. **"Partner".** The English says "partner" on 28 lines. The Persian says «همسر یا شریک زندگی» (or
   «شریک عاطفی» for the 2025 study) in course.yml:4, m1-l2:4, 12, 70 (first sentence), 123,
   m3-l1:69, m4-l1:28, m4-l3:12 and 143. It says only «همسر» in:
   - **Rules and facts, change them:** m1-l1:127; m1-l2:43, 50 («همسر یا شریکتان»), 70 (four
     times), 76, 114, 119; m4-l1:30, 119. Written above.
   - **Scenes, «همسر» may stay:** m1-l1:12 and 22 (Lina and Omar share a bed and a breakfast
     table; for an Iranian or Afghan reader they are married), m1-l2:101 (an option), m2-l1:24
     (Sara's partner, a passer-by), m3-l1:109, 112 and 114, m3-l3:88, 90 and 93, m4-l3:114
     (situations about the reader's own acts, not about control).

   «همسر یا شریک زندگی» is the wording to keep: it is already the translator's own, it is used
   by Persian-language services for violence at home, and it does not sound foreign. Write
   «شریک زندگی», never «شریک» alone (a business partner). After the first mention in a
   paragraph, «او» is enough. No other person changed gender, age or relationship. «خاله» and
   «عمو» choose a side of the family that the English leaves open, which is normal in Persian
   and changes nothing. The one widening is «خواهر یا برادر» in m4-l1:28 (Minor above).

2. **The week.** Consistent. The mapping Monday → شنبه … Sunday → جمعه holds in every lesson,
   table, figure and question: m1-l1 (یکشنبه ۱:۱۰، دوشنبه، پنجشنبه بازار، جمعه in question 3),
   m1-l3 (شنبه to سه‌شنبه), m2-l3, m3-l2, m3-l3 (جمعه شب plan, چهارشنبه، دوشنبه، سه‌شنبه;
   «شنبهٔ بعد» for "next Monday"), m4-l1, m4-l2 (timeline and question 1: شنبه، سه‌شنبه و
   جمعه), m4-l3 («آن یکشنبه شب»، سه‌شنبه، پنجشنبه، جمعه). One deliberate exception: the family
   meal on "Friday" in m2-l1 became «پنجشنبه شب», the usual night for a family dinner. No other
   line refers to that day, so nothing breaks. No right answer depends on a day; m4-l2 question 3
   says «روزهای کاری», which fits the Iranian week.

3. **Local foods and objects.** Nothing depends on them. «سوپ عدس» (m3-l2) is only the scene; the
   guess option says «سوپ», and the rule quotes «ساعت هفت آشپزی می‌کنم». «کوکو سبزی» (m3-l3)
   replaces "flatbread" in the table and in «کوکو را پخت», consistently. «فلاسک چای» (m3-l2
   question 2) is not in the explanation, which speaks of place and time only. «مودم» for the
   router is what Iranian homes call it, and it is the same in the table, the figure, the text,
   the `If` line and m3-l2.

4. **«نگرانی آهسته».** It is used the same in course.yml and in every lesson, and m1-l2 defines it
   where it first appears («دردناک است، اما به شما فرصت فکر کردن می‌دهد»), so a reader is not
   lost. Still, «آهسته» describes a pace or a voice, and «نگرانی آهسته» sounds coined. I suggest
   «نگرانیِ دیرپا» (a worry that has lasted and leaves time), set against «کمکِ همین امروز»:
   «تا امشب، نگرانی دانیال از نوع دیرپا بود.» If it is changed, change it everywhere at once
   (course.yml:4, 7, 17; m1-l2:5, 32, 36, 43, 55, 80, 86, 115, 117, 123). Not a fail as it stands.

5. **CRAFT.** The Persian gives the gloss «تقویت اجتماعی و آموزش خانواده» and the acronym CRAFT,
   but not the English name, so a reader who looks it up has only the acronym. Give the name once,
   in m3-l2. A Latin run between Persian words displays in the right order in an RTL paragraph,
   and the later mentions of CRAFT (m3-l2:55, m4-l2:28) already do this. **Write:** «این ایده وام
   گرفته شده است. «تقویت اجتماعی و آموزش خانواده»، که به انگلیسی Community Reinforcement and
   Family Training و به اختصار CRAFT نامیده می‌شود، برنامه‌ای از حوزهٔ درمان مصرف الکل و مواد
   مخدر است.»

6. **«مال او».** Keep it. «مال من، مال او، مال ما» are short and plain, and they read well as
   pile names in the table, the figure and the questions. They sit well beside «سهم شما و سهم
   او» in the module title and the figure title: «سهم» is the side, «مال» is the pile.

7. **The doctor rule.** The full rule is the same in all seven places: «لطمه به خواب، کار یا درس،
   رابطه با دوستان یا حال روحی کافی است تا …» (m1-l2:80, m2-l2:117, m4-l3:69, 94, 133, 141;
   m2-l2:70 in short form). «کار یا درس» for "work" agrees with "work or school" in
   `docs/help-wording.md`, so it adds nothing new. Whose: in m1-l2 and m2-l2 «تا هر کسی با پزشک
   مشورت کند» is right, because the next sentence says the person decides for themselves and you
   for yourself. In m4-l3 it is «با پزشک خودتان», matching "your own doctor". The short form for
   the reader («اگر این نگرانی به خواب یا حال روحی‌تان لطمه می‌زند، همین کافی است تا با پزشک
   خودتان صحبت کنید») is the same in m1-l1, m1-l3, m3-l3 and m4-l1. No condition of frequency or
   time is added anywhere.

8. **"We would".** The only "we would" in the course (m4-l1:34) is «پیشنهاد ما این است که با گفتن
   به یک شنونده شروع کنید»: our view, in the present. No «می‌کردیم» or past habit appears. The
   other conditionals are true counterfactuals with «اگر» («اگر … در میان بود، وضع فرق می‌کرد»
   in m3-l1) or speech in a scene («من بودم این کار را می‌کردم»); m4-l1:49 reads better with the
   «اگر» first (Minor above).
