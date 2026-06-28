# Skill 0 — ui-ingest

**Trigger:** Run when Figma designs exist. Always run before `ui-brief`.

**Purpose:** Extract concrete design decisions from Figma using the Figma MCP — colors, typography, spacing rhythm, component patterns — and lock them into a build prompt and the project's token layer. A session that runs ingest correctly shouldn't need to query Figma again during generation.

---

## Phase 1 — Frame mapping

Before extracting anything, get the full picture.

1. Call `get_screenshot` on the project Figma file to see all pages
2. Call `get_screenshot` on each top-level frame to identify all screens and their node IDs
3. Record every node ID — you'll need them for extraction and generation
4. Present the full screen inventory to the user and confirm scope:

```
Screens found:
- Landing page          (node: 1:23)
- Sign up               (node: 1:45)
- Log in                (node: 1:67)
- Dashboard — empty     (node: 1:89)
- Dashboard — populated (node: 1:91)
...

Anything missing? Any screens to skip?
```

Do not proceed to extraction until the user confirms the list.

---

## Phase 2 — Section-by-section extraction

Full-page frames time out with `get_design_context`. Always work section by section.

For each screen:
1. Use `get_screenshot` to identify the screen's logical sections (Nav, Hero, Pricing, Footer, etc.)
2. Call `get_design_context` on each section individually — not the full frame
3. The tool returns React/Tailwind code with real values embedded as arbitrary classnames (`bg-[#005DA7]`, `text-[28px]`, `font-[Staatliches]`)
4. Collect all returned code

**Don't manually inspect nodes.** `get_design_context` does it for you. The values are in the classnames — read them.

Process all priority screens before moving to Phase 3.

---

## Phase 3 — Audit extracted values

Read across all code returned in Phase 2 and extract patterns:

**Colors:** Which hex values appear more than once? Group by role:
- Canvas/background (large surfaces)
- Text (by hierarchy level)
- Accent/action (buttons, links, highlights)
- Borders and separators
- Status (success, warning, error)

**Typography:** What font families actually appear in the code? What sizes and weights? Build the full scale from the evidence — don't use the brief's stated fonts unless they match what `get_design_context` returned.

**Spacing:** What's the rhythm? What are the most common gap and padding values?

**Components:** What patterns repeat across screens? These become shared components or house primitives.

The design system comes from this audit — not guesses, not the brief, but actual Figma values.

---

## Phase 4 — Write the build prompt

Create `docs/figma-build-prompt.md`. Dense enough that a fresh session can build pixel-accurate screens without querying Figma again.

```md
# [Project] — Figma Build Prompt

## Node ID map
[Every screen name → node ID]

## Design tokens
[Color hex → semantic name mapping]

## Typography scale
[Font families, sizes, weights, line heights by role]

## Spacing rhythm
[Common padding and gap values]

## Shared components
[Repeated patterns with their specs]

## Screen specs
### [Screen name] (node: X:XX)
[Section-by-section: layout, components, copy, measurements]

## Build order
[Which screens first, dependencies]
```

---

## Phase 5 — Write the design system

With the audit complete, write the token layer.

Map extracted colors to semantic names in `app/globals.css`:

```css
/* ── [ProjectName] skin ── */
:root {
  --background: [hsl from hex];
  --foreground: [hsl from hex];
  --primary: [hsl from hex];
  /* ... */
}
```

**Fonts:** Use the families `get_design_context` returned — not what the brief stated unless they match. Add `@import url()` at the top of `app/globals.css`. Set `--font-sans` and `--font-mono` in the base `:root` block — not in the skin override block.

**Never use `next/font/google`** — it requires network access at build time and fails silently. Use `@import url()` instead.

**Dark mode:** If the design is dark-first, add `className="dark"` to `<html>` in `app/layout.tsx`.

---

## Phase 6 — Component mapping

For each repeated pattern from Phase 3, determine its code layer:

| Pattern in Figma | Code layer |
|---|---|
| Standard UI element (button, input, badge) | shadcn in `components/ui/` |
| Repeated layout shell (page header, empty state, data table) | House primitive in `components/base/` |
| Project-specific repeated pattern | Build new — flag below |

Flag anything that needs a new house primitive:
```
⚠ New primitive needed: [name] — [what it does]
```

These get built during generation, not now. Flagging here means `ui-brief` and `ui-template` can account for them.

---

## Phase 7 — Confirm and continue

Present a summary:
- Screens confirmed + node IDs
- Token decisions (colors, fonts, spacing)
- Component inventory (what maps to existing, what needs building)
- Build order recommendation

Wait for confirmation, then proceed to `ui-brief.md`.

---

## Design system page in Figma (optional but high value)

After the token layer is written, build a Design System page in the Figma file using `figma-use`:
- Color swatches grouped by role, labeled with semantic names
- Typography scale with every size and weight labeled
- Live component examples matching the token layer exactly

This acts as a visual reference for the build — and for future sessions.
