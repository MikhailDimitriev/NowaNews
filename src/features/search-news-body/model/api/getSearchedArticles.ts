import {
  type Article,
  type Categories,
  type DataFetch,
  mapArticleDTO
} from "~/entities/article";
import {PROXY_BASE_URL} from "~/shared/constants/api";

export const getSearchedArticles = async (query: string, limit: number, category?: Categories): Promise<Article[]> => {
  const params = new URLSearchParams({q: query, limit: String(limit)})
  if (category) params.set("category", category)

  const response = await fetch(
    `${PROXY_BASE_URL}/search?${params}`,
    {method: "GET"})

  if(!response.ok) throw new Error("Failed to fetch data.")

  const fetchedData: DataFetch = await response.json()

  return fetchedData.articles.map((article) => {
    return mapArticleDTO(article)
  })
}