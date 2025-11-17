import { API } from '@/configs/api.config';
import { CACHE_KEYS } from '@/configs/cache-keys.config';
import { PLATFORMS } from '@/data/platforms.data';
import { api } from '@/services/api';
import type { TFetchData, TPlatform } from '@/types';
import { useQuery } from '@tanstack/react-query';
import ms from 'ms';

export function usePlatformsQuery() {
  return useQuery({
    queryKey: [CACHE_KEYS.PLATFORMS],
    queryFn: () =>
      api.get<TFetchData<TPlatform>>(API.PLATFORMS).then((res) => res.data),
    staleTime: ms('24h'), // 1 day
    initialData: PLATFORMS,
  });
}
