const browserNames = new Map<string, string>([
	['and_chr', 'Chrome for Android'],
	['and_ff', 'Firefox for Android'],
	['and_qq', 'QQ for Android'],
	['and_uc', 'UC Browser for Android'],
	['android', 'Native Web Browser for Android'],
	['baidu', 'Baidu'],
	['chrome', 'Google Chrome'],
	['edge', 'Microsoft Edge'],
	['firefox', 'Mozilla Firefox'],
	['ie', 'Internet Explorer'],
	['ie_mob', 'Internet Explorer for mobile devices'],
	['ios_saf', 'Safari for iOS'],
	['op_mini', 'Opera Mini'],
	['op_mob', 'Opera for mobile devices'],
	['opera', 'Opera'],
	['safari', 'Safari'],
	['samsung', 'Samsung web browser']
])

export const serialize = ([id, version]: [string, number]) =>
	`${browserNames.get(id) ?? id}: ${version}`

export const getBrowserScope = (getBrowsers: () => string[]) => (): string =>
	getBrowsers()
		.map((id) => browserNames.get(id))
		.filter((name): name is string => typeof name === 'string')
		.join('\n')
