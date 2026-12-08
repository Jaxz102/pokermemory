# pokermemory

Vue 3 + TypeScript 7 + Pinia, built and linted with [Vite+](https://viteplus.dev/) (`vp`).
Requires Node `^22.18.0 || ^24.11.0 || >=26.0.0`.

## Project setup
```
npm install
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload on http://localhost:8080 (`serve` is an alias) |
| `npm run build` | Type-check, then production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with Oxlint via `vp lint` (type-aware for `.ts` files) |
| `npm run lint:fix` | Lint and apply safe autofixes |
| `npm run type-check` | Full type check (see below) |
| `npm run check` | `vp check` (lint + type-aware checks) plus the full type check |

Formatting is not part of `check`. Run `npx vp fmt` if you want Oxfmt to format the code.

## TypeScript 7 and `.vue` files

The project's `typescript` package is TypeScript 7 (the native compiler), and Vite+ type-checks
with tsrs, a Rust port of it. Neither can read `.vue` single-file components, and vue-tsc
(the Vue type checker) needs the classic TypeScript JS API that TypeScript 7 removed. So
`npm run type-check` (`scripts/type-check.mjs`) runs:

1. TypeScript 7 on `tsconfig.app.json` (the `.ts` files in `src`) and `tsconfig.node.json` (`vite.config.ts`).
2. vue-tsc on TypeScript 6, from Microsoft's `@typescript/typescript6` package, for the `.vue` files.

Don't call `npx tsc` directly. npm can link `node_modules/.bin/tsc` to the TypeScript 6 copy
that `@typescript/typescript6` installs, so use `npm run type-check` instead.

## Customize configuration
Everything (Vite, lint, check) is configured in `vite.config.ts`. See the
[Vite+ config reference](https://viteplus.dev/config/).
