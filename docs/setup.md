# design-starter — Startup Guide

---

## One-time machine setup

Install the Figma MCP plugin (one-time, global):

```bash
claude plugin install figma@claude-plugins-official
```

---

## Starting a new project

### Path A — GitHub template (primary)

1. Go to [github.com/daveconnis/design-starter](https://github.com/daveconnis/design-starter) and click **Use this template → Create a new repository**.
2. Clone your new repo and open it in Claude.
3. Create `.design-starter-path` in the project root pointing to your local tools repo:
   ```
   /Users/yourname/Github/tools/design-starter
   ```
   Cross-project search (`ui-context`, `ui-promote`) won't work without it.
4. Update the `agentation-install.sh` path in the **Agentation setup** section below to match your machine.
5. Fill in the **Project overrides** table in `CLAUDE.md` — Figma URLs and any defaults that differ.

---

### Path B — Integrating into an existing project (design-init)

Add the alias to your shell profile (`~/.zshrc` or `~/.bashrc`):

```bash
alias design-init="bash /Users/imaginationstation/Github/tools/design-starter/scripts/integrate.sh"
```

Reload: `source ~/.zshrc`

Then from your project root:

```bash
design-init
```

This copies the skill chain, house primitives, token layer, and CLAUDE.md into the project and registers it.

If the script skipped CLAUDE.md because one already existed, manually add:
- The skills table from `design-starter/CLAUDE.md`
- `@docs/design.md` under `## Always read before writing any UI`
- A `## Project overrides` table with your Figma URLs and any defaults that differ

---

## Which skill to invoke — decision tree

**Every session, paste this first:**
```
Read @docs/skills/ui-context.md and run it now.
```

Then based on where you are:

---

### I have an idea but nothing designed yet

```
Then read @docs/skills/ui-architecture.md — I need to map the product objects before designing.

[Describe what you're building]
```

After architecture is mapped, move to exploration:

```
Read @docs/skills/ui-explore.md — I'm ready to explore layouts in Figma.

Figma file: [paste URL]
Screen to explore: [name the screen]
```

---

### I want to explore/wireframe a screen in Figma

```
Read @docs/skills/ui-explore.md — I want to explore layout options for [screen name].

Figma file: [paste URL]
[Describe the screen, the user, and the one thing they should do]
```

Claude proposes 2–3 layout directions using real Untitled UI components. Iterate until one is approved, then move to ingest.

---

### I have approved Figma designs and I'm ready to build

```
Read @docs/skills/ui-ingest.md — my Figma designs are ready to build from.

Figma file: [paste URL]
```

After ingest is confirmed and the build prompt is written:

```
Continue through:
- @docs/skills/ui-brief.md
- @docs/skills/ui-template.md
- @docs/skills/ui-generate.md
- @docs/skills/ui-critique.md
```

---

### I'm building a new screen in an existing project (designs already ingested)

```
Read @docs/skills/ui-brief.md — I'm building [screen name].

[Describe the screen and focal action]
```

Then continue: `ui-template` → `ui-generate` → `ui-critique`.

---

### I'm returning to work on an existing project

```
Read @docs/skills/ui-context.md and run it now.
```

Claude reads project docs, syncs component awareness, presents a summary. Confirm or correct it, then say what you're working on.

---

## Skill reference

| Skill | When to use |
|---|---|
| `ui-context` | Every session start |
| `ui-architecture` | New project or feature — map objects to nav levels before designing |
| `ui-explore` | No approved layout yet — explore 2–3 directions in Figma with real components |
| `ui-figma-build` | Read this before any Figma work — auto layout rules, layer naming, component usage |
| `ui-ingest` | Figma designs approved — extract tokens, write build prompt, map components |
| `ui-brief` | Before building a screen — align on surface, user, tone, focal action |
| `ui-template` | After brief — pick a layout template before writing any code |
| `ui-generate` | Write the code — searches existing work first, references Figma during build |
| `ui-critique` | After every screen — self-grade and fix before returning output |
| `ui-promote` | When you say "promote this" — moves component to global base (never automatic) |
| `ui-spec` | Concept → Figma plan (use when you need to plan before exploring) |

---

## Agentation setup (one-time per project)

Agentation lets you annotate the running app in your browser — click any element, add a note, and Claude picks it up via MCP and fixes it during `ui-critique`.

Run from your **project root**:

```bash
git -C /Users/imaginationstation/Github/tools pull origin main
bash /Users/imaginationstation/Github/tools/design-starter/scripts/agentation-install.sh
```

---

## Troubleshooting

| Problem | Fix |
|---|---|
| "Those files don't exist" | Claude is in the wrong directory — close, `cd` into project root, reopen |
| CLAUDE.md missing skill chain | Merge the skills table from `design-starter/CLAUDE.md` before next session |
| Token layer missing from globals.css | Run `design-init` again — it detects and appends if missing |
| design-init fails with no package.json | Pass the subproject path: `design-init /path/to/subproject` |
| Figma MCP not available | Run `claude plugin install figma@claude-plugins-official` and restart Claude |
