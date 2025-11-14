import { API } from '@/configs/api.config';
import { api } from '@/services/api';
import type { TFetchGames } from '@/types';
import { useQuery } from '@tanstack/react-query';

export function useGamesQuery(query?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['games', query],
    queryFn: () =>
      api
        .get<TFetchGames>(API.GAMES, { params: query })
        .then((res) => res.data),
  });
}
