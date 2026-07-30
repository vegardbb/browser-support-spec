import packageMetadata from './package.json' with { type: 'json' };

export const getVersion = (): string => packageMetadata.version;