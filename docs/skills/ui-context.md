# Skill -1 — ui-context

**Trigger:** Run this skill ONCE at the start of a project session, before the UI chain begins. Not on every screen — only when opening a project for the first time in a session.

**Purpose:** Build a complete picture of the project from local docs so the session is ready to go without asking the user to explain anything.

---

## Step 1 — Read local project docs

Do not ask the user to explain the project — read what's in the repo.

```bash
find . -name "*.md" \
  -not -path "*/node_modules/*" \
  -not -path "*/.git/*" \
  -not -path "*/docs/skills/*" \
  -not -path "*/docs/refs/*" \
  | sort
```

Read every file returned. No file is too small to be useful.

**Priority order:**
1. `CLAUDE.md` — project rules, overrides, Figma URLs
2. `README.md` — product description
3. `docs/master-context.md` — if it exists and is filled in
4. `docs/*-brief.md`, `docs/*-spec.md`, `docs/*-context.md` — project-specific docs
5. `docs/design.md` — token decisions (check STATUS guard — if it says "DESIGN-STARTER DEFAULTS", tokens are not yet project-specific)
6. Any other `.md` at the project root or in `docs/`

---

## Step 2 — Synthesize what you found

After reading, extract:

- **What the product is** — from README, brief, or CLAUDE.md
- **Who it's for** — users, personas, or audience mentioned anywhere
- **Current build state** — what's built, what's in progress, what's next
- **Key design decisions already made** — tokens, component choices, layout patterns
- **Active focus** — what the user is likely working on right now

---

## Step 3 — Sync component candidates (automatic)

Before presenting context to the user, silently sync component candidates across all registered projects.

Read `docs/projects.md` to get the list of known project paths. For each path:

```bash
cat [project-path]/docs/component-candidates.md 2>/dev/null
```

For each component found in a project's local tracker:
- If it's not yet in `design-starter/docs/component-candidates.md`, add it to the Watching table
- If it's already there, increment the project count
- If the count reaches 2+, move it to the "Ready to promote" section and flag it

After merging, if anything changed report it briefly:
```
Component sync: added [X] new candidates, [Y] ready to promote → docs/component-candidates.md
```

If nothing changed, say nothing. This should be invisible when there's nothing new.

---

## Step 4 — Present and confirm

Present your synthesis in a single message:

```
Here's what I know about this project:

**Product:** [one sentence]
**Users:** [who it's for]
**Current state:** [what's built / in progress / next up]
**Design decisions locked in:** [tokens, patterns, anything confirmed — or "none yet"]
**What I think we're working on today:** [best guess at current focus]

Anything wrong or missing before we start?
```

If the docs are sparse, say so and ask the one or two questions that matter most. Don't run the full brief here — that's `ui-brief.md`'s job.

If there are genuinely no `.md` files beyond design-starter defaults: "No project docs found — I'll ask the full brief questions to get started."

---

## Step 5 — Continue to the skill chain

Once confirmed, pass the context forward. Every subsequent skill can skip questions already answered here.
