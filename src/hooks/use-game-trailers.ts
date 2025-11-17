import { API } from '@/configs/api.config';
import { CACHE_KEYS } from '@/configs/cache-keys.config';
import { api } from '@/services/api';
import type { TFetchData, TGameTrailer } from '@/types';
import { useQuery } from '@tanstack/react-query';
import ms from 'ms';

export function useGameTrailersQuery(gameId: number) {
  return useQuery<TFetchData<TGameTrailer>>({
    queryKey: [CACHE_KEYS.TRAILERS, gameId],
    queryFn: () =>
      api
        .get<TFetchData<TGameTrailer>>(`${API.GAMES}/${gameId}${API.MOVIES}`)
        .then((res) => res.data),
    staleTime: ms('24h'), // 1 day
  });
}
