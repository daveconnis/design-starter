# Skill — ui-architecture

**Trigger:** Run at the start of any new project or feature that involves navigation, new objects, or data model decisions. Run before `ui-figma-build`, `ui-spec`, or any design work.

**Purpose:** Map every object in the product to its correct architecture level before any design decisions are made. This determines where things live in the UI, what navigation patterns apply, and where metadata and configuration belong. Without this, metadata scatters everywhere and navigation becomes a flat surface with no structure.

---

## The five levels

| Level | What it contains | User frequency |
|---|---|---|
| **System** | Settings for the product itself — permissions, roles, billing, integrations, themes, notifications | Rarely |
| **Global** | The highest-level containers. Deleting one has massive implications for everything inside it | Rarely |
| **Main** | The core objects users interact with 80% of the time. These belong in the primary nav | Constantly |
| **Instance** | Metadata, configuration, and related objects *of* a specific main object | Often |
| **Detail** | The lowest level. Creating or editing specific attributes and settings of an object | As needed |

---

## Step 1 — List all objects

Ask the user to list every object in the product or feature. Cast wide: include data models, settings pages, configuration items, user roles, and any "thing" a user can view, create, edit, or delete.

If the project has existing docs (README, brief, spec), read them first and build an initial list before asking. Only ask the user to fill in gaps.

---

## Step 2 — Classify each object

For each object, ask these questions in order until you have a level:

1. **Is this about configuring the product itself** — permissions, billing, integrations, display settings? → **System**
2. **Is this a top-level container** — if you deleted it, would it cascade destroy most other objects? → **Global**
3. **Do users interact with this directly for most of their work** — is this a primary "thing" they create, manage, and use? → **Main**
4. **Is this metadata, configuration, or a related object *of* something at Main level** — does it only exist in the context of a specific main object? → **Instance**
5. **Is this about editing or configuring specific attributes** — a form, a settings panel, a wizard for creating/modifying an object? → **Detail**

Flag anything that's ambiguous. An object at the wrong level is a design problem waiting to happen.

---

## Step 3 — Map to UI location

Each level has a natural home in the UI:

| Level | Where it lives | Common patterns |
|---|---|---|
| **System** | Top bar or dedicated settings area | Settings nav, account menu |
| **Global** | Top bar or workspace switcher | Org/team selector, global search |
| **Main** | Primary navigation menu | Sidebar nav items |
| **Instance** | Within the main object's page | Tabs, button groups, accordions, sections |
| **Detail** | Triggered by user action | Side panels, modals, drawers, wizards |

---

## Step 4 — Flag boundary violations

Before moving on, check for these common mistakes:

- **Instance content in the main nav** — if a tab, setting, or piece of metadata has a nav item, it's probably been promoted too high
- **Main objects buried in tabs** — if a primary object only appears inside another object, it may need its own nav item
- **Detail content shown by default** — configuration and editing UI should be triggered, not always visible
- **Flat hierarchy** — if everything is at Main level, something is wrong; most products have 3–6 main objects and many more at Instance and Detail

---

## Step 5 — Output the architecture map

Present the full object map in this format and save it to `docs/[project]-architecture.md`:

```
## Object map

### System
- [Object] — [what it does]

### Global
- [Object] — [what it does]

### Main (primary nav)
- [Object] — [what it does]

### Instance (lives inside a main object)
- [Object] — belongs to [parent object], shown via [tabs / accordion / section]

### Detail (triggered by action)
- [Object] — belongs to [parent object], shown via [panel / modal / drawer]
```

Then output the UI implications:
```
## Navigation implications

Primary nav items: [list]
Top bar: [list]
No nav item (instance/detail only): [list]

## Boundary flags
[Any objects that need a conversation before design proceeds]
```

Confirm with the user before moving to design. A misclassified object costs nothing to fix here and days to fix after screens are built.

---

## Content placement rules

Once levels are mapped, use this to decide where messages and contextual content belong:

| Level | Where content appears | Component |
|---|---|---|
| **Global** | Below the top bar, about the system or product | Banner |
| **Process** | Overlaid temporarily, reporting status of an action | Toast |
| **Page** | Below the page title or tabs, about the page's main object | Alert |
| **Section** | Below a section heading, scoped to that section's content | Alert, inline message |
| **Element** | Within a component or tightly coupled element group | Inline message |

Content at the wrong level breaks context. A page-level warning shown as a toast gets missed. An element-level error shown as a banner feels catastrophic.
