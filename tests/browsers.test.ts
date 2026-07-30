import assert from 'node:assert/strict'
import test from 'node:test'

import { getBrowserScope } from '../fake/fakeCanIUse.ts'
import { serialize, getBrowserScope as getScope } from '../bin/browsers.ts'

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
Samsung web browser`

test('gets the browser scope and converts it to a newline-separated string', () => {
	assert.equal(getScope(getBrowserScope)(), expectedScope)
})

test('serializes an unknown browser', () => {
	assert.equal(
		serialize(['kaios', 4.3]),
		'kaios: 4.3'
	)
})
