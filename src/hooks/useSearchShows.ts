import { useQuery } from '@tanstack/react-query'
import { searchShows } from '../api/tvmaze'

export function useSearchShows(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => searchShows(query),
    enabled: query !== '',
  })
}
