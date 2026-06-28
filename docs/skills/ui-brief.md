# Skill 1 — ui-brief

**Trigger:** Run this skill after `ui-figma` approves a frame. The approved Figma frame is the reference — use it to pre-answer or skip questions already resolved by the design work. No generation until the brief is approved.

**Reads:** `@docs/refs/ux-psychology.md` — apply cognitive load, Hick's Law, and decision architecture principles when interpreting the brief answers.

---

## What This Skill Does

Runs a short structured conversation to confirm what the screen is and who it's for before any code is written. Because the Figma frame is already approved, many of these answers will be evident — ask only what the frame doesn't answer.

The brief covers exactly 4 things. No more.

---

## The Four Questions

Before asking, check what the approved Figma frame already answers. Pre-fill anything obvious and only ask what's genuinely unclear.

Ask remaining questions in a single message. Don't ask one at a time.

```
The Figma frame answers [X and Y] — I'll carry those forward.

I still need [N quick answer(s)]:

1. **Product surface:** What is this screen? (Dashboard, settings page, onboarding step, data table, form, landing page, etc.)
   [Skip if obvious from the frame]

2. **User context:** Who is looking at this, and what just happened before they arrived here?
   Example: "A paying user who just completed onboarding and wants to see their first report."

3. **Tone:** How should this feel?
   Pick one from each pair, or describe in your own words:
   - [ ] Functional / [ ] Premium
   - [ ] Dense / [ ] Spacious
   - [ ] Serious / [ ] Approachable
   [Skip if the Figma work already resolved this]

4. **The one thing:** What is the single action this screen should make easy?
   If there are two, pick the one that matters more.
   [Skip if the primary CTA is clear in the frame]
```

---

## Handling the Answers

Once the user responds:

1. **Restate the brief** in 3–4 bullet points. Make it concrete and specific.
2. **Flag any conflicts** between the brief and the project's design.md (e.g., "You said premium — our current token set is neutral defaults, would you like to apply a skin first?")
3. **Ask for approval:** "Does this match what you had in mind? I'll start building once you confirm."

Do not start building until you receive explicit approval ("yes", "looks right", "go ahead", or equivalent). A non-answer is not approval.

---

## Brief Template (what you produce)

After approval, document the confirmed brief as a comment block at the top of the new component file:

```tsx
/**
 * [ComponentName]
 *
 * Surface: Settings / billing page
 * User:    Logged-in user reviewing their subscription
 * Tone:    Functional, slightly premium, spacious
 * Goal:    Make it easy to upgrade or cancel
 */
```

## Psychology Check (after brief is confirmed)

Before handing off to ui-template, apply `@docs/refs/ux-psychology.md`:
- How many decisions does this screen ask the user to make? If > 2–3, flag it.
- What is the cognitive load? List the information chunks the user must hold simultaneously.
- Are there choice sets with > 5 options? Apply Hick's Law — propose grouping or progressive disclosure.
- Is there a default selection? Confirm it's set to the best outcome for the user.
- Is any action irreversible? Confirm it has appropriate friction (confirmation dialog, typed confirmation).

---

## When to Skip This Skill

Skip ui-brief only when:
- The user provides an explicit, detailed spec with all four elements answered
- You are iterating on an existing screen (not building new)
- The user explicitly says "skip the brief, just build it"

Even when skipping, restate your assumptions before building.
