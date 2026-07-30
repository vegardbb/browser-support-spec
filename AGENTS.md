# browser-support-spec Agent Guide

## Setup and validation

- Require Node.js 24.15 or later. Run `npm install` before validation; `node_modules` is not committed.
- Run `npm run check-types` before `npm test`; Node runs the TypeScript 7 test files directly with its native test runner. Use `npm run report-coverage` only when coverage is needed.
- Use TypeScript with NodeNext ESM conventions. Relative imports in `.ts` files must use the `.ts` extension for direct Node execution.

## Architecture

- Keep the domain modules small and dependency-injected: [`search.ts`](search.ts) accepts a `find` function and [`list.ts`](list.ts) accepts a `getSupport` function. Do not import data sources directly into these modules.
- Treat [`data/api.ts`](data/api.ts) as the adapter for raw CanIUse and MDN browser-compatibility data. Treat [`bin/index.ts`](bin/index.ts) as the composition and CLI boundary for this data API, filesystem, and console interactions. Keep reusable behavior testable outside the executable.
- Preserve the `list` input contract: its returned function receives an array of feature identifiers and returns browser IDs mapped to their earliest fully supported version.

## Tests and documentation

- Add focused TypeScript tests under [`tests/`](tests/) using `node:test` and `node:assert/strict`. Use the deterministic adapters in [`fake/`](fake/) rather than calling CanIUse or the filesystem in unit tests.
- Use [`README.md`](README.md) as the source for CLI behavior and [`tests/README.md`](tests/README.md) for test scenarios. The actual test runner is Node's native test runner, as defined in [`package.json`](package.json).
