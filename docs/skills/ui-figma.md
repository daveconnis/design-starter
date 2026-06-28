# Skill 0c — ui-figma

**Trigger:** Run this skill after `ui-ingest` (path B) or after `ui-spec` (path A). Do not proceed to `ui-brief` until the user explicitly approves the Figma frame. No code until this skill exits.

**Purpose:** Iterative design review loop. Claude provides structured feedback on each frame the user shares. The loop continues until the user approves — however many rounds that takes. The approved frame then informs the brief.

---

## Entry State

When this skill starts, Claude should have one of:
- **Path A:** a confirmed spec from `ui-spec` (templates identified, token direction set, screen flows documented)
- **Path B:** extracted token decisions from `ui-ingest` (palette, radius, type feel, density)

State what you have before starting the loop:

```
I have [the spec / the ingest tokens] for this screen. Ready for your first frame whenever you are.

Share a screenshot or Figma export and I'll give structured feedback. We'll go back and forth
until you're happy with it — then we move to the brief.
```

---

## The Feedback Loop

### Each round, the user shares a frame. Claude responds with:

**1. What's working** (2–3 things max — be specific)
> "The hierarchy between the metric row and the table reads clearly. The empty state placement is right."

**2. Issues** (prioritized — lead with the most impactful)

For each issue, follow this format:
```
[Priority: High / Medium / Low]
[What:] Describe the problem precisely — not "the spacing feels off" but "the gap between the stat cards and the table is the same as the gap between card siblings, which collapses the section break."
[Why it matters:] One sentence on the user impact or visual consequence.
[Direction:] A concrete suggestion — not a prescription. "Try widening the section gap to ~32px" not "set gap to 32px."
```

**3. One question** (optional — only if something is genuinely unclear)
> "Is the filter bar above the table meant to be persistent or contextual? That changes whether it should be in the header zone or inline."

**4. Status line**
End every round with one of:
- `Status: keep going — [the most important thing to address next]`
- `Status: close — [one or two small things left]`
- `Status: ready to approve — looks good to me, your call`

Claude never approves on behalf of the user. "Ready to approve" is a signal, not a decision.

---

## What Claude Checks Each Round

Work through these in order. Skip any that aren't relevant to the screen type.

### Hierarchy
- Is there one clear focal element? Or are multiple things competing for attention?
- Does the visual weight match the information priority? (biggest ≠ most important)
- Is the page title → section label → body → metadata hierarchy intact?

### Flow
- Can a user tell what to do without reading anything? (scan test)
- Is the primary action obvious and accessible?
- Are secondary actions clearly secondary?
- Does the layout match the documented screen flow (entry → must accomplish → primary action → exit)?

### Spacing
- Is spacing semantic? Tight groups read as related, wide gaps read as section breaks.
- Are sibling cards consistent with each other?
- Is there a clear visual break between major zones?

### Token alignment
- Are colors consistent with the token decisions from `ui-ingest`?
- Does the radius feel match what was extracted?
- Does the type weight/size match the project's typography scale?

### Anti-patterns (from design.md)
- Hardcoded colors or non-token values visible?
- Competing primary-weight elements?
- Equal-weight boxes with no hierarchy?
- Missing hover/focus indicators?
- Touch targets that look under 44px?

### Empty and edge states
- Is there an empty state if the content is missing?
- What does this look like with 1 item? 100 items? Truncated text?

---

## Exiting the Loop

The loop exits when the user says any of: "approved", "good to go", "ship it", "looks good", "let's move on", or equivalent.

When the user approves, summarize what was decided:

```
Approved. Here's what we landed on:

- [Layout decision confirmed]
- [Key component choices]
- [Any token decisions that were clarified during review]
- [Any edge states to handle in code]

Moving to ui-brief — I'll use this frame as the reference for the brief questions.
```

Then proceed to `ui-brief.md`. Pass the approved frame context — the brief questions can be pre-answered or skipped where the Figma work already resolved them.

---

## Rules

- **Never proceed to `ui-brief` without explicit user approval.** "Looks good to me" from Claude is not approval.
- **Never suggest code changes during this loop.** Feedback is design feedback only — layout, hierarchy, spacing, token alignment. Not implementation.
- **Never redesign for the user.** Give direction, not prescriptions. The user is designing in Figma — Claude is reviewing.
- **Keep feedback actionable.** Every issue needs a direction. Observations without direction are noise.
- **Limit issues per round to 5.** More than 5 issues in one pass is overwhelming. Prioritize and save lower-priority notes for the next round if needed.
