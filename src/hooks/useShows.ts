import { useQuery } from '@tanstack/react-query'
import { fetchShows } from '../api/tvmaze'

export function useShows(page = 0) {
  return useQuery({
    queryKey: ['shows', page],
    queryFn: () => fetchShows(page),
  })
}
