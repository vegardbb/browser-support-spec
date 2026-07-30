import test from 'ava';

import getHelpText from '../bin/getHelpText.js';
import helpText from '../bin/helpText.js';

test('breaks lines in the help text that are over 100 characters long', t => {
  const result = getHelpText(helpText, 100);

  t.true(result.split('\n').every(line => line.length <= 100));
  t.true(result.includes('Node.js v24.15 (or later)'));
  t.true(result.includes('browser-support-spec 2.0.0, built on 30 Jul 2026'));
});