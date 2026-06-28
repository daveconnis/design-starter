# design-starter

Next.js 15 + Tailwind v4 starter. House primitives shaped by Untitled UI Figma decisions. Clone, skin, build.

---

## After cloning from the GitHub template

Create `.design-starter-path` in your project root pointing to wherever `tools/design-starter` lives on your machine. Cross-project search (`ui-context`, `ui-promote`) won't work without it.

```
/Users/yourname/Github/tools/design-starter
```

Then update the `agentation-install.sh` call in `docs/setup.md` to match that path.

---

## What's installed

**Framework**
- Next.js 15, App Router, React 19, TypeScript strict

**Styling**
- Tailwind v4 (CSS-first — no `tailwind.config.ts`)
- Token layer: `app/globals.css` — the only file that changes per project
- Icons: `@untitledui/icons` — always use icon components, never Unicode characters or emoji. PRO: `@untitledui-pro/icons` (requires registry auth — note style in Project overrides). Sizes: `size-4` inline, `size-5` standalone, `size-10` empty states.

**Animation**
- Motion (`motion/react`) — for mount/unmount, layout shifts, staggered lists. Standard patterns in `docs/refs/ui-polish.md`.
- Tailwind `transition-` — for always-visible hover/focus states only

**Component layers — always in this order**

| Layer | Location | What's there |
|---|---|---|
| House primitives | `components/base/` | PageHeader, SectionShell, EmptyState, DataTableShell, FormShell, NavItem, UserMenu, LoadingShell, Tooltip, Tabs, Dialog |
| shadcn atoms | `components/ui/` | Button, Input, Badge, Card, Select, Checkbox, Label, Table, and more — check the folder |
| Build new | inline or `components/base/` | Only when nothing above fits |

---

## Always read before writing any UI

@docs/design.md — token reference, component defaults, typography rules, anti-patterns

---

## Rules (always active)

- **House primitives first.** Check `components/base/` before `components/ui/` before building anything new.
- **Token-only styling.** No hardcoded hex, rgb(), or hsl() in components. Tailwind token classes or `var(--*)` only.
- **Never invent tokens.** Only use variables defined in `app/globals.css`.
- **4px spacing grid.** All padding/margin/gap must be multiples of 4px. No `p-[18px]`.
- **44px minimum touch target** on all interactive elements (`min-h-11`).
- **One primary action per page.** One `variant="default"` button. Everything else is secondary or ghost.
- **TypeScript strict.** No `any`. No `@ts-ignore` without explanation.
- **No `console.log` in committed code.**
- **Motion for mount/unmount.** Use `AnimatePresence` + Motion variants when components conditionally render — not CSS `@keyframes`.
- **Never start from a blank page.** Pick a template from `ui-template.md` before writing any layout.
- **Plan before building.** Any task touching 3+ files requires stating the plan and getting confirmation first.
- **Verify before done.** Never mark UI complete without confirming it renders with real tokens and no TypeScript errors.

## Security (always active)

- **No password auth.** Default to email OTP + passkeys. Never implement passwords without explicit instruction.
- **Fail closed.** No silent auth bypasses, no open endpoints, no "not configured" states that still grant access.
- **No secrets in client code.** API keys must be runtime user input or server-side only.

---

## Skills

Skills live in `docs/skills/`. Read them when the situation calls for it.

### Always read when generating UI

| Skill | When |
|---|---|
| `@docs/skills/ui-generate.md` | Before writing any component — search-before-build, generation rules, code quality |
| `@docs/skills/ui-critique.md` | Before returning any UI output — self-grade and fix failures |

### Read at session start

| Skill | When |
|---|---|
| `@docs/skills/ui-context.md` | Once per session — syncs component awareness, presents project summary |

### Read when planning

| Skill | When |
|---|---|
| `@docs/skills/ui-architecture.md` | New project or feature — map objects to nav levels before any design work |
| `@docs/skills/ui-brief.md` | Before building a screen — align on surface, user, tone, focal action |
| `@docs/skills/ui-template.md` | After brief — pick layout template before writing code |

### Read for Figma work

| Skill | When |
|---|---|
| `@docs/skills/ui-explore.md` | No approved layout yet — explore 2–3 directions in Figma with real Untitled UI components |
| `@docs/skills/ui-figma-build.md` | Before any Figma canvas work — structure rules, layer naming, component usage |
| `@docs/skills/ui-ingest.md` | Figma designs approved — extract tokens, write build prompt, map components |
| `@docs/skills/ui-figma.md` | After ingest — iterative review loop until frame is approved |
| `@docs/skills/ui-spec.md` | No Figma yet — concept → Figma build plan |

### Read for component management

| Skill | When |
|---|---|
| `@docs/skills/ui-promote.md` | User says "promote this" — moves component to global base. Never automatic. |

### Reference files (loaded by skills — read directly only when relevant)

| File | Contains |
|---|---|
| `docs/refs/ui-polish.md` | Motion patterns, easing values, hover/focus states, shadows, typography craft |
| `docs/refs/ux-psychology.md` | Cognitive load, Hick's Law, Gestalt, animation timing |
| `docs/refs/ux-flows.md` | Onboarding, auth, dashboard, settings flow patterns |

---

## Project structure

```
app/
  (app)/       ← authenticated product routes
  (auth)/      ← login, signup
  (marketing)/ ← public pages
  globals.css  ← token layer — only file that changes per project
  layout.tsx   ← root layout, font variables
components/
  base/        ← house primitives — check here first
  ui/          ← shadcn atoms — check here second
lib/           ← utilities, server actions, API clients
docs/
  design.md    ← constraint spec — always read before UI work
  skills/      ← skill files
  refs/        ← reference files
```

---

## Project overrides

> Declare here anything that differs from design-starter defaults. This section takes precedence over everything else in this file and in `docs/design.md`. If it's not listed here, design-starter defaults apply.

| Default | This project |
|---|---|
| Icons: `@untitledui/icons` (line style) | ← note if using PRO + which style (duocolor, duotone, solid) |
| Fonts: set by ui-ingest | ← override here if known before ingest |
| Dark mode: supported via `.dark` | ← note if light-only |
| Borders: 1px `border-border` | ← note if using tonal layering instead |
| Desktop + mobile | ← note if desktop-only |
| Radius: `rounded-lg` (0.5rem) | ← note if different |
| Figma — House Primitives | none ← paste URL; the shared component library file |
| Figma — PRO LITE | none ← paste URL; used by `ui-spec` + `ui-template` |
| Figma — PRO VARIABLES | none ← paste URL; used by `ui-ingest` |
| Figma — project file | none ← paste URL; used by `ui-ingest` |

Delete rows that match the default. Only keep rows where this project differs.

---

## Tailwind v4 notes

- No `tailwind.config.ts` — configuration lives in `app/globals.css`
- Token mappings: `@theme inline { --color-*: var(--*); }`
- Actual values: `:root { --background: hsl(...); }`
- Dark mode: `.dark { --background: hsl(...); }`
