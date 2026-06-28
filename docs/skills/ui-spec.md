# Skill 0a — ui-spec

**Trigger:** Run this skill when starting a new project or feature from scratch with no Figma work done yet. The output is a Figma build plan — not code. Skip this skill if Figma frames already exist and jump to `ui-ingest`.

**MCP required:** This skill uses the `untitledui` MCP server to browse available page templates and components. Confirm the server is connected before proceeding.

**Reads:** `@docs/_project-brief-template.md` — this skill fills out the brief interactively. If a `docs/[project]-brief.md` already exists, read it first and skip questions already answered.

---

## What This Skill Does

Translates a rough app concept into a concrete Figma build plan using Untitled UI. The goal is to give you enough structure to open Figma and know exactly which templates to pull, which components to feature, and what token direction to apply — without guessing.

**Output:** a spec document covering key screens, recommended Untitled UI templates, key components per screen, and initial token direction.

**What this skill does NOT do:** write code, define final tokens, write design.md, or make product decisions. Those come after Figma. Never offer to write design.md as an alternative to Figma — token resolution always happens in ui-ingest after Figma frames exist, not before.

---

## Process

### Step 1 — Clarify the concept

Ask all of the following in a single message. Group them visually so it doesn't feel like an interrogation.

```
Before I build the spec, I need a few quick answers. Skip anything you don't know yet.

**The basics**
1. What is this? One sentence: who uses it and what's the core action it enables?
2. What are the 3–5 key screens? (e.g. dashboard, settings, onboarding, login)
3. Who specifically is the primary user? Where are they when they use this, and what does failure look like for them?

**Design direction**
4. Visual feel — pick a point on each or describe in your own words:
   - Minimal ←——→ Rich
   - Serious ←——→ Playful
   - Dense ←——→ Airy
   - Flat ←——→ Elevated / layered
   - Neutral / muted ←——→ Bold / branded
5. Three words that describe the visual character of this product?
6. Any visual references — products whose feel is directionally right?
7. What is this product NOT visually? (helps avoid wrong directions)

**Voice**
8. How does this product sound? If it were a person, who is it — mentor, peer, expert, coach?
9. Any words or phrases that fit? Any to avoid?

**Technical shape**
10. Layout: persistent sidebar, top nav, or full-page views?
11. Any real-time features (live updates, presence)?
12. Auth model (magic link, SSO, standard email/password)?
13. Desktop-first, mobile-first, or both?
14. Any constraints — dark mode required? Multiple languages?
```

Do not proceed until the user answers. A partial answer is fine — flag assumptions and continue.

---

### Step 2 — Document screen flows

Before browsing any templates, document the flow for each key screen. Templates must serve the flows — not the other way around.

For each screen from Step 1, write:

```
[Screen name]
  Entry: how does the user arrive here? (direct URL, CTA from X, redirect after Y)
  Must accomplish: the one thing this screen exists to do
  Primary action: the main CTA or interaction
  Secondary actions: anything else available on this screen
  Success exit: where do they go when it works?
  Failure / empty state: what happens when there's nothing here yet?
```

Do this for all key screens before moving on. If a screen's flow is unclear, ask — don't assume.

Present the completed flows to the user and confirm before proceeding. A flow that changes after templates are chosen costs more to fix than a question asked now.

---

### Step 3 — Browse MCP for templates

Use the Figma MCP (PRO LITE file) or `untitledui` MCP to browse page-level templates. For each screen, select templates that serve the documented flow — not just the screen type.

Ask per screen: does this template support the primary action and the empty/failure state? If not, it's the wrong template.

Surface 2–3 candidate templates per key screen. Note the template name and node ID (if from Figma MCP).

---

### Step 3b — Check component candidates

Before browsing the MCP for components, check whether any of the patterns you're about to plan have already been built in another project.

```bash
DS_PATH=$(cat docs/.design-starter-path 2>/dev/null)
[ -n "$DS_PATH" ] && cat "$DS_PATH/docs/component-candidates.md" 2>/dev/null
```

If the tracker is readable, scan the Watching and Ready to promote tables. For each planned component or pattern, check for a name or description match.

**If a match is found**, flag it before continuing:

```
⚠ Candidate match: `[ComponentName]` was built in [Project] for a similar use case
  ([brief description of what it does there])
  It's not yet in components/base — this would be its second use.
  Recommend: promote it to components/base before building here, then use the primitive.
  Proceed with promotion, or build a one-off and log it?
```

Wait for the user's answer before proceeding to Step 4.

**If "promote":** run the promotion procedure:

1. **Read the source** — look up the project root in `docs/projects.md`, then read the original file:
   ```bash
   DS_PATH=$(cat docs/.design-starter-path 2>/dev/null)
   # get project root from $DS_PATH/docs/projects.md matching the project name
   cat [project-root]/[file-path]
   ```

2. **Propose the generic version** — show what changes and what stays:
   ```
   Promoting `ComponentName` from [Project].

   Removing (domain-specific):
   - [e.g. hardcoded glossary data, sport-season label format]

   Generalizing:
   - [e.g. `terms` prop removed → accepts generic `children`]
   - [e.g. `season` string hardcoded → accepts `label?: string` prop]

   Keeping:
   - Structure, token usage, interaction patterns

   [proposed generic component code]

   Write to design-starter/components/base/[component].tsx?
   ```

3. **On confirmation, write three things:**
   - `$DS_PATH/components/base/[component-name].tsx` — the generic primitive
   - `$DS_PATH/components/base/README.md` — add registry row
   - `$DS_PATH/docs/component-candidates.md` — move row to Promoted table with today's date

4. Continue planning using the newly promoted primitive.

**If "one-off":** continue to Step 4. The component will be logged at the end of the session by `ui-critique`.

If no tracker is found or no matches, continue silently.

---

### Step 4 — Browse MCP for components

For each key screen, use the MCP to identify the primary Untitled UI components needed. Focus on:
- Navigation patterns (sidebar, top nav, tabs)
- Data display (tables, stat cards, charts, lists)
- Forms and inputs
- Empty states and loading patterns
- Any feature-specific components (calendar, kanban, file uploader, etc.)

Note the component name and the screen it belongs to.

---

### Step 5 — Draft token direction

Based on the design direction from Step 1, propose initial token decisions. These are directional — they'll be refined once Figma is done and `ui-ingest` runs.

Format:
```
Color mood:   warm neutral — off-white canvas, muted surfaces
Primary:      slate blue (muted, not vibrant)
Radius:       0.5rem — slightly rounded, not pill
Type feel:    geometric sans (Inter / DM Sans)
Density:      balanced — p-4 cards, gap-4 between siblings
```

Only state the dimensions where you have a clear signal from the brief. Omit what's unknown.

---

### Step 6 — Present the spec

Present everything as a single structured output. Format:

---

**App:** [one-sentence description]

**Token direction:**
- [dimension]: [direction]
- [dimension]: [direction]

**Key screens and recommended Untitled UI templates:**

| Screen | Recommended template | Key components |
|---|---|---|
| Dashboard | [template name from MCP] | MetricCard row, DataTable, ActivityFeed |
| Settings | Settings form layout | FormShell sections, Avatar upload |
| Login | Login with social | Email input, Google OAuth button |

**Notes:**
- [Any flagged gaps — patterns with no Untitled UI equivalent that will need house primitives]
- [Any product decisions that need the user's input before Figma]

---

Does this match what you had in mind? Any changes before I save this as your Figma build plan?

---

### Step 7 — Save to file

Once confirmed, write two files:

1. **`docs/[project-name]-brief.md`** — fill out the project brief template (`docs/_project-brief-template.md`) with everything confirmed in this conversation. This is the persistent project context that all future sessions read.

2. **`docs/[project-name]-figma-spec.md`** — the Figma build plan output from this skill.

Use this as the header:
```markdown
# [Project Name] — Figma Build Spec

Generated: [date]
Status: pre-Figma

---
```

Then paste the confirmed spec content.

---

### Step 8 — Hand off to Figma

After saving the files, tell the user:

```
Figma is next — don't resolve tokens in code yet. Here's your build plan:
- Apply the token direction as a starting point for your color/radius/type styles
- Pull the recommended templates for each screen
- Compose using the listed components

When your key screens are ready, export them as screenshots or frames and hand them to ui-ingest. That's where tokens get locked in — not before.
```

**Do not offer to write design.md or resolve tokens now.** Token decisions come from Figma, not from the brief. The next step is always Figma → ui-ingest, not brief → design.md.

---

## What Comes Next

After Figma work is complete:
- Run `ui-ingest` with the exported screenshots → extracts final token decisions
- Then `ui-brief` → `ui-template` → `ui-generate` → `ui-critique`

The spec is a starting point. `ui-ingest` is where the actual token decisions get locked in.
