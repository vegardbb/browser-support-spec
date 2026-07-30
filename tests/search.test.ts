import assert from 'node:assert/strict';
import test from 'node:test';

import { find } from '../fake/fakeCanIUse.ts';
import search from '../search.ts';

test("searches for features containing the keyword 'radius'", () => {
  const searchResult = search(find)('radius');
  assert.deepEqual(searchResult, ['border-radius']);
});

test("searches for features containing the keyword 'none'", () => {
  const searchResult = search(find)('none');
  assert.deepEqual(searchResult, []);
});