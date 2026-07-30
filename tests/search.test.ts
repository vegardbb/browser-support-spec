import test from 'ava';

import { find } from '../fake/fakeCanIUse.js';
import search from '../search.js';

test("searches for features containing the keyword 'radius'", t => {
  const searchResult = search(find)('radius');
  t.deepEqual(searchResult, ['border-radius']);
});

test("searches for features containing the keyword 'none'", t => {
  const searchResult = search(find)('none');
  t.deepEqual(searchResult, []);
});