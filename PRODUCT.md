# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Designers and engineers on the internal product team who build Pulse's UI. They reference this design system while building and reviewing screens — pulling exact token values, copy-paste component code, and usage guidance so screens stay consistent without re-deriving values by hand.

## Product Purpose

Pulse is both the internal ops/admin tool used by company employees to manage internal processes, and the design system that documents and ships the tokens and components powering its UI. Success means Pulse's UI stays visually and structurally consistent as multiple people build it, with zero drift between what the docs show and what the product actually renders.

The site's own footer now states its positioning directly: "a premium, high-density three-tier token design system, built for developer productivity, accessibility, and pixel-perfect SaaS product interfaces." Treat that line as canonical copy, not marketing fluff to trim.

## Positioning

A three-tier token system — Primitive → Semantic → Component — where every color, space, radius, and shadow shown in the docs is read live from the same tokens the real components use. Not a static style guide that can silently drift from the shipped UI.

## Operating Context

Engineers and designers building Pulse browse its design system — Foundations (colours, typography, spacing, radius, shadows, each with an Overview index) and Components (Avatar, Button, Badge, Empty State Card, Input, Select, Checkbox, Radio, Switch, Segmented Control, Table, Modal, Accordion, Alert, Toast, Tabs, Tooltip, Card, Breadcrumbs, each with an Overview index) — while implementing or reviewing screens. Components are documented live and interactive, with props, usage guidelines, and copy-paste code, not static specimens.

The site also carries a persistent global chrome layer independent of any single page: `Sidebar` (nav only now — `ThemeToggle` moved out of it), a sticky top-right `ThemeToggle` floating over `<main>` on desktop (a compact copy sits inline in the Sidebar's mobile top bar instead, to avoid colliding with that bar's own sticky offset), a background grid + radial glow + custom cursor (atmosphere, confined to chrome per DESIGN.md's Functional Color Rule), and `CinematicFooter` — a full-screen, GSAP-driven, scroll-triggered "curtain reveal" footer with magnetic-hover pills, a marquee ribbon, and a giant background wordmark (built with multiple AI coding tools working in parallel across sessions — this project is developed collaboratively across tools, not by one continuous session, so "the previous session's context" should never be assumed complete; always verify current file state before assuming what exists).

## Capabilities and Constraints

- Token architecture (Primitive → Semantic → Component) is confirmed load-bearing: future work extends within this structure rather than restructuring it.
- Palette (blue/amber primitives) is the incumbent implementation, not confirmed as a binding brand commitment. Typography is Inter (sans, all weights/sizes) + Space Mono (code/literal values) — corrected twice now: first from a fictitious "Inter Display" second family, then from Roboto Mono (removed, including its now-dead `next/font` import) to Space Mono.
- **Dark mode is a real, confirmed, first-class capability**: a `.dark` class toggled by the (now standalone, `src/components/ThemeToggle.tsx`) `ThemeToggle`, persisted to `localStorage`, defaulting to `prefers-color-scheme`, applied pre-hydration to avoid a flash of the wrong theme. It redefines the semantic tier only (primitives untouched), so any component built correctly on semantic tokens gets dark mode for free. The `feedback-*` tokens (success/warning/danger + their `-bg`/`text-*` pairs) now have dark-mode overrides too (hand-picked, not ramp-derived — see DESIGN.md's Dark Mode table), verified at 9.15–11.13:1 contrast. The `shadow-elevation-*` tokens also now have dark-mode overrides (a plain black shadow was invisible against the near-black `background/primary`; fixed with a 1px light inset ring + a darker drop shadow — see DESIGN.md), which also fixes elevation on `Modal` and hoverable `Card` in dark mode. One known remaining gap: `CodeBlock` uses `background/inverse`/`text/inverse`, which flips to white-on-dark in dark mode — code blocks currently render as a bright white box on dark pages. **A real WCAG AA contrast failure was found and fixed** via Storybook's a11y addon: `Button`'s Primary variant and the sidebar `Logomark` were both using `text/inverse` against `action/primary`, which only lightens (never inverts) in dark mode — ~4.05:1 contrast, below the 4.5:1 AA minimum, confirmed present on production before the fix. Fixed with a new dedicated `text/on-primary` token (see DESIGN.md).
- **The atmosphere layer is chrome, not content**: a background grid, radial glow, and custom cursor-follower render globally in `layout.tsx`/`CursorFollower.tsx`, and `CinematicFooter.tsx` carries its own grid/aurora-glow/giant-wordmark treatment. DESIGN.md's Functional Color Rule permits gradients/glow *only* in this layer — never inside a component, token page, or other content area.
- **GSAP is now a real dependency** (`gsap` + `ScrollTrigger`), added specifically for `CinematicFooter`'s scroll-triggered reveal and magnetic-hover buttons — the first animation library in the project; everything else still uses plain CSS animations.
- **The site scrolls at the window level**, not inside an internal `overflow-y-auto` container — changed specifically so `CinematicFooter`'s `position: fixed` panel and GSAP `ScrollTrigger` work correctly (both need real document scroll). The Sidebar still stays pinned via its own `sticky`, independent of this change.
- Component coverage: Avatar, Button, Badge, Empty State Card, Input, Select, Checkbox, Radio, Switch, Segmented Control, Table, Modal, Accordion, Alert, Toast, Tabs, Tooltip, Card, and Breadcrumbs are all real and documented live. Table has sorting, row selection, and pagination; Modal has a real Tab focus trap, size variants, and focus restoration; Breadcrumbs isn't wired into any page's actual navigation yet; Empty State Card isn't yet wired into any real table/list page. Two card patterns currently coexist: the generic `Card` component (dedicated `--color-card-tile-*` tokens) and the older hand-built "Card / Link Tile" pattern still used on the homepage and section indexes — not yet migrated to the shared component. `Switch` (binary on/off) and `Segmented Control` (2–4 mutually exclusive options) are deliberately separate components, not variants of one — matching how the reference site that inspired the gap analysis treats "Toggle" and "Switches" as distinct too.
- **Every component page now has a real Usage Guidelines section** (`UsageGuidelines`, When to use / When not to use, specific per component — not generic filler) — closes a gap found on review against the reference site. **Every component page also now has a real interactive Playground** (`Playground`, live-editable props driving a live-rendered component + live-generated copy-paste code) — closes the other half of that gap. Table's Playground has no controls (no visual prop exists to control); Modal and Toast use a hand-built equivalent since both render as fixed-position overlays that can't sit inside the generic inline preview box.
- **Storybook is now a real, working dependency, deployed at `/storybook`** (user's choice, over a separate Vercel project or local-only): `@storybook/nextjs-vite`, one colocated `.stories.tsx` per component (19) and per Foundations category (7: Colours/Base, Colours/Semantic, Colours/Component, Typography, Spacing, Corner Radius, Shadows — added after an initial pass covered components only and missed Foundations entirely, user-caught) — 26 stories total, one `Playground` story each using Storybook's native Controls addon, verified against the reference site's own live Storybook instance to confirm the pattern, not guessed. Wired to the real design system: `globals.css` tokens, real `.dark` class toggling via a toolbar control, real fonts. `npm run build` builds Storybook into `public/storybook` before building the app, so it's always in sync, never a stale separately-scheduled artifact. Linked via a `StorybookLink` icon button in the top-right toggle cluster (styled identically to, and positioned beside, `ThemeToggle`) — not a sidebar nav entry.
- **Fixed a real, pre-existing nav bug found while wiring up that Storybook link**: the Sidebar's Components nav list (`componentLinks`) was missing Avatar, Empty State Card, and Segmented Control — all three were built, documented, and live earlier this session but never added to the nav array, so they were unreachable from the sidebar despite being real working pages.

## Brand Commitments

"Pulse" is the confirmed name for both the internal ops/admin product and its design system — one name, not a design system serving a separately named parent product.

The footer carries real external links (a portfolio site, a LinkedIn profile) and a "Crafted with ❤ by [Claude Code + Antigravity]" credit pill — this project doubles as a public portfolio piece for its author, not solely an internal-tool fiction. Don't remove or treat those links/credits as placeholder content without asking.

## Evidence on Hand

Existing implementation in `src/`: Foundations pages (colours, typography, spacing, radius, shadows, plus an Overview index with colored, GSAP-hover-animated `FoundationIcon`/`FoundationCard` SVGs) and 19 live component pages (see Capabilities above), each reading values from `src/app/globals.css` tokens. The Components index carries a live mini-mockup per card built from Pulse's own real components (`ComponentPreview`/`ComponentCard`, GSAP-hover-animated) — a real Button, a real Badge, a real Table rendered small — not an icon; matches how the reference site that prompted this work previews its own components. Global chrome: `Sidebar` (nav only), `ThemeToggle` (desktop-floating + mobile-inline instances), `CinematicFooter`, `CursorFollower`. No testimonials, customer references, or usage metrics exist — future work must not fabricate them.

## Product Principles

1. Docs must never drift from implementation — every value shown is read live from the same tokens/components Pulse uses, not hand-copied.
2. The Primitive → Semantic → Component token architecture is the contract; extend it, don't bypass or flatten it.
3. Optimize for the internal team's day-to-day build speed and consistency, not external adoption, marketing, or public polish — except in the one deliberate atmosphere/chrome layer, which is intentionally premium and expressive.
4. Every documented component ships with usage guidance and copy-paste code, not just a visual specimen.
5. A new semantic token isn't done until it has a `.dark` override — or its absence is explicitly noted as a gap, the way `CodeBlock`'s inverse-token usage currently is.

## Accessibility & Inclusion

Nav landmarks are real: the Sidebar uses two separately `aria-label`ed `<nav>` elements ("Foundations Navigation," "Components Navigation") rather than one shared unlabeled nav. Dark-mode `feedback-*` contrast has been verified (9.15–11.13:1, see DESIGN.md's Dark Mode section); `CodeBlock`'s inverse-token bug in dark mode (see Capabilities above) is the one remaining known gap.
