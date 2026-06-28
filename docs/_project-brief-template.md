# Project Brief — [Project Name]

> **STATUS: TEMPLATE — NOT FILLED IN**
>
> Do not pre-fill this file. Do not answer these questions on the user's behalf.
> Run `ui-spec` to fill this out interactively, or ask the user to fill it in manually.
> When complete, save as `docs/[project-name]-brief.md` — not this file.

Fill this in at the start of every project, before any UI is generated. This brief drives the `ui-spec` skill and defines the voice/tone that `ux-writing.md` leaves open.

**How to use:**
- Run `/ui-spec` — Claude fills this out interactively by asking questions
- Or fill in manually and save as `docs/[project-name]-brief.md`
- Once complete, reference from CLAUDE.md so it's loaded every session: `@docs/[project-name]-brief.md`

---

## Project basics

- **Product name:**
- **One-line description:** What does this product do and for whom?
- **Stage:** [ ] New build  [ ] Redesign  [ ] Feature addition
- **Target launch:**

---

## User

Who is this for? Be specific — not "creators" but "independent newsletter writers managing 3–5 publications."

- **Primary user:**
- **Their context:** Where are they when they use this? What just happened before they opened this product?
- **Their goal:** What are they trying to accomplish in a single session?
- **Their frustration:** What does failure look like for them? When do they abandon?
- **Device:** [ ] Primarily desktop  [ ] Primarily mobile  [ ] Both
- **Technical comfort:** [ ] Non-technical  [ ] Mixed  [ ] Technical

---

## Product personality

Answer these to define the visual and verbal identity.

### Visual feel
Pick a point on each spectrum or describe where you land:

- Minimal ←——→ Rich
- Light ←——→ Dark
- Serious ←——→ Playful
- Compact / dense ←——→ Spacious / airy
- Flat ←——→ Layered / elevated
- Neutral / muted ←——→ Bold / branded

### Three words that describe this product's visual character:
1.
2.
3.

### Visual references (optional)
Products or interfaces whose feel is directionally right (not copying — just directional):
-
-

### What this product is NOT visually:
(Helps avoid wrong directions — be specific)
-
-

---

## Voice and tone

### Voice (consistent across all contexts)
How does this product sound? Describe in plain terms, not adjectives alone. If it were a person, who is it — mentor, peer, coach, expert, friend?

-

### Tone by context

| Context | Tone | Example phrase |
|---|---|---|
| Onboarding / first use | | |
| Successful action | | |
| Error / failure | | |
| Empty state | | |
| Destructive action confirmation | | |

### Words and phrases that fit this product:
-

### Words and phrases to avoid:
-

---

## Design direction

### Color
- Overall palette mood: (e.g. "warm neutrals with a single muted accent", "dark, high contrast, technical")
- Primary color direction: (e.g. "deep slate blue — trust and focus", "warm amber — energy")
- Avoid: (e.g. "anything that reads as healthcare or fintech")

### Typography
- Feeling: (e.g. "editorial", "utilitarian", "clean and neutral", "technical precision")
- Font preference: (e.g. "Inter or similar", "something with personality in headings")

### Density
- [ ] High — power users, information-first, minimal whitespace
- [ ] Standard — balanced
- [ ] Low — breathing room, focus on clarity, fewer things per screen

### Radius and surface treatment
- Corner radius: [ ] Sharp (0–2px)  [ ] Subtle (4–6px)  [ ] Soft (8–12px)  [ ] Very rounded
- Surface style: [ ] Flat / border-defined  [ ] Elevated / shadow-defined  [ ] Mixed

---

## Architecture decisions affecting UI

Check the architecture brief or CLAUDE.md for anything that shapes design choices.

- **Layout model:** (e.g. "persistent left sidebar + main content", "top nav, full-page views")
- **Real-time features:** (e.g. "none" or "live presence — needs connected/loading states")
- **Auth model:** (e.g. "magic link — affects onboarding flow", "SSO only — no sign-up screen")
- **Primary platform:** (e.g. "desktop-first", "mobile-first", "both equally")
- **Data density:** (e.g. "complex tables with filtering", "simple CRUD forms", "read-heavy dashboards")
- **Other:**

---

## Constraints

- **Accessibility:** [ ] WCAG AA minimum  [ ] AAA  [ ] Best effort
- **Dark mode:** [ ] Required  [ ] Not needed  [ ] Nice to have
- **Internationalization:** [ ] English only  [ ] Multi-language (list: )
- **Other:**

---

## Figma reference

- **PRO LITE (template library):** (paste URL — used by `ui-spec` + `ui-template` to browse page templates and components)
- **PRO VARIABLES (token system):** (paste URL — used by `ui-ingest` to extract design token decisions)
- **Project design file:** (paste URL — the file where this project's screens are designed; used by `ui-ingest` when screens are ready)

When a Figma URL is present, the Figma MCP browses real frames by node ID. Without it, Claude falls back to the `untitledui` MCP component catalog.

---

## Key screens

The 3–5 screens that matter most. Design these first in Figma.

1.
2.
3.
4.
5.

## Known custom components needed

Patterns not covered by the house primitives in `components/base/`. These become new primitives.

-
-
