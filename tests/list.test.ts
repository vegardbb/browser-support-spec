import assert from 'node:assert/strict';
import test from 'node:test';

import { getSupport } from '../fake/fakeCanIUse.ts';
import list from '../list.ts';

const requiredKeys = ['and_chr', 'and_ff', 'and_qq', 'and_uc', 'android', 'baidu', 'chrome', 'edge', 'firefox', 'ie_mob', 'ios_saf', 'op_mob', 'opera', 'safari', 'samsung'];

test("gets the IDs and versions of supported web browsers for the features denoted in the string 'flexbox'", () => {
  const supported = list(getSupport)(['flexbox']);
  const browserKeys = Object.keys(supported);
  const browserVersions = Object.values(supported);

  assert.equal(browserKeys.length, 15);
  assert.ok(requiredKeys.every(key => browserKeys.includes(key)));
  assert.ok([75, 67, 1.2, 12.12, 4.4, 7.12, 21, 12, 28, 11, 7, 12.1, 12.1, 6.1, 4].every(version => browserVersions.includes(version)));
  assert.equal(browserVersions.length, browserKeys.length);
});

test("gets the IDs and versions of supported web browsers for the features denoted in the string 'border-radius flexbox'", () => {
  const supported = list(getSupport)(['border-radius', 'flexbox']);
  const browserKeys = Object.keys(supported);
  const browserVersions = Object.values(supported);

  assert.equal(browserKeys.length, 15);
  assert.ok(requiredKeys.every(key => browserKeys.includes(key)));
  assert.ok([75, 67, 1.2, 12.12, 4.4, 7.12, 21, 12, 28, 11, 7, 12.1, 12.1, 6.1, 4].every(version => browserVersions.includes(version)));
  assert.equal(browserVersions.length, browserKeys.length);
});

test("gets the IDs and versions of supported web browsers for the features denoted in the string 'none'", () => {
  const supported = list(getSupport)(['none']);

  assert.deepEqual(supported, {});
});

test("gets the IDs and versions of supported web browsers for the features denoted in the string 'none flexbox'", () => {
  const supported = list(getSupport)(['none', 'flexbox']);
  const browserKeys = Object.keys(supported);
  const browserVersions = Object.values(supported);

  assert.equal(browserKeys.length, 15);
  assert.ok(requiredKeys.every(key => browserKeys.includes(key)));
  assert.ok([75, 67, 1.2, 12.12, 4.4, 7.12, 21, 12, 28, 11, 7, 12.1, 12.1, 6.1, 4].every(version => browserVersions.includes(version)));
  assert.equal(browserVersions.length, browserKeys.length);
});