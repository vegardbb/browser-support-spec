import bcd from '@mdn/browser-compat-data' with { type: 'json' }
import caniuse from 'caniuse-db/fulldata-json/data-2.0.json' with { type: 'json' }

export type BrowserSupport = Record<string, Record<string, number>>

interface CaniuseFeature {
	title: string
	description?: string
	keywords?: string
	stats: Record<string, Record<string, string>>
}

interface CaniuseData {
	agents: Record<string, unknown>
	data: Record<string, CaniuseFeature>
}

const data = caniuse as CaniuseData

const bcdBrowserAliases: Record<string, string> = {
	and_chr: 'chrome_android',
	and_ff: 'firefox_android',
	android: 'webview_android',
	chrome: 'chrome',
	edge: 'edge',
	firefox: 'firefox',
	ie: 'ie',
	op_mob: 'opera_android',
	opera: 'opera',
	safari: 'safari',
	ios_saf: 'safari_ios',
	samsung: 'samsunginternet_android'
}

const browserScope = Object.keys(data.agents).filter((browser) => {
	const bcdBrowser = bcdBrowserAliases[browser]
	return bcdBrowser === undefined || bcdBrowser in bcd.browsers
})

const parseVersion = (version: string): number | undefined => {
	const firstVersion = version.split('-')[0]
	const parsed = Number.parseFloat(firstVersion)
	return Number.isFinite(parsed) ? parsed : undefined
}

const isFullySupported = (support: string): boolean => support.startsWith('y')

const matches = (feature: CaniuseFeature, id: string, query: string): boolean =>
	[id, feature.title, feature.description ?? '', feature.keywords ?? '']
		.join(' ')
		.toLowerCase()
		.includes(query)

export function find(query: string): string | string[] {
	const normalizedQuery = query.trim().toLowerCase()
	if (normalizedQuery === '') return []

	if (data.data[normalizedQuery] !== undefined) return normalizedQuery

	return Object.entries(data.data)
		.filter(([id, feature]) => matches(feature, id, normalizedQuery))
		.map(([id]) => id)
}

export function getBrowserScope(): string[] {
	return [...browserScope]
}

export function getSupport(query: string): BrowserSupport {
	const feature = data.data[query]
	if (feature === undefined) return {}

	return Object.entries(feature.stats).reduce<BrowserSupport>(
		(support, [browser, versions]) => {
			const earliestVersion = Object.entries(versions)
				.filter(([, status]) => isFullySupported(status))
				.map(([version]) => parseVersion(version))
				.filter((version): version is number => version !== undefined)
				.reduce<number | undefined>(
					(earliest, version) =>
						earliest === undefined || version < earliest ? version : earliest,
					undefined
				)

			if (earliestVersion !== undefined) {
				support[browser] = { y: earliestVersion }
			}
			return support
		},
		{}
	)
}
