# Backlog

Work not yet started for list-maintainer-app. Each group is ordered by rough priority. Tick items off
(`- [x]`) in the PR that completes them, and remove ticked items once they're on `master`.

## CI and tooling

- [ ] Fix existing lint errors so `pnpm lint` passes:
  - tell ESLint about vitest globals in `*.test.tsx` (`describe`, `it`, `expect`)
  - replace `NodeJS.Timeout` in `SearchInput.component.tsx` with `ReturnType<typeof setTimeout>`
  - remove the unused `eslint-disable-next-line no-restricted-globals` in `App.component.tsx`
- [ ] Add `pnpm lint` to `.github/workflows/deploy.yml` once it passes.
- [ ] Stop CI deploying on `pull_request`: PRs should only test and build; deploy steps run only on pushes to `master`.
- [ ] Pin pnpm in CI to the `packageManager` version (not `version: latest`) and install with
      `pnpm install --frozen-lockfile`.
- [x] Stop tracking `tsconfig.tsbuildinfo` and add it to `.gitignore`.
- [x] Move `@types/react`, `@types/react-dom`, `prettier`, `eslint-config-prettier` and
      `eslint-plugin-prettier` from `dependencies` to `devDependencies`.
- [ ] Upgrade `@testing-library/react` (13 → 16) to remove the `ReactDOMTestUtils.act` deprecation warning.

## Bugs and behaviour

- [ ] Edits are lost on refresh unless the list is downloaded. Auto-save to `localStorage`, or warn before
      leaving with unsaved changes.
- [ ] The initial `data.json` load in `App.component.tsx` skips `processData`, but uploads use it, so
      startup items aren't normalized or sorted the same way.
- [ ] Uploaded JSON isn't validated (`UploadListInput.component.tsx`). A wrongly shaped file fails silently
      or breaks rendering. Validate it and show an error.
- [ ] The duplicate check in `handleSubmit` needs an exact match, so "The Matrix" and "Matrix" both get in.
      Consider comparing with `normalizeString`.
- [ ] `RandomMovieButton.component.tsx` hard-codes its format labels, so a 3D combo shows "(Bluray)". Use
      `mediaFormatMapper`. Also decide whether VHS should be included.
- [ ] "Load Backup List" only appears when the list is empty, and the app loads `data.json` at startup, so
      it's rarely visible. Decide whether it should always be available.
- [x] Typo in `DropDownMediaFormat.component.tsx`: "Choose media fromat".

## Tests

- [ ] Unit tests for `processData` and `normalizeString` (`App.lib.ts`) and `mediaFormatMapper` (`App.mapper.ts`).
- [ ] App tests: filtering (including the movie and video game sub-filters), search with its 1-second
      delay, sorting by priority, add/edit/delete, and the duplicate warning.
- [ ] `MediaItemInput` tests: the "consumed" label changes with the format, and the checkbox is disabled
      for wish-list items.

## Code quality and UX

- [ ] Pull the filter panel out of `App.component.tsx` into its own component.
- [ ] Store the `SearchInput` timer in a `useRef` instead of state.
- [x] Rename `LoadBackupListButtonComponent.tsx` to `LoadBackupListButton.component.tsx` to match the convention.
- [ ] Replace `alert`/`confirm` with in-app dialogs or messages.
- [x] Accessibility: the "consumed" checkbox on each row in `MediaItemRow.component.tsx` has no label.
- [x] Clean up `index.html` (the meta description says "created using create-react-app") and update the
      README's Node/pnpm versions to match `package.json` `engines`.
- [ ] Align `tsconfig.json` with the build: `target` `es5` → `es2020`, `moduleResolution` `node` → `bundler`.
