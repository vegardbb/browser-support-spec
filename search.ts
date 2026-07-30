export type FindAPI = (query: string) => string[];

const search = (findAPI: FindAPI) => (query: string): string[] => findAPI(query);

export default search;