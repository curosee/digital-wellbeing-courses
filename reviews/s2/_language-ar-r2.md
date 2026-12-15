# s2: language check ar, round 2

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| s2-m1-l1 | pass | none |
| s2-m1-l2 | pass | none |
| s2-m1-l3 | pass | none |
| s2-m2-l1 | pass | none |
| s2-m2-l2 | pass | none |
| s2-m2-l3 | pass | none |
| s2-m3-l1 | pass | none |
| s2-m3-l2 | pass | none |
| s2-m3-l3 | pass | none |
| s2-m4-l1 | pass | none |
| s2-m4-l2 | pass | none |
| s2-m4-l3 | pass | none |

`node scripts/check.mjs --course s2 --translations`: 0 errors, 0 warnings, 7 notes on the English source cards. No line about `ar`.

## Round 1 findings, each place

I searched every round 1 wording across `translations/ar/s2/`. None of the old wordings is left: «التمرير التلقائي», «وضع وقت النوم» without the inner quotes, «صانع العائق», «يتأذّى», «باليد», «أقرب الأوقات», «حين لا يكون يشاهد», «تُكتم سرًّا», «تسمية الادعاء» and «لم تجد تجربة واحدة». Each correction stands where it belongs:

- course.yml: the badge is «خطوة قبل الفتح».
- s2-m1-l1: the caption and «على الورق».
- s2-m1-l2: «يستاء».
- s2-m2-l1: «وقفة يدوية».
- s2-m2-l2: «التنقّل التلقائي» and «حين لا يشاهد».
- s2-m2-l3: «عن شعوركم في تلك الأمسية».
- s2-m3-l1: the summary, the guess and the goal.
- s2-m3-l2: «وضع "وقت النوم"».
- s2-m4-l1: «كتم إشعارات المجموعة سرًّا».
- s2-m4-l3: «على الورق».

The editor's goal form for s2-m3-l1 («ذكر … وتدوين …») keeps the meaning and fits the other goals. Accepted.

## s2-m3-l1, read again beside the English

Every place now says that one trial found no benefit from night mode. None says that no trial did:

- the summary: «ووجدت تجربة واحدة أن الوضع الليلي لم يأتِ بأي فائدة»
- the right guess option: «في تجربة واحدة، لم يُحدث الوضع الليلي أي فرق»
- the body: «لم تختلف المجموعات الثلاث»
- check 1 explanation: «في التجربة الوحيدة التي استطعنا قراءتها»
- the takeaway: «في التجربة الوحيدة التي قرأناها»

The guess explanation and checks 2 and 3 speak of the experts' panel and of the reader's nights, as the English does. Each corrected sentence agrees in gender, number and person with the sentences around it, in every lesson.

## Safety, every lesson

- **Fixed sentences:** each lesson has one `## Get help`. The danger sentence and the row `s` sentence match `docs/help-wording.md` byte for byte, once each, as the last two paragraphs.
- **Doctor rule:** s2-m1-l1 has the doctor rule of the Arabic s1, with no condition of frequency.
- **Test call:** the test call before the first night is an instruction in s2-m3-l2 («اختبروه قبل الليلة الأولى») and in s2-m3-l3 («قبل الليلة الأولى، راجعوا …»).
- **Staying reachable:** the on-call and carer cases keep the phone loud. Doctor before friction stays in s2-m2-l1.
