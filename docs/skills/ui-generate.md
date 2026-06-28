# Skill 3 — ui-generate

**Trigger:** Brief is approved. Template is selected. Now build.

**Reads:**
- `@docs/refs/ui-polish.md` — animation easing, hover/focus patterns, shadow scale, component-specific craft details
- `@docs/refs/ux-writing.md` — grammar, empty state copy rules, number formatting, inclusive language
- `@docs/[project]-brief.md` — voice and tone for this project (if it exists)

---

## Pre-generation Checklist

Before writing a single line of component code, confirm:

- [ ] `docs/design.md` has been read in full this session
- [ ] The brief is documented (or restated) at the top of the new file
- [ ] The template starting point is identified
- [ ] `components/base/README.md` has been checked for relevant primitives
- [ ] If a Figma project file URL is set in CLAUDE.md, the relevant frame is open via Figma MCP

If any of these is unchecked, do those steps first.

---

## Component Priority

Always follow this order — do not skip levels:

### 1. Search before building

Before writing any component code, search for an existing version. Do this every time, for every component.

**Check global base first:**
```bash
DS_PATH=$(cat docs/.design-starter-path 2>/dev/null)
find "$DS_PATH/components/base" -name "*.tsx" 2>/dev/null | sort
```

If the component exists in global base: read it, use it as the starting point, adapt tokens to this project. Show what changed as a diff:
```diff
- className="text-2xl font-semibold"
+ className="text-xl font-semibold"
```

If not in global base, search all registered projects:
```bash
DS_PATH=$(cat docs/.design-starter-path 2>/dev/null)
grep "^|" "$DS_PATH/docs/projects.md" 2>/dev/null \
  | grep -v "^| Project" \
  | awk -F'|' '{print $3}' \
  | tr -d ' ' \
  | while read -r path; do
      find "$path/components/base" -name "[component-name].tsx" 2>/dev/null
    done
```

- **Found in one project:** read it, use it as reference, show diff of what changed
- **Found in multiple projects with differences:** use `figma-use` to place both versions side by side in the project's Figma file and take a screenshot — present the visual comparison, let the user choose
- **Found nowhere:** build from scratch

### 2. `components/base/` — check README registry

After confirming nothing exists across projects, check `components/base/README.md` for relevant primitives before writing a single line.

### 3. Build new

Build only when nothing suitable exists. Build in `components/base/` if the component will be used more than once on this screen. Build inline if it's genuinely a one-off.

---

## Building from Figma

If a Figma project file URL is set in `CLAUDE.md → Project overrides`, use the Figma MCP to reference the relevant frame actively during generation — not just at ingest. Check it as you build each section, not once at the start.

### What to check in Figma while coding

- **Component identity** — is this an Untitled UI PRO component, a house primitive pattern, or a custom one-off? That determines which code layer to use.
- **Spacing** — read auto layout gap and padding values from the frame. Map to the nearest 4px grid value.
- **Typography hierarchy** — confirm heading vs body vs label levels match `docs/design.md` typography rules.
- **Interactive states** — if the frame shows hover, active, or disabled states, implement all of them. Don't assume.
- **Content** — use the actual copy from the Figma frame, not placeholder text.

### Figma component → code layer mapping

| What you see in Figma | Use in code |
|---|---|
| Untitled UI PRO component (Button, Input, Badge, etc.) | shadcn equivalent in `components/ui/` |
| Repeated layout pattern (page header, empty state, data table) | House primitive in `components/base/` |
| One-off layout or composition | Inline in the page/view file |
| Custom component not in any library | Build new in `components/base/` if reusable, inline if not |

### Fidelity rule

Capture design intent, not exact pixel measurements. If the Figma frame shows `14px` gap and the nearest grid value is `p-3` (12px) or `p-4` (16px), use whichever matches the visual weight — don't use `gap-[14px]`. The 4px grid is non-negotiable; the Figma frame informs judgment calls within it.

---

## Generation Rules

### Tokens
- Use Tailwind semantic classes: `bg-primary`, `text-muted-foreground`, `border-border`
- Use `rounded-lg`, `rounded-md`, `rounded-sm` — never `rounded-[10px]` or arbitrary values
- Never write hex, rgb(), or hsl() inline in component JSX or className strings
- Font families via `font-sans` and `font-mono` classes only

### Spacing
- 4px grid: `p-1` (4px), `p-2` (8px), `p-3` (12px), `p-4` (16px), `p-6` (24px), `p-8` (32px)
- Section gap: `space-y-8` or `gap-8`
- Card internal padding: `p-4` (default), `p-6` (spacious)
- Between sibling cards: `gap-4`
- No arbitrary spacing: never `p-[18px]`, `mt-[22px]`, etc.

### Typography
- Page title: `text-2xl font-semibold tracking-tight`
- Section labels: `text-xs font-mono uppercase tracking-wider text-muted-foreground`
- Body: `text-sm text-foreground`
- Secondary text: `text-sm text-muted-foreground`
- Data values: `font-mono text-sm tabular-nums`

### Layout
- Every screen has **one primary action** (solid primary button)
- Use `SectionShell` to group related content
- Use `PageHeader` at the top of every page-level component
- Sidebar navigation uses `NavItem` components

### Interaction states
Every interactive element must have:
- `:hover` state (Tailwind `hover:` prefix)
- `:focus-visible` state (Tailwind `focus-visible:` prefix)
- Disabled state: `disabled:opacity-50 disabled:cursor-not-allowed`
- Minimum height: `min-h-11` (44px) on all clickable/tappable elements

---

## What "Not Generic" Looks Like

These are the specific moves that separate intentional design from assembled-looking output:

1. **Section labels are small and mono.** `text-xs font-mono uppercase tracking-wider text-muted-foreground` — not `text-sm font-semibold text-gray-500`.

2. **Numbers use tabular-nums.** Any metric, stat, or table cell with a number gets `tabular-nums`. It's one word that makes dashboards look real.

3. **Primary color is used sparingly.** The primary action button, active nav item, focus rings, and one accent element. Not everywhere.

4. **Cards have a hover state.** Even if cards aren't clickable, interactive card-adjacent elements (edit, expand) should have perceptible hover feedback.

5. **Empty states aren't empty.** Every list, table, or data view has a proper `EmptyState` component — not a blank container.

6. **Loading states match the layout.** Use `LoadingShell` that mirrors the loaded page structure. Not a spinner in the center of the page.

7. **Destructive actions are never primary.** Delete buttons are always red/destructive variant — never the page's primary CTA.

---

## Code Quality Rules

- **No `any` in TypeScript.** Type everything.
- **Props are typed with interfaces.** Not inline type literals.
- **Server Components by default** in Next.js App Router. Add `"use client"` only when state or browser APIs are needed.
- **No hardcoded strings** for user-facing copy — put them in the component props or a constants file.
- **Accessible markup:**
  - All images have meaningful `alt` text (or `alt=""` if decorative)
  - All form inputs have associated visible labels
  - All icon-only buttons have `aria-label`

---

## File Structure Convention

```
app/
  (app)/
    [feature]/
      page.tsx            ← Server Component, data fetching
      [feature]-view.tsx  ← Client Component, interactivity
      columns.tsx         ← Table column definitions (if data table)
components/
  base/                   ← House primitives (standalone, no component lib imports)
```

---

## After Building

Run Skill 4 (`ui-critique`) on the final output before returning anything to the user.

If you built something new that feels reusable across projects, note it at the end of your output:
```
💡 `ComponentName` could be a good candidate for global base — say "promote this" if you want to add it.
```

Do not promote automatically. Wait to be asked.
