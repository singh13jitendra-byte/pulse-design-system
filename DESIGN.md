---
name: Pulse
description: The three-tier token design system powering Pulse's internal UI.
colors:
  primary-50: "#edeffd"
  primary-100: "#d6dcfa"
  primary-200: "#adb9f5"
  primary-300: "#7b8fef"
  primary-400: "#4964e9"
  primary-500: "#1c3de3"
  primary-600: "#1833bf"
  primary-700: "#132a9a"
  primary-800: "#0f2076"
  primary-900: "#0a1652"
  secondary-50: "#fef7ec"
  secondary-100: "#fcecd4"
  secondary-200: "#f9d9a9"
  secondary-300: "#f6c274"
  secondary-400: "#f3ab3f"
  secondary-500: "#f0960f"
  secondary-600: "#c97e0d"
  secondary-700: "#a3660a"
  secondary-800: "#7d4e08"
  secondary-900: "#563606"
  neutral-50: "#f4f4f6"
  neutral-100: "#e6e7ea"
  neutral-200: "#cdcfd6"
  neutral-300: "#aeb2bc"
  neutral-400: "#8f95a3"
  neutral-500: "#737a8c"
  neutral-600: "#606776"
  neutral-700: "#4e535f"
  neutral-800: "#3c4049"
  neutral-900: "#292c32"
  neutral-white: "#ffffff"
  neutral-black: "#000000"
  success-light: "#e8f7ee"
  success-base: "#39ac63"
  success-dark: "#246b3e"
  warning-light: "#f9f2e7"
  warning-base: "#dc8809"
  warning-dark: "#895506"
  danger-light: "#f9e7e7"
  danger-base: "#c52026"
  danger-dark: "#7b1417"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: "56px"
  h1:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "44px"
  h2:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "36px"
  h3:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "30px"
  h4:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "26px"
  body-large:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-base:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  body-small:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "18px"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0.2em"
  code:
    fontFamily: "Space Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
rounded:
  none: "0px"
  sm: "4px"
  md: "8px"
  lg: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  card-tile:
    backgroundColor: "{colors.card-tile-bg}"
    textColor: "{colors.neutral-900}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-tile-hover:
    backgroundColor: "{colors.card-tile-hover-bg}"
  nav-link-active:
    backgroundColor: "{colors.neutral-100}"
    textColor: "{colors.neutral-900}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  nav-link-default:
    textColor: "{colors.neutral-600}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
---

# Design System: Pulse

## Overview

**Creative North Star: "The Reference Manual"**

Pulse's design system is a spec sheet, not a showroom. It exists so that anyone building Pulse — an internal ops/admin tool — can look up the exact value, not a close approximation, and use it correctly the first time. Every value on the site is the same value the real components consume; there is no gap between what's documented and what ships. This is the one thesis that hasn't moved since day one, and it still governs every token, every color, every prop table on the site.

What *has* evolved is the chrome around that content. Pulse is now positioned — in its own footer copy — as "a premium, high-density three-tier token design system, built for developer productivity, accessibility, and pixel-perfect SaaS product interfaces." A subtle global atmosphere (a faint background grid, a soft radial glow, a custom cursor, gentle entrance motion) now sits *behind and around* the content, the way a well-made console or workshop has ambient character without the instrument readings themselves ever becoming decorative. Dark mode is a first-class, fully-tokenized second theme, not an afterthought.

**The line that matters:** atmosphere is chrome, content is data. The background grid, glow, and cursor never touch a token swatch, a prop table, or a code block — those stay exactly as plain and exact as the original "Reference Manual" idea demanded. See the Functional Color Rule below for where the boundary sits precisely.

**Key Characteristics:**
- Plain, spec-sheet clarity for all content and data — token values, prop tables, code
- Strict three-tier token discipline: Primitive → Semantic → Component
- Structural elevation (shadows mean something) instead of flat-everywhere or shadow-everywhere
- A restrained global atmosphere layer (grid, glow, cursor, entrance motion) as chrome only — never applied to content or data colors
- Dark mode as a fully-tokenized, equally-maintained second theme

## Colors

A restrained, functional content palette — one confident accent, one warm secondary accent, a full neutral ramp, three feedback triplets — plus a separate, intentionally decorative chrome layer that never touches content. Primitives carry no meaning on their own; only the semantic tier assigns purpose.

### Primary
- **Confident Indigo** (`#1c3de3` / `primary-500`): the sole primary action color — buttons, active nav states, focus rings, links. Used sparingly and consistently; it is the one color a user should associate with "you can act here."

### Secondary
- **Warm Amber** (`#f0960f` / `secondary-500`): secondary accent, used far more rarely than primary — reserved for a distinct call to action or emphasis that must not compete with primary.

### Neutral
- **Neutral White** (`#ffffff`): primary background.
- **Cool Grey 50/100** (`#f4f4f6` / `#e6e7ea`): secondary and tertiary backgrounds — hover states, subtle section separation.
- **Cool Grey 200** (`#cdcfd6`): default borders.
- **Cool Grey 600** (`#606776`): secondary text (descriptions, supporting copy) and muted text (captions, de-emphasized labels) — muted previously mapped to Cool Grey 400 (3.0:1 on white, fails AA) then Cool Grey 500 (4.29:1, still short of the 4.5:1 AA floor for the 12–14px text it backs). Cool Grey 600 clears AA (5.68:1); muted and secondary now share a value, differentiated by type scale/context rather than color.
- **Cool Grey 900** (`#292c32`): primary text and inverse backgrounds.

### Named Rules
**The Primitive Silence Rule.** Primitive ramps (`primary-*`, `secondary-*`, `neutral-*`) are never referenced directly by components or pages — only the semantic tier (`background/*`, `text/*`, `action/*`, `border/*`) is. This is what keeps a future re-theme to a token file, not a find-and-replace.

**The Functional Color Rule.** Within content — components, token swatches, prop tables, copy, code — color communicates state or action, never decoration: no gradients, no glows, no color applied purely for visual interest. This rule does *not* extend to the global atmosphere layer (`.bg-grid-pattern`, `.bg-radial-glow`, `CursorFollower`, the large ghost wordmark in `Footer`), which is chrome, rendered once in `layout.tsx`/`Footer.tsx` behind and around content, and is the one place low-opacity gradients and a glow are intentional. If a gradient or glow ever appears inside a component or a documentation page's content area, that's a violation; if it's in the persistent background layer, it isn't.

## Typography

**Font:** Inter (with ui-sans-serif, system-ui fallback), at Bold weight for Display/H1/H2 and lighter weights for everything else
**Label/Mono Font:** Space Mono

**Character:** A single typeface carries the whole system — Inter at full weight for large headings, Inter at lighter weights for everything else — so the voice never shifts registers, and weight/size alone carry the hierarchy. Space Mono marks anything literal (token names, code) as exactly that: not prose.

`--font-display` and `--font-sans` are both aliases for the same loaded Inter font (see `src/app/globals.css`) — there is no second display typeface; don't call it "Inter Display" in copy. The mono typeface is Space Mono, loaded via `next/font/google` in `layout.tsx` — an earlier version used Roboto Mono; that import has been removed along with the CSS variable it fed, since nothing referenced it anymore.

### Hierarchy
- **Display** (Bold 700, 48px/56px): page-level hero moments only (e.g. the homepage title).
- **H1** (Bold 700, 36px/44px): page titles (`PageHeader` title).
- **H2** (Bold 700, 28px/36px): section headings within a page.
- **H3** (Semi Bold 600, 22px/30px): subsection headings.
- **H4** (Semi Bold 600, 18px/26px): card or panel titles.
- **Body Large** (Regular 400, 16px/24px): intros and supporting copy that needs more presence.
- **Body Base** (Regular 400, 14px/20px): default reading copy across the product.
- **Body Small** (Regular 400, 12px/18px): secondary descriptions, small print.
- **Label** (Semi Bold 600, 12px/16px, +0.2em tracking, uppercase): eyebrows, form labels, nav section headers.
- **Code** (Regular 400, 13px/20px, Space Mono): token names, code snippets, literal values.

The live `/foundations/typography` page renders this exact table — spec string, computed letter-spacing (via inline `style.letterSpacing`, not just descriptive text), and the usage-guidance line per row — so this table can't silently drift from what actually renders. (It briefly could: the page's Code row spec text and its intro copy both said "Roboto Mono" after the mono typeface was switched to Space Mono, and the Label row's `+0.2em tracking, uppercase` was documented but never actually applied via CSS. Both fixed.)

## Layout

A fixed left sidebar (256px, `w-64`) plus a fluid main content column. Page content uses generous horizontal padding (`px-8`, `md:px-16`) and vertical rhythm (`py-12`–`py-16`), built on the 8px-based spacing scale (primitives: 4/8/12/16/24/32/48/64px; semantic: xs/sm/md/lg/xl/2xl). Content is capped to a readable measure (`max-w-2xl`–`max-w-3xl`) rather than stretching full-width. Grids (foundation card indexes) collapse from 3 columns down to 1 at narrow widths.

Both `/foundations` and `/components` now have a real Overview index page (not just cards on the homepage), each listing every page in that section — the Sidebar's first link in each group is "Overview," pointing there.

**Scroll model:** the page uses real window-level scroll — `layout.tsx`'s root wrapper and `<main>` no longer constrain themselves to `h-screen`/`overflow-hidden`/`overflow-y-auto` the way an earlier version did. This changed specifically to support `CinematicFooter` (below): its `position: fixed` reveal panel and GSAP `ScrollTrigger` both need the actual document scroll, not an internal scroll container. The Sidebar still stays pinned while its own row's content scrolls past, via `sticky top-0 h-screen overflow-y-auto` on the `<aside>` itself — independent of the body's scroll model, so this still works exactly as before.

See the Footer subsection under Components for the current footer — it replaced the earlier three-column static one.

## Elevation & Depth

Pulse uses real, structural shadows — not ambient decoration. Three levels map to three distinct roles, and each is used for that role only.

### Shadow Vocabulary
- **Low** (`0px 1px 3px 0px rgba(0,0,0,0.10)`): subtle card separation from the background at rest.
- **Medium** (`0px 4px 12px -2px rgba(0,0,0,0.14)`): floating panels, dropdowns, toasts, tooltips.
- **High** (`0px 12px 32px -4px rgba(0,0,0,0.20)`): modals, dialogs, popovers.

### Named Rules
**The Structural Shadow Rule.** A shadow level is a claim about that surface's role (resting card vs. floating panel vs. modal) — never applied just to add visual weight.

## Atmosphere & Motion

The one place Pulse is intentionally decorative — chrome only, per the Functional Color Rule above.

- **Background grid** (`.bg-grid-pattern`): a faint 40×40px line grid, rendered once behind all content in `layout.tsx`, masked to a radial fade so it's strongest near the top and fades toward the edges. `rgba(143,149,163,0.05)` in light mode; a lower-opacity white version in dark mode.
- **Radial glow** (`.bg-radial-glow`): a soft 600×400px indigo-to-amber-to-transparent radial gradient, positioned top-right, also global and behind content. Slightly higher opacity in dark mode.
- **Cursor follower** (`CursorFollower`): on non-touch pointers only, replaces the native cursor (`html.custom-cursor { cursor: none }`) with a lagging, blend-mode dot that scales up over links/buttons. Cleans up its class and listeners on unmount.
- **Entrance motion:** `animate-fade-in-slide-up` (opacity + 12px translateY, 0.6s) fires on every `PageHeader`, so each page's title/description settles in on load. `animate-fade-in` (opacity only, 1.2s) fires once on the radial glow.
- **Custom scrollbars:** 6px, `border-default` thumb that darkens to `text-muted` on hover, `radius-full` — replaces the OS default on WebKit browsers only (progressive enhancement, not required).
- **Liquid glass** (`.glass-pill` + `.glass-sheen`, defined once in `globals.css`): a frosted, `backdrop-filter: blur(16px)` surface built from `color-mix()` against `text-primary`/`bg-primary`, with a hover state and a slow 6s-looping radial sheen. Originally a one-off inside `CinematicFooter`, extracted to `globals.css` so the footer's pills and `ThemeToggle` share one definition instead of two copies drifting apart. Same chrome-only scope as the rest of this section — not for content surfaces.

None of this atmosphere layer is referenced by, or bleeds into, any documented component, token page, or prop table — it lives entirely in `layout.tsx`, `CinematicFooter.tsx`, `ThemeToggle.tsx`, and `CursorFollower.tsx`.

## Dark Mode

A `.dark` class on `<html>`, toggled by `ThemeToggle` (persists to `localStorage`, defaults to `prefers-color-scheme: dark` on first visit) and applied before hydration via an inline `<head>` script to avoid a flash of the wrong theme.

Dark mode redefines the semantic tier only — primitives and the Primitive → Semantic → Component architecture are unchanged; a component that correctly references semantic tokens (per the Primitive Silence Rule) requires zero dark-mode-specific code.

| Semantic token | Light | Dark |
|---|---|---|
| `background/primary` | `#ffffff` | `#0a0b0d` |
| `background/secondary` | `neutral-50` | `#14161a` |
| `background/tertiary` | `neutral-100` | `#1f2229` |
| `background/inverse` | `neutral-900` | `#ffffff` |
| `text/primary` | `neutral-900` | `#f4f4f6` |
| `text/secondary` | `neutral-600` | `#aeb2bc` |
| `text/muted` | `neutral-600` | `#8f95a3` |
| `text/inverse` | `neutral-white` | `#0a0b0d` |
| `border/default` | `neutral-200` | `#292c32` |
| `border/subtle` | `neutral-100` | `#1f2229` |
| `border/focus` | `primary-500` | `#7b8fef` (lightened, for contrast against a dark surface) |
| `action/primary` | `primary-500` | `#4964e9` (lightened) |
| `action/primary-hover` | `primary-600` | `#7b8fef` |
| `action/secondary` | `secondary-500` | `#f3ab3f` (lightened) |
| `action/secondary-hover-bg` | `secondary-50` | `#2a2008` (dark amber tint, not a lightened primitive) |
| `text/on-primary` | `#ffffff` | `#ffffff` (deliberately unchanged) |
| `card-tile/bg` | transparent | `background/secondary` |
| `card-tile/hover-bg` | `background/secondary` | `background/tertiary` |
| `feedback/success` | `success-base` `#39ac63` | `#34d399` (lightened) |
| `feedback/success-bg` | `success-light` `#e8f7ee` | `#0f2a1f` (dark tint, not a light-mode value inverted) |
| `text/success` | `success-dark` `#246b3e` | `#6ee7ad` (lightened, for legibility on the dark tint above) |
| `feedback/warning` | `warning-base` `#dc8809` | `#fbbf24` (lightened) |
| `feedback/warning-bg` | `warning-light` `#f9f2e7` | `#2a2008` (dark tint) |
| `text/warning` | `warning-dark` `#895506` | `#fcd34d` (lightened) |
| `feedback/danger` | `danger-base` `#c52026` | `#f87171` (lightened) |
| `feedback/danger-bg` | `danger-light` `#f9e7e7` | `#2a1414` (dark tint) |
| `text/danger` | `danger-dark` `#7b1417` | `#fca5a5` (lightened) |
| `shadow-elevation-low` | `0px 1px 3px 0px rgba(0,0,0,.10)` | `0 0 0 1px rgba(255,255,255,.06), 0px 1px 3px 0px rgba(0,0,0,.30)` |
| `shadow-elevation-medium` | `0px 4px 12px -2px rgba(0,0,0,.14)` | `0 0 0 1px rgba(255,255,255,.08), 0px 4px 12px -2px rgba(0,0,0,.45)` |
| `shadow-elevation-high` | `0px 12px 32px -4px rgba(0,0,0,.20)` | `0 0 0 1px rgba(255,255,255,.10), 0px 12px 32px -4px rgba(0,0,0,.55)` |

A plain black shadow doesn't read against a near-black surface — `rgba(0,0,0,a)` composited over `#0a0b0d` looks like `#0a0b0d` no matter how high `a` goes, so raising opacity alone doesn't fix it. Each dark-mode elevation level instead pairs a 1px light inset ring (a visible edge independent of how dark the surroundings are) with a darker, higher-opacity drop shadow for depth against lighter surfaces underneath. Found via the Shadows foundations page: its preview swatch used to hardcode `bg-white`, which accidentally masked this gap by always previewing on a fixed light surface regardless of theme — fixing that Primitive Silence Rule violation (swatch now uses `background/primary`) is what surfaced the missing override. The same tokens are used by `Modal` and hoverable `Card`, so this was a real, previously-invisible dark-mode gap beyond the foundations page itself.

Feedback tokens now have dark-mode overrides (verified: 9.15–11.13:1 contrast for each `text/*` against its matching `*-bg`, well past AAA's 7:1). They were hand-picked rather than derived from a ramp — success/warning/danger only have light/base/dark defined, not a full numbered scale like primary/secondary/neutral — so if a fuller ramp is ever added for these three, these values should be reconciled against it rather than kept as a one-off.

**Known follow-up, not yet fixed:** `CodeBlock` colors its `<pre>` with `background/inverse` + `text/inverse` for a deliberate dark-on-light-mode contrast — but `background/inverse` flips to white in dark mode, so code blocks currently render as a bright white box on an otherwise dark page. Needs its own token or a dark-mode override before it's correct in both themes.

**Fixed: a real WCAG AA contrast failure, found via Storybook's a11y addon.** `text/inverse` is used in two different pairings: with `background/inverse` (CodeBlock, Tooltip, CopyValue — correct; both flip together, near-black text on a white surface in dark mode) and, separately, with `action/primary` as a button/glyph fill color (`Button`'s Primary variant, `Logomark`'s "P" glyph). Only the first pairing's dark-mode flip makes sense — `action/primary` only *lightens* in dark mode (`#4964e9`, still a saturated blue), it never becomes light enough for near-black text. Every Primary button and the sidebar Logomark were shipping ~4.05:1 contrast in dark mode (axe: "Serious", contrast, confirmed identical on production before fixing) — below the 4.5:1 AA minimum for normal text. Fixed by adding a dedicated `text/on-primary` token (white, unchanged in both themes — see Dark Mode table above) and repointing `Button`'s Primary variant, `Logomark`, and the Modal-preview mockup in `ComponentPreview.tsx` to it instead of `text/inverse`.

## Shapes

A consistent radius scale from sharp to fully circular: `none` (0px) for flush edges, `sm` (4px) for tight UI chrome, `md` (8px) for standard containers, `lg` (16px) for prominent cards and tiles, `xl` (20px), `2xl` (24px), `3xl` (32px), and `4xl` (40px) for larger decorative surfaces (hero panels, marketing-style blocks — none of the current documented components use these yet), and `full` (9999px) for pills, avatars, and badges. Borders (1px, using `border-default`/`border-subtle`) are the primary separation tool at rest; shadows are reserved for elevation, not everyday framing.

The `/foundations/radius` page previews each step on a 112px (`h-28 w-28`) box, sized deliberately larger than the values themselves — at the previous 80px box, `4xl` (40px, exactly half the box) was visually indistinguishable from `full`. The box size was increased specifically so `3xl`/`4xl` still read as visibly less rounded than `full`.

## Components

### Playground (Playground)
`src/components/Playground.tsx` — every component page (except Table, see below) now has a real, interactive prop-control area near the top, right after the page description: live-editable controls driving a live-rendered instance of the actual component plus a live-generated copy-paste code snippet reflecting the current selection. Closes the other half of the gap found reviewing the reference site (`himanshu-design-system.vercel.app`), which has exactly this pattern.

- **Declarative, not 18 bespoke UIs.** Each page defines a small config — a `controls` array (`{ type: "select", options: [...] }` or `{ type: "boolean" }`, mapped to a real prop) plus a `render(state)` function and a `code(state)` function — `Playground` handles the layout, state, and control widgets itself.
- **Dogfoods Pulse's own components for the controls**: enum props use `SegmentedControl`, boolean props use `Switch` — the exact same components documented elsewhere on the site, not a separate one-off control kit. Reusing them here is itself a small proof they work.
- **Real props only.** No page invents a control for a prop the component doesn't have. Table has no visual variant/size prop (`columns`/`rows`/`getRowKey` are structural), so its Playground has zero controls — it still shows the live component and its real code, just without a fake toggle bar. This was a deliberate choice over inventing a "striped" or "dense" prop just to fill the space.
- **Two components can't fit the generic inline-preview model and get a hand-built equivalent instead, both documented in code comments:**
  - **Modal** is `position: fixed; inset: 0` — a full-viewport overlay can't render inside `Playground`'s bordered preview box. Its Playground is a real trigger button + a real `title` on/off `Switch` + real generated code, sitting in the same visual shape (bordered preview area, control bar, code block) as the generic component, just assembled by hand in the page itself.
  - **Toast** renders via a fixed-position `ToastContainer` in the viewport corner and auto-dismisses — same reasoning, same hand-built pattern: real trigger, a `SegmentedControl` for variant, real code.
- **This surfaced a real architectural constraint, not a bug**: `Playground`'s `render`/`code` props are functions, and passing a function from a Server Component to a Client Component crosses the React Server Components boundary illegally (functions aren't serializable) — the build failed immediately and explicitly on the first page wired up (Button), rather than silently misbehaving. Fixed by converting every page that uses `Playground` to `"use client"` with `document.title` set via `useEffect`, following the exact pattern six pages (Alert, Modal, Segmented Control, Switch, Tabs, Toast) already used before this work for the same reason (local interactive `useState`) — not a new convention, just extended to the remaining twelve pages.

### Usage Guidelines (UsageGuidelines)
`src/components/UsageGuidelines.tsx` — every one of the 18 component pages carries a "When to use" / "When not to use" section (placed after Props, before the Usage code snippet), reusing this one shared component rather than 18 bespoke layouts. Two columns, a green check per `dos` entry (`feedback-success`), a red cross per `donts` entry (`feedback-danger`) — consistent with how status is signaled everywhere else on the site (Badge, Alert), not a one-off pattern.

Content is real and specific per component, not generic filler: e.g. Button's "don't" is "don't use two Primary buttons on the same surface," not "use appropriately." Where a component has a real constraint worth calling out (Table's `pageSize` hiding rows a user needs to scan in full), the guideline says so directly rather than implying unlimited capability.

**Found and fixed while adding this:** the Tooltip page's "Inline Text Trigger" example nests a `<Tooltip>` inside a `<p>` tag (a normal, expected usage — inline text with a tooltip on part of it). `Tooltip.tsx`'s root element was a `<div>`, and its floating bubble was also a `<div>` — both block-level elements nested inside a `<p>`, which is invalid HTML (a `<p>` may only contain phrasing/inline content) and produced a real, verified hydration mismatch. This was a pre-existing bug, unrelated to the Usage Guidelines work, caught only because verifying the new section meant loading every page fresh. Fixed by changing both to `<span>` (with `display: block` set explicitly on the floating bubble, since absolutely-positioned elements compute to block-level regardless, but explicit is clearer) — visually identical, valid nested inside a `<p>`.

### Buttons
- **Shape:** `rounded-md` (8px), matching the "standard containers" radius role. Type is Body Small at Semi Bold weight (12px for `md`, 12px/`text-xs` for `sm` too — size changes padding and gap, not the type step), no separate button typography role exists yet.
- **Primary:** solid `action-primary` fill, `text-inverse` label. The one action a screen wants taken.
- **Secondary:** transparent fill, 1px `action-secondary` (amber) border, `text-primary` label — outlined rather than filled specifically so the amber accent stays rare, even when Secondary sits next to Primary. Hover fill is `action-secondary-hover-bg`, a real semantic token with its own dark-mode value — it was originally a raw `--color-secondary-50` primitive referenced directly, which the Primitive Silence Rule never gives a dark-mode override; the hover stayed a fixed light cream in dark mode while the label text correctly flipped to near-white, making Secondary buttons' hover label unreadable in dark mode (user-reported, confirmed via computed styles: `rgb(254,247,236)` bg with `rgb(244,244,246)` text). Fixed by giving the hover state its own semantic token with a dark amber tint (`#2a2008`, matching `feedback-warning-bg`'s dark treatment since they're the same hue).
- **Ghost:** no border or fill at rest, `text-secondary` label; `background/secondary` fill and `text-primary` label on hover. Lowest-emphasis action.
- **Danger:** solid fill, `text-inverse` label — same solid-fill-plus-white-text shape as Primary, for destructive actions (delete, remove, revoke). Deliberately does **not** reuse `feedback-danger` (which auto-lightens to a pastel `#f87171` in dark mode — tuned for text-on-tint, not a solid fill under white text, and would reproduce the exact contrast failure once found on Primary/Logomark). Instead uses dedicated `action-danger`/`action-danger-hover` tokens: light mode maps to the `danger-base`/`danger-dark` primitives directly; dark mode swaps to hand-picked dark values (`#7b1417` at rest, brightening to `#c52026` on hover) rather than the primitive's default lightened form.
- **Icon slots:** optional `leadingIcon`/`trailingIcon` props, each a `ReactNode` rendered in a fixed-size slot (14px `sm` / 16px `md`) so icon and icon-less buttons of the same size stay vertically aligned. Both are suppressed while `loading` — the spinner takes over the leading slot instead of stacking with it.
- **Sizes:** `md` (16px/8px padding) and `sm` (12px/6px padding) — same shape and type family, smaller footprint.
- **States:** hover (per-variant, see above), keyboard focus (global `:focus-visible` ring), `disabled` (50% opacity, pointer-events removed), `loading` (spinner prepends and forces the disabled state).
- **Props + usage:** documented live on the Button page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Badge
- **Shape:** `rounded-full` (9999px, the "pills, avatars, and badges" radius role), `px-2.5 py-1` padding, `text-xs` medium weight. Static — not interactive, no hover/focus states. (Padding was `py-0.5` originally — too flat/cramped for a rounded-full pill at this scale; `py-1` gives it proper breathing room.)
- **Success / Warning / Danger:** the matching `feedback-*-bg` background paired with the matching `text-{success,warning,danger}` semantic text color.
- **Neutral:** `background/tertiary` fill, `text-secondary` label — the default when no feedback signal applies.
- **Dot mode:** `dot` prop swaps the full pill for a small colored dot (the variant's solid text color, not the tinted `-bg`) plus plain `text-primary` label text — a smaller footprint for dense contexts like table rows, where the pill's padding crowds adjacent columns.
- **Props + usage:** documented live on the Badge page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Avatar
- **Modes:** three fallbacks, in priority order — `src` (image), else `name` (initials, first+last letter), else a generic person icon. `rounded-full`, `background/tertiary` fill.
- **Broken image fallback:** an `onError` handler on the `<img>` flips internal state so a failed `src` load falls through to the initials/icon fallback instead of rendering the browser's broken-image glyph — previously a bad URL just showed a broken image with no fallback.
- **Sizes:** `sm`/`md`/`lg`/`xl` — 24/32/40/56px.
- **Status dot:** optional, bottom-right, colored by `feedback-{success,danger,warning}` for online/busy/away and `text-muted` for offline — cut out against the surface via a 2px `background/primary` ring (`box-shadow`), not a hard border, so it reads correctly on any background.
- **Props + usage:** documented live on the Avatar page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Empty State Card
- **Shape:** centered content on a `background/secondary` card — icon in a `background/tertiary` circle, `text-primary` heading, `text-secondary` description, up to two actions (`Button` ghost + primary).
- **Icon:** falls back to a built-in generic "empty box" SVG (`text-muted` stroke) when no custom `icon` is passed.
- **Use:** empty tables, lists, and search results across the internal ops product — not yet wired into any real table/list page, documented as a standalone component.
- **Props + usage:** documented live on the Empty State Card page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Segmented Control
- **Shape:** a pill-shaped multi-option control (2–4 segments) — `background/tertiary` track, a sliding `background/primary` + `shadow-elevation-low` thumb positioned by CSS percentage math (`left`/`width` as `calc()` expressions keyed to segment count), not JS measurement.
- **Distinct from `Switch`:** `Switch` is a binary on/off toggle; Segmented Control is for switching between mutually exclusive views (e.g. List/Board/Timeline) — the reference site treats these as two separate components ("Toggle" and "Switches"), and Pulse does too, under the names `Switch` and `Segmented Control`.
- **Semantics:** `role="radiogroup"` wrapping `role="radio"` buttons, `aria-checked`, roving `tabIndex` (only the selected segment is tab-stoppable), Arrow Left/Right/Up/Down move focus and selection together (single-select radiogroup pattern, not independent focus/select).
- **Per-option disabled:** an option's `disabled: true` disables just that segment (native `disabled` + 40% opacity, same as other disabled treatments) — Arrow key navigation skips over disabled segments rather than landing on them, and clicking one is a no-op.
- **Props + usage:** documented live on the Segmented Control page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Input
- **Shape:** `rounded-md` (8px), 1px `border-default` at rest, transparent fill, `text-primary` value color, `text-muted` placeholder.
- **Structure:** one component renders label (`text-xs` semibold uppercase) + the field + helper/error text as a unit — not a bare `<input>`.
- **Focus:** inherits the global `:focus-visible` ring.
- **Error:** border and helper text switch to `feedback-danger` / `text-danger`; `error` prop overrides `helperText`.
- **Disabled:** 50% opacity, `background/tertiary` fill, pointer-events removed.
- **Sizes:** `md` and `sm`, same padding scale as Button.
- **Icon slots:** optional `leadingIcon`/`trailingIcon` props (search fields, currency prefixes, etc.) — rendered as absolutely-positioned, `pointer-events-none`, `text-muted` icons inside a `relative`-wrapped input, with the `<input>` getting conditional inline padding equal to the icon's reserved width so text never runs under it. No `w-full` was added to the input to make room for this wrapper — the input never auto-stretched to its parent before, and adding it risked an unpredictable same-specificity conflict with pages that pass explicit width via `className` (e.g. `className="w-64"`); width control stays exactly as it was.
- **Props + usage:** documented live on the Input page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Select
- **Shape, border, focus, error, disabled:** identical to Input — same tokens, same states.
- **Chevron:** a custom SVG indicator (`text-muted`); `appearance-none` strips the native arrow.
- **Icon slot:** optional `leadingIcon` prop, same icon-slot treatment as Input's (reserved left padding + absolutely-positioned `text-muted` icon), for visual consistency between the two field types.
- **Props + usage:** documented live on the Select page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Checkbox & Radio
- **Implementation:** native `<input type="checkbox"|"radio">` styled via the CSS `accent-color` property (set to `action-primary`) — keeps native keyboard, screen-reader, and autofill behavior intact.
- **Indeterminate:** Checkbox takes an `indeterminate` prop for "some but not all children selected" states (e.g. a parent "select all" row). `indeterminate` has no HTML attribute form, so it's set imperatively via a `ref` + `useEffect` rather than passed as JSX — the only Pulse prop that requires this pattern.
- **Focus:** inherited from the global `:focus-visible` rule.
- **Label:** always paired inline (`<label>` wraps the input + text).
- **Props + usage:** documented live on the Checkbox & Radio page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Switch
- **Shape:** a pill track (`rounded-full`) with a circular thumb that slides via `translate-x` and a 200ms `ease-in-out` transition.
- **Off:** `background/tertiary` track with a `border-default` border, `neutral-500` thumb.
- **On:** `action-primary` track (no border), white thumb — same "the one action color" role Button's Primary carries.
- **Sizes:** `md` (40×24px track, 20px thumb) and `sm` (32×18px track, 14px thumb).
- **Semantics:** `role="switch"` + `aria-checked` on a real `<button>`, not a checkbox — matches the ARIA switch pattern rather than overloading a checkbox's semantics.
- **Loading:** `loading` prop swaps the thumb for a spinner and blocks interaction (`aria-busy`, native `disabled`) — for an async toggle mid-flight (e.g. a setting that needs a save round-trip before the new state is confirmed), distinct from `disabled`'s "not available at all."
- **Props + usage:** documented live on the Switch page.

### Table
- **Shape:** codifies the header/row pattern already used across every props table on this site (`border-default` outer border, `bg-tertiary` header row, `border-subtle` row dividers) into one reusable component.
- **Row hover:** `background/secondary`, matching the hover convention already established by nav links and card tiles.
- **Cells:** a column can render plain text or a custom `render(row)` function — demonstrated by dropping a `Badge` into a Status column on the Table page.
- **Sorting:** opt-in per column via `sortable: true`; clicking a header cycles asc → desc → cleared (switching to a different column always resets to asc). Cells that render something other than plain text (a `Badge`, a formatted date) supply `sortValue(row)` so sorting still operates on the underlying value rather than the rendered node.
- **Row selection:** opt-in via `selectable`, controlled via `selectedKeys`/`onSelectionChange` (same controlled pattern as `Switch`/`SegmentedControl` — no internal selection state). Adds a checkbox column; the header checkbox uses Checkbox's `indeterminate` state when some but not all rows are selected, and toggles all rows when clicked. `onRowClick` is separate and doesn't fire from clicking the selection checkbox (`stopPropagation` on that cell).
- **Pagination:** opt-in via `pageSize` — self-contained internal page state, same pattern as sorting (no controlled props needed). A footer shows "X–Y of Z" plus Previous/Next; changing sort resets back to page 1 since the row order underneath has changed. This was the last documented Table gap — structure, sorting, selection, and pagination are all real now.
- **Props + usage:** documented live on the Table page with a props table and a copy-paste JSX snippet via `CodeBlock`.

### Modal
- **Pattern:** the exact overlay/panel mechanism proven in the Sidebar's mobile drawer (`bg-black/40` backdrop, Escape-to-close, backdrop-click-to-close) — centered instead of slide-in.
- **Elevation:** `shadow-elevation-high`, the tier reserved for "modals, dialogs, popovers."
- **Controlled:** `open`/`onClose` props only — no internal open state.
- **Size:** `size` prop (`sm`/`md`/`lg`/`fullscreen`, default `md`) controls the panel's max-width (384/448/672px); `fullscreen` fills the viewport edge-to-edge with square corners.
- **Focus trap:** on open, focus moves to the first focusable element in the dialog (falling back to the panel itself if none exists) and the previously-focused element is recorded. While open, Tab/Shift+Tab cycle within the dialog's focusable elements only (wrapping last→first and first→last) so focus can no longer escape to the page behind it — closing the gap previously documented here. On close, focus is restored to whatever triggered the modal.
- **Props + usage:** documented live on the Modal page.

### Accordion
- **Shape:** one bordered container (`border-default`, `rounded-lg`), items divided by `border-subtle`, no shape per-item.
- **Trigger:** full-width button, `text-primary`, semibold, `background/secondary` on hover, a chevron that rotates 180° on open (`transition-transform`).
- **Behavior:** `allowMultiple` prop controls whether opening an item closes the others (accordion) or not (independent expand/collapse); items support `disabled`.
- **Pre-expansion:** `defaultOpenIds` seeds the initial open set on mount, without requiring the caller to lift Accordion into controlled state — useful for surfacing the one most-relevant item (e.g. a deep-linked FAQ).
- **Semantics:** trigger is a real `<button>` inside an `<h3>`, `aria-expanded`/`aria-controls` wired to the panel, panel is `role="region"` with `aria-labelledby`.
- **Props + usage:** documented live on the Accordion page.

### Alert
- **Shape:** `rounded-lg`, 1px border, icon + title + body + optional dismiss button in a row.
- **Info / Success / Warning / Danger:** background and border both use the matching `feedback-*-bg`/`feedback-*` pair (info uses `background/secondary` + `border-default` + `action-primary`, since there's no neutral feedback triplet); text uses the matching `text-{success,warning,danger}` token, or `text-primary` for info.
- **Semantics:** `role="alert"`; dismiss button only renders when an `onClose` handler is passed.
- **Props + usage:** documented live on the Alert page.

### Toast
- **Shape:** `rounded-lg`, `border` colored by variant, `shadow-elevation-medium`, `background/primary` fill (not the tinted `feedback-*-bg`, unlike Alert — a toast needs to read against any page).
- **Variants:** success / error / warning / info, same feedback-token pairing logic as Alert and Badge.
- **Behavior:** auto-dismisses after `duration` ms (default 4000; `0` disables auto-dismiss); a `ToastContainer` stacks multiple toasts bottom-right (`fixed bottom-6 right-6`).
- **Action:** optional `action` prop (`{ label, onClick }`) renders an inline underlined text button between the message and the close button — for "Undo"/"Retry" style recovery without a separate control.
- **Semantics:** `role="status"` per toast.
- **Props + usage:** documented live on the Toast page.

### Tabs
- **Shape:** two variants — `line` (bottom border indicator, 2px `action-primary` on the active tab) and `pill` (segmented control in a `background/secondary` well, active tab lifts to `background/primary` + `shadow-elevation-low`).
- **Sizes:** `md` and `sm`, same padding scale as Button.
- **Orientation:** `orientation` prop (`horizontal` default, `vertical`) stacks the tab list into a rail — `line` variant switches its indicator from a bottom border to a right border; `pill` variant switches its flex direction. For settings-style layouts with a side rail.
- **Keyboard:** full roving-tabindex pattern — Arrow Left/Right (or Up/Down when vertical), Home, End move focus and selection between enabled tabs; disabled tabs are skipped.
- **Semantics:** `role="tablist"`/`role="tab"`/`aria-selected`, paired with a `TabPanel` component (`role="tabpanel"`) that only renders the active panel's children.
- **Props + usage:** documented live on the Tabs page.

### Tooltip
- **Shape:** `background/inverse` fill, `text/inverse` label, `text-xs` semibold, `rounded-md`, `shadow-elevation-medium`, with a small triangular pointer matching placement.
- **Placement:** top / bottom / left / right, chosen via prop (no automatic collision-avoidance yet).
- **Trigger:** hover and keyboard focus both show it (`onMouseEnter`/`onFocus`), so it isn't hover-only and unreachable by keyboard.
- **Delay:** optional `delay` prop (ms, default 0) holds off the initial show on hover/focus — hiding is always immediate — so quick mouse passes over dense UI don't flicker tooltips.
- **Controlled:** optional `open` prop takes the tooltip fully out of hover/focus-driven display (delay is ignored while controlled) — for scripted product tours that need to point at a control regardless of the cursor.
- **Semantics:** `role="tooltip"`, `aria-describedby` wired to the trigger only while visible.
- **Markup:** root wrapper and floating bubble are both `<span>`, not `<div>` — the component is meant to wrap inline content (a word, an icon) and needs to stay legal inside a `<p>`. An earlier version used `<div>` for both, which produced a real hydration mismatch on the Tooltip page's own "inline text trigger" demo (a `<div>` nested inside a `<p>` is invalid HTML). Fixed; no visual change, since `inline-block`/absolute-positioned `<span>` renders identically to the equivalent `<div>`.
- **Props + usage:** documented live on the Tooltip page.

### Card
- **Shape:** uses the dedicated component-tier tokens `--color-card-tile-bg`, `--color-card-tile-text`, `--color-card-tile-hover-bg`, `--radius-card-tile` — the same tokens the homepage's hand-built "Card / Link Tile" pattern below approximates inline. This is the generic, reusable version of that pattern: optional `eyebrow`/`title`/`description`/`children`/`footer`, `padding` (`sm`/`md`/`lg`), `hoverable` (lift + shadow-medium + background shift), and `href` (renders as a `<Link>` instead of a `<div>`).
- **Eyebrow:** rendered above the title, `mb-2` spacing — pairs naturally with `Badge` for a status label on a deployment/service summary card, but accepts any `ReactNode`.
- **Props + usage:** documented live on the Card page.

### Breadcrumbs
- **Shape:** `text-xs` semibold uppercase tracked list, `/` default separator (overridable), `text-secondary` for intermediate links, `text-primary` + `aria-current="page"` for the current page (rendered as plain text, not a link).
- **Collapsing:** `maxItems` collapses a long trail to the first item + a static "…" + the last `(maxItems - 1)` items, so a deep hierarchy doesn't wrap onto a second line. The ellipsis is inert (no link, `aria-hidden`), not a menu — it's a visual compression, not a "jump to any level" affordance.
- **Semantics:** `nav aria-label="Breadcrumb"` wrapping an `<ol>` — not yet wired into any page's actual navigation, available for use.

### Card / Link Tile (homepage pattern)
- **Shape:** `rounded-xl` (16px).
- **Style:** transparent background, 1px `border-default` border, 24px internal padding (`p-6`).
- **Hover:** background shifts to `background/secondary` (`neutral-50`); border color is unchanged.
- **Usage:** homepage's "Foundations →" / "Components →" cards and the Components index — predates the generic `Card` component above and hasn't been migrated to it yet. The Foundations index (below) has since diverged from this pattern with its own icon-hero variant.

### Foundation Icons (FoundationIcon + FoundationCard)
`src/components/FoundationIcon.tsx` (pure SVG shapes) + `src/components/FoundationCard.tsx` (the interactive wrapper — GSAP-driven, `"use client"`) — a small abstract SVG (96×96, `viewBox 0 0 128 128`) per Foundations category, sitting in a `background/secondary` hero strip (140px tall) above each Foundations-index card's title/description. One per category: overlapping circles (Colours), an "Aa" glyph in the display font (Typography), two bars with a connecting dot (Spacing), three squares at increasing radius (Corner Radius), three stacked squares (Shadows).

- **Rest state is fully colored, not monochrome:** every shape fills a real semantic token — `action-primary`, `action-secondary`, or `text-primary` — permanently, not just on hover. A first version rested every shape at `border-default` gray with color unlocking only on hover; that read as barely-visible identical blobs (worst on Colours, where three same-color circles under `mix-blend-mode: multiply` were nearly indistinguishable) and was corrected after review. Overlapping shapes (Colours) get a `background/secondary`-colored stroke as a cutout ring so they stay crisp when they overlap, instead of relying on blend modes.
- **Hover motion is GSAP-driven** (`gsap.to()` per shape, targeting `[data-shape]` elements inside a `containerRef`, triggered by the card `<Link>`'s `onMouseEnter`/`onMouseLeave` — not CSS `:hover`/`transition`), because plain color-cycling read as inert; real movement reads as "working." Each variant's motion demonstrates the thing its page documents, not generic movement:
  - **Colours:** circles scale to 1.12 and spread apart from their shared cluster, staggered 0.03s each.
  - **Spacing:** the two bars translate apart (the gap literally widens) while the connector dot shrinks and fades — spacing increasing, literally.
  - **Shadows:** the three stacked squares separate diagonally (back square up-left, front square down-right) — elevation, literally.
  - **Corner Radius:** all three squares lift and scale together as one group.
  - **Typography:** the "Aa" glyph lifts and scales slightly.
  - All use `ease: "back.out(1.6)"` in (220–280ms), `power2.out` on the way back (220ms) — within the 100–250ms guardrail from the animation-design skill, with a small overshoot rather than a toy-like bounce.
- **Touch and reduced-motion guarded:** animations only run when `window.matchMedia("(hover: hover) and (pointer: fine)")` matches *and* `prefers-reduced-motion` is not set — coarse-pointer and reduced-motion visitors get the colored icons with no motion, not a broken half-triggered one.
- **Card hover:** `hover:shadow-[var(--shadow-elevation-low)]` rather than the Card/Link Tile pattern's background shift — a background shift would fight the icon hero strip's own `background/secondary`.
- **Dark mode:** free, by construction — every fill is a semantic token, so `text-primary`'s light/dark swap (near-black → near-white) carries through automatically; verified via screenshot, no icon-specific dark-mode code exists.
- **Provenance:** the shape geometry (which shapes, what they overlap) is adapted from a reference site (`karan-nucleus-design-system.vercel.app`, itself descended from the same "Nucleus" starter template Pulse began from) — inspected its actual DOM/CSS rather than guessing, then redrew each icon for Pulse's five real Foundations categories (that reference has six different ones: Colours/Typography/Spacing/Grid/Elevation/Icons) using Pulse's own tokens. The animation approach (color-only, CSS `group-hover`) was Pulse's own first attempt, not the reference's — the reference itself doesn't animate motion, only color.

### Component Previews (ComponentPreview + ComponentCard)
`src/components/ComponentPreview.tsx` + `src/components/ComponentCard.tsx` — each Components-index card's hero strip shows a small **live mini-mockup built from Pulse's actual components**, not an icon: the Button card renders a real `<Button variant="primary" size="sm">`, the Badge card renders real `<Badge>` pills, the Table card renders a real `<Table>` with sample rows. This is a deliberate pivot from an earlier abstract-SVG-icon version (`ComponentIcon.tsx`, now deleted) — see Provenance below for why.

- **Two hand-built exceptions, both documented in code comments, not silent workarounds:**
  - **Modal** can't be nested — the real component is `position: fixed; inset: 0`, full-viewport by design. `ModalPreview` reconstructs its exact visual (dialog panel on a dimmed backdrop) using the same tokens the real `Modal` uses (`background/primary`, `shadow-elevation-high`). Fixed a real bug here: the wrapper originally had `backgroundColor: var(--color-text-primary)` at full opacity (a wrong/leftover token — it flips near-black/near-white per theme) sized with `h-full w-full` against a parent with no defined height, so the panel never actually filled the 140px strip and the hero's own gray background showed through at the corners (user-reported). Fixed with fixed `h-[140px] w-[300px]` dimensions and a single low-opacity (`text-primary` at 6%) backdrop layer instead.
  - **Tooltip** only renders its bubble on hover/focus state — a static index card can't trigger that interaction to show it "at rest". `TooltipPreview` reconstructs the bubble using the real `Tooltip`'s exact tokens (`background/inverse`, `text/inverse`, `shadow-elevation-medium`), including its dark-mode behavior (the bubble goes white-on-dark in dark mode, same as the real component — not a new bug, just visible here for the first time since no other index card previews a hover-only component).
  - **Empty State Card** previews the *real* `EmptyStateCard` component (not a reconstruction) via `transform: scale(0.42)` inside a fixed `h-[140px] w-[300px]` flex-centered, `overflow-hidden` container — its natural `py-16` padding is too tall for the hero strip, but scaling the genuine component down keeps it zero-drift rather than hand-copying a miniature. Fixed a real bug here too: the original wrapper was oversized (`h-[220px]`, taller than the 140px strip) and used `origin-top-left`, which scales toward the top-left corner instead of the center — the visible content drifted outside the clipped viewport (user-reported as "out of vision"). Fixed by sizing the wrapper to exactly match the hero strip and centering via flex instead of a transform-origin trick.
- **A real correctness bug, found and fixed during this build:** the card root was originally a `<Link>` (renders `<a>`), and several previews render real interactive elements internally — `Breadcrumbs` renders its own nested `<Link>`, `Button`/`SegmentedControl` render `<button>`, `Select` renders `<select>`. Nesting `<a>`/`<button>`/`<select>` inside another `<a>` is invalid HTML, and it surfaced immediately as a real hydration mismatch (verified via Playwright console errors) on the Breadcrumb card specifically. `pointer-events-none` alone doesn't fix invalid nesting — it only blocks interaction, not the parse-time structural problem. Fixed by changing the card root from `<Link>` to a plain `div` with `role="link"`, `tabIndex={0}`, `onClick`/`onKeyDown` (Enter/Space) calling `router.push(href)` — a `div` has no nesting restrictions, so any real component markup is safe inside it. The preview itself stays `pointer-events-none` + `aria-hidden="true"` so clicks always land on the card (not a nested control) and screen readers get one clean link via the card's own `aria-label`, not duplicate/confusing nested interactive descendants.
- **Hover motion is two layers, both GSAP:** the whole preview cluster lifts and scales as one tween (`y: -4, scale: 1.03`, `back.out(1.6)`/`power2.out`, same contract as Foundation Icons) — *and*, per variant, specific pieces inside get their own staggered motion on top (`ComponentCard.tsx`'s `PIECES` map): the Switch's two thumbs scale up together, the Table's rows slide sideways with increasing offset, Avatar's three circles bounce in alternating up/down, Badge's number bubble pops larger than its neighbor, the active Tab lifts, the selected Segmented Control pill scales, Toast's icon scales and tilts. Selectors are scoped to either `[data-piece]` wrapper spans this file adds around content it composes itself (Avatar/Badge/Button/Switch/Checkbox&Radio/Modal/Tooltip) or stable HTML/ARIA contracts real components already guarantee (`aria-expanded`, `aria-selected`, `aria-checked`, `tbody tr`) — never a guessed-at internal class name, so an unrelated refactor to Button/Table/etc. can't silently break the animation.
- **Touch and reduced-motion guarded** identically to Foundation Icons — `(hover: hover) and (pointer: fine)` plus a `prefers-reduced-motion` check before any `gsap.to()` call.
- **Dark mode:** free, by construction — every preview is built from real components that already handle dark mode correctly (or, for Modal/Tooltip's hand-built exceptions, reference the same tokens the real components use).
- **Provenance:** the reference site (`himanshu-design-system.vercel.app/components`) shows literal live mini-mockups of each component (real Badge pills reading "Live"/"12 Inbox", real Button variants labeled "Primary"/"Outline", three actual colored Avatar circles) — confirmed by fetching and viewing the actual reference screenshot, not inferred from a text description. An earlier attempt built abstract SVG icons instead (reusing the Foundations-index visual language) before this reference image was available; once seen, it was clear the reference's approach — real components, not icons — was the actual ask, so the abstract-icon version was replaced rather than kept alongside it.

### Logomark
- **Style:** 24×24 rounded square (`rounded-md`, `action/primary` fill) containing a bold white "P" glyph.
- **Pulse dot:** a small `feedback-success` dot sits bottom-aligned to the P's baseline, in the empty space to the right of the bowl (`cx=17.5, cy=16, r=1.5` in the 24×24 viewBox — clear of both the glyph and the rounded bottom-right corner). An expanding, fading ring (`.animate-logomark-pulse` in `globals.css`) animates behind a static core circle — the classic live-status ping, and a literal nod to the "Pulse" name. `transform-box: fill-box` + `transform-origin: center` are set explicitly on the animated ring; SVG shapes don't scale from their own center by default the way HTML elements do; without this the ring would visibly drift instead of expanding in place.
- **Usage:** paired with the "Pulse" wordmark in the sidebar (desktop, mobile header, mobile drawer). The static favicon (`app/icon.svg`) intentionally does not carry the dot or animation — favicons can't run CSS animations reliably, and it's a separate static asset, not the `Logomark` component.

### Navigation (Sidebar)
- **Style:** fixed 256px sidebar, two separately `aria-label`ed `<nav>` landmarks ("Foundations Navigation," "Components Navigation") divided by a `border-subtle` rule — a real screen-reader-navigable structure, not one shared unlabeled nav.
- **Default link:** `text-secondary`, no background.
- **Active link:** `background/tertiary` background, `text-primary` text, semibold — now driven by the dedicated `--color-nav-link-*`/`--radius-nav-link` component-tier tokens rather than inline semantic-token references.
- **Hover (inactive):** background shifts to `background/secondary`.
- **`componentLinks` is the single source of truth** for the Components nav list, shared by both desktop and mobile drawer via one `NavGroups` component (not duplicated markup) — found and fixed a real staleness bug here while wiring up the Storybook link: Avatar, Empty State Card, and Segmented Control were all built and shipped earlier this session but never added to this array, so they were live, documented, working pages with genuinely no way to navigate to them from the sidebar. Fixed by adding all three in alphabetical position.
- **A "Storybook ↗" link** sits below the Components nav, outside both labeled `<nav>` landmarks (it's not part of the site's own page routing, so it isn't counted as a "Components Navigation" item) — opens `/storybook` in a new tab. See Storybook section below for what that path serves.

### Theme Toggle
Moved out of the Sidebar entirely — it now lives in the main content area, not the nav. `src/components/ThemeToggle.tsx`, a shared component with two mount points:
- **Desktop:** floats top-right of `<main>`, pinned via `position: sticky` on a zero-height wrapper (so it reserves no layout space) with an absolutely-positioned child at `top-4 right-6` — stays fixed in the corner as the page scrolls, confirmed via identical bounding-box coordinates before and after a 800px scroll.
- **Mobile:** a compact (`h-9 w-9`) instance sits inline in the Sidebar's mobile top bar, between the logo and the hamburger menu button — the floating desktop position would collide with that bar's own `sticky top-0`, so mobile gets its own inline placement instead of fighting the offset.
- **Shape:** 44px (desktop) / 36px (mobile) circle, `.glass-pill` (see Atmosphere & Motion) — the first non-footer use of the shared liquid-glass surface.
- **Animation:** sun/moon icons cross-fade and rotate (±90° → 0°, scale 0.5 → 1, 500ms) rather than hard-swapping; a continuously slow-drifting radial sheen (`.glass-sheen`, 6s loop) reads as "liquid," not static frosted glass; hover scales the whole pill up 10%, press scales it down 5%.
- **Same logic as before:** toggles `.dark` on `<html>`, persists to `localStorage` — unchanged from the version that lived in the Sidebar.

### Page Header
- **Style:** optional uppercase `Label`-style eyebrow in `action/primary` color, `H1` title, optional `Body Base` description in `text-secondary`, capped at `max-w-2xl`. Now fires the `animate-fade-in-slide-up` entrance motion on every page that uses it (see Atmosphere & Motion).
- **Usage:** every top-level and foundation page opens with this pattern for consistent orientation.

### Footer (CinematicFooter)
The simple three-column footer was replaced with a full-screen, scroll-triggered "curtain reveal" footer — a deliberate, user-requested escalation of the atmosphere/chrome exception, not a quiet drift. `src/components/CinematicFooter.tsx`, rendered once in `layout.tsx`, on every page.

- **Mechanic:** a `h-screen` wrapper sits in normal document flow with `clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%)`; the actual `<footer>` is `position: fixed; bottom: 0`, full-viewport, and only becomes visible as the wrapper's clipped bounding box scrolls into view — the classic "content slides away to reveal the footer beneath" pattern. This requires **real window-level scroll**; see the Layout section below for the resulting scroll-model change.
- **Dependency:** GSAP (`gsap` + `ScrollTrigger`) — the first animation library in the project. Two scroll-triggered tweens (giant background text parallax-fades in; heading + link group stagger up) both scrubbed to scroll position, plus a from-scratch "magnetic" hover effect (`MagneticButton`) that displaces a pill toward the cursor on mousemove and springs back with `elastic.out` on mouseleave — desktop/fine-pointer only, disabled via `matchMedia("(pointer: coarse)")`.
- **Content:** giant background wordmark "PULSE" (`22vw`, gradient-masked, near-invisible), a rotated marquee ribbon (Zero-Drift Docs / Token Discipline / Dark Mode Native / Accessible by Default / Copy-Paste Ready), a `Build with Pulse.` headline, two primary glass-pill links (`/foundations`, `/components`), two secondary glass-pill links (Portfolio, LinkedIn — the same real external links the old footer had), a copyright line, a "Crafted with ❤ by [Claude Code + Antigravity icons]" glass pill (heartbeat-pulse animation on the heart), and a magnetic back-to-top button.
- **Tokens, not shadcn:** the reference this was built from assumed shadcn's `--foreground`/`--background`/`--primary`/`--destructive` CSS variable convention and a `cn()` utility from `@/lib/utils` — neither exists in this project. Every token reference was remapped to Pulse's real semantic tokens (`--color-text-primary`, `--color-bg-primary`, `--color-action-primary`, `--color-action-secondary`, `--color-feedback-danger`), so the glass pills, aurora glow, and giant text all pick up dark mode automatically via `color-mix()` against those tokens — verified, no dark-mode-specific code needed in the component.
- **Glass pills share the global `.glass-pill` class** (see Atmosphere & Motion) — the pill styling was originally scoped locally as `.footer-glass-pill` inside this file's own `STYLES` string, then extracted to `globals.css` once `ThemeToggle` needed the same surface, so the two don't drift into two slightly-different "glass" looks over time.
- **Scope of the atmosphere exception:** this is the second, larger instance of the Functional Color Rule's chrome exception (after the global grid/glow in `layout.tsx`). It's still confined to the Footer component itself — no gradient, glow, or decorative color from `CinematicFooter` bleeds into page content above it.
- **Route-change handling:** since `layout.tsx` (and therefore the footer) never remounts between routes, and every page has a different content height, `ScrollTrigger.refresh()` is called on every `usePathname()` change (post-paint, via `requestAnimationFrame`) so the reveal boundaries stay correct for the current route's actual document height — not just the first page loaded.

## Storybook

Every component that has a docs page also has a matching `<Component>.stories.tsx` colocated next to its source in `src/components/`, powered by `@storybook/nextjs-vite`. `npm run storybook` (port 6006, live dev); `npm run build-storybook` for a static export.

**Deployed at `/storybook` on the same site** (user's choice — not a separate Vercel project, not local-only), not just built and left unlinked: `npm run build` now runs `build-storybook -o public/storybook` before `next build`, so the static Storybook output ships inside the app's own `public/` folder and gets served as a normal static asset on every deploy — one build command, one deploy, always in sync with the app rather than a separately-scheduled artifact that can drift stale. Two real issues surfaced getting this working, both fixed:
  - `.storybook/main.ts` originally had `staticDirs: ["../public"]` (Storybook's own scaffolded default, meant for serving app assets stories might reference) — but once Storybook's own output target became `public/storybook`, that config tried to copy `public/` into its own subdirectory (`public/storybook/`), which is self-referential and errors (`cannot copy ./public to a subdirectory of self`). Removed — no story references any app public asset, so it wasn't needed anyway.
  - Next.js's `public/` folder serves exact file paths, not directory indexes — `/storybook` alone 404s even though `/storybook/index.html` works. Added a redirect in `next.config.ts` (`/storybook` and `/storybook/` → `/storybook/index.html`).

- **One `Playground` story per component**, not several — matching the reference site's own pattern (confirmed by inspecting `design-system-ashu.vercel.app`'s live Storybook instance directly, not guessed). Storybook's native Controls addon (`argTypes`) drives the props live; no custom control UI needed the way the in-app `Playground` component built its own (Storybook already provides this for free).
- **`.storybook/preview.tsx` wires up the real design system**, not a blank Vite default: imports `globals.css` directly so every token/dark-mode CSS variable is live; a `theme` global (toolbar toggle, `sun`/`moon`) applied via a decorator that toggles the real `.dark` class on `<html>` — the exact mechanism the app itself uses, not a separate Storybook-only theming scheme. `.storybook/preview-head.html` loads Inter + Space Mono from Google Fonts and defines `--font-inter`/`--font-space-mono` directly, since Storybook doesn't render through `layout.tsx`'s `next/font/google` calls (which normally inject those variables via a generated class name) — confirmed via computed-style check that both the correct token color (`action-primary` → `rgb(28,61,227)`) and the correct font (`Inter`) load in a story.
- **Sidebar order is pinned via `parameters.options.storySort`**, not left to Storybook's default alphabetical sort: Foundations comes before Components (alphabetically it wouldn't — "C" < "F"), and within `Colours`, the sub-stories run Base → Semantic → Component (alphabetically it'd be Base → Component → Semantic). Anything not explicitly listed in the `order` array keeps its normal alphabetical position within its group, so this only overrides the two orderings that were requested rather than hand-ordering all 26 stories.
- **Real props only**, matching the in-app `Playground`'s discipline: `Table`'s story has no controls (no visual variant prop exists on the real component); `Modal`, `Switch`, `Tabs`, and `SegmentedControl` use a `render` function with local `useState` since they're controlled components that need real interaction, not just a static prop.
- **Found a real, previously-undiscovered accessibility bug via the built-in a11y addon** (not something introduced by adding Storybook — confirmed present on production before fixing): see Dark Mode → "Fixed: a real WCAG AA contrast failure" above. `text-inverse` was reused for two different pairings and only one of them was safe in dark mode; Button's Primary variant and the sidebar Logomark were both shipping ~4.05:1 contrast, below the 4.5:1 AA minimum. This is the kind of catch the whole point of adding proper tooling is for.
- **Foundations are documented too, matching the reference's `Colours` (Base/Semantic/Component sub-stories) + `Typography`/`Spacing`/`Corner Radius`/`Shadows` grouping** — an initial pass covered components only and missed this entirely (user-caught). Getting real stories for these required extracting each Foundations page's actual rendering into a standalone, reusable component first (`TypeScale`, `SpacingScale`, `RadiusScale`, `ShadowScale`, and for Colours specifically `ColourBase`/`ColourSemantic`/`ColourComponent`, plus a shared `ColorTokenTable` factored out of what was previously two near-identical inline `<table>` blocks) — these pages were previously monolithic `page.tsx` files with no separable piece a story could import, unlike every actual component which already lived in `src/components/`. Each real page now composes these same extracted components rather than duplicating the markup, so the story and the live site are provably the same code, not a re-implementation that can drift.
- **The Storybook link moved from a sidebar nav entry to the top-right toggle cluster**, styled identically to `ThemeToggle` (same `glass-pill`, same 44px height, same hover/press motion) and positioned immediately to its left — reusing `ThemeToggle`'s exact visual language rather than inventing a new style. Present at both of `ThemeToggle`'s existing mount points (desktop sticky top-right, mobile top bar), so it isn't lost on narrow viewports where the sticky cluster is hidden. Found and fixed a real, unrelated bug while making this change: the Sidebar's `componentLinks` array (the single source of truth for the Components nav, shared by desktop and the mobile drawer) was missing Avatar, Empty State Card, and Segmented Control — all three shipped earlier this session but were never wired into navigation, so they were real, working, undiscoverable pages.
- **`StorybookLink` takes a `showLabel` prop**: desktop shows the full pill ("View Storybook" text after the icon, width expands via padding instead of the fixed 44px circle, `hover:scale-105` instead of `110` — a wide text pill scaling by 10% reads as jarring where a small icon circle doesn't); mobile stays icon-only (`showLabel` defaults to `false`) since the top bar's row (`Pulse` wordmark, Storybook, Theme, hamburger) doesn't have room for a text label without crowding.
- **Every non-serializable prop (`ReactNode` icon slots, functions, action objects) must get an explicit `argTypes: { prop: { control: false } }` entry in its `.stories.tsx` file — never just omit it and hope.** Found and fixed a real bug (user-reported): `Button`'s and `Input`'s `leadingIcon`/`trailingIcon` props were left out of `argTypes` entirely rather than explicitly disabled, on the assumption that omitting an entry meant no control would render. It doesn't — Storybook's TypeScript docgen (`react-docgen-typescript`) still picks up the prop from the component's real type signature (confirmed in the built output: `tsType:{name:"ReactNode"}`), and without an explicit `control: false`, the Controls addon falls back to an editable "object" control for the unrecognized type — which can't actually represent a React element, so interacting with it breaks the story. The same gap existed for `Card`'s `footer`, `EmptyStateCard`'s `icon`, `Modal`'s `children`, and `Table`'s `onRowClick` — none previously disabled. All fixed by adding explicit `control: false` entries; verified in the rebuilt Storybook output that each now serializes as `{control:!1}` instead of an inferred object control.

## Do's and Don'ts

### Do:
- **Do** reference only semantic tokens (`background/*`, `text/*`, `border/*`, `action/*`, `feedback/*`) from components and pages — never a primitive ramp value directly (The Primitive Silence Rule).
- **Do** use borders for at-rest separation and reserve shadows for genuine elevation (low = resting card, medium = floating panel/toast/tooltip, high = modal/dialog).
- **Do** build on the 8px spacing scale for all padding, gaps, and layout rhythm.
- **Do** style keyboard focus with the global `:focus-visible` rule rather than a bespoke one per component.
- **Do** offer a copy-to-clipboard affordance on any element whose entire purpose is showing an exact value a developer will paste elsewhere — the `CopyValue` component wraps this pattern once for reuse.
- **Do** keep the atmosphere layer (grid, glow, cursor, entrance motion) confined to `layout.tsx`/`Footer.tsx`/`CursorFollower.tsx` — never import it into a component or content page.
- **Do** check whether a new semantic token needs a `.dark` override before shipping it — feedback tokens currently don't have one; that's a known gap, not a pattern to repeat.

### Don't:
- **Don't** put a gradient, glow, or decorative color inside a component, token page, or any other content area — that's reserved for the one global atmosphere layer.
- **Don't** introduce a playful, illustrated, or consumer-marketing tone within components or docs content; the premium/atmospheric positioning lives in the chrome, not the data.
- **Don't** assume every Table needs `pageSize` — it's opt-in, and pairs poorly with datasets users need to scan or compare in full since pagination hides rows.
