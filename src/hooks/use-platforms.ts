import { API } from '@/configs/api.config';
import { CACHE_KEYS } from '@/configs/cache-keys.config';
import { PLATFORMS } from '@/data/platforms.data';
import { api } from '@/services/api';
import type { TFetchPlatforms } from '@/types';
import { useQuery } from '@tanstack/react-query';

export function usePlatformsQuery() {
  return useQuery({
    queryKey: [CACHE_KEYS.PLATFORMS],
    queryFn: () =>
      api.get<TFetchPlatforms>(API.PLATFORMS).then((res) => res.data),
    staleTime: 24 * 60 * 60 * 1000, // 1 day
    initialData: { count: PLATFORMS.length, results: PLATFORMS },
  });
}
