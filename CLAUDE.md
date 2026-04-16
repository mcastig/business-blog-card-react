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

## Architecture

This is a single-page React 19 app built with Vite 8 and TypeScript. The component tree is minimal:

- `src/main.tsx` — entry point, mounts `<App />` inside `<StrictMode>`
- `src/App.tsx` — root component, defines static card data and renders `<BlogCard />`
- `src/BlogCard.tsx` — reusable blog/business card component (hero image, title, description, author row)

Styles are split by scope:

- `src/index.css` — global reset, CSS custom properties (design tokens), and base typography
- `src/App.css` — page layout (centers the card on screen)
- `src/BlogCard.css` — card component styles; uses BEM-style class names (`card__hero`, `card__body`, etc.)

CSS custom properties are the design token system — all colors and shadows must reference these variables rather than hard-coded values. Key tokens: `--card-bg`, `--page-bg`, `--title-color`, `--body-color`, `--avatar-border`, `--divider-color`, `--card-shadow`, `--card-radius`, `--font-body`, `--font-title`.

Static assets served from `public/` (`favicon.svg`, `icons.svg`) use the SVG sprite technique: icons are referenced via `<use href="/icons.svg#icon-name">`. Image assets imported by components live in `src/assets/`.

## Testing

Tests use **Vitest** + **React Testing Library** + **jsdom**. Each source file has a co-located `*.test.tsx` sibling. The global test setup lives in `src/test/setup.ts` (imports `@testing-library/jest-dom` to extend `expect`).

Coverage is collected via V8 (`@vitest/coverage-v8`). Thresholds are enforced at **80%** across statements, branches, functions, and lines. The HTML report is written to `coverage/` (gitignored). All configuration lives in the `test` block of `vite.config.ts`.

**Important:** `vite.config.ts` must import `defineConfig` from `vitest/config`, not `vite`. The Vitest package re-exports Vite's `defineConfig` with the `test` field included in the type — using the plain Vite import causes a TS2769 type error in CI.

## Deployment

The app is deployed to GitHub Pages at **https://mcastig.github.io/business-blog-card-react/**.

The workflow lives in `.github/workflows/deploy.yml` and runs on every push to `main`:

1. `npm ci` — clean install
2. `npm run test:run` — tests must pass before deploy proceeds
3. `npm run build` — outputs to `dist/`
4. Uploads `dist/` as a Pages artifact and deploys via `actions/deploy-pages`

`vite.config.ts` sets `base: '/business-blog-card-react/'` so all built asset paths resolve correctly under the Pages subdomain.

## ESLint

Configured with `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` using `tseslint.configs.recommended` (not type-checked). To enable stricter type-aware rules, switch to `tseslint.configs.recommendedTypeChecked` and add `parserOptions.project` pointing to both tsconfig files (see README for the snippet).
