# [ProjectName] — Token Overrides

> Keep this under 20 lines. Only include variables that differ from the neutral defaults.
> Paste the `:root` block at the bottom of `styles/globals.css` to apply.

**Extracted from:** Untitled UI PRO VARIABLES v[x.x] — [date]

## Brand decisions

| Token | Value | Why |
|---|---|---|
| `--radius` | `0.5rem` | Slightly rounded |
| `--font-sans` | `'Inter', system-ui, sans-serif` | Clean, neutral |
| `--primary` | `240 5.9% 10%` | Near-black |

## CSS override block

Paste this at the bottom of `styles/globals.css`:

```css
/* ── [ProjectName] skin ── */
:root {
  /* Radius */
  --radius: 0.5rem;

  /* Fonts — add Google Fonts <link> in app/layout.tsx if using custom fonts */
  /* --font-sans: 'DM Sans', system-ui, sans-serif; */
  /* --font-mono: 'DM Mono', monospace; */

  /* Brand color — adjust hsl values to match your brand */
  /* --primary: 228 35% 42%; */           /* slate blue example */
  /* --primary-foreground: 0 0% 98%; */

  /* Canvas — adjust for warm/cool/neutral background */
  /* --background: 36 30% 93%; */         /* warm off-white example */
  /* --card: 0 0% 100%; */                /* pure white cards on warm bg */
  /* --muted: 36 20% 88%; */              /* warm muted surfaces */
}
```

## Example skins

### Warm Neutral (DM Sans, warm off-white, slate blue)
```css
:root {
  --radius: 0.625rem;
  --background: 36 30% 93%;
  --card: 0 0% 100%;
  --muted: 36 20% 88%;
  --primary: 228 35% 42%;
  --primary-foreground: 0 0% 98%;
  --sidebar-background: 36 25% 89%;
}
```
Font: Add `<link>` for DM Sans 400/500 + DM Mono 400 in `app/layout.tsx` and set `--font-sans`/`--font-mono`.

### Cool Minimal (Inter, pure white, indigo)
```css
:root {
  --radius: 0.375rem;
  --primary: 245 58% 51%;
  --primary-foreground: 0 0% 100%;
}
```

### Dark-first (Geist, near-black, emerald)
```css
:root {
  --radius: 0.5rem;
  --primary: 152 60% 43%;
  --primary-foreground: 0 0% 100%;
}
```
Pair with dark mode as default in `app/layout.tsx`.
