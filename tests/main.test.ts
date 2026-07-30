import assert from 'node:assert/strict'
import { mock } from 'node:test'
import test from 'node:test'

import { run, type CliDependencies } from '../bin/main.ts'
import {
	find,
	getBrowserScope,
	getSupport
} from '../fake/fakeCanIUse.ts'

const createDependencies = (
	overrides: Partial<CliDependencies> = {}
): CliDependencies => ({
	find,
	getBrowserScope,
	getSupport,
	writeFileSync: mock.fn(),
	log: mock.fn(),
	cwd: () => '/workspace',
	columns: 100,
	getVersion: () => '2.0.0',
	...overrides
})

const loggedMessages = (log: ReturnType<typeof mock.fn>): unknown[][] =>
	log.mock.calls.map((call) => call.arguments)

test('prints the expected browser scope', () => {
	const log = mock.fn()
	const dependencies = createDependencies({ log })

	run(['scope'], dependencies)

	assert.deepEqual(loggedMessages(log), [
		[
			'Chrome for Android\nFirefox for Android\nQQ for Android\nUC Browser for Android\nNative Web Browser for Android\nBaidu\nGoogle Chrome\nMicrosoft Edge\nMozilla Firefox\nInternet Explorer\nSafari for iOS\nOpera for mobile devices\nOpera\nSafari\nSamsung web browser'
		]
	])
})

test('prints the package version and formatted help text', () => {
	const log = mock.fn()
	const dependencies = createDependencies({ log })

	run(['version'], dependencies)
	run(['help'], dependencies)

	assert.deepEqual(loggedMessages(log)[0], ['v2.0.0'])
	assert.match(loggedMessages(log)[1][0] as string, /Node\.js v24\.15/)
})

test('searches and lists browser support using its injected CanIUse API', () => {
	const log = mock.fn()
	const dependencies = createDependencies({ log })

	run(['search', 'radius'], dependencies)
	run(['list', 'flexbox'], dependencies)

	assert.deepEqual(loggedMessages(log)[0], ['border-radius'])
	assert.match(loggedMessages(log)[1][0] as string, /Google Chrome: 21/)
	assert.match(loggedMessages(log)[1][0] as string, /Safari: 6\.1/)
})

test('searches browser support using a different API', () => {
	const log = mock.fn()
	const find = mock.fn(() => 'radius')
	const dependencies = createDependencies({ find, log })

	run(['search', 'radius'], dependencies)

	assert.deepEqual(loggedMessages(log)[0], ['radius'])
})

test('writes a browser spec and reports success', () => {
	const writeFileSync = mock.fn()
	const log = mock.fn()
	const dependencies = createDependencies({ log, writeFileSync })

	run(['print', 'flexbox'], dependencies)

	assert.equal(writeFileSync.mock.callCount(), 1)
	assert.equal(
		writeFileSync.mock.calls[0].arguments[0],
		'/workspace/.browserslistrc'
	)
	assert.match(
		writeFileSync.mock.calls[0].arguments[1] as string,
		/^> 1%\n/
	)
	assert.match(
		writeFileSync.mock.calls[0].arguments[1] as string,
		/\nchrome >= 21\n/
	)
	assert.deepEqual(loggedMessages(log), [['Printed the browserspec']])
})

test('reports a write failure without propagating it', () => {
	const writeFileSync = mock.fn(() => {
		throw new Error('read-only directory')
	})
	const log = mock.fn()
	const dependencies = createDependencies({ log, writeFileSync })

	run(['print', 'flexbox'], dependencies)

	assert.equal(writeFileSync.mock.callCount(), 1)
	assert.deepEqual(loggedMessages(log), [['Printing the browserspec failed']])
})
