import assert from 'node:assert/strict'
import test from 'node:test'

import { find } from '../fake/fakeCanIUse.ts'
import search from '../search.ts'

test("searches for features containing the keyword 'flexbox'", () => {
	const searchResult = search(find)('flexbox')
	const searchResult2 = search(find)('inline-flex')
	assert.deepEqual(searchResult, ['flexbox'])
	assert.deepEqual(searchResult2, ['flexbox'])
})

test("searches for features containing the keyword 'radius'", () => {
	const searchResult = search(find)('radius')
	const searchResult2 = search(find)('border-radius')
	assert.deepEqual(searchResult, ['border-radius'])
	assert.deepEqual(searchResult2, ['border-radius'])
})

test("searches for features containing the keyword 'none'", () => {
	const searchResult = search(find)('none')
	assert.deepEqual(searchResult, [])
})
