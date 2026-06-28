# Skill — ui-explore

**Trigger:** You have a screen or feature to design but no approved layout yet. Run before `ui-ingest`. This is the brainstorm-and-structure phase — not the polish phase.

**Purpose:** Use the Figma MCP to explore layout directions using real Untitled UI PRO components in proper auto-layout frames. Propose options, iterate, and land on an approved structure before any visual polish or code.

---

## Step 1 — Read design direction

Before opening the canvas, read from `CLAUDE.md → Project overrides`:

- **Fonts** — what font families are in use
- **Radius** — corner treatment
- **Density** — desktop-first vs mobile-first, airy vs dense
- **Figma — PRO LITE** — page templates library URL
- **Figma — House Primitives** — shared component library URL (if set)
- **Figma — project file** — where to build the exploration frames

---

## Step 2 — Pre-flight

Before touching the canvas:

1. Run `search_design_system` to confirm Untitled UI PRO is available as a subscribed library
2. Note exact component names available — use these, not approximations
3. Check the project Figma file for existing frame conventions (naming, page structure)

If Untitled UI PRO is not subscribed, stop — do not build with drawn approximations.

---

## Step 3 — Understand what you're exploring

Ask (or restate from context):

- **What screen or feature?** — be specific about the surface
- **Who is the user?** — affects density, hierarchy, and information load
- **What is the one thing the user should do on this screen?** — this becomes the primary action
- **Any constraints?** — existing patterns to match, screens it connects to

Do not proceed to Figma until these are clear.

---

## Step 4 — Search for templates first

Before proposing any layouts, search Untitled UI PRO LITE for relevant page templates:

- Browse the template library for screens that match the surface (dashboard, settings, list+detail, etc.)
- Note which templates are closest — present the options to the user before building anything custom
- If a template is 80%+ right, propose adapting it rather than starting from scratch

Only build custom exploration frames when no template is close enough.

---

## Step 5 — Propose layout directions

Build 2–3 layout directions in the project Figma file. Each direction is a distinct approach to the structure — not color variations, but genuinely different layout decisions.

For each direction:
- Create a named frame: `Explore / [Screen] / Option A` (B, C, etc.)
- Use real Untitled UI PRO components — never drawn approximations
- Apply proper auto layout to every frame and section
- Use placeholder content that approximates real density (real word counts, realistic data)
- Left-align content — app UI, not marketing
- Include the one primary action clearly

After building all directions, take a screenshot of each and present them side by side for the user to react to.

---

## Step 6 — Iterate

Based on feedback:
- Combine elements from different directions if the user responds to parts of each
- Adjust hierarchy, density, or layout structure as directed
- Take a screenshot after each significant change
- Keep iterating until the user explicitly approves a direction

**Do not proceed until the user says the layout is approved.** Approval means structure — not colors, not copy, not polish.

---

## Step 7 — Prepare for handoff

When a direction is approved:

1. Rename the approved frame to match the project's naming convention (e.g. `[Feature] / [Screen Name]`)
2. Note the frame's node ID — you'll need it for `ui-ingest`
3. Record what the user approved: which components, what layout structure, what the primary action is

Then hand off to `ui-ingest` for token extraction and build preparation.

---

## Rules for exploration frames

- **Auto layout on everything.** No fixed-position frames, no manual spacing.
- **Real library components only.** If Untitled UI has it, use it — don't draw it.
- **Descriptive layer names.** Every frame and component named — no "Frame 23" or "Rectangle 4".
- **Variables not hex.** All colors use Figma variables from the PRO VARIABLES library.
- **Left-aligned, information-dense.** App UI is not a hero layout.
- **One primary action per frame.** Use the primary button variant once. Everything else is secondary or ghost.
- **No polish in exploration.** Decoration, shadows, and motion come later. Structure comes first.
