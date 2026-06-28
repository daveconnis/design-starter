# Skill 2 — ui-template

**Trigger:** After the brief is approved, pick a template before writing any component code.

**Reads:** `@docs/refs/ux-flows.md` — if the brief describes a multi-screen flow (onboarding, checkout, auth, settings), read the matching flow pattern to understand the full screen sequence before picking templates for individual screens.

**Template source:** Two MCP servers are available — use both:
1. **Figma MCP** — browse the actual Untitled UI Figma file by frame/node ID. More precise. Use this when a Figma file URL is available in the project brief or `CLAUDE.md`.
2. **`untitledui` MCP** — structured component catalog queries. Use this when no Figma URL is configured, or to explore component variants after picking a frame.

---

## The Rule

**Never invent a layout archetype from scratch.**

Pick the nearest template from this index or from the MCPs. If nothing fits, flag it and ask — do not improvise a new page shape.

Using a template means:
- The page-level layout shell comes from a proven pattern
- Claude only writes the content layer (what goes inside the shell)
- Visual coherence across the app is maintained automatically

---

## How to browse templates with the MCP

### Step 1 — Check for a Figma file URL

Before browsing, check:
1. `docs/[project]-brief.md` → **Figma reference** section
2. `CLAUDE.md` → **Project overrides** table → Figma file URL row

If a URL is present, use the Figma MCP to browse real frames. If not, use the `untitledui` MCP.

### Step 2 — Browse with the Figma MCP (preferred)

When a Figma URL is available, open the **PRO LITE** file (template library) — not the project file. Use the Figma MCP to:
- Fetch page-level frames by name (e.g. "Dashboard", "Settings", "Login")
- Return the node ID for each matching frame
- Note the frame name and node ID for each recommended template

Present results like this:
```
Screen: Dashboard
→ Figma frame: "Dashboard - Overview" (node: 123:456)
→ Key components visible: metric cards, data table, sidebar nav
```

### Step 3 — Browse with the `untitledui` MCP (fallback or for detail)

The `untitledui` MCP server is configured in `.mcp.json`. Use it to:
- Browse page-level blocks: `"browse blocks for dashboard layout"`
- Find component variants: `"find sidebar navigation components"`
- Get implementation details: `"how do I use the Untitled UI data table?"`

Use this as a fallback when no Figma URL is set, or alongside the Figma MCP to explore specific component options within a chosen frame.

Always check at least one MCP source before building any layout from scratch.

---

## Template Index

These are the known starting points. Check the MCP for additional templates.

### App Shell Templates (for `app/(app)/` routes)

| Template | Use when |
|---|---|
| **Dashboard with sidebar** | Main product view, metrics, activity feed |
| **Sidebar navigation** | App with 4–8 top-level sections |
| **Sidebar with nested nav** | App with grouped/nested navigation |
| **Settings form** | User preferences, account settings — use `FormShell` from base/ |

### Data Templates

| Template | Component | Use when |
|---|---|---|
| **Data table** | `DataTableShell` (base/) | Lists, logs, records with filter+sort |
| **Chart dashboard** | Untitled UI chart components | Analytics, reports, metrics over time |
| **Calendar view** | Untitled UI calendar | Scheduling, date-based content |

### Auth Templates (for `app/(auth)/` routes)

| Template | Use when |
|---|---|
| **Login** | Email/password sign-in |
| **Login with social** | Sign-in with Google/GitHub etc. |
| **Signup** | New account creation |
| **Forgot password** | Password reset flow |

### Marketing Templates (for `app/(marketing)/` routes)

| Template | Use when |
|---|---|
| **Landing page** | Public product homepage |
| **Pricing page** | Plan comparison + CTA |

---

## How to Apply a Template

### For house primitives (base/ components):
Import directly and compose:
```tsx
import { DataTableShell } from "@/components/base/data-table-shell"
import { PageHeader } from "@/components/base/page-header"

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Users" description="Manage your team members" />
      <DataTableShell columns={columns} data={users} />
    </div>
  )
}
```

---

## When Nothing Fits

If no template in this index or in the Untitled UI MCP matches the screen:

1. State which templates you considered and why they don't fit
2. Propose the closest starting point and what adaptations are needed
3. Ask for approval before building

**Never silently invent a new layout.** The goal is a coherent product, not creative one-offs.

---

## Template Anatomy Reference

Every page in `app/(app)/` should follow this structure:

```
<page-layout>           ← from Untitled UI sidebar component or layout.tsx
  <page-header />       ← PageHeader from base/ — title + description + optional action
  <page-content>        ← one or more SectionShells
    <section-shell />   ← each major content group
  </page-content>
</page-layout>
```

Deviations from this structure need to be justified in the brief.
