# UX Flows Reference

> Loaded by `ui-template.md`. Describes common flow patterns — the sequence of screens and decisions a user moves through. **shadcn Blocks remain the primary source for individual screen templates.** This file tells you what screens are needed and in what order; `ui-template.md` tells you which block to use for each one.

---

## How to Use This File

1. Identify the flow type from the brief
2. Find it below — read the screen sequence and decision points
3. For each screen in the sequence, pick the matching block from `ui-template.md`
4. Apply psychology principles from `ux-psychology.md` at each decision point

---

## Authentication Flows

### Standard Sign-In
**When:** User arrives at a protected route without a session.

```
Landing / Marketing page
  → Sign In screen           [shadcn: login-01 or login-02]
    → (success) → Dashboard  [shadcn: dashboard-01]
    → (forgot password) → Password Reset Request
      → Email sent confirmation
        → Password Reset Form (from email link)
          → (success) → Sign In
```

**Decision points:**
- Should email/password OR social auth be primary? (check brief — consumer = social, B2B = email)
- First-time users seeing sign-in should have a clear path to sign-up
- After sign-in: redirect to the page they originally requested, not always dashboard

**UX rules:**
- Never send users to a generic "you've been signed out" page. Redirect to sign-in with a message.
- Password fields get a show/hide toggle. Always.
- "Forgot password?" link should be near the password field, not at the bottom of the form.
- Don't disable the submit button until form is valid — let users submit and show errors (reduces confusion about why the button is disabled).

### Sign-Up / Registration
**When:** New account creation.

```
Sign Up screen             [shadcn: adapt login-01]
  → Email verification     (if required)
    → Onboarding step 1
      → Onboarding step 2  (if needed)
        → Dashboard / First run experience
```

**Decision points:**
- Collect minimum info at signup (name + email + password). Collect the rest during onboarding.
- Email verification: required for production, optional for development. If required, show a clear "check your email" confirmation screen — don't leave users on the signup form wondering what happened.
- Social auth (Google/GitHub): use `login-02` block.

---

## Onboarding Flows

### Product Onboarding (post-signup)
**Goal:** Get user to first value as fast as possible. Not to teach all features.

```
Welcome screen             (minimal — name, one personalization question max)
  → Core setup step        (the one thing needed before they can get value)
    → First action prompt  (empty state with strong CTA, not a feature tour)
      → Dashboard          [shadcn: dashboard-01]
```

**Design rules:**
- Maximum 3 onboarding steps for consumer products. B2B SaaS can go to 5 if each step unblocks real functionality.
- Progress indicator: show steps as dots or "Step 2 of 3" — users need to know they're close to done.
- Each step should take < 60 seconds to complete.
- Skip option on non-critical steps. Don't trap users.
- The final "onboarding complete" moment should feel like an arrival, not just another step.

### Checklist-Based Onboarding (in-product)
**When:** Complex product where multiple things need setup. User lands in dashboard immediately, gets a checklist of setup tasks.

```
Dashboard with onboarding checklist widget
  → Each checklist item opens inline or routes to relevant setting
    → Completing an item dismisses it from the checklist
      → All items complete: checklist dismisses, product congratulates user
```

**Use `EmptyState` for sections the user hasn't set up yet.** Each empty state CTA should link to the relevant setup step.

---

## Dashboard Flows

### Main App Dashboard
**Block:** `dashboard-01`

**Standard anatomy:**
```
Sidebar navigation         [shadcn: sidebar-01 through sidebar-07]
  Main area:
    PageHeader             [base/page-header — title + primary action]
    Metric row             [4× base/metric-card]
    Primary content area   [data table, chart, or activity feed]
    Secondary content      [optional — right column or bottom section]
```

**Decision points:**
- What is the ONE metric the user needs to act on? That goes top-left (reading direction = most important).
- Primary action in PageHeader should map directly to the user's main job-to-be-done.
- Don't show metrics the user can't act on. Every number should connect to a decision or action.

**Empty state handling:**
- New user: each section gets `EmptyState` with a specific first-action CTA
- No data for period: distinguish "no data" from "no access" in the message

### Analytics / Reports Dashboard
**Blocks:** `chart-01` through `chart-05`

```
PageHeader (with date range filter)
  Summary metrics row      [4× base/metric-card with trend]
  Primary chart            [chart-01: line/area for time series]
  Breakdown section        [chart-02: bar for comparison, or chart-03: pie for composition]
  Data table               [base/data-table-shell for raw data export]
```

**Chart selection guide:**
| Question the chart answers | Chart type | Block |
|---|---|---|
| How is this changing over time? | Line / Area | chart-01 |
| How do these categories compare? | Bar | chart-02 |
| What's the composition of a whole? | Pie / Donut | chart-03 |
| How are two variables related? | Scatter | chart-04 |
| What's the distribution? | Histogram | chart-05 |

**Rules:**
- Never use pie charts with more than 5 segments
- Always label axes — don't rely on legend alone
- Time series x-axis should have consistent intervals
- Color blind safe: don't use red/green as the only differentiator

---

## Settings Flows

### Account Settings
```
Settings sidebar / tabs
  Profile                  [base/form-shell — display name, avatar, email]
  Security                 [base/form-shell — password change, 2FA, sessions]
  Notifications            [toggle list]
  Billing                  [plan display + upgrade CTA]
  Danger Zone              [delete account — isolated at bottom, destructive styling]
```

**Use `FormShell` for every settings section.** It handles the save/cancel footer, disabled state while saving, and dirty state tracking.

**Danger Zone rules:**
- Always at the bottom of settings
- Visual separation (red border or section with warning color)
- Delete/deactivate actions require confirmation dialog
- Confirmation should ask users to type something (project name, "DELETE") for truly irreversible actions

### Billing & Plans
```
Current plan display       [base/plan-badge + feature summary]
  Plan comparison          (3 options max — Hick's Law)
    → Upgrade CTA          [primary button — single action per tier]
      → Payment form       [Stripe Elements or equivalent]
        → Success state    [clear confirmation + what happens next]
```

**Upgrade flow rules:**
- Show what they're getting, not what features exist
- "Most popular" badge on the recommended plan reduces decision paralysis
- Trial periods: show days remaining prominently in header/sidebar
- Downgrade: always warn about what will be lost before confirming

---

## Data / List Flows

### List → Detail
**When:** User browses a collection and drills into an item.

```
List page                  [base/data-table-shell with search + filter]
  → Detail page / Sheet    [Sheet preferred for quick review; page for deep editing]
    → Edit form            [base/form-shell]
      → (save) → back to list with success toast
      → (delete) → confirmation dialog → back to list
```

**Sheet vs. Page:**
- Sheet (right panel): good for quick review, single-field edits, previewing without losing list context
- Full page: needed when editing is complex, multi-section, or requires full screen real estate

### Empty → First Item
```
Empty list                 [base/empty-state with primary CTA]
  → Create / Add form      [Dialog or Sheet or full page — depends on complexity]
    → (success) → List with first item
```

---

## Error & Edge Case Flows

### 404 Not Found
```
404 page
  → Navigation back to dashboard or home
  → Search (if product has it)
```
Message should explain what might have happened (deleted, moved, no access) — not just "not found."

### Empty Search Results
Not the same as an empty state. User has context and intent.
```
Search with no results
  → Clear message: "No results for '[query]'"
  → Suggestions: check spelling, try different terms, browse all
  → Do NOT show a generic empty state illustration — it feels dismissive
```

### Offline / Error State
```
Error banner (persistent, top of page, not toast)
  → Specific message: what failed + retry action
  → Critical data: show last known state, not blank
```

---

## Mobile Considerations

These flow adaptations apply when the brief specifies mobile or responsive:

- **Bottom navigation** for 4–5 primary sections (thumb zone). Top nav is desktop-first.
- **Full-screen modals** on mobile instead of centered dialogs
- **Sheets from bottom** on mobile instead of right-side sheets
- **Step-by-step forms** on mobile (one question per screen) instead of long single-page forms
- **Swipe to dismiss/delete** as a supplement to (never replacement for) explicit action buttons
- Date pickers: use native `<input type="date">` on mobile, custom picker on desktop
