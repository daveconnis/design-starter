# UI Polish & Craft Reference

> Loaded by `ui-generate.md`. Specific CSS techniques, animation values, and craft details that separate professional-quality UI from assembled-looking output. Apply these during generation, not as an afterthought.

---

## Animation & Transition Easing

Always prefer named easings over `linear`. Use `cubic-bezier` values for the ones Tailwind doesn't cover.

### The Core Easing Set

```css
/* Standard transitions — use these for 90% of cases */
--ease-out:          cubic-bezier(0, 0, 0.2, 1);    /* entrances — fast start, settles */
--ease-in:           cubic-bezier(0.4, 0, 1, 1);    /* exits — starts slow, leaves fast */
--ease-in-out:       cubic-bezier(0.4, 0, 0.2, 1);  /* page transitions, repositioning */

/* Expressive — use sparingly for delight moments */
--ease-spring:       cubic-bezier(0.34, 1.56, 0.64, 1);  /* slight overshoot, bouncy */
--ease-anticipate:   cubic-bezier(0.36, 0, 0.66, -0.56); /* pulls back before launching */

/* Never use plain linear for UI — only for loaders and progress bars */
```

### Tailwind Animation Utilities

```css
/* In tailwind.config.ts keyframes/animation — already in base-ui */
transition-all duration-150 ease-out   /* hover states, micro interactions */
transition-all duration-200 ease-out   /* component open/close (dropdowns, accordions) */
transition-all duration-300 ease-in-out /* page-level transitions, drawer slides */
```

### Animation Patterns

```css
/* Modal / Dialog entrance */
@keyframes dialog-in {
  from { opacity: 0; transform: scale(0.95) translateY(4px); }
  to   { opacity: 1; transform: scale(1)    translateY(0); }
}
/* Use: animation: dialog-in 200ms cubic-bezier(0, 0, 0.2, 1) */

/* Sheet (right panel) entrance */
@keyframes sheet-in-right {
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
}
/* Use: animation: sheet-in-right 250ms cubic-bezier(0, 0, 0.2, 1) */

/* Toast entrance */
@keyframes toast-in {
  from { opacity: 0; transform: translateY(8px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0)   scale(1); }
}
/* Use: animation: toast-in 150ms cubic-bezier(0, 0, 0.2, 1) */

/* Skeleton pulse (already in Tailwind as animate-pulse, but custom is smoother) */
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200%  0; }
}
.skeleton-shimmer {
  background: linear-gradient(
    90deg,
    hsl(var(--muted)) 25%,
    hsl(var(--muted-foreground) / 0.1) 50%,
    hsl(var(--muted)) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}
```

### Always Respect Reduced Motion

```tsx
// In React components:
import { useReducedMotion } from "@/hooks/use-reduced-motion"

// Or in CSS:
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

---

## Motion (motion.dev)

Motion is installed. Use it when animation involves mount/unmount, layout shifts, or staggered sequences. For always-visible hover/focus transitions, use Tailwind's `transition-` classes — they're lighter.

```tsx
import { motion, AnimatePresence } from "motion/react"
```

### When to use Motion vs Tailwind

| Situation | Use |
|---|---|
| Hover, focus, color change | Tailwind `transition-` |
| Component mounts/unmounts | Motion + AnimatePresence |
| List items reorder or are removed | Motion `layout` + AnimatePresence |
| Children stagger in sequence | Motion variants with `staggerChildren` |
| Element changes size/position in DOM | Motion `layout` |

### Standard easing values

```tsx
const ease = {
  enter: [0, 0, 0.2, 1],        // fast start, settles — use for entrances
  exit:  [0.4, 0, 1, 1],        // starts slow, leaves fast — use for exits
  inOut: [0.4, 0, 0.2, 1],      // repositioning, page transitions
}
```

### Variants pattern

Define variants at the top of the component — never write inline `initial`/`animate`/`exit` props on every element.

```tsx
const fadeUp = {
  hidden:  { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: [0, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: 4, transition: { duration: 0.15, ease: [0.4, 0, 1, 1] } },
}

<motion.div variants={fadeUp} initial="hidden" animate="visible" exit="exit">
```

### Standard patterns by component

**Modal / Dialog**
```tsx
const dialogVariants = {
  hidden:  { opacity: 0, scale: 0.95, y: 4 },
  visible: { opacity: 1, scale: 1,    y: 0, transition: { duration: 0.2,  ease: [0, 0, 0.2, 1] } },
  exit:    { opacity: 0, scale: 0.95, y: 4, transition: { duration: 0.15, ease: [0.4, 0, 1, 1] } },
}

const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit:    { opacity: 0, transition: { duration: 0.15 } },
}

<AnimatePresence>
  {open && (
    <>
      <motion.div className="fixed inset-0 bg-black/50" variants={backdropVariants} initial="hidden" animate="visible" exit="exit" />
      <motion.div className="..." variants={dialogVariants} initial="hidden" animate="visible" exit="exit">
        {children}
      </motion.div>
    </>
  )}
</AnimatePresence>
```

**Sheet / Drawer (right side)**
```tsx
const sheetVariants = {
  hidden:  { x: "100%" },
  visible: { x: 0,      transition: { duration: 0.25, ease: [0, 0, 0.2, 1] } },
  exit:    { x: "100%", transition: { duration: 0.2,  ease: [0.4, 0, 1, 1] } },
}
```

**Toast / Notification**
```tsx
const toastVariants = {
  hidden:  { opacity: 0, y: 8,  scale: 0.96 },
  visible: { opacity: 1, y: 0,  scale: 1,    transition: { duration: 0.15, ease: [0, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: 4,  scale: 0.96, transition: { duration: 0.1,  ease: [0.4, 0, 1, 1] } },
}
```

**Dropdown / Popover**
```tsx
const dropdownVariants = {
  hidden:  { opacity: 0, scale: 0.95, y: -4 },
  visible: { opacity: 1, scale: 1,    y: 0,  transition: { duration: 0.15, ease: [0, 0, 0.2, 1] } },
  exit:    { opacity: 0, scale: 0.95, y: -4, transition: { duration: 0.1,  ease: [0.4, 0, 1, 1] } },
}
```

**Staggered list**
```tsx
const listContainer = {
  visible: { transition: { staggerChildren: 0.05 } },
}
const listItem = {
  hidden:  { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: [0, 0, 0.2, 1] } },
}

<motion.ul variants={listContainer} initial="hidden" animate="visible">
  {items.map(item => (
    <motion.li key={item.id} variants={listItem}>{item.name}</motion.li>
  ))}
</motion.ul>
```

**Page transitions**
```tsx
const pageVariants = {
  hidden:  { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: [0, 0, 0.2, 1] } },
  exit:    { opacity: 0,       transition: { duration: 0.15, ease: [0.4, 0, 1, 1] } },
}

<AnimatePresence mode="wait">
  <motion.div key={pathname} variants={pageVariants} initial="hidden" animate="visible" exit="exit">
```

### Layout animations

Add `layout` to any element whose position or size changes in the DOM — Motion animates the transition automatically.

```tsx
<motion.div layout>           {/* animates position + size changes */}
<motion.div layout="position">{/* animates position only */}
```

Wrap in `<LayoutGroup>` when multiple sibling elements animate their layout together.

### AnimatePresence rules

- Wrap any conditionally rendered element that needs an exit animation
- Always provide a unique `key` on the direct child — Motion uses it to detect unmount
- `mode="wait"` — exiting finishes before entering starts (page transitions)
- `mode="popLayout"` — exiting element is instantly removed from layout flow (list removals)

### Reduced motion

```tsx
// Per-component:
import { useReducedMotion } from "motion/react"
const reduce = useReducedMotion()
const variants = reduce
  ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
  : { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }

// Globally (wrap root layout):
<MotionConfig reducedMotion="user">
```

---

## Hover & Focus States

These are the most commonly missing polish details. Every interactive element needs both.

### Button Hover Pattern
shadcn handles this automatically. For custom elements:

```css
/* The rule: hover should change exactly one property — usually brightness or background */
.custom-button {
  transition: background-color 150ms ease-out, box-shadow 150ms ease-out;
}
.custom-button:hover {
  background-color: hsl(var(--primary) / 0.9); /* 90% opacity = subtle darkening */
}
.custom-button:active {
  background-color: hsl(var(--primary) / 0.8); /* 80% = pressed state */
  transform: translateY(1px); /* 1px press = physical feedback */
}
```

### Focus-Visible Ring
```css
/* The correct pattern — shows ring only for keyboard navigation, not mouse clicks */
.interactive-element:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
  border-radius: var(--radius);
}
/* shadcn applies this automatically. Add manually for custom elements. */
```

### Card Hover (when card is interactive)
```css
.card-interactive {
  transition: box-shadow 200ms ease-out, transform 200ms ease-out;
  cursor: pointer;
}
.card-interactive:hover {
  box-shadow: 0 4px 12px hsl(var(--foreground) / 0.08);
  transform: translateY(-1px); /* subtle lift */
}
```

---

## Shadows

Never use hardcoded shadow values. Build from the foreground token so they adapt to dark mode.

```css
/* Shadow scale — use these, not Tailwind's shadow-* which hardcode gray */
--shadow-xs:  0 1px 2px hsl(var(--foreground) / 0.04);
--shadow-sm:  0 1px 3px hsl(var(--foreground) / 0.06), 0 1px 2px hsl(var(--foreground) / 0.04);
--shadow-md:  0 4px 6px hsl(var(--foreground) / 0.04), 0 2px 4px hsl(var(--foreground) / 0.04);
--shadow-lg:  0 10px 15px hsl(var(--foreground) / 0.04), 0 4px 6px hsl(var(--foreground) / 0.04);
--shadow-xl:  0 20px 25px hsl(var(--foreground) / 0.06), 0 8px 10px hsl(var(--foreground) / 0.04);
```

Usage guidance:
| Element | Shadow |
|---|---|
| Card (resting) | none or `--shadow-xs` |
| Card (hover) | `--shadow-sm` |
| Dropdown / Popover | `--shadow-md` |
| Modal / Dialog | `--shadow-lg` |
| Floating action button | `--shadow-xl` |

---

## Typography Polish

Details that make text feel intentional.

### Heading Kerning
```css
/* Page titles and section headings get tighter tracking */
.heading-page    { letter-spacing: -0.025em; } /* text-2xl and up */
.heading-section { letter-spacing: -0.015em; } /* text-lg and up */
/* Body text should have tracking: 0 (default) — never tighten body copy */
```

### Number & Data Display
```css
/* Always on numeric values in tables, metrics, and code */
.numeric {
  font-variant-numeric: tabular-nums;  /* all numbers same width */
  font-feature-settings: "tnum";       /* fallback */
  font-family: var(--font-mono);
}
```

### Prose Max-Width
```css
/* Reading text (descriptions, onboarding copy, documentation) should never exceed: */
.prose { max-width: 65ch; } /* ~65 characters per line is optimal readability */
/* Wide layouts: reading columns stay narrow even when the layout is wide */
```

### Truncation
```tsx
// Single line truncation
<p className="truncate">Long text that gets cut off...</p>

// Multi-line truncation (2 lines)
<p className="line-clamp-2">Long text that wraps to exactly two lines...</p>

// Always pair with title attribute for accessibility:
<p className="truncate" title={fullText}>{fullText}</p>
```

---

## Responsive Patterns

### Breakpoint Strategy
```
Mobile-first. Add complexity at larger sizes, never subtract.

sm:  640px  — small tablet, large phone landscape
md:  768px  — tablet portrait
lg:  1024px — tablet landscape, small laptop
xl:  1280px — desktop
2xl: 1400px — wide desktop (base-ui container max)
```

### Common Responsive Patterns

```tsx
/* Metric grid: 1 col mobile → 2 col sm → 4 col lg */
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

/* Sidebar layout: stack mobile → side-by-side lg */
<div className="flex flex-col lg:flex-row lg:gap-8">
  <aside className="w-full lg:w-64 shrink-0">...</aside>
  <main className="flex-1 min-w-0">...</main>
</div>

/* Form: full width mobile → max-width on desktop */
<form className="space-y-4 w-full max-w-sm">

/* Table: horizontal scroll on mobile (never compress columns) */
<div className="overflow-x-auto -mx-4 sm:mx-0">
  <table className="min-w-full">...</table>
</div>
```

### Navigation Responsive Behavior
- Desktop: sidebar (use shadcn sidebar blocks)
- Mobile: bottom navigation bar OR hamburger into full-screen overlay
- Never: collapsed sidebar that's just a hamburger icon — users can't discover navigation

---

## Color Usage Patterns

### 60-30-10 Rule
- **60%** background and surface colors (`bg-background`, `bg-card`, `bg-muted`)
- **30%** foreground text and secondary elements (`text-foreground`, `text-muted-foreground`, `border-border`)
- **10%** primary/accent color (`bg-primary`, `text-primary`) — used on CTAs, active states, key highlights only

Violating this is the most common reason a design looks "AI-generated" — primary colors used too freely make everything compete.

### Dark Mode Rules
- Never use `opacity` to create dark mode variants — use the token layer
- Test dark mode with: backgrounds, cards, form inputs, borders, text hierarchy, success/error states
- Shadows in dark mode should use lighter values, not darker (dark bg + dark shadow = invisible)
- Images and icons may need dark-mode variants if they contain hardcoded colors

### Status Colors
```tsx
/* Always pair color with icon OR label — never color alone */
<Badge className="bg-success text-success-foreground">
  <CheckCircle className="mr-1 h-3 w-3" /> Active
</Badge>
<Badge variant="destructive">
  <XCircle className="mr-1 h-3 w-3" /> Suspended
</Badge>
```

---

## Component-Specific Polish

### Forms
```tsx
/* Required field indicator */
<Label>Email <span className="text-destructive" aria-hidden>*</span></Label>

/* Helper text below input */
<p className="text-xs text-muted-foreground mt-1">We'll never share your email.</p>

/* Character count for textareas */
<div className="flex justify-between mt-1">
  <p className="text-xs text-muted-foreground">Optional note</p>
  <p className="text-xs text-muted-foreground tabular-nums">{value.length}/500</p>
</div>
```

### Charts
Direct labeling beats legends. When possible, label the data series at the end of the line or inside/adjacent to the bar — not in a separate legend box the eye has to cross-reference.

```tsx
/* Prefer: end-of-line labels for line charts */
// Position a <text> or absolutely placed <span> at the last data point

/* Prefer: value labels inside or above bars */
// <text> centered in the bar, or positioned above it

/* Only use a legend when: */
// - 5+ series make direct labeling illegible
// - The chart is very small (sparkline)
// - Series overlap and labels would collide
```

No area fills on line charts (they add visual weight without information). No gradient overlays on bars. 1–2px strokes for lines, not 3px+.

### Tables
```tsx
/* Numeric columns: right-align with tabular-nums */
<TableHead className="text-right">Amount</TableHead>
<TableCell className="text-right font-mono tabular-nums">{formatCurrency(amount)}</TableCell>

/* Row hover: subtle background shift — never zebra stripe */
<TableRow className="hover:bg-muted/50 transition-colors">
```

### Empty States
```tsx
/* The icon should be large enough to be expressive but not oversized */
<EmptyState
  icon={<Inbox className="h-10 w-10 text-muted-foreground/50" />}
  title="No messages"
  description="When teammates send you messages, they'll appear here."
  action={<Button size="sm">Open inbox</Button>}
/>
```

### Loading States
```tsx
/* Skeleton width should approximate the real content width */
/* Stagger delays on multiple skeletons for a more natural feel */
<div className="space-y-3">
  <Skeleton className="h-4 w-3/4" style={{ animationDelay: '0ms' }} />
  <Skeleton className="h-4 w-1/2" style={{ animationDelay: '75ms' }} />
  <Skeleton className="h-4 w-5/6" style={{ animationDelay: '150ms' }} />
</div>
```
