export type SearchResult = string | string[]
export type FindAPI = (query: string) => SearchResult

const search =
	(findAPI: FindAPI) =>
	(query: string): SearchResult =>
		findAPI(query)

export default search
