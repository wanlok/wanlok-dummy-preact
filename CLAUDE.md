# Purpose

This repo exists to learn Preact, especially the Signals pattern (`@preact/signals`). Keep examples small.

# Teaching style

- Explain each concept briefly before or while writing it.
- Where useful, show the plain `useState` version next to the Signals version so the difference is visible.
- Introduce one concept per step (e.g. `signal`, then `computed`, then `effect`), and do not build extra features.

# Commands

- `npm run dev` - dev server at http://localhost:5173/
- `npm run build` - production build (also prerenders routes)
- `npm run typecheck` - `tsc --noEmit`
- `npm run lint` - Oxlint
- `npm run format` - Prettier check (does not write)

Before finishing a change, run typecheck, lint, format and build.

# Coding style

- Use arrow functions, not the `function` keyword: `export const Home = () => { ... };`, not `export function Home() { ... }`.
- This applies to components, helpers and callbacks alike.

# Conventions

- Pin exact dependency versions: no `^` or `~`. Install with `--save-exact`.
- Prettier config is copied from `wanlok-component-react` (`.prettierrc`). Do not change it here.
- Imports use `.jsx` for files that are really `.tsx` (e.g. `./pages/Home/index.jsx`). This is intentional; keep it.

# Tooling decisions

- Oxlint is used instead of ESLint because `typescript-eslint` does not support TypeScript 7. Do not add ESLint or `typescript-eslint` back until it does.
- TypeScript is 7.x (native compiler).

# Known issues

- `npm audit` reports 5 moderate warnings from `@preact/preset-vite` (build-time chain: `vite-prerender-plugin` -> `node-html-parser` -> `css-select` -> `css-what`). No fix exists yet. Do not run `npm audit fix --force`; it downgrades the preset.
