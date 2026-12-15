# s1: fa fixes after language check, round 1

Applied from `_language-fa-r1.md`, all four fails and every Minor point. Maya is a woman again,
مایا. "Page", meaning the reader's sheet of paper, is now «برگه» everywhere in the course. «صفحه»
is left only for the phone's screen, for scrolling, for web help pages and for the feed that has
"no last page". The fixed sentences under `## Get help` were not touched, and neither was the
doctor rule.

`node scripts/check.mjs --course s1 --translations`: 0 errors, 0 warnings (all languages). There is
no Arabic-only letter, no doubled or edge ZWNJ and no direction mark in `translations/fa/s1/`. No
`source_hash` changed, because no English file changed.

## Maya restored (مانی → مایا)

- **Name chosen: مایا.** It is the English name itself and a girl's name used in Iran. No other
  person in this translation has it (the cast is آرش, امید, دانیال, سارا, لیلا). I did not use
  مهسا, because since 2022 the name carries a strong public association that would distract from
  the scene.
- **All 44 places replaced** (scripted with letter boundaries, so «زمانی», «نمانید» and «بمانید»
  were left alone; no مانی remains as a name):
  - s1-m1-l2 (9): lines 22, 24, 28, 50, 54 (figure title), 56 (figure caption), 72, 76, 97
    (check question 1).
  - s1-m3-l1 (1): line 22.
  - s1-m3-l2 (16): lines 12, 18 (guess and its explanation), 22, 26, 28, 30, 32, 34, 36 (all
    dialogue lines), 40, 43, 44, 46, 48 (table heading), 55, 111 (Get help, course text, not a
    fixed sentence).
  - s1-m4-l1 (17): lines 12 (×2), 14, 15 (×2), 18 (×3) (guess, options and explanation), 22, 25,
    27, 29, 31, 33 (dialogue), 37, 40, 66.
  - s1-m4-l2 (1): line 69.
- **Words for relations and roles checked.** None needs a change for a woman: «خواهر بزرگ‌ترش» and
  «پسر کوچکش» (m1-l2 line 24), «خواهرزاده‌ام» (m3-l2 line 28), «خواهرم», «خواهرش» and «خواهرت»
  (m1-l2, m3-l2, m4-l2 table and question), «هم‌خانه» and «هم‌خانه‌اش» (m3-l1 line 22, m4-l1
  line 12), «همان دانشجوی ماژول اول» (m3-l1 line 22), and «گروه چت هم‌خانه‌ها» (m1-l2 line 66).
  No word in these lessons ("brother", "son", "man", «آقا», a man's title) refers to her. None of
  the sentences around her suggests a man now.
- **Tied changes in the same places:** m1-l2 line 22 «در خانه‌ای مشترک زندگی می‌کند» (the
  checker's Minor point, which also matches the flat group chat). Three places where «مانی است»
  became «مایا است» now read «مایاست», as written Persian does after a final «ا»: m1-l2 lines 50
  and 56, m3-l2 line 46.
- **A scene that may jar (kept, as decided):** a young woman sharing a flat with an unrelated
  young man (m3-l1, m3-l2 in the kitchen at 7.30, m4-l1 at dinner) is unusual for many readers
  in Iran and Afghanistan. The English has it, and it stays.

## Applied (one line per lesson)

- course.yml: no change (pass).
- s1-m1-l1: line 85 «یا با کس دیگری از یک گوشی استفاده می‌کنم»; Minor line 18 (how often the guess
  was above or below), line 68 «با تمرین درس بعد در یک شب جا می‌شود», line 91 «ممکن است حدست در هر دو
  جهت اشتباه باشد».
- s1-m1-l2: Maya (above); Minor line 22; «برگه» on line 82 (English "Draw a line across the page",
  which the checker did not list).
- s1-m1-l3: «برگه» on lines 22, 24 (×2), 34 (heading), 79, 82.
- s1-m2-l1: Minor line 12 «روی برگه‌ای که…», line 48 «این لحظه را ندارند», line 59 «سرویس پخش
  سریال».
- s1-m2-l2: Minor «درمانگاه دانشگاه» on lines 55 and 102 (line 102 is course text in Get help, not
  a fixed sentence), line 104 «برای این هم کمک بخواهید»; «برگه‌تان» on line 59.
- s1-m2-l3: the takeaway (line 102) as the checker wrote it, so it matches the mark «پ» (line 32).
- s1-m3-l1: Maya (above); Minor «این شکل» (lines 36, 64), «کشیدن یک دایره» (line 114), takeaway
  «یکی از این دفعه‌ها را به شکل دایره بکشید» (line 110).
- s1-m3-l2: Maya (above); Minor line 22 «شکلی که آرش از چرخهٔ آسانسورش کشیده…», line 71 (the sound
  stays on); «برگه» on lines 46, 98, 103.
- s1-m3-l3: line 64 «ساعت مچی یا دیواری کافی است، یا آرام تا شصت بشمارید»; line 24 «روی
  برگه‌اش»; «برگه» on lines 34 (heading), 36 (×2), 47, 76, and on line 81 (English "the page looks
  better than the week was", which the checker did not list); Minor line 22 «به سی که می‌رسد…».
- s1-m4-l1: Maya (above); Minor line 37 «جملهٔ «خودت پرسیدی» از مایا…», lines 15 and 40 «همان یک
  چیزی را…». The same wording in Adam's own line 32 is now «همان یک چیزی را که دیدی نگه می‌دارم»,
  so it reads the same in all three places.
- s1-m4-l2: Maya (above); line 24 «گوشی به او کاری برای انجام دادن می‌داد»; Minor line 22 (the
  «اگر … آن‌گاه …» form), line 81 (leave the box empty).
- s1-m4-l3: «یک برگه از صبرها» (line 32, table).

## Not applied, and why

- Ruling 5, adding "Screen Time" and "Wellbeing" in English to the settings search in s1-m1-l1:
  the checker calls it the owner's choice and not a fault. It would also add English to the text,
  so it was left as it is.
- Rulings 2, 3, 4, 6 and 7 (weekdays, S/N/L → س/پ/د, the doctor rule, "we would", «جایگزین» and
  «قبول. بیشتر بگو.»): the checker keeps all of them, so there was nothing to change.
