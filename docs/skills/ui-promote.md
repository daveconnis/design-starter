# Skill — ui-promote

**Trigger:** Run when the user explicitly decides a component is ready for the shared library. Triggered by "promote this", "add to base", or similar. Never runs automatically.

**Purpose:** Act as a design system engineer. Evaluate the component for library fitness, rewrite it to be fully project-agnostic, and write it to `design-starter/components/base/`. Every component that passes through here becomes part of the shared library — built once, used everywhere.

---

## When this skill runs

**Always manual.** Never runs automatically. The user decides when something is ready for the shared library — not Claude.

When you're iterating on a component mid-session, iterate freely. When you're happy with the result, say "promote this" or "add to base". That's the trigger.

Never promote a half-finished iteration. The version that goes to `design-starter/components/base/` should be the version you're done with.

---

## Updating an existing base component

If a component already exists in `components/base/` but needs changes (new variant, prop addition, bug fix), run the audit in Step 2 on the **final modified version** before writing it back. The updated version replaces both:
- `$DS_PATH/components/base/[component-name].tsx`
- The current project's `components/base/[component-name].tsx`

Note the change in the registry row in `README.md` if the API changed.

---

## Step 1 — Classify the component

First, decide if this component belongs in the shared library at all.

**Goes to `components/base/` (agnostic):**
- Structural/layout patterns (panels, shells, cards, drawers)
- Interaction primitives (tooltip, dialog, tabs, popover)
- Data display patterns (stats row, metric card, data table shell)
- Feedback patterns (empty state, loading shell, toast)
- Navigation patterns (nav item, breadcrumb, user menu)

**Stays in the project (domain-specific):**
- Components that import or depend on project data files
- Components whose props only make sense in one domain (e.g. `season`, `tier`, `glossaryTerm`)
- Components that hardcode business logic that can't be generalized via props

If domain-specific: log to `docs/component-candidates.md` and stop. Do not promote.

If agnostic: continue to Step 2.

---

## Step 2 — Audit the component

Read the component and evaluate it on each of the following. Note every issue — don't fix yet.

### Prop API
- [ ] Are all props named generically? (`label` not `seasonLabel`, `children` not `statsContent`)
- [ ] Are required vs. optional props correctly identified?
- [ ] Do optional props have sensible defaults?
- [ ] Is the interface typed with a named `interface`, not inline types?
- [ ] Would a developer in a completely different project understand every prop name without reading the source?

### Variants and flexibility
- [ ] Does this component need size variants? (`sm`, `md`, `lg`)
- [ ] Does it need visual variants? (`default`, `muted`, `destructive`)
- [ ] Are variants that are implied by the current implementation exposed as props — or are they hardcoded to one option?
- [ ] Is there a `className` prop for escape-hatch overrides?

### Composability
- [ ] Should this be a compound component? (e.g. `<Tabs><TabList><Tab>` rather than a monolithic `<Tabs tabs={[...]} />`)
- [ ] Are children used where appropriate instead of data props for content?
- [ ] Can it be composed with other primitives without fighting the API?

### Token compliance
- [ ] Zero hardcoded hex, rgb(), or hsl() values
- [ ] Zero non-semantic Tailwind utilities (`text-gray-500`, `bg-blue-600`)
- [ ] All spacing on the 4px grid — no arbitrary values
- [ ] Radius uses `rounded-lg`, `rounded-md`, `rounded-sm` only

### Accessibility
- [ ] Interactive elements have correct ARIA roles
- [ ] Focus is managed correctly (trap for dialogs, restore on close)
- [ ] Keyboard navigation works (Escape closes, Enter/Space activates, arrow keys for groups)
- [ ] Icon-only elements have `aria-label`
- [ ] Motion respects `prefers-reduced-motion` if the component animates

### React hygiene
- [ ] `forwardRef` used if the component wraps a DOM element that callers might need to ref
- [ ] `displayName` set for compound components (aids React DevTools)
- [ ] No `useEffect` for things that can be derived from props
- [ ] Server Component compatible if no browser APIs or state are used (add `"use client"` only if needed)

---

## Step 3 — Propose the rewritten version

Show the audit findings and the rewritten component together. Format:

```
Design system review: `ComponentName`

Issues found:
- [Prop API] `seasonLabel` → rename to `label` (domain-specific name)
- [Variants] Size is hardcoded to md — add `size?: 'sm' | 'md' | 'lg'` prop
- [Token] `text-gray-400` → `text-muted-foreground`
- [A11y] Missing `aria-label` on close button

Rewritten for components/base:
[full component code]

Changes summary:
- Prop interface generalized: [list]
- Variants added: [list]
- Token fixes: [list]
- A11y additions: [list]

Write to design-starter/components/base/[component-name].tsx?
```

---

## Step 4 — On confirmation, write three things

1. **`$DS_PATH/components/base/[component-name].tsx`** — the reviewed, agnostic component
2. **`$DS_PATH/components/base/README.md`** — add a registry row:
   ```markdown
   | `ComponentName` | `@/components/base/component-name` | [one-line description] |
   ```
3. **`$DS_PATH/docs/component-candidates.md`** — if this component came from the candidates tracker, move it to the Promoted table

Also write the agnostic version to the **current project's** `components/base/` so it's immediately available to use.

---

## Step 5 — Use it

After writing, use the promoted primitive in the current build. Do not keep the pre-promotion version — the library version is now canonical.

---

## Design System Rules (non-negotiable for anything in `components/base/`)

- **No project imports.** Zero imports from project data files, API clients, or business logic.
- **No hardcoded content.** Labels, copy, and data come through props or children — never embedded.
- **Token-only styling.** No raw color values anywhere in the component.
- **Prop-driven variants.** If a visual variant exists, it's exposed as a prop — not duplicated as a separate component.
- **One component, one responsibility.** If it does two things, split it.
- **Document the props.** Each prop gets a one-line JSDoc comment explaining what it controls.
