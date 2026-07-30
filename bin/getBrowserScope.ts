import browserNames from './shortNamesMap.ts'

const getBrowserScope = (getBrowsers: () => string[]) => (): string =>
	getBrowsers()
		.map((id) => browserNames.get(id))
		.filter((name): name is string => typeof name === 'string')
		.join('\n')

export default getBrowserScope
