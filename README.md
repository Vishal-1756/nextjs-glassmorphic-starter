# Next.js + Tailwind v4 Boilerplate (Glassmorphic)

A modern Next.js App Router starter with Tailwind CSS v4, shadcn/ui, GSAP animations, and a glassmorphic landing page. Ships with a clean structure for components, hooks, and assets.

## Features

- Next.js App Router with sensible defaults
- Tailwind CSS v4 with design tokens
- shadcn/ui components prewired
- GSAP animation with a ReactBits-style `SplitText` component (no club plugin)
- Glassmorphic UI via reusable `GlassCard`
- Organized structure: `components/`, `hooks/`, `public/assets/`

## Getting Started

- Open the Preview, then Publish to Vercel from v0 when ready.
- The runtime infers dependencies from imports (Next.js). No local install needed.

## Project Structure

- `app/` — routing, pages, layout
- `components/` — UI and landing page components
  - `components/animated/split-text.tsx` — GSAP character animation
  - `components/ui/glass-card.tsx` — Glassmorphic surface
- `hooks/` — custom hooks (e.g., `use-isomorphic-layout-effect`)
- `public/assets/` — static assets (e.g., `hero-bg.png`)

## Community UI Libraries

This starter highlights and links to:

- MagicUI — https://magicui.design/
- ReactBits — https://reactbits.dev/
- Lightswind — https://lightswind.dev/
- Devsloka UI — https://devsloka.com/
- shadcn/ui — https://ui.shadcn.com/

You can integrate components from these libs by copying component source into `components/` and adapting tokens to `bg-background`, `text-foreground`, `border-border`, and brand tokens.

### ReactBits SplitText via shadcn add

If you later want to import the ReactBits SplitText snippet through the shadcn add URL variant (TypeScript + Tailwind):

`https://reactbits.dev/r/SplitText-TS-TW`

Note: v0 doesn’t run `npx` commands; copy the referenced snippet into `components/animated` and align it with the token system if you prefer their implementation over the included one.

## Theming

- Primary brand and accent tokens are defined in `app/globals.css`.
- Use semantic classes: `bg-background`, `text-foreground`, `border-border`, and component variants.
- Avoid raw colors in components; prefer tokens and the `glass-surface` class.

## License

MIT
