# Component Candidates — Domain-Specific Tracker

Components built in projects that are **too domain-specific** to go directly into `design-starter/components/base/`.
Generic components now go to `components/base/` immediately via `ui-promote` — this list is for components
that started project-specific but may generalize over time.

When a pattern appears in **2+ projects**, run `ui-promote` to strip the domain logic and promote it.

---

## Watching (domain-specific, may generalize)

| Component | What it does | Project | File | Date added |
|---|---|---|---|---|
| `ModeBadge` | "Pre-season · S51 · Week 1" — sports season format | Outplay | `src/components/base/mode-badge.tsx` | 2026-04-23 |
| `Glossary` | auto-tokenizes text using a project data file | Outplay | `src/components/base/glossary.tsx` | 2026-04-23 |

---

## Ready to promote (2+ projects)

None yet.

---

## Promoted to `components/base/`

| Component | Promoted from | Date |
|---|---|---|
| `Tooltip` | Outplay | 2026-04-23 |
| `Tabs` | Outplay | 2026-04-23 |
| `Dialog` | Outplay | 2026-04-23 |
| `StatsRow` | Outplay | 2026-04-23 |

---

## How this works

- **Generic components** go to `design-starter/components/base/` immediately on first build via `ui-promote`. They don't appear in this list.
- **Domain-specific components** get logged here by `ui-critique`. They stay here until a second project needs something similar — then `ui-promote` strips the domain logic and promotes them.
- `ui-neuron-context` syncs this file across projects at every design-starter session start.
