# y2: language check fa, round 2

Checked: the fixes recorded in `reviews/y2/_translation-fa-fixes-r1.md`, in `translations/fa/y2/lessons/`, each changed passage read again beside `courses/y2/` and with the sentences around it. `node scripts/check.mjs --course y2 --translations`: 0 errors, 0 warnings, 12 notes (all `card.abstract-cited` on the English files). There is no line about `fa`.

**Safety, checked again with a script against `docs/help-wording.md`.** The teen danger sentence and the teenager's own sentence are byte for byte exact in all 12 lessons. The friend sentence is byte for byte exact in `y2-m1-l2` and `y2-m2-l1`, as in the English. Each `## Get help` has the same number of paragraphs as the English. There is no digit under `## Get help` and no placeholder. `y2-m4-l1` still opens with `## Get help` before the guess, with its four sentences complete and in order, then the danger and own sentences. `y2-m4-l2` line 116 is now an instruction: «منتظر پایان این هفته نمان، و دوازده ماه هم صبر نکن.», with the number in words. The test calls are unchanged and complete: `y2-m1-l1` step 4, `y2-m1-l3` step 3, `y2-m2-l1` step 4, `y2-m2-l2` step 3, `y2-m2-l3` step 2. The doctor rule is unchanged, and «منتظر تمام شدن … نمان» is unchanged in `y2-m2-l3` and `y2-m3-l3`. One changed safety sentence in `y2-m3-l2` narrows the English (below).

**Round 1 findings, every place.** None of the old wording is left. I searched each phrase across the course: «علیه یک نفر», «عموزاده», «خسته‌تر از آنی», «وقتی در رختخواب بودی», «یک ساعت روی میز», «پیشنهاد نکن», «مدافع کودکان», «را رد کن / می‌کند», «نمی‌مانی», «یک ساعت دیرتر», «تحقیق تاریخ», «با پای خود», «یا اصلاً», «در سر تند», «در آن ساعت», «از او بپرس», «کار نوشتن», «جواب اول ساعت». Each correction stands where it was asked:
- `y2-m1-l1` line 56: the label reads «اعلان‌ها تا ۷:۳۰ می‌مانند. زنگ ساعت و تماس خانه صدا دارند.» (58 characters). It now says that both make a sound at night, and it agrees with the caption and the alt text.
- `y2-m1-l3`: both «آن‌قدر خسته‌ای که نمی‌توانی تصمیم بگیری» (summary and body) and the English search words are in place.
- `y2-m2-l1`: the finding is about people in general («پس از رفتن به رختخواب»).
- `y2-m2-l2`: the right answer of question 3 («یک ساعت رومیزی») follows from the reader's line («دیدن ساعت»).
- `y2-m3-l1`: line 28 has «که آیا چند ثانیه‌ای». YouTube's label is «این کانال توصیه نشود» and the three footnote marks are in place.
- `y2-m3-l3`: both «یکی‌یکی نگاه» are in place, and the counting still makes sense.
- `y2-m4-l3`: question 4 has «ساعت دیرتری», and the explanation still fits it. Line 22 has «تحقیق درس تاریخ».
- All Minor points are applied as written. Read again in context, each surrounding sentence still means what the English means, and every right answer still follows from its lesson.

**Latin text, each line.** The iPhone menus appear only in `y2-m1-l1` line 35: «نامش Scheduled Summary (خلاصهٔ زمان‌بندی‌شده) است و در Settings (تنظیمات)، بعد Notifications (اعلان‌ها) قرار دارد». Each Latin run sits between Persian words or brackets, so the brackets and the comma take the paragraph's direction. `y2-m3-l1` line 30 reads «…، Not Interested («علاقه‌مند نیستم») و …» twice, the same way. `y2-m1-l3` line 65 reads «دنبال Limit یا Timer بگرد، و دنبال Grey یا Gray یا Colour یا Color.»: the words are joined by «یا», and the full stop is followed by Persian. `y2-m3-l2` line 40 now opens with «سازمان», so the paragraph starts right to left. Every one of these lines displays in reading order.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| y2-m1-l1 | pass | None |
| y2-m1-l2 | pass | None |
| y2-m1-l3 | pass | None |
| y2-m2-l1 | pass | None |
| y2-m2-l2 | pass | None |
| y2-m2-l3 | pass | None |
| y2-m3-l1 | pass | None |
| y2-m3-l2 | fail | Step 3 now says «به خودت آسیب می‌زنی» ("you hurt yourself"), where the English means anything about hurting yourself, thoughts included |
| y2-m3-l3 | pass | None |
| y2-m4-l1 | pass | None |
| y2-m4-l2 | pass | None |
| y2-m4-l3 | pass | None |

## y2-m3-l2
- (line 76) «هر چیزی دربارهٔ اینکه حالت خیلی بد است، می‌ترسی یا به خودت آسیب می‌زنی را هم در آن بگذار.» English: "Include anything about feeling very low, being afraid or hurting yourself." My round-1 wording turned "hurting yourself" into a present act. A reader who only thinks about it may not count it, but this sentence decides what goes to a person and not to a chatbot. The long clause before «را» is also hard to read. The verbal noun of rule 2 («آسیب زدن به خودم», line 65) covers thoughts as well. **Write:** «هر چیزی را هم در آن بگذار که دربارهٔ حال خیلی بد، ترس یا آسیب زدن به خودت است.»
