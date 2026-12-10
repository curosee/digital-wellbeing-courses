# Contributing to Digital Wellbeing Courses

Thank you for caring about digital wellness enough to contribute. Whether you're a researcher, a parent, a teacher, a therapist, or someone who's been through screen struggles yourself — your perspective matters.

---

## Ways to Contribute

### 1. Improve Existing Content
- Fix typos, unclear wording, or awkward phrasing
- Suggest better exercises or challenges
- Add citations or update outdated research
- Improve translations or suggest culturally sensitive alternatives

### 2. Add New Content
- Propose new lessons within existing courses
- Suggest new courses or pathways
- Write pocket aid content or printable worksheets
- Create slide deck prompts

### 3. Review & Feedback
- Flag content that feels judgmental or shame-based
- Report outdated statistics or guidelines
- Suggest where tone could be warmer or more inclusive
- Share what resonated or what fell flat from a learner's perspective

### 4. Research Contributions
- Add peer-reviewed citations to support claims
- Summarize new studies relevant to digital wellbeing
- Review our evidence base for accuracy

---

## Content Guidelines

### Tone
- **Warm and personal** — write like you're talking to a friend over coffee
- **Non-judgmental** — never shame screen use; acknowledge it meets real needs
- **Evidence-informed** — cite research but keep it accessible
- **Empowering** — the reader already has strengths; help them see that
- **Short sentences** — translatable across cultures and languages
- **Inclusive** — respect diverse family structures, economic situations, and cultural contexts

### What We Avoid
- Fear-based messaging ("screens are destroying your brain")
- Absolutist language ("you must never," "always do this")
- Clinical jargon without explanation
- Blaming parents, youth, or anyone for their habits
- Culture-specific idioms that don't translate
- Emojis in course content
- Country-specific crisis numbers presented as if they work everywhere

### Safety and Crisis Resources
Learners read these courses in English, French, Spanish, Arabic and Persian, in many countries. Wherever a lesson talks about danger, self-harm or suicide, use the standard crisis block below instead of a single national hotline. Keep its wording identical so the CuroSee app can recognise it and show localized resources:

```markdown
> **Need help now?** If you or someone else is in immediate danger, call your local emergency number (for example 112 in Europe or 911 in North America) or go to the nearest emergency department. To find a free, confidential helpline in your country, visit [findahelpline.com](https://findahelpline.com). In the United States, you can call or text 988 (Suicide & Crisis Lifeline).
```

National services (988, Crisis Text Line, SAMHSA, Psychology Today) may be listed as clearly labelled examples, for example "Crisis Text Line (US example)".

### Structure
Each course follows this structure:
- **YML file**: metadata, modules, lessons, gamification, slide prompts
- **MD file**: full lesson content, exercises, challenges

Each module contains:
- 4–5 lessons with clear learning goals
- Practical exercises (printable where possible)
- A hands-on challenge
- A badge and XP rewards

### Reserved Lesson Labels
Every lesson uses the same bold labels, at the start of a line, spelled exactly like this:

| Label | Use |
|-------|-----|
| `**Learning Goal:**` | First line of every lesson (one per lesson) |
| `**Exercise:**` | A practical task inside the lesson |
| `**Reflection:**` | A writing or thinking prompt (instead of, or in addition to, an exercise) |
| `**Key Takeaway:**` | Last line of every lesson (one per lesson) |

The colon goes inside the bold markers. The CuroSee app treats these labels as reserved words and shows them in the reader's language, so do not change their casing or wording, and do not translate them in the English source.

### Headings the App Parses
The app maps Markdown to the YAML lessons by heading. Keep this structure:
- `# Module N: Title` starts a module.
- `### Lesson N: Title` starts a lesson. Every `###` (or deeper) heading starts a new lesson section, so do not use `###` headings inside a lesson; use bold text instead.
- `### Module N Challenge: Title` ends the last lesson of the module.

---

## How to Submit Changes

### For Small Fixes
1. Fork the repository
2. Create a branch: `fix/description-of-change`
3. Make your changes
4. Open a Pull Request with a clear description

### For New Content
1. Open an Issue first to discuss the idea
2. Fork the repository
3. Create a branch: `content/description-of-addition`
4. Follow the existing YML/MD structure
5. Open a Pull Request

### Commit Messages
Use clear, descriptive commit messages:
- `fix: correct AAP guideline citation in course 01`
- `content: add lesson on gaming disorder to youth pathway`
- `docs: update contributing guidelines`

---

## Course ID Conventions

| Pathway | Prefix | Example |
|---------|--------|---------|
| Parent | `p` | `p1`, `p2`, `p3` |
| Self | `s` | `s1`, `s2`, `s3` |
| Youth | `y` | `y1`, `y2`, `y3` |
| Supporter | `h` | `h1`, `h2`, `h3` |

Module IDs: `{course_id}-m{number}` (e.g., `p1-m1`)
Lesson IDs: `{course_id}-m{module}-l{lesson}` (e.g., `p1-m1-l1`)
Challenge IDs: `{course_id}-m{module}-ch1` (e.g., `p1-m1-ch1`)

---

## Code of Conduct

- Be kind and respectful in all interactions
- Assume good intent from other contributors
- Keep discussions focused on improving the content
- Respect the lived experience of people struggling with screens
- Remember: we're all figuring this out together

---

## Questions?

Open an Issue or reach out through [CuroSee](https://curosee.com). We'd love to hear from you.
