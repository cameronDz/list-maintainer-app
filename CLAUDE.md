# CLAUDE.md

Personal media-collection tracker (books, movies, video games, wish lists). React 18 + TypeScript SPA built
with Vite, deployed to GitHub Pages at https://cameronDz.github.io/list-maintainer-app (base path
`/list-maintainer-app/`). There is no backend: the list lives in React state, is seeded from
`public/assets/data.json`, and is saved by the user downloading a JSON file.

## Commands

- `pnpm install`: pnpm only (enforced by `preinstall` + `.npmrc engine-strict`). Node 20/22/24.
- `pnpm dev`: dev server on http://localhost:3000
- `pnpm test --run`: run tests once (plain `pnpm test` starts watch mode). This is what CI runs. Don't write
  `pnpm test -- --run`: pnpm passes the `--` through to vitest, which then ignores `--run` and stays in watch mode
  (CI only exits because GitHub sets `CI=true`).
- `pnpm test --run src/App.component.test.tsx`: run a single file; add `-t "name"` for a single test
- `pnpm lint` / `pnpm lint:fix`
- `pnpm build`: `tsc -b && vite build` into `build/`. Run it before opening a PR; it is the type check.

Before finishing a change, run lint, tests and build.

## Architecture

- `src/App.component.tsx`: owns all state (items, filter, sort, search, item being edited) and the
  filter/search/sort pipeline. Child components are presentational and get callbacks.
- `src/App.constants.ts`: `MediaFormat` enum (`CATEGORY__FORMAT`), plus `ListFilter`, `MovieFormat`,
  `VideoGameFormat`. Filtering works on string prefix/suffix (`startsWith("MOVIE__")`, `endsWith(movieFilter)`).
- `src/App.types.ts`: the `MediaItem` type. `src/App.mapper.ts`: format → display label.
  `src/App.lib.ts`: `processData` (normalize + sort uploaded JSON) and `normalizeString`.
- `src/components/`: one component per file.

### Adding a new media format

1. Add it to `MediaFormat` in `App.constants.ts`, using the `CATEGORY__FORMAT` naming.
2. Add a label in `mediaFormatMapper` (`App.mapper.ts`).
3. Add the suffix to `MovieFormat` / `VideoGameFormat` so the sub-filter can find it with `endsWith`.
4. For a movie format, decide whether `RandomMovieButton.component.tsx` should include it.

## Conventions

- Files: `Name.component.tsx` + `Name.styles.css`. CSS classes are prefixed with the component name
  (`MediaItemRow-title`, `App-toolbar`). Plain CSS, no CSS modules or CSS-in-JS.
- Components: arrow functions with a local `XxxProps` type, defaults set when destructuring props, default export.
- Prettier, `printWidth` 120 (ESLint also sets `max-len` 120), double quotes, trailing commas, LF line endings.
- Prefix unused args/vars with `_` (ESLint `no-unused-vars` config).
- Tests: Vitest + Testing Library, jsdom, globals on, `*.test.tsx` next to the source. Mock `fetch` with
  `vi.fn()` (see `App.component.test.tsx`). Test type-checking uses `tsconfig.test.json`.

## Data file: hands off

`public/assets/data.json` is the owner's real collection, edited by hand. Don't change it unless asked
explicitly, and never reformat or re-sort it. The stored `mediaFormat` strings are a persisted contract.
Renaming an enum value breaks existing data and saved downloads.

## Git workflow

- Never commit to `master`. Create a branch and open a PR to `master`.
- Commit messages are short and lowercase, matching the history (e.g. `fix random movie index`).
- `.github/workflows/deploy.yml` runs tests + build and deploys to GitHub Pages on every push to `master`.

## Backlog

Planned work is tracked in `BACKLOG.md`, not GitHub issues. When a PR completes a backlog item, tick it in
the same PR. Add newly found problems there instead of fixing them on the side.

## Gotchas

- **"BLUERAY" spelling** is baked into `MediaFormat` values and stored data. Don't "fix" it.
  `MovieFormat.MOVIE__BLUERAY_3D_BLURAY_COMBO` is named inconsistently on purpose: it matches the full value.
- **Base path**: the app is served from `/list-maintainer-app/`. Build asset URLs from
  `import.meta.env.BASE_URL`, not from a leading `/`.
- **`window.alert`/`confirm`** handle duplicate warnings, delete confirmation and the random-movie pick.
  Stub them in tests.
- The CI workflow also runs on `pull_request`, including its deploy steps.
- `package.json` `engines` is the source of truth for Node/pnpm versions, not `README.md`.
