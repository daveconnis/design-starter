# House Primitives Registry

**Check here before building any reusable UI pattern.**

- If the component you need is `✅ done` — import and use it.
- If it's `🔲 needed` — build it here, then mark it done.
- If it's missing entirely and you'd reach for it again — add a `🔲 needed` row, then build it.

Never rebuild a pattern that already exists. Never silently add a pattern without updating this file.

---

## Current Primitives

| Component | File | Status | What it provides |
|---|---|---|---|
| `PageHeader` | `page-header.tsx` | ✅ done | `title` + optional `description` + optional `action` slot |
| `SectionShell` | `section-shell.tsx` | ✅ done | Titled section with consistent padding + separator |
| `EmptyState` | `empty-state.tsx` | ✅ done | Icon slot + `title` + `description` + optional `action` |
| `DataTableShell` | `data-table-shell.tsx` | ✅ done | Search + filter bar + table + empty state wired together |
| `FormShell` | `form-shell.tsx` | ✅ done | Settings-style form wrapper with save/cancel footer |
| `NavItem` | `nav-item.tsx` | ✅ done | Sidebar nav link with icon + active state |
| `UserMenu` | `user-menu.tsx` | ✅ done | Avatar dropdown: profile, settings, billing, sign out |
| `LoadingShell` | `loading-shell.tsx` | ✅ done | Skeleton layout matching page structure (dashboard/table/settings/detail variants) |
| `Tooltip` | `tooltip.tsx` | ✅ done | Hover/focus popover — aria-describedby, top/bottom placement |
| `Tabs` / `TabList` / `Tab` / `TabPanel` | `tabs.tsx` | ✅ done | Controlled/uncontrolled tab switcher, full ARIA |
| `Dialog` | `dialog.tsx` | ✅ done | Native `<dialog>` modal — focus trap, Escape, backdrop click |

## Known Gaps

| Component | Status | What it should provide |
|---|---|---|
| `Sheet` / `Drawer` | 🔲 needed | Right-side panel for detail views and forms |
| `Toast` | 🔲 needed | Non-blocking feedback notification |
