import { API } from '@/configs/api.config';
import { CACHE_KEYS } from '@/configs/cache-keys.config';
import { GENRES } from '@/data/genres.data';
import { api } from '@/services/api';
import type { TFetchGenres } from '@/types';
import { useQuery } from '@tanstack/react-query';

export function useGenresQuery() {
  return useQuery({
    queryKey: [CACHE_KEYS.GENRES],
    queryFn: () => api.get<TFetchGenres>(API.GENRES).then((res) => res.data),
    staleTime: 24 * 60 * 60 * 1000, // 1 day
    initialData: { count: GENRES.length, results: GENRES },
  });
}
