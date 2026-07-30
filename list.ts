export interface BrowserSupportVersion {
  [property: string]: unknown;
  y?: unknown;
}

export type SupportMap = Record<string, BrowserSupportVersion>;
export type SupportAPI = (feature: string) => SupportMap;
export type BrowserVersions = Record<string, number>;

const convertMap = (versionMap: SupportMap): BrowserVersions => Object.entries(versionMap).reduce<BrowserVersions>((aggregate, [key, value]) => (
  typeof value.y === 'number' && Number.isFinite(value.y)
    ? { ...aggregate, [key]: value.y }
    : aggregate
), {});

const list = (supportAPI: SupportAPI) => (features: readonly string[]): BrowserVersions => {
  const supportMaps = features
    .map(feature => supportAPI(feature))
    .filter(versionMap => Object.keys(versionMap).length > 0)
    .map(convertMap);

  if (supportMaps.length === 0) {
    return {};
  }

  const supportByBrowser = supportMaps.reduce<Record<string, number[]>>((aggregate, featureMap) => {
    Object.entries(featureMap).forEach(([browser, version]) => {
      if (aggregate[browser]) {
        aggregate[browser].push(version);
      } else {
        aggregate[browser] = [version];
      }
    });
    return aggregate;
  }, {});

  return Object.entries(supportByBrowser).reduce<BrowserVersions>((aggregate, [browser, versions]) => (
    versions.length === supportMaps.length
      ? { ...aggregate, [browser]: Math.max(...versions) }
      : aggregate
  ), {});
};

export default list;