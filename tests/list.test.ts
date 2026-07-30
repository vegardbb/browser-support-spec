import test from 'ava';

import { getSupport } from '../fake/fakeCanIUse.js';
import list from '../list.js';

const requiredKeys = ['and_chr', 'and_ff', 'and_qq', 'and_uc', 'android', 'baidu', 'chrome', 'edge', 'firefox', 'ie_mob', 'ios_saf', 'op_mob', 'opera', 'safari', 'samsung'];

test("gets the IDs and versions of supported web browsers for the features denoted in the string 'flexbox'", t => {
  const supported = list(getSupport)(['flexbox']);
  const browserKeys = Object.keys(supported);
  const browserVersions = Object.values(supported);

  t.is(browserKeys.length, 15);
  t.true(requiredKeys.every(key => browserKeys.includes(key)));
  t.true([75, 67, 1.2, 12.12, 4.4, 7.12, 21, 12, 28, 11, 7, 12.1, 12.1, 6.1, 4].every(version => browserVersions.includes(version)));
  t.is(browserVersions.length, browserKeys.length);
});

test("gets the IDs and versions of supported web browsers for the features denoted in the string 'border-radius flexbox'", t => {
  const supported = list(getSupport)(['border-radius', 'flexbox']);
  const browserKeys = Object.keys(supported);
  const browserVersions = Object.values(supported);

  t.is(browserKeys.length, 15);
  t.true(requiredKeys.every(key => browserKeys.includes(key)));
  t.true([75, 67, 1.2, 12.12, 4.4, 7.12, 21, 12, 28, 11, 7, 12.1, 12.1, 6.1, 4].every(version => browserVersions.includes(version)));
  t.is(browserVersions.length, browserKeys.length);
});

test("gets the IDs and versions of supported web browsers for the features denoted in the string 'none'", t => {
  const supported = list(getSupport)(['none']);

  t.deepEqual(supported, {});
});

test("gets the IDs and versions of supported web browsers for the features denoted in the string 'none flexbox'", t => {
  const supported = list(getSupport)(['none', 'flexbox']);
  const browserKeys = Object.keys(supported);
  const browserVersions = Object.values(supported);

  t.is(browserKeys.length, 15);
  t.true(requiredKeys.every(key => browserKeys.includes(key)));
  t.true([75, 67, 1.2, 12.12, 4.4, 7.12, 21, 12, 28, 11, 7, 12.1, 12.1, 6.1, 4].every(version => browserVersions.includes(version)));
  t.is(browserVersions.length, browserKeys.length);
});