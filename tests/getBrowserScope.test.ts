import test from 'ava';

import { getBrowserScope } from '../fake/fakeCanIUse.ts';
import getScope from '../bin/getBrowserScope.ts';

const expectedScope = `Chrome for Android
Firefox for Android
QQ for Android
UC Browser for Android
Native Web Browser for Android
Baidu
Google Chrome
Microsoft Edge
Mozilla Firefox
Internet Explorer
Safari for iOS
Opera for mobile devices
Opera
Safari
Samsung web browser`;

test('gets the browser scope and converts it to a newline-separated string', t => {
  t.is(getScope(getBrowserScope)(), expectedScope);
});