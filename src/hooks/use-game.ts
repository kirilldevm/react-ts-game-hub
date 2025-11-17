import { API } from '@/configs/api.config'
import { CACHE_KEYS } from '@/configs/cache-keys.config'
import { api } from '@/services/api'
import type { TGame } from '@/types'
import { useQuery } from '@tanstack/react-query'
import ms from 'ms'

export function useGameQuery(slug: string) {
  return useQuery<TGame>({
    queryKey: [CACHE_KEYS.GAMES, slug],
    queryFn: () =>
      api.get<TGame>(API.GAMES + `/${slug}`).then((res) => res.data),
    staleTime: ms('24h'), // 1 day
  });
}
