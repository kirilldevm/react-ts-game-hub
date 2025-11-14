import { API } from '@/configs/api.config';
import { api } from '@/services/api';
import type { TFetchPlatforms } from '@/types';
import { useQuery } from '@tanstack/react-query';

export function usePlatformsQuery() {
  return useQuery({
    queryKey: ['platforms'],
    queryFn: () =>
      api.get<TFetchPlatforms>(API.PLATFORMS).then((res) => res.data),
  });
}
