# Skill — ui-figma-build

**Trigger:** Read before any Figma design work in a session — before the first `figma-use` call, before building any frame or component in Figma.

**Purpose:** Give Claude the rules it needs to produce well-structured, consistent Figma designs from the start. Without this, Claude generates flat frames with no auto layout, unnamed layers, and fake components instead of real library components.

---

## Step 1 — Read project design direction

Before touching the canvas, read the project's design direction from `CLAUDE.md` → Project overrides table:

- **Fonts** — what font families are in use
- **Radius** — what border radius
- **Density** — desktop-first vs mobile-first, airy vs dense
- **Figma — PRO LITE** — the Untitled UI template library URL (browse page templates)
- **Figma — PRO VARIABLES** — the Untitled UI token library URL (variables)
- **Figma — project file** — the project's design file URL
- **Figma — House Primitives** — the shared component library URL (if set)

If the project file URL is present, open it before designing. If the House Primitives URL is present, confirm it's available as a subscribed library before building anything.

---

## Step 2 — Pre-flight check

Before creating any frames:

1. Run `search_design_system` to confirm which libraries are available (Untitled UI PRO, House Primitives)
2. Note the exact component names available — you'll use these, not approximate them
3. Check the target Figma file for existing conventions: frame naming, page structure, component usage

If Untitled UI PRO is not subscribed, flag it and stop — do not proceed with fake components.

---

## Structure rules (non-negotiable)

### Auto layout
- **Every frame uses auto layout.** No exceptions — no fixed-position frames, no manual spacing
- Direction: `vertical` for pages and sections, `horizontal` for rows and nav items
- Padding: use multiples of 4 (8, 12, 16, 24, 32px)
- Gap: use multiples of 4. Tight (4–8px) = same group. Medium (16px) = related. Wide (32px) = section break
- Alignment: left-aligned for content, not centered (app UI, not marketing)

### Layer naming
- Every frame: descriptive name matching the screen or section (`Dashboard / Header`, not `Frame 23`)
- Every component instance: the component name (`Button / Primary`, not `Rectangle 4`)
- Groups are a last resort — prefer frames with auto layout
- No unnamed layers in the final output

### Component usage
- **Use real library components, not drawn approximations.** If Untitled UI has a Button, use it — don't draw a rectangle with text
- Check Untitled UI PRO first for any standard UI pattern (buttons, inputs, badges, cards, navs, modals)
- Check House Primitives library second for any component that maps to `components/base/`
- Only draw custom nodes (rectangles, text) when no library component exists for the pattern
- Set component properties (variant, size, state) rather than detaching and modifying

### Variables and tokens
- All colors must use Figma variables — never raw hex values
- If the PRO VARIABLES library is subscribed, use its semantic variables (`Color/Primary`, `Color/Background`, etc.)
- Radius: use the radius variable, not a hardcoded value
- Typography: use text styles from the library, not manually set font values

### Hierarchy
- Every screen has **one primary action** — use the primary button variant once
- Section structure: page frame → section frames → content frames → components
- Text hierarchy: heading → body → secondary — never the same size for both heading and body
- Page-level frames sit on the top-level canvas; do not nest pages inside each other

---

## What NOT to do

- Don't draw buttons, inputs, or cards by hand when a library component exists
- Don't use raw hex colors — always variables
- Don't create fixed-width/height frames that don't respond to content
- Don't stack items without auto layout
- Don't use the same font size for headings and body
- Don't add decorative elements that don't communicate anything
- Don't leave layers named Frame 1, Rectangle 12, Group 8, etc.
- Don't detach components unnecessarily — use component properties instead

---

## After designing

When the design is ready to review, take a screenshot of the frame and confirm with the user before proceeding to `ui-ingest`. The design should look intentional, not assembled.
