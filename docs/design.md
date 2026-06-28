# design.md — UI Constraint Spec

> **STATUS: DESIGN-STARTER DEFAULTS — token values not yet project-specific.**
>
> This file contains neutral defaults from design-starter. Project-specific token decisions
> (colors, radius, type, density) are written here by `ui-ingest` after Figma frames exist.
> Until `ui-ingest` has run, do not treat the token values in this file as resolved for this project.
> Rules and constraints (spacing grid, touch targets, anti-patterns, etc.) apply immediately.

> Read this file in full before writing any UI. All rules are auditable. No vague directives.

## Design Reference Layer

**Untitled UI (PRO)** is the visual reference for this project. It lives in Figma — it is never imported into the codebase directly.

Its role:
- Source of layout decisions, spacing craft, and visual polish
- Used to skin pages in Figma *before* Claude touches code
- Screenshots/exports from Figma feed into `ui-ingest` to extract token decisions only

The code layer is built entirely from **house primitives** in `components/base/` — standalone Tailwind compositions shaped by Untitled UI Figma decisions. There is no React package import from Untitled UI. Design patterns flow in via `ui-ingest` (tokens) and Figma MCP (layout reference), then get implemented as house primitives or composed from them.

---

---

## 1. Non-Negotiables

- **Token-only values.** Never hardcode hex, rgb(), or hsl() values in components. Use Tailwind token classes (`bg-primary`, `text-muted-foreground`) or CSS variables (`var(--primary)`).
- **Never invent new tokens.** Only use variables defined in `styles/globals.css`. If a color isn't there, don't add it inline — update the token file or ask.
- **Never start from a blank page.** Always pick the nearest template from `docs/skills/ui-template.md` before writing any layout code.
- **House primitives first.** Use `components/base/` before reaching for raw shadcn `components/ui/`. Build a new component only if nothing in base/ fits.
- **Zero `!important`.** If you need it, the specificity architecture is wrong.
- **44px minimum touch target** on any interactive element. Use `min-h-11` (44px) as the floor.
- **Spacing on 4px grid.** All margin, padding, and gap values must be multiples of 4px (`p-1`=4px, `p-2`=8px, etc.). No arbitrary values like `p-[18px]`.
- **TypeScript strict.** No `any`. No `@ts-ignore` without an explanation comment.
- **No `console.log` in committed code.**
- **Every element must earn its pixel.** Default to removal. If you can't explain why an element is there, take it out. Decoration that doesn't communicate is noise.

---

## 2. Token Reference

These are the only color/style values available. Use Tailwind class names (left column) — never the raw CSS variables in component JSX.

### Colors
| Tailwind class | Purpose |
|---|---|
| `bg-background` / `text-foreground` | Page canvas and body text |
| `bg-card` / `text-card-foreground` | Card and panel surfaces |
| `bg-muted` / `text-muted-foreground` | Subtle backgrounds, secondary text |
| `bg-primary` / `text-primary-foreground` | Primary action, brand emphasis |
| `bg-secondary` / `text-secondary-foreground` | Secondary action, alternative surface |
| `bg-accent` / `text-accent-foreground` | Hover states, highlighted items |
| `bg-destructive` / `text-destructive-foreground` | Delete, error, irreversible action |
| `bg-success` / `text-success-foreground` | Confirmation, positive status |
| `bg-warning` / `text-warning-foreground` | Caution, non-critical alert |
| `border-border` | Default border |
| `border-input` | Form element borders |
| `ring-ring` | Focus rings |
| `bg-sidebar` / `text-sidebar-foreground` | Sidebar-specific surfaces |
| `text-sidebar-primary` | Sidebar active item |

### Radius
| Class | Value |
|---|---|
| `rounded-lg` | `var(--radius)` (default 0.5rem) |
| `rounded-md` | `var(--radius) - 2px` |
| `rounded-sm` | `var(--radius) - 4px` |
| `rounded-full` | 9999px (pill) |

### Typography
Fonts are set via CSS variables. Apply via Tailwind's `font-sans` and `font-mono` classes.

---

## 3. Component Defaults

These are the default patterns for common UI elements. Build them as house primitives in `components/base/` or compose from existing primitives. Use the Figma MCP to browse Untitled UI PRO LITE for visual reference on any of these.

| Component | Default | Notes |
|---|---|---|
| Button (primary action) | Solid primary color | One per page — the thing the user should do |
| Button (secondary action) | Border, no fill | Secondary actions |
| Button (tertiary/ghost) | No border, subtle hover | Low-priority actions |
| Button (destructive) | Red variant | For delete/irreversible actions only |
| Badge (status) | Muted background | Neutral state indicators |
| Badge (new/featured) | Primary background | Highlights, new features |
| Badge (error) | Red/destructive | Error and warning states |
| Card | Default surface | No decoration — content does the work |
| Input / Textarea | Default | Always pair with a visible label |
| Dialog | Default | For modal confirmations requiring focus |
| Sheet / Drawer | Right side | For detail panels, forms, and context |
| Toast / Notification | Non-blocking | Feedback only — not for errors requiring action |

---

## 4. House Primitives Catalog

These live in `components/base/`. Always check here before building anything new.

**What house primitives are:** Standalone Tailwind compositions shaped by Untitled UI Figma decisions. Pre-wired with the project's specific patterns (section label style, spacing, active states). They reduce repetition and enforce consistency — Claude reaches for them instead of rebuilding `EmptyState` from scratch each time.

**What they are not:** Wrappers around any external React package. All styling is via Tailwind token classes only. No hardcoded values. These are universal patterns — present in every project. Domain-specific components (metric cards, plan badges, stats rows) live in their own project's `components/base/` and are found via search-before-build.

| Component | Import path | What it provides |
|---|---|---|
| `PageHeader` | `@/components/base/page-header` | `title` + optional `description` + optional `action` slot |
| `SectionShell` | `@/components/base/section-shell` | Titled section with consistent padding + separator |
| `EmptyState` | `@/components/base/empty-state` | Icon/illustration slot + `title` + `description` + optional `action` |
| `DataTableShell` | `@/components/base/data-table-shell` | Filter bar + table + empty state wired together |
| `FormShell` | `@/components/base/form-shell` | Settings-style form wrapper with save/cancel footer |
| `NavItem` | `@/components/base/nav-item` | Sidebar nav link with icon + active state |
| `UserMenu` | `@/components/base/user-menu` | Avatar dropdown: account, billing, sign out |
| `LoadingShell` | `@/components/base/loading-shell` | Skeleton layout matching the page structure |
| `Tooltip` | `@/components/base/tooltip` | Hover/focus popover — aria-describedby, top/bottom placement |
| `Tabs` | `@/components/base/tabs` | Controlled/uncontrolled tab switcher, full ARIA |
| `Dialog` | `@/components/base/dialog` | Native `<dialog>` modal — focus trap, Escape, backdrop click |

---

## 5. Composition Rules

- **One focal action per page.** Every screen has one thing a user should do next. That element gets `variant="default"` (primary). Everything else is secondary or ghost.
- **2–3 dominant zones.** Don't scatter content into 6+ visually equal sections. Group related things. Create clear visual hierarchy between zones.
- **Page title → section label → body → metadata.** Maintain a consistent 4-level text hierarchy. Never use large bold text in the same size for both headings and body.
- **Section labels are small and quiet.** Use `text-xs font-mono uppercase tracking-wider text-muted-foreground`. They orient, not dominate.
- **Prefer asymmetry.** Perfectly centered hero-style layouts feel like marketing. App UIs are left-aligned, top-anchored, and information-dense.
- **Spacing is semantic, not decorative.** Gap size communicates relationship strength. Tight (4–8px) = same group. Medium (16px) = related but distinct. Wide (32px) = section break. Vast (64px+) = context shift. Violating this makes layouts feel random even when values are technically on-grid.
- **One display-scale focal point per dashboard.** If there's a hero metric — the number the whole screen is about — give it `text-4xl` or larger and let everything else be smaller. One anchor. Not three competing large numbers.
- **Empty states must say something.** Never render an empty container — provide a message and, where relevant, a CTA.

---

## 6. Typography Rules

| Element | Classes |
|---|---|
| Page title | `text-2xl font-semibold tracking-tight` |
| Section heading | `text-lg font-medium` |
| Section label (above content) | `text-xs font-mono uppercase tracking-wider text-muted-foreground` |
| Body copy | `text-sm text-foreground leading-relaxed` |
| Secondary / description | `text-sm text-muted-foreground` |
| Data values / numbers | `font-mono text-sm tabular-nums` |
| Code | `font-mono text-sm bg-muted px-1 py-0.5 rounded-sm` |

Rules:
- **Sentence case** for all UI labels and button text. Not Title Case. Not ALL CAPS (except section labels above).
- **Typography budget per screen: max 2 font families, 3 sizes, 2 weights.** If you need more, the hierarchy is broken. Simplify the layout before adding type variety.
- **No bold body copy.** `font-medium` (500) is the max weight for body text.
- **Number values use `tabular-nums`.** Prevents shifting in tables and dashboards.

---

## 7. Iconography

- **Library:** `@untitledui/icons` (free, 1,100+ line-style icons) — default. If PRO registry is configured, use `@untitledui-pro/icons` (4,600+ icons, 4 styles).
- **Never use Unicode characters or emoji as icons.** No `✕`, `›`, `✎`, `•` or any other character substituting for an icon. Always use a proper icon component.
- **Micro:** `size-3.5` (14px) — tight data contexts only (trend indicators, inline badges)
- **Inline:** `size-4` (16px) — buttons, nav items, menu items, form icons
- **Standalone:** `size-5` (20px) — standalone decorative or navigational icons
- **Large / expressive:** `size-10` (40px) — empty state icons only
- **Color:** Always inherit from context (`text-muted-foreground`, `text-foreground`, etc.) — never hardcode icon color
- **Accessibility:**
  - Decorative icons (next to a label): `aria-hidden`
  - Icon-only buttons: must have `aria-label` on the button element
  - Never use an icon as the sole indicator of meaning — always pair with a label or tooltip

```tsx
import { SearchLg, Inbox01, XClose } from "@untitledui/icons"

// Decorative — label is adjacent
<SearchLg className="size-4 text-muted-foreground" aria-hidden />

// Icon-only button — needs aria-label
<button aria-label="Search">
  <SearchLg className="size-4" aria-hidden />
</button>

// Empty state
<Inbox01 className="size-10 text-muted-foreground/50" aria-hidden />

// Close/dismiss
<XClose className="size-4" aria-hidden />
```

**PRO access:** Set up the private registry once, then install `@untitledui-pro/icons`. Check your Untitled UI account for the registry URL and auth token. Note in `CLAUDE.md → Project overrides` which icon style you're using (line, duocolor, duotone, solid).

---

## 8. Anti-Patterns

These make UIs look AI-generated. Avoid unconditionally.

**Colors**
- Hardcoded hex or rgb() anywhere in component files
- Bootstrap gray `text-[#6B7280]` or equivalent
- `text-blue-500` or `bg-blue-600` instead of semantic tokens
- Gradients as decorative backgrounds (only use for data/charts with meaning)
- Dark overlays heavier than `bg-black/50`

**Typography**
- `font-bold` on paragraphs or card body text
- Large `text-4xl`+ headings inside app shells (fine in marketing, wrong in dashboards)
- All-caps labels that aren't using the section-label pattern above
- Mismatched heading sizes in adjacent sections

**Layout**
- A layout that puts everything in perfectly equal-weight boxes
- Every card having the same visual weight (no hierarchy)
- No visible primary action — user can't tell what to do
- Sidebar or header with too many competing primary-colored items
- More than one "hero" element on a page
- Zebra striping on tables (use row hover state instead — `hover:bg-muted/50`)
- Chart legends when direct labeling is possible (label the line/bar/segment directly)

**Interaction**
- Missing `:hover` states on any interactive element
- Missing `:focus-visible` on any interactive element
- Disabled buttons without `opacity-50 cursor-not-allowed`
- Click targets under 44px height

**Spacing**
- `p-[18px]` or any arbitrary spacing not on the 4px grid
- Inconsistent padding between sibling cards
- No visual gap between major page sections (everything feels like one block)
