# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev           # Start dev server with HMR
npm run build         # Type-check (tsc -b) then bundle with Vite
npm run lint          # Run ESLint
npm run preview       # Preview the production build locally
npm run test          # Run tests in watch mode (Vitest)
npm run test:run      # Run tests once — use for CI
npm run test:coverage # Run tests and emit coverage report to coverage/
```

## Testing

Tests use **Vitest** + **React Testing Library** + **jsdom**. Each source file has a co-located `*.test.tsx` sibling. Setup is in `src/test/setup.ts` (imports `@testing-library/jest-dom`).

Coverage is collected via V8 (`@vitest/coverage-v8`). Thresholds are enforced at **80%** for all four metrics. The HTML report is written to `coverage/` (gitignored). Configuration lives in the `test.coverage` block of `vite.config.ts`.

## Architecture

This is a single-page React 19 app built with Vite 8 and TypeScript. The entire UI lives in `src/App.tsx` with styles split between:

- `src/index.css` — global reset, CSS custom properties (design tokens), and base typography. Supports light/dark via `prefers-color-scheme`. The root container is fixed at `1126px` max-width with inline borders.
- `src/App.css` — component-level styles scoped to the layout sections defined in `App.tsx`.

CSS custom properties (`--accent`, `--border`, `--text`, etc.) are the design token system — all colors and shadows should reference these variables rather than hard-coded values.

Static assets served from `public/` (`favicon.svg`, `icons.svg`) use SVG sprite technique: icons are referenced via `<use href="/icons.svg#icon-name">`. Image assets imported into components live in `src/assets/`.

ESLint is configured with `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`. The current config uses `tseslint.configs.recommended` (not type-checked). To enable stricter type-aware rules, switch to `tseslint.configs.recommendedTypeChecked` and add `parserOptions.project` pointing to both tsconfig files (see README for the snippet).
