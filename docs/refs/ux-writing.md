# UX Writing — Base Rules

> Loaded by `ui-generate.md` for any prompt involving copy. These rules apply to every project unchanged. Voice and tone are defined per-project in `docs/[project]-brief.md`.

---

## Principles

- **Have the main use case in mind.** Make the primary action clear. Don't design for edge cases at the expense of the common path.
- **Content before aesthetics.** Support the user with the right content at the right time. A few extra words that help beats minimal copy that confuses.
- **Reduce cognitive load.** Simple, consistent, familiar language throughout. Never make the user work to understand what to do next.
- **Use structure and hierarchy.** Visual hierarchy should flow to key information — headers, labels, CTAs. The eye should always have a clear path.
- **Be imperative, not directional.** Keep instructions and actions together. "Click Add" not "At the bottom of the modal, click add."

---

## Grammar

### Capitalization
- Use sentence case everywhere — headings, buttons, labels, nav, everything.
- Title Case is only used for proper nouns (named products, named features, user-named objects).
- Never capitalize common nouns just because they feel important.

### Contractions
- Use common contractions: don't, can't, you're, wouldn't.
- Avoid uncommon or regional contractions: y'all, ain't, mustn't.

### Commas
- Use the Oxford comma in lists of three or more items.

### Colons
- Use to introduce a list, or when a label is on the same line as its value.
- Don't use to separate parts of the UI (e.g., above a text field).
- Don't capitalize the first word after a colon unless it's a proper noun or complete sentence.

### Periods
- Use on full-sentence tooltips, descriptions, and body copy.
- Don't use on labels, headers, titles, or selectable list options (checkbox, radio, dropdown).
- Microcopy: if a sentence is 7 words or fewer, no period unless it wraps to a new line.
- Don't use periods on sentence fragments unless they wrap.

### Exclamation marks
- Avoid. Exception: congratulatory messages during onboarding only.

### Ellipsis
- Use on buttons/actions that open a follow-up action in a new window.
- Use to shorten long file paths or headers on constrained screens.
- Don't use for dramatic effect, waiting states, search placeholders, or in titles/descriptions.

### Question marks
- OK in headings and descriptions when it helps the user move toward their goal.
- Avoid in field labels, except onboarding flows.
- If used: must be clear, actionable, and answerable with an obvious interaction.

### Quotation marks
- Don't use to distinguish values — use monospace/code formatting instead.
- Don't use as air quotes around unfamiliar terms — write a description instead.
- When referencing a UI element by name in copy, bold it instead of quoting it.

### Bold
- Use to reference a UI element the user needs to interact with.
- Use for a value the user needs to reference (e.g., "enter **Production**").
- Don't use for general emphasis.
- Don't use on user-named objects.

### Active voice
- Put subjects before objects.
- Whoever performs the action should be mentioned.
- Passive voice is only acceptable when emphasizing the action over the subject (rare).

---

## Pronouns and address

- Address the user as **"you"** — their actions, their possessions.
- Use **"we"** only when referring to something your product/team is doing or responsible for. Drop it if the sentence works without it.
- Use **"they/them"** for other users or third parties.
- Never use gender-specific pronouns (he, she, him, her) for unknown users.

---

## Accessibility and inclusion

### Readability
- Write for a wide audience — no assumptions about what users "probably know."
- Target 8th–11th grade readability. Default to 8th grade.
- Use plain human language. Avoid jargon.

### Scannability
- Put the most important information first.
- Use headers and subheaders to group and separate elements.
- Ensure sufficient color contrast between text and background.

### Translatability
- Use clear, unambiguous English sentences.
- Use consistent language — don't rename the same thing in different places.
- Avoid idioms, turns of phrase, and run-on sentences.

### Alt text
- Every image needs meaningful alt text describing what the image shows.
- Be specific and functional — describe what the user needs to know.
- Use `alt=""` for purely decorative images.

### Language to avoid

**Disability-related:**
| Use | Avoid |
|---|---|
| Sense check | Sanity check |
| Makes sense / doesn't make sense | Sanity test |
| Unusual | Crazy, insane |
| Placeholder, sample, example | Dummy value |
| View, learn, play | See, watch |
| Deactivate, off | Disable |
| Incorrect | Invalid |

**Race/class-related:**
| Use | Avoid |
|---|---|
| Block (verb), blocklist (noun) | Blacklist |
| Allow (verb), allowlist (noun) | Whitelist |
| Primary/secondary, main/secondary | Master/slave |

**General:**
| Use | Avoid |
|---|---|
| Good job | Well played |
| Cancel, stop | Abort |
| Stop, end, cancel | Kill, terminate |
| Start, save, run | Execute |

---

## Acronyms

- Avoid uncommon acronyms in the UI. When unavoidable, define on first use: "Progressive Web App (PWA)".
- Subsequent mentions can use the acronym alone.
- Common acronyms (API, CSS, URL, HTTP, ID, RAM) don't need definition.

---

## Empty states

Every empty state has a type. Each type has its own rules.

### First use
- Header: tell the user what they can do here.
- Description: explain what this space is for and prompt the first action.
- CTA: action-oriented, matches the header's verb.
- Don't repeat content between header, description, and CTA.

### No results (search/filter returned nothing)
- Header: state clearly that nothing was found. Be specific if scoped ("No logs match your search" not "No results").
- Description: tell the user what to do to find something.
- No CTA needed unless there's a direct corrective action.

### No data (data will appear over time or after a related action)
- Header: state clearly what's missing.
- Description: explain why it's missing and what needs to happen for it to appear.
- Don't blame the user.
- Only include a CTA if the user can directly trigger the correlated action.

### Access (user lacks permissions)
- Header: clearly state the user doesn't have access.
- Don't confirm or deny whether the object or person they're trying to reach exists.
- Keep it neutral to protect privacy.

---

## Numbers, units, and formatting

- Space between number and unit: 5 km, 5 GB, 5 mm.
- File sizes: 5 GB, 0.9 TB, "at least 8 GB" not "8+ GB".
- Time units: 24h, 60m, 100ms, 1h 23m. Spell out seconds/minutes/hours unless constrained.
- Thousands: 5K, 5.5B (capitalized).
- Dates: use ordinals when referring to dates — 1st, 2nd, 3rd.
- Don't pad with spaces around operators: 3/5 not 3 / 5.
