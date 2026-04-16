# Business Blog Card — React

A single-page React 19 app that renders a polished blog/business card component. Built with Vite, TypeScript, and plain CSS custom properties.

**Live demo:** https://mcastig.github.io/business-blog-card-react/

## Tech stack

| Layer | Tool |
|---|---|
| UI | React 19 |
| Build | Vite 8 |
| Language | TypeScript 6 |
| Linting | ESLint + typescript-eslint |
| Testing | Vitest + React Testing Library |
| Coverage | V8 (via @vitest/coverage-v8) |

## Commands

```bash
npm run dev           # Start dev server with HMR
npm run build         # Type-check (tsc -b) then bundle with Vite
npm run lint          # Run ESLint
npm run preview       # Preview the production build locally
npm run test          # Run tests in watch mode
npm run test:run      # Run tests once (CI)
npm run test:coverage # Run tests and generate coverage report
```

## Project structure

```
src/
├── assets/           # Images imported by components
├── test/
│   └── setup.ts      # jest-dom matchers bootstrap
├── App.tsx           # Root component — wires static card data
├── App.css           # Page layout styles
├── App.test.tsx      # Integration tests for App
├── BlogCard.tsx      # Reusable blog/business card component
├── BlogCard.css      # Card component styles
├── BlogCard.test.tsx # Unit tests for BlogCard
└── index.css         # Global reset, design tokens, base typography
public/
├── favicon.svg
└── icons.svg         # SVG sprite (reference via <use href="/icons.svg#name">)
```

## Design system

All colors and shadows are CSS custom properties defined in `src/index.css`:

| Token | Purpose |
|---|---|
| `--card-bg` | Card surface |
| `--page-bg` | Page background |
| `--title-color` | Heading text |
| `--body-color` | Body / description text |
| `--author-name-color` | Author name |
| `--author-role-color` | Author role / subtitle |
| `--avatar-border` | Avatar ring color |
| `--divider-color` | Author section top border |
| `--card-shadow` | Card drop shadow |
| `--card-radius` | Card border radius |
| `--font-body` | Body typeface (Lato) |
| `--font-title` | Title typeface (Poppins) |

Always reference these variables instead of hard-coded values.

## Testing

Tests live alongside source files (`*.test.tsx`). Coverage is collected with V8 and reported to the terminal (`text`) and `coverage/` (`html`). Thresholds are enforced at **80%** for statements, branches, functions, and lines.

```bash
npm run test:coverage   # generates coverage/ — open coverage/index.html to browse
```

## Linting

ESLint is configured with `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` using `tseslint.configs.recommended`. To enable stricter type-aware rules, switch to `tseslint.configs.recommendedTypeChecked` and add `parserOptions.project` in `eslint.config.js`:

```js
parserOptions: {
  project: ['./tsconfig.node.json', './tsconfig.app.json'],
  tsconfigRootDir: import.meta.dirname,
},
```
