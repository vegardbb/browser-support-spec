# Fake APIs

This directory contains deterministic TypeScript ESM adapters for unit tests. They keep tests independent of the real CanIUse API and filesystem.

- `fakeCanIUse.ts` supplies fixed `find`, `getSupport`, and `getBrowserScope` results.
- `fakeFS.ts` provides an asynchronous `writeFile` callback stub.
