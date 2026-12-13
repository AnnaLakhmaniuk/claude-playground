const API_URL = 'https://api.tvmaze.com'

export const CATALOG_SIZE = 20

export interface Channel {
  name: string
  country: { name: string } | null
}

export interface Show {
  id: number
  name: string
  image: { medium: string; original: string } | null
  type: string | null
  language: string | null
  genres: string[]
  status: string | null
  runtime: number | null
  averageRuntime: number | null
  premiered: string | null
  ended: string | null
  rating: { average: number | null }
  network: Channel | null
  webChannel: Channel | null
  summary: string | null
}

export async function fetchShows(page = 0): Promise<Show[]> {
  const res = await fetch(`${API_URL}/shows?page=${page}`)
  if (!res.ok) {
    throw new Error(`TVmaze request failed: ${res.status}`)
  }
  const shows: Show[] = await res.json()
  return shows.slice(0, CATALOG_SIZE)
}

interface SearchResult {
  score: number
  show: Show
}

export async function searchShows(query: string): Promise<Show[]> {
  const res = await fetch(`${API_URL}/search/shows?q=${encodeURIComponent(query)}`)
  if (!res.ok) {
    throw new Error(`TVmaze request failed: ${res.status}`)
  }
  const results: SearchResult[] = await res.json()
  return results.map((r) => r.show)
}
