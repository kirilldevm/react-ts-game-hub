import { API } from '@/configs/api.config';
import { CACHE_KEYS } from '@/configs/cache-keys.config';
import { api } from '@/services/api';
import type { TFetchData, TGameScreenshot } from '@/types';
import { useQuery } from '@tanstack/react-query';
import ms from 'ms';

export function useGameScreenshotsQuery(gameId: number) {
  return useQuery<TFetchData<TGameScreenshot>>({
    queryKey: [CACHE_KEYS.SCREENSHOTS, gameId],
    queryFn: () =>
      api
        .get<TFetchData<TGameScreenshot>>(
          `${API.GAMES}/${gameId}${API.SCREENSHOTS}`
        )
        .then((res) => res.data),
    staleTime: ms('24h'), // 1 day
  });
}
