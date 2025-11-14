import { API } from '@/configs/api.config';
import { api } from '@/services/api';
import type { TFetchGenres } from '@/types';
import { useQuery } from '@tanstack/react-query';

export function useGenresQuery() {
  return useQuery({
    queryKey: ['genres'],
    queryFn: () => api.get<TFetchGenres>(API.GENRES).then((res) => res.data),
  });
}
