# Skill 4 — ui-critique

**Trigger:** Run immediately after generation. Do not return output to the user until this checklist passes or you have fixed all failures.

---

## How to Run This Skill

Go through each checklist item. For each item:
- **Pass** → mark it ✓ and continue
- **Fail** → fix it in the code immediately, then mark it ✓

After running all 5 checklists, report the results in this format at the bottom of your response:

```
---
**Critique pass:**
- Visual Hierarchy ✓
- Token Compliance ✓ (fixed: removed hardcoded #374151 from badge, replaced with text-foreground)
- Spacing ✓
- Interaction ✓ (fixed: added hover state to card action button)
- Anti-generic ✓

Template used: dashboard-01
Primitives used: PageHeader, MetricCard (×4), DataTableShell, SectionShell
Custom components logged: Tooltip, Tabs — added to docs/component-candidates.md
```

If you had to fix something, describe what you fixed. This is the record of what the critique loop caught.

---

## Checklist 1 — Visual Hierarchy

- [ ] There is exactly one primary action on this page/screen. It uses `variant="default"` (solid primary). All other actions are `variant="outline"`, `variant="ghost"`, or `variant="destructive"`.
- [ ] There is a clear 3-level text hierarchy: heading → body → metadata. You can identify each level visually without reading the words.
- [ ] Section labels (if present) use `text-xs font-mono uppercase tracking-wider text-muted-foreground`. They look quieter than body text, not louder.
- [ ] The most important content on the page has the most visual weight. The least important content is visually quietest.

---

## Checklist 2 — Token Compliance

- [ ] Zero hardcoded hex values anywhere in the component (search for `#` in className strings and CSS-in-JS)
- [ ] Zero inline `rgb()` or `hsl()` in component files
- [ ] Zero arbitrary color values: no `text-[#374151]`, no `bg-[rgba(0,0,0,0.1)]`
- [ ] All border-radius values use `rounded-lg`, `rounded-md`, `rounded-sm`, or `rounded-full` — no `rounded-[10px]`
- [ ] Font families use `font-sans` and `font-mono` classes only — no `font-['Inter']` or `font-family: Arial`
- [ ] No Tailwind color utilities bypassing tokens: no `text-gray-500`, `bg-blue-600`, `text-red-500` (use semantic tokens: `text-muted-foreground`, `bg-primary`, `text-destructive`)

---

## Checklist 3 — Spacing

- [ ] All padding and margin values are on the 4px grid: `p-1`, `p-2`, `p-3`, `p-4`, `p-5`, `p-6`, `p-8`, `p-10`, `p-12`. No arbitrary values like `p-[18px]`.
- [ ] Cards have consistent internal padding. If one card uses `p-4`, all sibling cards use `p-4`.
- [ ] Major section gaps use `gap-8` or `space-y-8` (32px). Section-internal gaps use `gap-4` or `gap-3`.
- [ ] The space between the page header and first content section is visually larger than the space between items within a section.

---

## Checklist 4 — Interaction

- [ ] Every `Button` has a visible `:hover` state (this is automatic with shadcn, but verify custom buttons)
- [ ] Every `Input`, `Textarea`, and `Select` has a `:focus-visible` ring using the `ring-ring` token (automatic with shadcn defaults — verify custom form elements)
- [ ] Every disabled interactive element has `disabled:opacity-50 disabled:cursor-not-allowed`
- [ ] No interactive element (button, link, input) is shorter than 44px (`min-h-11`)
- [ ] Icon-only buttons have `aria-label` attributes
- [ ] Form inputs have associated `<Label>` components (not just placeholder text)

---

## Checklist 5 — Anti-generic

At least 3 of these 5 must be true:

- [ ] Section labels use `font-mono` (this single choice immediately lifts the design above generic)
- [ ] Number values in tables or metric cards use `tabular-nums` and `font-mono`
- [ ] Empty states use the `EmptyState` component — no blank containers
- [ ] Loading states use `LoadingShell` or skeleton components — no centered spinner
- [ ] The primary token color (`bg-primary`) appears in at most 3 places on the page (used sparingly = feels intentional)

If fewer than 3 are true, identify which ones can be applied and apply them before continuing.

---

## Agentation Visual Review

**When to run:** After the 5 checklists pass, if a dev server is running at localhost.

If `agentation-mcp` is connected:

1. Call `agentation_get_all_pending` — check for any annotations the user has added via the browser toolbar.
2. For each annotation: read the CSS selector, file path, and user note. Go fix the issue in the source file.
3. After each fix, call `agentation_resolve` with a one-sentence summary of what changed.
4. If no pending annotations exist, prompt the user once:

```
Dev server is running. Open Agentation in your browser at localhost:[port] and click any element that looks wrong — add a note and I'll fix it. Or say "done" to wrap up.
```

Add to the critique report:
```
Agentation: [n] annotations resolved — [brief summary]
```
Or if no annotations: `Agentation: none pending`

If `agentation-mcp` is not connected or no dev server is running, skip silently.

---

## When to Escalate (Not Auto-Fix)

Some critique failures are design decisions, not bugs. Escalate to the user if:

- The brief specified a single-surface layout but hierarchy suggests it should be split
- The template choice no longer seems right after seeing the content
- Token compliance would require changing the brief's stated tone

In those cases, describe the tension and ask which direction to take. Don't silently redesign.

---

## Custom Component Log

After every critique pass, check what was built this session. For any component that:
- Lives in `components/base/` but **isn't** in `design-starter/components/base/` (i.e. it's a project-specific custom)
- Is reusable beyond this screen

Append it to the **local** `docs/component-candidates.md` in this project (create the file if it doesn't exist):

```markdown
# Component Candidates — [Project Name]

| Component | What it does | File | Date |
|---|---|---|---|
| `ComponentName` | one-line description | `src/components/base/component.tsx` | YYYY-MM-DD |
```

Add to the critique report:
```
Custom components logged: [ComponentName, ComponentName] — added to docs/component-candidates.md
```

Or if nothing new: `Custom components: none this session`

**Do not log:** project-specific components that carry domain logic (e.g. a glossary component tied to a specific data file, a badge hardcoded to a sport's season format). Only log patterns that could reasonably be stripped of domain specifics and reused.
