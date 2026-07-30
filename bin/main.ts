import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
	find,
	getBrowserScope as getCanIUseBrowserScope,
	getSupport
} from 'caniuse-api'

import getHelpText from './getHelpText.ts'
import helpText from './helpText.ts'
import { getBrowserScope, serialize } from './browsers.ts'
import { getVersion } from '../getVersion.ts'
import list, { type BrowserVersions, type SupportAPI } from '../list.ts'
import search, { type FindAPI } from '../search.ts'

export function run(
	cliArguments: readonly string[],
	dependencies: CliDependencies = defaultDependencies
): void {
	const [action, ...argumentsForAction] = cliArguments

	switch (action) {
		case 'scope':
			dependencies.log(getBrowserScope(dependencies.getBrowserScope)())
			break
		case 'version':
			dependencies.log(`v${dependencies.getVersion()}`)
			break
		case 'help':
			dependencies.log(getHelpText(helpText, dependencies.columns))
			break
		case 'search':
			dependencies.log(
				printSearchResult(argumentsForAction[0], dependencies.find)
			)
			break
		case 'list':
			dependencies.log(
				printListResult(argumentsForAction, dependencies.getSupport)
			)
			break
		case 'print':
			try {
				printBrowserSpec(
					join(dependencies.cwd(), '.browserslistrc'),
					list(dependencies.getSupport)(argumentsForAction),
					dependencies.writeFileSync
				)
				dependencies.log('Printed the browserspec')
			} catch {
				dependencies.log('Printing the browserspec failed')
			}
			break
	}
}

export interface CliDependencies {
	find: FindAPI
	getBrowserScope: () => string[]
	getSupport: SupportAPI
	writeFileSync: (filePath: string, data: string) => void
	log: (...data: unknown[]) => void
	cwd: () => string
	columns: number | undefined
	getVersion: () => string
}

const defaultDependencies: CliDependencies = {
	find,
	getBrowserScope: getCanIUseBrowserScope,
	getSupport,
	writeFileSync,
	log: console.log,
	cwd: process.cwd,
	columns: process.stdout.columns,
	getVersion
}

const printSearchResult = (
	query: string,
	findAPI: CliDependencies['find']
): string => {
	const result = search(findAPI)(query)
	if (Array.isArray(result)) return result.join('\n')
	return result
}

const printListResult = (
	features: readonly string[],
	getSupportAPI: CliDependencies['getSupport']
): string =>
	Object.entries(list(getSupportAPI)(features)).map(serialize).join('\n')

const printBrowserSpec = (
	filePath: string,
	browserVersions: BrowserVersions,
	writeFile: CliDependencies['writeFileSync']
): void => {
	const specification = Object.entries(browserVersions).reduce(
		(text, [id, version]) => `${text}\n${id} >= ${version}`,
		'> 1%'
	)
	writeFile(filePath, specification)
}
