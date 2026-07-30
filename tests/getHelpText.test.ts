import assert from 'node:assert/strict'
import test from 'node:test'

import getHelpText from '../bin/getHelpText.ts'
import helpText from '../bin/helpText.ts'

test('use default lines breaks in the help text', () => {
	const result = getHelpText(helpText)

	assert.ok(result.split('\n').every((line) => line.length <= 80))
	assert.ok(result.includes('Node.js v24.15 (or later)'))
	assert.ok(
		result.includes('browser-support-spec 2.0.0, built on 30 Jul 2026')
	)
})

test('breaks lines in the help text that are over 100 characters long', () => {
	const result = getHelpText(helpText, 100)

	assert.ok(result.split('\n').every((line) => line.length <= 100))
	assert.ok(result.includes('Node.js v24.15 (or later)'))
	assert.ok(
		result.includes('browser-support-spec 2.0.0, built on 30 Jul 2026')
	)
})
