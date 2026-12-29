# Pulse Design System

A three-tier token design system (Primitive → Semantic → Component) with live docs and Storybook. Next.js, React, TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev        # docs at http://localhost:3000
npm run storybook  # Storybook at http://localhost:6006
npm run build      # Storybook, then the production site
```

## Where things live

| Path | What it holds |
|---|---|
| `src/app/globals.css` | Every token. The single source of truth. The site uses the `.dark` values. |
| `src/components/` | Components and their Storybook stories |
| `src/lib/useTokens.ts` | Reads live token values for the docs |
| `src/lib/components.ts` | The component list used by the sidebar, overview and homepage |
| `DESIGN.md` | Design rules and the reasons behind them |

## Rules

1. Components use semantic or component tokens, never primitives.
2. Docs never hard-code a token value. Use `useTokens`.
3. Use the type utilities (`text-h2`, `text-body`), not raw font sizes.
