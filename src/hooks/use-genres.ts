import { API } from '@/configs/api.config';
import { CACHE_KEYS } from '@/configs/cache-keys.config';
import { GENRES } from '@/data/genres.data';
import { api } from '@/services/api';
import type { TFetchData, TGenre } from '@/types';
import { useQuery } from '@tanstack/react-query';
import ms from 'ms';

export function useGenresQuery() {
  return useQuery({
    queryKey: [CACHE_KEYS.GENRES],
    queryFn: () =>
      api.get<TFetchData<TGenre>>(API.GENRES).then((res) => res.data),
    staleTime: ms('24h'), // 1 day
    initialData: GENRES,
  });
}
