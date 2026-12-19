import type {Route} from "./+types/api.articles";
import type {DataFetch} from "~/entities/article";

const UPSTREAM_BASE_URL = process.env.NOOZRA_API_BASE_URL || "https://noozra.com/api"

export async function loader({request}: Route.LoaderArgs) {
  const apiKey = process.env.NOOZRA_API_KEY

  if (!apiKey) {
    return Response.json({error: "Server is missing NOOZRA_API_KEY."}, {status: 500})
  }

  const url = new URL(request.url)
  const category = url.searchParams.get("category")
  const limit = url.searchParams.get("limit")

  const upstreamUrl = new URL(`${UPSTREAM_BASE_URL}/articles`)
  if (category) upstreamUrl.searchParams.set("category", category)
  if (limit) upstreamUrl.searchParams.set("limit", limit)

  const response = await fetch(upstreamUrl, {
    headers: {
      "Authorization": `Bearer ${apiKey}`,
    },
  })

  if (!response.ok) {
    return Response.json({error: "Failed to fetch data."}, {status: response.status})
  }

  const data = await response.json() as DataFetch
  return Response.json(data)
}
