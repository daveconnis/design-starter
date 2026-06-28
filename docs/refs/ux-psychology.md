# UX Psychology Reference

> Loaded by `ui-brief.md` and `ui-generate.md`. Apply these principles when reasoning about user decisions, flows, and layout hierarchy. These are constraints, not suggestions.

---

## Cognitive Load

**The rule:** Working memory holds ~4 chunks at once. Every element on screen costs a chunk. Design is the act of deciding what's worth the cost.

**In practice:**
- Every screen should have one primary job. If you can't state it in one sentence, there are too many jobs.
- Group related items physically — the brain reads proximity as relationship. Don't make users build the mental model from scattered parts.
- Progressive disclosure: show only what's needed for the current decision. Hide complexity until it's relevant.
- Never make users remember something from a previous screen to complete the current one. Bring the relevant info forward.

**Red flags:** Forms with 8+ fields visible simultaneously. Dashboards with 10+ metrics at equal visual weight. Modals that require reading context from behind them.

---

## Hick's Law

**The rule:** Decision time increases logarithmically with the number of options. More choices = slower decisions = more abandonment.

**In practice:**
- Navigation should have 5–7 top-level items maximum. If there are more, group them.
- Dropdowns with 10+ options need search or grouping — not just a longer list.
- Onboarding: one decision per step. Don't front-load choices.
- When a user must choose a plan/tier, 3 options is optimal. 5+ causes paralysis.
- Primary actions should be singular and obvious. "Save", not "Save Draft / Save & Publish / Save & Preview / Save & Share".

**In the brief:** When the brief mentions choices, navigation, or plans — apply Hick's Law before designing the UI.

---

## Decision Architecture

**The rule:** How options are presented changes which option is chosen. This is not manipulation — it's responsibility. Bad architecture causes users to make choices they'll regret.

**Principles:**
- **Default effect:** The pre-selected option will be chosen by most users. Set defaults to the genuinely best outcome for the user, not the business.
- **Anchoring:** The first option seen becomes the reference point. Put the recommended plan in the center or first — not the cheapest.
- **Loss framing vs. gain framing:** "Don't lose your data" converts better than "Keep your data". Use loss framing for retention-critical actions only.
- **Social proof placement:** Peer behavior data (X users chose this) reduces cognitive effort. Place it next to the decision, not on a separate screen.
- **Confirmation for irreversible actions:** Destructive actions need friction proportional to their reversibility. Delete account needs more than delete comment.

---

## Gestalt Principles (applied to UI)

These are how the brain pre-consciously groups visual information. Design with them, not against them.

| Principle | What the brain does | UI implication |
|---|---|---|
| **Proximity** | Elements close together = same group | Card padding should be larger than card gap. Items in a form group need less space between them than between groups. |
| **Similarity** | Elements that look alike = same type | All primary buttons must look the same. All secondary labels must look the same. Visual inconsistency signals "different thing." |
| **Continuity** | Eyes follow lines and curves | Align items on a grid. When elements share a left edge, the eye reads them as a column. Break alignment only with intent. |
| **Closure** | Brain completes incomplete shapes | Partial cards at the edge of a list signal "there's more" — use this deliberately in carousels and horizontal scrolls. |
| **Figure/Ground** | One element is focal, rest is background | The primary action must have enough contrast to be "figure". Too many elements at full contrast = everything is ground. |
| **Common Region** | Elements inside a border = a group | Cards and panels work because of this. Don't put unrelated items in the same bordered region. |

---

## Animation & Motion Timing

Motion communicates state change, not decoration. Every animation should answer: "what changed and why?"

**Timing guidelines:**
| Type | Duration | Easing |
|---|---|---|
| Micro (hover, toggle) | 100–150ms | `ease-out` |
| Standard (modal open, panel slide) | 200–300ms | `cubic-bezier(0.4, 0, 0.2, 1)` (Material standard) |
| Emphasis (error shake, success pop) | 300–500ms | `cubic-bezier(0.34, 1.56, 0.64, 1)` (spring) |
| Page transition | 150–250ms | `ease-in-out` |
| Never | 500ms+ | — |

**Rules:**
- Entrances ease out (fast start, slow end — element settles into place)
- Exits ease in (starts slow, exits fast — element leaves, doesn't linger)
- Move elements along logical paths (modal drops down from top, panel slides from side it's anchored to)
- Don't animate things that didn't change
- Reduce motion: always respect `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Error States & Recovery

**The rule:** Errors are the product's fault, not the user's. Error messages must explain what happened AND what to do next.

**Error message formula:** `[What failed] + [Why (if helpful)] + [What to do]`
- Bad: "Error 422"
- Bad: "Something went wrong"
- Good: "We couldn't save your changes. Your session expired — sign in again and we'll restore your work."

**Error placement:**
- Form field errors: immediately below the field, not at the top of the form
- System errors: toast for transient issues, inline banner for persistent state
- Empty states: use `EmptyState` component, always include a path forward

**Validation timing:**
- Don't validate on keystroke (too aggressive — fires when user is mid-word)
- Validate on blur (when user leaves the field)
- Re-validate on submit for all fields
- Show success inline for high-stakes fields (email, username availability)

---

## Onboarding Principles

- **Goal of onboarding:** Get the user to their first "aha moment" as fast as possible. Not to teach features.
- **Never front-load information.** Users don't retain what they haven't needed yet.
- **Progressive onboarding** (show tips when features are first encountered) outperforms upfront wizards.
- **Empty states are onboarding.** The first time a user sees an empty dashboard is an onboarding moment — use `EmptyState` with a clear first action.
- **Collect only the information you need right now.** Ask for credit card when they need a paid feature, not at signup.

---

## Accessibility as UX

These aren't compliance checkboxes — they make the product better for everyone.

- **Color is never the only signal.** Don't use red text alone to indicate an error — pair it with an icon or label.
- **Focus order = reading order.** Tab order should match visual flow. Test without a mouse.
- **Touch targets 44×44px minimum.** On mobile this is the difference between usable and frustrating.
- **Contrast ratios:** AA minimum is 4.5:1 for body text, 3:1 for large text. Use a checker before shipping.
- **Motion can cause harm.** Always implement `prefers-reduced-motion`.
