import assert from 'node:assert/strict'
import test from 'node:test'

import { find, getBrowserScope, getSupport } from '../data/api.ts'

test('finds CanIUse feature identifiers by query', () => {
	assert.equal(find('flexbox'), 'flexbox')
	assert.equal(find('border-radius'), 'border-radius')
	assert.deepEqual(find('not-a-real-feature'), [])
})

test('returns the CanIUse browser scope with MDN-known browser identifiers', () => {
	const scope = getBrowserScope()

	assert.ok(scope.includes('chrome'))
	assert.ok(scope.includes('firefox'))
	assert.ok(scope.includes('safari'))
	assert.ok(scope.includes('and_chr'))
})

test('adapts fully supported CanIUse versions to the list support-map format', () => {
	const support = getSupport('flexbox')

	assert.deepEqual(support.chrome, { y: 21 })
	assert.deepEqual(support.firefox, { y: 28 })
	assert.deepEqual(support.edge, { y: 12 })
	assert.equal(support.ie, undefined)
	assert.deepEqual(getSupport('not-a-real-feature'), {})
})
