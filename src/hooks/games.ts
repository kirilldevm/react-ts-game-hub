import { API } from '@/configs/api.config';
import { api } from '@/services/api';
import type { TFetchGames } from '@/types';
import { useQuery } from '@tanstack/react-query';

export function useGamesQuery() {
  return useQuery({
    queryKey: ['games'],
    queryFn: () => api.get<TFetchGames>(API.GAMES).then((res) => res.data),
  });
}
