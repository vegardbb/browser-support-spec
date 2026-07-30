# browser-support-spec Agent Guide

## Setup and validation

- Require Node.js 24.15 or later. Run `npm install` before validation; `node_modules` and generated `dist/` output are not committed.
- Run `npm run check-types` before `npm test`; the test command builds the TypeScript 7 sources and runs the compiled AVA suite. Use `npm run report-coverage` only when coverage is needed.
- Use TypeScript with NodeNext ESM conventions. Relative imports in `.ts` files must use their emitted `.js` extension.

## Architecture

- Keep the domain modules small and dependency-injected: [`search.ts`](search.ts) accepts a `find` function and [`list.ts`](list.ts) accepts a `getSupport` function. Do not import `caniuse-api` directly into these modules.
- Treat [`bin/index.ts`](bin/index.ts) as the composition and CLI boundary for real `caniuse-api`, filesystem, and console interactions. It is compiled to the executable at `dist/bin/index.js`; keep reusable behavior testable outside the executable.
- Preserve the `list` input contract: its returned function receives an array of feature identifiers and returns browser IDs mapped to their earliest fully supported version.

## Tests and documentation

- Add focused TypeScript AVA tests under [`tests/`](tests/) and use the deterministic adapters in [`fake/`](fake/) rather than calling CanIUse or the filesystem in unit tests.
- Use [`README.md`](README.md) as the source for CLI behavior and [`tests/README.md`](tests/README.md) for test scenarios. The actual test runner is AVA, as defined in [`package.json`](package.json).